"use client"

import type { Language } from "@/lib/translations"
import { t } from "@/lib/translations"
import type { AppPage } from "@/components/first-aid-app"
import { getCurrentUser, getProfile } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Heart,
  User,
  BookOpen,
  Building2,
  LogOut,
  Stethoscope,
  ArrowRight,
} from "lucide-react"

interface HomePageProps {
  lang: Language
  onNavigate: (page: AppPage) => void
  onLogout: () => void
  isEmergency: boolean
}

export function HomePage({ lang, onNavigate, onLogout, isEmergency }: HomePageProps) {
  const user = getCurrentUser()
  const profile = getProfile()
  const displayName = profile?.name || user || (lang === "en" ? "User" : "उपयोगकर्ता")

  const actions = [
    {
      key: "startFirstAid",
      icon: Stethoscope,
      page: "injury" as AppPage,
      className: "bg-primary text-primary-foreground",
      iconClassName: "text-primary-foreground",
    },
    {
      key: "profile",
      icon: User,
      page: "profile" as AppPage,
      className: "bg-card text-card-foreground border border-border",
      iconClassName: "text-primary",
    },
    {
      key: "firstAidTips",
      icon: BookOpen,
      page: "tips" as AppPage,
      className: "bg-card text-card-foreground border border-border",
      iconClassName: "text-accent",
    },
    {
      key: "nearbyHospitals",
      icon: Building2,
      page: "hospitals" as AppPage,
      className: "bg-card text-card-foreground border border-border",
      iconClassName: "text-primary",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <div className="bg-primary px-4 pb-8 pt-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-foreground/20">
              <Heart className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold text-primary-foreground">{t(lang, "appName")}</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onLogout}
            className="gap-1.5 text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="text-xs">{t(lang, "logout")}</span>
          </Button>
        </div>

        <div className="space-y-1">
          <p className="text-sm text-primary-foreground/70">{t(lang, "welcome")},</p>
          <h1 className="text-2xl font-bold text-primary-foreground">{displayName}</h1>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 -mt-4">
        <div className="space-y-3">
          {actions.map(({ key, icon: Icon, page, className, iconClassName }) => (
            <Card
              key={key}
              className={`cursor-pointer transition-all hover:scale-[1.01] active:scale-[0.99] ${className}`}
              onClick={() => onNavigate(page)}
            >
              <CardContent className="flex items-center gap-4 p-4">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                  key === "startFirstAid" ? "bg-primary-foreground/20" : "bg-secondary"
                }`}>
                  <Icon className={`h-6 w-6 ${iconClassName}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold">{t(lang, key)}</p>
                  {key === "startFirstAid" && (
                    <p className="text-xs opacity-80 mt-0.5">
                      {lang === "en" ? "Get step-by-step first aid guidance" : "चरण-दर-चरण प्राथमिक चिकित्सा मार्गदर्शन प्राप्त करें"}
                    </p>
                  )}
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 opacity-50" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Emergency Numbers */}
        <div className="mt-6 rounded-xl bg-emergency/10 border border-emergency/20 p-4">
          <h3 className="text-sm font-semibold text-emergency mb-2">
            {lang === "en" ? "Emergency Numbers" : "आपातकालीन नंबर"}
          </h3>
          <div className="flex gap-3">
            <a
              href="tel:108"
              className="flex-1 rounded-lg bg-emergency/10 px-3 py-2 text-center text-sm font-bold text-emergency"
            >
              108
              <span className="block text-xs font-normal opacity-80">
                {lang === "en" ? "Ambulance" : "एम्बुलेंस"}
              </span>
            </a>
            <a
              href="tel:112"
              className="flex-1 rounded-lg bg-emergency/10 px-3 py-2 text-center text-sm font-bold text-emergency"
            >
              112
              <span className="block text-xs font-normal opacity-80">
                {lang === "en" ? "Emergency" : "आपातकाल"}
              </span>
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-6 mb-8 text-center text-xs text-muted-foreground px-4 text-balance">
          {t(lang, "disclaimer")}
        </p>
      </div>
    </div>
  )
}
