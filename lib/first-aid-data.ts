import type { Language } from "./translations"

export type InjuryType =
  | "cut_wound"
  | "burn"
  | "fracture_sprain"
  | "animal_bite"
  | "fever"
  | "food_poisoning"
  | "nose_bleeding"

export type PainLevel = "low" | "medium" | "high"
export type AgeGroup = "child" | "adult" | "elderly"
export type Severity = "mild" | "serious" | "emergency"

export interface UserProfile {
  name: string
  age: number
  ageGroup: AgeGroup
  bloodGroup: string
  allergies: string
  conditions: string[]
  emergencyContact: string
}

export interface SymptomData {
  painLevel: PainLevel
  bleeding: boolean
  swelling: boolean
  conscious: boolean
}

export interface AssessmentResult {
  riskScore: number
  severity: Severity
  materials: string[]
  immediateActions: string[]
  first5Minutes: string[]
  after30Minutes: string[]
  dos: string[]
  donts: string[]
  preventionTips: string[]
  whenToSeeDoctor: string[]
  estimatedRecovery: string
}

export function calculateRiskScore(
  symptoms: SymptomData,
  profile: UserProfile | null
): number {
  let score = 0

  if (symptoms.painLevel === "high") score += 3
  else if (symptoms.painLevel === "medium") score += 1

  if (symptoms.bleeding) score += 3
  if (symptoms.swelling) score += 2
  if (!symptoms.conscious) score += 5

  if (profile) {
    if (profile.ageGroup === "child" || profile.ageGroup === "elderly") score += 1
    if (profile.conditions.length > 0 && !profile.conditions.includes("none")) score += 2
  }

  return Math.min(score, 10)
}

export function getSeverity(riskScore: number): Severity {
  if (riskScore <= 3) return "mild"
  if (riskScore <= 6) return "serious"
  return "emergency"
}

interface GuidanceData {
  materials: Record<Language, string[]>
  immediateActions: Record<Language, string[]>
  first5Minutes: Record<Language, string[]>
  after30Minutes: Record<Language, string[]>
  dos: Record<Language, string[]>
  donts: Record<Language, string[]>
  preventionTips: Record<Language, string[]>
  whenToSeeDoctor: Record<Language, string[]>
  estimatedRecovery: Record<Language, string>
}

