import React from "react";

export default function Logo({ size = 48, showText = false }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <img
        src="/logo.png"
        alt="PearlThoughts"
        style={{
          height: size,
          width: "auto",
          objectFit: "contain",
          display: "block",
        }}
      />
      {showText && (
        <span
          style={{
            fontFamily: "'Cinzel', serif",
            fontWeight: 700,
            fontSize: size * 0.42,
            background: "linear-gradient(90deg, #f0d080, #c9a84c)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "0.04em",
            lineHeight: 1,
          }}
        >
          PearlThoughts
        </span>
      )}
    </div>
  );
}
