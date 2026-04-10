const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// ─────────────────────────────────────────────
// MEDICAL TERM SIMPLIFIER
// ─────────────────────────────────────────────
const MEDICAL_DICT = {
  "hypertension": "high blood pressure",
  "hyperlipidemia": "high cholesterol",
  "myocardial infarction": "heart attack",
  "cerebrovascular accident": "stroke",
  "dyspnea": "difficulty breathing",
  "tachycardia": "fast heartbeat",
  "bradycardia": "slow heartbeat",
  "edema": "swelling",
  "pyrexia": "fever",
  "analgesic": "pain reliever",
  "antihypertensive": "blood pressure medicine",
  "anticoagulant": "blood thinner",
  "diuretic": "water pill",
  "statin": "cholesterol medicine",
  "prophylactic": "preventive",
  "subcutaneous": "under the skin",
  "intravenous": "through the vein",
  "contraindicated": "not allowed",
  "prescribed": "given by your doctor",
  "dosage": "amount of medicine",
  "mg": "mg",
  "prn": "when needed",
  "qd": "once a day",
  "bid": "twice a day",
  "tid": "three times a day",
  "qid": "four times a day",
};

function simplifyText(text, lang) {
  if (!text) return "";
  let result = text.toLowerCase();
  Object.entries(MEDICAL_DICT).forEach(([med, simple]) => {
    result = result.replace(new RegExp(med, "gi"), simple);
  });
  const capitalized = result.charAt(0).toUpperCase() + result.slice(1);
  return capitalized;
}

// ─────────────────────────────────────────────
// GENERATE SIMPLE ADVICE
// ─────────────────────────────────────────────
function generateSimpleAdvice(data, lang) {
  const parts = [];
  if (data.medicines) parts.push(lang === "kn" ? "ಔಷಧಿ ಸಮಯಕ್ಕೆ ತೆಗೆಕೊಳ್ಳಿ" : "Take your medicines exactly as prescribed");
  if (data.diet) parts.push(lang === "kn" ? "ಡಾಕ್ಟರ್ ಹೇಳಿದ ಆಹಾರ ತಿನ್ನಿ" : "Follow your diet instructions carefully");
  if (data.activity) parts.push(lang === "kn" ? "ವಿಶ್ರಾಂತಿ ತೆಗೆಕೊಳ್ಳಿ ಮತ್ತು ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯಿರಿ" : "Rest well and drink plenty of water");
  if (data.warnings) parts.push(lang === "kn" ? "ಸಮಸ್ಯೆ ಆದರೆ ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಬನ್ನಿ" : "Come to the hospital immediately if you notice warning signs");
  if (parts.length === 0) {
    return lang === "kn"
      ? "ಔಷಧಿ ತೆಗೆಕೊಳ್ಳಿ, ನೀರು ಕುಡಿಯಿರಿ, ವಿಶ್ರಾಂತಿ ತೆಗೆಕೊಳ್ಳಿ."
      : "Take your medicines, drink water, and rest well.";
  }
  return parts.join(". ") + ".";
}

// ─────────────────────────────────────────────
// ROUTES
// ─────────────────────────────────────────────
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Discharge Compass server running" });
});

app.post("/generate-discharge", (req, res) => {
  const data = req.body;
  const lang = data.lang || "en";

  // Basic validation
  if (!data.name || !data.age || !data.diagnosis || !data.medicines) {
    return res.status(400).json({ error: "Required fields missing: name, age, diagnosis, medicines" });
  }

  const ageNum = parseInt(data.age);
  if (isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
    return res.status(400).json({ error: "Invalid age" });
  }

  const response = {
    name: data.name.trim(),
    age: ageNum,
    diagnosis: simplifyText(data.diagnosis, lang),
    medicines: data.medicines.trim(),
    diet: data.diet ? simplifyText(data.diet, lang) : "",
    activity: data.activity ? simplifyText(data.activity, lang) : "",
    warnings: data.warnings ? simplifyText(data.warnings, lang) : "",
    followup: data.followup || "",
    simpleAdvice: generateSimpleAdvice(data, lang),
    generatedAt: new Date().toISOString(),
    lang,
  };

  res.json(response);
});

// ─────────────────────────────────────────────
// START SERVER
// ─────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Discharge Compass server running at http://localhost:${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/health`);
});
