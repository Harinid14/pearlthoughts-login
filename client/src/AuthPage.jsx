import React, { useState } from "react";
import { useAuth } from "./AuthContext";

const s = {
  card: {
    width: "100%",
    maxWidth: 440,
    background: "rgba(19,19,28,0.95)",
    border: "1px solid rgba(201,168,76,0.25)",
    borderRadius: 20,
    padding: "44px 40px",
    position: "relative",
    backdropFilter: "blur(24px)",
    boxShadow: "0 0 0 1px rgba(201,168,76,0.06), 0 32px 80px rgba(0,0,0,0.85), inset 0 1px 0 rgba(201,168,76,0.1)",
    animation: "fadeUp 0.7s 0.15s ease both",
  },
  topLine: {
    position: "absolute", top: 0, left: 40, right: 40, height: 2,
    background: "linear-gradient(90deg, transparent, #c9a84c, transparent)",
    borderRadius: "100%",
  },
  tabs: {
    display: "flex", gap: 0,
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: 10, padding: 4,
    marginBottom: 28,
  },
  tabBtn: (active) => ({
    flex: 1,
    background: active ? "linear-gradient(135deg, #1e1a0e, #252010)" : "none",
    border: active ? "1px solid rgba(201,168,76,0.25)" : "1px solid transparent",
    color: active ? "#f0d080" : "#6a6a80",
    fontFamily: "'Lato', sans-serif",
    fontSize: "0.8rem",
    fontWeight: 700,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    padding: "10px 8px",
    borderRadius: 7,
    cursor: "pointer",
    transition: "all 0.22s",
    boxShadow: active ? "0 2px 12px rgba(201,168,76,0.1)" : "none",
  }),
  label: {
    display: "block",
    fontSize: "0.72rem",
    fontWeight: 700,
    letterSpacing: "0.13em",
    textTransform: "uppercase",
    color: "#6a6a80",
    marginBottom: 8,
  },
  inputWrap: { position: "relative", marginBottom: 18 },
  input: {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.09)",
    borderRadius: 10,
    padding: "13px 16px",
    color: "#e8e0d0",
    fontFamily: "'Lato', sans-serif",
    fontSize: "0.95rem",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  },
  msg: (type) => ({
    fontSize: "0.82rem",
    borderRadius: 8,
    padding: "10px 14px",
    marginBottom: 16,
    background: type === "error" ? "rgba(220,60,60,0.1)" : "rgba(60,200,120,0.09)",
    border: `1px solid ${type === "error" ? "rgba(220,60,60,0.3)" : "rgba(60,200,120,0.3)"}`,
    color: type === "error" ? "#f09090" : "#70e0a0",
  }),
  btn: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: 10,
    background: "linear-gradient(135deg, #7a5e1a, #c9a84c, #f0d080)",
    color: "#1a1000",
    fontFamily: "'Cinzel', serif",
    fontSize: "0.95rem",
    fontWeight: 700,
    letterSpacing: "0.08em",
    cursor: "pointer",
    position: "relative",
    overflow: "hidden",
    transition: "transform 0.15s, box-shadow 0.2s",
    boxShadow: "0 4px 24px rgba(201,168,76,0.28)",
    marginTop: 4,
  },
  divider: {
    display: "flex", alignItems: "center", gap: 12,
    margin: "22px 0",
    color: "rgba(106,106,128,0.5)",
    fontSize: "0.72rem",
    letterSpacing: "0.1em",
  },
  eye: {
    position: "absolute", right: 14, top: "50%",
    transform: "translateY(-50%)",
    background: "none", border: "none",
    color: "#6a6a80", cursor: "pointer",
    fontSize: "1rem", padding: 2,
  },
  checkRow: {
    display: "flex", alignItems: "center", gap: 8,
    marginBottom: 20,
  },
};

const API_BASE = import.meta.env.VITE_API_URL || "";

