"use client"

import { useState, useEffect, useCallback } from "react"
import type { Language } from "@/lib/translations"
import { t } from "@/lib/translations"
import {
  getLanguage,
  setLanguage as storeSetLanguage,
  getCurrentUser,
  setCurrentUser,
} from "@/lib/store"
import { AuthPage } from "./pages/auth-page"
import { HomePage } from "./pages/home-page"
import { ProfilePage } from "./pages/profile-page"
import { InjurySelectionPage } from "./pages/injury-selection-page"
import { SymptomsPage } from "./pages/symptoms-page"
import { LocationPage } from "./pages/location-page"
import { GuidancePage } from "./pages/guidance-page"
import { FirstAidTipsPage } from "./pages/first-aid-tips-page"
import { HospitalsPage } from "./pages/hospitals-page"
import { LanguageToggle } from "./ui-parts/language-toggle"
import { SearchResultsPage } from "@/components/pages/search-results-page"

export type AppPage =
  | "auth"
  | "home"
  | "profile"
  | "injury"
  | "symptoms"
  | "location"
  | "guidance"
  | "tips"
  | "hospitals"
  | "searchResults"

export function FirstAidApp() {
  const [lang, setLang] = useState<Language>("en")
  const [page, setPage] = useState<AppPage>("auth")
  const [isEmergency, setIsEmergency] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchResult] = useState<any>(null)

  useEffect(() => {
    setMounted(true)
    const storedLang = getLanguage()
    setLang(storedLang)
    const user = getCurrentUser()
    if (user) setPage("home")
  }, [])

  const handleLanguageChange = useCallback((newLang: Language) => {
    setLang(newLang)
    storeSetLanguage(newLang)
  }, [])

  const handleLogin = useCallback((username: string) => {
    setCurrentUser(username)
    setPage("home")
  }, [])

  const handleEmergencyAccess = useCallback(() => {
    setIsEmergency(true)
    setCurrentUser("emergency_user")
    setPage("injury")
  }, [])

  const handleLogout = useCallback(() => {
    setCurrentUser(null)
    setIsEmergency(false)
    setPage("auth")
  }, [])

  const navigate = useCallback((p: AppPage) => {
    setPage(p)
  }, [])

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-muted-foreground">{t(lang, "loading")}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen bg-background">
      {page !== "auth" && (
        <div className="fixed right-3 top-3 z-50">
          <LanguageToggle lang={lang} onChange={handleLanguageChange} />
        </div>
      )}

      {page === "auth" && (
        <AuthPage
          lang={lang}
          onLogin={handleLogin}
          onEmergency={handleEmergencyAccess}
          onLanguageChange={handleLanguageChange}
        />
      )}
      {page === "home" && (
        <HomePage lang={lang} onNavigate={navigate} onLogout={handleLogout} isEmergency={isEmergency} />
      )}
      {page === "profile" && (
        <ProfilePage lang={lang} onBack={() => navigate("home")} />
      )}
      {page === "injury" && (
        <InjurySelectionPage 
          lang={lang} 
          onBack={() => navigate("home")} 
          onNext={() => navigate("symptoms")}
        />
      )}
      {page === "symptoms" && (
        <SymptomsPage lang={lang} onNext={() => navigate("location")} onBack={() => navigate("injury")} />
      )}
      {page === "location" && (
        <LocationPage lang={lang} onNext={() => navigate("guidance")} onBack={() => navigate("symptoms")} />
      )}
      {page === "guidance" && (
        <GuidancePage lang={lang} onBack={() => navigate("home")} onRestart={() => navigate("injury")} />
      )}
      {page === "tips" && (
        <FirstAidTipsPage lang={lang} onBack={() => navigate("home")} />
      )}
      {page === "hospitals" && (
        <HospitalsPage lang={lang} onBack={() => navigate("home")} />
      )}
      {page === "searchResults" && (
        <SearchResultsPage
          results={searchResult}
          onBack={() => navigate("injury")}
          lang={lang}
        />
      )}
    </div>
  )
}

