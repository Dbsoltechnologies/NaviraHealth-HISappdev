import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart3,
  Calendar,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  CreditCard,
  FileText,
  History,
  Home,
  Hospital,
  LayoutGrid,
  MapPin,
  Monitor,
  PanelLeftClose,
  ReceiptText,
  Search,
  Stethoscope,
  Users,
} from "lucide-react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Public+Sans:wght@600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Spline+Sans+Mono:wght@500&display=swap');

.opv-page {
  --primary: #0077BE;
  --on-primary: #FFFFFF;
  --primary-dark: #00629E;
  --primary-tint: #E9F1FF;
  --sidebar-bg: #0E335A;
  --sidebar-bg-deep: #092241;
  --on-sidebar: #FFFFFF;
  --sidebar-muted: #9ACBFF;
  --surface: #F4F7FA;
  --card: #FFFFFF;
  --subtle: #EEF1F7;
  --text: #181C20;
  --muted: #5B5F64;
  --outline: #DCE3EF;
  --outline-strong: #C0C7D2;
  --admitted-badge: #2563EB;
  --action-green: #15803D;
  --on-action-green: #FFFFFF;
  --headline: "Public Sans", sans-serif;
  --body: "Open Sans", sans-serif;
  --mono: "Spline Sans Mono", monospace;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--surface);
  color: var(--text);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
.opv-page *, .opv-page *::before, .opv-page *::after { box-sizing: border-box; }
.opv-page button, .opv-page input, .opv-page select { font-family: inherit; }

/* Typography tokens */
.opv-t-headline-lg { font-family: var(--headline); font-size: 20px; line-height: 28px; letter-spacing: -0.2px; font-weight: 600; }
.opv-t-headline-md { font-family: var(--headline); font-size: 16px; line-height: 24px; font-weight: 600; }
.opv-t-title-sm { font-family: var(--headline); font-size: 14px; line-height: 20px; font-weight: 600; }
.opv-t-body-md { font-family: var(--body); font-size: 13px; line-height: 18px; font-weight: 400; }
.opv-t-body-sm { font-family: var(--body); font-size: 12px; line-height: 16px; font-weight: 400; }
.opv-t-label-lg { font-family: var(--body); font-size: 13px; line-height: 18px; font-weight: 600; }
.opv-t-label-md { font-family: var(--body); font-size: 12px; line-height: 16px; font-weight: 600; }
.opv-t-label-sm { font-family: var(--body); font-size: 12px; line-height: 14px; letter-spacing: 0.4px; font-weight: 600; }
.opv-t-mono-sm { font-family: var(--mono); font-size: 12px; line-height: 16px; font-weight: 500; }
.opv-uppercase { text-transform: uppercase; }
.opv-tabular { font-variant-numeric: tabular-nums; }

/* Global top header */
.opv-topbar {
  height: 56px;
  flex-shrink: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  background: var(--primary);
  color: var(--on-primary);
  border-bottom: 1px solid var(--primary-dark);
}
.opv-topbar-left, .opv-topbar-right { display: flex; align-items: center; gap: 8px; }
.opv-topbar-left > .opv-brand-text { gap: 0; }
.opv-brand-mark {
  width: 32px; height: 32px; flex-shrink: 0; border-radius: 8px;
  background: var(--card); color: var(--primary);
  display: flex; align-items: center; justify-content: center;
}
.opv-brand-text { display: flex; flex-direction: column; }
.opv-brand-text .opv-body-sm { color: var(--on-primary); }
.opv-divider { width: 1px; height: 28px; margin: 0 4px; background: var(--primary-dark); }
.opv-branch-btn {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 4px 12px; border-radius: 6px;
  background: var(--primary-dark); color: var(--on-primary);
  border: 1px solid rgba(255, 255, 255, 0.2);
  cursor: pointer;
  transition: opacity 100ms ease-out;
}
.opv-branch-btn:hover { opacity: 0.95; }
.opv-apps-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 8px 12px; border-radius: 6px;
  background: var(--card); color: var(--primary); border: none;
  cursor: pointer;
  transition: background-color 100ms ease-out;
}
.opv-apps-btn:hover { background: var(--primary-tint); }
.opv-home-btn {
  width: 36px; height: 36px; border-radius: 6px;
  display: inline-flex; align-items: center; justify-content: center;
  background: var(--primary-dark); color: var(--on-primary);
  border: 1px solid rgba(255, 255, 255, 0.25);
  cursor: pointer;
  transition: opacity 100ms ease-out;
}
.opv-home-btn:hover { opacity: 0.9; }
.opv-user-btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 4px 12px; border-radius: 6px;
  background: var(--primary-dark); color: var(--on-primary);
  border: 1px solid rgba(255, 255, 255, 0.25);
  cursor: pointer;
}
.opv-user-avatar {
  width: 28px; height: 28px; flex-shrink: 0; border-radius: 9999px;
  background: var(--primary);
  display: flex; align-items: center; justify-content: center;
}
.opv-user-text { display: flex; flex-direction: column; text-align: left; line-height: 1.25; }
.opv-user-text .opv-body-sm { color: var(--on-primary); }
.opv-logo-chip {
  flex-shrink: 0;
  display: inline-flex; align-items: center; gap: 4px;
  padding: 4px 12px; border-radius: 6px;
  background: var(--card); color: var(--primary);
}
.opv-logo-chip .opv-t-label-sm { font-family: var(--headline); }

