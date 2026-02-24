"use client"

import { useState } from "react"
import type { Language } from "@/lib/translations"
import { t } from "@/lib/translations"
import type { PainLevel, SymptomData } from "@/lib/first-aid-data"
import { setSymptoms } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent } from "@/components/ui/card"
import { PageHeader } from "@/components/ui-parts/page-header"

interface SymptomsPageProps {
  lang: Language
  onNext: () => void
  onBack: () => void
}

export function SymptomsPage({ lang, onNext, onBack }: SymptomsPageProps) {
  const [data, setData] = useState<SymptomData>({
    painLevel: "low",
    bleeding: false,
    swelling: false,
    conscious: true,
  })

  const handleSubmit = () => {
    setSymptoms(data)
    onNext()
  }

  const painLevels: Array<{ value: PainLevel; key: string; color: string }> = [
    { value: "low", key: "low", color: "text-success" },
    { value: "medium", key: "medium", color: "text-warning-foreground" },
    { value: "high", key: "high", color: "text-emergency" },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PageHeader title={t(lang, "symptoms")} onBack={onBack} />

      <div className="flex-1 px-4 py-4">
        <div className="space-y-5 max-w-md mx-auto">
          {/* Pain Level */}
          <Card className="border-border">
            <CardContent className="p-4">
              <Label className="text-sm font-semibold text-card-foreground mb-3 block">{t(lang, "painLevel")}</Label>
              <RadioGroup
                value={data.painLevel}
                onValueChange={(val) => setData((d) => ({ ...d, painLevel: val as PainLevel }))}
                className="flex gap-2"
              >
                {painLevels.map(({ value, key, color }) => (
                  <label
                    key={value}
                    className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-3 text-sm font-medium transition-colors ${
                      data.painLevel === value
                        ? "border-primary bg-primary/5 text-foreground"
                        : "border-border bg-card text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    <RadioGroupItem value={value} id={`pain-${value}`} className="sr-only" />
                    <span className={`h-2 w-2 rounded-full ${
                      value === "low" ? "bg-success" : value === "medium" ? "bg-warning" : "bg-emergency"
                    }`} />
                    {t(lang, key)}
                  </label>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Toggle questions */}
          <Card className="border-border">
            <CardContent className="divide-y divide-border p-0">
              {/* Bleeding */}
              <div className="flex items-center justify-between p-4">
                <div>
                  <Label className="text-sm font-semibold text-card-foreground">{t(lang, "bleeding")}</Label>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {lang === "en" ? "Is there any bleeding?" : "क्या कहीं खून बह रहा है?"}
                  </p>
                </div>
                <Switch
                  checked={data.bleeding}
                  onCheckedChange={(val) => setData((d) => ({ ...d, bleeding: val }))}
                />
              </div>

              {/* Swelling */}
              <div className="flex items-center justify-between p-4">
                <div>
                  <Label className="text-sm font-semibold text-card-foreground">{t(lang, "swelling")}</Label>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {lang === "en" ? "Is there visible swelling?" : "क्या सूजन दिख रही है?"}
                  </p>
                </div>
                <Switch
                  checked={data.swelling}
                  onCheckedChange={(val) => setData((d) => ({ ...d, swelling: val }))}
                />
              </div>

              {/* Conscious */}
              <div className="flex items-center justify-between p-4">
                <div>
                  <Label className="text-sm font-semibold text-card-foreground">{t(lang, "conscious")}</Label>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {lang === "en" ? "Is the person awake and responsive?" : "क्या व्यक्ति जागा हुआ और प्रतिक्रियाशील है?"}
                  </p>
                </div>
                <Switch
                  checked={data.conscious}
                  onCheckedChange={(val) => setData((d) => ({ ...d, conscious: val }))}
                />
              </div>
            </CardContent>
          </Card>

          {/* Warning if unconscious */}
          {!data.conscious && (
            <div className="rounded-xl bg-emergency/10 border border-emergency/20 p-4">
              <p className="text-sm font-semibold text-emergency">
                {lang === "en"
                  ? "IMPORTANT: If the person is unconscious, call 108 (Ambulance) immediately!"
                  : "महत्वपूर्ण: यदि व्यक्ति बेहोश है, तुरंत 108 (एम्बुलेंस) पर कॉल करें!"}
              </p>
              <a
                href="tel:108"
                className="mt-2 inline-block rounded-lg bg-emergency px-4 py-2 text-sm font-bold text-emergency-foreground"
              >
                {lang === "en" ? "Call 108 Now" : "अभी 108 पर कॉल करें"}
              </a>
            </div>
          )}

          {/* Next Button */}
          <Button
            onClick={handleSubmit}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            size="lg"
          >
            {t(lang, "next")}
          </Button>
        </div>
      </div>
    </div>
  )
}
