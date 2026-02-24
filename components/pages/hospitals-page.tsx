"use client"

import { useState } from "react"
import type { Language } from "@/lib/translations"
import { t } from "@/lib/translations"
import { cities, hospitalData } from "@/lib/first-aid-data"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PageHeader } from "@/components/ui-parts/page-header"
import { Building2, Phone, MapPin } from "lucide-react"

interface HospitalsPageProps {
  lang: Language
  onBack: () => void
}

export function HospitalsPage({ lang, onBack }: HospitalsPageProps) {
  const [city, setCity] = useState("")

  const hospitals = city ? hospitalData[city] || [] : []

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PageHeader title={t(lang, "nearbyHospitals")} onBack={onBack} />

      <div className="flex-1 px-4 py-4">
        <div className="max-w-md mx-auto">
          <p className="mb-4 text-sm text-muted-foreground">
            {lang === "en"
              ? "Select your city to view nearby government and private hospitals."
              : "नजदीकी सरकारी और निजी अस्पतालों को देखने के लिए अपना शहर चुनें।"}
          </p>

          <Select value={city} onValueChange={setCity}>
            <SelectTrigger className="w-full mb-4">
              <SelectValue placeholder={t(lang, "selectCity")} />
            </SelectTrigger>
            <SelectContent>
              {cities.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          {hospitals.length > 0 && (
            <div className="space-y-3">
              {hospitals.map((hospital, i) => (
                <Card key={i} className="border-border">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                        <Building2 className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-card-foreground">{hospital.name}</p>
                        <p className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                          <MapPin className="h-3 w-3 shrink-0" />
                          {hospital.address}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="inline-block rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                            {hospital.type}
                          </span>
                          <a
                            href={`tel:${hospital.phone}`}
                            className="flex items-center gap-1.5 rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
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
            <div className="flex flex-col items-center justify-center py-12">
              <Building2 className="h-12 w-12 text-muted-foreground/30 mb-3" />
              <p className="text-sm text-muted-foreground">{t(lang, "noHospitals")}</p>
            </div>
          )}

          {!city && (
            <div className="flex flex-col items-center justify-center py-12">
              <MapPin className="h-12 w-12 text-muted-foreground/30 mb-3" />
              <p className="text-sm text-muted-foreground">
                {lang === "en" ? "Select a city to see hospitals" : "अस्पतालों को देखने के लिए शहर चुनें"}
              </p>
            </div>
          )}

          {/* Emergency numbers at bottom */}
          <div className="mt-6 rounded-xl bg-emergency/10 border border-emergency/20 p-4">
            <p className="text-sm font-semibold text-emergency mb-2">
              {lang === "en" ? "Emergency Numbers" : "आपातकालीन नंबर"}
            </p>
            <div className="flex gap-3">
              <a
                href="tel:108"
                className="flex-1 rounded-lg bg-emergency/10 px-3 py-2 text-center text-sm font-bold text-emergency"
              >
                108
              </a>
              <a
                href="tel:112"
                className="flex-1 rounded-lg bg-emergency/10 px-3 py-2 text-center text-sm font-bold text-emergency"
              >
                112
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
