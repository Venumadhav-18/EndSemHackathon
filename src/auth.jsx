import { createContext, useContext, useEffect, useState } from "react";

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

const expOf = (token) => {
  try {
    const b = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(b)).exp * 1000;
  } catch {
    return 0;
  }
};

const read = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;
  if (expOf(token) < Date.now()) { localStorage.clear(); return null; } // expired token is never reused
  return {
    token,
    userId: Number(localStorage.getItem("userId")),
    name: localStorage.getItem("name"),
    email: localStorage.getItem("email"),
    role: localStorage.getItem("role"),
  };
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(read);

  const login = (d) => {
    localStorage.setItem("token", d.token);
    localStorage.setItem("userId", d.userId);
    localStorage.setItem("name", d.name);
    localStorage.setItem("email", d.email);
    localStorage.setItem("role", d.role);
    setUser(read());
  };
  const logout = () => { localStorage.clear(); setUser(null); };
  const rename = (name) => { localStorage.setItem("name", name); setUser(read()); };

  // auto-logout exactly when the JWT expires
  useEffect(() => {
    if (!user) return;
    const ms = expOf(user.token) - Date.now();
    const id = setTimeout(logout, Math.max(ms, 0));
    return () => clearTimeout(id);
  }, [user?.token]);

  return <Ctx.Provider value={{ user, login, logout, rename }}>{children}</Ctx.Provider>;
}
