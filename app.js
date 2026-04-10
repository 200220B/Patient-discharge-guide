const { useState, useEffect, useRef } = React;

// ─────────────────────────────────────────────
// TRANSLATIONS
// ─────────────────────────────────────────────
const T = {
  en: {
    title: "Discharge Compass",
    subtitle: "Patient Discharge Instruction Simplifier",
    step1: "Patient Details",
    step2: "Instructions",
    step3: "Your Care Plan",
    name: "Patient Name",
    age: "Age",
    diagnosis: "Diagnosis / Condition",
    medicines: "Medicines Prescribed",
    diet: "Diet Instructions",
    activity: "Activity / Rest",
    warnings: "Warning Signs",
    followup: "Follow-up Date",
    generate: "Generate Care Plan",
    generating: "Simplifying...",
    textMode: "Text",
    visualMode: "Visual",
    printBtn: "Print / Save",
    teachBack: "Test Understanding",
    teachBackTitle: "Quick Check",
    teachBackDesc: "Let's make sure the patient understands:",
    correct: "✅ Correct! Well done.",
    wrong: "❌ Not quite. Please re-read the instructions.",
    namePlaceholder: "e.g. Ravi Kumar",
    agePlaceholder: "e.g. 58",
    diagnosisPlaceholder: "e.g. Type 2 Diabetes, Hypertension",
    medPlaceholder: "e.g. Metformin 500mg twice daily, Amlodipine 5mg once daily",
    dietPlaceholder: "e.g. Avoid sugar, reduce salt, eat fruits and vegetables",
    activityPlaceholder: "e.g. Light walking only, avoid strenuous activity for 2 weeks",
    warningPlaceholder: "e.g. Chest pain, breathlessness, high fever, excessive bleeding",
    followupPlaceholder: "e.g. 2025-08-10",
    errors: {
      name: "Patient name is required",
      age: "Valid age (1–120) is required",
      diagnosis: "Diagnosis is required",
      medicines: "At least one medicine is required",
    },
    sections: {
      medicines: "💊 Medicines",
      diet: "🥗 Diet",
      activity: "🚶 Activity",
      warnings: "⚠️ Warning Signs",
      followup: "📅 Follow-up",
    },
  },
  kn: {
    title: "ಡಿಸ್ಚಾರ್ಜ್ ಕಂಪಾಸ್",
    subtitle: "ರೋಗಿಯ ಡಿಸ್ಚಾರ್ಜ್ ಸೂಚನೆ ಸರಳೀಕರಣ",
    step1: "ರೋಗಿಯ ವಿವರ",
    step2: "ಸೂಚನೆಗಳು",
    step3: "ನಿಮ್ಮ ಆರೋಗ್ಯ ಯೋಜನೆ",
    name: "ರೋಗಿಯ ಹೆಸರು",
    age: "ವಯಸ್ಸು",
    diagnosis: "ರೋಗ / ಸ್ಥಿತಿ",
    medicines: "ಔಷಧಿಗಳು",
    diet: "ಆಹಾರ ಸೂಚನೆ",
    activity: "ಚಟುವಟಿಕೆ / ವಿಶ್ರಾಂತಿ",
    warnings: "ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು",
    followup: "ಮುಂದಿನ ಭೇಟಿ ದಿನಾಂಕ",
    generate: "ಆರೋಗ್ಯ ಯೋಜನೆ ತಯಾರಿಸಿ",
    generating: "ಸರಳೀಕರಿಸುತ್ತಿದ್ದೇವೆ...",
    textMode: "ಪಠ್ಯ",
    visualMode: "ಚಿತ್ರ",
    printBtn: "ಪ್ರಿಂಟ್ / ಉಳಿಸಿ",
    teachBack: "ಅರ್ಥ ಪರೀಕ್ಷಿಸಿ",
    teachBackTitle: "ತ್ವರಿತ ಪರೀಕ್ಷೆ",
    teachBackDesc: "ರೋಗಿಗೆ ಅರ್ಥ ಆಗಿದೆಯೇ ನೋಡೋಣ:",
    correct: "✅ ಸರಿ! ಚೆನ್ನಾಗಿ ಅರ್ಥ ಆಗಿದೆ.",
    wrong: "❌ ತಪ್ಪು. ಮತ್ತೊಮ್ಮೆ ಓದಿ.",
    namePlaceholder: "ಉದಾ. ರವಿ ಕುಮಾರ್",
    agePlaceholder: "ಉದಾ. 58",
    diagnosisPlaceholder: "ಉದಾ. ಮಧುಮೇಹ, ರಕ್ತದೊತ್ತಡ",
    medPlaceholder: "ಉದಾ. ಮೆಟ್‌ಫಾರ್ಮಿನ್ 500mg ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ",
    dietPlaceholder: "ಉದಾ. ಸಕ್ಕರೆ ತಿನ್ನಬೇಡಿ, ಉಪ್ಪು ಕಡಿಮೆ ಮಾಡಿ",
    activityPlaceholder: "ಉದಾ. ಹಗುರ ನಡಿಗೆ ಮಾತ್ರ, 2 ವಾರ ಭಾರ ಕೆಲಸ ಬೇಡ",
    warningPlaceholder: "ಉದಾ. ಎದೆ ನೋವು, ಉಸಿರಾಟ ತೊಂದರೆ, ಹೆಚ್ಚು ಜ್ವರ",
    followupPlaceholder: "ಉದಾ. 2025-08-10",
    errors: {
      name: "ರೋಗಿಯ ಹೆಸರು ಅಗತ್ಯ",
      age: "ಸರಿಯಾದ ವಯಸ್ಸು ನಮೂದಿಸಿ",
      diagnosis: "ರೋಗದ ಹೆಸರು ಅಗತ್ಯ",
      medicines: "ಕನಿಷ್ಠ ಒಂದು ಔಷಧಿ ಅಗತ್ಯ",
    },
    sections: {
      medicines: "💊 ಔಷಧಿಗಳು",
      diet: "🥗 ಆಹಾರ",
      activity: "🚶 ಚಟುವಟಿಕೆ",
      warnings: "⚠️ ಎಚ್ಚರಿಕೆ",
      followup: "📅 ಮುಂದಿನ ಭೇಟಿ",
    },
  },
};

