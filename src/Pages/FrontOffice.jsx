import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Activity, CalendarDays, Check, ChevronDown, ClipboardList, Clock3, Home, KeyRound, LayoutGrid, LogOut, MapPin, PanelLeftClose, Search, UserRoundPlus, Users, Wallet, BedDouble, Settings2, X } from "lucide-react";
import "./FrontOffice.css";

const patients = [
  { id: "PH000214", name: "Baby KRITHISH", status: "New", age: "19 days", gender: "Male", area: "VEDANTHANGAL", pin: "603314", mobile: "7397123813", visits: 1 },
  { id: "PH000213", name: "Master ROHITH", status: "New", age: "12 years", gender: "Male", area: "KARUNGUZHI", pin: "603303", mobile: "9789668872", visits: 1 },
  { id: "PH000212", name: "Master DHANIVEL", status: "New", age: "13 years", gender: "Male", area: "KINAR", pin: "603303", mobile: "9677765564", visits: 1 },
  { id: "PH000211", name: "Mrs. LAKSHMI", status: "Returning", age: "42 years", gender: "Female", area: "MADURANTAKAM", pin: "603306", mobile: "9840567812", visits: 4 },
  { id: "PH000210", name: "Mr. ARUN KUMAR", status: "Returning", age: "36 years", gender: "Male", area: "ACHARAPAKKAM", pin: "603301", mobile: "9003124567", visits: 2 },
  { id: "PH000209", name: "Ms. PRIYA", status: "New", age: "27 years", gender: "Female", area: "CHENGALPATTU", pin: "603001", mobile: "9884011223", visits: 1 },
];

const menu = [
  ["Patient Search", Search, "/front-office"], ["New Patient", UserRoundPlus, "/front-office/new-patient"],
  ["OP Visit", Activity, "/front-office/op-visit"], ["Book Appointment", CalendarDays, "/front-office/book-appointment"],
  ["Appointment List", ClipboardList, "/front-office/appointments"], ["Reception Dashboard", LayoutGrid, "/front-office/dashboard"],
  ["Encounters Today", ClipboardList, "/front-office/encounters"], ["Patient Waiting List", Clock3, "/front-office/waiting-list"],
  ["Admission Requests", BedDouble, "/front-office/admission-requests"], ["Advance Search", Search, "/front-office/advanced-search"],
  ["OP Parameters", Settings2, "/front-office/op-visit"], ["Billing", Wallet, "/billing"],
];

