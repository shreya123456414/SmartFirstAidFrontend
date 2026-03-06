"use client"

import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { PageHeader } from "@/components/ui-parts/page-header"
import { AlertTriangle, Volume2, Activity, ClipboardList, Phone } from "lucide-react"

interface Injury {
  title: string
  description: string
  symptoms?: string[]
  steps?: string[]
  emergency?: string
}

interface SearchResultsPageProps {
  results?: Injury[]
  onBack: () => void
  lang: "en" | "hi"
}

export function SearchResultsPage({
  results = [],
  onBack,
  lang,
}: SearchResultsPageProps) {

  // Function to pick the best available voice for a language
  const getBestVoice = (langPrefix: string) => {
    const voices = window.speechSynthesis.getVoices()
    // Filter voices for this language
    const filtered = voices.filter(v => v.lang.startsWith(langPrefix))
    if (filtered.length === 0) return null
    // Prefer Google voices if available
    const preferred = filtered.find(v => v.name.toLowerCase().includes("google")) || filtered[0]
    return preferred
  }

  const speakText = (text: string) => {
  if (typeof window === "undefined") return
  const synth = window.speechSynthesis
  const utterance = new SpeechSynthesisUtterance(text)

  if (lang === "hi") {
    utterance.lang = "hi-IN"
    const hindiVoice = getBestVoice("hi")
    if (hindiVoice) utterance.voice = hindiVoice
    utterance.rate = 0.9 // slightly slower for clarity
    utterance.pitch = 1
  } else {
    utterance.lang = "en-US"
    const englishVoice = getBestVoice("en")
    if (englishVoice) utterance.voice = englishVoice
    utterance.rate = 0.75 // slow down English voice for emergency clarity
    utterance.pitch = 1
  }

  synth.cancel()
  synth.speak(utterance)
}

  if (results.length === 0) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <PageHeader title="Search Results" onBack={onBack} />
        <div className="flex items-center justify-center flex-1">
          <p>No results found.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PageHeader title="Search Results" onBack={onBack} />

      <div className="flex-1 px-4 py-6 max-w-md mx-auto space-y-6">

        {results.map((result, idx) => {
          const fullText = `${result.title}. ${result.description}. Symptoms: ${(result.symptoms || []).join(", ")}. Steps: ${(result.steps || []).join(". ")}`

          return (
            <div key={idx} className="space-y-4">

              {/* TITLE + SPEAKER */}
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-primary">{result.title}</h2>
                <button
                  onClick={() => speakText(fullText)}
                  className="p-2 rounded-full bg-primary text-white hover:scale-110 transition"
                >
                  <Volume2 size={18} />
                </button>
              </div>

              {/* DESCRIPTION */}
              <Card className="shadow-md">
                <CardContent className="p-4">
                  <p className="text-muted-foreground">{result.description}</p>
                </CardContent>
              </Card>

              {/* SYMPTOMS */}
              {(result.symptoms?.length ?? 0) > 0 && (
                <Card className="border-yellow-400 bg-yellow-50">
                  <CardContent className="p-4 space-y-2">
                    <div className="flex items-center gap-2 font-semibold text-yellow-700">
                      <Activity size={18} />
                      Symptoms
                    </div>
                    <ul className="list-disc list-inside text-sm">
                      {(result.symptoms ?? []).map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* STEPS */}
              {(result.steps?.length ?? 0) > 0 && (
                <Card className="border-green-400 bg-green-50">
                  <CardContent className="p-4 space-y-2">
                    <div className="flex items-center gap-2 font-semibold text-green-700">
                      <ClipboardList size={18} />
                      Immediate Steps
                    </div>
                    <ol className="list-decimal list-inside text-sm space-y-1">
                      {(result.steps ?? []).map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              )}

              {/* EMERGENCY */}
              {result.emergency && (
                <Card className="border-red-500 bg-red-50">
                  <CardContent className="p-4 flex gap-3 items-start">
                    <AlertTriangle className="text-red-600 h-5 w-5 mt-1" />
                    <div className="flex flex-col gap-2">
                      <h3 className="font-semibold text-red-600">Emergency</h3>
                      <p className="text-sm">{result.emergency}</p>
                      <a
                        href="tel:108"
                        className="inline-flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                      >
                        <Phone size={16} /> Call Ambulance
                      </a>
                    </div>
                  </CardContent>
                </Card>
              )}

            </div>
          )
        })}
      </div>
    </div>
  )
}