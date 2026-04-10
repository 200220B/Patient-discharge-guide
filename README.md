# 🧭 Discharge Compass
### Patient Discharge Instruction Simplifier

> **Goal:** A patient must understand their discharge instructions in under 30 seconds.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📝 Patient Form | Name, age, diagnosis, medicines, diet, activity, warnings, follow-up |
| 🧠 Simplification Engine | Converts complex medical jargon → plain language |
| 🖼️ Visual Mode | Emoji + icon cards, large text for low-literacy users |
| 🌐 Multi-language | English + Kannada (ಕನ್ನಡ) |
| ⚠️ Warning Highlights | Danger signs prominently displayed in red |
| 🎓 Teach-Back | Quiz to verify patient understood instructions |
| ✅ Input Validation | Required fields, age range checks, error messages |
| 🖨️ Print/Save | One-page printable discharge summary |
| 📱 Responsive | Works on tablets and phones |

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Backend Server

```bash
node server.js
```

Server runs at: `http://localhost:5000`

### 3. Open the App

Open `index.html` in your browser (double-click or use a local server).

> **Note:** The app works even without the backend — it has a built-in client-side fallback.

---

## 🗂️ Project Structure

```
discharge-compass/
├── index.html       # Main HTML file (loads React, Tailwind from CDN)
├── app.js           # React frontend (all UI, logic, translations)
├── server.js        # Express backend (API, validation, simplification)
├── package.json     # Node.js dependencies
└── README.md        # This file
```

---

## 🔌 API Reference

### `GET /health`
Returns server status.

```json
{ "status": "ok", "message": "Discharge Compass server running" }
```

### `POST /generate-discharge`
Generates simplified discharge instructions.

**Request Body:**
```json
{
  "name": "Ravi Kumar",
  "age": "58",
  "diagnosis": "hypertension, type 2 diabetes",
  "medicines": "Metformin 500mg twice daily, Amlodipine 5mg once daily",
  "diet": "Avoid sugar, reduce salt",
  "activity": "Light walking only, avoid strenuous activity",
  "warnings": "Chest pain, breathlessness, high fever",
  "followup": "2025-08-10",
  "lang": "en"
}
```

**Response:**
```json
{
  "name": "Ravi Kumar",
  "age": 58,
  "diagnosis": "high blood pressure, type 2 diabetes",
  "medicines": "Metformin 500mg twice daily, Amlodipine 5mg once daily",
  "diet": "Avoid sugar, reduce salt",
  "activity": "Light walking only, avoid strenuous activity",
  "warnings": "Chest pain, difficulty breathing, high fever",
  "followup": "2025-08-10",
  "simpleAdvice": "Take your medicines exactly as prescribed. Follow your diet instructions carefully...",
  "lang": "en"
}
```

---

## 🌐 Language Support

- **English** — Default
- **ಕನ್ನಡ (Kannada)** — Toggle in top-right corner

---

## 🏥 Designed For

- **Elderly patients** — Large text, simple words, visual icons
- **Low-literacy users** — Visual mode with emoji cards
- **Multilingual patients** — Kannada support built-in
- **Nurses/Doctors** — Fast 2-step form entry

---

## 🔒 Validation Rules

| Field | Rule |
|---|---|
| Name | Required |
| Age | Required, must be 1–120 |
| Diagnosis | Required |
| Medicines | Required |
| Diet, Activity, Warnings, Follow-up | Optional |

---

## 📦 Tech Stack

- **Frontend:** React 18 (CDN), Tailwind CSS (CDN), Babel Standalone
- **Backend:** Node.js, Express.js
- **Fonts:** DM Serif Display + DM Sans (Google Fonts)

---

*Built with ❤️ for better patient outcomes.*
