import { useEffect, useState } from "react";

export const toast = (text, type = "ok") =>
  window.dispatchEvent(new CustomEvent("toast", { detail: { text, type } }));

export function ToastHost() {
  const [t, setT] = useState(null);
  useEffect(() => {
    const h = (e) => { setT(e.detail); setTimeout(() => setT(null), 3500); };
    window.addEventListener("toast", h);
    return () => window.removeEventListener("toast", h);
  }, []);
  return t ? <div className={`toast ${t.type}`}>{t.text}</div> : null;
}

export const money = (n) => "₹" + Number(n).toLocaleString("en-IN");
export const date = (d) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";
export const Badge = ({ s }) => <span className={`badge ${s}`}>{s}</span>;
export const Loading = () => <p className="muted">Loading…</p>;
export const Empty = ({ text }) => <p className="muted card">{text}</p>;
