import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { injuryType, symptoms, profile, language, riskScore, severity } = body

    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: "API key not configured" }, { status: 500 })
    }

    const langText = language === "hi" ? "Hindi" : "English"
    const prompt = `You are a first aid guidance assistant. Provide personalized first aid advice based on the following information. Respond ONLY in ${langText}.

Injury Type: ${injuryType}
Pain Level: ${symptoms.painLevel}
Bleeding: ${symptoms.bleeding ? "Yes" : "No"}
Swelling: ${symptoms.swelling ? "Yes" : "No"}
Conscious: ${symptoms.conscious ? "Yes" : "No"}
Risk Score: ${riskScore}/10
Severity: ${severity}
${profile ? `Patient Age: ${profile.age}, Age Group: ${profile.ageGroup}, Blood Group: ${profile.bloodGroup}, Allergies: ${profile.allergies || "None"}, Conditions: ${profile.conditions?.join(", ") || "None"}` : "No patient profile available"}

Provide a brief, practical, additional personalized guidance (3-5 sentences) considering the patient's specific profile and conditions. Focus on:
1. Any special precautions based on their age, allergies, or medical conditions
2. One specific tip they might not know
3. Words of encouragement to stay calm

IMPORTANT: Do NOT diagnose diseases. Do NOT prescribe specific medicines. Keep language simple and calm. This is first aid guidance only.`

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 500,
          },
        }),
      }
    )

    if (!response.ok) {
      const errorData = await response.text()
      console.error("Gemini API error:", errorData)
      return NextResponse.json({ error: "AI service unavailable" }, { status: 502 })
    }

    const data = await response.json()
    const aiText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || ""

    return NextResponse.json({ guidance: aiText })
  } catch (error) {
    console.error("Guidance API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
