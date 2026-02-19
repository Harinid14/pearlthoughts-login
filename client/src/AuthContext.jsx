import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("pt_session");
      if (saved) {
        const session = JSON.parse(saved);
        if (session?.expiresAt && new Date(session.expiresAt) > new Date()) {
          setUser(session.user);
          setToken(session.token);
        } else {
          localStorage.removeItem("pt_session");
        }
      }
    } catch {
      localStorage.removeItem("pt_session");
    }
    setLoading(false);
  }, []);

  const login = (sessionData) => {
    localStorage.setItem("pt_session", JSON.stringify(sessionData));
    setUser(sessionData.user);
    setToken(sessionData.token);
  };

  const logout = () => {
    localStorage.removeItem("pt_session");
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
