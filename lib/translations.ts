export type Language = "en" | "hi"

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // App
    appName: "Smart First Aid Recommendation System",
    appTagline: "Empowering rapid response through smart recommendations.",
    disclaimer: "This system provides first aid guidance only. It does not diagnose diseases or prescribe medicine.",

    // Auth
    login: "Login",
    email: "Email",
    password: "Password",
    username: "Username",
    pin: "PIN",
    mobileNumber: "Mobile Number",
    loginWithEmail: "Login with Email",
    loginWithUsername: "Login with Username",
    loginWithMobile: "Login with Mobile",
    emergencyAccess: "Emergency Quick Access",
    emergencyAccessDesc: "Skip login for emergency situations",
    enterEmail: "Enter your email",
    enterPassword: "Enter your password",
    enterUsername: "Enter your username",
    enterPin: "Enter 4-digit PIN",
    enterMobile: "Enter mobile number",
    register: "Register",
    noAccount: "Don't have an account?",
    hasAccount: "Already have an account?",
    createAccount: "Create Account",
    
    // Home
    startFirstAid: "Start First Aid",
    profile: "Profile",
    firstAidTips: "First Aid Tips",
    nearbyHospitals: "Nearby Hospitals",
    welcome: "Welcome",
    quickActions: "Quick Actions",
    
    // Profile
    name: "Name",
    age: "Age",
    ageGroup: "Age Group",
    child: "Child",
    adult: "Adult",
    elderly: "Elderly",
    bloodGroup: "Blood Group",
    knownAllergies: "Known Allergies",
    existingConditions: "Existing Medical Conditions",
    emergencyContact: "Emergency Contact Number",
    saveProfile: "Save Profile",
    profileSaved: "Profile saved successfully",
    enterName: "Enter your name",
    enterAge: "Enter your age",
    selectBloodGroup: "Select blood group",
    enterAllergies: "Enter allergies (comma separated)",
    enterConditions: "Select conditions",
    enterEmergencyContact: "Enter emergency contact number",
    
    // Conditions
    diabetes: "Diabetes",
    asthma: "Asthma",
    highBP: "High Blood Pressure",
    heartDisease: "Heart Disease",
    epilepsy: "Epilepsy",
    none: "None",
    
    // Injury Selection
    selectInjury: "Select Injury Type",
    whatHappened: "What happened?",
    cutWound: "Cut / Wound",
    burn: "Burn",
    fractureSprain: "Fracture / Sprain",
    animalBite: "Animal Bite",
    fever: "Fever",
    foodPoisoning: "Food Poisoning",
    noseBleeding: "Nose Bleeding",
    
  
  
    // Symptoms
    symptoms: "Symptoms",
    describeSymptoms: "Describe the symptoms",
    painLevel: "Pain Level",
    low: "Low",
    medium: "Medium",
    high: "High",
    bleeding: "Bleeding",
    swelling: "Swelling",
    conscious: "Is the person conscious?",
    yes: "Yes",
    no: "No",
    next: "Next",
    back: "Back",
    
    // Location
    selectLocation: "Select Location",
    selectCity: "Select your city",
    hospitalList: "Nearby Hospitals",
    noHospitals: "No hospitals found for this location",
    
    // Guidance
    patientSummary: "Patient Summary",
    injurySummary: "Injury Summary",
    riskScore: "Risk Score",
    severityLevel: "Severity Level",
    severity: "Severity",
    mild: "Mild",
    serious: "Serious",
    emergency: "Emergency",
    requiredMaterials: "Required Materials",
    immediateActions: "Immediate Actions",
    first5Minutes: "First 5 Minutes",
    after30Minutes: "After 30 Minutes",
    dos: "Do's",
    donts: "Don'ts",
    imageGuidance: "Visual Guidance",
    emergencyMode: "EMERGENCY",
    callAmbulance: "CALL 108 - Ambulance",
    callNational: "CALL 112 - National Emergency",
    callEmergencyContact: "Call Emergency Contact",
    bloodGroupAlert: "Blood Group",
    preventionTips: "Prevention Tips",
    whenToSeeDoctor: "When to See a Doctor",
    estimatedRecovery: "Estimated Recovery Time",
    
    // First Aid Tips
    travelTips: "Travel First Aid Tips",
    basicEmergency: "Basic Emergency Awareness",
    firstAidKit: "First Aid Kit Essentials",
    safetyEducation: "Safety Education",
    
    // General
    language: "Language",
    english: "English",
    hindi: "Hindi",
    logout: "Logout",
    cancel: "Cancel",
    save: "Save",
    continue: "Continue",
    getGuidance: "Get First Aid Guidance",
    loading: "Loading...",
  },
  hi: {
    // App
    appName: "प्राथमिक चिकित्सा गाइड",
    appTagline: "स्मार्ट प्राथमिक चिकित्सा सिफारिश प्रणाली",
    disclaimer: "यह प्रणाली केवल प्राथमिक चिकित्सा मार्गदर्शन प्रदान करती है। यह रोगों का निदान या दवा नहीं लिखती।",

    // Auth
    login: "लॉगिन",
    email: "ईमेल",
    password: "पासवर्ड",
    username: "उपयोगकर्ता नाम",
    pin: "पिन",
    mobileNumber: "मोबाइल नंबर",
    loginWithEmail: "ईमेल से लॉगिन",
    loginWithUsername: "उपयोगकर्ता नाम से लॉगिन",
    loginWithMobile: "मोबाइल से लॉगिन",
    emergencyAccess: "आपातकालीन त्वरित पहुंच",
    emergencyAccessDesc: "आपातकालीन स्थिति में लॉगिन छोड़ें",
    enterEmail: "अपना ईमेल दर्ज करें",
    enterPassword: "अपना पासवर्ड दर्ज करें",
    enterUsername: "अपना उपयोगकर्ता नाम दर्ज करें",
    enterPin: "4 अंकों का पिन दर्ज करें",
    enterMobile: "मोबाइल नंबर दर्ज करें",
    register: "पंजीकरण",
    noAccount: "खाता नहीं है?",
    hasAccount: "पहले से खाता है?",
    createAccount: "खाता बनाएं",
    
    // Home
    startFirstAid: "प्राथमिक चिकित्सा शुरू करें",
    profile: "प्रोफ़ाइल",
    firstAidTips: "प्राथमिक चिकित्सा सुझाव",
    nearbyHospitals: "नजदीकी अस्पताल",
    welcome: "स्वागत है",
    quickActions: "त्वरित कार्य",
    
    // Profile
    name: "नाम",
    age: "उम्र",
    ageGroup: "आयु वर्ग",
    child: "बच्चा",
    adult: "वयस्क",
    elderly: "वृद्ध",
    bloodGroup: "रक्त समूह",
    knownAllergies: "ज्ञात एलर्जी",
    existingConditions: "मौजूदा चिकित्सा स्थितियां",
    emergencyContact: "आपातकालीन संपर्क नंबर",
    saveProfile: "प्रोफ़ाइल सहेजें",
    profileSaved: "प्रोफ़ाइल सफलतापूर्वक सहेजी गई",
    enterName: "अपना नाम दर्ज करें",
    enterAge: "अपनी उम्र दर्ज करें",
    selectBloodGroup: "रक्त समूह चुनें",
    enterAllergies: "एलर्जी दर्ज करें (अल्पविराम से अलग)",
    enterConditions: "स्थितियां चुनें",
    enterEmergencyContact: "आपातकालीन संपर्क नंबर दर्ज करें",
    
    // Conditions
    diabetes: "मधुमेह",
    asthma: "दमा",
    highBP: "उच्च रक्तचाप",
    heartDisease: "हृदय रोग",
    epilepsy: "मिर्गी",
    none: "कोई नहीं",
     
    // Injury Selection
    selectInjury: "चोट का प्रकार चुनें",
    whatHappened: "क्या हुआ?",
    cutWound: "कट / घाव",
    burn: "जलना",
    fractureSprain: "फ्रैक्चर / मोच",
    animalBite: "जानवर का काटना",
    fever: "बुखार",
    foodPoisoning: "खाद्य विषाक्तता",
    noseBleeding: "नाक से खून",
    
    
  
    
    
    // Symptoms
    symptoms: "लक्षण",
    describeSymptoms: "लक्षणों का वर्णन करें",
    painLevel: "दर्द का स्तर",
    low: "कम",
    medium: "मध्यम",
    high: "ज़्यादा",
    bleeding: "खून बहना",
    swelling: "सूजन",
    conscious: "क्या व्यक्ति होश में है?",
    yes: "हाँ",
    no: "नहीं",
    next: "आगे",
    back: "पीछे",
    
    // Location
    selectLocation: "स्थान चुनें",
    selectCity: "अपना शहर चुनें",
    hospitalList: "नजदीकी अस्पताल",
    noHospitals: "इस स्थान के लिए कोई अस्पताल नहीं मिला",
    
    // Guidance
    patientSummary: "रोगी सारांश",
    injurySummary: "चोट सारांश",
    riskScore: "जोखिम स्कोर",
    severityLevel: "गंभीरता स्तर",
    severity: "गंभीरता",
    mild: "हल्का",
    serious: "गंभीर",
    emergency: "आपातकाल",
    requiredMaterials: "आवश्यक सामग्री",
    immediateActions: "तत्काल कार्रवाई",
    first5Minutes: "पहले 5 मिनट",
    after30Minutes: "30 मिनट बाद",
    dos: "क्या करें",
    donts: "क्या न करें",
    imageGuidance: "दृश्य मार्गदर्शन",
    emergencyMode: "आपातकाल",
    callAmbulance: "108 पर कॉल करें - एम्बुलेंस",
    callNational: "112 पर कॉल करें - राष्ट्रीय आपातकाल",
    callEmergencyContact: "आपातकालीन संपर्क को कॉल करें",
    bloodGroupAlert: "रक्त समूह",
    preventionTips: "रोकथाम के सुझाव",
    whenToSeeDoctor: "डॉक्टर को कब दिखाएं",
    estimatedRecovery: "अनुमानित ठीक होने का समय",
    
    // First Aid Tips
    travelTips: "यात्रा प्राथमिक चिकित्सा सुझाव",
    basicEmergency: "बुनियादी आपातकालीन जागरूकता",
    firstAidKit: "प्राथमिक चिकित्सा किट आवश्यक वस्तुएं",
    safetyEducation: "सुरक्षा शिक्षा",
    
    // General
    language: "भाषा",
    english: "अंग्रेज़ी",
    hindi: "हिंदी",
    logout: "लॉगआउट",
    cancel: "रद्द करें",
    save: "सहेजें",
    continue: "जारी रखें",
    getGuidance: "प्राथमिक चिकित्सा मार्गदर्शन प्राप्त करें",
    loading: "लोड हो रहा है...",
  },
}

export function t(lang: Language, key: string): string {
  return translations[lang]?.[key] || translations.en[key] || key
}
