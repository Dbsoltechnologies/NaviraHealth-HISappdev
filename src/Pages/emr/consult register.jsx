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

.cr-page {
  --primary: #0077BE;
  --on-primary: #FFFFFF;
  --primary-dark: #00629E;
  --primary-tint: #E9F1FF;
  --on-primary-tint: #004A79;
  --sidebar-bg: #0E335A;
  --sidebar-bg-deep: #092241;
  --on-sidebar: #FFFFFF;
  --sidebar-muted: #9ACBFF;
  --surface: #F4F7FA;
  --surface-card: #FFFFFF;
  --surface-subtle: #EEF1F7;
  --on-surface: #181C20;
  --on-surface-muted: #5B5F64;
  --outline: #DCE3EF;
  --outline-strong: #C0C7D2;
  --completed-badge: #15803D;
  --action-green: #15803D;
  --on-action-green: #FFFFFF;
  --headline: "Public Sans", sans-serif;
  --body: "Open Sans", sans-serif;
  --label: "Open Sans", sans-serif;
  --mono: "Spline Sans Mono", monospace;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--surface);
  color: var(--on-surface);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
.cr-page *, .cr-page *::before, .cr-page *::after { box-sizing: border-box; }
.cr-page button, .cr-page input, .cr-page select { font-family: inherit; }

/* Typography tokens */
.cr-t-headline-lg { font-family: var(--headline); font-size: 20px; line-height: 28px; letter-spacing: -0.2px; font-weight: 600; }
.cr-t-headline-md { font-family: var(--headline); font-size: 16px; line-height: 24px; font-weight: 600; }
.cr-t-title-sm { font-family: var(--headline); font-size: 14px; line-height: 20px; font-weight: 600; }
.cr-t-body-md { font-family: var(--body); font-size: 13px; line-height: 18px; font-weight: 400; }
.cr-t-body-sm { font-family: var(--body); font-size: 12px; line-height: 16px; font-weight: 400; }
.cr-t-label-lg { font-family: var(--label); font-size: 13px; line-height: 18px; font-weight: 600; }
.cr-t-label-md { font-family: var(--label); font-size: 12px; line-height: 16px; font-weight: 600; }
.cr-t-label-sm { font-family: var(--label); font-size: 12px; line-height: 14px; letter-spacing: 0.4px; font-weight: 600; }
.cr-t-mono-sm { font-family: var(--mono); font-size: 12px; line-height: 16px; font-weight: 500; }
.cr-uppercase { text-transform: uppercase; }
.cr-tabular { font-variant-numeric: tabular-nums; }

/* Global top header */
.cr-topbar {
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
.cr-topbar-left, .cr-topbar-right { display: flex; align-items: center; gap: 8px; }
.cr-brand-mark {
  width: 32px; height: 32px; flex-shrink: 0; border-radius: 6px;
  background: var(--surface-card); color: var(--primary);
  display: flex; align-items: center; justify-content: center;
}
.cr-brand-text { display: flex; flex-direction: column; }
.cr-brand-text .cr-t-body-sm { color: var(--on-primary); }
.cr-divider { width: 1px; height: 28px; margin: 0 4px; background: var(--primary-dark); }
.cr-branch-btn {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 4px 12px; border-radius: 6px;
  background: var(--primary-dark); color: var(--on-primary);
  border: 1px solid rgba(255, 255, 255, 0.2);
  cursor: pointer;
  transition: opacity 100ms ease-out;
}
.cr-branch-btn:hover { opacity: 0.95; }
.cr-apps-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 8px 12px; border-radius: 6px;
  background: var(--surface-card); color: var(--primary); border: none;
  cursor: pointer;
  transition: background-color 100ms ease-out;
}
.cr-apps-btn:hover { background: var(--primary-tint); }
.cr-home-btn {
  width: 36px; height: 36px; border-radius: 6px;
  display: inline-flex; align-items: center; justify-content: center;
  background: var(--primary-dark); color: var(--on-primary);
  border: 1px solid rgba(255, 255, 255, 0.25);
  cursor: pointer;
  transition: opacity 100ms ease-out;
}
.cr-home-btn:hover { opacity: 0.9; }
.cr-user-btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 4px 12px; border-radius: 6px;
  background: var(--primary-dark); color: var(--on-primary);
  border: 1px solid rgba(255, 255, 255, 0.25);
  cursor: pointer;
}
.cr-user-avatar {
  width: 28px; height: 28px; flex-shrink: 0; border-radius: 9999px;
  background: var(--primary);
  display: flex; align-items: center; justify-content: center;
}
.cr-user-text { display: flex; flex-direction: column; text-align: left; line-height: 1.25; }
.cr-user-text .cr-t-body-sm { color: var(--on-primary); }
.cr-logo-chip {
  flex-shrink: 0;
  display: inline-flex; align-items: center; gap: 4px;
  padding: 4px 12px; border-radius: 6px;
  background: var(--surface-card); color: var(--primary);
}
.cr-logo-chip .cr-t-label-sm { font-family: var(--headline); }

