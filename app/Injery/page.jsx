"use client"

import { useState } from "react"
import EmergencySection from "@/components/EmergencySection"

export default function InjuryPage() {

  const [pain, setPain] = useState("low")
  const [bleeding, setBleeding] = useState(false)
  const [swelling, setSwelling] = useState(false)
  const [unconscious, setUnconscious] = useState(false)

  const calculateRisk = () => {
    let score = 0

    if (pain === "high") score += 3
    if (bleeding) score += 3
    if (swelling) score += 2
    if (unconscious) score += 5

    return score
  }

  const score = calculateRisk()

  const getSeverity = () => {
    if (score <= 3) return "🟢 Mild"
    if (score <= 6) return "🟡 Serious"
    return "🔴 Emergency"
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Injury Symptoms</h2>

      <br />

      <label>Pain Level: </label>
      <select onChange={(e) => setPain(e.target.value)}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <br /><br />

      <label>
        <input type="checkbox" onChange={() => setBleeding(!bleeding)} />
        Bleeding
      </label>

      <br />

      <label>
        <input type="checkbox" onChange={() => setSwelling(!swelling)} />
        Swelling
      </label>

      <br />

      <label>
        <input type="checkbox" onChange={() => setUnconscious(!unconscious)} />
        Unconscious
      </label>

      <br /><br />

      <h3>Risk Score: {score} / 10</h3>
      <h3>Severity: {getSeverity()}</h3>

      {score >= 7 && <EmergencySection />}
    </div>
  )
}