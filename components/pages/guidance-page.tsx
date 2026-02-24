"use client"

import { useState, useEffect } from "react"
import type { Language } from "@/lib/translations"
import { t } from "@/lib/translations"
import {
  calculateRiskScore,
  getSeverity,
  getGuidance,
  hospitalData,
} from "@/lib/first-aid-data"
import type { InjuryType, Severity } from "@/lib/first-aid-data"
import {
  getSelectedInjury,
  getSymptoms,
  getProfile,
  getSelectedCity,
} from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { PageHeader } from "@/components/ui-parts/page-header"
import { stepImages } from "@/lib/step-images"
import Image from "next/image"
import {
  AlertTriangle,
  Phone,
  Heart,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  Stethoscope,
  Package,
  Sparkles,
  RotateCcw,
  Building2,
  Droplets,
  Timer,
  AlertCircle,
} from "lucide-react"

interface GuidancePageProps {
  lang: Language
  onBack: () => void
  onRestart: () => void
}

const injuryLabelKey: Record<InjuryType, string> = {
  cut_wound: "cutWound",
  burn: "burn",
  fracture_sprain: "fractureSprain",
  animal_bite: "animalBite",
  fever: "fever",
  food_poisoning: "foodPoisoning",
  nose_bleeding: "noseBleeding",
}

