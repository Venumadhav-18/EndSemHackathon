import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { errMsg } from "../api";
import { useAuth } from "../auth";
import { ToastHost, toast } from "../ui";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ email: "", password: "" });
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { data } = await api.post("/api/users/login", f);
      login(data);
      nav(data.role === "ADMIN" ? "/admin" : "/plans");
    } catch (err) {
      toast(errMsg(err), "err");
    } finally { setBusy(false); }
  };

  return (
    <div className="auth">
      <form className="card" onSubmit={submit}>
        <h1>Recurring<span>Flex</span></h1>
        <p className="muted">Sign in to manage your subscriptions</p>
        <label>Email<input type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
        <label>Password<input type="password" required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></label>
        <button disabled={busy}>{busy ? "Signing in…" : "Login"}</button>
        <p className="muted">New here? <Link to="/register">Create an account</Link></p>
      </form>
      <ToastHost />
    </div>
  );
}
