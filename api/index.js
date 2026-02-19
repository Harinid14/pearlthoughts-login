// api/index.js — Vercel Serverless Function (Node.js)
const crypto = require("crypto");

// In-memory user store (for demo; replace with DB in production)
const users = {};

function hash(password) {
  return crypto.createHash("sha256").update(password).digest("hex");
}

function cors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

module.exports = async function handler(req, res) {
  cors(res);

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const url = req.url?.replace(/\?.*$/, "");
  let body = {};

  try {
    if (req.body) {
      body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    } else {
      body = await new Promise((resolve, reject) => {
        let data = "";
        req.on("data", (c) => (data += c));
        req.on("end", () => {
          try { resolve(data ? JSON.parse(data) : {}); }
          catch { reject(new Error("Invalid JSON")); }
        });
      });
    }
  } catch {
    return res.status(400).json({ error: "Invalid request body" });
  }

  // ── REGISTER ──────────────────────────────────────────────
  if (url === "/api/register" && req.method === "POST") {
    const { name, email, password } = body;

    if (!name || !email || !password)
      return res.status(400).json({ error: "All fields are required." });

    if (password.length < 6)
      return res.status(400).json({ error: "Password must be at least 6 characters." });

    if (users[email])
      return res.status(409).json({ error: "An account with this email already exists." });

    users[email] = { name, email, password: hash(password), createdAt: new Date().toISOString() };

    return res.status(201).json({
      message: "Account created successfully.",
      user: { name, email }
    });
  }

  // ── LOGIN ─────────────────────────────────────────────────
  if (url === "/api/login" && req.method === "POST") {
    const { email, password } = body;

    if (!email || !password)
      return res.status(400).json({ error: "Email and password are required." });

    const user = users[email];
    if (!user || user.password !== hash(password))
      return res.status(401).json({ error: "Invalid email or password." });

    // Generate a simple session token
    const token = crypto.randomBytes(32).toString("hex");
    const sessionData = {
      token,
      user: { name: user.name, email: user.email },
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    };

    return res.status(200).json({
      message: "Login successful.",
      ...sessionData
    });
  }

  return res.status(404).json({ error: "Endpoint not found." });
};