function SeverityBadge({ severity, lang }: { severity: Severity; lang: Language }) {
  const config = {
    mild: { bg: "bg-success", text: "text-success-foreground", label: t(lang, "mild") },
    serious: { bg: "bg-warning", text: "text-warning-foreground", label: t(lang, "serious") },
    emergency: { bg: "bg-emergency", text: "text-emergency-foreground", label: t(lang, "emergency") },
  }
  const c = config[severity]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${c.bg} ${c.text}`}>
      {severity === "mild" && <CheckCircle2 className="h-3.5 w-3.5" />}
      {severity === "serious" && <AlertCircle className="h-3.5 w-3.5" />}
      {severity === "emergency" && <AlertTriangle className="h-3.5 w-3.5" />}
      {c.label}
    </span>
  )
}

function Section({
  icon: Icon,
  title,
  children,
  iconColor = "text-primary",
}: {
  icon: typeof CheckCircle2
  title: string
  children: React.ReactNode
  iconColor?: string
}) {
  return (
    <Card className="border-border">
      <CardHeader className="pb-2 px-4 pt-4">
        <CardTitle className="flex items-center gap-2 text-sm font-semibold text-card-foreground">
          <Icon className={`h-4 w-4 ${iconColor}`} />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4">{children}</CardContent>
    </Card>
  )
}

function BulletList({ items, type = "default" }: { items: string[]; type?: "do" | "dont" | "default" }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-card-foreground">
          {type === "do" && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />}
          {type === "dont" && <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-emergency" />}
          {type === "default" && <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function GuidancePage({ lang, onBack, onRestart }: GuidancePageProps) {
  const [aiGuidance, setAiGuidance] = useState<string | null>(null)
  const [aiLoading, setAiLoading] = useState(false)

  const injury = getSelectedInjury()
  const symptoms = getSymptoms()
  const profile = getProfile()
  const city = getSelectedCity()

  const riskScore = symptoms ? calculateRiskScore(symptoms, profile) : 0
  const severity = getSeverity(riskScore)
  const guidance = injury ? getGuidance(injury, lang) : null
  const hospitals = city ? hospitalData[city] || [] : []

  useEffect(() => {
    if (injury && symptoms) {
      setAiLoading(true)
      fetch("/api/guidance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          injuryType: injury,
          symptoms,
          profile,
          language: lang,
          riskScore,
          severity,
        }),
      })
        .then((r) => r.json())
        .then((data) => {
          if (data.guidance) setAiGuidance(data.guidance)
        })
        .catch(() => {})
        .finally(() => setAiLoading(false))
    }
  }, [injury, symptoms, profile, lang, riskScore, severity])

  if (!injury || !symptoms || !guidance) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background">
        <p className="text-muted-foreground">{lang === "en" ? "No assessment data found." : "कोई मूल्यांकन डेटा नहीं मिला।"}</p>
        <Button onClick={onBack} className="mt-4" variant="outline">
          {t(lang, "back")}
        </Button>
      </div>
    )
  }

  const isEmergency = severity === "emergency"

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PageHeader title={t(lang, "injurySummary")} onBack={onBack} />

      <div className="flex-1 overflow-auto">
        {/* Emergency Banner */}
        {isEmergency && (
          <div className="bg-emergency px-4 py-4 animate-pulse">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle className="h-6 w-6 text-emergency-foreground" />
              <span className="text-lg font-bold text-emergency-foreground">{t(lang, "emergencyMode")}</span>
            </div>
            <div className="space-y-2">
              <a
                href="tel:108"
                className="flex items-center gap-2 rounded-lg bg-emergency-foreground/20 px-4 py-3 font-bold text-emergency-foreground"
              >
                <Phone className="h-5 w-5" />
                {t(lang, "callAmbulance")}
              </a>
              <a
                href="tel:112"
                className="flex items-center gap-2 rounded-lg bg-emergency-foreground/20 px-4 py-3 font-bold text-emergency-foreground"
              >
                <Phone className="h-5 w-5" />
                {t(lang, "callNational")}
              </a>
              {profile?.emergencyContact && (
                <a
                  href={`tel:${profile.emergencyContact}`}
                  className="flex items-center gap-2 rounded-lg bg-emergency-foreground/20 px-4 py-3 font-bold text-emergency-foreground"
                >
                  <Phone className="h-5 w-5" />
                  {t(lang, "callEmergencyContact")}: {profile.emergencyContact}
                </a>
              )}
              {profile?.bloodGroup && (
                <div className="flex items-center gap-2 rounded-lg bg-emergency-foreground/20 px-4 py-2 text-emergency-foreground">
                  <Droplets className="h-5 w-5" />
                  <span className="font-bold">{t(lang, "bloodGroupAlert")}: {profile.bloodGroup}</span>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="space-y-3 px-4 py-4 max-w-lg mx-auto">
          {/* Risk Score Card */}
          <Card className={`border-2 ${
            severity === "mild" ? "border-success/30" :
            severity === "serious" ? "border-warning/30" :
            "border-emergency/30"
          }`}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">{t(lang, "riskScore")}</p>
                  <p className="text-3xl font-bold text-foreground">{riskScore}<span className="text-lg text-muted-foreground">/10</span></p>
                </div>
                <SeverityBadge severity={severity} lang={lang} />
              </div>
              <Progress
                value={riskScore * 10}
                className={`h-2.5 ${
                  severity === "mild" ? "[&>div]:bg-success" :
                  severity === "serious" ? "[&>div]:bg-warning" :
                  "[&>div]:bg-emergency"
                }`}
              />
            </CardContent>
          </Card>

          {/* Patient + Injury Summary */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="border-border">
              <CardContent className="p-3">
                <p className="text-xs text-muted-foreground mb-1">{t(lang, "patientSummary")}</p>
                <p className="text-sm font-semibold text-card-foreground">{profile?.name || (lang === "en" ? "Unknown" : "अज्ञात")}</p>
                {profile && (
                  <p className="text-xs text-muted-foreground">{profile.age} {lang === "en" ? "yrs" : "वर्ष"} | {profile.bloodGroup || "N/A"}</p>
                )}
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="p-3">
                <p className="text-xs text-muted-foreground mb-1">{t(lang, "injurySummary")}</p>
                <p className="text-sm font-semibold text-card-foreground">{t(lang, injuryLabelKey[injury])}</p>
                <p className="text-xs text-muted-foreground">
                  {t(lang, "painLevel")}: {t(lang, symptoms.painLevel)}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* AI Enhanced Guidance */}
          {(aiLoading || aiGuidance) && (
            <Card className="border-primary/30 bg-primary/5">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="text-sm font-semibold text-foreground">{t(lang, "aiEnhanced")}</span>
                </div>
                {aiLoading ? (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                    {t(lang, "generating")}
                  </div>
                ) : (
                  <p className="text-sm text-card-foreground leading-relaxed whitespace-pre-wrap">{aiGuidance}</p>
                )}
              </CardContent>
            </Card>
          )}

          {/* Visual Step-by-Step Guide */}
          {injury && stepImages[injury] && (
            <Card className="border-primary/20 overflow-hidden">
              <CardHeader className="pb-2 px-4 pt-4">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold text-card-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  {lang === "en" ? "Step-by-Step Visual Guide" : "चरण-दर-चरण दृश्य मार्गदर्शिका"}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <div className="space-y-4">
                  {stepImages[injury].map((step, i) => (
                    <div
                      key={i}
                      className="relative rounded-xl border border-border bg-secondary/40 overflow-hidden"
                    >
                      <div className="flex items-center gap-2 px-3 py-2 bg-primary/10 border-b border-border">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                          {i + 1}
                        </span>
                        <span className="text-sm font-medium text-foreground leading-snug">
                          {step.label[lang]}
                        </span>
                      </div>
                      <div className="relative aspect-[16/10] w-full">
                        <Image
                          src={step.src}
                          alt={step.label[lang]}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 500px"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Required Materials */}
          <Section icon={Package} title={t(lang, "requiredMaterials")} iconColor="text-accent">
            <BulletList items={guidance.materials} />
          </Section>

          {/* Immediate Actions */}
          <Section icon={AlertTriangle} title={t(lang, "immediateActions")} iconColor="text-emergency">
            <BulletList items={guidance.immediateActions} />
          </Section>

          {/* First 5 Minutes */}
          <Section icon={Timer} title={t(lang, "first5Minutes")} iconColor="text-warning-foreground">
            <BulletList items={guidance.first5Minutes} />
          </Section>

          {/* After 30 Minutes */}
          <Section icon={Clock} title={t(lang, "after30Minutes")}>
            <BulletList items={guidance.after30Minutes} />
          </Section>

          {/* Do's */}
          <Section icon={CheckCircle2} title={t(lang, "dos")} iconColor="text-success">
            <BulletList items={guidance.dos} type="do" />
          </Section>

          {/* Don'ts */}
          <Section icon={XCircle} title={t(lang, "donts")} iconColor="text-emergency">
            <BulletList items={guidance.donts} type="dont" />
          </Section>

          {/* Prevention Tips */}
          <Section icon={ShieldCheck} title={t(lang, "preventionTips")} iconColor="text-accent">
            <BulletList items={guidance.preventionTips} />
          </Section>

          {/* When to See a Doctor */}
          <Section icon={Stethoscope} title={t(lang, "whenToSeeDoctor")} iconColor="text-primary">
            <BulletList items={guidance.whenToSeeDoctor} />
          </Section>

          {/* Estimated Recovery */}
          {severity === "mild" && (
            <Card className="border-success/30 bg-success/5">
              <CardContent className="flex items-center gap-3 p-4">
                <Clock className="h-5 w-5 text-success shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">{t(lang, "estimatedRecovery")}</p>
                  <p className="text-sm font-medium text-foreground">{guidance.estimatedRecovery}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Nearby Hospitals */}
          {hospitals.length > 0 && (
            <Section icon={Building2} title={t(lang, "nearbyHospitals")}>
              <div className="space-y-2">
                {hospitals.slice(0, 3).map((h, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg bg-secondary p-2.5">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground truncate">{h.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{h.address}</p>
                    </div>
                    <a href={`tel:${h.phone}`} className="ml-2 shrink-0">
                      <Phone className="h-4 w-4 text-primary" />
                    </a>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pb-8">
            <Button onClick={onRestart} variant="outline" className="flex-1 gap-2 border-border text-foreground">
              <RotateCcw className="h-4 w-4" />
              {lang === "en" ? "New Assessment" : "नया मूल्यांकन"}
            </Button>
            <Button onClick={onBack} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
              <Heart className="h-4 w-4" />
              {lang === "en" ? "Go Home" : "होम जाएं"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