// ─────────────────────────────────────────────
// SIMPLIFICATION ENGINE (client-side fallback)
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
  "metformin": "diabetes medicine (Metformin)",
  "amlodipine": "blood pressure medicine (Amlodipine)",
  "atorvastatin": "cholesterol medicine (Atorvastatin)",
  "prednisone": "steroid medicine (Prednisone)",
};

function simplifyText(text) {
  if (!text) return "";
  let result = text.toLowerCase();
  Object.entries(MEDICAL_DICT).forEach(([med, simple]) => {
    result = result.replace(new RegExp(med, "gi"), simple);
  });
  return result.charAt(0).toUpperCase() + result.slice(1);
}

// ─────────────────────────────────────────────
// VISUAL CARDS DATA
// ─────────────────────────────────────────────
const getVisualCards = (data, lang) => {
  const cards = [];
  if (data.medicines) cards.push({ icon: "💊", title: lang === "kn" ? "ಔಷಧಿ ತೆಗೆಕೊಳ್ಳಿ" : "Take Medicine", detail: simplifyText(data.medicines), color: "#e0f2fe" });
  if (data.diet) cards.push({ icon: "🥗", title: lang === "kn" ? "ಆಹಾರ ನಿಯಮ" : "Follow Diet", detail: simplifyText(data.diet), color: "#dcfce7" });
  if (data.activity) cards.push({ icon: "🛏️", title: lang === "kn" ? "ವಿಶ್ರಾಂತಿ" : "Rest & Activity", detail: simplifyText(data.activity), color: "#fef9c3" });
  if (data.warnings) cards.push({ icon: "🚨", title: lang === "kn" ? "ಡಾಕ್ಟರ್‌ಗೆ ಕರೆ ಮಾಡಿ" : "Call Doctor If", detail: simplifyText(data.warnings), color: "#fee2e2" });
  if (data.followup) cards.push({ icon: "📅", title: lang === "kn" ? "ಭೇಟಿ ದಿನಾಂಕ" : "Next Visit", detail: data.followup, color: "#ede9fe" });
  return cards;
};

