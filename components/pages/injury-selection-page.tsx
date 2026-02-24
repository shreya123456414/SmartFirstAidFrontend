"use client"

import type { Language } from "@/lib/translations"
import { t } from "@/lib/translations"
import type { InjuryType } from "@/lib/first-aid-data"
import { setSelectedInjury } from "@/lib/store"
import { Card, CardContent } from "@/components/ui/card"
import { PageHeader } from "@/components/ui-parts/page-header"
import {
  Scissors,
  Flame,
  Bone,
  Bug,
  Thermometer,
  Apple,
  Droplets,
} from "lucide-react"

interface InjurySelectionPageProps {
  lang: Language
  onNext: () => void
  onBack: () => void
}

const injuries: Array<{ type: InjuryType; key: string; icon: typeof Scissors; color: string; bg: string }> = [
  { type: "cut_wound", key: "cutWound", icon: Scissors, color: "text-emergency", bg: "bg-emergency/10" },
  { type: "burn", key: "burn", icon: Flame, color: "text-warning-foreground", bg: "bg-warning/20" },
  { type: "fracture_sprain", key: "fractureSprain", icon: Bone, color: "text-primary", bg: "bg-primary/10" },
  { type: "animal_bite", key: "animalBite", icon: Bug, color: "text-emergency", bg: "bg-emergency/10" },
  { type: "fever", key: "fever", icon: Thermometer, color: "text-warning-foreground", bg: "bg-warning/20" },
  { type: "food_poisoning", key: "foodPoisoning", icon: Apple, color: "text-accent", bg: "bg-accent/10" },
  { type: "nose_bleeding", key: "noseBleeding", icon: Droplets, color: "text-emergency", bg: "bg-emergency/10" },
]

export function InjurySelectionPage({ lang, onNext, onBack }: InjurySelectionPageProps) {
  const handleSelect = (type: InjuryType) => {
    setSelectedInjury(type)
    onNext()
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PageHeader title={t(lang, "selectInjury")} onBack={onBack} />

      <div className="flex-1 px-4 py-4">
        <p className="mb-4 text-sm text-muted-foreground">{t(lang, "whatHappened")}</p>
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {injuries.map(({ type, key, icon: Icon, color, bg }) => (
            <Card
              key={type}
              className="cursor-pointer border-border transition-all hover:scale-[1.02] hover:border-primary active:scale-[0.98]"
              onClick={() => handleSelect(type)}
            >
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
