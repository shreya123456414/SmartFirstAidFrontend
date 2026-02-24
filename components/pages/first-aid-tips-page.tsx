"use client"

import type { Language } from "@/lib/translations"
import { t } from "@/lib/translations"
import { firstAidTipCategories } from "@/lib/first-aid-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/ui-parts/page-header"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Plane, AlertTriangle, Package, GraduationCap } from "lucide-react"

interface FirstAidTipsPageProps {
  lang: Language
  onBack: () => void
}

const categoryIcons: Record<string, typeof Plane> = {
  travel: Plane,
  emergency: AlertTriangle,
  kit: Package,
  safety: GraduationCap,
}

const categoryColors: Record<string, string> = {
  travel: "text-primary bg-primary/10",
  emergency: "text-emergency bg-emergency/10",
  kit: "text-accent bg-accent/10",
  safety: "text-warning-foreground bg-warning/20",
}

export function FirstAidTipsPage({ lang, onBack }: FirstAidTipsPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PageHeader title={t(lang, "firstAidTips")} onBack={onBack} />

      <div className="flex-1 px-4 py-4">
        <p className="mb-4 text-sm text-muted-foreground">
          {lang === "en"
            ? "Educational tips for first aid awareness and preparedness."
            : "प्राथमिक चिकित्सा जागरूकता और तैयारी के लिए शैक्षिक सुझाव।"}
        </p>

        <Accordion type="single" collapsible className="space-y-3 max-w-md mx-auto">
          {firstAidTipCategories.map((category) => {
            const Icon = categoryIcons[category.id] || Package
            const colorClasses = categoryColors[category.id] || "text-primary bg-primary/10"

            return (
              <AccordionItem key={category.id} value={category.id} className="border-none">
                <Card className="border-border overflow-hidden">
                  <AccordionTrigger className="px-4 py-3 hover:no-underline [&[data-state=open]>div>.icon-wrapper]:bg-primary [&[data-state=open]>div>.icon-wrapper]:text-primary-foreground">
                    <div className="flex items-center gap-3">
                      <div className={`icon-wrapper flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${colorClasses}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-semibold text-card-foreground text-left">
                        {t(lang, category.titleKey)}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="px-4 pb-4">
                      <ul className="space-y-2.5">
                        {category.tips[lang].map((tip, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-sm text-card-foreground">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                            <span className="leading-relaxed">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </AccordionContent>
                </Card>
              </AccordionItem>
            )
          })}
        </Accordion>

        {/* Quick Emergency Reference */}
        <Card className="mt-6 border-emergency/20 bg-emergency/5 max-w-md mx-auto">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm text-emergency">
              <AlertTriangle className="h-4 w-4" />
              {lang === "en" ? "Quick Emergency Reference" : "त्वरित आपातकालीन संदर्भ"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { number: "108", label: lang === "en" ? "Ambulance (Free)" : "एम्बुलेंस (मुफ्त)" },
              { number: "112", label: lang === "en" ? "National Emergency" : "राष्ट्रीय आपातकाल" },
              { number: "1098", label: lang === "en" ? "Childline" : "चाइल्डलाइन" },
              { number: "181", label: lang === "en" ? "Women Helpline" : "महिला हेल्पलाइन" },
            ].map(({ number, label }) => (
              <a
                key={number}
                href={`tel:${number}`}
                className="flex items-center justify-between rounded-lg bg-card px-3 py-2 border border-border"
              >
                <span className="text-sm text-foreground">{label}</span>
                <span className="text-sm font-bold text-emergency">{number}</span>
              </a>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