export default function FrontOffice({ children, pageTitle = "Patient Search" }) {
  const navigate = useNavigate();
  const [uhid, setUhid] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [searched, setSearched] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [advanced, setAdvanced] = useState(false);
  const [branchOpen, setBranchOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);
  const results = useMemo(() => patients.filter((p) => `${p.id} ${p.name} ${p.mobile} ${p.area}`.toLowerCase().includes(`${uhid} ${name} ${mobile}`.trim().toLowerCase())), [uhid, name, mobile]);
  const today = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "2-digit", month: "short", year: "numeric" }).format(new Date());

  const readApiJson = async (response, serviceName) => {
    const body = await response.text();
    if (!body.trim()) throw new Error(`${serviceName} returned an empty response (HTTP ${response.status}).`);
    try {
      return JSON.parse(body);
    } catch {
      throw new Error(`${serviceName} returned an invalid response (HTTP ${response.status}).`);
    }
  };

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

  return <div className={`fo-app ${collapsed ? "fo-collapsed" : ""}`}>
    <header className="fo-topbar">
      <div className="fo-brand"><span className="fo-mark">NH</span><span><strong>NAVIRA HEALTH MULTISPECIALITY CLINIC</strong><small>Hospital Information System</small></span><i /></div>
      <div className="fo-branch-wrap"><button className="fo-branch" aria-expanded={branchOpen} onClick={() => { setBranchOpen(!branchOpen); setUserOpen(false); }}><MapPin size={17} /> Main Branch <ChevronDown size={15}/></button>{branchOpen && <div className="fo-top-menu fo-branch-menu"><span className="fo-menu-caption">CURRENT BRANCH</span><button onClick={() => setBranchOpen(false)}><span className="fo-branch-check"><Check size={14}/></span><span><strong>Main Branch</strong><small>Selected location</small></span></button><p>Only Main Branch is configured.</p></div>}</div>
      <div className="fo-top-actions"><button className="fo-apps" onClick={() => navigate("/select-application")}><LayoutGrid size={17} /> Applications</button><button className="fo-home" aria-label="Home" title="Front Office" onClick={() => navigate("/front-office")}><Home size={18} /></button><div className="fo-user-wrap"><button className="fo-user" aria-expanded={userOpen} onClick={() => { setUserOpen(!userOpen); setBranchOpen(false); }}><span>MS</span><b>MANIKANDAN S<small>Admin</small></b><ChevronDown size={15}/></button>{userOpen && <div className="fo-top-menu fo-user-menu"><div className="fo-menu-user"><span>MS</span><div><strong>MANIKANDAN S</strong><small>Administrator</small></div></div><button onClick={() => { setUserOpen(false); setPasswordOpen(true); setPasswordError(""); setPasswordMessage(""); }}><KeyRound size={16}/> Change Password</button><button className="fo-menu-logout" onClick={signOut}><LogOut size={16}/> Logout</button></div>}</div><div className="fo-logo">✚<small>NAVIRA<br/>HEALTH</small></div></div>
    </header>
    <aside className="fo-sidebar">
      <div className="fo-module"><span className="fo-module-icon"><Users size={22} /></span><b><small>MODULE</small>Front Office</b><button aria-label="Collapse menu" onClick={() => setCollapsed(!collapsed)}><PanelLeftClose size={18}/></button></div>
      <div className="fo-menu-label">MENU</div><nav>{menu.map(([label, Icon, path]) => <button key={label} className={`fo-nav ${label === pageTitle ? "active" : ""}`} title={label} onClick={() => navigate(path)}><Icon size={19}/><span>{label}</span></button>)}</nav>
      <div className="fo-sidebar-foot">NAVIRA HEALTH <small>Front Office · Main Branch</small></div>
    </aside>
    <main className="fo-main">
      <div className="fo-crumb"><span>Front Office</span><b>›</b><strong>{pageTitle}</strong><time>▢ &nbsp;{today}</time></div>
      {children || <>
      <section className="fo-heading"><div><h1>Patient Search <small>Total Patients: {patients.length}</small></h1><p>Find and manage patient records across the clinic.</p></div><button className="fo-primary" onClick={() => navigate("/front-office/new-patient")}><UserRoundPlus size={17}/> New Patient</button></section>
      <section className="fo-search-card" aria-label="Patient search">
        <label>UHID<input value={uhid} onChange={(e) => setUhid(e.target.value)} placeholder="Enter UHID" onKeyDown={(e) => e.key === "Enter" && setSearched(true)}/></label>
        <label>Patient Name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter patient name" onKeyDown={(e) => e.key === "Enter" && setSearched(true)}/></label>
        <label>Mobile Number<input value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="Enter mobile number" onKeyDown={(e) => e.key === "Enter" && setSearched(true)}/></label>
        <button className="fo-primary fo-search-btn" onClick={() => setSearched(true)}><Search size={16}/> Search</button><button className="fo-secondary" onClick={() => setAdvanced(!advanced)}>{advanced ? "Hide filters" : "Advance Search"}</button>
        {advanced && <label className="fo-advanced">Area<input placeholder="Search by area" onChange={(e) => { setUhid(e.target.value); setName(""); setMobile(""); }}/></label>}
      </section>
      <section className="fo-table-card"><div className="fo-table-meta"><div><h2>Patient records</h2><p>{searched ? `${results.length} matching patients` : "Recently registered patients"}</p></div><span className="fo-record-count">{(searched ? results : patients).length} records</span></div>
        <div className="fo-table-wrap"><table><thead><tr><th>S.No</th><th>UHID</th><th>Patient name</th><th>Status</th><th>Age</th><th>Gender</th><th>Area</th><th>Pincode</th><th>Mobile</th><th>Scheme</th><th>Options</th></tr></thead><tbody>{(searched ? results : patients).map((p, i) => <tr key={p.id}><td>{i + 1}</td><td><button className="fo-link">{p.id}</button></td><td><strong>{p.name}</strong></td><td><span className={`fo-status ${p.status === "New" ? "new" : "returning"}`}>{p.status}</span><small className="fo-visits">{p.visits} {p.visits === 1 ? "visit" : "visits"} · 19 Dec</small></td><td>{p.age}</td><td>{p.gender}</td><td>{p.area}</td><td>{p.pin}</td><td>{p.mobile}</td><td>—</td><td className="fo-options"><button className="view">View</button><button className="edit">Edit</button><button className="dx">DX</button><button className="op">OP</button><button className="ip">IP</button></td></tr>)}{searched && results.length === 0 && <tr><td colSpan="11" className="fo-empty">No patients found. Try a different name, UHID or mobile number.</td></tr>}</tbody></table></div>
      </section>
      <div className="fo-footnote">Patient information is handled securely · Last synced just now</div>
      </>}
    </main>
    {passwordOpen && <div className="fo-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPasswordOpen(false); }}><section className="fo-password-modal" role="dialog" aria-modal="true" aria-labelledby="fo-password-title"><div className="fo-password-head"><div><span className="fo-password-icon"><KeyRound size={19}/></span><h2 id="fo-password-title">Change Password</h2><p>Update your staff account password.</p></div><button className="fo-close-modal" aria-label="Close" onClick={() => setPasswordOpen(false)}><X size={19}/></button></div><form onSubmit={submitPasswordChange}><label>Current password<input type="password" autoComplete="current-password" required value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)}/></label><label>New password<input type="password" autoComplete="new-password" minLength={8} required value={newPassword} onChange={(event) => setNewPassword(event.target.value)}/></label><label>Confirm new password<input type="password" autoComplete="new-password" minLength={8} required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)}/></label>{passwordError && <p className="fo-password-error" role="alert">{passwordError}</p>}{passwordMessage && <p className="fo-password-success" role="status">{passwordMessage}</p>}<div className="fo-password-actions"><button type="button" className="fo-secondary" onClick={() => setPasswordOpen(false)}>Cancel</button><button type="submit" className="fo-primary" disabled={passwordSaving}>{passwordSaving ? "Saving..." : "Update Password"}</button></div></form></section></div>}
  </div>;
}
