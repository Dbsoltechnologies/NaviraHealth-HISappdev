import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart3,
  Calendar,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  CreditCard,
  PanelLeftClose,
  Printer,
  RotateCcw,
  Search,
  Stethoscope,
  Users,
} from "lucide-react";
import EmrHeader from "./EmrHeader";
import EmrReportsMenu from "./EmrReportsMenu";

const CSS = `
.ccr-page {
  --primary: #0077be;
  --on-primary: #ffffff;
  --sidebar-bg: #0e335a;
  --sidebar-deep: #092241;
  --on-sidebar: #ffffff;
  --sidebar-muted: #9acbff;
  --surface: #f4f7fa;
  --card: #ffffff;
  --subtle: #eef1f7;
  --text: #181c20;
  --muted: #5b5f64;
  --outline: #dce3ef;
  --outline-strong: #c0c7d2;
  --green: #15803d;
  --headline: "Public Sans", sans-serif;
  --body: "Open Sans", sans-serif;
  min-height: 100vh;
  padding-top: 68px;
  display: flex;
  flex-direction: column;
  background: var(--surface);
  color: var(--text);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
.ccr-page *, .ccr-page *::before, .ccr-page *::after { box-sizing: border-box; }
.ccr-body { display: flex; flex: 1; }
.ccr-sidebar {
  position: fixed; top: 68px; left: 0; bottom: 0; z-index: 4;
  width: 224px; flex-shrink: 0; padding: 12px;
  background: var(--sidebar-bg); color: var(--on-sidebar);
  border-right: 1px solid var(--sidebar-deep);
  overflow-y: auto; overflow-x: hidden;
  transition: width 180ms cubic-bezier(0.2, 0, 0, 1);
  scrollbar-width: thin; scrollbar-color: rgba(154, 203, 255, 0.5) transparent;
}
.ccr-sidebar--collapsed { width: 72px; }
.ccr-module-card {
  display: flex; align-items: center; justify-content: space-between;
  border-radius: 12px; background: var(--sidebar-deep);
  border: 1px solid rgba(255, 255, 255, 0.15); padding: 12px; margin-bottom: 16px;
}
.ccr-sidebar--collapsed .ccr-module-card { justify-content: center; padding: 8px; }
.ccr-module-info { display: flex; align-items: center; gap: 8px; }
.ccr-module-icon {
  width: 36px; height: 36px; border-radius: 8px; background: var(--primary);
  color: var(--on-primary); display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.ccr-module-text, .ccr-label { display: flex; flex-direction: column; }
.ccr-label {
  font-size: 12px; line-height: 14px; letter-spacing: 0.4px; font-weight: 600;
  color: var(--sidebar-muted); text-transform: uppercase; padding: 0 8px; margin-bottom: 8px;
}
.ccr-module-name { font-family: var(--headline); font-size: 14px; line-height: 20px; font-weight: 600; }
.ccr-collapse-btn {
  width: 28px; height: 28px; border-radius: 6px; border: 1px solid rgba(255, 255, 255, 0.2);
  background: transparent; color: var(--sidebar-muted);
  display: flex; align-items: center; justify-content: center; cursor: pointer; flex-shrink: 0;
}
.ccr-sidebar .cr-nav { display: flex; flex-direction: column; gap: 4px; }
.ccr-sidebar .cr-nav-item {
  display: flex; align-items: center; gap: 8px; padding: 8px; border-radius: 8px;
  text-decoration: none; background: transparent; border: 1px solid transparent;
  color: var(--sidebar-muted); transition: background-color 100ms ease-out, color 100ms ease-out;
}
.ccr-sidebar--collapsed .cr-nav-item { justify-content: center; }
.ccr-sidebar .cr-nav-item--active { background: rgba(0, 98, 158, 0.6); border-color: rgba(255, 255, 255, 0.2); color: var(--on-sidebar); }
.ccr-sidebar .cr-nav-item--hover { background: var(--sidebar-deep); color: var(--on-sidebar); }
.ccr-sidebar .cr-nav-icon {
  width: 28px; height: 28px; border-radius: 6px; background: var(--sidebar-deep);
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.ccr-sidebar .cr-nav-icon--active { background: var(--primary); }
.ccr-sidebar .cr-nav-text { font-size: 13px; line-height: 18px; font-weight: 400; }
.ccr-sidebar .cr-nav-item--active .cr-nav-text { font-size: 12px; line-height: 16px; font-weight: 600; }
.ccr-main {
  position: fixed; top: 68px; left: 224px; right: 0; bottom: 0; z-index: 3;
  overflow-y: auto; overflow-x: hidden; background: var(--surface);
  display: flex; flex-direction: column; padding-bottom: 96px; min-width: 0;
  transition: left 180ms cubic-bezier(0.2, 0, 0, 1);
  scrollbar-width: thin; scrollbar-color: rgba(154, 203, 255, 0.5) transparent;
}
.ccr-main--collapsed { left: 72px; }
.ccr-breadcrumb, .ccr-page-header {
  background: var(--card); border-bottom: 1px solid var(--outline);
  padding: 8px 20px; display: flex; align-items: center; justify-content: space-between; gap: 12px;
}
.ccr-page-header { padding: 12px 20px; }
.ccr-breadcrumb-left, .ccr-breadcrumb-date { display: flex; align-items: center; gap: 8px; }
.ccr-breadcrumb-date { gap: 4px; color: var(--muted); font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; }
.ccr-breadcrumb-muted { font-size: 12px; line-height: 16px; color: var(--muted); }
.ccr-breadcrumb-current { font-size: 12px; line-height: 16px; font-weight: 600; }
.ccr-title-wrap { display: flex; align-items: center; gap: 8px; }
.ccr-title-wrap h1 { margin: 0; font-family: var(--headline); font-size: 20px; line-height: 28px; letter-spacing: -0.2px; font-weight: 600; }
.ccr-subtitle { margin: 2px 0 0; font-size: 12px; line-height: 16px; color: var(--muted); }
.ccr-action-btn {
  display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px;
  border-radius: 6px; background: var(--card); color: var(--text); border: 1px solid var(--outline-strong);
  font-family: var(--body); font-size: 12px; line-height: 16px; font-weight: 600; cursor: pointer;
}
.ccr-action-btn:hover:not(:disabled) { background: var(--subtle); }
.ccr-action-btn:disabled { opacity: 0.55; cursor: not-allowed; }
.ccr-content { padding: 16px; display: flex; flex-direction: column; gap: 16px; flex: 1; }
.ccr-filter-card {
  background: var(--card); border: 1px solid var(--outline); border-radius: 12px;
  padding: 20px; box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}
.ccr-filter-row { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px; }
.ccr-field { display: flex; flex-direction: column; gap: 4px; }
.ccr-field--range { width: 200px; }
.ccr-field--date { width: 190px; }
.ccr-field--select { width: 190px; }
.ccr-field--search { width: 220px; }
.ccr-field-label {
  font-size: 12px; line-height: 14px; letter-spacing: 0.4px; font-weight: 600;
  color: var(--muted); text-transform: uppercase;
}
.ccr-input {
  width: 100%; padding: 8px 12px; border-radius: 6px; background: var(--card);
  border: 1px solid var(--outline-strong); font-family: var(--body); font-size: 13px;
  line-height: 18px; color: var(--text); outline: none;
}
.ccr-input:focus { border-color: var(--primary); box-shadow: 0 0 0 1px var(--primary); }
.ccr-input--date { padding-right: 36px; font-variant-numeric: tabular-nums; }
.ccr-date-wrap { position: relative; display: flex; align-items: center; }
.ccr-date-icon { position: absolute; right: 12px; pointer-events: none; }
.ccr-submit-btn {
  padding: 8px 16px; border-radius: 6px; background: var(--green); color: var(--on-primary);
  border: none; font-family: var(--body); font-size: 12px; line-height: 16px;
  font-weight: 600; cursor: pointer; transition: opacity 100ms ease-out;
}
.ccr-submit-btn:hover { opacity: 0.95; }
.ccr-summary-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
.ccr-summary-card {
  background: var(--card); border: 1px solid var(--outline); border-radius: 10px;
  padding: 14px 16px; display: flex; flex-direction: column; gap: 6px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}
.ccr-summary-card span { font-size: 11px; line-height: 14px; letter-spacing: 0.4px; font-weight: 600; color: var(--muted); text-transform: uppercase; }
.ccr-summary-card strong { font-family: var(--headline); font-size: 22px; line-height: 28px; font-weight: 600; font-variant-numeric: tabular-nums; }
.ccr-table-card {
  background: var(--card); border: 1px solid var(--outline); border-radius: 12px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); overflow: hidden;
}
.ccr-table-head { padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px; border-bottom: 1px solid var(--outline); }
.ccr-table-head h2 { margin: 0; font-family: var(--headline); font-size: 15px; line-height: 20px; font-weight: 600; }
.ccr-table-head p { margin: 2px 0 0; font-size: 12px; line-height: 16px; color: var(--muted); }
.ccr-badge { padding: 3px 10px; border-radius: 9999px; background: #e9f1ff; color: var(--primary); font-size: 12px; line-height: 16px; font-weight: 600; white-space: nowrap; }
.ccr-table-wrap { overflow-x: auto; }
.ccr-table-wrap table { width: 100%; border-collapse: collapse; text-align: left; font-size: 13px; line-height: 18px; }
.ccr-table-wrap thead { border-bottom: 1px solid var(--outline); background: #f8fafc; }
.ccr-table-wrap th { padding: 12px; white-space: nowrap; font-size: 12px; line-height: 14px; letter-spacing: 0.4px; font-weight: 600; color: var(--muted); }
.ccr-table-wrap td { padding: 12px; white-space: nowrap; font-variant-numeric: tabular-nums; border-bottom: 1px solid var(--outline); }
.ccr-table-wrap tbody tr:last-child td { border-bottom: none; }
.ccr-table-wrap tbody tr:hover { background: #f8fafc; }
.ccr-sub { font-size: 12px; font-weight: 400; color: var(--muted); }
.ccr-note { display: inline-block; max-width: 260px; white-space: normal; color: var(--muted); }
.ccr-pill { display: inline-flex; padding: 2px 10px; border-radius: 9999px; font-size: 12px; line-height: 18px; font-weight: 600; }
.ccr-empty { padding: 32px 12px !important; text-align: center; color: var(--muted); white-space: normal !important; }
`;