/* Body shell */
.cr-body-shell { display: flex; flex: 1; min-width: 0; }
.cr-sidebar {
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
.cr-sidebar--collapsed { width: 72px; }
.cr-module-card {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px; margin-bottom: 16px;
  border-radius: 12px;
  background: var(--sidebar-bg-deep);
  border: 1px solid rgba(255, 255, 255, 0.15);
}
.cr-sidebar--collapsed .cr-module-card { justify-content: center; padding: 8px; }
.cr-module-info { display: flex; align-items: center; gap: 8px; }
.cr-module-icon {
  width: 36px; height: 36px; flex-shrink: 0; border-radius: 6px;
  background: var(--primary); color: var(--on-primary);
  display: flex; align-items: center; justify-content: center;
}
.cr-module-meta { display: flex; flex-direction: column; }
.cr-module-meta .cr-t-label-sm { color: var(--sidebar-muted); }
.cr-module-name { font-family: var(--headline); font-size: 14px; line-height: 20px; font-weight: 600; color: var(--on-sidebar); }
.cr-collapse-btn {
  width: 28px; height: 28px; flex-shrink: 0;
  display: inline-flex; align-items: center; justify-content: center;
  border-radius: 4px; border: 1px solid rgba(255, 255, 255, 0.2);
  background: transparent; color: var(--sidebar-muted);
  cursor: pointer;
}
.cr-collapse-btn:hover { color: var(--on-sidebar); }
.cr-sidebar--collapsed .cr-collapse-btn { display: none; }
.cr-menu-caption {
  display: block;
  padding: 0 8px;
  margin-bottom: 8px;
  color: var(--sidebar-muted);
}
.cr-sidebar--collapsed .cr-menu-caption { display: none; }
.cr-nav { display: flex; flex-direction: column; gap: 4px; }
.cr-nav-item {
  display: flex; align-items: center; gap: 8px;
  padding: 8px; border-radius: 6px;
  text-decoration: none;
  background: transparent;
  border: 1px solid transparent;
  color: var(--sidebar-muted);
  transition: background-color 100ms ease-out, color 100ms ease-out;
}
.cr-sidebar--collapsed .cr-nav-item { justify-content: center; }
.cr-nav-item:hover:not(.cr-nav-item--active) { background: var(--sidebar-bg-deep); color: var(--on-sidebar); }
.cr-nav-item--active {
  background: rgba(0, 98, 158, 0.6);
  border-color: rgba(255, 255, 255, 0.2);
  color: var(--on-sidebar);
}
.cr-nav-icon {
  width: 28px; height: 28px; flex-shrink: 0;
  border-radius: 4px;
  background: var(--sidebar-bg-deep);
  display: flex; align-items: center; justify-content: center;
}
.cr-nav-icon--active { background: var(--completed-badge); }
.cr-nav-label { font-family: var(--body); font-size: 13px; line-height: 18px; font-weight: 400; }
.cr-nav-item--active .cr-nav-label { font-size: 12px; line-height: 16px; font-weight: 600; }
.cr-sidebar--collapsed .cr-nav-label { display: none; }
.cr-reports-section {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
}
.cr-reports-toggle {
  width: 100%;
  display: flex; align-items: center; justify-content: space-between;
  padding: 4px 8px;
  margin-bottom: 4px;
  background: transparent;
  border: none;
  color: var(--sidebar-muted);
  cursor: pointer;
}
.cr-sidebar--collapsed .cr-reports-toggle span,
.cr-sidebar--collapsed .cr-reports-toggle svg { display: none; }
.cr-reports-toggle:hover { color: var(--on-sidebar); }
.cr-reports-toggle svg { transition: transform 180ms ease-out; }
.cr-reports-toggle[aria-expanded="false"] svg { transform: rotate(-90deg); }

/* Main workspace */
.cr-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding-bottom: 96px;
  background: var(--surface);
}
.cr-breadcrumb, .cr-page-header {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 8px 20px;
  background: var(--surface-card);
  border-bottom: 1px solid var(--outline);
}
.cr-page-header { padding: 12px 20px; }
.cr-breadcrumb-left, .cr-breadcrumb-date { display: flex; align-items: center; gap: 8px; }
.cr-breadcrumb-date { gap: 4px; color: var(--on-surface-muted); }
.cr-breadcrumb-muted { font-family: var(--body); font-size: 12px; line-height: 16px; color: var(--on-surface-muted); }
.cr-breadcrumb-current { font-family: var(--label); font-size: 12px; line-height: 16px; font-weight: 600; color: var(--on-surface); }
.cr-page-header-title { display: flex; align-items: center; gap: 8px; }
.cr-page-header-title h1 { margin: 0; }
.cr-page-header-actions { display: flex; align-items: center; gap: 8px; }
.cr-secondary-btn {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 4px 16px; border-radius: 6px;
  background: var(--surface-card); color: var(--on-surface);
  border: 1px solid var(--outline-strong);
  cursor: pointer;
  transition: background-color 100ms ease-out;
}
.cr-secondary-btn:hover { background: var(--surface-subtle); }