/* Body shell */
.opv-body-shell { display: flex; flex: 1; min-width: 0; }
.opv-sidebar {
  width: 224px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 12px;
  background: var(--sidebar-bg);
  color: var(--on-sidebar);
  border-right: 1px solid var(--sidebar-bg-deep);
  transition: width 180ms cubic-bezier(0.2, 0, 0, 1);
}
.opv-sidebar--collapsed { width: 72px; }
.opv-module-card {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px; margin-bottom: 16px;
  border-radius: 12px;
  background: var(--sidebar-bg-deep);
  border: 1px solid rgba(255, 255, 255, 0.15);
}
.opv-sidebar--collapsed .opv-module-card { justify-content: center; padding: 8px; }
.opv-module-info { display: flex; align-items: center; gap: 8px; }
.opv-module-icon {
  width: 36px; height: 36px; flex-shrink: 0; border-radius: 8px;
  background: var(--primary); color: var(--on-primary);
  display: flex; align-items: center; justify-content: center;
}
.opv-module-meta { display: flex; flex-direction: column; }
.opv-module-meta .opv-t-label-sm { color: var(--sidebar-muted); }
.opv-module-name { font-family: var(--headline); font-size: 14px; line-height: 20px; font-weight: 600; color: var(--on-sidebar); }
.opv-collapse-btn {
  width: 28px; height: 28px; flex-shrink: 0;
  display: inline-flex; align-items: center; justify-content: center;
  border-radius: 4px; border: 1px solid rgba(255, 255, 255, 0.2);
  background: transparent; color: var(--sidebar-muted);
  cursor: pointer;
}
.opv-collapse-btn:hover { color: var(--on-sidebar); }
.opv-sidebar--collapsed .opv-collapse-btn { display: none; }
.opv-menu-caption {
  display: block;
  padding: 0 8px;
  margin-bottom: 8px;
  color: var(--sidebar-muted);
}
.opv-sidebar--collapsed .opv-menu-caption { display: none; }
.opv-nav { display: flex; flex-direction: column; gap: 4px; }
.opv-nav-item {
  display: flex; align-items: center; gap: 8px;
  padding: 8px; border-radius: 8px;
  text-decoration: none;
  background: transparent;
  border: 1px solid transparent;
  color: var(--sidebar-muted);
  transition: background-color 100ms ease-out, color 100ms ease-out;
}
.opv-sidebar--collapsed .opv-nav-item { justify-content: center; }
.opv-nav-item:hover:not(.opv-nav-item--active) { background: var(--sidebar-bg-deep); color: var(--on-sidebar); }
.opv-nav-item--active {
  background: rgba(0, 98, 158, 0.6);
  border-color: rgba(255, 255, 255, 0.2);
  color: var(--on-sidebar);
}
.opv-nav-icon {
  width: 28px; height: 28px; flex-shrink: 0;
  border-radius: 6px;
  background: var(--sidebar-bg-deep);
  display: flex; align-items: center; justify-content: center;
}
.opv-nav-icon--active { background: var(--admitted-badge); }
.opv-nav-label { font-family: var(--body); font-size: 13px; line-height: 18px; font-weight: 400; }
.opv-nav-item--active .opv-nav-label { font-size: 12px; line-height: 16px; font-weight: 600; }
.opv-sidebar--collapsed .opv-nav-label { display: none; }
.opv-reports-section {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
}
.opv-reports-toggle {
  width: 100%;
  display: flex; align-items: center; justify-content: space-between;
  padding: 4px 8px;
  margin-bottom: 4px;
  background: transparent;
  border: none;
  color: var(--sidebar-muted);
  cursor: pointer;
}
.opv-sidebar--collapsed .opv-reports-toggle span,
.opv-sidebar--collapsed .opv-reports-toggle svg { display: none; }
.opv-reports-toggle:hover { color: var(--on-sidebar); }
.opv-reports-toggle svg { transition: transform 180ms ease-out; }
.opv-reports-toggle[aria-expanded="false"] svg { transform: rotate(-90deg); }

