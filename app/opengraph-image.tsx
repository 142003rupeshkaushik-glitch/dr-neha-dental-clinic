import { ImageResponse } from "next/og";

export const alt = "Dental Clinic by Dr. Neha Deswal — Crafting Confident Smiles";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff", fontFamily: "sans-serif", position: "relative" }}>
        <div style={{ position: "absolute", right: -120, top: -120, width: 620, height: 620, borderRadius: 620, background: "#00AEEF", display: "flex" }} />
        <div style={{ position: "absolute", right: 120, top: 330, width: 36, height: 36, borderRadius: 36, background: "#FFF000", border: "4px solid #000", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 26, letterSpacing: 6, fontWeight: 800 }}>DENTAL CLINIC</div>
            <div style={{ fontSize: 22, color: "rgba(0,0,0,0.6)" }}>By Dr. Neha</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 720 }}>
            <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1, letterSpacing: -3 }}>Crafting Confident Smiles.</div>
            <div style={{ fontSize: 28, marginTop: 24, color: "rgba(0,0,0,0.7)" }}>Dr. Neha Deswal · Dental Surgeon & Aesthetic Consultant</div>
          </div>
          <div style={{ display: "flex", fontSize: 24, gap: 24 }}>
            <div style={{ display: "flex", background: "#000", color: "#fff", padding: "10px 22px", borderRadius: 40 }}>Rated 5.0 on Google · 142 reviews</div>
            <div style={{ display: "flex", padding: "10px 0" }}>Najafgarh, New Delhi</div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