/* Screen content */
.cr-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
}
.cr-filter-card, .cr-results-card {
  background: var(--surface-card);
  border: 1px solid var(--outline);
  border-radius: 12px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}
.cr-filter-card { padding: 20px; }
.cr-filter-row { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px; }
.cr-field { display: flex; flex-direction: column; gap: 4px; }
.cr-field--range { width: 224px; }
.cr-field--date { width: 208px; }
.cr-field-label { color: var(--on-surface-muted); }
.cr-input {
  width: 100%;
  padding: 8px 12px;
  border-radius: 6px;
  background: var(--surface-card);
  border: 1px solid var(--outline-strong);
  font-family: var(--body);
  font-size: 13px;
  line-height: 18px;
  color: var(--on-surface);
  outline: none;
}
.cr-input:focus { border-color: var(--primary); box-shadow: 0 0 0 1px var(--primary); }
.cr-input--date { padding-right: 36px; }
.cr-date-wrap { position: relative; display: flex; align-items: center; }
.cr-date-icon { position: absolute; right: 12px; color: var(--on-surface-muted); pointer-events: none; }
.cr-submit-btn {
  padding: 8px 16px;
  border-radius: 6px;
  background: var(--action-green);
  color: var(--on-action-green);
  border: none;
  cursor: pointer;
  transition: opacity 100ms ease-out;
}
.cr-submit-btn:hover { opacity: 0.95; }