const guidanceDatabase: Record<InjuryType, GuidanceData> = {
  cut_wound: {
    materials: {
      en: ["Clean cloth or gauze", "Clean water", "Antiseptic solution", "Medical tape or bandage", "Gloves (if available)"],
      hi: ["साफ कपड़ा या गॉज", "साफ पानी", "एंटीसेप्टिक घोल", "मेडिकल टेप या पट्टी", "दस्ताने (अगर उपलब्ध हो)"],
    },
    immediateActions: {
      en: ["Apply direct pressure to stop bleeding", "Clean the wound with clean water", "Apply antiseptic if available", "Cover with clean bandage"],
      hi: ["खून रोकने के लिए सीधे दबाव डालें", "साफ पानी से घाव धोएं", "अगर उपलब्ध हो तो एंटीसेप्टिक लगाएं", "साफ पट्टी से ढकें"],
    },
    first5Minutes: {
      en: ["Keep applying pressure for at least 5 minutes", "Do not remove the cloth if blood soaks through - add another layer", "Elevate the injured area above heart level if possible", "Check if bleeding is slowing down"],
      hi: ["कम से कम 5 मिनट तक दबाव बनाए रखें", "अगर खून भीग जाए तो कपड़ा न हटाएं - एक और परत लगाएं", "अगर संभव हो तो घायल क्षेत्र को हृदय स्तर से ऊपर रखें", "जांचें कि खून कम हो रहा है या नहीं"],
    },
    after30Minutes: {
      en: ["Change bandage if soaked", "Check for signs of infection (redness, warmth, swelling)", "Keep the wound clean and dry", "Monitor for any unusual pain or discharge"],
      hi: ["अगर पट्टी भीग जाए तो बदलें", "संक्रमण के लक्षण जांचें (लालिमा, गर्मी, सूजन)", "घाव को साफ और सूखा रखें", "किसी भी असामान्य दर्द या स्राव की निगरानी करें"],
    },
    dos: {
      en: ["Keep the wound clean", "Change bandages regularly", "Watch for signs of infection", "Seek medical help if wound is deep"],
      hi: ["घाव को साफ रखें", "पट्टी नियमित रूप से बदलें", "संक्रमण के लक्षणों पर नज़र रखें", "अगर घाव गहरा हो तो चिकित्सा सहायता लें"],
    },
    donts: {
      en: ["Do not use dirty cloth on wound", "Do not pick at scabs", "Do not apply turmeric or other home remedies on deep wounds", "Do not ignore signs of infection"],
      hi: ["घाव पर गंदा कपड़ा न लगाएं", "पपड़ी न उतारें", "गहरे घावों पर हल्दी या अन्य घरेलू उपचार न लगाएं", "संक्रमण के लक्षणों की अनदेखी न करें"],
    },
    preventionTips: {
      en: ["Handle sharp objects carefully", "Keep first aid kit at home", "Wear protective gloves when needed", "Keep tetanus vaccination up to date"],
      hi: ["नुकीली वस्तुओं को सावधानी से संभालें", "घर पर प्राथमिक चिकित्सा किट रखें", "जरूरत पड़ने पर सुरक्षात्मक दस्ताने पहनें", "टेटनस का टीका अपडेट रखें"],
    },
    whenToSeeDoctor: {
      en: ["Bleeding does not stop after 10 minutes of pressure", "Wound is deep or gaping", "Signs of infection appear", "Object is embedded in wound", "Wound is on face or near joints"],
      hi: ["10 मिनट दबाव के बाद भी खून नहीं रुकता", "घाव गहरा या खुला हो", "संक्रमण के लक्षण दिखें", "कोई वस्तु घाव में फंसी हो", "घाव चेहरे या जोड़ों के पास हो"],
    },
    estimatedRecovery: { en: "3-7 days for minor cuts, 2-4 weeks for deeper wounds", hi: "छोटे कट के लिए 3-7 दिन, गहरे घावों के लिए 2-4 सप्ताह" },
  },
  burn: {
    materials: {
      en: ["Cool running water", "Clean cloth or sterile gauze", "Burn cream or aloe vera", "Pain reliever (if available)", "Plastic wrap or clean bag"],
      hi: ["ठंडा बहता पानी", "साफ कपड़ा या स्टेराइल गॉज", "बर्न क्रीम या एलोवेरा", "दर्द निवारक (अगर उपलब्ध हो)", "प्लास्टिक रैप या साफ बैग"],
    },
    immediateActions: {
      en: ["Cool the burn under running water for 10-20 minutes", "Remove jewelry or tight clothing near the burn", "Cover loosely with clean cloth", "Do NOT apply ice, butter, or toothpaste"],
      hi: ["10-20 मिनट तक बहते पानी के नीचे जलन को ठंडा करें", "जलन के पास गहने या तंग कपड़े हटाएं", "साफ कपड़े से ढीला ढकें", "बर्फ, मक्खन, या टूथपेस्ट न लगाएं"],
    },
    first5Minutes: {
      en: ["Continue cooling with water", "Do not break blisters", "Cover with clean, non-fluffy material", "Give sips of water if conscious"],
      hi: ["पानी से ठंडा करना जारी रखें", "छाले न फोड़ें", "साफ, गैर-रोएंदार सामग्री से ढकें", "होश में हो तो पानी के घूंट दें"],
    },
    after30Minutes: {
      en: ["Apply burn cream or aloe vera if minor burn", "Keep area elevated", "Monitor for shock symptoms", "Cover loosely to prevent infection"],
      hi: ["अगर मामूली जलन हो तो बर्न क्रीम या एलोवेरा लगाएं", "क्षेत्र को ऊंचा रखें", "सदमे के लक्षणों की निगरानी करें", "संक्रमण रोकने के लिए ढीला ढकें"],
    },
    dos: {
      en: ["Cool with clean running water", "Cover with sterile dressing", "Seek medical help for severe burns", "Keep the person comfortable"],
      hi: ["साफ बहते पानी से ठंडा करें", "स्टेराइल ड्रेसिंग से ढकें", "गंभीर जलन के लिए चिकित्सा सहायता लें", "व्यक्ति को आरामदायक रखें"],
    },
    donts: {
      en: ["Do NOT apply ice directly", "Do NOT use butter, oil, or toothpaste", "Do NOT break blisters", "Do NOT remove stuck clothing from burn"],
      hi: ["बर्फ सीधे न लगाएं", "मक्खन, तेल, या टूथपेस्ट न लगाएं", "छाले न फोड़ें", "जलन से चिपके कपड़े न हटाएं"],
    },
    preventionTips: {
      en: ["Keep children away from hot surfaces", "Use oven mitts when cooking", "Check water temperature before bathing", "Keep fire extinguisher accessible"],
      hi: ["बच्चों को गर्म सतहों से दूर रखें", "खाना बनाते समय ओवन मिट्ट का उपयोग करें", "नहाने से पहले पानी का तापमान जांचें", "अग्निशामक यंत्र सुलभ रखें"],
    },
    whenToSeeDoctor: {
      en: ["Burn is larger than palm size", "Burn is on face, hands, or genitals", "Burn appears white or charred", "Person is a child or elderly", "Signs of infection develop"],
      hi: ["जलन हथेली से बड़ी हो", "जलन चेहरे, हाथों, या जननांगों पर हो", "जलन सफेद या काली दिखे", "व्यक्ति बच्चा या वृद्ध हो", "संक्रमण के लक्षण विकसित हों"],
    },
    estimatedRecovery: { en: "1-2 weeks for minor burns, several weeks for moderate burns", hi: "मामूली जलन के लिए 1-2 सप्ताह, मध्यम जलन के लिए कई सप्ताह" },
  },
  fracture_sprain: {
    materials: {
      en: ["Splint material (stick, cardboard)", "Cloth strips for binding", "Ice pack or cold compress", "Sling material (dupatta or cloth)", "Pain reliever (if available)"],
      hi: ["स्प्लिंट सामग्री (लकड़ी, गत्ता)", "बांधने के लिए कपड़े की पट्टियां", "आइस पैक या ठंडी सिकाई", "गोफन सामग्री (दुपट्टा या कपड़ा)", "दर्द निवारक (अगर उपलब्ध हो)"],
    },
    immediateActions: {
      en: ["Do not move the injured limb", "Immobilize the area with a splint", "Apply ice pack wrapped in cloth", "Keep the person still and calm"],
      hi: ["घायल अंग को न हिलाएं", "स्प्लिंट से क्षेत्र को स्थिर करें", "कपड़े में लपेटा आइस पैक लगाएं", "व्यक्ति को स्थिर और शांत रखें"],
    },
    first5Minutes: {
      en: ["Support the injured area", "Apply RICE method: Rest, Ice, Compression, Elevation", "Check circulation below the injury", "Do not try to realign bones"],
      hi: ["घायल क्षेत्र को सहारा दें", "RICE विधि लगाएं: आराम, बर्फ, दबाव, ऊंचाई", "चोट के नीचे रक्त संचार जांचें", "हड्डियों को सीधा करने की कोशिश न करें"],
    },
    after30Minutes: {
      en: ["Continue with ice (20 minutes on, 20 minutes off)", "Monitor for increased swelling", "Keep limb elevated", "Prepare for medical transport"],
      hi: ["बर्फ जारी रखें (20 मिनट लगाएं, 20 मिनट हटाएं)", "बढ़ती सूजन की निगरानी करें", "अंग को ऊंचा रखें", "चिकित्सा परिवहन के लिए तैयार रहें"],
    },
    dos: {
      en: ["Immobilize the injury", "Apply cold compress", "Elevate the injured limb", "Seek immediate medical attention"],
      hi: ["चोट को स्थिर करें", "ठंडी सिकाई लगाएं", "घायल अंग को ऊंचा रखें", "तुरंत चिकित्सा सहायता लें"],
    },
    donts: {
      en: ["Do NOT move the injured person unnecessarily", "Do NOT try to set the bone", "Do NOT apply heat", "Do NOT massage the injured area"],
      hi: ["घायल व्यक्ति को अनावश्यक रूप से न हिलाएं", "हड्डी जोड़ने की कोशिश न करें", "गर्मी न लगाएं", "घायल क्षेत्र की मालिश न करें"],
    },
    preventionTips: {
      en: ["Wear proper footwear", "Exercise regularly to strengthen muscles", "Use handrails on stairs", "Be careful on wet surfaces"],
      hi: ["उचित जूते पहनें", "मांसपेशियों को मजबूत करने के लिए नियमित व्यायाम करें", "सीढ़ियों पर रेलिंग का उपयोग करें", "गीली सतहों पर सावधान रहें"],
    },
    whenToSeeDoctor: {
      en: ["Bone is visible through skin", "Limb appears deformed", "Cannot move the affected area", "Severe swelling or bruising", "Numbness below the injury"],
      hi: ["हड्डी त्वचा से दिख रही हो", "अंग विकृत दिखे", "प्रभावित क्षेत्र हिला न सकें", "गंभीर सूजन या चोट", "चोट के नीचे सुन्नता"],
    },
    estimatedRecovery: { en: "2-6 weeks for sprains, 6-8 weeks for fractures", hi: "मोच के लिए 2-6 सप्ताह, फ्रैक्चर के लिए 6-8 सप्ताह" },
  },
  animal_bite: {
    materials: {
      en: ["Clean water and soap", "Antiseptic solution (Dettol/Betadine)", "Sterile bandage or clean cloth", "Gloves (if available)"],
      hi: ["साफ पानी और साबुन", "एंटीसेप्टिक घोल (डेटॉल/बीटाडीन)", "स्टेराइल पट्टी या साफ कपड़ा", "दस्ताने (अगर उपलब्ध हो)"],
    },
    immediateActions: {
      en: ["Wash the wound with soap and running water for 15 minutes", "Apply antiseptic solution", "Cover with clean bandage", "Note details about the animal (stray/pet, vaccinated/not)"],
      hi: ["15 मिनट तक साबुन और बहते पानी से घाव धोएं", "एंटीसेप्टिक घोल लगाएं", "साफ पट्टी से ढकें", "जानवर के बारे में विवरण नोट करें (आवारा/पालतू, टीकाकरण किया/नहीं)"],
    },
    first5Minutes: {
      en: ["Continue washing wound thoroughly", "Let wound bleed slightly to flush out germs", "Do NOT close the wound tightly", "Prepare to go to hospital for anti-rabies treatment"],
      hi: ["घाव को अच्छी तरह धोना जारी रखें", "कीटाणुओं को बहाने के लिए घाव से थोड़ा खून बहने दें", "घाव को कसकर बंद न करें", "एंटी-रेबीज उपचार के लिए अस्पताल जाने की तैयारी करें"],
    },
    after30Minutes: {
      en: ["Proceed to nearest hospital", "Get anti-rabies vaccination", "Get tetanus shot if not updated", "Monitor for signs of infection"],
      hi: ["निकटतम अस्पताल जाएं", "एंटी-रेबीज टीकाकरण कराएं", "अगर अपडेट न हो तो टेटनस का टीका लगवाएं", "संक्रमण के लक्षणों की निगरानी करें"],
    },
    dos: {
      en: ["Wash immediately with soap and water", "Visit hospital within 24 hours", "Complete full course of rabies vaccination", "Keep wound clean"],
      hi: ["तुरंत साबुन और पानी से धोएं", "24 घंटे के भीतर अस्पताल जाएं", "रेबीज टीकाकरण का पूरा कोर्स लें", "घाव साफ रखें"],
    },
    donts: {
      en: ["Do NOT apply turmeric or other substances", "Do NOT suture the wound immediately", "Do NOT ignore even minor bites", "Do NOT delay hospital visit"],
      hi: ["हल्दी या अन्य पदार्थ न लगाएं", "घाव को तुरंत सिलें नहीं", "छोटे काटने को भी अनदेखा न करें", "अस्पताल जाने में देरी न करें"],
    },
    preventionTips: {
      en: ["Avoid approaching stray animals", "Vaccinate pet animals regularly", "Teach children not to disturb animals while eating", "Report stray animal issues to local authorities"],
      hi: ["आवारा जानवरों के पास न जाएं", "पालतू जानवरों का नियमित टीकाकरण कराएं", "बच्चों को सिखाएं कि खाते समय जानवरों को परेशान न करें", "आवारा जानवरों की समस्या स्थानीय अधिकारियों को बताएं"],
    },
    whenToSeeDoctor: {
      en: ["Immediately for all animal bites", "Bite is from stray/unknown animal", "Deep or multiple bite wounds", "Signs of infection (fever, redness)", "Any bite near face or neck"],
      hi: ["सभी जानवरों के काटने पर तुरंत", "आवारा/अज्ञात जानवर का काटना", "गहरे या कई काटने के घाव", "संक्रमण के लक्षण (बुखार, लालिमा)", "चेहरे या गर्दन के पास कोई काटना"],
    },
    estimatedRecovery: { en: "1-2 weeks with proper treatment, requires full vaccination course", hi: "उचित उपचार से 1-2 सप्ताह, पूर्ण टीकाकरण कोर्स आवश्यक" },
  },
  fever: {
    materials: {
      en: ["Thermometer", "Clean cloth for cold compress", "Clean drinking water", "Light blanket", "ORS packet (if available)"],
      hi: ["थर्मामीटर", "ठंडी सिकाई के लिए साफ कपड़ा", "साफ पीने का पानी", "हल्का कंबल", "ORS पैकेट (अगर उपलब्ध हो)"],
    },
    immediateActions: {
      en: ["Check temperature with thermometer", "Give plenty of fluids", "Apply cold compress on forehead", "Keep in well-ventilated room"],
      hi: ["थर्मामीटर से तापमान जांचें", "भरपूर तरल पदार्थ दें", "माथे पर ठंडी सिकाई लगाएं", "हवादार कमरे में रखें"],
    },
    first5Minutes: {
      en: ["Remove excess clothing", "Apply lukewarm water sponge on body", "Give ORS or water", "Monitor temperature"],
      hi: ["अतिरिक्त कपड़े हटाएं", "शरीर पर गुनगुने पानी से स्पंज करें", "ORS या पानी दें", "तापमान की निगरानी करें"],
    },
    after30Minutes: {
      en: ["Recheck temperature", "Continue fluids", "Rest in comfortable position", "Monitor for worsening symptoms"],
      hi: ["तापमान दोबारा जांचें", "तरल पदार्थ जारी रखें", "आरामदायक स्थिति में आराम करें", "बिगड़ते लक्षणों की निगरानी करें"],
    },
    dos: {
      en: ["Stay hydrated", "Rest adequately", "Wear light clothing", "Take temperature regularly"],
      hi: ["हाइड्रेटेड रहें", "पर्याप्त आराम करें", "हल्के कपड़े पहनें", "नियमित रूप से तापमान लें"],
    },
    donts: {
      en: ["Do NOT use ice cold water for sponging", "Do NOT bundle up in heavy blankets", "Do NOT ignore fever above 103F", "Do NOT skip fluids"],
      hi: ["स्पंजिंग के लिए बर्फ का ठंडा पानी न उपयोग करें", "भारी कंबल में न लपेटें", "103F से ऊपर बुखार को अनदेखा न करें", "तरल पदार्थ न छोड़ें"],
    },
    preventionTips: {
      en: ["Maintain good hygiene", "Eat nutritious food", "Get adequate sleep", "Stay away from sick people"],
      hi: ["अच्छी स्वच्छता बनाए रखें", "पौष्टिक भोजन खाएं", "पर्याप्त नींद लें", "बीमार लोगों से दूर रहें"],
    },
    whenToSeeDoctor: {
      en: ["Temperature above 103F (39.4C)", "Fever lasting more than 3 days", "Stiff neck or severe headache", "Rash appears with fever", "Child under 3 months with any fever"],
      hi: ["तापमान 103F (39.4C) से ऊपर", "3 दिन से अधिक बुखार", "गर्दन अकड़ना या गंभीर सिरदर्द", "बुखार के साथ दाने", "3 महीने से कम उम्र का बच्चा जिसे कोई बुखार हो"],
    },
    estimatedRecovery: { en: "2-5 days for common fever with rest and hydration", hi: "आराम और हाइड्रेशन से सामान्य बुखार के लिए 2-5 दिन" },
  },
  food_poisoning: {
    materials: {
      en: ["ORS packets or salt-sugar solution", "Clean drinking water", "Light blanket", "Bucket/basin", "Electrolyte drinks"],
      hi: ["ORS पैकेट या नमक-चीनी का घोल", "साफ पीने का पानी", "हल्का कंबल", "बाल्टी/बेसिन", "इलेक्ट्रोलाइट पेय"],
    },
    immediateActions: {
      en: ["Give small sips of ORS or clean water frequently", "Let the person rest", "Do NOT force food", "Monitor for dehydration signs"],
      hi: ["बार-बार ORS या साफ पानी के छोटे घूंट दें", "व्यक्ति को आराम करने दें", "जबरदस्ती खाना न दें", "निर्जलीकरण के लक्षणों की निगरानी करें"],
    },
    first5Minutes: {
      en: ["Prepare ORS: 1 liter water + 6 tsp sugar + 0.5 tsp salt", "Position person comfortably", "Keep bucket nearby for vomiting", "Note what food was consumed"],
      hi: ["ORS तैयार करें: 1 लीटर पानी + 6 चम्मच चीनी + 0.5 चम्मच नमक", "व्यक्ति को आराम से बिठाएं", "उल्टी के लिए बाल्टी पास रखें", "नोट करें कि कौन सा भोजन खाया था"],
    },
    after30Minutes: {
      en: ["Continue ORS in small amounts", "Check for signs of improvement", "Avoid solid food for now", "Monitor urine color (dark = dehydrated)"],
      hi: ["छोटी मात्रा में ORS जारी रखें", "सुधार के लक्षण जांचें", "अभी ठोस भोजन से बचें", "पेशाब का रंग जांचें (गहरा = निर्जलित)"],
    },
    dos: {
      en: ["Keep hydrated with ORS", "Rest completely", "Eat bland food when ready (khichdi, toast)", "Wash hands frequently"],
      hi: ["ORS से हाइड्रेटेड रहें", "पूरा आराम करें", "जब तैयार हों तो सादा भोजन खाएं (खिचड़ी, टोस्ट)", "बार-बार हाथ धोएं"],
    },
    donts: {
      en: ["Do NOT eat spicy or oily food", "Do NOT take anti-diarrhea medicine without doctor", "Do NOT drink milk or caffeinated drinks", "Do NOT ignore bloody stool"],
      hi: ["मसालेदार या तैलीय भोजन न खाएं", "डॉक्टर के बिना दस्त-रोधी दवा न लें", "दूध या कैफीन युक्त पेय न पिएं", "खूनी मल की अनदेखी न करें"],
    },
    preventionTips: {
      en: ["Wash hands before eating", "Eat freshly cooked food", "Drink clean/boiled water", "Check food expiry dates", "Avoid street food in unhygienic conditions"],
      hi: ["खाने से पहले हाथ धोएं", "ताजा पका हुआ भोजन खाएं", "साफ/उबला पानी पिएं", "भोजन की समाप्ति तिथि जांचें", "अस्वच्छ परिस्थितियों में स्ट्रीट फूड से बचें"],
    },
    whenToSeeDoctor: {
      en: ["Blood in vomit or stool", "High fever with diarrhea", "Cannot keep any fluids down", "Severe abdominal pain", "Symptoms last more than 2 days"],
      hi: ["उल्टी या मल में खून", "दस्त के साथ तेज बुखार", "कोई भी तरल पदार्थ नहीं रख पा रहे", "गंभीर पेट दर्द", "लक्षण 2 दिन से अधिक"],
    },
    estimatedRecovery: { en: "1-3 days for mild cases with proper hydration", hi: "उचित हाइड्रेशन के साथ हल्के मामलों में 1-3 दिन" },
  },
  nose_bleeding: {
    materials: {
      en: ["Clean cloth or tissue", "Ice pack or cold compress", "Bowl for catching blood", "Chair for sitting"],
      hi: ["साफ कपड़ा या टिशू", "आइस पैक या ठंडी सिकाई", "खून पकड़ने के लिए कटोरा", "बैठने के लिए कुर्सी"],
    },
    immediateActions: {
      en: ["Sit upright and lean slightly forward", "Pinch the soft part of nose firmly", "Breathe through mouth", "Apply cold compress on bridge of nose"],
      hi: ["सीधे बैठें और थोड़ा आगे झुकें", "नाक के मुलायम हिस्से को मजबूती से दबाएं", "मुंह से सांस लें", "नाक के पुल पर ठंडी सिकाई लगाएं"],
    },
    first5Minutes: {
      en: ["Continue pinching nose for at least 10 minutes", "Do NOT check if bleeding stopped before 10 minutes", "Keep leaning forward to avoid swallowing blood", "Stay calm"],
      hi: ["कम से कम 10 मिनट तक नाक दबाए रखें", "10 मिनट से पहले न जांचें कि खून रुका या नहीं", "खून निगलने से बचने के लिए आगे झुके रहें", "शांत रहें"],
    },
    after30Minutes: {
      en: ["Release pressure gently and check", "If still bleeding, repeat for another 10 minutes", "Avoid blowing nose for several hours", "Apply petroleum jelly inside nose if available"],
      hi: ["धीरे से दबाव छोड़ें और जांचें", "अगर अभी भी खून बह रहा है, 10 मिनट और दोहराएं", "कई घंटों तक नाक न छिनकें", "अगर उपलब्ध हो तो नाक के अंदर पेट्रोलियम जेली लगाएं"],
    },
    dos: {
      en: ["Sit upright and lean forward", "Pinch nose for 10 minutes continuously", "Apply ice on nose bridge", "Breathe through mouth"],
      hi: ["सीधे बैठें और आगे झुकें", "लगातार 10 मिनट तक नाक दबाएं", "नाक के पुल पर बर्फ लगाएं", "मुंह से सांस लें"],
    },
    donts: {
      en: ["Do NOT tilt head backward", "Do NOT stuff tissue deep into nose", "Do NOT blow nose for hours after", "Do NOT pick your nose"],
      hi: ["सिर पीछे न झुकाएं", "नाक में गहराई तक टिशू न ठूंसें", "बाद में घंटों तक नाक न छिनकें", "नाक में उंगली न डालें"],
    },
    preventionTips: {
      en: ["Keep nasal passages moist", "Avoid picking nose", "Use humidifier in dry weather", "Treat allergies promptly"],
      hi: ["नाक के मार्ग को नम रखें", "नाक में उंगली डालने से बचें", "शुष्क मौसम में ह्यूमिडिफायर का उपयोग करें", "एलर्जी का तुरंत इलाज करें"],
    },
    whenToSeeDoctor: {
      en: ["Bleeding lasts more than 20 minutes", "Bleeding is heavy/rapid", "Caused by injury to head", "Happens frequently", "Person is on blood thinners"],
      hi: ["खून 20 मिनट से अधिक बहता है", "खून भारी/तेज़ बह रहा है", "सिर की चोट के कारण", "बार-बार होता है", "व्यक्ति खून पतला करने की दवा पर है"],
    },
    estimatedRecovery: { en: "Usually stops within 10-20 minutes", hi: "आमतौर पर 10-20 मिनट में रुक जाता है" },
  },
}