const NAV_ITEMS = [
  { id: "patient-queue", label: "EMR — Patient Queue", icon: Stethoscope, path: "/emr-admin" },
  { id: "patient-search", label: "Patient Search", icon: Search, path: "/emr/patient-search" },
  { id: "cross-consult", label: "Cross Consult Queue", icon: ClipboardList, path: "/emr/cross-consult" },
  { id: "summaries", label: "Summaries to Sign", icon: ClipboardCheck, path: "/emr/summary" },
  { id: "op-billing", label: "OP Billing", icon: CreditCard, path: "/emr/op-billing" },
];

function formatDateISO(value = new Date()) {
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}`;
}

function offsetDateISO(days) {
  const value = new Date();
  value.setDate(value.getDate() + days);
  return formatDateISO(value);
}

function parseDateISO(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || "").trim());
  if (!match) return null;
  const [, year, month, day] = match;
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  return Number.isNaN(date.getTime()) ? null : date.getTime();
}

function displayDate(iso) {
  const parsed = parseDateISO(iso);
  if (parsed === null) return iso || "—";
  const date = new Date(parsed);
  return `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;
}

const PRIORITY_META = {
  Urgent: { bg: "#FEE2E2", text: "#BA1A1A" },
  High: { bg: "#FEF3C7", text: "#92400E" },
  Routine: { bg: "#E0F2FE", text: "#0369A1" },
};

