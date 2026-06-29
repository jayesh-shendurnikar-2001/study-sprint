import { BookOpen, CheckCircle2, Timer } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { login, register } from "../store/authSlice";

export default function AuthPage({ registerMode = false }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, authenticated } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  if (authenticated) return <Navigate to="/dashboard" replace />;
  const submit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(registerMode ? register(form) : login({ username: form.username, password: form.password })).unwrap();
      navigate("/dashboard");
    } catch { /* rendered from state */ }
  };
  return <div className="auth-page">
    <section className="auth-hero">
      <div className="brand light"><span className="brand-mark">S</span><span>StudySprint</span></div>
      <div>
        <span className="eyebrow">LEARN WITH INTENTION</span>
        <h1>Turn focus into<br /><em>real progress.</em></h1>
        <p>Plan smarter, focus deeper, and see your consistency grow one session at a time.</p>
        <div className="feature-row"><span><BookOpen />Organize subjects</span><span><Timer />Stay focused</span><span><CheckCircle2 />Track progress</span></div>
      </div>
      <small>Make today count.</small>
    </section>
    <section className="auth-form-wrap">
      <form className="auth-form" onSubmit={submit}>
        <span className="mobile-brand">StudySprint</span>
        <h2>{registerMode ? "Create your account" : "Welcome back"}</h2>
        <p>{registerMode ? "Start building your study rhythm today." : "Ready for another productive session?"}</p>
        <label>Username<input autoFocus required value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="Your username" /></label>
        {registerMode && <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>}
        <label>Password<input required minLength={8} type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="At least 8 characters" /></label>
        {error && <div className="form-error">{error}</div>}
        <button className="primary wide" disabled={loading}>{loading ? "Please wait…" : registerMode ? "Create account" : "Log in"}</button>
        <p className="switch-auth">{registerMode ? "Already have an account?" : "New to StudySprint?"} <Link to={registerMode ? "/login" : "/register"}>{registerMode ? "Log in" : "Create account"}</Link></p>
      </form>
    </section>
  </div>;
}
