import { useMemo, useState } from "react";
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
  PanelLeftClose,
  Printer,
  ReceiptText,
  Search,
  Stethoscope,
  Users,
} from "lucide-react";
import EmrHeader from "./EmrHeader";

const PR_CSS = `
.pr-page {
  --pr-primary: #0077be;
  --pr-sidebar-bg: #0e335a;
  --pr-sidebar-bg-deep: #092241;
  --pr-on-sidebar: #ffffff;
  --pr-sidebar-muted: #9acbff;
  --pr-surface: #f4f7fa;
  --pr-surface-card: #ffffff;
  --pr-on-surface: #181c20;
  --pr-on-surface-muted: #5b5f64;
  --pr-outline: #dce3ef;
  --pr-outline-strong: #c0c7d2;
  --pr-action-green: #15803d;
  --pr-font-headline: "Public Sans", sans-serif;
  --pr-font-body: "Open Sans", sans-serif;
  min-height: 100vh;
  padding-top: 68px;
  display: flex;
  flex-direction: column;
  background-color: var(--pr-surface);
  color: var(--pr-on-surface);
  font-family: var(--pr-font-body);
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
}
.pr-page * { box-sizing: border-box; }
.pr-body { display: flex; flex: 1; }
.pr-sidebar {
  position: fixed;
  top: 68px;
  left: 0;
  bottom: 0;
  z-index: 4;
  width: 224px;
  flex-shrink: 0;
  background-color: var(--pr-sidebar-bg);
  color: var(--pr-on-sidebar);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 12px;
  border-right: 1px solid var(--pr-sidebar-bg-deep);
  transition: width 180ms cubic-bezier(0.2, 0, 0, 1);
  overflow-y: auto;
  overflow-x: hidden;
}
.pr-sidebar--collapsed { width: 72px; }
.pr-module-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 12px;
  background-color: var(--pr-sidebar-bg-deep);
  border: 1px solid rgba(255, 255, 255, 0.15);
  padding: 12px;
  margin-bottom: 16px;
}
.pr-sidebar--collapsed .pr-module-card { justify-content: center; padding: 8px; }
.pr-module-info { display: flex; align-items: center; gap: 8px; }
.pr-module-icon {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background-color: var(--pr-primary);
  color: var(--pr-on-sidebar);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.pr-module-text { display: flex; flex-direction: column; }
.pr-module-label, .pr-section-label {
  font-family: var(--pr-font-body);
  font-size: 12px;
  line-height: 14px;
  letter-spacing: 0.4px;
  font-weight: 600;
  color: var(--pr-sidebar-muted);
  text-transform: uppercase;
}
.pr-module-name {
  font-family: var(--pr-font-headline);
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  color: var(--pr-on-sidebar);
}
.pr-collapse-btn {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background-color: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--pr-sidebar-muted);
  cursor: pointer;
  flex-shrink: 0;
}
.pr-section-label { padding: 0 8px; margin-bottom: 8px; }
.pr-nav { display: flex; flex-direction: column; gap: 4px; }
.pr-nav-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  border-radius: 8px;
  text-decoration: none;
  background-color: transparent;
  border: 1px solid transparent;
  color: var(--pr-sidebar-muted);
  transition: background-color 100ms ease-out, color 100ms ease-out;
}
.pr-nav-item--active {
  background-color: rgba(0, 98, 158, 0.6);
  border-color: rgba(255, 255, 255, 0.2);
  color: var(--pr-on-sidebar);
}
.pr-nav-item--hover { background-color: var(--pr-sidebar-bg-deep); color: var(--pr-on-sidebar); }
.pr-nav-icon {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background-color: var(--pr-sidebar-bg-deep);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.pr-nav-icon--active { background-color: var(--pr-primary); }
.pr-nav-text { font-family: var(--pr-font-body); font-size: 13px; line-height: 18px; font-weight: 400; }
.pr-nav-item--active .pr-nav-text { font-size: 12px; line-height: 16px; font-weight: 600; }
.pr-reports { margin-top: 16px; padding-top: 12px; border-top: 1px solid rgba(255, 255, 255, 0.15); }
.pr-reports-toggle {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 8px;
  margin-bottom: 4px;
  background-color: transparent;
  border: none;
  color: var(--pr-sidebar-muted);
  cursor: pointer;
}
.pr-reports-chevron { transition: transform 180ms ease-out; transform: rotate(0deg); }
.pr-reports-chevron--closed { transform: rotate(-90deg); }
.pr-main {
  position: fixed;
  top: 68px;
  left: 224px;
  right: 0;
  bottom: 0;
  overflow-y: auto;
  overflow-x: hidden;
  background-color: var(--pr-surface);
  display: flex;
  flex-direction: column;
  padding-bottom: 96px;
  min-width: 0;
  transition: left 180ms cubic-bezier(0.2, 0, 0, 1);
}
.pr-main--collapsed { left: 72px; }
.pr-breadcrumb {
  background-color: var(--pr-surface-card);
  border-bottom: 1px solid var(--pr-outline);
  padding: 8px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.pr-breadcrumb-left, .pr-breadcrumb-date { display: flex; align-items: center; gap: 8px; }
.pr-breadcrumb-date { gap: 4px; color: var(--pr-on-surface-muted); }
.pr-breadcrumb-muted {
  font-family: var(--pr-font-body);
  font-size: 12px;
  line-height: 16px;
  color: var(--pr-on-surface-muted);
}
.pr-breadcrumb-current {
  font-family: var(--pr-font-body);
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: var(--pr-on-surface);
}
.pr-breadcrumb-date span {
  font-family: var(--pr-font-body);
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
}
.pr-page-header {
  background-color: var(--pr-surface-card);
  border-bottom: 1px solid var(--pr-outline);
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.pr-page-title { display: flex; align-items: center; gap: 8px; color: var(--pr-on-surface); }
.pr-page-title h1 {
  margin: 0;
  font-family: var(--pr-font-headline);
  font-size: 20px;
  line-height: 28px;
  letter-spacing: -0.2px;
  font-weight: 600;
  color: var(--pr-on-surface);
}
.pr-print-btn {
  padding: 4px 16px;
  border-radius: 6px;
  background-color: var(--pr-surface-card);
  color: var(--pr-on-surface-muted);
  border: 1px solid var(--pr-outline);
  font-family: var(--pr-font-body);
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  cursor: not-allowed;
  opacity: 0.6;
}
.pr-content { padding: 16px; flex: 1; display: flex; flex-direction: column; gap: 16px; }
.pr-filter-card {
  background-color: var(--pr-surface-card);
  border: 1px solid var(--pr-outline);
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}
.pr-filter-row { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px; }
.pr-field { display: flex; flex-direction: column; gap: 4px; }
.pr-field--range { width: 224px; }
.pr-field--date { width: 208px; }
.pr-field-label {
  font-family: var(--pr-font-body);
  font-size: 12px;
  line-height: 14px;
  letter-spacing: 0.4px;
  font-weight: 600;
  color: var(--pr-on-surface-muted);
  text-transform: uppercase;
}
.pr-input {
  width: 100%;
  box-sizing: border-box;
  padding: 8px 12px;
  border-radius: 6px;
  background-color: var(--pr-surface-card);
  border: 1px solid var(--pr-outline-strong);
  font-family: var(--pr-font-body);
  font-size: 13px;
  line-height: 18px;
  color: var(--pr-on-surface);
  outline: none;
}
.pr-input:focus { border-color: var(--pr-primary); box-shadow: 0 0 0 1px var(--pr-primary); }
.pr-input--date { padding-right: 36px; font-variant-numeric: tabular-nums; }
.pr-date-wrap { position: relative; display: flex; align-items: center; }
.pr-date-icon { position: absolute; right: 12px; pointer-events: none; }
.pr-submit-btn {
  padding: 8px 16px;
  border-radius: 6px;
  background-color: var(--pr-action-green);
  color: var(--pr-on-sidebar);
  border: none;
  font-family: var(--pr-font-body);
  font-size: 13px;
  line-height: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 100ms ease-out;
}
.pr-submit-btn:hover { opacity: 0.95; }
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
  { id: "cross-consultations", label: "Cross Consultations", icon: Users },
  { id: "old-his-op-visits", label: "Old HIS — OP Visits", icon: History },
  { id: "old-his-lab-bills", label: "Old HIS — Lab Bills", icon: ReceiptText },
];

function formatDateDMY(value = new Date()) {
  const day = String(value.getDate()).padStart(2, "0");
  const month = String(value.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${value.getFullYear()}`;
}