const STATUS_META = {
  Pending: { bg: "#FEF3C7", text: "#92400E" },
  Accepted: { bg: "#E0F2FE", text: "#0369A1" },
  Completed: { bg: "#DCFCE7", text: "#166534" },
  Cancelled: { bg: "#F1F5F9", text: "#475569" },
};

const Pill = ({ label, palette }) => {
  const meta = (palette || STATUS_META)[label] || { bg: "#EEF1F7", text: "#5B5F64" };
  return <span className="ccr-pill" style={{ backgroundColor: meta.bg, color: meta.text }}>{label}</span>;
};

const RECORDS = [
  { id: "ccr-1", requestNo: "CC-1001", date: formatDateISO(), uhid: "MRN-24501", patient: "Arjun Krishnan", ageSex: "54 yrs / M", fromDept: "Cardiology", fromDoctor: "Dr. Kapoor", toDept: "General Medicine", toDoctor: "Dr. Manikandan S", reason: "Breathlessness with hypertension", priority: "Urgent", status: "Pending" },
  { id: "ccr-2", requestNo: "CC-1002", date: formatDateISO(), uhid: "MRN-24507", patient: "Sneha Patil", ageSex: "33 yrs / F", fromDept: "ENT", fromDoctor: "Dr. Nair", toDept: "General Medicine", toDoctor: "Dr. Manikandan S", reason: "Recurrent sinusitis evaluation", priority: "Routine", status: "Pending" },
  { id: "ccr-3", requestNo: "CC-1003", date: formatDateISO(), uhid: "MRN-24503", patient: "Meera Iyer", ageSex: "41 yrs / F", fromDept: "Pediatrics", fromDoctor: "Dr. Kapoor", toDept: "General Medicine", toDoctor: "Dr. Manikandan S", reason: "Fever workup opinion", priority: "High", status: "Accepted" },
  { id: "ccr-4", requestNo: "CC-1004", date: formatDateISO(), uhid: "MRN-24506", patient: "Vikram Rao", ageSex: "62 yrs / M", fromDept: "Cardiology", fromDoctor: "Dr. Kapoor", toDept: "General Medicine", toDoctor: "Dr. Manikandan S", reason: "Cardiac clearance review", priority: "Routine", status: "Completed" },
  { id: "ccr-5", requestNo: "CC-1005", date: offsetDateISO(-1), uhid: "MRN-24508", patient: "Priya Menon", ageSex: "29 yrs / F", fromDept: "Cardiology", fromDoctor: "Dr. Bose", toDept: "General Medicine", toDoctor: "Dr. Manikandan S", reason: "Diabetes co-management", priority: "Routine", status: "Pending" },
  { id: "ccr-6", requestNo: "CC-1006", date: offsetDateISO(-1), uhid: "MRN-24505", patient: "Fatima Khan", ageSex: "37 yrs / F", fromDept: "Dermatology", fromDoctor: "Dr. Bose", toDept: "General Medicine", toDoctor: "Dr. Manikandan S", reason: "Steroid protocol opinion", priority: "Routine", status: "Cancelled" },
  { id: "ccr-7", requestNo: "CC-2001", date: formatDateISO(), uhid: "MRN-24504", patient: "Rohan Verma", ageSex: "46 yrs / M", fromDept: "General Medicine", fromDoctor: "Dr. Manikandan S", toDept: "Orthopaedics", toDoctor: "Dr. Shah", reason: "Knee pain imaging advice", priority: "Routine", status: "Pending" },
  { id: "ccr-8", requestNo: "CC-2002", date: formatDateISO(), uhid: "MRN-24509", patient: "Kiran Desai", ageSex: "58 yrs / M", fromDept: "General Medicine", fromDoctor: "Dr. Manikandan S", toDept: "Cardiology", toDoctor: "Dr. Kapoor", reason: "ECG changes evaluation", priority: "Urgent", status: "Accepted" },
  { id: "ccr-9", requestNo: "CC-2003", date: offsetDateISO(-3), uhid: "MRN-24510", patient: "Sana Mir", ageSex: "8 yrs / F", fromDept: "General Medicine", fromDoctor: "Dr. Manikandan S", toDept: "Pediatrics", toDoctor: "Dr. Nair", reason: "Pediatric dosing review", priority: "Routine", status: "Completed" },
  { id: "ccr-10", requestNo: "CC-2004", date: offsetDateISO(-5), uhid: "MRN-24502", patient: "Aarav Sharma", ageSex: "25 yrs / M", fromDept: "General Medicine", fromDoctor: "Dr. Manikandan S", toDept: "ENT", toDoctor: "Dr. Bose", reason: "Persistent throat pain", priority: "High", status: "Completed" },
];

