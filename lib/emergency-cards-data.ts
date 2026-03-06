// ============================================================================
// PROFESSIONAL EMERGENCY FIRST AID CARDS
// Smart First Aid Recommendation System
// ============================================================================

import type { Language } from "./translations"

// Emergency Card Interface
export interface EmergencyCard {
  id: string
  titleKey: string
  icon: string
  color: string
  bgColor: string
  category: "injury" | "medical" | "emergency"
  isEmergency: boolean
  content: {
    en: CardContent
    hi: CardContent
  }
}

export interface CardContent {
  title: string
  shortDescription: string
  symptoms: string[]
  immediateActions: string[]
  numberedSteps: { step: number; instruction: string }[]
  whatNotToDo: string[]
  whenToCallEmergency: string[]
  safetyDisclaimer: string
}

// ============================================================================
// 12 PROFESSIONAL EMERGENCY FIRST AID CARDS
// ============================================================================

export const emergencyCards: EmergencyCard[] = [
  {
    id: "bleeding_wounds",
    titleKey: "bleedingOpenWounds",
    icon: "Droplets",
    color: "text-emergency",
    bgColor: "bg-emergency/10",
    category: "injury",
    isEmergency: true,
    content: {
      en: {
        title: "Bleeding & Open Wounds",
        shortDescription: "Severe bleeding from cuts, lacerations, or deep wounds that require immediate attention to prevent blood loss and infection.",
        symptoms: [
          "Visible heavy bleeding that won't stop",
          "Blood spurting or pulsing",
          "Deep cut exposing tissue or bone",
          "Loss of feeling in the injured area",
          "Pale, cold, or clammy skin"
        ],
        immediateActions: [
          "Call emergency services (108) immediately for severe bleeding",
          "Apply direct pressure to the wound using a clean cloth or gauze",
          "If possible, elevate the injured area above heart level",
          "Do NOT remove the cloth if blood soaks through - add more layers on top"
        ],
        numberedSteps: [
          { step: 1, instruction: "Call 108 for ambulance while starting first aid" },
          { step: 2, instruction: "Apply firm, direct pressure with clean cloth for at least 10-15 minutes" },
          { step: 3, instruction: "If blood soaks through, add more cloth layers WITHOUT removing the first one" },
          { step: 4, instruction: "Elevate the wounded area above heart level if possible" },
          { step: 5, instruction: "If on a limb, apply pressure bandage but NOT too tight" },
          { step: 6, instruction: "Monitor for signs of shock: confusion, rapid breathing, weak pulse" },
          { step: 7, instruction: "Keep person warm and calm until help arrives" }
        ],
        whatNotToDo: [
          "Do NOT remove embedded objects from the wound",
          "Do NOT use tourniquet unless trained to do so",
          "Do NOT apply ice directly to the wound",
          "Do NOT delay calling for help in severe cases",
          "Do NOT give anything by mouth to an unconscious person"
        ],
        whenToCallEmergency: [
          "Bleeding does not stop after 10-15 minutes of direct pressure",
          "Blood is spurting or pulsing from the wound",
          "Wound is on neck, chest, abdomen, or groin",
          "Bone or tendon is visible",
          "Person shows signs of shock (fainting, pale skin, rapid breathing)",
          "Amputation or partial amputation has occurred"
        ],
        safetyDisclaimer: "This information is for educational purposes only. Always seek professional medical help in emergencies."
      },
      hi: {
        title: "खून बहाव और खुले घाव",
        shortDescription: "कट, चीरा या गहरे घावों से भारी खून बहाव जिसके लिए तुरंत ध्यान देने की आवश्यकता है।",
        symptoms: [
          "दिखाई देने वाला भारी खून बहाव जो नहीं रुकता",
          "खून का छलकना या दिल की तरह धड़कना",
          "गहरा कट जिसमें ऊतक या हड्डी दिखाई दे",
          "घायल क्षेत्र में सुन्नपन की भावना",
          "पीली, ठंडी या नम त्वचा"
        ],
        immediateActions: [
          "भारी खून बहाव के लिए तुरंत आपातकालीन सेवाओं (108) को कॉल करें",
          "साफ कपड़े या गॉज का उपयोग करके घाव पर सीधा दबाव डालें",
          "अगर संभव हो, घायल क्षेत्र को हृदय स्तर से ऊपर उठाएं",
          "अगर खून भीग जाए तो कपड़ा न हटाएं - ऊपर और परतें लगाएं"
        ],
        numberedSteps: [
          { step: 1, instruction: "पहली मदद शुरू करते हुए एम्बुलेंस (108) को कॉल करें" },
          { step: 2, instruction: "साफ कपड़े से कम से कम 10-15 मिनट के लिए मजबूत, सीधा दबाव डालें" },
          { step: 3, instruction: "अगर खून भीग जाए, तो पहली परत हटाए बिना और कपड़े की परतें लगाएं" },
          { step: 4, instruction: "अगर संभव हो तो घायल क्षेत्र को हृदय स्तर से ऊपर उठाएं" },
          { step: 5, instruction: "अगर अंग पर हो, तो दबाव पट्टी लगाएं लेकिन बहुत कसकर नहीं" },
          { step: 6, instruction: "सदमे के संकेतों की निगरानी करें: भ्रम, तेज सांस, कमजोर नाड़ी" },
          { step: 7, instruction: "व्यक्ति को गर्म और शांत रखें जब तक मदद न पहुंचे" }
        ],
        whatNotToDo: [
          "घाव में फंसी वस्तुओं को न निकालें",
          "जब तक प्रशिक्षित न हों, टूर्निकेट का उपयोग न करें",
          "खून बहाव पर सीधे बर्फ न लगाएं",
          "गंभीर मामलों में मदद के लिए कॉल करने में देरी न करें",
          "बेहोश व्यक्ति को मुंह से कुछ न दें"
        ],
        whenToCallEmergency: [
          "10-15 मिनट के सीधे दबाव के बाद भी खून नहीं रुकता",
          "घाव से खून छलक रहा है या दिल की तरह धड़क रहा है",
          "घाव गर्दन, छाती, पेट या जांघ पर है",
          "हड्डी या टेंडन दिखाई दे रही है",
          "व्यक्ति में सदमे के संकेत दिख रहे हैं",
          "अंग कट गया है"
        ],
        safetyDisclaimer: "यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है। आपात स्थितियों में हमेशा पेशेवर चिकित्सा सहायता लें।"
      }
    }
  },
  {
    id: "burns_scalds",
    titleKey: "burnsScalds",
    icon: "Flame",
    color: "text-warning-foreground",
    bgColor: "bg-warning/20",
    category: "injury",
    isEmergency: true,
    content: {
      en: {
        title: "Burns & Scalds",
        shortDescription: "Tissue damage caused by heat, chemicals, electricity, or sunlight. Requires immediate cooling and proper care to prevent infection and scarring.",
        symptoms: [
          "Red, swollen, or blistered skin",
          "Severe pain at the burn site",
          "White or charred skin (severe burns)",
          "Difficulty breathing if burns are on face/neck",
          "Rapid heart rate"
        ],
        immediateActions: [
          "Cool the burn under clean, cool running water for at least 20 minutes",
          "Remove jewelry or tight clothing near the burn BEFORE swelling starts",
          "Cover with a clean, non-stick cloth or plastic wrap",
          "Do NOT apply ice, butter, toothpaste, or any home remedy"
        ],
        numberedSteps: [
          { step: 1, instruction: "Stop the burning process - remove from heat source if safe" },
          { step: 2, instruction: "Cool the burn under running water for 20+ minutes - NOT ice" },
          { step: 3, instruction: "Remove rings, watches, tight clothing before swelling" },
          { step: 4, instruction: "Do NOT break any blisters - they protect from infection" },
          { step: 5, instruction: "Cover with clean, non-fluffy material (sterile gauze or plastic wrap)" },
          { step: 6, instruction: "For chemical burns, flush with water for 20+ minutes" },
          { step: 7, instruction: "Seek medical help for burns larger than palm, or on face/joints" }
        ],
        whatNotToDo: [
          "Do NOT apply ice directly to burns",
          "Do NOT use butter, oil, toothpaste, or egg white on burns",
          "Do NOT break blisters",
          "Do NOT remove stuck clothing from electrical burns",
          "Do NOT give pain medication by mouth for severe burns"
        ],
        whenToCallEmergency: [
          "Burn is larger than the person's palm",
          "Burn is on face, hands, feet, genitals, or over joints",
          "Burn appears white or charred (full-thickness)",
          "Chemical or electrical burn",
          "Person has difficulty breathing",
          "Person is a child under 5 or elderly over 60"
        ],
        safetyDisclaimer: "This information is for educational purposes only. Always seek professional medical help for serious burns."
      },
      hi: {
        title: "जलन और तंडूल",
        shortDescription: "गर्मी, रसायन, बिजली या धूप के कारण ऊतकों को नुकसान। संक्रमण और निशान से बचने के लिए तुरंत ठंडा करने और उचित देखभाल की आवश्यकता।",
        symptoms: [
          "लाल, सूजा या छाले वाली त्वचा",
          "जलन स्थान पर गंभीर दर्द",
          "सफेद या काली त्वचा (गंभीर जलन)",
          "चेहरे/गर्दन पर जलन होने पर सांस लेने में कठिनाई",
          "तेज दिल की धड़कन"
        ],
        immediateActions: [
          "जलन को कम से कम 20 मिनट के लिए साफ, ठंडे बहते पानी के नीचे ठंडा करें",
          "सूजन शुरू होने से पहले गहने या तंग कपड़े हटाएं",
          "साफ, नॉन-स्टिक कपड़े या प्लास्टिक रैप से ढकें",
          "बर्फ, मक्खन, टूथपेस्ट या कोई घरेलू उपचार न लगाएं"
        ],
        numberedSteps: [
          { step: 1, instruction: "जलने की प्रक्रिया रोकें - सुरक्षित हो तो गर्म स्रोत से हटाएं" },
          { step: 2, instruction: "जलन को 20+ मिनट के लिए बहते पानी के नीचे ठंडा करें - बर्फ नहीं" },
          { step: 3, instruction: "सूजन से पहले अंगूठियां, घड़ियां, तंग कपड़े हटाएं" },
          { step: 4, instruction: "कोई भी छाले न फोड़ें - वे संक्रमण से बचाते हैं" },
          { step: 5, instruction: "साफ, गैर-रोएंदार सामग्री से ढकें" },
          { step: 6, instruction: "रासायनिक जलन के लिए, 20+ मिनट पानी से धोएं" },
          { step: 7, instruction: "हथेली से बड़े जलन, या चेहरे/जोड़ों पर जलन के लिए चिकित्सा सहायता लें" }
        ],
        whatNotToDo: [
          "जलन पर सीधे बर्फ न लगाएं",
          "जलन पर मक्खन, तेल, टूथपेस्ट न लगाएं",
          "छाले न फोड़ें",
          "बिजली के जलने से चिपके कपड़े न हटाएं",
          "गंभीर जलन पर मुंह से दर्द की दवा न दें"
        ],
        whenToCallEmergency: [
          "जलन व्यक्ति की हथेली से बड़ा है",
          "जलन चेहरे, हाथों, पैरों, जननांगों, या जोड़ों पर है",
          "जलन सफेद या काली दिखती है",
          "रासायनिक या बिजली का जलन",
          "व्यक्ति को सांस लेने में कठिनाई हो",
          "व्यक्ति 5 साल से कम बच्चा या 60 साल से अधिक बुजुर्ग है"
        ],
        safetyDisclaimer: "यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है। गंभीर जलन के लिए हमेशा पेशेवर चिकित्सा सहायता लें।"
      }
    }
  },
  {
    id: "fractures_sprains",
    titleKey: "fracturesSprains",
    icon: "Bone",
    color: "text-primary",
    bgColor: "bg-primary/10",
    category: "injury",
    isEmergency: false,
    content: {
      en: {
        title: "Fractures & Sprains",
        shortDescription: "Broken bones or stretched ligaments caused by falls, twists, or impacts. Proper immobilization is crucial to prevent further damage.",
        symptoms: [
          "Severe pain that worsens with movement",
          "Swelling and bruising around the injury",
          "Unable to move or use the injured limb",
          "Deformity or visible bone out of place",
          "Numbness or tingling below the injury"
        ],
        immediateActions: [
          "Do NOT move the injured area unnecessarily",
          "Immobilize the injured limb in its current position",
          "Apply ice wrapped in cloth for 20 minutes on/off",
          "Keep the person still and calm"
        ],
        numberedSteps: [
          { step: 1, instruction: "Do NOT try to straighten or realign the bone" },
          { step: 2, instruction: "Immobilize using a splint or padding - can use rolled newspaper, cardboard" },
          { step: 3, instruction: "Apply ice pack (20 min on, 20 min off) to reduce swelling" },
          { step: 4, instruction: "Elevate the injured limb above heart level if possible" },
          { step: 5, instruction: "Check circulation: ensure fingers/toes are warm and have normal color" },
          { step: 6, instruction: "For open fracture, cover wound with clean cloth and control bleeding" },
          { step: 7, instruction: "Seek professional medical help - call 108 for transport" }
        ],
        whatNotToDo: [
          "Do NOT move the person unless absolutely necessary",
          "Do NOT try to set or realign the bone",
          "Do NOT apply heat to the injured area",
          "Do NOT massage or rub the injured area",
          "Do NOT let the person walk on a leg injury"
        ],
        whenToCallEmergency: [
          "Bone is visible through the skin (open fracture)",
          "Limb is obviously deformed or crooked",
          "Person cannot move the affected area at all",
          "Severe swelling or bruising appears quickly",
          "Numbness or loss of feeling below the injury",
          "Bleeding from injury"
        ],
        safetyDisclaimer: "This information is for educational purposes only. Always seek professional medical help for suspected fractures."
      },
      hi: {
        title: "फ्रैक्चर और मोच",
        shortDescription: "गिरने, मुड़ने या प्रभाव के कारण हड्डियां टूटना या लिगामेंट खिंचना। आगे नुकसान रोकने के लिए उचित स्थिरीकरण महत्वपूर्ण है।",
        symptoms: [
          "हिलने पर बढ़ता गंभीर दर्द",
          "चोट के आसपास सूजन और चोट",
          "घायल अंग को हिलाने या उपयोग करने में असमर्थता",
          "विकृति या हड्डी अपनी जगह से बाहर दिखाई दे",
          "चोट के नीचे सुन्नपन या झुनझुनाहट"
        ],
        immediateActions: [
          "घायल क्षेत्र को अनावश्यक रूप से न हिलाएं",
          "घायल अंग को उसकी वर्तमान स्थिति में स्थिर करें",
          "20 मिनट के लिए कपड़े में लपेटा बर्फ लगाएं चालू/बंद करें",
          "व्यक्ति को स्थिर और शांत रखें"
        ],
        numberedSteps: [
          { step: 1, instruction: "हड्डी को सीधा करने या पुनः संरेखित करने की कोशिश न करें" },
          { step: 2, instruction: "स्प्लिंट या पैडिंग का उपयोग करके स्थिर करें" },
          { step: 3, instruction: "सूजन कम करने के लिए बर्फ पैक लगाएं" },
          { step: 4, instruction: "अगर संभव हो तो घायल अंग को हृदय स्तर से ऊपर उठाएं" },
          { step: 5, instruction: "रक्त संचार जांचें: सुनिश्चित करें कि उंगलियां/पैर गर्म हों" },
          { step: 6, instruction: "खुले फ्रैक्चर के लिए, घाव को साफ कपड़े से ढकें" },
          { step: 7, instruction: "पेशेवर चिकित्सा सहायता लें - परिवहन के लिए 108 कॉल करें" }
        ],
        whatNotToDo: [
          "जब तक बिल्कुल जरूरी न हो, व्यक्ति को न हिलाएं",
          "हड्डी को सेट करने या पुनः संरेखित करने की कोशिश न करें",
          "घायल क्षेत्र पर गर्मी न लगाएं",
          "घायल क्षेत्र की मालिश न करें",
          "पैर की चोट पर व्यक्ति को चलने न दें"
        ],
        whenToCallEmergency: [
          "हड्डी त्वचा से दिखाई दे रही है",
          "अंग स्पष्ट रूप से विकृत है",
          "व्यक्ति प्रभावित क्षेत्र को बिल्कुल नहीं हिला सकता",
          "गंभीर सूजन या चोट तेजी से दिखती है",
          "चोट के नीचे सुन्नपन",
          "चोट से खून बह रहा है"
        ],
        safetyDisclaimer: "यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है। संदिग्ध फ्रैक्चर के लिए हमेशा पेशेवर चिकित्सा सहायता लें।"
      }
    }
  },
  {
    id: "cpr_cardiac",
    titleKey: "cprCardiacArrest",
    icon: "Heart",
    color: "text-red-600",
    bgColor: "bg-red-100",
    category: "emergency",
    isEmergency: true,
    content: {
      en: {
        title: "CPR & Cardiac Arrest",
        shortDescription: "Life-threatening emergency when the heart stops beating. Immediate CPR can maintain blood flow to vital organs until professional help arrives.",
        symptoms: [
          "Person collapses and becomes unresponsive",
          "No pulse or heartbeat felt",
          "Not breathing or gasping",
          "Loss of consciousness",
          "Blue lips or fingertips"
        ],
        immediateActions: [
          "Call 108 immediately - shout for help and delegate someone to call",
          "Place person on their back on a firm, flat surface",
          "Begin chest compressions immediately",
          "If trained, give rescue breaths after every 30 compressions"
        ],
        numberedSteps: [
          { step: 1, instruction: "Check responsiveness: tap shoulders and shout 'Are you okay?'" },
          { step: 2, instruction: "Call 108 or delegate someone to call immediately" },
          { step: 3, instruction: "Place person flat on back on firm surface" },
          { step: 4, instruction: "Place heel of one hand on center of chest, other hand on top" },
          { step: 5, instruction: "Push hard and fast: 2 inches deep, 100-120 compressions/minute" },
          { step: 6, instruction: "After 30 compressions, give 2 rescue breaths (if trained)" },
          { step: 7, instruction: "Continue CPR until help arrives or person shows signs of life" }
        ],
        whatNotToDo: [
          "Do NOT delay starting CPR - every second counts",
          "Do NOT stop compressions unless person shows clear signs of recovery",
          "Do NOT move person unless necessary (danger, etc.)",
          "Do NOT give up too early - continue until help arrives",
          "Do NOT waste time checking for pulse for more than 10 seconds"
        ],
        whenToCallEmergency: [
          "IMMEDIATELY - this is a life-threatening emergency",
          "Call 108 the moment you realize person is unresponsive",
          "Even if you cannot confirm cardiac arrest, start CPR if person is unresponsive",
          "Continue CPR until ambulance arrives and takes over"
        ],
        safetyDisclaimer: "This information is for educational purposes only. Proper CPR training is recommended. Call 108 immediately in emergencies."
      },
      hi: {
        title: "सीपीआर और हृदय गति रुकना",
        shortDescription: "जानलेवा आपात स्थिति जब दिल धड़कना बंद कर देता है। तुरंत सीपीआर जीवन-महत्वपूर्ण अंगों में रक्त प्रवाह बनाए रख सकता है।",
        symptoms: [
          "व्यक्ति गिर जाता है और प्रतिक्रियाशील नहीं होता",
          "नाड़ी या दिल की धड़कन महसूस नहीं होती",
          "सांस नहीं ले रहा या हांफ रहा है",
          "बेहोशी",
          "नीले होंठ या उंगलियों की युक्तियां"
        ],
        immediateActions: [
          "तुरंत 108 कॉल करें - मदद के लिए चिल्लाएं",
          "व्यक्ति को सख्त, सपाट सतह पर पीठ के बल लिटाएं",
          "तुरंत छाती कम्प्रेशन शुरू करें",
          "अगर प्रशिक्षित हैं, हर 30 कम्प्रेशन के बाद बचाव सांस दें"
        ],
        numberedSteps: [
          { step: 1, instruction: "प्रतिक्रियाशीलता जांचें: कंधे थपथपाएं" },
          { step: 2, instruction: "तुरंत 108 कॉल करें" },
          { step: 3, instruction: "व्यक्ति को सख्त सतह पर पीठ के बल सीधा लिटाएं" },
          { step: 4, instruction: "एक हाथ की एड़ी छाती के बीच में रखें, दूसरा हाथ ऊपर" },
          { step: 5, instruction: "जोर से और तेज दबाएं: 2 इंच गहरा, 100-120 कम्प्रेशन/मिनट" },
          { step: 6, instruction: "30 कम्प्रेशन के बाद, 2 बचाव सांस दें" },
          { step: 7, instruction: "जब तक मदद न पहुंचे या व्यक्ति जीवन के संकेत न दिखाए, सीपीआर जारी रखें" }
        ],
        whatNotToDo: [
          "सीपीआर शुरू करने में देरी न करें - हर सेकंड मायने रखता है",
          "जब तक व्यक्ति ठीक होने के संकेत न दिखाए, कम्प्रेशन बंद न करें",
          "जब तक जरूरी न हो व्यक्ति को न हिलाएं",
          "बहुत जल्दी हार न मानें",
          "10 सेकंड से अधिक नाड़ी जांचने में समय बर्बाद न करें"
        ],
        whenToCallEmergency: [
          "तुरंत - यह जानलेवा आपात स्थिति है",
          "जैसे ही पता चले कि व्यक्ति प्रतिक्रियाशील नहीं है, 108 कॉल करें",
          "भले ही हृदय गति रुकना की पुष्टि न हो, सीपीआर शुरू करें",
          "एम्बुलेंस आने तक सीपीआर जारी रखें"
        ],
        safetyDisclaimer: "यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है। उचित सीपीआर प्रशिक्षण की सिफारिश की जाती है। आपात स्थितियों में तुरंत 108 कॉल करें।"
      }
    }
  },
  {
    id: "choking",
    titleKey: "choking",
    icon: "Wind",
    color: "text-orange-600",
    bgColor: "bg-orange-100",
    category: "emergency",
    isEmergency: true,
    content: {
      en: {
        title: "Choking",
        shortDescription: "Airway blockage caused by food or foreign objects. Can become life-threatening within minutes if oxygen flow is cut off.",
        symptoms: [
          "Cannot speak, cry, or make sounds",
          "Weak or ineffective coughing",
          "High-pitched breathing sounds (stridor)",
          "Skin, lips, or nails turning blue",
          "Panicked behavior or clutching throat"
        ],
        immediateActions: [
          "Ask 'Are you choking?' - if yes, act immediately",
          "If person can cough strongly, encourage them to keep coughing",
          "If person cannot cough, speak, or breathe, perform Heimlich maneuver",
          "Call 108 while performing first aid if someone else is available"
        ],
        numberedSteps: [
          { step: 1, instruction: "Stand behind the person and wrap your arms around their waist" },
          { step: 2, instruction: "Make a fist with one hand and place thumb side against upper abdomen" },
          { step: 3, instruction: "Position fist above navel and below ribcage" },
          { step: 4, instruction: "Grasp fist with other hand and thrust inward and upward firmly" },
          { step: 5, instruction: "Repeat thrusts until object is expelled or person becomes unconscious" },
          { step: 6, instruction: "If person becomes unconscious, lower to ground and start CPR" },
          { step: 7, instruction: "Call 108 immediately and continue until help arrives" }
        ],
        whatNotToDo: [
          "Do NOT perform blind finger sweeps in mouth",
          "Do NOT give water or anything to drink",
          "Do NOT slap person's back while they can cough",
          "Do NOT perform abdominal thrusts on pregnant women (use chest thrusts)",
          "Do NOT stop until help arrives or object is expelled"
        ],
        whenToCallEmergency: [
          "IMMEDIATELY - call 108 while attempting to help",
          "Object is not dislodged after several thrusts",
          "Person becomes unconscious",
          "Person is pregnant - use chest thrusts instead",
          "Child under 1 year - use different technique"
        ],
        safetyDisclaimer: "This information is for educational purposes only. Proper first aid training for choking is recommended."
      },
      hi: {
        title: "गला घुटना",
        shortDescription: "खाने या विदेशी वस्तुओं के कारण वायुमार्ग का blockage। अगर ऑक्सीजन प्रवाह रुक जाए तो कुछ ही मिनटों में जानलेवा हो सकता है।",
        symptoms: [
          "बोल, रो या आवाज नहीं कर सकता",
          "कमजोर या अप्रभावी खांसी",
          "उच्च-पिच वाली सांस की आवाज",
          "त्वचा, होंठ या नाखून नीले पड़ना",
          "घबराया व्यवहार या गला पकड़ना"
        ],
        immediateActions: [
          "पूछें 'क्या आपका गला घुट रहा है?' - अगर हां, तुरंत कार्रवाई करें",
          "अगर व्यक्ति जोर से खांस सकता है, उन्हें खांसते रहने के लिए प्रोत्साहित करें",
          "अगर व्यक्ति खांस, बोल या सांस नहीं ले सकता, हेमलिच मैन्यूवर करें",
          "अगर कोई और उपलब्ध है तो पहली मदद करते हुए 108 कॉल करें"
        ],
        numberedSteps: [
          { step: 1, instruction: "व्यक्ति के पीछे खड़े हों और उनकी कमर में अपनी बाहें लपेटें" },
          { step: 2, instruction: "एक हाथ से मुट्ठी बनाएं और अंगूठे की तरफ पेट के ऊपरी हिस्से के विरुद्ध रखें" },
          { step: 3, instruction: "नाभि के ऊपर और पसलियों के नीचे मुट्ठी रखें" },
          { step: 4, instruction: "दूसरे हाथ से मुट्ठी पकड़ें और मजबूती से अंदर और ऊपर की ओर धक्का दें" },
          { step: 5, instruction: "जब तक वस्तु बाहर न निकले या व्यक्ति बेहोश न हो जाए, धक्के दोहराएं" },
          { step: 6, instruction: "अगर व्यक्ति बेहोश हो जाए, जमीन पर उतारें और सीपीआर शुरू करें" },
          { step: 7, instruction: "तुरंत 108 कॉल करें और जब तक मदद न पहुंचे जारी रखें" }
        ],
        whatNotToDo: [
          "मुंह में अंधेरे में उंगली न फेरें",
          "पानी या कुछ पीने के लिए न दें",
          "जब तक वे खांस सकते हैं व्यक्ति की पीठ न थपथपाएं",
          "गर्भवती महिलाओं पर पेट का धक्का न लगाएं (छाती का धक्का इस्तेमाल करें)",
          "जब तक मदद न पहुंचे या वस्तु न निकले, न रुकें"
        ],
        whenToCallEmergency: [
          "तुरंत - मदद करने की कोशिश करते हुए 108 कॉल करें",
          "कई धक्कों के बाद भी वस्तु नहीं निकली",
          "व्यक्ति बेहोश हो जाता है",
          "व्यक्ति गर्भवती है",
          "1 साल से कम बच्चे के लिए अलग तकनीक इस्तेमाल करें"
        ],
        safetyDisclaimer: "यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है। गला घुटने के लिए उचित प्राथमिक चिकित्सा प्रशिक्षण की सिफारिश की जाती है।"
      }
    }
  },
  {
    id: "allergic_reactions",
    titleKey: "allergicReactions",
    icon: "AlertCircle",
    color: "text-purple-600",
    bgColor: "bg-purple-100",
    category: "medical",
    isEmergency: true,
    content: {
      en: {
        title: "Allergic Reactions",
        shortDescription: "Severe, potentially life-threatening allergic reaction affecting multiple body systems. Requires immediate epinephrine administration and emergency care.",
        symptoms: [
          "Difficulty breathing or wheezing",
          "Swelling of face, lips, tongue, or throat",
          "Rapid drop in blood pressure",
          "Skin rash, hives, or severe itching",
          "Dizziness, fainting, or loss of consciousness"
        ],
        immediateActions: [
          "Call 108 immediately - this is a medical emergency",
          "Ask if person has an epinephrine auto-injector (EpiPen)",
          "Help person use their epinephrine if available",
          "Position person lying down with legs elevated unless breathing is difficult"
        ],
        numberedSteps: [
          { step: 1, instruction: "Call 108 immediately - state it's an allergic reaction" },
          { step: 2, instruction: "Ask person if they have an epinephrine auto-injector" },
          { step: 3, instruction: "If yes, help them inject it into outer thigh (can be through clothing)" },
          { step: 4, instruction: "Hold leg still for 10 seconds after injection" },
          { step: 5, instruction: "If person has antihistamine, give it after epinephrine" },
          { step: 6, instruction: "Keep person lying down with legs elevated (unless breathing is difficult)" },
          { step: 7, instruction: "If symptoms worsen, give second epinephrine dose after 5-15 minutes" }
        ],
        whatNotToDo: [
          "Do NOT delay epinephrine - it's the only life-saving treatment",
          "Do NOT give oral medications if person is having trouble breathing",
          "Do NOT let person walk around if they are dizzy",
          "Do NOT wait to see if symptoms improve before calling 108",
          "Do NOT give a second epinephrine dose unless symptoms worsen"
        ],
        whenToCallEmergency: [
          "IMMEDIATELY at first sign of severe allergic reaction",
          "Difficulty breathing, wheezing, or tightness in throat",
          "Swelling of tongue or throat",
          "Rapid heartbeat with dizziness",
          "Loss of consciousness"
        ],
        safetyDisclaimer: "This information is for educational purposes only. Anaphylaxis is life-threatening. Always call emergency services."
      },
      hi: {
        title: "एलर्जी प्रतिक्रियाएं",
        shortDescription: "गंभीर, संभावित रूप से जानलेवा एलर्जी प्रतिक्रिया जो कई प्रणालियों को प्रभावित करती है। तुरंत एपिनेफ्रिन की जरूरत है।",
        symptoms: [
          "सांस लेने में कठिनाई या घरघराहट",
          "चेहरे, होंठ, जीभ या गले में सूजन",
          "रक्तचाप में तेज गिरावट",
          "त्वचा दाने, पित्ती, या गंभीर खुजली",
          "चक्कर आना, बेहोशी"
        ],
        immediateActions: [
          "तुरंत 108 कॉल करें - यह चिकित्सा आपात स्थिति है",
          "पूछें कि व्यक्ति के पास एपिनेफ्रिन ऑटो-इंजेक्टर है या नहीं",
          "अगर उपलब्ध हो तो व्यक्ति को एपिनेफ्रिन लेने में मदद करें",
          "व्यक्ति को पैर ऊपर उठाकर लेटाएं (जब तक सांस लेने में कठिनाई न हो)"
        ],
        numberedSteps: [
          { step: 1, instruction: "तुरंत 108 कॉल करें - बताएं कि यह एलर्जी प्रतिक्रिया है" },
          { step: 2, instruction: "व्यक्ति से पूछें कि उनके पास एपिनेफ्रिन ऑटो-इंजेक्टर है या नहीं" },
          { step: 3, instruction: "अगर हां, तो उन्हें जांघ के बाहरी हिस्से में इंजेक्ट करने में मदद करें" },
          { step: 4, instruction: "इंजेक्शन के बाद 10 सेकंड तक पैर को स्थिर रखें" },
          { step: 5, instruction: "अगर व्यक्ति के पास एंटीहिस्टामाइन है, तो एपिनेफ्रिन के बाद दें" },
          { step: 6, instruction: "व्यक्ति को पैर ऊपर उठाकर लेटाए रखें" },
          { step: 7, instruction: "अगर लक्षण बिगड़ते हैं, तो 5-15 मिनट बाद दूसरा एपिनेफ्रिन डोज दें" }
        ],
        whatNotToDo: [
          "एपिनेफ्रिन में देरी न करें - यह एकमात्र जीवन बचाने वाला उपचार है",
          "अगर व्यक्ति को सांस लेने में कठिनाई हो तो मुंह से दवा न दें",
          "अगर उन्हें चक्कर आ रहा है तो व्यक्ति को चलने न दें",
          "108 कॉल करने से पहले इंतजार न करें",
          "जब तक लक्षण बिगड़ें, दूसरा एपिनेफ्रिन डोज न दें"
        ],
        whenToCallEmergency: [
          "गंभीर एलर्जी प्रतिक्रिया के पहले संकेत पर तुरंत",
          "सांस लेने में कठिनाई, घरघराहट, या गले में कसाव",
          "जीभ या गले में सूजन",
          "चक्कर के साथ तेज दिल की धड़कन",
          "बेहोशी"
        ],
        safetyDisclaimer: "यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है। एनाफिलेक्सिस जानलेवा है। हमेशा आपात सेवाओं को कॉल करें।"
      }
    }
  },
  {
    id: "animal_bites",
    titleKey: "animalInsectBites",
    icon: "Bug",
    color: "text-emergency",
    bgColor: "bg-emergency/10",
    category: "injury",
    isEmergency: false,
    content: {
      en: {
        title: "Animal & Insect Bites",
        shortDescription: "Bites from dogs, snakes, insects, and other animals requiring proper cleaning, medical evaluation, and potentially rabies prevention.",
        symptoms: [
          "Puncture wound or laceration at bite site",
          "Pain, swelling, or redness around bite",
          "Bleeding from the wound",
          "Signs of infection (increased pain, warmth, pus)",
          "For snake bites: swelling, nausea, vision problems"
        ],
        immediateActions: [
          "For snake bites: Keep person calm and immobilize the bitten limb",
          "Wash the wound thoroughly with soap and water for 5-10 minutes",
          "Apply antiseptic if available",
          "Cover with clean, dry bandage",
          "Seek medical attention immediately - especially for snake bites"
        ],
        numberedSteps: [
          { step: 1, instruction: "Move away from the animal to prevent further bites" },
          { step: 2, instruction: "For snake bites: keep calm, immobilize limb below heart level, do NOT suck poison" },
          { step: 3, instruction: "Wash wound with soap and running water for 5-10 minutes" },
          { step: 4, instruction: "Apply antiseptic (betadine, dettol diluted) if available" },
          { step: 5, instruction: "Cover with clean, dry bandage - do NOT close wound tightly" },
          { step: 6, instruction: "Note animal description (color, size, type) for medical staff" },
          { step: 7, instruction: "Get to hospital immediately - rabies vaccination may be needed" }
        ],
        whatNotToDo: [
          "Do NOT try to suck out poison or venom",
          "Do NOT cut the wound or apply tourniquet",
          "Do NOT apply ice directly to snake bites",
          "Do NOT give alcohol to the person",
          "Do NOT wait to seek medical attention"
        ],
        whenToCallEmergency: [
          "All snake bites require immediate medical attention",
          "Dog bites from stray or unknown dogs",
          "Bite on face, hands, feet, or genitals",
          "Deep puncture wounds",
          "Signs of severe infection"
        ],
        safetyDisclaimer: "This information is for educational purposes only. Always seek medical attention for animal bites."
      },
      hi: {
        title: "जानवर और कीड़े के काटने",
        shortDescription: "कुत्तों, सांप, कीड़ों और अन्य जानवरों के काटने जिनके लिए उचित सफाई, चिकित्सा मूल्यांकन और संभावित रोकथाम आवश्यक है।",
        symptoms: [
          "काटने की जगह पर घाव या चीरा",
          "काटने के आसपास दर्द, सूजन या लालिमा",
          "घाव से खून बहना",
          "संक्रमण के लक्षण (बढ़ता दर्द, गर्मी, मवाद)",
          "सांप के काटने पर: सूजन, मतली, दृष्टि समस्याएं"
        ],
        immediateActions: [
          "सांप के काटने पर: व्यक्ति को शांत रखें और काटे हुए अंग को स्थिर करें",
          "घाव को साबुन और पानी से 5-10 मिनट के लिए अच्छी तरह धोएं",
          "अगर उपलब्ध हो तो एंटीसेप्टिक लगाएं",
          "साफ, सूखी पट्टी से ढकें",
          "तुरंत चिकित्सा सहायता लें - विशेष रूप से सांप के काटने के लिए"
        ],
        numberedSteps: [
          { step: 1, instruction: "आगे के काटने से बचने के लिए जानवर से दूर हटें" },
          { step: 2, instruction: "सांप के काटने पर: शांत रहें, अंग को हृदय स्तर से नीचे रखें, जहर न चूसें" },
          { step: 3, instruction: "घाव को साबुन और बहते पानी से 5-10 मिनट धोएं" },
          { step: 4, instruction: "अगर उपलब्ध हो तो एंटीसेप्टिक (बेटाडीन) लगाएं" },
          { step: 5, instruction: "साफ, सूखी पट्टी से ढकें - घाव को कसकर बंद न करें" },
          { step: 6, instruction: "चिकित्सा कर्मियों के लिए जानवर का विवरण नोट करें" },
          { step: 7, instruction: "तुरंत अस्पताल जाएं - रेबीज टीकाकरण की आवश्यकता हो सकती है" }
        ],
        whatNotToDo: [
          "जहर या विष चूसने की कोशिश न करें",
          "घाव को न काटें और न ही टूर्निकेट लगाएं",
          "सांप के काटने पर सीधे बर्फ न लगाएं",
          "व्यक्ति को शराब न दें",
          "चिकित्सा सहायता लेने में देरी न करें"
        ],
        whenToCallEmergency: [
          "सभी सांप के काटने के लिए तुरंत चिकित्सा सहायता आवश्यक है",
          "आवारा या अज्ञात कुत्तों के काटने",
          "चेहरे, हाथों, पैरों या जननांगों पर काटना",
          "गहरे घाव",
          "गंभीर संक्रमण के लक्षण"
        ],
        safetyDisclaimer: "यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है। जानवरों के काटने के लिए हमेशा चिकित्सा सहायता लें।"
      }
    }
  },
  {
    id: "electric_shock",
    titleKey: "electricShock",
    icon: "Zap",
    color: "text-yellow-600",
    bgColor: "bg-yellow-100",
    category: "emergency",
    isEmergency: true,
    content: {
      en: {
        title: "Electric Shock",
        shortDescription: "Injury caused by contact with electrical current. Can cause burns, cardiac arrest, and internal injuries. NEVER touch the victim until power is off.",
        symptoms: [
          "Burns at entry and exit points",
          "Loss of consciousness",
          "Difficulty breathing or no breathing",
          "Irregular heartbeat or cardiac arrest",
          "Muscle spasms or seizures"
        ],
        immediateActions: [
          "Do NOT touch the person - they may still be in contact with electricity",
          "Turn off the power source immediately if safe to do so",
          "Call 108 for emergency help",
          "Only after power is off, begin first aid"
        ],
        numberedSteps: [
          { step: 1, instruction: "Disconnect power source or turn off main switch" },
          { step: 2, instruction: "If cannot turn off power, use non-conductive object to move person away" },
          { step: 3, instruction: "Call 108 immediately" },
          { step: 4, instruction: "Check breathing and pulse - start CPR if needed" },
          { step: 5, instruction: "Treat burns with cool running water" },
          { step: 6, instruction: "Keep person lying down and warm" },
          { step: 7, instruction: "Monitor until help arrives" }
        ],
        whatNotToDo: [
          "Do NOT touch the victim while they are in contact with electricity",
          "Do NOT use wet hands or objects to separate them from power",
          "Do NOT give anything by mouth to an unconscious person",
          "Do NOT apply ice directly to burns",
          "Do NOT move person unless they are in immediate danger"
        ],
        whenToCallEmergency: [
          "Always call 108 for electric shock",
          "Person is unconscious",
          "Difficulty breathing or no breathing",
          "Visible burns",
          "Heartbeat is irregular or has stopped"
        ],
        safetyDisclaimer: "This information is for educational purposes only. Electric shock requires immediate medical attention. Never attempt rescue without ensuring power is off."
      },
      hi: {
        title: "बिजली का झटका",
        shortDescription: "विद्युत प्रवाह के संपर्क में आने से होने वाली चोट। जलन, हृदय गति रुकना और आंतरिक चोटें हो सकती हैं। बिजली बंद होने तक पीड़ित को कभी न छुएं।",
        symptoms: [
          "प्रवेश और निकास बिंदुओं पर जलन",
          "बेहोशी",
          "सांस लेने में कठिनाई या सांस नहीं लेना",
          "अनियमित दिल की धड़कन या हृदय गति रुकना",
          "मांसपेशियों में ऐंठन या दौरे"
        ],
        immediateActions: [
          "व्यक्ति को न छुएं - वे अभी भी बिजली के संपर्क में हो सकते हैं",
          "अगर सुरक्षित हो तो तुरंत बिजली स्रोत बंद करें",
          "आपात सहायता के लिए 108 कॉल करें",
          "केवल बिजली बंद होने के बाद, पहली मदद शुरू करें"
        ],
        numberedSteps: [
          { step: 1, instruction: "बिजली स्रोत को डिस्कनेक्ट करें या मुख्य स्विच बंद करें" },
          { step: 2, instruction: "अगर बंद नहीं कर सकते, तो गैर-चालक वस्तु का उपयोग करके व्यक्ति को दूर हटाएं" },
          { step: 3, instruction: "तुरंत 108 कॉल करें" },
          { step: 4, instruction: "सांस और नाड़ी जांचें - जरूरत हो तो CPR शुरू करें" },
          { step: 5, instruction: "जलन को ठंडे बहते पानी से इलाज करें" },
          { step: 6, instruction: "व्यक्ति को लेटाए रखें और गर्म रखें" },
          { step: 7, instruction: "जब तक मदद न पहुंचे निगरानी करें" }
        ],
        whatNotToDo: [
          "जब तक वे बिजली के संपर्क में हैं, पीड़ित को न छुएं",
          "अलग करने के लिए गीले हाथों या वस्तुओं का उपयोग न करें",
          "बेहोश व्यक्ति को मुंह से कुछ न दें",
          "जलन पर सीधे बर्फ न लगाएं",
          "जब तक तुरंत खतरा न हो, व्यक्ति को न हिलाएं"
        ],
        whenToCallEmergency: [
          "बिजली के झटके के लिए हमेशा 108 कॉल करें",
          "व्यक्ति बेहोश है",
          "सांस लेने में कठिनाई या सांस नहीं लेना",
          "दिखाई देने वाली जलन",
          "दिल की धड़कन अनियमित है या रुक गई है"
        ],
        safetyDisclaimer: "यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है। बिजली का झटका तुरंत चिकित्सा सहायता की मांग करता है। बिजली बंद सुनिश्चित किए बिना बचाव का प्रयास कभी न करें।"
      }
    }
  },
  {
    id: "poisoning_overdose",
    titleKey: "poisoningOverdose",
    icon: "Skull",
    color: "text-gray-700",
    bgColor: "bg-gray-100",
    category: "emergency",
    isEmergency: true,
    content: {
      en: {
        title: "Poisoning & Overdose",
        shortDescription: "Ingestion of harmful substances including medications, chemicals, or drugs. Immediate action is critical as poison can act quickly.",
        symptoms: [
          "Nausea, vomiting, or diarrhea",
          "Difficulty breathing",
          "Loss of consciousness or confusion",
          "Seizures or tremors",
          "Burns around mouth or lips (chemical poisoning)"
        ],
        immediateActions: [
          "Call 108 immediately",
          "Try to identify what was swallowed and how much",
          "Do NOT induce vomiting unless directed by poison control",
          "If person is unconscious but breathing, place in recovery position"
        ],
        numberedSteps: [
          { step: 1, instruction: "Call 108 and poison control helpline" },
          { step: 2, instruction: "Identify the substance, amount, and time of ingestion" },
          { step: 3, instruction: "Do NOT give anything by mouth if person is unconscious" },
          { step: 4, instruction: "Do NOT induce vomiting unless specifically advised" },
          { step: 5, instruction: "If chemicals in eyes, flush with water for 15-20 minutes" },
          { step: 6, instruction: "If on skin, remove contaminated clothing and wash area" },
          { step: 7, instruction: "Keep person calm and monitor breathing until help arrives" }
        ],
        whatNotToDo: [
          "Do NOT induce vomiting for chemical poisons or petroleum products",
          "Do NOT give water or milk unless specifically advised",
          "Do NOT try to neutralize poison with other substances",
          "Do NOT let person sleep if they are confused",
          "Do NOT throw away the container of the substance"
        ],
        whenToCallEmergency: [
          "Always call 108 for poisoning emergencies",
          "Person is unconscious or confused",
          "Difficulty breathing",
          "Seizures",
          "Known ingestion of dangerous substances"
        ],
        safetyDisclaimer: "This information is for educational purposes only. Always call poison control and emergency services immediately."
      },
      hi: {
        title: "विषाक्तता और ओवरडोज",
        shortDescription: "दवाओं, रसायनों या ड्रग्स सहित हानिकारक पदार्थों का सेवन। विष तेजी से काम कर सकता है इसलिए तुरंत कार्रवाई महत्वपूर्ण है।",
        symptoms: [
          "मतली, उल्टी या दस्त",
          "सांस लेने में कठिनाई",
          "बेहोशी या भ्रम",
          "दौरे या कंपकंपी",
          "मुंह या होंठ के आसपास जलन (रासायनिक विषाक्तता)"
        ],
        immediateActions: [
          "तुरंत 108 कॉल करें",
          "यह पहचानने की कोशिश करें कि क्या निगला गया और कितना",
          "विष नियंत्रण के निर्देश के बिना उल्टी न कराएं",
          "अगर व्यक्ति बेहोश है लेकिन सांस ले रहा है, तो रिकवरी स्थिति में रखें"
        ],
        numberedSteps: [
          { step: 1, instruction: "108 और विष नियंत्रण हेल्पलाइन कॉल करें" },
          { step: 2, instruction: "पदार्थ, मात्रा और निगलने का समय पहचानें" },
          { step: 3, instruction: "अगर व्यक्ति बेहोश है तो मुंह से कुछ न दें" },
          { step: 4, instruction: "जब तक विशेष रूप से सलाह न दी जाए, उल्टी न कराएं" },
          { step: 5, instruction: "अगर आंखों में रसायन है, 15-20 मिनट तक पानी से धोएं" },
          { step: 6, instruction: "अगर त्वचा पर है, दूषित कपड़े हटाएं और क्षेत्र धोएं" },
          { step: 7, instruction: "व्यक्ति को शांत रखें और जब तक मदद न पहुंचे सांस की निगरानी करें" }
        ],
        whatNotToDo: [
          "रासायनिक विष या पेट्रोलियम उत्पादों के लिए उल्टी न कराएं",
          "जब तक विशेष रूप से सलाह न दी जाए, पानी या दूध न दें",
          "विष को अन्य पदार्थों से बेअसर करने की कोशिश न करें",
          "अगर वे भ्रमित हैं तो व्यक्ति को सोने न दें",
          "पदार्थ का कंटेनर न फेंकें"
        ],
        whenToCallEmergency: [
          "विषाक्तता आपात स्थिति के लिए हमेशा 108 कॉल करें",
          "व्यक्ति बेहोश या भ्रमित है",
          "सांस लेने में कठिनाई",
          "दौरे",
          "खतरनाक पदार्थों के सेवन का ज्ञान"
        ],
        safetyDisclaimer: "यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है। हमेशा तुरंत विष नियंत्रण और आपात सेवाओं को कॉल करें।"
      }
    }
  },
  {
    id: "heat_stroke",
    titleKey: "heatStroke",
    icon: "Thermometer",
    color: "text-red-600",
    bgColor: "bg-red-100",
    category: "emergency",
    isEmergency: true,
    content: {
      en: {
        title: "Heat Stroke",
        shortDescription: "Life-threatening emergency where body temperature rises above 104°F (40°C). Requires immediate cooling and medical attention.",
        symptoms: [
          "High body temperature (above 104°F)",
          "Hot, red, dry, or moist skin",
          "Rapid and strong pulse",
          "Confusion, agitation, or slurred speech",
          "Loss of consciousness"
        ],
        immediateActions: [
          "Move person to a cool, shaded area immediately",
          "Call 108 for emergency help",
          "Remove excess clothing",
          "Cool the person rapidly using any available method"
        ],
        numberedSteps: [
          { step: 1, instruction: "Move person to cool, shaded area or air conditioning" },
          { step: 2, instruction: "Call 108 immediately" },
          { step: 3, instruction: "Remove excess clothing" },
          { step: 4, instruction: "Apply cool water to skin and fan" },
          { step: 5, instruction: "Place cool, wet cloths on neck, armpits, and groin" },
          { step: 6, instruction: "If conscious, give small sips of cool water" },
          { step: 7, instruction: "Do NOT give fluids if unconscious - monitor breathing" }
        ],
        whatNotToDo: [
          "Do NOT give aspirin or acetaminophen for fever",
          "Do NOT give fluids if person is unconscious",
          "Do NOT use ice water - can cause shock",
          "Do NOT allow person to return to activity too soon",
          "Do NOT leave person alone"
        ],
        whenToCallEmergency: [
          "Always call 108 for heat stroke",
          "Person is confused or disoriented",
          "Person loses consciousness",
          "Fever above 104°F (40°C)",
          "Skin is hot and dry"
        ],
        safetyDisclaimer: "This information is for educational purposes only. Heat stroke is a medical emergency. Call 108 immediately."
      },
      hi: {
        title: "लू (हीट स्ट्रोक)",
        shortDescription: "जानलेवा आपात स्थिति जहां शरीर का तापमान 104°F (40°C) से ऊपर बढ़ जाता है। तुरंत ठंडा करना और चिकित्सा सहायता आवश्यक है।",
        symptoms: [
          "उच्च शरीर का तापमान (104°F से ऊपर)",
          "गर्म, लाल, सूखी या नम त्वचा",
          "तेज और मजबूत नाड़ी",
          "भ्रम, उत्तेजना, या अस्पष्ट बोलना",
          "बेहोशी"
        ],
        immediateActions: [
          "व्यक्ति को तुरंत ठंडी, छायादार जगह पर ले जाएं",
          "आपात सहायता के लिए 108 कॉल करें",
          "अतिरिक्त कपड़े उतारें",
          "किसी भी उपलब्ध विधि से व्यक्ति को जल्दी ठंडा करें"
        ],
        numberedSteps: [
          { step: 1, instruction: "व्यक्ति को ठंडी, छायादार जगह या एयर कंडीशनिंग में ले जाएं" },
          { step: 2, instruction: "तुरंत 108 कॉल करें" },
          { step: 3, instruction: "अतिरिक्त कपड़े उतारें" },
          { step: 4, instruction: "त्वचा पर ठंडा पानी लगाएं और पंखा करें" },
          { step: 5, instruction: "गर्दन, बगल और जांघ पर ठंडे, गीले कपड़े रखें" },
          { step: 6, instruction: "अगर होश में है, ठंडे पानी के छोटे घूंट दें" },
          { step: 7, instruction: "अगर बेहोश है तो तरल पदार्थ न दें - सांस की निगरानी करें" }
        ],
        whatNotToDo: [
          "बुखार के लिए एस्पिरिन या एसिटामिनोफेन न दें",
          "अगर व्यक्ति बेहोश है तो तरल पदार्थ न दें",
          "बर्फीला पानी का उपयोग न करें - सदमा लग सकता है",
          "व्यक्ति को जल्दी गतिविधि में वापस जाने न दें",
          "व्यक्ति को अकेला न छोड़ें"
        ],
        whenToCallEmergency: [
          "लू के लिए हमेशा 108 कॉल करें",
          "व्यक्ति भ्रमित या विमुख है",
          "व्यक्ति बेहोश हो जाता है",
          "104°F (40°C) से ऊपर बुखार",
          "त्वचा गर्म और सूखी है"
        ],
        safetyDisclaimer: "यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है। लू एक चिकित्सा आपात स्थिति है। तुरंत 108 कॉल करें।"
      }
    }
  },
  {
    id: "fainting_unconsciousness",
    titleKey: "faintingUnconsciousness",
    icon: "User",
    color: "text-blue-600",
    bgColor: "bg-blue-100",
    category: "medical",
    isEmergency: false,
    content: {
      en: {
        title: "Fainting & Unconsciousness",
        shortDescription: "Temporary loss of consciousness caused by reduced blood flow to the brain. May have various causes including dehydration, low blood sugar, or shock.",
        symptoms: [
          "Sudden collapse or falling",
          "Loss of responsiveness",
          "Pale, cold, or clammy skin",
          "Weakness or dizziness before falling",
          "Brief loss of consciousness"
        ],
        immediateActions: [
          "Check if person is breathing",
          "Lay person down and elevate legs if no spinal injury suspected",
          "Loosen tight clothing",
          "Check for injuries from the fall"
        ],
        numberedSteps: [
          { step: 1, instruction: "Check responsiveness by tapping and shouting" },
          { step: 2, instruction: "Call 108 if person does not regain consciousness quickly" },
          { step: 3, instruction: "Lay person flat on their back" },
          { step: 4, instruction: "Elevate legs above heart level if no spinal injury" },
          { step: 5, instruction: "Loosen tight clothing around neck and chest" },
          { step: 6, instruction: "Keep person warm with a blanket" },
          { step: 7, instruction: "When conscious, give sweet drink when fully alert" }
        ],
        whatNotToDo: [
          "Do NOT shake or slap the person",
          "Do NOT give food or water while unconscious",
          "Do NOT try to sit or stand person up immediately",
          "Do NOT leave person alone",
          "Do NOT assume it's just 'simple fainting' - find cause"
        ],
        whenToCallEmergency: [
          "Person does not regain consciousness within a few minutes",
          "Person is older or has serious health conditions",
          "Person fell and may have injuries",
          "Person has diabetes",
          "Repeated episodes of fainting"
        ],
        safetyDisclaimer: "This information is for educational purposes only. Seek medical evaluation to determine the cause of fainting."
      },
      hi: {
        title: "बेहोशी",
        shortDescription: "मस्तिष्क में रक्त प्रवाह कम होने से होने वाली अस्थायी बेहोशी। निर्जलीकरण, कम रक्त शर्करा या सदमे सहित विभिन्न कारण हो सकते हैं।",
        symptoms: [
          "अचानक गिरना या गिरना",
          "प्रतिक्रियाशीलता की हानि",
          "पीली, ठंडी या नम त्वचा",
          "गिरने से पहले कमजोरी या चक्कर आना",
          "अल्पकालिक बेहोशी"
        ],
        immediateActions: [
          "जांचें कि व्यक्ति सांस ले रहा है या नहीं",
          "व्यक्ति को लिटाएं और पैर ऊपर उठाएं अगर रीढ़ की चोट का संदेह न हो",
          "तंग कपड़े ढीले करें",
          "गिरने से चोटें जांचें"
        ],
        numberedSteps: [
          { step: 1, instruction: "थपथपाकर और पुकारकर प्रतिक्रियाशीलता जांचें" },
          { step: 2, instruction: "अगर व्यक्ति जल्दी होश में नहीं आए तो 108 कॉल करें" },
          { step: 3, instruction: "व्यक्ति को पीठ के बल सीधा लिटाएं" },
          { step: 4, instruction: "अगर रीढ़ की चोट नहीं है तो पैर हृदय स्तर से ऊपर उठाएं" },
          { step: 5, instruction: "गर्दन और छाती के आसपास के तंग कपड़े ढीले करें" },
          { step: 6, instruction: "व्यक्ति को कंबल से गर्म रखें" },
          { step: 7, instruction: "होश आने पर, पूरी तरह सतर्क होने पर मीठा पेय दें" }
        ],
        whatNotToDo: [
          "व्यक्ति को न हिलाएं या थपथपाएं",
          "बेहोशी में भोजन या पानी न दें",
          "व्यक्ति को तुरंत बैठाने या खड़ा करने की कोशिश न करें",
          "व्यक्ति को अकेला न छोड़ें",
          "यह सिर्फ 'सादी बेहोशी' है यह न मानें - कारण पाएं"
        ],
        whenToCallEmergency: [
          "व्यक्ति कुछ मिनटों के भीतर होश में नहीं आता",
          "व्यक्ति बुजुर्ग है या गंभीर स्वास्थ्य स्थितियां हैं",
          "व्यक्ति गिरा और चोटें हो सकती हैं",
          "व्यक्ति को मधुमेह है",
          "बेहोशी के दौरे दोहराते हैं"
        ],
        safetyDisclaimer: "यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है। बेहोशी के कारण का पता लगाने के लिए चिकित्सा मूल्यांकन लें।"
      }
    }
  },
  {
    id: "seizures",
    titleKey: "seizures",
    icon: "Activity",
    color: "text-purple-600",
    bgColor: "bg-purple-100",
    category: "medical",
    isEmergency: false,
    content: {
      en: {
        title: "Seizures",
        shortDescription: "Electrical disturbance in the brain causing uncontrolled body movements. Stay calm and protect the person from injury during a seizure.",
        symptoms: [
          "Sudden, uncontrolled muscle movements",
          "Loss of consciousness",
          "Stiffening of the body",
          "Jerking movements",
          "Confusion after regaining consciousness"
        ],
        immediateActions: [
          "Stay calm and time the seizure",
          "Clear the area around the person of dangerous objects",
          "Do NOT restrain the person",
          "Place person on their side if possible"
        ],
        numberedSteps: [
          { step: 1, instruction: "Stay calm and note the time the seizure started" },
          { step: 2, instruction: "Clear the area of hard, sharp, or hot objects" },
          { step: 3, instruction: "Do NOT hold down or restrain the person" },
          { step: 4, instruction: "Place person on their side to prevent choking" },
          { step: 5, instruction: "Do NOT put anything in their mouth" },
          { step: 6, instruction: "Place something soft under their head if possible" },
          { step: 7, instruction: "After seizure, speak calmly and reassure them" }
        ],
        whatNotToDo: [
          "Do NOT hold down or restrain the person",
          "Do NOT put anything in their mouth - they will not swallow their tongue",
          "Do NOT give food or water until fully conscious",
          "Do NOT perform CPR during the seizure unless breathing stops after",
          "Do NOT leave the person alone after seizure"
        ],
        whenToCallEmergency: [
          "First-time seizure",
          "Seizure lasting more than 5 minutes",
          "Person does not regain consciousness",
          "Person has another seizure immediately",
          "Person is pregnant, diabetic, or injured during seizure"
        ],
        safetyDisclaimer: "This information is for educational purposes only. Seek medical evaluation after any seizure."
      },
      hi: {
        title: "दौरे (Seizures)",
        shortDescription: "मस्तिष्क में विद्युत गड़बड़ी जिससे अनियंत्रित शरीर की गति होती है। दौरे के दौरान शांत रहें और व्यक्ति को चोट से बचाएं।",
        symptoms: [
          "अचानक, अनियंत्रित मांसपेशियों की गति",
          "बेहोशी",
          "शरीर का कठोर होना",
          "झटके की गति",
          "होश आने के बाद भ्रम"
        ],
        immediateActions: [
          "शांत रहें और दौरे का समय नोट करें",
          "खतरनाक वस्तुओं से व्यक्ति के आसपास का क्षेत्र साफ करें",
          "व्यक्ति को न रोकें",
          "अगर संभव हो तो व्यक्ति को उनकी तरफ रखें"
        ],
        numberedSteps: [
          { step: 1, instruction: "शांत रहें और दौरे शुरू होने का समय नोट करें" },
          { step: 2, instruction: "कठोर, तेज या गर्म वस्तुओं से क्षेत्र साफ करें" },
          { step: 3, instruction: "व्यक्ति को न रोकें या न रोके रखें" },
          { step: 4, instruction: "गला घुटने से बचने के लिए व्यक्ति को उनकी तरफ रखें" },
          { step: 5, instruction: "उनके मुंह में कुछ न डालें" },
          { step: 6, instruction: "अगर संभव हो तो उनके सिर के नीचे कुछ नरम रखें" },
          { step: 7, instruction: "दौरे के बाद, शांति से बोलें और उन्हें आश्वस्त करें" }
        ],
        whatNotToDo: [
          "व्यक्ति को न रोकें या न रोके रखें",
          "उनके मुंह में कुछ न डालें - वे अपनी जीभ नहीं निगलेंगे",
          "पूरी तरह होश में आने तक भोजन या पानी न दें",
          "दौरे के दौरान CPR न करें जब तक बाद में सांस न रुक जाए",
          "दौरे के बाद व्यक्ति को अकेला न छोड़ें"
        ],
        whenToCallEmergency: [
          "पहली बार दौरा",
          "5 मिनट से अधिक समय तक दौरा",
          "व्यक्ति को होश नहीं आता",
          "व्यक्ति को तुरंत दूसरा दौरा होता है",
          "व्यक्ति गर्भवती है, मधुमेह है, या दौरे के दौरान घायल हुआ"
        ],
        safetyDisclaimer: "यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है। किसी भी दौरे के बाद चिकित्सा मूल्यांकन लें।"
      }
    }
  }
]

// Helper function to get card by ID
export function getEmergencyCard(id: string): EmergencyCard | undefined {
  return emergencyCards.find(card => card.id === id)
}

// Helper function to get all card IDs for display
export function getAllCardIds(): string[] {
  return emergencyCards.map(card => card.id)
}
