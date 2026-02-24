"use client"

import { useState } from "react"
import type { Language } from "@/lib/translations"
import { t } from "@/lib/translations"
import { cities, hospitalData } from "@/lib/first-aid-data"
import { setSelectedCity, getSelectedCity } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PageHeader } from "@/components/ui-parts/page-header"
import { Building2, Phone, MapPin } from "lucide-react"

interface LocationPageProps {
  lang: Language
  onNext: () => void
  onBack: () => void
}

export function LocationPage({ lang, onNext, onBack }: LocationPageProps) {
  const [city, setCity] = useState(getSelectedCity() || "")

  const hospitals = city ? hospitalData[city] || [] : []

  const handleContinue = () => {
    setSelectedCity(city)
    onNext()
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PageHeader title={t(lang, "selectLocation")} onBack={onBack} />

      <div className="flex-1 px-4 py-4">
        <div className="space-y-4 max-w-md mx-auto">
          {/* City Selection */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">{t(lang, "selectCity")}</label>
            <Select value={city} onValueChange={setCity}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t(lang, "selectCity")} />
              </SelectTrigger>
              <SelectContent>
                {cities.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Hospital List */}
          {city && hospitals.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Building2 className="h-4 w-4 text-primary" />
                {t(lang, "hospitalList")}
              </h3>
              {hospitals.map((hospital, i) => (
                <Card key={i} className="border-border">
                  <CardContent className="p-3">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Building2 className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-card-foreground">{hospital.name}</p>
                        <p className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                          <MapPin className="h-3 w-3 shrink-0" />
                          {hospital.address}
                        </p>
                        <div className="flex items-center justify-between mt-1.5">
                          <span className="inline-block rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                            {hospital.type}
                          </span>
                          <a
                            href={`tel:${hospital.phone}`}
                            className="flex items-center gap-1 text-xs font-medium text-primary"
                          >
                            <Phone className="h-3 w-3" />
                            {hospital.phone}
                          </a>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {city && hospitals.length === 0 && (
            <p className="text-center text-sm text-muted-foreground py-8">{t(lang, "noHospitals")}</p>
          )}

          {/* Continue Button */}
          <Button
            onClick={handleContinue}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            size="lg"
            disabled={!city}
          >
            {t(lang, "getGuidance")}
          </Button>
        </div>
      </div>
    </div>
  )
}