const DEPARTMENTS = [...new Set(RECORDS.map((r) => r.fromDept))].sort();
const QUICK_RANGES = ["Today", "Yesterday", "Last 7 Days", "This Month", "All"];

function initialFilters() {
  const today = formatDateISO();
  return { quickRange: "Today", fromDate: today, toDate: today, department: "", status: "", query: "" };
}

function applyQuickRange(range, prev) {
  if (range === "Today") return { ...prev, quickRange: range, fromDate: formatDateISO(), toDate: formatDateISO() };
  if (range === "Yesterday") { const d = offsetDateISO(-1); return { ...prev, quickRange: range, fromDate: d, toDate: d }; }
  if (range === "Last 7 Days") return { ...prev, quickRange: range, fromDate: offsetDateISO(-6), toDate: formatDateISO() };
  if (range === "This Month") {
    const now = new Date();
    return { ...prev, quickRange: range, fromDate: formatDateISO(new Date(now.getFullYear(), now.getMonth(), 1)), toDate: formatDateISO(now) };
  }
  return { ...prev, quickRange: range, fromDate: "", toDate: "" };
}

const COLUMNS = ["S.NO", "REQUEST NO", "DATE", "UHID", "PATIENT", "FROM", "TO", "REASON", "PRIORITY", "STATUS"];