/* Results card */
.cr-results-card { overflow: hidden; }
.cr-results-toolbar {
  padding: 8px 16px 0;
  border-bottom: 1px solid var(--outline);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.cr-results-toolbar-left { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.cr-tabs { display: flex; align-items: center; gap: 8px; }
.cr-tab {
  padding: 8px 12px;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--on-surface-muted);
  cursor: pointer;
}
.cr-tab:hover { color: var(--on-surface); }
.cr-tab--active { border-bottom-color: var(--primary); color: var(--primary); }
.cr-group-by { display: flex; align-items: center; gap: 8px; padding-bottom: 4px; }
.cr-group-by-label { color: var(--on-surface-muted); }
.cr-small-select, .cr-small-input {
  padding: 4px 12px;
  border-radius: 6px;
  background: var(--surface-card);
  border: 1px solid var(--outline-strong);
  font-family: var(--body);
  font-size: 12px;
  line-height: 16px;
  color: var(--on-surface);
  outline: none;
}
.cr-small-select:focus, .cr-small-input:focus { border-color: var(--primary); box-shadow: 0 0 0 1px var(--primary); }
.cr-small-input::placeholder { color: var(--on-surface-muted); }
.cr-result-count { color: var(--on-surface); padding-bottom: 4px; }
.cr-inline-filters {
  padding: 12px 16px;
  border-bottom: 1px solid var(--outline);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.cr-inline-filters .cr-small-input,
.cr-inline-filters .cr-small-select { width: 144px; }

/* Tables */
.cr-table-wrap { overflow-x: auto; }
.cr-table { width: 100%; border-collapse: collapse; text-align: left; }
.cr-table thead tr { background: var(--surface-subtle); border-bottom: 1px solid var(--outline); }
.cr-table th span { color: var(--on-surface-muted); }
.cr-table tbody tr { border-bottom: 1px solid var(--outline); transition: background-color 100ms ease-out; }
.cr-table tbody tr:last-child { border-bottom: none; }
.cr-table tbody tr:hover { background: var(--surface); }
.cr-table th, .cr-table td { white-space: nowrap; }
.cr-table--summary th, .cr-table--summary td { padding: 8px 16px; }
.cr-table--summary td { padding-top: 12px; padding-bottom: 12px; }
.cr-table--summary th:first-child { width: 64px; }
.cr-table--summary .cr-align-right { text-align: right; }
.cr-table--details th { padding: 8px 12px; }
.cr-table--details td { padding: 12px; }
.cr-muted { color: var(--on-surface-muted); }
.cr-empty-row { padding: 24px 16px !important; text-align: center; color: var(--on-surface-muted); }

/* Floating IP badge */
.cr-ip-badge {
  position: fixed;
  right: 20px;
  bottom: 16px;
  z-index: 20;
  display: inline-flex; align-items: center; gap: 8px;
  padding: 4px 12px;
  border-radius: 9999px;
  background: var(--surface-card);
  border: 1px solid var(--outline);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
}
.cr-ip-badge .cr-t-mono-sm { color: var(--on-surface); }

@media print {
  .cr-topbar, .cr-sidebar, .cr-ip-badge, .cr-submit-btn, .cr-inline-filters { display: none; }
  .cr-main { padding-bottom: 0; }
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

const QUICK_RANGES = ["Custom", "Today", "Yesterday", "Last 7 Days", "This Month"];
const GROUP_BY_OPTIONS = ["Visit Date", "Doctor", "Department"];
const DOCTOR_OPTIONS = ["Doctor: All", "SURYA NARAYANAN R", "Dr. MANIKANDAN S"];
const REFERENCE_DATE = new Date(2026, 11, 30);
const BREADCRUMB_DATE = "Wed, 30 Dec, 2026";
const INITIAL_FROM = "11-11-2026";
const INITIAL_TO = "30-12-2026";

const SUMMARY_ROWS = [
  { visitDate: "25/12/2026", records: 1 },
  { visitDate: "24/12/2026", records: 3 },
  { visitDate: "22/12/2026", records: 3 },
  { visitDate: "21/12/2026", records: 1 },
];

const DETAIL_ROWS = [
  {
    visitDate: "25/12/2026", visitNo: "OP-20261225-0001", uhid: "PH000159", patient: "Mrs. SASIKALA",
    gender: "Female", age: "57", doctor: "SURYA NARAYANAN R", department: "GENERAL MEDICINE",
    visitType: "Old", complaint: "T2DM", diagnosis: "-", status: "waiting",
  },
  {
    visitDate: "24/12/2026", visitNo: "OP-20261224-0003", uhid: "PH000229", patient: "Mrs. SHAKILA",
    gender: "Female", age: "38", doctor: "SURYA NARAYANAN R", department: "GENERAL MEDICINE",
    visitType: "New", complaint: "FEVER", diagnosis: "-", status: "waiting",
  },
];

const DETAIL_COLUMNS = [
  "S.NO", "VISIT DATE", "VISIT NO.", "UHID", "PATIENT", "GENDER", "AGE",
  "DOCTOR", "DEPARTMENT", "VISIT TYPE", "COMPLAINT", "DIAGNOSIS", "STATUS",
];

function toDisplayDate(date) {
  return `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;
}

function offsetReferenceDate(days) {
  const date = new Date(REFERENCE_DATE);
  date.setDate(date.getDate() + days);
  return toDisplayDate(date);
}

function rangeDates(range) {
  const today = toDisplayDate(REFERENCE_DATE);
  if (range === "Today") return { fromDate: today, toDate: today };
  if (range === "Yesterday") return { fromDate: offsetReferenceDate(-1), toDate: offsetReferenceDate(-1) };
  if (range === "Last 7 Days") return { fromDate: offsetReferenceDate(-6), toDate: today };
  if (range === "This Month") return { fromDate: "01-12-2026", toDate: today };
  return { fromDate: INITIAL_FROM, toDate: INITIAL_TO };
}

function exportCsv(columns, rows, view) {
  const lines = [columns, ...rows]
    .map((line) => line.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");
  const url = URL.createObjectURL(new Blob([lines], { type: "text/csv;charset=utf-8;" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `consultation-register-${view}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function ConsultationRegister() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("consultation-register");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [reportsOpen, setReportsOpen] = useState(true);

  const [quickRange, setQuickRange] = useState("Custom");
  const [fromDate, setFromDate] = useState(INITIAL_FROM);
  const [toDate, setToDate] = useState(INITIAL_TO);
  const [activeTab, setActiveTab] = useState("Details");
  const [groupBy, setGroupBy] = useState("Visit Date");
  const [visitNo, setVisitNo] = useState("");
  const [uhid, setUhid] = useState("");
  const [patient, setPatient] = useState("");
  const [doctor, setDoctor] = useState("Doctor: All");

  const handleQuickRange = (range) => {
    setQuickRange(range);
    const dates = rangeDates(range);
    setFromDate(dates.fromDate);
    setToDate(dates.toDate);
  };

  const handleGetReport = () => {
    // Hook up your consultation register report fetch here with { quickRange, fromDate, toDate, groupBy }.
  };

  const visibleSummaryRows = useMemo(() => {
    const query = `${visitNo} ${uhid} ${patient}`.trim().toLowerCase();
    return SUMMARY_ROWS.filter((row) => !query || row.visitDate.includes(query));
  }, [visitNo, uhid, patient]);

  const visibleDetailRows = useMemo(() => {
    const query = `${visitNo} ${uhid} ${patient}`.trim().toLowerCase();
    return DETAIL_ROWS.filter((row) => {
      if (query && !`${row.visitNo} ${row.uhid} ${row.patient}`.toLowerCase().includes(query)) return false;
      if (doctor !== "Doctor: All" && row.doctor !== doctor) return false;
      return true;
    });
  }, [visitNo, uhid, patient, doctor]);

  const handleExport = () => {
    if (activeTab === "Summary") {
      exportCsv(["S.NO", "VISIT DATE", "RECORDS"], visibleSummaryRows.map((row, i) => [i + 1, row.visitDate, row.records]), "summary");
    } else {
      exportCsv(DETAIL_COLUMNS, visibleDetailRows.map((row, i) => [
        i + 1, row.visitDate, row.visitNo, row.uhid, row.patient, row.gender,
        row.age, row.doctor, row.department, row.visitType, row.complaint, row.diagnosis, row.status,
      ]), "details");
    }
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
        className={`cr-nav-item${isActive ? " cr-nav-item--active" : ""}`}
      >
        <span className={`cr-nav-icon${isActive ? " cr-nav-icon--active" : ""}`}>
          <Icon size={14} aria-hidden="true" />
        </span>
        <span className="cr-nav-label">{item.label}</span>
      </a>
    );
  };

  return (
    <div className="cr-page">
      <style>{CSS}</style>

      {/* Global Top Header */}
      <header className="cr-topbar">
        <div className="cr-topbar-left">
          <div className="cr-brand-mark"><span className="cr-t-title-sm">NH</span></div>
          <div className="cr-brand-text">
            <span className="cr-t-label-lg cr-uppercase">NAVIRA HEALTH MULTISPECIALITY CLINIC</span>
            <span className="cr-t-body-sm">Hospital Information System</span>
          </div>
          <div className="cr-divider" />
          <button type="button" className="cr-branch-btn">
            <MapPin size={14} aria-hidden="true" />
            <span className="cr-t-label-md">Main Branch</span>
            <ChevronDown size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="cr-topbar-right">
          <button type="button" className="cr-apps-btn">
            <LayoutGrid size={16} aria-hidden="true" />
            <span className="cr-t-label-lg">Applications</span>
          </button>
          <button type="button" className="cr-home-btn" aria-label="Home">
            <Home size={16} aria-hidden="true" />
          </button>
          <button type="button" className="cr-user-btn">
            <span className="cr-user-avatar"><span className="cr-t-label-sm">MS</span></span>
            <span className="cr-user-text">
              <span className="cr-t-label-md">MANIKANDAN S</span>
              <span className="cr-t-body-sm">Admin</span>
            </span>
            <ChevronDown size={14} aria-hidden="true" />
          </button>
          <div className="cr-logo-chip">
            <Hospital size={16} aria-hidden="true" />
            <span className="cr-t-label-sm cr-uppercase">NAVIRA</span>
          </div>
        </div>
      </header>

      {/* Body Shell: Sidebar + Main Content */}
      <div className="cr-body-shell">
        <aside className={`cr-sidebar${sidebarCollapsed ? " cr-sidebar--collapsed" : ""}`}>
          <div>
            <div className="cr-module-card">
              {!sidebarCollapsed && (
                <div className="cr-module-info">
                  <div className="cr-module-icon"><Stethoscope size={16} aria-hidden="true" /></div>
                  <div className="cr-module-meta">
                    <span className="cr-t-label-sm cr-uppercase">MODULE</span>
                    <span className="cr-module-name">EMR</span>
                  </div>
                </div>
              )}
              <button
                type="button"
                aria-label="Collapse sidebar"
                className="cr-collapse-btn"
                onClick={() => setSidebarCollapsed((prev) => !prev)}
              >
                <PanelLeftClose size={14} aria-hidden="true" />
              </button>
            </div>

            <span className="cr-menu-caption cr-t-label-sm cr-uppercase">MENU</span>
            <nav aria-label="EMR Navigation" className="cr-nav">
              {NAV_ITEMS.map(renderNavItem)}
            </nav>

            <div className="cr-reports-section">
              <button
                type="button"
                aria-expanded={reportsOpen}
                className="cr-reports-toggle"
                onClick={() => setReportsOpen((prev) => !prev)}
              >
                <span className="cr-t-label-sm cr-uppercase">REPORTS</span>
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              {reportsOpen && (
                <nav aria-label="EMR Reports Navigation" className="cr-nav">
                  {REPORT_ITEMS.map(renderNavItem)}
                </nav>
              )}
            </div>
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="cr-main">
          {/* Breadcrumb Bar */}
          <div className="cr-breadcrumb">
            <div className="cr-breadcrumb-left">
              <span className="cr-breadcrumb-muted">EMR</span>
              <ChevronRight size={12} color="#5B5F64" aria-hidden="true" />
              <span className="cr-breadcrumb-current">Consultation Register</span>
            </div>
            <div className="cr-breadcrumb-date">
              <Calendar size={13} aria-hidden="true" />
              <span className="cr-t-body-sm cr-tabular">{BREADCRUMB_DATE}</span>
            </div>
          </div>

          {/* Page Header */}
          <div className="cr-page-header">
            <div className="cr-page-header-title">
              <BarChart3 size={16} color="#181C20" aria-hidden="true" />
              <h1 className="cr-t-headline-lg">EMR — Consultation Register</h1>
            </div>
            <div className="cr-page-header-actions">
              <button type="button" className="cr-secondary-btn" onClick={handleExport}>
                <span className="cr-t-label-md">Export CSV</span>
              </button>
              <button type="button" className="cr-secondary-btn" onClick={() => window.print()}>
                <span className="cr-t-label-md">Print</span>
              </button>
            </div>
          </div>

          {/* Screen Content */}
          <div className="cr-content">
            {/* Report Filter Card */}
            <section className="cr-filter-card" aria-label="Report filters">
              <div className="cr-filter-row">
                <label className="cr-field cr-field--range">
                  <span className="cr-field-label cr-t-label-sm cr-uppercase">QUICK RANGE</span>
                  <select
                    className="cr-input"
                    value={quickRange}
                    onChange={(event) => handleQuickRange(event.target.value)}
                  >
                    {QUICK_RANGES.map((range) => <option key={range}>{range}</option>)}
                  </select>
                </label>

                <label className="cr-field cr-field--date">
                  <span className="cr-field-label cr-t-label-sm cr-uppercase">FROM DATE</span>
                  <span className="cr-date-wrap">
                    <input
                      type="text"
                      value={fromDate}
                      onChange={(event) => setFromDate(event.target.value)}
                      className="cr-input cr-input--date cr-tabular"
                    />
                    <Calendar size={14} className="cr-date-icon" aria-hidden="true" />
                  </span>
                </label>

                <label className="cr-field cr-field--date">
                  <span className="cr-field-label cr-t-label-sm cr-uppercase">TO DATE</span>
                  <span className="cr-date-wrap">
                    <input
                      type="text"
                      value={toDate}
                      onChange={(event) => setToDate(event.target.value)}
                      className="cr-input cr-input--date cr-tabular"
                    />
                    <Calendar size={14} className="cr-date-icon" aria-hidden="true" />
                  </span>
                </label>

                <button type="button" className="cr-submit-btn" onClick={handleGetReport}>
                  <span className="cr-t-label-lg">Get Report</span>
                </button>
              </div>
            </section>

            {/* Results Card */}
            <section className="cr-results-card" aria-label="Consultation register results">
              {/* Tabs + Group by (Summary) + Record Count */}
              <div className="cr-results-toolbar">
                <div className="cr-results-toolbar-left">
                  <div className="cr-tabs" role="tablist" aria-label="Report view">
                    {["Summary", "Details"].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={activeTab === tab}
                        className={`cr-tab${activeTab === tab ? " cr-tab--active" : ""}`}
                        onClick={() => setActiveTab(tab)}
                      >
                        <span className={activeTab === tab ? "cr-t-label-md" : "cr-t-body-md"}>{tab}</span>
                      </button>
                    ))}
                  </div>

                  {activeTab === "Summary" && (
                    <div className="cr-group-by">
                      <span className="cr-group-by-label cr-t-body-sm">Group by</span>
                      <select
                        aria-label="Group by"
                        className="cr-small-select"
                        value={groupBy}
                        onChange={(event) => setGroupBy(event.target.value)}
                      >
                        {GROUP_BY_OPTIONS.map((option) => <option key={option}>{option}</option>)}
                      </select>
                    </div>
                  )}
                </div>

                <span className="cr-result-count cr-t-label-md cr-tabular">
                  {activeTab === "Details" ? "104 Records" : "42 Groups"}
                </span>
              </div>

              {/* Inline Filter Inputs */}
              <div className="cr-inline-filters">
                <input
                  type="text"
                  placeholder="Visit No."
                  aria-label="Visit No."
                  className="cr-small-input"
                  value={visitNo}
                  onChange={(event) => setVisitNo(event.target.value)}
                />
                <input
                  type="text"
                  placeholder="UHID"
                  aria-label="UHID"
                  className="cr-small-input"
                  value={uhid}
                  onChange={(event) => setUhid(event.target.value)}
                />
                <input
                  type="text"
                  placeholder="Patient"
                  aria-label="Patient"
                  className="cr-small-input"
                  value={patient}
                  onChange={(event) => setPatient(event.target.value)}
                />
                <select
                  aria-label="Doctor filter"
                  className="cr-small-select"
                  value={doctor}
                  onChange={(event) => setDoctor(event.target.value)}
                >
                  {DOCTOR_OPTIONS.map((option) => <option key={option}>{option}</option>)}
                </select>
              </div>

              {/* Details Table */}
              {activeTab === "Details" && (
                <div className="cr-table-wrap">
                  <table className="cr-table cr-table--details">
                    <thead>
                      <tr>
                        {DETAIL_COLUMNS.map((column) => (
                          <th key={column}><span className="cr-t-label-sm cr-uppercase">{column}</span></th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {visibleDetailRows.map((row, index) => (
                        <tr key={row.visitNo}>
                          <td><span className="cr-t-body-sm cr-muted cr-tabular">{index + 1}</span></td>
                          <td><span className="cr-t-body-sm cr-tabular">{row.visitDate}</span></td>
                          <td><span className="cr-t-body-sm cr-tabular">{row.visitNo}</span></td>
                          <td><span className="cr-t-body-sm cr-tabular">{row.uhid}</span></td>
                          <td><span className="cr-t-body-sm">{row.patient}</span></td>
                          <td><span className="cr-t-body-sm">{row.gender}</span></td>
                          <td><span className="cr-t-body-sm cr-tabular">{row.age}</span></td>
                          <td><span className="cr-t-body-sm">{row.doctor}</span></td>
                          <td><span className="cr-t-body-sm">{row.department}</span></td>
                          <td><span className="cr-t-body-sm">{row.visitType}</span></td>
                          <td><span className="cr-t-body-sm">{row.complaint}</span></td>
                          <td><span className="cr-t-body-sm cr-muted">{row.diagnosis}</span></td>
                          <td><span className="cr-t-body-sm">{row.status}</span></td>
                        </tr>
                      ))}
                      {visibleDetailRows.length === 0 && (
                        <tr><td colSpan={DETAIL_COLUMNS.length} className="cr-empty-row">No consultation records match the current filters.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Summary Table */}
              {activeTab === "Summary" && (
                <div className="cr-table-wrap">
                  <table className="cr-table cr-table--summary">
                    <thead>
                      <tr>
                        <th><span className="cr-t-label-sm cr-uppercase">S.NO</span></th>
                        <th><span className="cr-t-label-sm cr-uppercase">VISIT DATE</span></th>
                        <th className="cr-align-right"><span className="cr-t-label-sm cr-uppercase">RECORDS</span></th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleSummaryRows.map((row, index) => (
                        <tr key={row.visitDate}>
                          <td><span className="cr-t-body-sm cr-muted cr-tabular">{index + 1}</span></td>
                          <td><span className="cr-t-body-md cr-tabular">{row.visitDate}</span></td>
                          <td className="cr-align-right"><span className="cr-t-body-md cr-tabular">{row.records}</span></td>
                        </tr>
                      ))}
                      {visibleSummaryRows.length === 0 && (
                        <tr><td colSpan={3} className="cr-empty-row">No consultation records match the current filters.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        </main>
      </div>

      {/* Bottom-Right Floating IP Badge */}
      <div className="cr-ip-badge">
        <Monitor size={14} color="#5B5F64" aria-hidden="true" />
        <span className="cr-t-mono-sm cr-tabular">IP: 223.239.63.207</span>
      </div>
    </div>
  );
}
