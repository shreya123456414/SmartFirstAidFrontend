export function speakInstructions(
  text: string,
  lang: "en" | "hi"
) {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    console.warn("Text to speech not supported in this browser")
    return
  }

  // Cancel any current speech
  window.speechSynthesis.cancel()

  const speech = new SpeechSynthesisUtterance(text)

  speech.lang = lang === "hi" ? "hi-IN" : "en-US"
  speech.rate = 0.9
  speech.pitch = 1
  speech.volume = 1

  window.speechSynthesis.speak(speech)
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel()
  }
}

export function isSpeaking(): boolean {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    return false
  }
  return window.speechSynthesis.speaking
}
