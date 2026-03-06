"use client"

import { useState, useCallback, useRef, useEffect } from "react"

interface UseTextToSpeechOptions {
  lang: "en" | "hi"
}

export function useTextToSpeech({ lang }: UseTextToSpeechOptions) {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const synthRef = useRef<SpeechSynthesis | null>(null)
  const voicesRef = useRef<SpeechSynthesisVoice[]>([])
  const langRef = useRef(lang)

  useEffect(() => {
    langRef.current = lang
  }, [lang])

  useEffect(() => {
    if (typeof window === "undefined") return

    synthRef.current = window.speechSynthesis

    const loadVoices = () => {
      if (synthRef.current) {
        voicesRef.current = synthRef.current.getVoices()
      }
    }

    loadVoices()
    synthRef.current.onvoiceschanged = loadVoices

    return () => {
      if (synthRef.current) {
        synthRef.current.cancel()
      }
    }
  }, [])

  const stop = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.cancel()
    }
    setIsSpeaking(false)
  }, [])

  const speak = useCallback((text: string) => {
    if (typeof window === "undefined") return
    if (!synthRef.current) return

    synthRef.current.cancel()
    setIsSpeaking(true)

    const utterance = new SpeechSynthesisUtterance(text)
    const currentLang = langRef.current

    utterance.lang = currentLang === "hi" ? "hi-IN" : "en-US"
    utterance.rate = 0.85
    utterance.pitch = 1
    utterance.volume = 1

    const voices = voicesRef.current

    if (currentLang === "hi" && voices.length > 0) {
      const hindiVoice = voices.find(v => 
        v.lang.includes("hi-IN") || v.lang.includes("hi")
      )
      if (hindiVoice) {
        utterance.voice = hindiVoice
      }
    } else if (currentLang === "en" && voices.length > 0) {
      const enVoice = voices.find(v => v.lang.includes("en-US")) || voices[0]
      if (enVoice) {
        utterance.voice = enVoice
      }
    }

    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)

    synthRef.current.speak(utterance)
  }, [])

  return { speak, stop, isSpeaking }
}
