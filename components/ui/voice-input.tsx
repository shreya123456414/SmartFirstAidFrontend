"use client"

import { useState } from "react"
import { Mic, MicOff, X } from "lucide-react"
import { useSpeechToText } from "@/hooks/use-speech-to-text"

interface VoiceInputProps {
  onTranscriptChange?: (text: string) => void
  placeholder?: string
  language?: string
  className?: string
}

export function VoiceInput({ 
  onTranscriptChange, 
  placeholder = "Click mic to speak...",
  language = "en-IN",
  className = ""
}: VoiceInputProps) {
  const [inputValue, setInputValue] = useState("")
  
  const { 
    isListening, 
    isSupported, 
    transcript, 
    startListening, 
    stopListening,
    resetTranscript 
  } = useSpeechToText({
    language,
    onResult: (text) => {
      setInputValue(text)
      onTranscriptChange?.(text)
    }
  })

  const handleToggle = () => {
    if (isListening) {
      stopListening()
    } else {
      resetTranscript()
      startListening()
    }
  }

  if (!isSupported) {
    return null
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative flex-1">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value)
            onTranscriptChange?.(e.target.value)
          }}
          placeholder={placeholder}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        />
        {inputValue && (
          <button
            onClick={() => {
              setInputValue("")
              resetTranscript()
              onTranscriptChange?.("")
            }}
            className="absolute right-10 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      <button
        onClick={handleToggle}
        className={`flex h-10 w-10 items-center justify-center rounded-md transition-colors ${
          isListening 
            ? "bg-red-500 text-white hover:bg-red-600" 
            : "bg-primary text-primary-foreground hover:bg-primary/90"
        }`}
        aria-label={isListening ? "Stop listening" : "Start listening"}
      >
        {isListening ? (
          <MicOff className="h-5 w-5" />
        ) : (
          <Mic className="h-5 w-5" />
        )}
      </button>
    </div>
  )
}