/* Main workspace */
.opv-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding-bottom: 96px;
  background: var(--surface);
}
.opv-breadcrumb, .opv-page-header {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 8px 20px;
  background: var(--card);
  border-bottom: 1px solid var(--outline);
}
.opv-page-header { padding: 12px 20px; }
.opv-breadcrumb-left, .opv-breadcrumb-date { display: flex; align-items: center; gap: 8px; }
.opv-breadcrumb-date { gap: 4px; color: var(--muted); }
.opv-breadcrumb-muted { font-family: var(--body); font-size: 12px; line-height: 16px; color: var(--muted); }
.opv-breadcrumb-current { font-family: var(--body); font-size: 12px; line-height: 16px; font-weight: 600; color: var(--text); }
.opv-page-header-title { display: flex; align-items: center; gap: 8px; }
.opv-page-header-title h1 { margin: 0; }
.opv-print-btn {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 4px 16px; border-radius: 6px;
  background: var(--card); color: var(--muted);
  border: 1px solid var(--outline);
  cursor: pointer;
}
.opv-print-btn:disabled { opacity: 0.6; cursor: not-allowed; }

/* Filter card */
.opv-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
}
.opv-filter-card {
  padding: 20px;
  background: var(--card);
  border: 1px solid var(--outline);
  border-radius: 12px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}
.opv-filter-row { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px; }
.opv-field { display: flex; flex-direction: column; gap: 4px; }
.opv-field--range { width: 224px; }
.opv-field--date { width: 208px; }
.opv-field-label { color: var(--muted); }
.opv-input {
  width: 100%;
  padding: 8px 12px;
  border-radius: 6px;
  background: var(--card);
  border: 1px solid var(--outline-strong);
  font-family: var(--body);
  font-size: 13px;
  line-height: 18px;
  color: var(--text);
  outline: none;
}
.opv-input:focus { border-color: var(--primary); box-shadow: 0 0 0 1px var(--primary); }
.opv-input--date { padding-right: 36px; }
.opv-date-wrap { position: relative; display: flex; align-items: center; }
.opv-date-icon {
  position: absolute; right: 12px;
  color: var(--muted);
  pointer-events: none;
}
.opv-submit-btn {
  padding: 8px 16px;
  border-radius: 6px;
  background: var(--action-green);
  color: var(--on-action-green);
  border: none;
  cursor: pointer;
  transition: opacity 100ms ease-out;
}
.opv-submit-btn:hover { opacity: 0.95; }

/* Floating IP badge */
.opv-ip-badge {
  position: fixed;
  right: 20px;
  bottom: 16px;
  z-index: 20;
  display: inline-flex; align-items: center; gap: 8px;
  padding: 4px 12px;
  border-radius: 9999px;
  background: var(--card);
  border: 1px solid var(--outline);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
}
.opv-ip-badge .opv-t-mono-sm { color: var(--text); }

@media print {
  .opv-topbar, .opv-sidebar, .opv-ip-badge, .opv-submit-btn { display: none; }
  .opv-main { padding-bottom: 0; }
}
`;

const NAV_ITEMS = [
  { id: "patient-queue", label: "EMR — Patient Queue", icon: Stethoscope, path: "/emr-admin" },
  { id: "patient-search", label: "Patient Search", icon: Search, path: "/emr/patient-search" },
  { id: "cross-consult", label: "Cross Consult Queue", icon: ClipboardList, path: "/emr/cross-consult" },
  { id: "summaries", label: "Summaries to Sign", icon: ClipboardCheck, path: "/emr/summary" },
  { id: "op-billing", label: "OP Billing", icon: CreditCard, path: "/emr/op-billing" },
];

const REPORT_ITEMS = [
  { id: "consultation-register", label: "Consultation Register", icon: ClipboardList, path: "/emr/consultation-register" },
  { id: "prescription-register", label: "Prescription Register", icon: FileText, path: "/emr/prescription-register" },
  { id: "cross-consultations", label: "Cross Consultations", icon: Users, path: "/emr/cross-consultations" },
  { id: "old-his-op-visits", label: "Old HIS — OP Visits", icon: History, path: "/emr/old-his-op-visits" },
  { id: "old-his-lab-bills", label: "Old HIS — Lab Bills", icon: ReceiptText, path: "/emr/old-his-lab-bills" },
];

const QUICK_RANGES = ["Today", "Yesterday", "Last 7 Days", "This Month"];
const REFERENCE_DATE = new Date(2026, 11, 29);
const BREADCRUMB_DATE = "Tue, 29 Dec, 2026";
const INITIAL_DATE = "29-12-2026";

function toDisplayDate(date) {
  return `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;
}

