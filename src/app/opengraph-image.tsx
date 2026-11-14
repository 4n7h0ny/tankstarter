import { ImageResponse } from "next/og";

export const alt = "TankStarter: plan your tank and get the exact shopping list";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Rendered on request at the edge (build-time rendering fails on Windows paths with spaces)
export const runtime = "edge";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(160deg, #e3f5f1 0%, #bfe6df 100%)",
          color: "#0e2a33",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: "40px", fontWeight: 700 }}>
          Tank<span style={{ color: "#0f766e" }}>Starter</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "76px", fontWeight: 700, lineHeight: 1.08 }}>Plan your tank.</div>
          <div style={{ fontSize: "76px", fontWeight: 700, lineHeight: 1.08, color: "#0f766e" }}>
            Get the exact shopping list.
          </div>
          <div style={{ fontSize: "30px", marginTop: "24px", color: "#35525b" }}>
            Check your fish fit, then size the heater, filter and supplies.
          </div>
        </div>
        <div style={{ fontSize: "24px", color: "#4a6670" }}>Free freshwater aquarium planner</div>
      </div>
    ),
    size
  );
}