export function getGuidance(
  injuryType: InjuryType,
  lang: Language
): Omit<AssessmentResult, "riskScore" | "severity"> {
  const data = guidanceDatabase[injuryType]
  return {
    materials: data.materials[lang],
    immediateActions: data.immediateActions[lang],
    first5Minutes: data.first5Minutes[lang],
    after30Minutes: data.after30Minutes[lang],
    dos: data.dos[lang],
    donts: data.donts[lang],
    preventionTips: data.preventionTips[lang],
    whenToSeeDoctor: data.whenToSeeDoctor[lang],
    estimatedRecovery: data.estimatedRecovery[lang],
  }
}

// Static hospital data for offline support
export interface Hospital {
  name: string
  address: string
  phone: string
  type: string
}

export const hospitalData: Record<string, Hospital[]> = {
  Delhi: [
    { name: "AIIMS Delhi", address: "Ansari Nagar, New Delhi", phone: "011-26588500", type: "Government" },
    { name: "Safdarjung Hospital", address: "Ansari Nagar West, New Delhi", phone: "011-26707437", type: "Government" },
    { name: "Ram Manohar Lohia Hospital", address: "Baba Kharak Singh Marg", phone: "011-23365525", type: "Government" },
  ],
  Mumbai: [
    { name: "KEM Hospital", address: "Acharya Donde Marg, Parel", phone: "022-24136051", type: "Government" },
    { name: "JJ Hospital", address: "Byculla, Mumbai", phone: "022-23735555", type: "Government" },
    { name: "Sion Hospital", address: "Sion, Mumbai", phone: "022-24076381", type: "Government" },
  ],
  Bangalore: [
    { name: "Victoria Hospital", address: "Fort, Bangalore", phone: "080-26701150", type: "Government" },
    { name: "Bowring Hospital", address: "Shivaji Nagar, Bangalore", phone: "080-25591325", type: "Government" },
    { name: "KC General Hospital", address: "Malleshwaram, Bangalore", phone: "080-23568797", type: "Government" },
  ],
  Chennai: [
    { name: "Rajiv Gandhi GGH", address: "Park Town, Chennai", phone: "044-25305000", type: "Government" },
    { name: "Stanley Medical College Hospital", address: "Old Jail Rd, Chennai", phone: "044-25281142", type: "Government" },
    { name: "Kilpauk Medical College Hospital", address: "Kilpauk, Chennai", phone: "044-26432892", type: "Government" },
  ],
  Kolkata: [
    { name: "SSKM Hospital", address: "AJC Bose Road, Kolkata", phone: "033-22041101", type: "Government" },
    { name: "NRS Medical College Hospital", address: "Raja SC Mullick Road", phone: "033-22641981", type: "Government" },
    { name: "Medical College Hospital", address: "College Street, Kolkata", phone: "033-22413636", type: "Government" },
  ],
  Hyderabad: [
    { name: "Osmania General Hospital", address: "Afzalgunj, Hyderabad", phone: "040-24600146", type: "Government" },
    { name: "Gandhi Hospital", address: "Musheerabad, Hyderabad", phone: "040-27505566", type: "Government" },
    { name: "Nizam's Institute (NIMS)", address: "Punjagutta, Hyderabad", phone: "040-23489000", type: "Government" },
  ],
  Ahmedabad: [
    { name: "Civil Hospital", address: "Asarwa, Ahmedabad", phone: "079-22683721", type: "Government" },
    { name: "VS Hospital", address: "Paldi, Ahmedabad", phone: "079-26582390", type: "Government" },
    { name: "LG Hospital", address: "Maninagar, Ahmedabad", phone: "079-25460235", type: "Government" },
  ],
  Pune: [
    { name: "Sassoon General Hospital", address: "Pune Station Area", phone: "020-26128000", type: "Government" },
    { name: "Deenanath Mangeshkar Hospital", address: "Erandwane, Pune", phone: "020-40151000", type: "Private" },
    { name: "KEM Hospital Pune", address: "Rasta Peth, Pune", phone: "020-26126000", type: "Private" },
  ],
  Jaipur: [
    { name: "SMS Hospital", address: "JLN Marg, Jaipur", phone: "0141-2560291", type: "Government" },
    { name: "JK Lone Hospital", address: "JLN Marg, Jaipur", phone: "0141-2711515", type: "Government" },
    { name: "Zanana Hospital", address: "MI Road Area, Jaipur", phone: "0141-2613060", type: "Government" },
  ],
  Lucknow: [
    { name: "KGMU Hospital", address: "Shah Mina Road, Lucknow", phone: "0522-2257540", type: "Government" },
    { name: "Civil Hospital", address: "Lucknow", phone: "0522-2267777", type: "Government" },
    { name: "Ram Manohar Lohia Hospital", address: "Gomti Nagar", phone: "0522-2720600", type: "Government" },
  ],
}

