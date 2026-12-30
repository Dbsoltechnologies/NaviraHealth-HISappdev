import { useEmrSidebar } from "./EmrSidebar";
import EmrReportsMenu from "./EmrReportsMenu";
import EmrHeader from "./EmrHeader";
import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  BarChart3,
  Calendar,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  CreditCard,
  Monitor,
  PanelLeftClose,
  Search,
  Stethoscope,
} from "lucide-react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Public+Sans:wght@600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Spline+Sans+Mono:wght@500&display=swap');

/* ===== Sidebar CSS — matches EmrSidebar.css ===== */
:root { --emr-sidebar-width: 224px; }
.emr-fixed-sidebar {
  position: fixed !important;
  top: 68px !important;
  left: 0 !important;
  bottom: 0 !important;
  z-index: 4 !important;
  width: var(--emr-sidebar-width, 224px) !important;
  flex-shrink: 0 !important;
  background-color: #0e335a !important;
  background-image: none !important;
  color: #ffffff !important;
  display: flex !important;
  flex-direction: column !important;
  justify-content: space-between !important;
  padding: 12px !important;
  overflow-y: auto !important;
  overflow-x: hidden !important;
  border-right: 1px solid #092241 !important;
  box-sizing: border-box !important;
  transition: width 180ms cubic-bezier(0.2, 0, 0, 1) !important;
}
.emr-sidebar-scroll, .cr-sidebar {
  scrollbar-width: thin;
  scrollbar-color: rgba(154, 203, 255, 0.5) transparent;
  -ms-overflow-style: auto;
}
.emr-sidebar-scroll::-webkit-scrollbar, .cr-sidebar::-webkit-scrollbar { width: 6px; height: 6px; }
.emr-sidebar-scroll::-webkit-scrollbar-track, .cr-sidebar::-webkit-scrollbar-track { background: transparent; }
.emr-sidebar-scroll::-webkit-scrollbar-thumb, .cr-sidebar::-webkit-scrollbar-thumb { background-color: rgba(154, 203, 255, 0.5); border-radius: 9999px; }
.emr-sidebar-scroll::-webkit-scrollbar-thumb:hover, .cr-sidebar::-webkit-scrollbar-thumb:hover { background-color: rgba(154, 203, 255, 0.8); }

/* ===== Consultation Register content (shell matches Emr admin.jsx) ===== */
.cr-report {
  --primary: #0077BE;
  --surface-card: #FFFFFF;
  --surface-subtle: #EEF1F7;
  --on-surface: #181C20;
  --on-surface-muted: #5B5F64;
  --outline: #DCE3EF;
  --outline-strong: #C0C7D2;
  --action-green: #15803D;
  --headline: "Public Sans", sans-serif;
  --body: "Open Sans", sans-serif;
  --label: "Open Sans", sans-serif;
  --mono: "Spline Sans Mono", monospace;
}
.cr-page-header, .cr-content {
  font-family: var(--body);
  color: var(--on-surface);
  font-size: 13px;
}
.cr-t-headline-lg { font-family: var(--headline); font-size: 20px; line-height: 28px; letter-spacing: -0.2px; font-weight: 600; }
.cr-t-body-md { font-family: var(--body); font-size: 13px; line-height: 18px; font-weight: 400; }
.cr-t-body-sm { font-family: var(--body); font-size: 12px; line-height: 16px; font-weight: 400; }
.cr-t-label-lg { font-family: var(--label); font-size: 13px; line-height: 18px; font-weight: 600; }
.cr-t-label-md { font-family: var(--label); font-size: 12px; line-height: 16px; font-weight: 600; }
.cr-t-label-sm { font-family: var(--label); font-size: 12px; line-height: 14px; letter-spacing: 0.4px; font-weight: 600; }
.cr-t-mono-sm { font-family: var(--mono); font-size: 12px; line-height: 16px; font-weight: 500; }
.cr-uppercase { text-transform: uppercase; }
.cr-tabular { font-variant-numeric: tabular-nums; }

