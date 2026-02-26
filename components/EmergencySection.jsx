"use client"

export default function EmergencySection() {

  const callNumber = (number) => {
    window.location.href = `tel:${number}`
  }

  return (
    <div style={{
      border: "2px solid red",
      padding: "20px",
      borderRadius: "10px",
      background: "#ffe6e6"
    }}>
      <h2 style={{ color: "red" }}>🚨 Emergency Mode</h2>

      <button onClick={() => callNumber("108")}>
        Call 108 - Ambulance
      </button>

      <br /><br />

      <button onClick={() => callNumber("112")}>
        Call 112 - National Emergency
      </button>
    </div>
  )
}