// ─────────────────────────────────────────────
// TEACH-BACK QUESTIONS
// ─────────────────────────────────────────────
const getTeachBackQuestion = (data, lang) => {
  if (!data.medicines) return null;
  const med = data.medicines.split(",")[0].trim();
  if (lang === "kn") {
    return {
      question: `ನೀವು ಯಾವ ಔಷಧಿ ತೆಗೆಕೊಳ್ಳಬೇಕು?`,
      options: [
        { text: simplifyText(med), correct: true },
        { text: "ಯಾವುದೂ ಬೇಡ", correct: false },
        { text: "ನಿದ್ರೆಯ ಮಾತ್ರೆ", correct: false },
      ],
    };
  }
  return {
    question: `Which medicine should you take first?`,
    options: [
      { text: simplifyText(med), correct: true },
      { text: "No medicine needed", correct: false },
      { text: "Sleeping pills", correct: false },
    ],
  };
};

// ─────────────────────────────────────────────
// COMPONENTS
// ─────────────────────────────────────────────
function LanguageToggle({ lang, setLang }) {
  return (
    <div style={{ display: "flex", gap: "8px" }}>
      <button className={"btn-outline" + (lang === "en" ? " active" : "")} onClick={() => setLang("en")}>English</button>
      <button className={"btn-outline" + (lang === "kn" ? " active" : "")} onClick={() => setLang("kn")}>ಕನ್ನಡ</button>
    </div>
  );
}

function FieldError({ msg }) {
  if (!msg) return null;
  return <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>⚠ {msg}</p>;
}