.cr-page-header {
  padding: 12px 20px;
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  background: var(--surface-card); border-bottom: 1px solid var(--outline);
}
.cr-page-header-title { display: flex; align-items: center; gap: 8px; }
.cr-page-header-title h1 { margin: 0; }
.cr-page-header-actions { display: flex; align-items: center; gap: 8px; }
.cr-action-btn {
  height: 32px; padding: 0 16px; border-radius: 10px;
  border: 1px solid #d2dfea; background: #fff; color: #294660;
  display: inline-flex; align-items: center; justify-content: center;
  font: inherit; font-size: 12px; font-weight: 700; cursor: pointer;
}
.cr-action-btn:hover { background: #f3f7fa; }

.cr-content {
  padding: 16px;
  display: flex; flex-direction: column; gap: 16px;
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
  color: #fff;
  border: none;
  cursor: pointer;
  transition: opacity 100ms ease-out;
}
.cr-submit-btn:hover { opacity: 0.95; }

.cr-results-card { overflow: hidden; }
.cr-results-toolbar {
  padding: 8px 16px 0;
  border-bottom: 1px solid var(--outline);
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
}
.cr-results-toolbar-left { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.cr-tabs { display: flex; align-items: center; gap: 8px; }
.cr-tab {
  padding: 8px 12px;
  background: transparent; border: none; border-bottom: 2px solid transparent;
  color: var(--on-surface-muted); cursor: pointer;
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
  display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
}
.cr-inline-filters .cr-small-input,
.cr-inline-filters .cr-small-select { width: 144px; }

.cr-table-wrap { overflow-x: auto; }
.cr-table { width: 100%; border-collapse: collapse; text-align: left; }
.cr-table thead tr { background: var(--surface-subtle); border-bottom: 1px solid var(--outline); }
.cr-table th span { color: var(--on-surface-muted); }
.cr-table tbody tr { border-bottom: 1px solid var(--outline); transition: background-color 100ms ease-out; }
.cr-table tbody tr:last-child { border-bottom: none; }
.cr-table tbody tr:hover { background: #f4f7fa; }
.cr-table th, .cr-table td { white-space: nowrap; }
.cr-table--summary th, .cr-table--summary td { padding: 8px 16px; }
.cr-table--summary td { padding-top: 12px; padding-bottom: 12px; }
.cr-table--summary th:first-child { width: 64px; }
.cr-table--summary .cr-align-right { text-align: right; }
.cr-table--details th { padding: 8px 12px; }
.cr-table--details td { padding: 12px; }
.cr-muted { color: var(--on-surface-muted); }
.cr-empty-row { padding: 24px 16px !important; text-align: center; color: var(--on-surface-muted); }

.cr-ip-badge {
  position: fixed; right: 20px; bottom: 16px; z-index: 20;
  display: inline-flex; align-items: center; gap: 8px;
  padding: 4px 12px; border-radius: 9999px;
  background: var(--surface-card); border: 1px solid var(--outline);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
}
.cr-ip-badge .cr-t-mono-sm { color: var(--on-surface); }

@media print {
  .fo-topbar, .emr-fixed-sidebar, .cr-ip-badge, .cr-submit-btn, .cr-inline-filters { display: none; }
  .cr-main { position: static !important; padding-bottom: 0 !important; }
}
`;

/* ===== Sidebar config — matches EmrSidebar.jsx ===== */
const COLORS = {
  primary: "#0077BE",
  onPrimary: "#FFFFFF",
  sidebarBg: "#0E335A",
  sidebarBgDeep: "#092241",
  onSidebar: "#FFFFFF",
  sidebarMuted: "#9ACBFF",
};

const FONTS = {
  headline: '"Public Sans", sans-serif',
  body: '"Open Sans", sans-serif',
};

const EMR_NAV_ITEMS = [
  { id: "patient-queue", label: "EMR — Patient Queue", icon: Stethoscope, path: "/emr-admin" },
  { id: "patient-search", label: "Patient Search", icon: Search, path: "/emr/patient-search" },
  { id: "cross-consult", label: "Cross Consult Queue", icon: ClipboardList, path: "/emr/cross-consult" },
  { id: "summaries", label: "Summaries to Sign", icon: ClipboardCheck, path: "/emr/summary" },
  { id: "op-billing", label: "OP Billing", icon: CreditCard, path: "/emr/op-billing" },
];

const REPORT_PATHS = [
  "/emr/consultation-register",
  "/emr/prescription-register",
  "/emr/cross-consultations",
  "/emr/old-his-op-visits",
  "/emr/old-his-lab-bills",
];

function getActiveFromPath(pathname) {
  const match = [...EMR_NAV_ITEMS.map((item) => ({ id: item.id, path: item.path })),
    ...REPORT_PATHS.map((path) => ({ id: path.split("/").pop(), path }))]
    .find((entry) => entry.path === pathname);
  return match ? match.id : "patient-queue";
}

const QUICK_RANGES = ["Custom", "Today", "Yesterday", "Last 7 Days", "This Month"];
const GROUP_BY_OPTIONS = ["Visit Date", "Doctor", "Department"];
const DOCTOR_OPTIONS = ["Doctor: All", "SURYA NARAYANAN R", "Dr. MANIKANDAN S"];
const REFERENCE_DATE = new Date(2026, 11, 30);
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

/* ===== Sidebar — matches EmrSidebar.jsx ===== */
function ConsultSidebar({
  activeNav: activeNavProp,
  setActiveNav: setActiveNavProp,
  collapsed: collapsedProp,
  onToggle,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { collapsed: contextCollapsed, setCollapsed: setContextCollapsed } = useEmrSidebar();
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);

  const isCollapsed = collapsedProp !== undefined ? collapsedProp : contextCollapsed;
  const toggleCollapsed = () => {
    if (onToggle) onToggle();
    else if (collapsedProp === undefined) setContextCollapsed((prev) => !prev);
    else setInternalCollapsed((prev) => !prev);
  };
  const activeNav = activeNavProp || getActiveFromPath(location.pathname);
  const setActiveNav = setActiveNavProp || (() => {});

  return (
    <aside
      className="emr-sidebar-scroll emr-fixed-sidebar"
      style={{
        position: "fixed",
        top: "68px",
        left: 0,
        bottom: 0,
        zIndex: 4,
        width: isCollapsed ? "72px" : "224px",
        flexShrink: 0,
        backgroundColor: COLORS.sidebarBg,
        color: COLORS.onSidebar,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "12px",
        overflowY: "auto",
        overflowX: "hidden",
        borderRight: `1px solid ${COLORS.sidebarBgDeep}`,
        boxSizing: "border-box",
        transition: "width 180ms cubic-bezier(0.2, 0, 0, 1)",
      }}
    >
      <div>
        {/* Active Module Card */}
        <div
          style={{
            borderRadius: "12px",
            backgroundColor: COLORS.sidebarBgDeep,
            border: "1px solid rgba(255, 255, 255, 0.15)",
            padding: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: isCollapsed ? "center" : "space-between",
            marginBottom: "16px",
          }}
        >
          {!isCollapsed && (
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "8px",
                  backgroundColor: COLORS.primary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: COLORS.onPrimary,
                  flexShrink: 0,
                }}
              >
                <Stethoscope size={16} aria-hidden="true" />
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: "12px",
                    lineHeight: "14px",
                    letterSpacing: "0.4px",
                    fontWeight: 600,
                    color: COLORS.sidebarMuted,
                    textTransform: "uppercase",
                  }}
                >
                  MODULE
                </span>
                <span
                  style={{
                    fontFamily: FONTS.headline,
                    fontSize: "14px",
                    lineHeight: "20px",
                    fontWeight: 600,
                    color: COLORS.onSidebar,
                  }}
                >
                  EMR
                </span>
              </div>
            </div>
          )}

          <button
            type="button"
            aria-label="Collapse sidebar"
            onClick={toggleCollapsed}
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "6px",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              backgroundColor: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: COLORS.sidebarMuted,
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <PanelLeftClose size={14} aria-hidden="true" />
          </button>
        </div>

        {/* Menu Section */}
        {!isCollapsed && (
          <div style={{ padding: "0 8px", marginBottom: "8px" }}>
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize: "12px",
                lineHeight: "14px",
                letterSpacing: "0.4px",
                fontWeight: 600,
                color: COLORS.sidebarMuted,
                textTransform: "uppercase",
              }}
            >
              MENU
            </span>
          </div>
        )}

        <nav
          aria-label="EMR Navigation"
          style={{ display: "flex", flexDirection: "column", gap: "4px" }}
        >
          {EMR_NAV_ITEMS.map((item) => {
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
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: isCollapsed ? "center" : "flex-start",
                  gap: "8px",
                  padding: "8px",
                  borderRadius: "8px",
                  textDecoration: "none",
                  backgroundColor: isActive
                    ? "rgba(0, 98, 158, 0.6)"
                    : isHovered
                    ? COLORS.sidebarBgDeep
                    : "transparent",
                  border: isActive
                    ? "1px solid rgba(255, 255, 255, 0.2)"
                    : "1px solid transparent",
                  color: isActive || isHovered ? COLORS.onSidebar : COLORS.sidebarMuted,
                  transition: "background-color 100ms ease-out, color 100ms ease-out",
                }}
              >
                <span
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "6px",
                    backgroundColor: isActive ? COLORS.primary : COLORS.sidebarBgDeep,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={14} aria-hidden="true" />
                </span>
                {!isCollapsed && (
                  <span
                    style={{
                      fontFamily: FONTS.body,
                      fontSize: isActive ? "12px" : "13px",
                      lineHeight: isActive ? "16px" : "18px",
                      fontWeight: isActive ? 600 : 400,
                    }}
                  >
                    {item.label}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        <EmrReportsMenu
          activeNav={activeNav}
          setActiveNav={setActiveNav}
          hoveredNav={hoveredNav}
          setHoveredNav={setHoveredNav}
          navigate={navigate}
        />
      </div>
    </aside>
  );
}

export default function ConsultationRegister() {
  const { collapsed: sidebarCollapsed } = useEmrSidebar();

  const [quickRange, setQuickRange] = useState("Custom");
  const [fromDate, setFromDate] = useState(INITIAL_FROM);
  const [toDate, setToDate] = useState(INITIAL_TO);
  const [activeTab, setActiveTab] = useState("Details");
  const [groupBy, setGroupBy] = useState("Visit Date");
  const [visitNo, setVisitNo] = useState("");
  const [uhid, setUhid] = useState("");
  const [patient, setPatient] = useState("");
  const [doctor, setDoctor] = useState("Doctor: All");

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

  return (
    <div
      className="cr-report"
      style={{
        minHeight: "100vh",
        paddingTop: "68px",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#F4F7FA",
        color: "#181C20",
        fontFamily: '"Open Sans", sans-serif',
        boxSizing: "border-box",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      <style>{CSS}</style>

      <EmrHeader />

      {/* Body Shell: Sidebar + Main Content — matches Emr admin.jsx */}
      <div style={{ display: "flex", flex: 1 }}>
        {/* Persistent Left Sidebar */}
        <ConsultSidebar />

        {/* Main Workspace */}
        <main
          className="emr-sidebar-scroll cr-main"
          style={{
            position: "fixed",
            top: "68px",
            left: sidebarCollapsed ? "72px" : "224px",
            right: 0,
            bottom: 0,
            overflowY: "auto",
            overflowX: "hidden",
            backgroundColor: "#F4F7FA",
            display: "flex",
            flexDirection: "column",
            paddingBottom: "96px",
            minWidth: 0,
            transition: "left 180ms cubic-bezier(0.2, 0, 0, 1)",
          }}
        >
          {/* Breadcrumb Bar */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderBottom: "1px solid #DCE3EF",
              padding: "8px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span
                style={{
                  fontFamily: '"Open Sans", sans-serif',
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: 400,
                  color: "#5B5F64",
                }}
              >
                EMR
              </span>
              <ChevronRight size={12} color="#5B5F64" aria-hidden="true" />
              <span
                style={{
                  fontFamily: '"Open Sans", sans-serif',
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: 600,
                  color: "#181C20",
                }}
              >
                EMR — Consultation Register
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", color: "#5B5F64" }}>
              <Calendar size={13} aria-hidden="true" />
              <span
                style={{
                  fontFamily: '"Open Sans", sans-serif',
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: 400,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {todayLabel}
              </span>
            </div>
          </div>

          {/* Page Header */}
          <div className="cr-page-header">
            <div className="cr-page-header-title">
              <BarChart3 size={18} color="#181C20" aria-hidden="true" />
              <h1 className="cr-t-headline-lg">EMR — Consultation Register</h1>
            </div>
            <div className="cr-page-header-actions">
              <button type="button" className="cr-action-btn" onClick={handleExport}>Export CSV</button>
              <button type="button" className="cr-action-btn" onClick={() => window.print()}>Print</button>
            </div>
          </div>

          <div className="cr-content">
            {/* Report Filter Card */}
            <section className="cr-filter-card" aria-label="Report filters">
              <div className="cr-filter-row">
                <label className="cr-field cr-field--range">
                  <span className="cr-field-label cr-t-label-sm cr-uppercase">QUICK RANGE</span>
                  <select className="cr-input" value={quickRange} onChange={(event) => handleQuickRange(event.target.value)}>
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
                      <select aria-label="Group by" className="cr-small-select" value={groupBy} onChange={(event) => setGroupBy(event.target.value)}>
                        {GROUP_BY_OPTIONS.map((option) => <option key={option}>{option}</option>)}
                      </select>
                    </div>
                  )}
                </div>

                <span className="cr-result-count cr-t-label-md cr-tabular">
                  {activeTab === "Details" ? "104 Records" : "42 Groups"}
                </span>
              </div>

              <div className="cr-inline-filters">
                <input type="text" placeholder="Visit No." aria-label="Visit No." className="cr-small-input" value={visitNo} onChange={(event) => setVisitNo(event.target.value)} />
                <input type="text" placeholder="UHID" aria-label="UHID" className="cr-small-input" value={uhid} onChange={(event) => setUhid(event.target.value)} />
                <input type="text" placeholder="Patient" aria-label="Patient" className="cr-small-input" value={patient} onChange={(event) => setPatient(event.target.value)} />
                <select aria-label="Doctor filter" className="cr-small-select" value={doctor} onChange={(event) => setDoctor(event.target.value)}>
                  {DOCTOR_OPTIONS.map((option) => <option key={option}>{option}</option>)}
                </select>
              </div>

              {activeTab === "Details" && (
                <div className="cr-table-wrap">
                  <table className="cr-table cr-table--details">
                    <thead>
                      <tr>{DETAIL_COLUMNS.map((column) => <th key={column}><span className="cr-t-label-sm cr-uppercase">{column}</span></th>)}</tr>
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
