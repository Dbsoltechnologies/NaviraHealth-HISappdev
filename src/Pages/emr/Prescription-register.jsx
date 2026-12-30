import EmrSidebar, { useEmrSidebar } from "./EmrSidebar";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart3,
  Calendar,
  ChevronRight,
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

function formatDateISO(value = new Date()) {
  const day = String(value.getDate()).padStart(2, "0");
  const month = String(value.getMonth() + 1).padStart(2, "0");
  return `${value.getFullYear()}-${month}-${day}`;
}

export default function PrescriptionRegister() {
  const navigate = useNavigate();
  const [reportsOpen, setReportsOpen] = useState(true);
  const { collapsed: sidebarCollapsed, setCollapsed: setSidebarCollapsed } = useEmrSidebar();

  const [quickRange, setQuickRange] = useState("Today");
  const [fromDate, setFromDate] = useState(formatDateISO);
  const [toDate, setToDate] = useState(formatDateISO);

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
      const today = formatDateISO(now);
      setFromDate(today);
      setToDate(today);
    } else if (value === "Yesterday") {
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      const date = formatDateISO(yesterday);
      setFromDate(date);
      setToDate(date);
    } else if (value === "Last 7 Days") {
      const start = new Date(now);
      start.setDate(start.getDate() - 6);
      setFromDate(formatDateISO(start));
      setToDate(formatDateISO(now));
    } else if (value === "This Month") {
      setFromDate(formatDateISO(new Date(now.getFullYear(), now.getMonth(), 1)));
      setToDate(formatDateISO(now));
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
        <EmrSidebar />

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
                      type="date"
                      value={fromDate}
                      onChange={(e) => setFromDate(e.target.value)}
                      className="pr-input pr-input--date"
                    />
                  </div>
                </label>

                <label className="pr-field pr-field--date">
                  <span className="pr-field-label">TO DATE</span>
                  <div className="pr-date-wrap">
                    <input
                      type="date"
                      value={toDate}
                      onChange={(e) => setToDate(e.target.value)}
                      className="pr-input pr-input--date"
                    />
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
