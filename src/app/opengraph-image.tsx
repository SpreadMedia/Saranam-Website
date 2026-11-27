import { ImageResponse } from "next/og";

export const alt = "SARANAM: Your Devotional Journey, Connected.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default social preview image (WhatsApp, Facebook, X).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(150deg, #2a110d 0%, #4e1212 55%, #7a1f1f 100%)",
          color: "#fbf7ef",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="96" height="96" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="23" fill="#7a1f1f" stroke="#b8862b" strokeWidth="1" />
            <path d="M24 9c4 5 6 8.5 6 12a6 6 0 0 1-12 0c0-3.5 2-7 6-12Z" fill="#ecd8ab" />
            <path d="M24 15c2 2.6 3 4.4 3 6.2a3 3 0 0 1-6 0c0-1.8 1-3.6 3-6.2Z" fill="#c2561a" />
            <path d="M13 37h22M16 33.5h16M19 30h10" stroke="#b8862b" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          <div style={{ fontSize: 56, letterSpacing: 10, color: "#ecd8ab" }}>SARANAM</div>
        </div>
        <div style={{ fontSize: 76, marginTop: 48, lineHeight: 1.1 }}>Your Devotional Journey, Connected.</div>
        <div style={{ fontSize: 30, marginTop: 28, color: "rgba(251,247,239,0.75)" }}>
          Devotees · Guru Swamies · Temples · Devotional Knowledge
        </div>
      </div>
    ),
    size,
  );
}
