import React from "react";
import { useAuth } from "./AuthContext";


function StatCard({ number, label }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.025)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 12, padding: "18px 14px",
      textAlign: "center",
    }}>
      <div style={{ fontFamily: "'Cinzel', serif", fontSize: "1.7rem", color: "#f0d080", lineHeight: 1 }}>
        {number}
      </div>
      <div style={{ fontSize: "0.68rem", color: "#6a6a80", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 6 }}>
        {label}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user, logout } = useAuth();

  const initials = user?.name
    ? user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    : "U";

  const loginTime = new Date().toLocaleString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });

  return (
    <div style={{
      width: "100%", maxWidth: 480,
      background: "rgba(19,19,28,0.95)",
      border: "1px solid rgba(201,168,76,0.25)",
      borderRadius: 20, padding: "44px 40px",
      position: "relative",
      backdropFilter: "blur(24px)",
      boxShadow: "0 0 0 1px rgba(201,168,76,0.06), 0 32px 80px rgba(0,0,0,0.85), inset 0 1px 0 rgba(201,168,76,0.1)",
      animation: "fadeUp 0.6s ease both",
    }}>
      {/* Top accent line */}
      <div style={{
        position: "absolute", top: 0, left: 40, right: 40, height: 2,
        background: "linear-gradient(90deg, transparent, #c9a84c, transparent)",
        borderRadius: "100%",
      }} />

      {/* Header */}
      <div style={{
        fontFamily: "'Cinzel', serif",
        fontSize: "0.75rem",
        color: "#6a6a80",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        marginBottom: 20,
        paddingBottom: 16,
        borderBottom: "1px solid rgba(201,168,76,0.12)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <span style={{ color: "#f0d080" }}>Dashboard</span>
        <img src="/logo.png" alt="PearlThoughts" style={{ height: 28, width: "auto", objectFit: "contain" }} />
      </div>

      {/* User pill */}
      <div style={{
        display: "flex", alignItems: "center", gap: 14,
        background: "rgba(201,168,76,0.06)",
        border: "1px solid rgba(201,168,76,0.18)",
        borderRadius: 50, padding: "10px 20px 10px 10px",
        marginBottom: 28,
      }}>
        <div style={{
          width: 42, height: 42, borderRadius: "50%",
          background: "linear-gradient(135deg, #7a5e1a, #c9a84c, #f0d080)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "'Cinzel', serif", fontWeight: 700,
          color: "#1a1000", fontSize: "0.9rem", flexShrink: 0,
        }}>
          {initials}
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#e8e0d0" }}>
            {user?.name || "User"}
          </div>
          <div style={{ fontSize: "0.75rem", color: "#6a6a80" }}>
            {user?.email}
          </div>
        </div>
        <div style={{
          marginLeft: "auto",
          fontSize: "0.65rem",
          color: "#40c080",
          background: "rgba(60,200,120,0.1)",
          border: "1px solid rgba(60,200,120,0.25)",
          borderRadius: 20, padding: "3px 10px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          fontWeight: 700,
        }}>
          Active
        </div>
      </div>

      {/* Welcome message */}
      <div style={{
        background: "linear-gradient(135deg, rgba(201,168,76,0.07), rgba(201,168,76,0.03))",
        border: "1px solid rgba(201,168,76,0.15)",
        borderRadius: 12, padding: "18px 20px",
        marginBottom: 24,
      }}>
        <div style={{ fontFamily: "'Cinzel', serif", fontSize: "1rem", color: "#f0d080", marginBottom: 6 }}>
          Welcome back! 🌟
        </div>
        <div style={{ fontSize: "0.85rem", color: "#a0a0b8", lineHeight: 1.6 }}>
          You are successfully authenticated with PearlThoughts. Your session is secured and active.
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 28 }}>
        <StatCard number="1" label="Sessions Today" />
        <StatCard number="∞" label="Access Level" />
        <StatCard number="7d" label="Session Duration" />
        <StatCard number="✓" label="Verified" />
      </div>

      {/* Login time */}
      <div style={{
        fontSize: "0.75rem", color: "#6a6a80",
        textAlign: "center", marginBottom: 24,
        letterSpacing: "0.05em",
      }}>
        Session started: {loginTime}
      </div>

      {/* Logout */}
      <button
        onClick={logout}
        style={{
          width: "100%", padding: "13px",
          border: "1px solid rgba(201,168,76,0.25)",
          borderRadius: 10,
          background: "transparent",
          color: "#c9a84c",
          fontFamily: "'Lato', sans-serif",
          fontSize: "0.85rem", fontWeight: 700,
          letterSpacing: "0.1em", textTransform: "uppercase",
          cursor: "pointer", transition: "background 0.2s, color 0.2s",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(201,168,76,0.09)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
      >
        Sign Out
      </button>
    </div>
  );
}
