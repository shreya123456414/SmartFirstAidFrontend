import type { Language } from "./translations"
import type { UserProfile, InjuryType, SymptomData } from "./first-aid-data"

const STORAGE_PREFIX = "firstaid_"

function safeGet<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback
  try {
    const item = localStorage.getItem(STORAGE_PREFIX + key)
    return item ? JSON.parse(item) : fallback
  } catch {
    return fallback
  }
}

function safeSet(key: string, value: unknown): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value))
  } catch {
    // Storage full or unavailable
  }
}

// Auth
export function getUsers(): Array<{ username: string; pin: string; mobile: string }> {
  return safeGet("users", [])
}

export function registerUser(username: string, pin: string, mobile: string): boolean {
  const users = getUsers()
  if (users.find((u) => u.username === username)) return false
  users.push({ username, pin, mobile })
  safeSet("users", users)
  return true
}

export function loginUser(username: string, pin: string): boolean {
  const users = getUsers()
  return users.some((u) => u.username === username && u.pin === pin)
}

export function loginByMobile(mobile: string): boolean {
  const users = getUsers()
  return users.some((u) => u.mobile === mobile)
}

export function getCurrentUser(): string | null {
  return safeGet("currentUser", null)
}

export function setCurrentUser(username: string | null): void {
  safeSet("currentUser", username)
}

// Profile
export function getProfile(): UserProfile | null {
  return safeGet("profile", null)
}

export function saveProfile(profile: UserProfile): void {
  safeSet("profile", profile)
}

// Language
export function getLanguage(): Language {
  return safeGet("language", "en") as Language
}

export function setLanguage(lang: Language): void {
  safeSet("language", lang)
}

// Assessment state
export function getSelectedInjury(): InjuryType | null {
  return safeGet("selectedInjury", null)
}

export function setSelectedInjury(injury: InjuryType | null): void {
  safeSet("selectedInjury", injury)
}

export function getSymptoms(): SymptomData | null {
  return safeGet("symptoms", null)
}

export function setSymptoms(symptoms: SymptomData | null): void {
  safeSet("symptoms", symptoms)
}

export function getSelectedCity(): string | null {
  return safeGet("selectedCity", null)
}

export function setSelectedCity(city: string | null): void {
  safeSet("selectedCity", city)
}
