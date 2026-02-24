"use client"

import { useState, useEffect } from "react"
import type { Language } from "@/lib/translations"
import { t } from "@/lib/translations"
import type { UserProfile, AgeGroup } from "@/lib/first-aid-data"
import { getProfile, saveProfile } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { PageHeader } from "@/components/ui-parts/page-header"
import { Check } from "lucide-react"

interface ProfilePageProps {
  lang: Language
  onBack: () => void
}

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]
const conditionKeys = ["diabetes", "asthma", "highBP", "heartDisease", "epilepsy", "none"] as const

export function ProfilePage({ lang, onBack }: ProfilePageProps) {
  const [saved, setSaved] = useState(false)
  const [profile, setProfile] = useState<UserProfile>({
    name: "",
    age: 0,
    ageGroup: "adult",
    bloodGroup: "",
    allergies: "",
    conditions: [],
    emergencyContact: "",
  })

  useEffect(() => {
    const stored = getProfile()
    if (stored) setProfile(stored)
  }, [])

  const getAgeGroup = (age: number): AgeGroup => {
    if (age < 13) return "child"
    if (age >= 60) return "elderly"
    return "adult"
  }

  const handleAgeChange = (val: string) => {
    const age = parseInt(val) || 0
    setProfile((p) => ({ ...p, age, ageGroup: getAgeGroup(age) }))
  }

  const toggleCondition = (condition: string) => {
    setProfile((p) => {
      if (condition === "none") return { ...p, conditions: ["none"] }
      const filtered = p.conditions.filter((c) => c !== "none")
      if (filtered.includes(condition)) {
        return { ...p, conditions: filtered.filter((c) => c !== condition) }
      }
      return { ...p, conditions: [...filtered, condition] }
    })
  }

  const handleSave = () => {
    saveProfile(profile)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PageHeader title={t(lang, "profile")} onBack={onBack} />

      <div className="flex-1 overflow-auto px-4 py-4">
        <div className="space-y-4 max-w-md mx-auto">
          {/* Name */}
          <div className="space-y-1.5">
            <Label className="text-foreground">{t(lang, "name")}</Label>
            <Input
              placeholder={t(lang, "enterName")}
              value={profile.name}
              onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
            />
          </div>

          {/* Age */}
          <div className="flex gap-3">
            <div className="flex-1 space-y-1.5">
              <Label className="text-foreground">{t(lang, "age")}</Label>
              <Input
                type="number"
                placeholder={t(lang, "enterAge")}
                value={profile.age || ""}
                onChange={(e) => handleAgeChange(e.target.value)}
              />
            </div>
            <div className="flex-1 space-y-1.5">
              <Label className="text-foreground">{t(lang, "ageGroup")}</Label>
              <div className="flex h-9 items-center rounded-md border border-border bg-secondary px-3 text-sm text-foreground">
                {t(lang, profile.ageGroup)}
              </div>
            </div>
          </div>

          {/* Blood Group */}
          <div className="space-y-1.5">
            <Label className="text-foreground">{t(lang, "bloodGroup")}</Label>
            <Select
              value={profile.bloodGroup}
              onValueChange={(val) => setProfile((p) => ({ ...p, bloodGroup: val }))}
            >
              <SelectTrigger>
                <SelectValue placeholder={t(lang, "selectBloodGroup")} />
              </SelectTrigger>
              <SelectContent>
                {bloodGroups.map((bg) => (
                  <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Allergies */}
          <div className="space-y-1.5">
            <Label className="text-foreground">{t(lang, "knownAllergies")}</Label>
            <Input
              placeholder={t(lang, "enterAllergies")}
              value={profile.allergies}
              onChange={(e) => setProfile((p) => ({ ...p, allergies: e.target.value }))}
            />
          </div>

          {/* Medical Conditions */}
          <div className="space-y-2">
            <Label className="text-foreground">{t(lang, "existingConditions")}</Label>
            <div className="grid grid-cols-2 gap-2">
              {conditionKeys.map((key) => (
                <label
                  key={key}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm cursor-pointer transition-colors ${
                    profile.conditions.includes(key)
                      ? "border-primary bg-primary/5 text-foreground"
                      : "border-border bg-card text-foreground hover:bg-secondary"
                  }`}
                >
                  <Checkbox
                    checked={profile.conditions.includes(key)}
                    onCheckedChange={() => toggleCondition(key)}
                  />
                  {t(lang, key)}
                </label>
              ))}
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="space-y-1.5">
            <Label className="text-foreground">{t(lang, "emergencyContact")}</Label>
            <Input
              type="tel"
              maxLength={10}
              placeholder={t(lang, "enterEmergencyContact")}
              value={profile.emergencyContact}
              onChange={(e) => setProfile((p) => ({ ...p, emergencyContact: e.target.value }))}
            />
          </div>

          {/* Save Button */}
          <Button
            onClick={handleSave}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            size="lg"
          >
            {saved ? (
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4" />
                {t(lang, "profileSaved")}
              </span>
            ) : (
              t(lang, "saveProfile")
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
