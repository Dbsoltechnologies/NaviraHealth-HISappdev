import { useState } from "react";
import { CalendarDays, HeartPulse, LockKeyhole, MapPin, ShieldCheck, Stethoscope, UserRound } from "lucide-react";
import "./LoginPortal.css";

const features = [
  [CalendarDays, "Front office", "Appointments and patient registration"],
  [HeartPulse, "Clinical care", "Connected records for every visit"],
  [ShieldCheck, "Secure access", "For authorised clinic staff"],
];

export default function LoginPortal({ onLogin }) {
  const [userId, setUserId] = useState("Admin");
  const [password, setPassword] = useState("Admin@123");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    const id = userId.trim();
    if (!id || !password) return setError("Please enter your User ID and password.");
    if (id !== "Admin" || password !== "Admin@123") return setError("Invalid User ID or password.");
    if (typeof onLogin !== "function") return setError("Login authentication is not connected yet.");
    try {
      setLoading(true);
      await onLogin(id, password);
      setSuccess("Signed in successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return <div className="portal-page">
    <header className="portal-header"><div className="portal-brand"><span className="portal-mark">NH</span><span><strong>NAVIRA HEALTH MULTISPECIALITY CLINIC</strong><small>Hospital Information System</small></span></div><div className="portal-branch"><MapPin size={16}/> Main Branch</div></header>
    <main className="portal-main">
      <section className="portal-panel">
        <div className="portal-welcome"><div className="welcome-visual"><div className="visual-ring ring-one"/><div className="visual-ring ring-two"/><div className="visual-symbol"><Stethoscope size={52}/></div><span className="visual-plus">+</span></div><p className="welcome-eyebrow">YOUR CLINIC WORKSPACE</p><h1>Care that stays<br/><span>connected.</span></h1><p className="welcome-copy">One clear view for patient services, clinical teams and daily hospital operations.</p><div className="welcome-features">{features.map(([Icon, title, detail]) => <div className="welcome-feature" key={title}><span className="feature-symbol"><Icon size={18}/></span><div><strong>{title}</strong><small>{detail}</small></div></div>)}</div></div>
        <div className="portal-signin"><div className="signin-heading"><span className="signin-icon"><UserRound size={20}/></span><div><p>STAFF PORTAL</p><h2>Welcome back</h2></div></div><p className="portal-subtitle">Sign in with your hospital credentials to continue.</p><form onSubmit={handleSubmit}><div className="portal-field"><label htmlFor="userId">User ID</label><div className="portal-input"><UserRound size={18}/><input id="userId" value={userId} onChange={(event) => setUserId(event.target.value)} autoComplete="username" placeholder="Enter your User ID"/></div></div><div className="portal-field"><label htmlFor="password">Password</label><div className="portal-input"><LockKeyhole size={18}/><input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" placeholder="Enter your password"/><button type="button" onClick={() => setShowPassword((value) => !value)}>{showPassword ? "Hide" : "Show"}</button></div></div>{error && <div className="portal-error" role="alert">{error}</div>}{success && <div className="portal-success" role="status">{success}</div>}<button className="portal-submit" type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign In"}</button></form><div className="portal-help"><ShieldCheck size={15}/> Protected access for authorised staff</div></div>
      </section>
      <footer className="portal-footer"><span>© 2026 Navira Health Multispeciality Clinic</span><span>Hospital Information System · Main Branch</span></footer>
    </main>
  </div>;
}
