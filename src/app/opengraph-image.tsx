import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "#070b13",
        color: "#f4f6fb",
        display: "flex",
        fontFamily: "sans-serif",
        height: "100%",
        justifyContent: "center",
        position: "relative",
        width: "100%",
      }}
    >
      <div
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,.35), transparent 68%)",
          height: 700,
          position: "absolute",
          right: -100,
          top: -180,
          width: 700,
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", width: 980 }}>
        <span
          style={{
            color: "#a78bfa",
            fontSize: 24,
            letterSpacing: 5,
            textTransform: "uppercase",
          }}
        >
          {profile.role}
        </span>
        <span
          style={{
            fontSize: 82,
            fontWeight: 600,
            letterSpacing: -4,
            marginTop: 28,
          }}
        >
          I turn data into decisions.
        </span>
        <span style={{ color: "#94a3b8", fontSize: 28, marginTop: 30 }}>
          {profile.name}
        </span>
      </div>
    </div>,
    size,
  );
}
