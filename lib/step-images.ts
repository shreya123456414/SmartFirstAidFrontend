import type { InjuryType } from "./first-aid-data"
import type { Language } from "./translations"

export interface StepImage {
  src: string
  label: Record<Language, string>
}

export const stepImages: Record<InjuryType, StepImage[]> = {
  cut_wound: [
    {
      src: "/images/steps/cut-step1.jpg",
      label: {
        en: "Apply direct pressure with a clean cloth to stop bleeding",
        hi: "खून रोकने के लिए साफ कपड़े से सीधा दबाव लगाएं",
      },
    },
    {
      src: "/images/steps/cut-step2.jpg",
      label: {
        en: "Clean the wound gently under running water",
        hi: "बहते पानी के नीचे घाव को धीरे से साफ करें",
      },
    },
    {
      src: "/images/steps/cut-step3.jpg",
      label: {
        en: "Apply a clean bandage securely over the wound",
        hi: "घाव पर साफ पट्टी सुरक्षित रूप से लगाएं",
      },
    },
  ],
  burn: [
    {
      src: "/images/steps/burn-step1.jpg",
      label: {
        en: "Cool the burn under running water for 10-20 minutes",
        hi: "10-20 मिनट तक बहते पानी में जलन को ठंडा करें",
      },
    },
    {
      src: "/images/steps/burn-step2.jpg",
      label: {
        en: "Cover the burn loosely with a clean cloth or gauze",
        hi: "जलन को साफ कपड़े या गॉज से ढीला ढकें",
      },
    },
    {
      src: "/images/steps/burn-step3.jpg",
      label: {
        en: "Do NOT apply ice, butter, or toothpaste on burns",
        hi: "जलन पर बर्फ, मक्खन, या टूथपेस्ट न लगाएं",
      },
    },
  ],
  fracture_sprain: [
    {
      src: "/images/steps/fracture-step1.jpg",
      label: {
        en: "Immobilize the area with a splint using stiff material",
        hi: "कठोर सामग्री से स्प्लिंट बनाकर क्षेत्र को स्थिर करें",
      },
    },
    {
      src: "/images/steps/fracture-step2.jpg",
      label: {
        en: "Apply an ice pack wrapped in cloth to reduce swelling",
        hi: "सूजन कम करने के लिए कपड़े में लिपटा आइस पैक लगाएं",
      },
    },
    {
      src: "/images/steps/fracture-step3.jpg",
      label: {
        en: "Elevate the injured limb above heart level",
        hi: "घायल अंग को हृदय स्तर से ऊपर उठाएं",
      },
    },
  ],
  animal_bite: [
    {
      src: "/images/steps/bite-step1.jpg",
      label: {
        en: "Wash the wound thoroughly with soap and running water for 15 minutes",
        hi: "15 मिनट तक साबुन और बहते पानी से घाव को अच्छी तरह धोएं",
      },
    },
    {
      src: "/images/steps/bite-step2.jpg",
      label: {
        en: "Apply antiseptic solution on the wound",
        hi: "घाव पर एंटीसेप्टिक घोल लगाएं",
      },
    },
    {
      src: "/images/steps/bite-step3.jpg",
      label: {
        en: "Visit hospital immediately for anti-rabies vaccination",
        hi: "एंटी-रेबीज टीकाकरण के लिए तुरंत अस्पताल जाएं",
      },
    },
  ],
  fever: [
    {
      src: "/images/steps/fever-step1.jpg",
      label: {
        en: "Check temperature with a thermometer",
        hi: "थर्मामीटर से तापमान जांचें",
      },
    },
    {
      src: "/images/steps/fever-step2.jpg",
      label: {
        en: "Apply cold compress on the forehead",
        hi: "माथे पर ठंडी सिकाई लगाएं",
      },
    },
    {
      src: "/images/steps/fever-step3.jpg",
      label: {
        en: "Give plenty of fluids - water and ORS",
        hi: "भरपूर तरल पदार्थ दें - पानी और ORS",
      },
    },
  ],
  food_poisoning: [
    {
      src: "/images/steps/food-step1.jpg",
      label: {
        en: "Prepare ORS: 1L water + 6 tsp sugar + 0.5 tsp salt",
        hi: "ORS बनाएं: 1L पानी + 6 चम्मच चीनी + 0.5 चम्मच नमक",
      },
    },
    {
      src: "/images/steps/food-step2.jpg",
      label: {
        en: "Give small sips of ORS or water frequently",
        hi: "बार-बार ORS या पानी के छोटे घूंट दें",
      },
    },
    {
      src: "/images/steps/food-step3.jpg",
      label: {
        en: "Let the person rest in a comfortable position",
        hi: "व्यक्ति को आरामदायक स्थिति में आराम करने दें",
      },
    },
  ],
  nose_bleeding: [
    {
      src: "/images/steps/nose-step1.jpg",
      label: {
        en: "Sit upright and lean slightly forward",
        hi: "सीधे बैठें और थोड़ा आगे झुकें",
      },
    },
    {
      src: "/images/steps/nose-step2.jpg",
      label: {
        en: "Pinch the soft part of nose firmly for 10 minutes",
        hi: "10 मिनट तक नाक के मुलायम हिस्से को मजबूती से दबाएं",
      },
    },
    {
      src: "/images/steps/nose-step3.jpg",
      label: {
        en: "Apply cold compress on the bridge of the nose",
        hi: "नाक के पुल पर ठंडी सिकाई लगाएं",
      },
    },
  ],
}