function offsetReferenceDate(days) {
  const date = new Date(REFERENCE_DATE);
  date.setDate(date.getDate() + days);
  return toDisplayDate(date);
}

function rangeDates(range) {
  if (range === "Today") return { fromDate: toDisplayDate(REFERENCE_DATE), toDate: toDisplayDate(REFERENCE_DATE) };
  if (range === "Yesterday") return { fromDate: offsetReferenceDate(-1), toDate: offsetReferenceDate(-1) };
  if (range === "Last 7 Days") return { fromDate: offsetReferenceDate(-6), toDate: toDisplayDate(REFERENCE_DATE) };
  if (range === "This Month") return { fromDate: "01-12-2026", toDate: toDisplayDate(REFERENCE_DATE) };
  return { fromDate: INITIAL_DATE, toDate: INITIAL_DATE };
}

export default function OldOPVisits() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("old-his-op-visits");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [reportsOpen, setReportsOpen] = useState(true);
  const [quickRange, setQuickRange] = useState("Today");
  const [fromDate, setFromDate] = useState(INITIAL_DATE);
  const [toDate, setToDate] = useState(INITIAL_DATE);

  const handleQuickRange = (range) => {
    setQuickRange(range);
    const dates = rangeDates(range);
    setFromDate(dates.fromDate);
    setToDate(dates.toDate);
  };

  const handleGetReport = (event) => {
    event.preventDefault();
    // Hook up the legacy HIS OP visits report API here with { quickRange, fromDate, toDate }.
  };

  const handleNavClick = (event, item) => {
    event.preventDefault();
    setActiveNav(item.id);
    if (item.path) navigate(item.path);
  };

  const renderNavItem = (item) => {
    const Icon = item.icon;
    const isActive = activeNav === item.id;
    return (
      <a
        key={item.id}
        href={item.path || `#${item.id}`}
        aria-current={isActive ? "page" : undefined}
        title={sidebarCollapsed ? item.label : undefined}
        onClick={(event) => handleNavClick(event, item)}
        className={`opv-nav-item${isActive ? " opv-nav-item--active" : ""}`}
      >
        <span className={`opv-nav-icon${isActive ? " opv-nav-icon--active" : ""}`}>
          <Icon size={14} aria-hidden="true" />
        </span>
        <span className="opv-nav-label">{item.label}</span>
      </a>
    );
  };

  return (
    <div className="opv-page">
      <style>{CSS}</style>

      {/* Global Top Header */}
      <header className="opv-topbar">
        <div className="opv-topbar-left">
          <div className="opv-brand-mark">
            <span className="opv-t-title-sm">NH</span>
          </div>
          <div className="opv-brand-text">
            <span className="opv-t-label-lg opv-uppercase">NAVIRA HEALTH MULTISPECIALITY CLINIC</span>
            <span className="opv-t-body-sm">Hospital Information System</span>
          </div>
          <div className="opv-divider" />
          <button type="button" className="opv-branch-btn">
            <MapPin size={14} aria-hidden="true" />
            <span className="opv-t-label-md">Main Branch</span>
            <ChevronDown size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="opv-topbar-right">
          <button type="button" className="opv-apps-btn">
            <LayoutGrid size={16} aria-hidden="true" />
            <span className="opv-t-label-lg">Applications</span>
          </button>
          <button type="button" className="opv-home-btn" aria-label="Home">
            <Home size={16} aria-hidden="true" />
          </button>
          <button type="button" className="opv-user-btn">
            <span className="opv-user-avatar"><span className="opv-t-label-sm">MS</span></span>
            <span className="opv-user-text">
              <span className="opv-t-label-md">MANIKANDAN S</span>
              <span className="opv-t-body-sm">Admin</span>
            </span>
            <ChevronDown size={14} aria-hidden="true" />
          </button>
          <div className="opv-logo-chip">
            <Hospital size={16} aria-hidden="true" />
            <span className="opv-t-label-sm opv-uppercase">NAVIRA</span>
          </div>
        </div>
      </header>

      {/* Body Shell: Sidebar + Main Content */}
      <div className="opv-body-shell">
        <aside className={`opv-sidebar${sidebarCollapsed ? " opv-sidebar--collapsed" : ""}`}>
          <div>
            <div className="opv-module-card">
              {!sidebarCollapsed && (
                <div className="opv-module-info">
                  <div className="opv-module-icon">
                    <Stethoscope size={16} aria-hidden="true" />
                  </div>
                  <div className="opv-module-meta">
                    <span className="opv-t-label-sm opv-uppercase">MODULE</span>
                    <span className="opv-module-name">EMR</span>
                  </div>
                </div>
              )}
              <button
                type="button"
                aria-label="Collapse sidebar"
                className="opv-collapse-btn"
                onClick={() => setSidebarCollapsed((prev) => !prev)}
              >
                <PanelLeftClose size={14} aria-hidden="true" />
              </button>
            </div>

            <span className="opv-menu-caption opv-t-label-sm opv-uppercase">MENU</span>
            <nav aria-label="EMR Navigation" className="opv-nav">
              {NAV_ITEMS.map(renderNavItem)}
            </nav>

            <div className="opv-reports-section">
              <button
                type="button"
                aria-expanded={reportsOpen}
                className="opv-reports-toggle"
                onClick={() => setReportsOpen((prev) => !prev)}
              >
                <span className="opv-t-label-sm opv-uppercase">REPORTS</span>
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              {reportsOpen && (
                <nav aria-label="EMR Reports Navigation" className="opv-nav">
                  {REPORT_ITEMS.map(renderNavItem)}
                </nav>
              )}
            </div>
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="opv-main">
          {/* Breadcrumb Bar */}
          <div className="opv-breadcrumb">
            <div className="opv-breadcrumb-left">
              <span className="opv-breadcrumb-muted">EMR</span>
              <ChevronRight size={12} color="#5B5F64" aria-hidden="true" />
              <span className="opv-breadcrumb-current">Old HIS — OP Visits</span>
            </div>
            <div className="opv-breadcrumb-date">
              <Calendar size={13} aria-hidden="true" />
              <span className="opv-t-body-sm opv-tabular">{BREADCRUMB_DATE}</span>
            </div>
          </div>

          {/* Page Header */}
          <div className="opv-page-header">
            <div className="opv-page-header-title">
              <BarChart3 size={16} color="#181C20" aria-hidden="true" />
              <h1 className="opv-t-headline-lg">Old HIS — OP Visits (History)</h1>
            </div>
            <button type="button" disabled className="opv-print-btn">
              <span className="opv-t-label-md">Print</span>
            </button>
          </div>

          {/* Screen Content */}
          <div className="opv-content">
            <section className="opv-filter-card" aria-label="Old HIS OP Visits report filters">
              <form className="opv-filter-row" onSubmit={handleGetReport}>
                <label className="opv-field opv-field--range">
                  <span className="opv-field-label opv-t-label-sm opv-uppercase">QUICK RANGE</span>
                  <select
                    className="opv-input"
                    value={quickRange}
                    onChange={(event) => handleQuickRange(event.target.value)}
                  >
                    {QUICK_RANGES.map((range) => <option key={range}>{range}</option>)}
                  </select>
                </label>

                <label className="opv-field opv-field--date">
                  <span className="opv-field-label opv-t-label-sm opv-uppercase">FROM DATE</span>
                  <span className="opv-date-wrap">
                    <input
                      type="text"
                      className="opv-input opv-input--date opv-tabular"
                      value={fromDate}
                      onChange={(event) => setFromDate(event.target.value)}
                    />
                    <Calendar size={14} className="opv-date-icon" aria-hidden="true" />
                  </span>
                </label>

                <label className="opv-field opv-field--date">
                  <span className="opv-field-label opv-t-label-sm opv-uppercase">TO DATE</span>
                  <span className="opv-date-wrap">
                    <input
                      type="text"
                      className="opv-input opv-input--date opv-tabular"
                      value={toDate}
                      onChange={(event) => setToDate(event.target.value)}
                    />
                    <Calendar size={14} className="opv-date-icon" aria-hidden="true" />
                  </span>
                </label>

                <button type="submit" className="opv-submit-btn">
                  <span className="opv-t-label-lg">Get Report</span>
                </button>
              </form>
            </section>
          </div>
        </main>
      </div>

      {/* Bottom-Right Floating IP Badge */}
      <div className="opv-ip-badge">
        <Monitor size={14} color="#5B5F64" aria-hidden="true" />
        <span className="opv-t-mono-sm opv-tabular">IP: 223.239.63.207</span>
      </div>
    </div>
  );
}
