import React from "react";
import { AuthProvider, useAuth } from "./AuthContext";
import Background from "./Background";
import AuthPage from "./AuthPage";
import Dashboard from "./Dashboard";

const globalStyles = `
  @keyframes fadeDown {
    from { opacity: 0; transform: translateY(-20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes shimmer {
    0%, 100% { background-position: 0% 50%; }
    50%       { background-position: 100% 50%; }
  }
`;

function Inner() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        minHeight: "100dvh", display: "flex",
        alignItems: "center", justifyContent: "center",
        fontFamily: "'Cinzel', serif", color: "#c9a84c",
        letterSpacing: "0.2em", fontSize: "0.85rem",
      }}>
        LOADING…
      </div>
    );
  }

  return (
    <>
      <style>{globalStyles}</style>
      <Background />

      <div style={{
        position: "relative", zIndex: 1,
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 20px",
      }}>

        {/* ── Header ─────────────────────────── */}
        <div style={{
          textAlign: "center",
          marginBottom: 36,
          animation: "fadeDown 0.7s ease both",
        }}>

          {/* Real PearlThoughts Logo on white pill */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 22 }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(255,255,255,0.96)",
              border: "2px solid rgba(201,168,76,0.4)",
              borderRadius: 18,
              padding: "14px 32px",
              boxShadow: "0 6px 32px rgba(201,168,76,0.2), 0 2px 10px rgba(0,0,0,0.5)",
            }}>
              <img
                src="/logo.png"
                alt="PearlThoughts"
                style={{ height: 60, width: "auto", objectFit: "contain", display: "block" }}
              />
            </div>
          </div>

          {/* Welcome text */}
          <h1 style={{
            fontFamily: "'Cinzel', serif",
            fontWeight: 400,
            fontSize: "clamp(1.7rem, 5vw, 2.8rem)",
            letterSpacing: "0.1em",
            background: "linear-gradient(90deg, #c9a84c, #f0d080, #ffe48a, #f0d080, #c9a84c)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "shimmer 4s ease infinite",
            marginBottom: 10,
          }}>
            Welcome to PearlThoughts
          </h1>

          <p style={{
            fontSize: "0.8rem",
            color: "#6a6a80",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}>
            {user ? `Hello, ${user.name?.split(" ")[0]}` : "Your gateway to excellence"}
          </p>

          {/* Gold divider */}
          <div style={{
            display: "flex", alignItems: "center",
            justifyContent: "center", gap: 12,
            marginTop: 18,
          }}>
            <div style={{ width: 40, height: 1, background: "linear-gradient(90deg, transparent, #c9a84c)" }} />
            <div style={{
              width: 6, height: 6,
              background: "#c9a84c",
              clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
            }} />
            <div style={{ width: 40, height: 1, background: "linear-gradient(90deg, #c9a84c, transparent)" }} />
          </div>
        </div>

        {/* ── Auth Card / Dashboard ───────────── */}
        {user ? <Dashboard /> : <AuthPage />}

        {/* ── Footer ─────────────────────────── */}
        <p style={{
          marginTop: 32,
          fontSize: "0.7rem",
          color: "rgba(106,106,128,0.4)",
          letterSpacing: "0.1em",
          textAlign: "center",
          animation: "fadeDown 0.8s 0.4s ease both",
          opacity: 0,
          animationFillMode: "forwards",
        }}>
          © {new Date().getFullYear()} PEARLTHOUGHTS · ALL RIGHTS RESERVED
        </p>
      </div>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Inner />
    </AuthProvider>
  );
}