export default function PrescriptionRegister() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("prescription-register");
  const [hoveredNav, setHoveredNav] = useState(null);
  const [reportsOpen, setReportsOpen] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [quickRange, setQuickRange] = useState("Today");
  const [fromDate, setFromDate] = useState(formatDateDMY);
  const [toDate, setToDate] = useState(formatDateDMY);

  const todayLabel = useMemo(
    () =>
      new Date().toLocaleDateString("en-GB", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    []
  );

  const handleQuickRange = (value) => {
    setQuickRange(value);
    const now = new Date();
    if (value === "Today") {
      const today = formatDateDMY(now);
      setFromDate(today);
      setToDate(today);
    } else if (value === "Yesterday") {
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      const date = formatDateDMY(yesterday);
      setFromDate(date);
      setToDate(date);
    } else if (value === "Last 7 Days") {
      const start = new Date(now);
      start.setDate(start.getDate() - 6);
      setFromDate(formatDateDMY(start));
      setToDate(formatDateDMY(now));
    } else if (value === "This Month") {
      setFromDate(formatDateDMY(new Date(now.getFullYear(), now.getMonth(), 1)));
      setToDate(formatDateDMY(now));
    }
  };

  const handleGetReport = () => {
    // Hook up your prescription register report fetch here
  };

  return (
    <div className="pr-page">
      <style>{PR_CSS}</style>
      <EmrHeader />

      <div className="pr-body">
        <aside className={`pr-sidebar emr-sidebar-scroll${sidebarCollapsed ? " pr-sidebar--collapsed" : ""}`}>
          <div>
            <div className="pr-module-card">
              {!sidebarCollapsed && (
                <div className="pr-module-info">
                  <div className="pr-module-icon">
                    <Stethoscope size={16} aria-hidden="true" />
                  </div>
                  <div className="pr-module-text">
                    <span className="pr-module-label">MODULE</span>
                    <span className="pr-module-name">EMR</span>
                  </div>
                </div>
              )}
              <button
                type="button"
                className="pr-collapse-btn"
                aria-label="Collapse sidebar"
                onClick={() => setSidebarCollapsed((prev) => !prev)}
              >
                <PanelLeftClose size={14} aria-hidden="true" />
              </button>
            </div>

            {!sidebarCollapsed && <div className="pr-section-label">MENU</div>}

            <nav aria-label="EMR Navigation" className="pr-nav">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                const isHovered = hoveredNav === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.path || `#${item.id}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveNav(item.id);
                      if (item.path) navigate(item.path);
                    }}
                    onMouseEnter={() => setHoveredNav(item.id)}
                    onMouseLeave={() => setHoveredNav(null)}
                    className={`pr-nav-item${isActive ? " pr-nav-item--active" : ""}${isHovered && !isActive ? " pr-nav-item--hover" : ""}`}
                  >
                    <span className={`pr-nav-icon${isActive ? " pr-nav-icon--active" : ""}`}>
                      <Icon size={14} aria-hidden="true" />
                    </span>
                    {!sidebarCollapsed && <span className="pr-nav-text">{item.label}</span>}
                  </a>
                );
              })}
            </nav>

            {!sidebarCollapsed && (
              <div className="pr-reports">
                <button
                  type="button"
                  className="pr-reports-toggle"
                  aria-expanded={reportsOpen}
                  onClick={() => setReportsOpen((prev) => !prev)}
                >
                  <span className="pr-section-label" style={{ padding: 0, margin: 0 }}>REPORTS</span>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`pr-reports-chevron${reportsOpen ? "" : " pr-reports-chevron--closed"}`}
                  />
                </button>

                {reportsOpen && (
                  <nav aria-label="EMR Reports Navigation" className="pr-nav">
                    {REPORT_ITEMS.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeNav === item.id;
                      const isHovered = hoveredNav === item.id;
                      return (
                        <a
                          key={item.id}
                          href={item.path || `#${item.id}`}
                          aria-current={isActive ? "page" : undefined}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveNav(item.id);
                            if (item.path) navigate(item.path);
                          }}
                          onMouseEnter={() => setHoveredNav(item.id)}
                          onMouseLeave={() => setHoveredNav(null)}
                          className={`pr-nav-item${isActive ? " pr-nav-item--active" : ""}${isHovered && !isActive ? " pr-nav-item--hover" : ""}`}
                        >
                          <span className={`pr-nav-icon${isActive ? " pr-nav-icon--active" : ""}`}>
                            <Icon size={14} aria-hidden="true" />
                          </span>
                          {!sidebarCollapsed && (
                            <span className="pr-nav-text" style={isActive ? { fontSize: "12px", lineHeight: "16px", fontWeight: 600 } : undefined}>
                              {item.label}
                            </span>
                          )}
                        </a>
                      );
                    })}
                  </nav>
                )}
              </div>
            )}
          </div>
        </aside>

        <main className={`pr-main emr-sidebar-scroll${sidebarCollapsed ? " pr-main--collapsed" : ""}`}>
          <div className="pr-breadcrumb">
            <div className="pr-breadcrumb-left">
              <span className="pr-breadcrumb-muted">EMR</span>
              <ChevronRight size={12} color="#5B5F64" aria-hidden="true" />
              <span className="pr-breadcrumb-current">Prescription Register</span>
            </div>
            <div className="pr-breadcrumb-date">
              <Calendar size={13} aria-hidden="true" />
              <span>{todayLabel}</span>
            </div>
          </div>

          <div className="pr-page-header">
            <div className="pr-page-title">
              <BarChart3 size={16} aria-hidden="true" />
              <h1>EMR — Prescription Register</h1>
            </div>
            <button type="button" className="pr-print-btn" disabled>
              Print
            </button>
          </div>

          <div className="pr-content">
            <section className="pr-filter-card" aria-label="Report filters">
              <div className="pr-filter-row">
                <label className="pr-field pr-field--range">
                  <span className="pr-field-label">QUICK RANGE</span>
                  <select
                    value={quickRange}
                    onChange={(e) => handleQuickRange(e.target.value)}
                    className="pr-input"
                  >
                    <option>Today</option>
                    <option>Yesterday</option>
                    <option>Last 7 Days</option>
                    <option>This Month</option>
                  </select>
                </label>

                <label className="pr-field pr-field--date">
                  <span className="pr-field-label">FROM DATE</span>
                  <div className="pr-date-wrap">
                    <input
                      type="text"
                      value={fromDate}
                      onChange={(e) => setFromDate(e.target.value)}
                      className="pr-input pr-input--date"
                    />
                    <Calendar size={14} color="#5B5F64" aria-hidden="true" className="pr-date-icon" />
                  </div>
                </label>

                <label className="pr-field pr-field--date">
                  <span className="pr-field-label">TO DATE</span>
                  <div className="pr-date-wrap">
                    <input
                      type="text"
                      value={toDate}
                      onChange={(e) => setToDate(e.target.value)}
                      className="pr-input pr-input--date"
                    />
                    <Calendar size={14} color="#5B5F64" aria-hidden="true" className="pr-date-icon" />
                  </div>
                </label>

                <button type="button" className="pr-submit-btn" onClick={handleGetReport}>
                  Get Report
                </button>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
