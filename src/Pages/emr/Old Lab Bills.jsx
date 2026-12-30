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
  ReceiptText,
  RotateCcw,
  Search,
  Stethoscope,
} from "lucide-react";
import EmrHeader from "./EmrHeader";
import EmrReportsMenu from "./EmrReportsMenu";

const CSS = `
.lb-page {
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
.lb-page *, .lb-page *::before, .lb-page *::after { box-sizing: border-box; }
.lb-body { display: flex; flex: 1; }
.lb-sidebar {
  position: fixed; top: 68px; left: 0; bottom: 0; z-index: 4;
  width: 224px; flex-shrink: 0; padding: 12px;
  background: var(--sidebar-bg); color: var(--on-sidebar);
  border-right: 1px solid var(--sidebar-deep);
  overflow-y: auto; overflow-x: hidden;
  transition: width 180ms cubic-bezier(0.2, 0, 0, 1);
  scrollbar-width: thin; scrollbar-color: rgba(154, 203, 255, 0.5) transparent;
}
.lb-sidebar--collapsed { width: 72px; }
.lb-module-card {
  display: flex; align-items: center; justify-content: space-between;
  border-radius: 12px; background: var(--sidebar-deep);
  border: 1px solid rgba(255, 255, 255, 0.15); padding: 12px; margin-bottom: 16px;
}
.lb-sidebar--collapsed .lb-module-card { justify-content: center; padding: 8px; }
.lb-module-info { display: flex; align-items: center; gap: 8px; }
.lb-module-icon {
  width: 36px; height: 36px; border-radius: 8px; background: var(--primary);
  color: var(--on-primary); display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.lb-module-text, .lb-label { display: flex; flex-direction: column; }
.lb-label {
  font-size: 12px; line-height: 14px; letter-spacing: 0.4px; font-weight: 600;
  color: var(--sidebar-muted); text-transform: uppercase; padding: 0 8px; margin-bottom: 8px;
}
.lb-module-name { font-family: var(--headline); font-size: 14px; line-height: 20px; font-weight: 600; }
.lb-collapse-btn {
  width: 28px; height: 28px; border-radius: 6px; border: 1px solid rgba(255, 255, 255, 0.2);
  background: transparent; color: var(--sidebar-muted);
  display: flex; align-items: center; justify-content: center; cursor: pointer; flex-shrink: 0;
}
.lb-sidebar .cr-nav { display: flex; flex-direction: column; gap: 4px; }
.lb-sidebar .cr-nav-item {
  display: flex; align-items: center; gap: 8px; padding: 8px; border-radius: 8px;
  text-decoration: none; background: transparent; border: 1px solid transparent;
  color: var(--sidebar-muted); transition: background-color 100ms ease-out, color 100ms ease-out;
}
.lb-sidebar--collapsed .cr-nav-item { justify-content: center; }
.lb-sidebar .cr-nav-item--active { background: rgba(0, 98, 158, 0.6); border-color: rgba(255, 255, 255, 0.2); color: var(--on-sidebar); }
.lb-sidebar .cr-nav-item--hover { background: var(--sidebar-deep); color: var(--on-sidebar); }
.lb-sidebar .cr-nav-icon {
  width: 28px; height: 28px; border-radius: 6px; background: var(--sidebar-deep);
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.lb-sidebar .cr-nav-icon--active { background: var(--primary); }
.lb-sidebar .cr-nav-text { font-size: 13px; line-height: 18px; font-weight: 400; }
.lb-sidebar .cr-nav-item--active .cr-nav-text { font-size: 12px; line-height: 16px; font-weight: 600; }
.lb-main {
  position: fixed; top: 68px; left: 224px; right: 0; bottom: 0; z-index: 3;
  overflow-y: auto; overflow-x: hidden; background: var(--surface);
  display: flex; flex-direction: column; padding-bottom: 96px; min-width: 0;
  transition: left 180ms cubic-bezier(0.2, 0, 0, 1);
  scrollbar-width: thin; scrollbar-color: rgba(154, 203, 255, 0.5) transparent;
}
.lb-main--collapsed { left: 72px; }
.lb-breadcrumb, .lb-page-header {
  background: var(--card); border-bottom: 1px solid var(--outline);
  padding: 8px 20px; display: flex; align-items: center; justify-content: space-between; gap: 12px;
}
.lb-page-header { padding: 12px 20px; }
.lb-breadcrumb-left, .lb-breadcrumb-date { display: flex; align-items: center; gap: 8px; }
.lb-breadcrumb-date { gap: 4px; color: var(--muted); font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; }
.lb-breadcrumb-muted { font-size: 12px; line-height: 16px; color: var(--muted); }
.lb-breadcrumb-current { font-size: 12px; line-height: 16px; font-weight: 600; }
.lb-title-wrap { display: flex; align-items: center; gap: 8px; }
.lb-title-wrap h1 { margin: 0; font-family: var(--headline); font-size: 20px; line-height: 28px; letter-spacing: -0.2px; font-weight: 600; }
.lb-subtitle { margin: 2px 0 0; font-size: 12px; line-height: 16px; color: var(--muted); }
.lb-action-btn {
  display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px;
  border-radius: 6px; background: var(--card); color: var(--text); border: 1px solid var(--outline-strong);
  font-family: var(--body); font-size: 12px; line-height: 16px; font-weight: 600; cursor: pointer;
}
.lb-action-btn:hover:not(:disabled) { background: var(--subtle); }
.lb-action-btn:disabled { opacity: 0.55; cursor: not-allowed; }
.lb-content { padding: 16px; display: flex; flex-direction: column; gap: 16px; flex: 1; }
.lb-filter-card {
  background: var(--card); border: 1px solid var(--outline); border-radius: 12px;
  padding: 20px; box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}
.lb-filter-row { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px; }
.lb-field { display: flex; flex-direction: column; gap: 4px; }
.lb-field--range { width: 200px; }
.lb-field--date { width: 190px; }
.lb-field--select { width: 190px; }
.lb-field--search { width: 220px; }
.lb-field-label {
  font-size: 12px; line-height: 14px; letter-spacing: 0.4px; font-weight: 600;
  color: var(--muted); text-transform: uppercase;
}
.lb-input {
  width: 100%; padding: 8px 12px; border-radius: 6px; background: var(--card);
  border: 1px solid var(--outline-strong); font-family: var(--body); font-size: 13px;
  line-height: 18px; color: var(--text); outline: none;
}
.lb-input:focus { border-color: var(--primary); box-shadow: 0 0 0 1px var(--primary); }
.lb-input--date { padding-right: 36px; font-variant-numeric: tabular-nums; }
.lb-date-wrap { position: relative; display: flex; align-items: center; }
.lb-date-icon { position: absolute; right: 12px; pointer-events: none; }
.lb-submit-btn {
  padding: 8px 16px; border-radius: 6px; background: var(--green); color: var(--on-primary);
  border: none; font-family: var(--body); font-size: 12px; line-height: 16px;
  font-weight: 600; cursor: pointer; transition: opacity 100ms ease-out;
}
.lb-submit-btn:hover { opacity: 0.95; }
.lb-summary-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
.lb-summary-card {
  background: var(--card); border: 1px solid var(--outline); border-radius: 10px;
  padding: 14px 16px; display: flex; flex-direction: column; gap: 6px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}
.lb-summary-card span { font-size: 11px; line-height: 14px; letter-spacing: 0.4px; font-weight: 600; color: var(--muted); text-transform: uppercase; }
.lb-summary-card strong { font-family: var(--headline); font-size: 22px; line-height: 28px; font-weight: 600; font-variant-numeric: tabular-nums; }
.lb-table-card {
  background: var(--card); border: 1px solid var(--outline); border-radius: 12px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); overflow: hidden;
}
.lb-table-head { padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px; border-bottom: 1px solid var(--outline); }
.lb-table-head h2 { margin: 0; font-family: var(--headline); font-size: 15px; line-height: 20px; font-weight: 600; }
.lb-table-head p { margin: 2px 0 0; font-size: 12px; line-height: 16px; color: var(--muted); }
.lb-badge { padding: 3px 10px; border-radius: 9999px; background: #e9f1ff; color: var(--primary); font-size: 12px; line-height: 16px; font-weight: 600; white-space: nowrap; }
.lb-table-wrap { overflow-x: auto; }
.lb-table-wrap table { width: 100%; border-collapse: collapse; text-align: left; font-size: 13px; line-height: 18px; }
.lb-table-wrap thead { border-bottom: 1px solid var(--outline); background: #f8fafc; }
.lb-table-wrap th { padding: 12px; white-space: nowrap; font-size: 12px; line-height: 14px; letter-spacing: 0.4px; font-weight: 600; color: var(--muted); }
.lb-table-wrap td { padding: 12px; white-space: nowrap; font-variant-numeric: tabular-nums; border-bottom: 1px solid var(--outline); }
.lb-table-wrap tbody tr:last-child td { border-bottom: none; }
.lb-table-wrap tbody tr:hover { background: #f8fafc; }
.lb-sub { font-size: 12px; font-weight: 400; color: var(--muted); }
.lb-note { display: inline-block; max-width: 240px; white-space: normal; color: var(--muted); }
.lb-due { color: #ba1a1a; }
.lb-pill { display: inline-flex; padding: 2px 10px; border-radius: 9999px; font-size: 12px; line-height: 18px; font-weight: 600; }
.lb-empty { padding: 32px 12px !important; text-align: center; color: var(--muted); white-space: normal !important; }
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

const formatCurrency = (amount) => `₹${Number(amount || 0).toLocaleString("en-IN")}`;

const PAYMENT_META = {
  Paid: { bg: "#DCFCE7", text: "#166534" },
  Partial: { bg: "#FEF3C7", text: "#92400E" },
  Unpaid: { bg: "#FEE2E2", text: "#BA1A1A" },
};

const RECORDS = [
  { id: "lb-1", billNo: "OLD-LB-20841", date: formatDateISO(), oldUhId: "HIS-00412", patient: "Karthik Raja", ageSex: "45 yrs / M", orderingDoctor: "Dr. Manikandan S", lab: "Navira Diagnostics", tests: "CBC, RBS, Lipid Profile", total: 820, paid: 820, balance: 0, status: "Paid" },
  { id: "lb-2", billNo: "OLD-LB-20840", date: formatDateISO(), oldUhId: "HIS-00389", patient: "Lakshmi Narayanan", ageSex: "42 yrs / F", orderingDoctor: "Dr. Manikandan S", lab: "Navira Diagnostics", tests: "HbA1c, Urine Routine", total: 650, paid: 650, balance: 0, status: "Paid" },
  { id: "lb-3", billNo: "OLD-LB-20839", date: formatDateISO(), oldUhId: "HIS-00274", patient: "Revathi Devi", ageSex: "51 yrs / F", orderingDoctor: "Dr. Kapoor", lab: "Central Clinical Lab", tests: "ECG, Troponin I", total: 1100, paid: 600, balance: 500, status: "Partial" },
  { id: "lb-4", billNo: "OLD-LB-20838", date: offsetDateISO(-1), oldUhId: "HIS-00501", patient: "Arun Kumar", ageSex: "36 yrs / M", orderingDoctor: "Dr. Shah", lab: "Navira Diagnostics", tests: "X-Ray L-Spine", total: 700, paid: 700, balance: 0, status: "Paid" },
  { id: "lb-5", billNo: "OLD-LB-20837", date: offsetDateISO(-1), oldUhId: "HIS-00633", patient: "Senthil Vel", ageSex: "29 yrs / M", orderingDoctor: "Dr. Nair", lab: "Central Clinical Lab", tests: "Nasal Swab, CBC", total: 540, paid: 0, balance: 540, status: "Unpaid" },
  { id: "lb-6", billNo: "OLD-LB-20836", date: offsetDateISO(-2), oldUhId: "HIS-00198", patient: "Divya Bharathi", ageSex: "27 yrs / F", orderingDoctor: "Dr. Bose", lab: "Navira Diagnostics", tests: "Skin Scraping, KOH", total: 350, paid: 350, balance: 0, status: "Paid" },
  { id: "lb-7", billNo: "OLD-LB-20835", date: offsetDateISO(-3), oldUhId: "HIS-00570", patient: "Muthukumar", ageSex: "63 yrs / M", orderingDoctor: "Dr. Manikandan S", lab: "Central Clinical Lab", tests: "Chest X-Ray, Sputum AFB", total: 680, paid: 400, balance: 280, status: "Partial" },
  { id: "lb-8", billNo: "OLD-LB-20834", date: offsetDateISO(-4), oldUhId: "HIS-00445", patient: "Baby Kavya", ageSex: "2 yrs / F", orderingDoctor: "Dr. Nair", lab: "Navira Diagnostics", tests: "CBC, CRP", total: 420, paid: 420, balance: 0, status: "Paid" },
  { id: "lb-9", billNo: "OLD-LB-20833", date: offsetDateISO(-6), oldUhId: "HIS-00312", patient: "Ganesan", ageSex: "57 yrs / M", orderingDoctor: "Dr. Shah", lab: "Central Clinical Lab", tests: "MRI Right Knee", total: 3200, paid: 3200, balance: 0, status: "Paid" },
  { id: "lb-10", billNo: "OLD-LB-20832", date: offsetDateISO(-8), oldUhId: "HIS-00620", patient: "Kavitha Rani", ageSex: "34 yrs / F", orderingDoctor: "Dr. Kapoor", lab: "Navira Diagnostics", tests: "Thyroid Profile, Vitamin D", total: 1250, paid: 1250, balance: 0, status: "Paid" },
];

const LABS = [...new Set(RECORDS.map((r) => r.lab))].sort();
const QUICK_RANGES = ["Today", "Yesterday", "Last 7 Days", "This Month", "All"];

function initialFilters() {
  const today = formatDateISO();
  return { quickRange: "Today", fromDate: today, toDate: today, lab: "", status: "", query: "" };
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

const COLUMNS = ["S.NO", "OLD BILL NO", "DATE", "OLD UHID", "PATIENT", "ORDERING DOCTOR", "TESTS", "LAB", "TOTAL", "PAID", "BALANCE", "PAYMENT"];

export default function OldHisLabBills() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("old-his-lab-bills");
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
      if (query && !["billNo", "oldUhId", "patient", "tests", "lab", "orderingDoctor"]
        .some((key) => String(row[key] || "").toLowerCase().includes(query))) return false;
      if (applied.lab && row.lab !== applied.lab) return false;
      if (applied.status && row.status !== applied.status) return false;
      return true;
    });
  }, [applied]);

  const update = (key, value) => setDraft((prev) => ({ ...prev, [key]: value }));
  const handleReset = () => { const fresh = initialFilters(); setDraft(fresh); setApplied(fresh); };

  return (
    <div className="lb-page">
      <style>{CSS}</style>
      <EmrHeader />

      <div className="lb-body">
        <aside className={`lb-sidebar${sidebarCollapsed ? " lb-sidebar--collapsed" : ""}`}>
          <div>
            <div className="lb-module-card">
              {!sidebarCollapsed && (
                <div className="lb-module-info">
                  <div className="lb-module-icon"><Stethoscope size={16} aria-hidden="true" /></div>
                  <div className="lb-module-text">
                    <span className="lb-label" style={{ padding: 0, margin: 0 }}>MODULE</span>
                    <span className="lb-module-name">EMR</span>
                  </div>
                </div>
              )}
              <button type="button" className="lb-collapse-btn" aria-label="Collapse sidebar" onClick={() => setSidebarCollapsed((prev) => !prev)}>
                <PanelLeftClose size={14} aria-hidden="true" />
              </button>
            </div>

            {!sidebarCollapsed && <div className="lb-label">MENU</div>}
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

        <main className={`lb-main${sidebarCollapsed ? " lb-main--collapsed" : ""}`}>
          <div className="lb-breadcrumb">
            <div className="lb-breadcrumb-left">
              <span className="lb-breadcrumb-muted">EMR</span>
              <ChevronRight size={12} color="#5B5F64" aria-hidden="true" />
              <span className="lb-breadcrumb-current">Old HIS — Lab Bills</span>
            </div>
            <div className="lb-breadcrumb-date"><Calendar size={13} aria-hidden="true" /><span>{todayLabel}</span></div>
          </div>

          <div className="lb-page-header">
            <div>
              <div className="lb-title-wrap"><ReceiptText size={16} aria-hidden="true" /><h1>EMR — Old HIS — Lab Bills</h1></div>
              <p className="lb-subtitle">Laboratory bills migrated from the legacy HIS</p>
            </div>
            <button type="button" className="lb-action-btn" disabled={rows.length === 0} onClick={() => window.print()}>
              <Printer size={14} aria-hidden="true" /> Print
            </button>
          </div>

          <div className="lb-content">
            <form className="lb-filter-card" aria-label="Old HIS Lab Bills filters" onSubmit={(e) => { e.preventDefault(); setApplied(draft); }}>
              <div className="lb-filter-row">
                <label className="lb-field lb-field--range">
                  <span className="lb-field-label">QUICK RANGE</span>
                  <select className="lb-input" value={draft.quickRange} onChange={(e) => setDraft((prev) => applyQuickRange(e.target.value, prev))}>
                    {QUICK_RANGES.map((range) => <option key={range}>{range}</option>)}
                  </select>
                </label>
                <label className="lb-field lb-field--date">
                  <span className="lb-field-label">FROM DATE</span>
                  <div className="lb-date-wrap">
                    <input type="date" className="lb-input lb-input--date" value={draft.fromDate} onChange={(e) => update("fromDate", e.target.value)} />
                  </div>
                </label>
                <label className="lb-field lb-field--date">
                  <span className="lb-field-label">TO DATE</span>
                  <div className="lb-date-wrap">
                    <input type="date" className="lb-input lb-input--date" value={draft.toDate} onChange={(e) => update("toDate", e.target.value)} />
                  </div>
                </label>
                <label className="lb-field lb-field--select">
                  <span className="lb-field-label">LAB</span>
                  <select className="lb-input" value={draft.lab} onChange={(e) => update("lab", e.target.value)}>
                    <option value="">All labs</option>
                    {LABS.map((lab) => <option key={lab} value={lab}>{lab}</option>)}
                  </select>
                </label>
                <label className="lb-field lb-field--select">
                  <span className="lb-field-label">PAYMENT STATUS</span>
                  <select className="lb-input" value={draft.status} onChange={(e) => update("status", e.target.value)}>
                    <option value="">All payments</option>
                    {["Paid", "Partial", "Unpaid"].map((status) => <option key={status} value={status}>{status}</option>)}
                  </select>
                </label>
                <label className="lb-field lb-field--search">
                  <span className="lb-field-label">SEARCH</span>
                  <input type="text" className="lb-input" placeholder="Old UHID, patient or bill no." value={draft.query} onChange={(e) => update("query", e.target.value)} />
                </label>
                <button type="submit" className="lb-submit-btn">Get Report</button>
                <button type="button" className="lb-action-btn" onClick={handleReset}>
                  <RotateCcw size={13} aria-hidden="true" /> Reset
                </button>
              </div>
            </form>

            <div className="lb-summary-grid">
              <div className="lb-summary-card"><span>TOTAL BILLS</span><strong>{rows.length}</strong></div>
              <div className="lb-summary-card"><span>BILLED AMOUNT</span><strong>{formatCurrency(rows.reduce((sum, r) => sum + r.total, 0))}</strong></div>
              <div className="lb-summary-card"><span>OUTSTANDING</span><strong>{formatCurrency(rows.reduce((sum, r) => sum + r.balance, 0))}</strong></div>
            </div>

            <section className="lb-table-card" aria-label="Old HIS Lab Bills results">
              <div className="lb-table-head">
                <div>
                  <h2>Report results</h2>
                  <p>{applied.quickRange === "All" ? "All dates" : `${displayDate(applied.fromDate)} to ${displayDate(applied.toDate)}`} · {rows.length} records</p>
                </div>
                <span className="lb-badge">{rows.length} rows</span>
              </div>
              <div className="lb-table-wrap">
                <table>
                  <thead><tr>{COLUMNS.map((col) => <th key={col} scope="col">{col}</th>)}</tr></thead>
                  <tbody>
                    {rows.map((row, index) => (
                      <tr key={row.id}>
                        <td>{index + 1}</td>
                        <td><strong style={{ color: "#0077be" }}>{row.billNo}</strong></td>
                        <td>{displayDate(row.date)}</td>
                        <td>{row.oldUhId}</td>
                        <td><strong>{row.patient}</strong><div className="lb-sub">{row.ageSex}</div></td>
                        <td>{row.orderingDoctor}</td>
                        <td><span className="lb-note">{row.tests}</span></td>
                        <td>{row.lab}</td>
                        <td>{formatCurrency(row.total)}</td>
                        <td>{formatCurrency(row.paid)}</td>
                        <td><strong className={row.balance > 0 ? "lb-due" : undefined}>{formatCurrency(row.balance)}</strong></td>
                        <td>
                          <span className="lb-pill" style={{ backgroundColor: PAYMENT_META[row.status].bg, color: PAYMENT_META[row.status].text }}>
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {rows.length === 0 && <tr><td colSpan={COLUMNS.length} className="lb-empty">No old HIS lab bills found for the selected filters.</td></tr>}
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