export const cities = Object.keys(hospitalData)

// First Aid Tips data
export interface TipCategory {
  id: string
  titleKey: string
  tips: Record<Language, string[]>
}

export const firstAidTipCategories: TipCategory[] = [
  {
    id: "travel",
    titleKey: "travelTips",
    tips: {
      en: [
        "Always carry a basic first aid kit when traveling",
        "Keep emergency numbers saved offline on your phone",
        "Carry ORS packets for hydration during long trips",
        "Keep prescribed medicines in your carry bag, not in checked luggage",
        "Learn basic first aid before traveling to remote areas",
        "Carry water purification tablets for rural areas",
        "Pack insect repellent for areas with mosquito-borne diseases",
      ],
      hi: [
        "यात्रा करते समय हमेशा बुनियादी प्राथमिक चिकित्सा किट साथ रखें",
        "फोन पर आपातकालीन नंबर ऑफलाइन सहेजकर रखें",
        "लंबी यात्राओं के दौरान हाइड्रेशन के लिए ORS पैकेट रखें",
        "निर्धारित दवाइयां अपने कैरी बैग में रखें, चेक-इन सामान में नहीं",
        "दूरदराज के क्षेत्रों की यात्रा से पहले बुनियादी प्राथमिक चिकित्सा सीखें",
        "ग्रामीण क्षेत्रों के लिए जल शोधन गोलियां ले जाएं",
        "मच्छर जनित बीमारियों वाले क्षेत्रों के लिए कीट विकर्षक पैक करें",
      ],
    },
  },
  {
    id: "emergency",
    titleKey: "basicEmergency",
    tips: {
      en: [
        "108 - Ambulance service (free in most states)",
        "112 - National Emergency Number (police, fire, ambulance)",
        "1098 - Childline for children in distress",
        "181 - Women Helpline",
        "Learn CPR - it can save lives",
        "Know your blood group and family members' blood groups",
        "Keep a list of allergies visible in your wallet",
      ],
      hi: [
        "108 - एम्बुलेंस सेवा (अधिकांश राज्यों में मुफ्त)",
        "112 - राष्ट्रीय आपातकालीन नंबर (पुलिस, अग्निशमन, एम्बुलेंस)",
        "1098 - संकट में बच्चों के लिए चाइल्डलाइन",
        "181 - महिला हेल्पलाइन",
        "CPR सीखें - यह जीवन बचा सकता है",
        "अपना और परिवार के सदस्यों का रक्त समूह जानें",
        "अपने बटुए में एलर्जी की सूची दिखाई देने योग्य रखें",
      ],
    },
  },
  {
    id: "kit",
    titleKey: "firstAidKit",
    tips: {
      en: [
        "Adhesive bandages (Band-Aids) in various sizes",
        "Sterile gauze pads and rolls",
        "Antiseptic solution (Dettol/Savlon)",
        "Cotton rolls and cotton balls",
        "Medical tape and scissors",
        "Thermometer",
        "ORS packets",
        "Pain reliever tablets",
        "Disposable gloves",
        "Tweezers for splinter removal",
        "Emergency contact list",
      ],
      hi: [
        "विभिन्न आकारों में चिपकने वाली पट्टियां (बैंड-एड)",
        "स्टेराइल गॉज पैड और रोल",
        "एंटीसेप्टिक घोल (डेटॉल/सेवलॉन)",
        "कॉटन रोल और कॉटन बॉल",
        "मेडिकल टेप और कैंची",
        "थर्मामीटर",
        "ORS पैकेट",
        "दर्द निवारक गोलियां",
        "डिस्पोजेबल दस्ताने",
        "किरचें निकालने के लिए चिमटी",
        "आपातकालीन संपर्क सूची",
      ],
    },
  },
  {
    id: "safety",
    titleKey: "safetyEducation",
    tips: {
      en: [
        "Never move a person with suspected spinal injury",
        "In case of electric shock, do NOT touch the person directly",
        "During snake bite, keep the person calm and immobilize the bitten limb",
        "For choking: perform Heimlich maneuver (abdominal thrusts)",
        "During seizure: clear area, do NOT put anything in mouth",
        "Heat stroke: move to shade, cool body with wet cloth",
        "Drowning: check breathing first, then start CPR if needed",
      ],
      hi: [
        "संदिग्ध रीढ़ की चोट वाले व्यक्ति को कभी न हिलाएं",
        "बिजली के झटके की स्थिति में, व्यक्ति को सीधे न छुएं",
        "सांप काटने पर, व्यक्ति को शांत रखें और काटे हुए अंग को स्थिर करें",
        "गला अवरुद्ध होने पर: हेमलिच मैन्यूवर (पेट पर दबाव) करें",
        "दौरे के दौरान: क्षेत्र साफ करें, मुंह में कुछ न डालें",
        "हीट स्ट्रोक: छाया में ले जाएं, गीले कपड़े से शरीर ठंडा करें",
        "डूबने पर: पहले सांस जांचें, फिर जरूरत हो तो CPR शुरू करें",
      ],
    },
  },
]
