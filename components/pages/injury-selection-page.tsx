"use client"

import { useState, useCallback } from "react"
import { t } from "@/lib/translations"
import { setSelectedInjury } from "@/lib/store"
import type { InjuryType } from "@/lib/first-aid-data"
import { Card, CardContent } from "@/components/ui/card"
import { PageHeader } from "@/components/ui-parts/page-header"
import { useEffect } from "react"
import {
  Search,
  Mic,
  MicOff,
  Scissors,
  Flame,
  Bone,
  Bug,
  Thermometer,
  Apple,
  Droplets,
} from "lucide-react"
interface InjurySelectionPageProps {
  lang: "en" | "hi"
  onNext?: () => void
  onBack: () => void
}

export function InjurySelectionPage({ lang, onNext, onBack }: InjurySelectionPageProps) {
  useEffect(() => {
  if (typeof window === "undefined") return

  const synth = window.speechSynthesis

  const loadVoices = () => {
    synth.getVoices()
  }

  synth.onvoiceschanged = loadVoices
  loadVoices()
}, [])
  const [searchQuery, setSearchQuery] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [currentPage, setCurrentPage] = useState<"selection" | "searchResults">("selection")
  const speakText = (text: string) => {
  if (typeof window === "undefined") return

  const synth = window.speechSynthesis
  const utterance = new SpeechSynthesisUtterance(text)

  const voices = synth.getVoices()

  if (lang === "hi") {
    utterance.lang = "hi-IN"

    const hindiVoice = voices.find(
      (voice) => voice.lang.includes("hi")
    )

    if (hindiVoice) {
      utterance.voice = hindiVoice
    }

  } else {
    utterance.lang = "en-US"

    const englishVoice = voices.find(
      (voice) => voice.lang.includes("en")
    )

    if (englishVoice) {
      utterance.voice = englishVoice
    }
  }

  utterance.rate = 0.9
  utterance.pitch = 1

  synth.cancel()
  synth.speak(utterance)
}

  // Change this to your backend URL or friend's laptop IP
  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "https://smart-first-aid-system.vercel.app/api";

const injuries: { type: InjuryType; key: string; icon: any; color: string; bg: string }[] = [
    { type: "cut_wound", key: "cutWound", icon: Scissors, color: "text-emergency", bg: "bg-emergency/10" },
    { type: "burn", key: "burn", icon: Flame, color: "text-warning-foreground", bg: "bg-warning/20" },
    { type: "fracture_sprain", key: "fractureSprain", icon: Bone, color: "text-primary", bg: "bg-primary/10" },
    { type: "animal_bite", key: "animalBite", icon: Bug, color: "text-emergency", bg: "bg-emergency/10" },
    { type: "fever", key: "fever", icon: Thermometer, color: "text-warning-foreground", bg: "bg-warning/20" },
    { type: "food_poisoning", key: "foodPoisoning", icon: Apple, color: "text-accent", bg: "bg-accent/10" },
    { type: "nose_bleeding", key: "noseBleeding", icon: Droplets, color: "text-emergency", bg: "bg-emergency/10" },
  ]
const handleSearch = async (query?: string) => {
  const searchTerm = (query ?? searchQuery).toLowerCase().trim();
  if (!searchTerm) {
    alert(lang === "hi" ? "कृपया खोज शब्द दर्ज करें" : "Please enter a search query");
    return;
  }

  try {
    // Fetch all injuries from your working backend URL
    const response = await fetch(`https://smart-first-aid-system.vercel.app/api/injuries`);
    if (!response.ok) throw new Error(`Status: ${response.status}`);

    const json = await response.json();

    // If your backend wraps the array in a "data" key, use: const arrayData = json.data;
    // If it’s already a raw array, use json directly
    const arrayData = Array.isArray(json) ? json : json.data;

    // Filter results on frontend
    const filtered = arrayData.filter((item: any) => {
      const name = lang === "hi" ? item.name_hi : item.name;
      const desc = lang === "hi" ? item.description_hi : item.description;
      return (
        name?.toLowerCase().includes(searchTerm) ||
        desc?.toLowerCase().includes(searchTerm)
      );
    });

    const mappedData = filtered.map((item: any) => ({
      title: lang === "hi" ? item.name_hi : item.name,
      description: lang === "hi" ? item.description_hi : item.description,
      symptoms: lang === "hi" ? item.symptoms_hi : item.symptoms || [],
      steps: lang === "hi" ? item.immediate_steps_hi : item.immediate_steps || [],
      emergency: item.emergency || null,
    }));

    setSearchResults(mappedData);
    setCurrentPage("searchResults");

  } catch (error) {
    console.error("Search error:", error);
    alert(
      lang === "hi"
        ? "खोज विफल रही। सुनिश्चित करें कि बैकएंड चल रहा है।"
        : "Failed to fetch search results. Make sure backend is running."
    );
  }
};
  // --------------------- VOICE RECOGNITION ---------------------
  const startVoiceRecognition = useCallback(() => {
  // Check if browser supports SpeechRecognition
  if (!("SpeechRecognition" in window || "webkitSpeechRecognition" in window)) {
    alert(
      lang === "hi"
        ? "आपके ब्राउज़र में वॉइस रिकग्निशन समर्थित नहीं है"
        : "Voice recognition not supported"
    )
    return
  }

  // Use webkitSpeechRecognition if SpeechRecognition is not available
  const SpeechRecognition =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
  const recognition = new SpeechRecognition()

  recognition.lang = lang === "hi" ? "hi-IN" : "en-US"
  recognition.continuous = false
  recognition.interimResults = false

  recognition.onstart = () => setIsListening(true)
  recognition.onend = () => setIsListening(false)

  recognition.onresult = (event: any) => {
    // Take the first transcript
    const transcript = event.results?.[0]?.[0]?.transcript
    if (transcript) {
      setSearchQuery(transcript)
      setTimeout(() => handleSearch(transcript), 300)
    }
  }

recognition.onerror = (event: any) => {
    // Handle "no-speech" and other common errors gracefully
    if (!event?.error || event.error === "no-speech") {
      setIsListening(false)
      return
    }
    console.error("SpeechRecognition error:", event.error)
    setIsListening(false)
  }

  recognition.start()
}, [lang])
  // --------------------- SELECT INJURY ---------------------
 const handleSelect = (type: InjuryType) => {
  setSelectedInjury(type)
  if (onNext) onNext()
}
  // --------------------- RENDER ---------------------
  if (currentPage === "searchResults") {
    return (
      <div className="flex min-h-screen flex-col bg-background px-4 py-4">
        <button onClick={() => setCurrentPage("selection")} className="mb-4 text-sm text-primary hover:underline">
          ← {t(lang, "back")}
        </button>

        {searchResults.length === 0 ? (
  <p className="text-center text-muted-foreground">{t(lang, "noResultsFound")}</p>
) : (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {searchResults.map((item, idx) => (
      <Card key={idx} className="border-border">
        <CardContent className="p-4">
         <div className="flex justify-between items-center mb-2">
  <h2 className="text-lg font-bold text-card-foreground">{item.title}</h2>

  <button
    onClick={() =>
      speakText(
        lang === "hi"
          ? `${item.title}. ${item.description}. लक्षण: ${(item.symptoms || []).join(", ")}. उपचार के कदम: ${(item.steps || []).join(", ")}`
          : `${item.title}. ${item.description}. Symptoms: ${(item.symptoms || []).join(", ")}. Steps: ${(item.steps || []).join(", ")}`
      )
    }
    className="text-primary border px-2 py-1 rounded text-sm"
  >
    🔊
  </button>
</div>
          <p className="text-sm text-muted-foreground mb-2">{item.description}</p>

          {item.symptoms?.length > 0 && (
            <div className="mb-2">
              <h3 className="text-sm font-semibold">{t(lang, "symptoms")}:</h3>
              <ul className="list-disc list-inside text-sm text-muted-foreground">
                {item.symptoms.map((s: string, i: number) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          )}

          {item.steps?.length > 0 && (
            <div className="mb-2">
              <h3 className="text-sm font-semibold">{t(lang, "immediateSteps")}:</h3>
              <ol className="list-decimal list-inside text-sm text-muted-foreground">
                {item.steps.map((step: string, i: number) => <li key={i}>{step}</li>)}
              </ol>
            </div>
          )}

          {item.emergency && <p className="mt-2 font-semibold text-red-600">{t(lang, "emergency")}</p>}
        </CardContent>
      </Card>
    ))}
  </div>
)}
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PageHeader title={t(lang, "selectInjury")} onBack={onBack} />

      <div className="flex-1 px-4 py-4">
        <p className="mb-4 text-sm text-muted-foreground">{t(lang, "whatHappened")}</p>

        {/* Search Input */}
        <div className="mb-4 flex gap-2 max-w-md mx-auto">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder={lang === "hi" ? "प्राथमिक चिकित्सा खोजें..." : "Search first aid..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              className="w-full rounded-lg border px-3 py-2 pr-10 text-sm"
            />
            <button
              onClick={isListening ? () => {} : startVoiceRecognition}
              className={`absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full ${isListening ? "text-red-500 animate-pulse" : "text-primary"}`}
              title={isListening ? "Listening..." : "Voice search"}
            >
              {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>
          </div>
          <button
            onClick={() => handleSearch()}
            className="rounded-lg bg-primary px-4 py-2 text-white text-sm flex items-center gap-1"
          >
            <Search className="h-4 w-4" /> {lang === "hi" ? "खोजें" : "Search"}
          </button>
        </div>

        {/* Injury Cards */}
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {injuries.map(({ type, key, icon: Icon, color, bg }) => (
            <Card key={type} onClick={() => handleSelect(type)} className="cursor-pointer border-border transition-all hover:scale-[1.02] hover:border-primary active:scale-[0.98]">
              <CardContent className="flex flex-col items-center gap-3 p-4 text-center">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${bg}`}>
                  <Icon className={`h-6 w-6 ${color}`} />
                </div>
                <span className="text-sm font-medium text-card-foreground">{t(lang, key)}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}