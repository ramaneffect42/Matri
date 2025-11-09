
const strings = {
  en: {
    appTitle: "Matri — Maternal Health",
    onboarding: "Onboarding",
    preferredLanguage: "Preferred Language (e.g., Hindi)",
    lmp: "LMP (YYYY-MM-DD)",
    saveContinue: "Save & Continue",
    dailyCheckin: "Daily Check-in",
    howFeeling: "How are you feeling today?",
    feelingGood: "Feeling Good",
    severeHeadache: "Severe Headache",
    severeBleeding: "Severe Bleeding",
    submit: "Submit Check-in",
    saved: "Your check-in has been recorded.",
    error: "Error",
    networkError: "Network Error",
    highRisk: "High-Risk Symptom",
    highRiskMsg: "You have selected a high-risk symptom. Please contact your doctor or nearest clinic immediately.",
    home: "Home",
    goCheckin: "Go to Check-in",
    history: "History",
    profile: "Profile",
    caregivers: "Caregivers",
    settings: "Settings",
    addCaregiver: "Add Caregiver",
    caregiverName: "Name",
    caregiverPhone: "Phone",
    save: "Save",
    shareAlert: "Share Alert",
    shareText: "High-risk symptom reported. Please contact me.",
    required: "Please enter Language and LMP (YYYY-MM-DD).",
    invalidLmp: "Invalid LMP format. Use YYYY-MM-DD.",
    logout: "Logout"
  },
  hi: {
    appTitle: "मैत्री — मातृत्व स्वास्थ्य",
    onboarding: "ऑनबोर्डिंग",
    preferredLanguage: "पसंदीदा भाषा (जैसे हिंदी)",
    lmp: "एलएमपी (YYYY-MM-DD)",
    saveContinue: "सेव करें और आगे बढ़ें",
    dailyCheckin: "दैनिक चेक-इन",
    howFeeling: "आज आप कैसा महसूस कर रही हैं?",
    feelingGood: "अच्छा महसूस हो रहा है",
    severeHeadache: "तेज़ सिरदर्द",
    severeBleeding: "अत्यधिक रक्तस्राव",
    submit: "चेक-इन भेजें",
    saved: "आपका चेक-इन सेव हो गया है।",
    error: "त्रुटि",
    networkError: "नेटवर्क त्रुटि",
    highRisk: "उच्च जोखिम लक्षण",
    highRiskMsg: "आपने उच्च जोखिम वाला लक्षण चुना है। कृपया तुरंत डॉक्टर या नज़दीकी क्लिनिक से संपर्क करें।",
    home: "होम",
    goCheckin: "चेक-इन पर जाएं",
    history: "इतिहास",
    profile: "प्रोफ़ाइल",
    caregivers: "देखभालकर्ता",
    settings: "सेटिंग्स",
    addCaregiver: "देखभालकर्ता जोड़ें",
    caregiverName: "नाम",
    caregiverPhone: "फ़ोन",
    save: "सेव",
    shareAlert: "अलर्ट साझा करें",
    shareText: "उच्च जोखिम लक्षण रिपोर्ट किया गया है। कृपया संपर्क करें।",
    required: "कृपया भाषा और एलएमपी (YYYY-MM-DD) दर्ज करें।",
    invalidLmp: "एलएमपी प्रारूप अमान्य है। YYYY-MM-DD का उपयोग करें।",
    logout: "लॉगआउट"
  }
};

let current = "en";

export function setLang(l) { current = strings[l] ? l : "en"; }
export function t(key) { return strings[current][key] || key; }
export function getLang(){ return current; }
export const availableLangs = Object.keys(strings);
