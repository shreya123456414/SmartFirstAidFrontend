"use client"

import type { Language } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Globe } from "lucide-react"

interface LanguageToggleProps {
  lang: Language
  onChange: (lang: Language) => void
}

export function LanguageToggle({ lang, onChange }: LanguageToggleProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => onChange(lang === "en" ? "hi" : "en")}
      className="gap-1.5 bg-card/80 backdrop-blur-sm text-card-foreground border-border"
    >
      <Globe className="h-3.5 w-3.5" />
      <span className="text-xs font-medium">{lang === "en" ? "हिंदी" : "ENG"}</span>
    </Button>
  )
}
