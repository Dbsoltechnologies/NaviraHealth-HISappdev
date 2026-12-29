import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Check,
  ChevronDown,
  Home,
  KeyRound,
  LayoutGrid,
  LogOut,
  MapPin,
  X,
} from "lucide-react";
import "../FrontOffice.css";
import "./EmrSidebar.css";

const readApiJson = async (response, serviceName) => {
  const body = await response.text();
  if (!body.trim()) throw new Error(`${serviceName} returned an empty response (HTTP ${response.status}).`);
  try {
    return JSON.parse(body);
  } catch {
    throw new Error(`${serviceName} returned an invalid response (HTTP ${response.status}).`);
  }
};

export default function EmrHeader() {
  const navigate = useNavigate();
  const [branchOpen, setBranchOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);

  const submitPasswordChange = async (event) => {
    event.preventDefault();
    setPasswordError("");
    setPasswordMessage("");
    if (newPassword !== confirmPassword) return setPasswordError("New password and confirmation do not match.");
    try {
      setPasswordSaving(true);
      const tokenResponse = await fetch("/api/auth/change-password/", { credentials: "same-origin" });
      const tokenData = await readApiJson(tokenResponse, "Password service");
      if (!tokenResponse.ok || !tokenData.csrfToken) throw new Error(tokenData.detail || "Unable to start password change.");
      const response = await fetch("/api/auth/change-password/", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "X-CSRFToken": tokenData.csrfToken }, body: JSON.stringify({ currentPassword, newPassword }) });
      const result = await readApiJson(response, "Password service");
      if (!response.ok) throw new Error(result.detail || "Unable to change password.");
      setPasswordMessage(result.detail || "Password changed successfully.");
      setCurrentPassword(""); setNewPassword(""); setConfirmPassword("");
    } catch (error) {
      setPasswordError(error instanceof Error ? error.message : "Unable to change password.");
    } finally {
      setPasswordSaving(false);
    }
  };

  const signOut = async () => {
    try {
      const tokenResponse = await fetch("/api/auth/logout/", { credentials: "same-origin" });
      const tokenData = await tokenResponse.json();
      if (tokenResponse.ok && tokenData.csrfToken) {
        await fetch("/api/auth/logout/", { method: "POST", credentials: "same-origin", headers: { "X-CSRFToken": tokenData.csrfToken } });
      }
    } catch {
      // Leave the workspace even if the API is unavailable.
    } finally {
      navigate("/login");
    }
  };

  return <>
    <header className="fo-topbar">
      <div className="fo-brand"><span className="fo-mark">NH</span><span><strong>NAVIRA HEALTH MULTISPECIALITY CLINIC</strong><small>Hospital Information System</small></span><i /></div>
      <div className="fo-branch-wrap"><button className="fo-branch" aria-expanded={branchOpen} onClick={() => { setBranchOpen(!branchOpen); setUserOpen(false); }}><MapPin size={17} /> Main Branch <ChevronDown size={15}/></button>{branchOpen && <div className="fo-top-menu fo-branch-menu"><span className="fo-menu-caption">CURRENT BRANCH</span><button onClick={() => setBranchOpen(false)}><span className="fo-branch-check"><Check size={14}/></span><span><strong>Main Branch</strong><small>Selected location</small></span></button><p>Only Main Branch is configured.</p></div>}</div>
      <div className="fo-top-actions"><button className="fo-apps" onClick={() => navigate("/select-application")}><LayoutGrid size={17} /> Applications</button><button className="fo-home" aria-label="Home" title="Front Office" onClick={() => navigate("/front-office")}><Home size={18} /></button><div className="fo-user-wrap"><button className="fo-user" aria-expanded={userOpen} onClick={() => { setUserOpen(!userOpen); setBranchOpen(false); }}><span>MS</span><b>MANIKANDAN S<small>Admin</small></b><ChevronDown size={15}/></button>{userOpen && <div className="fo-top-menu fo-user-menu"><div className="fo-menu-user"><span>MS</span><div><strong>MANIKANDAN S</strong><small>Administrator</small></div></div><button onClick={() => { setUserOpen(false); setPasswordOpen(true); setPasswordError(""); setPasswordMessage(""); }}><KeyRound size={16}/> Change Password</button><button className="fo-menu-logout" onClick={signOut}><LogOut size={16}/> Logout</button></div>}</div><div className="fo-logo">✚<small>NAVIRA<br/>HEALTH</small></div></div>
    </header>
    {passwordOpen && <div className="fo-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPasswordOpen(false); }}><section className="fo-password-modal" role="dialog" aria-modal="true" aria-labelledby="fo-password-title"><div className="fo-password-head"><div><span className="fo-password-icon"><KeyRound size={19}/></span><h2 id="fo-password-title">Change Password</h2><p>Update your staff account password.</p></div><button className="fo-close-modal" aria-label="Close" onClick={() => setPasswordOpen(false)}><X size={19}/></button></div><form onSubmit={submitPasswordChange}><label>Current password<input type="password" autoComplete="current-password" required value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)}/></label><label>New password<input type="password" autoComplete="new-password" minLength={8} required value={newPassword} onChange={(event) => setNewPassword(event.target.value)}/></label><label>Confirm new password<input type="password" autoComplete="new-password" minLength={8} required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)}/></label>{passwordError && <p className="fo-password-error" role="alert">{passwordError}</p>}{passwordMessage && <p className="fo-password-success" role="status">{passwordMessage}</p>}<div className="fo-password-actions"><button type="button" className="fo-secondary" onClick={() => setPasswordOpen(false)}>Cancel</button><button type="submit" className="fo-primary" disabled={passwordSaving}>{passwordSaving ? "Saving..." : "Update Password"}</button></div></form></section></div>}
  </>;
}