function StepIndicator({ current, t }) {
  const steps = [t.step1, t.step2, t.step3];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0", marginBottom: "32px" }}>
      {steps.map((s, i) => (
        <React.Fragment key={i}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
            <div style={{
              width: 32, height: 32, borderRadius: "50%",
              background: i <= current ? "var(--teal)" : "#e7e5e4",
              color: i <= current ? "white" : "#a8a29e",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 700, fontSize: 14,
              transition: "all 0.3s",
            }}>{i + 1}</div>
            <span style={{ fontSize: 12, color: i <= current ? "var(--teal-dark)" : "#a8a29e", fontWeight: 600, whiteSpace: "nowrap" }}>{s}</span>
          </div>
          {i < steps.length - 1 && (
            <div style={{ flex: 1, height: 2, background: i < current ? "var(--teal)" : "#e7e5e4", margin: "0 8px", marginBottom: "20px", transition: "all 0.3s" }}></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

function TeachBack({ data, lang, t, onClose }) {
  const [selected, setSelected] = useState(null);
  const q = getTeachBackQuestion(data, lang);
  if (!q) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999, padding: "20px" }}>
      <div className="card fade-in" style={{ maxWidth: 480, width: "100%", padding: "32px" }}>
        <h3 style={{ fontFamily: "DM Serif Display", fontSize: 22, marginBottom: 8 }}>{t.teachBackTitle}</h3>
        <p style={{ color: "var(--muted)", marginBottom: 20 }}>{t.teachBackDesc}</p>
        <p style={{ fontWeight: 600, marginBottom: 16, fontSize: 16 }}>{q.question}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: 20 }}>
          {q.options.map((opt, i) => (
            <button
              key={i}
              className={"teach-back-option" + (selected === i ? (opt.correct ? " correct" : " wrong") : "")}
              onClick={() => setSelected(i)}
              style={{ textAlign: "left", fontFamily: "DM Sans" }}
            >
              {opt.text}
            </button>
          ))}
        </div>
        {selected !== null && (
          <p className="fade-in" style={{ fontWeight: 600, color: q.options[selected].correct ? "#16a34a" : "#dc2626", marginBottom: 16 }}>
            {q.options[selected].correct ? t.correct : t.wrong}
          </p>
        )}
        <button className="btn-outline" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────
function App() {
  const [lang, setLang] = useState("en");
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", age: "", diagnosis: "", medicines: "", diet: "", activity: "", warnings: "", followup: "" });
  const [errors, setErrors] = useState({});
  const [output, setOutput] = useState(null);
  const [mode, setMode] = useState("text");
  const [loading, setLoading] = useState(false);
  const [showTeach, setShowTeach] = useState(false);
  const t = T[lang];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: null });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = t.errors.name;
    if (!form.age || isNaN(form.age) || form.age < 1 || form.age > 120) errs.age = t.errors.age;
    if (!form.diagnosis.trim()) errs.diagnosis = t.errors.diagnosis;
    if (!form.medicines.trim()) errs.medicines = t.errors.medicines;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const generate = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/generate-discharge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, lang }),
      });
      const data = await res.json();
      setOutput(data);
    } catch (e) {
      // Fallback: simplify client-side
      setOutput({
        name: form.name,
        age: form.age,
        diagnosis: simplifyText(form.diagnosis),
        medicines: form.medicines,
        diet: form.diet,
        activity: form.activity,
        warnings: form.warnings,
        followup: form.followup,
        simpleAdvice: lang === "kn"
          ? `ಔಷಧಿ ಸಮಯಕ್ಕೆ ತೆಗೆಕೊಳ್ಳಿ. ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯಿರಿ. ವಿಶ್ರಾಂತಿ ತೆಗೆಕೊಳ್ಳಿ. ಸಮಸ್ಯೆ ಆದರೆ ತಕ್ಷಣ ಡಾಕ್ಟರ್‌ಗೆ ಕರೆ ಮಾಡಿ.`
          : `Take your medicines on time every day. Drink plenty of water. Get enough rest. If you feel unwell, call your doctor immediately.`,
      });
    }
    setLoading(false);
    setStep(2);
  };

  const printPage = () => window.print();

  // ── STEP 0: Basic Info ──────────────────────
  const Step1 = () => (
    <div className="card fade-in" style={{ padding: "32px", maxWidth: 680, margin: "0 auto" }}>
      <h2 style={{ fontSize: 24, marginBottom: 4 }}>{t.step1}</h2>
      <p style={{ color: "var(--muted)", marginBottom: 28 }}>Enter basic patient information</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <div>
          <label>{t.name}</label>
          <input name="name" value={form.name} placeholder={t.namePlaceholder} onChange={handleChange} className={errors.name ? "error" : ""} />
          <FieldError msg={errors.name} />
        </div>
        <div>
          <label>{t.age}</label>
          <input name="age" value={form.age} type="number" min={1} max={120} placeholder={t.agePlaceholder} onChange={handleChange} className={errors.age ? "error" : ""} />
          <FieldError msg={errors.age} />
        </div>
        <div style={{ gridColumn: "1/-1" }}>
          <label>{t.diagnosis}</label>
          <input name="diagnosis" value={form.diagnosis} placeholder={t.diagnosisPlaceholder} onChange={handleChange} className={errors.diagnosis ? "error" : ""} />
          <FieldError msg={errors.diagnosis} />
        </div>
      </div>
      <div style={{ marginTop: 28, display: "flex", justifyContent: "flex-end" }}>
        <button className="btn-primary" onClick={() => { if (!form.name.trim() || !form.age || !form.diagnosis.trim()) { validate(); } else setStep(1); }}>
          Next →
        </button>
      </div>
    </div>
  );

  // ── STEP 1: Instructions ─────────────────────
  const Step2 = () => (
    <div className="card fade-in" style={{ padding: "32px", maxWidth: 680, margin: "0 auto" }}>
      <h2 style={{ fontSize: 24, marginBottom: 4 }}>{t.step2}</h2>
      <p style={{ color: "var(--muted)", marginBottom: 28 }}>Fill in the discharge instructions</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div>
          <label>{t.medicines} *</label>
          <textarea name="medicines" rows={3} value={form.medicines} placeholder={t.medPlaceholder} onChange={handleChange} className={errors.medicines ? "error" : ""} style={{ resize: "vertical" }} />
          <FieldError msg={errors.medicines} />
        </div>
        <div>
          <label>{t.diet}</label>
          <textarea name="diet" rows={2} value={form.diet} placeholder={t.dietPlaceholder} onChange={handleChange} style={{ resize: "vertical" }} />
        </div>
        <div>
          <label>{t.activity}</label>
          <textarea name="activity" rows={2} value={form.activity} placeholder={t.activityPlaceholder} onChange={handleChange} style={{ resize: "vertical" }} />
        </div>
        <div>
          <label>{t.warnings}</label>
          <textarea name="warnings" rows={2} value={form.warnings} placeholder={t.warningPlaceholder} onChange={handleChange} style={{ resize: "vertical" }} />
        </div>
        <div>
          <label>{t.followup}</label>
          <input name="followup" type="date" value={form.followup} onChange={handleChange} />
        </div>
      </div>
      <div style={{ marginTop: 28, display: "flex", justifyContent: "space-between" }}>
        <button className="btn-outline" onClick={() => setStep(0)}>← Back</button>
        <button className="btn-primary" onClick={generate} disabled={loading}>
          {loading ? t.generating : t.generate}
        </button>
      </div>
    </div>
  );

  // ── STEP 2: Output ───────────────────────────
  const Step3 = () => {
    if (!output) return null;
    const cards = getVisualCards(output, lang);
    return (
      <div className="fade-in" style={{ maxWidth: 760, margin: "0 auto" }}>
        {/* Header */}
        <div className="card" style={{ padding: "28px 32px", marginBottom: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <span className="pill">{lang === "kn" ? "ಡಿಸ್ಚಾರ್ಜ್ ಯೋಜನೆ" : "Discharge Plan"}</span>
              <h2 style={{ fontSize: 28, margin: "8px 0 4px" }}>{output.name}</h2>
              <p style={{ color: "var(--muted)", margin: 0 }}>
                {lang === "kn" ? "ವಯಸ್ಸು" : "Age"}: {output.age} &nbsp;|&nbsp;
                {lang === "kn" ? "ರೋಗ" : "Condition"}: <strong>{output.diagnosis}</strong>
              </p>
            </div>
            <div className="no-print" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <button className={"btn-outline" + (mode === "text" ? " active" : "")} onClick={() => setMode("text")}>{t.textMode}</button>
              <button className={"btn-outline" + (mode === "visual" ? " active" : "")} onClick={() => setMode("visual")}>{t.visualMode}</button>
            </div>
          </div>
        </div>

        {/* Simple Advice Banner */}
        <div style={{ background: "var(--teal)", color: "white", borderRadius: 14, padding: "20px 24px", marginBottom: 20 }}>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, fontWeight: 500 }}>
            💬 {output.simpleAdvice}
          </p>
        </div>

        {mode === "text" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {output.medicines && (
              <div className="card" style={{ padding: 24 }}>
                <h3 style={{ marginBottom: 12, fontSize: 18 }}>{t.sections.medicines}</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {output.medicines.split(",").map((med, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <div className="step-dot">{i + 1}</div>
                      <p style={{ margin: 0, lineHeight: 1.5 }}>{simplifyText(med.trim())}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {output.diet && (
              <div className="card" style={{ padding: 24 }}>
                <h3 style={{ marginBottom: 10, fontSize: 18 }}>{t.sections.diet}</h3>
                <p style={{ margin: 0, lineHeight: 1.7 }}>{simplifyText(output.diet)}</p>
              </div>
            )}
            {output.activity && (
              <div className="card" style={{ padding: 24 }}>
                <h3 style={{ marginBottom: 10, fontSize: 18 }}>{t.sections.activity}</h3>
                <p style={{ margin: 0, lineHeight: 1.7 }}>{simplifyText(output.activity)}</p>
              </div>
            )}
            {output.warnings && (
              <div className="danger-box">
                <h3 style={{ marginBottom: 8, fontSize: 18, color: "#dc2626" }}>{t.sections.warnings}</h3>
                <p style={{ margin: 0, lineHeight: 1.7, color: "#7f1d1d" }}>{simplifyText(output.warnings)}</p>
                <p style={{ margin: "10px 0 0", fontWeight: 700, color: "#dc2626", fontSize: 15 }}>
                  {lang === "kn" ? "⚠️ ಇವು ಕಂಡರೆ ತಕ್ಷಣ ಡಾಕ್ಟರ್‌ಗೆ ಕರೆ ಮಾಡಿ!" : "⚠️ If any of these occur, go to the hospital immediately!"}
                </p>
              </div>
            )}
            {output.followup && (
              <div className="warn-box">
                <h3 style={{ marginBottom: 6, fontSize: 18, color: "#c2410c" }}>{t.sections.followup}</h3>
                <p style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#9a3412" }}>📅 {output.followup}</p>
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
            {cards.map((card, i) => (
              <div key={i} className="visual-card" style={{ background: card.color }}>
                <div style={{ fontSize: 48, marginBottom: 10 }}>{card.icon}</div>
                <h3 style={{ fontSize: 16, marginBottom: 8, fontFamily: "DM Serif Display" }}>{card.title}</h3>
                <p style={{ fontSize: 13, color: "#44403c", margin: 0, lineHeight: 1.5 }}>{card.detail}</p>
              </div>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="no-print" style={{ display: "flex", gap: "12px", marginTop: 24, flexWrap: "wrap" }}>
          <button className="btn-outline" onClick={() => { setStep(0); setOutput(null); }}>← {lang === "kn" ? "ಮತ್ತೆ ಭರ್ತಿ ಮಾಡಿ" : "New Patient"}</button>
          <button className="btn-outline" onClick={() => setShowTeach(true)}>🎓 {t.teachBack}</button>
          <button className="btn-primary" onClick={printPage}>🖨️ {t.printBtn}</button>
        </div>
      </div>
    );
  };

  return (
    <div style={{ minHeight: "100vh", paddingBottom: 60 }}>
      {/* Nav */}
      <nav style={{ background: "white", borderBottom: "1px solid var(--border)", padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 10 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22 }}>🧭 {t.title}</h1>
          <p style={{ margin: 0, fontSize: 12, color: "var(--muted)" }}>{t.subtitle}</p>
        </div>
        <LanguageToggle lang={lang} setLang={setLang} />
      </nav>

      {/* Main */}
      <main style={{ maxWidth: 800, margin: "0 auto", padding: "40px 20px" }}>
        <div className="no-print">
          <StepIndicator current={step} t={t} />
        </div>
        {step === 0 && <Step1 />}
        {step === 1 && <Step2 />}
        {step === 2 && <Step3 />}
      </main>

      {showTeach && output && (
        <TeachBack data={output} lang={lang} t={t} onClose={() => setShowTeach(false)} />
      )}

      {/* Footer */}
      <footer style={{ textAlign: "center", padding: "20px", color: "var(--muted)", fontSize: 13, borderTop: "1px solid var(--border)", background: "white" }}>
        🏥 Discharge Compass — Helping patients understand their care
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
