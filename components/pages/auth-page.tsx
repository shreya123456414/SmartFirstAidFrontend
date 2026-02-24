"use client"

import { useState } from "react"
import type { Language } from "@/lib/translations"
import { t } from "@/lib/translations"
import { loginUser, loginByMobile, registerUser } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { LanguageToggle } from "@/components/ui-parts/language-toggle"
import { Heart, AlertTriangle, User, Phone } from "lucide-react"

interface AuthPageProps {
  lang: Language
  onLogin: (username: string) => void
  onEmergency: () => void
  onLanguageChange: (lang: Language) => void
}

export function AuthPage({ lang, onLogin, onEmergency, onLanguageChange }: AuthPageProps) {
  const [isRegister, setIsRegister] = useState(false)
  const [username, setUsername] = useState("")
  const [pin, setPin] = useState("")
  const [mobile, setMobile] = useState("")
  const [error, setError] = useState("")

  const handleUsernameLogin = () => {
    setError("")
    if (!username || !pin) {
      setError(lang === "en" ? "Please fill all fields" : "कृपया सभी फ़ील्ड भरें")
      return
    }
    if (loginUser(username, pin)) {
      onLogin(username)
    } else {
      setError(lang === "en" ? "Invalid username or PIN" : "अमान्य उपयोगकर्ता नाम या पिन")
    }
  }

  const handleMobileLogin = () => {
    setError("")
    if (!mobile || mobile.length < 10) {
      setError(lang === "en" ? "Enter a valid mobile number" : "एक वैध मोबाइल नंबर दर्ज करें")
      return
    }
    if (loginByMobile(mobile)) {
      onLogin(mobile)
    } else {
      setError(lang === "en" ? "Mobile number not found" : "मोबाइल नंबर नहीं मिला")
    }
  }

  const handleRegister = () => {
    setError("")
    if (!username || !pin) {
      setError(lang === "en" ? "Please fill all fields" : "कृपया सभी फ़ील्ड भरें")
      return
    }
    if (pin.length !== 4 || !/^\d+$/.test(pin)) {
      setError(lang === "en" ? "PIN must be 4 digits" : "पिन 4 अंकों का होना चाहिए")
      return
    }
    if (registerUser(username, pin, mobile)) {
      onLogin(username)
    } else {
      setError(lang === "en" ? "Username already exists" : "उपयोगकर्ता नाम पहले से मौजूद है")
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Heart className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold text-foreground">{t(lang, "appName")}</span>
        </div>
        <LanguageToggle lang={lang} onChange={onLanguageChange} />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-4 pb-8">
        {/* Hero */}
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
            <Heart className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground text-balance">{t(lang, "appName")}</h1>
          <p className="mt-1 text-sm text-muted-foreground max-w-xs text-balance">{t(lang, "appTagline")}</p>
        </div>

        {/* Emergency Button */}
        <Button
          onClick={onEmergency}
          className="mb-6 w-full max-w-sm bg-emergency text-emergency-foreground hover:bg-emergency/90 gap-2"
          size="lg"
        >
          <AlertTriangle className="h-5 w-5" />
          {t(lang, "emergencyAccess")}
        </Button>
        <p className="mb-6 -mt-4 text-xs text-muted-foreground text-center max-w-xs">{t(lang, "emergencyAccessDesc")}</p>

        {/* Auth Card */}
        <Card className="w-full max-w-sm border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-card-foreground">{isRegister ? t(lang, "createAccount") : t(lang, "login")}</CardTitle>
            <CardDescription>{t(lang, "disclaimer")}</CardDescription>
          </CardHeader>
          <CardContent>
            {!isRegister ? (
              <Tabs defaultValue="username" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-4">
                  <TabsTrigger value="username" className="gap-1.5 text-xs">
                    <User className="h-3 w-3" />
                    {t(lang, "loginWithUsername")}
                  </TabsTrigger>
                  <TabsTrigger value="mobile" className="gap-1.5 text-xs">
                    <Phone className="h-3 w-3" />
                    {t(lang, "loginWithMobile")}
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="username" className="space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="username" className="text-foreground">{t(lang, "username")}</Label>
                    <Input
                      id="username"
                      placeholder={t(lang, "enterUsername")}
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="pin" className="text-foreground">{t(lang, "pin")}</Label>
                    <Input
                      id="pin"
                      type="password"
                      maxLength={4}
                      placeholder={t(lang, "enterPin")}
                      value={pin}
                      onChange={(e) => setPin(e.target.value)}
                    />
                  </div>
                  {error && <p className="text-sm text-destructive">{error}</p>}
                  <Button onClick={handleUsernameLogin} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    {t(lang, "login")}
                  </Button>
                </TabsContent>

                <TabsContent value="mobile" className="space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="mobile" className="text-foreground">{t(lang, "mobileNumber")}</Label>
                    <Input
                      id="mobile"
                      type="tel"
                      maxLength={10}
                      placeholder={t(lang, "enterMobile")}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                    />
                  </div>
                  {error && <p className="text-sm text-destructive">{error}</p>}
                  <Button onClick={handleMobileLogin} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    {t(lang, "login")}
                  </Button>
                </TabsContent>
              </Tabs>
            ) : (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="reg-username" className="text-foreground">{t(lang, "username")}</Label>
                  <Input
                    id="reg-username"
                    placeholder={t(lang, "enterUsername")}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="reg-pin" className="text-foreground">{t(lang, "pin")}</Label>
                  <Input
                    id="reg-pin"
                    type="password"
                    maxLength={4}
                    placeholder={t(lang, "enterPin")}
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="reg-mobile" className="text-foreground">{t(lang, "mobileNumber")}</Label>
                  <Input
                    id="reg-mobile"
                    type="tel"
                    maxLength={10}
                    placeholder={t(lang, "enterMobile")}
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                  />
                </div>
                {error && <p className="text-sm text-destructive">{error}</p>}
                <Button onClick={handleRegister} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  {t(lang, "createAccount")}
                </Button>
              </div>
            )}

            <div className="mt-4 text-center">
              <button
                onClick={() => { setIsRegister(!isRegister); setError("") }}
                className="text-sm text-primary hover:underline"
              >
                {isRegister ? t(lang, "hasAccount") : t(lang, "noAccount")}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
