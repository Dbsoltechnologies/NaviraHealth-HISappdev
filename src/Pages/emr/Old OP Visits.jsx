import EmrSidebar, { useEmrSidebar } from "./EmrSidebar";
import EmrHeader from "./EmrHeader";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart3,
  Calendar,
  ChevronRight,
  History,
  Monitor,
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

/* Body shell */
.opv-body-shell { display: flex; flex: 1; min-width: 0; }

/* Main workspace */
.opv-main {
  position: fixed;
  top: 68px;
  left: var(--emr-sidebar-width, 224px);
  right: 0;
  bottom: 0;
  overflow-y: auto;
  overflow-x: hidden;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding-bottom: 96px;
  background: var(--surface);
  transition: left 180ms cubic-bezier(0.2, 0, 0, 1);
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
  .fo-topbar, .opv-ip-badge, .opv-submit-btn { display: none; }
  .opv-main { position: static; padding-bottom: 0; }
}
`;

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
  const { collapsed: sidebarCollapsed, setCollapsed: setSidebarCollapsed } = useEmrSidebar();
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

;

  return (
    <div className="opv-page">
      <style>{CSS}</style>

      <EmrHeader />

      {/* Body Shell: Sidebar + Main Content */}
      <div className="opv-body-shell">
        <EmrSidebar />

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