export default function CrossConsultations() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("cross-consultations");
  const [hoveredNav, setHoveredNav] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [draft, setDraft] = useState(initialFilters);
  const [applied, setApplied] = useState(initialFilters);

  const todayLabel = useMemo(
    () => new Date().toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short", year: "numeric" }),
    []
  );

  const rows = useMemo(() => {
    const from = parseDateISO(applied.fromDate);
    const to = parseDateISO(applied.toDate);
    const query = applied.query.trim().toLowerCase();
    return RECORDS.filter((row) => {
      const date = parseDateISO(row.date);
      if (from && date !== null && date < from) return false;
      if (to && date !== null && date > to) return false;
      if (applied.quickRange !== "All" && (from || to) && date === null) return false;
      if (query && !["requestNo", "uhid", "patient", "fromDept", "toDept", "fromDoctor", "toDoctor"]
        .some((key) => String(row[key] || "").toLowerCase().includes(query))) return false;
      if (applied.department && row.fromDept !== applied.department && row.toDept !== applied.department) return false;
      if (applied.status && row.status !== applied.status) return false;
      return true;
    });
  }, [applied]);

  const update = (key, value) => setDraft((prev) => ({ ...prev, [key]: value }));
  const handleReset = () => { const fresh = initialFilters(); setDraft(fresh); setApplied(fresh); };

  return (
    <div className="ccr-page">
      <style>{CSS}</style>
      <EmrHeader />

      <div className="ccr-body">
        <aside className={`ccr-sidebar${sidebarCollapsed ? " ccr-sidebar--collapsed" : ""}`}>
          <div>
            <div className="ccr-module-card">
              {!sidebarCollapsed && (
                <div className="ccr-module-info">
                  <div className="ccr-module-icon"><Stethoscope size={16} aria-hidden="true" /></div>
                  <div className="ccr-module-text">
                    <span className="ccr-label" style={{ padding: 0, margin: 0 }}>MODULE</span>
                    <span className="ccr-module-name">EMR</span>
                  </div>
                </div>
              )}
              <button type="button" className="ccr-collapse-btn" aria-label="Collapse sidebar" onClick={() => setSidebarCollapsed((prev) => !prev)}>
                <PanelLeftClose size={14} aria-hidden="true" />
              </button>
            </div>

            {!sidebarCollapsed && <div className="ccr-label">MENU</div>}
            <nav aria-label="EMR Navigation" className="cr-nav">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <a key={item.id} href={item.path || `#${item.id}`} aria-current={isActive ? "page" : undefined}
                    onClick={(e) => { e.preventDefault(); setActiveNav(item.id); if (item.path) navigate(item.path); }}
                    onMouseEnter={() => setHoveredNav(item.id)} onMouseLeave={() => setHoveredNav(null)}
                    className={`cr-nav-item${isActive ? " cr-nav-item--active" : ""}${hoveredNav === item.id && !isActive ? " cr-nav-item--hover" : ""}`}>
                    <span className={`cr-nav-icon${isActive ? " cr-nav-icon--active" : ""}`}><Icon size={14} aria-hidden="true" /></span>
                    {!sidebarCollapsed && <span className="cr-nav-text">{item.label}</span>}
                  </a>
                );
              })}
            </nav>

            <EmrReportsMenu activeNav={activeNav} setActiveNav={setActiveNav} hoveredNav={hoveredNav} setHoveredNav={setHoveredNav} navigate={navigate} />
          </div>
        </aside>

        <main className={`ccr-main${sidebarCollapsed ? " ccr-main--collapsed" : ""}`}>
          <div className="ccr-breadcrumb">
            <div className="ccr-breadcrumb-left">
              <span className="ccr-breadcrumb-muted">EMR</span>
              <ChevronRight size={12} color="#5B5F64" aria-hidden="true" />
              <span className="ccr-breadcrumb-current">Cross Consultations</span>
            </div>
            <div className="ccr-breadcrumb-date"><Calendar size={13} aria-hidden="true" /><span>{todayLabel}</span></div>
          </div>

          <div className="ccr-page-header">
            <div>
              <div className="ccr-title-wrap"><BarChart3 size={16} aria-hidden="true" /><h1>EMR — Cross Consultations</h1></div>
              <p className="ccr-subtitle">Cross-department consultation requests and their outcomes</p>
            </div>
            <button type="button" className="ccr-action-btn" disabled={rows.length === 0} onClick={() => window.print()}>
              <Printer size={14} aria-hidden="true" /> Print
            </button>
          </div>

          <div className="ccr-content">
            <form className="ccr-filter-card" aria-label="Cross Consultations filters" onSubmit={(e) => { e.preventDefault(); setApplied(draft); }}>
              <div className="ccr-filter-row">
                <label className="ccr-field ccr-field--range">
                  <span className="ccr-field-label">QUICK RANGE</span>
                  <select className="ccr-input" value={draft.quickRange} onChange={(e) => setDraft((prev) => applyQuickRange(e.target.value, prev))}>
                    {QUICK_RANGES.map((range) => <option key={range}>{range}</option>)}
                  </select>
                </label>
                <label className="ccr-field ccr-field--date">
                  <span className="ccr-field-label">FROM DATE</span>
                  <div className="ccr-date-wrap">
                    <input type="date" className="ccr-input ccr-input--date" value={draft.fromDate} onChange={(e) => update("fromDate", e.target.value)} />
                  </div>
                </label>
                <label className="ccr-field ccr-field--date">
                  <span className="ccr-field-label">TO DATE</span>
                  <div className="ccr-date-wrap">
                    <input type="date" className="ccr-input ccr-input--date" value={draft.toDate} onChange={(e) => update("toDate", e.target.value)} />
                  </div>
                </label>
                <label className="ccr-field ccr-field--select">
                  <span className="ccr-field-label">DEPARTMENT</span>
                  <select className="ccr-input" value={draft.department} onChange={(e) => update("department", e.target.value)}>
                    <option value="">All departments</option>
                    {DEPARTMENTS.map((dept) => <option key={dept} value={dept}>{dept}</option>)}
                  </select>
                </label>
                <label className="ccr-field ccr-field--select">
                  <span className="ccr-field-label">STATUS</span>
                  <select className="ccr-input" value={draft.status} onChange={(e) => update("status", e.target.value)}>
                    <option value="">All statuses</option>
                    {["Pending", "Accepted", "Completed", "Cancelled"].map((status) => <option key={status} value={status}>{status}</option>)}
                  </select>
                </label>
                <label className="ccr-field ccr-field--search">
                  <span className="ccr-field-label">SEARCH</span>
                  <input type="text" className="ccr-input" placeholder="UHID, patient or ref no." value={draft.query} onChange={(e) => update("query", e.target.value)} />
                </label>
                <button type="submit" className="ccr-submit-btn">Get Report</button>
                <button type="button" className="ccr-action-btn" onClick={handleReset}>
                  <RotateCcw size={13} aria-hidden="true" /> Reset
                </button>
              </div>
            </form>

            <div className="ccr-summary-grid">
              <div className="ccr-summary-card"><span>TOTAL REQUESTS</span><strong>{rows.length}</strong></div>
              <div className="ccr-summary-card"><span>COMPLETED</span><strong>{rows.filter((r) => r.status === "Completed").length}</strong></div>
              <div className="ccr-summary-card"><span>PENDING</span><strong>{rows.filter((r) => r.status === "Pending").length}</strong></div>
            </div>

            <section className="ccr-table-card" aria-label="Cross Consultations results">
              <div className="ccr-table-head">
                <div>
                  <h2>Report results</h2>
                  <p>{applied.quickRange === "All" ? "All dates" : `${displayDate(applied.fromDate)} to ${displayDate(applied.toDate)}`} · {rows.length} records</p>
                </div>
                <span className="ccr-badge">{rows.length} rows</span>
              </div>
              <div className="ccr-table-wrap">
                <table>
                  <thead><tr>{COLUMNS.map((col) => <th key={col} scope="col">{col}</th>)}</tr></thead>
                  <tbody>
                    {rows.map((row, index) => (
                      <tr key={row.id}>
                        <td>{index + 1}</td>
                        <td><strong style={{ color: "#0077be" }}>{row.requestNo}</strong></td>
                        <td>{displayDate(row.date)}</td>
                        <td>{row.uhid}</td>
                        <td><strong>{row.patient}</strong><div className="ccr-sub">{row.ageSex}</div></td>
                        <td><strong>{row.fromDoctor}</strong><div className="ccr-sub">{row.fromDept}</div></td>
                        <td><strong>{row.toDoctor}</strong><div className="ccr-sub">{row.toDept}</div></td>
                        <td><span className="ccr-note">{row.reason}</span></td>
                        <td><Pill label={row.priority} palette={PRIORITY_META} /></td>
                        <td><Pill label={row.status} /></td>
                      </tr>
                    ))}
                    {rows.length === 0 && <tr><td colSpan={COLUMNS.length} className="ccr-empty">No cross consultations found for the selected filters.</td></tr>}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