export default function AuthPage() {
  const { login } = useAuth();
  const [tab, setTab] = useState("login");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null); // { type, text }

  // Form state
  const [form, setForm] = useState({ name: "", email: "", password: "", remember: true });

  const set = (k) => (e) => {
    const v = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((p) => ({ ...p, [k]: v }));
    setMsg(null);
  };

  const switchTab = (t) => { setTab(t); setMsg(null); setForm({ name: "", email: "", password: "", remember: true }); };

  const handleSubmit = async () => {
    setLoading(true);
    setMsg(null);
    try {
      const endpoint = tab === "login" ? "/api/login" : "/api/register";
      const payload = tab === "login"
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password };

      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setMsg({ type: "error", text: data.error || "Something went wrong." });
      } else if (tab === "register") {
        setMsg({ type: "success", text: "Account created! Please sign in." });
        setTimeout(() => switchTab("login"), 1500);
      } else {
        login({ ...data, user: data.user });
      }
    } catch {
      setMsg({ type: "error", text: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const focusStyle = (e) => {
    e.target.style.borderColor = "#c9a84c";
    e.target.style.boxShadow = "0 0 0 3px rgba(201,168,76,0.12)";
  };
  const blurStyle = (e) => {
    e.target.style.borderColor = "rgba(255,255,255,0.09)";
    e.target.style.boxShadow = "none";
  };

  return (
    <div style={s.card}>
      <div style={s.topLine} />

      {/* Tabs */}
      <div style={s.tabs}>
        {["login", "register"].map((t) => (
          <button key={t} style={s.tabBtn(tab === t)} onClick={() => switchTab(t)}>
            {t === "login" ? "Sign In" : "Create Account"}
          </button>
        ))}
      </div>

      {/* Message */}
      {msg && <div style={s.msg(msg.type)}>{msg.text}</div>}

      {/* Name (register only) */}
      {tab === "register" && (
        <div style={s.inputWrap}>
          <label style={s.label}>Full Name</label>
          <input
            style={s.input}
            type="text"
            placeholder="Pradeep Kumar Mahto"
            value={form.name}
            onChange={set("name")}
            onFocus={focusStyle}
            onBlur={blurStyle}
          />
        </div>
      )}

      {/* Email */}
      <div style={s.inputWrap}>
        <label style={s.label}>Email Address</label>
        <input
          style={s.input}
          type="email"
          placeholder="you@pearlthoughts.com"
          value={form.email}
          onChange={set("email")}
          onFocus={focusStyle}
          onBlur={blurStyle}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
      </div>

      {/* Password */}
      <div style={{ ...s.inputWrap, marginBottom: tab === "login" ? 4 : 18 }}>
        <label style={s.label}>Password</label>
        <div style={{ position: "relative" }}>
          <input
            style={{ ...s.input, paddingRight: 44 }}
            type={showPw ? "text" : "password"}
            placeholder={tab === "register" ? "Min. 6 characters" : "••••••••"}
            value={form.password}
            onChange={set("password")}
            onFocus={focusStyle}
            onBlur={blurStyle}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
          <button style={s.eye} onClick={() => setShowPw((p) => !p)} type="button" tabIndex={-1}>
            {showPw ? "🙈" : "👁️"}
          </button>
        </div>
      </div>

      {/* Remember me (login only) */}
      {tab === "login" && (
        <div style={s.checkRow}>
          <input
            type="checkbox"
            id="remember"
            checked={form.remember}
            onChange={set("remember")}
            style={{ accentColor: "#c9a84c", width: 16, height: 16, cursor: "pointer" }}
          />
          <label htmlFor="remember" style={{ ...s.label, marginBottom: 0, textTransform: "none", letterSpacing: 0, cursor: "pointer" }}>
            Remember me for 7 days
          </label>
        </div>
      )}

      {/* Submit */}
      <button
        style={s.btn}
        onClick={handleSubmit}
        disabled={loading}
        onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 32px rgba(201,168,76,0.42)"; }}
        onMouseLeave={(e) => { e.target.style.transform = "none"; e.target.style.boxShadow = "0 4px 24px rgba(201,168,76,0.28)"; }}
      >
        {loading ? "Please wait…" : tab === "login" ? "Sign In" : "Create Account"}
      </button>

      {/* Divider */}
      <div style={s.divider}>
        <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.07)" }} />
        {tab === "login" ? "NEW TO PEARLTHOUGHTS?" : "ALREADY HAVE AN ACCOUNT?"}
        <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.07)" }} />
      </div>

      {/* Switch link */}
      <button
        onClick={() => switchTab(tab === "login" ? "register" : "login")}
        style={{
          width: "100%", padding: "12px",
          border: "1px solid rgba(201,168,76,0.25)",
          borderRadius: 10,
          background: "transparent",
          color: "#c9a84c",
          fontFamily: "'Lato', sans-serif",
          fontSize: "0.85rem",
          fontWeight: 700,
          letterSpacing: "0.08em",
          cursor: "pointer",
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) => e.target.style.background = "rgba(201,168,76,0.08)"}
        onMouseLeave={(e) => e.target.style.background = "transparent"}
      >
        {tab === "login" ? "Create a Free Account" : "Back to Sign In"}
      </button>
    </div>
  );
}
