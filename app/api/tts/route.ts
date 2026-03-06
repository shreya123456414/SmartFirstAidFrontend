
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { text, lang } = await request.json()
    
    if (!text) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 })
    }

    const langCode = lang === "hi" ? "hi" : "en"
    
    // Use Google Translate TTS
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=${langCode}&client=tw-ob`
    
    // Fetch the audio
    const response = await fetch(url)
    
    if (!response.ok) {
      return NextResponse.json({ error: "Failed to get audio" }, { status: 500 })
    }
    
    const audioBuffer = await response.arrayBuffer()
    
    // Return the audio as base64
    const base64 = Buffer.from(audioBuffer).toString("base64")
    const audioBase64 = `data:audio/mp3;base64,${base64}`
    
    return NextResponse.json({ audio: audioBase64 })
  } catch (error) {
    console.error("TTS Error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

