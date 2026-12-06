import { ImageResponse } from "next/og";

export const alt = "Stefanie Agahari, iOS Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#02040A",
          color: "#F8FAFC",
          padding: "64px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(ellipse 65% 45% at 82% 14%, rgba(0, 56, 255, 0.52), transparent 70%), radial-gradient(ellipse 70% 50% at 24% 78%, rgba(0, 51, 204, 0.42), transparent 72%)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            fontSize: 24,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#93C5FD",
          }}
        >
          iOS Developer · On-Device AI
        </div>
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              background: "#F8FAFC",
              color: "#020617",
              border: "3px solid #020617",
              padding: "28px 36px",
              boxShadow: "10px 10px 0 rgba(37,99,235,0.55)",
              maxWidth: 820,
            }}
          >
            <div
              style={{
                fontSize: 72,
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: -1,
                textTransform: "uppercase",
              }}
            >
              Stefanie Agahari
            </div>
            <div
              style={{
                marginTop: 16,
                fontSize: 20,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: "#475569",
              }}
            >
              Aurelia Mercy Agahari
            </div>
          </div>
          <div style={{ fontSize: 26, color: "#CBD5E1", maxWidth: 760 }}>
            Swift, SwiftUI, and on-device computer vision
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
