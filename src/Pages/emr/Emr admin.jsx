import { Fragment, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  ChevronDown,
  LayoutGrid,
  Home,
  Hospital,
  Stethoscope,
  PanelLeftClose,
  Search,
  ClipboardList,
  ClipboardCheck,
  CreditCard,
  ChevronRight,
  Zap,
  Calendar,
  Monitor,
} from "lucide-react";

const COLORS = {
  primary: "#0077BE",
  onPrimary: "#FFFFFF",
  primaryDark: "#00629E",
  primaryTint: "#E9F1FF",
  onPrimaryTint: "#004A79",
  sidebarBg: "#0E335A",
  sidebarBgDeep: "#092241",
  onSidebar: "#FFFFFF",
  sidebarMuted: "#9ACBFF",
  surface: "#F4F7FA",
  surfaceCard: "#FFFFFF",
  surfaceSubtle: "#EEF1F7",
  onSurface: "#181C20",
  onSurfaceMuted: "#5B5F64",
  outline: "#DCE3EF",
  outlineStrong: "#C0C7D2",
  waitingBg: "#FEF3C7",
  waitingText: "#92400E",
  waitingBadge: "#B45309",
  consultBg: "#E0F2FE",
  consultText: "#0369A1",
  consultBadge: "#0369A1",
  completedBg: "#DCFCE7",
  completedText: "#166534",
  completedBadge: "#15803D",
  cancelledBg: "#F1F5F9",
  cancelledText: "#475569",
  cancelledBadge: "#64748B",
  admittedBg: "#EFF6FF",
  admittedText: "#1D4ED8",
  admittedBadge: "#2563EB",
  error: "#BA1A1A",
  onError: "#FFFFFF",
};

const FONTS = {
  headline: '"Public Sans", sans-serif',
  body: '"Open Sans", sans-serif',
  mono: '"Spline Sans Mono", monospace',
};

const NAV_ITEMS = [
  { id: "patient-queue", label: "EMR — Patient Queue", icon: Stethoscope, path: "/emr-admin" },
  { id: "patient-search", label: "Patient Search", icon: Search, path: "/emr/patient-search" },
  { id: "cross-consult", label: "Cross Consult Queue", icon: ClipboardList, path: "/emr/cross-consult" },
  { id: "summaries", label: "Summaries to Sign", icon: ClipboardCheck, path: "/emr/summary" },
  { id: "op-billing", label: "OP Billing", icon: CreditCard },
];

const DEFAULT_DOCTORS = [
  "Dr. Manikandan S",
  "Dr. Nair",
  "Dr. Kapoor",
  "Dr. Shah",
  "Dr. Bose",
];

function formatDateDMY(value = new Date()) {
  const day = String(value.getDate()).padStart(2, "0");
  const month = String(value.getMonth() + 1).padStart(2, "0");
  const year = value.getFullYear();
  return `${day}-${month}-${year}`;
}

const DEFAULT_QUEUE = [
  { id: "q-1", token: 1, uhid: "MRN-24501", name: "Arjun Krishnan", mobile: "9845012340", dept: "General Medicine", scheme: "Self Pay", doctor: "Dr. Manikandan S", progress: 20, status: "waiting", date: formatDateDMY() },
  { id: "q-2", token: 2, uhid: "MRN-24502", name: "Aarav Sharma", mobile: "9845123456", dept: "General Medicine", scheme: "Self Pay", doctor: "Dr. Nair", progress: 60, status: "consult", date: formatDateDMY() },
  { id: "q-3", token: 3, uhid: "MRN-24503", name: "Meera Iyer", mobile: "9845234567", dept: "Pediatrics", scheme: "Insurance", doctor: "Dr. Kapoor", progress: 25, status: "waiting", date: formatDateDMY() },
  { id: "q-4", token: 4, uhid: "MRN-24504", name: "Rohan Verma", mobile: "9845345678", dept: "Orthopaedics", scheme: "TPA", doctor: "Dr. Shah", progress: 15, status: "waiting", date: formatDateDMY() },
  { id: "q-5", token: 5, uhid: "MRN-24505", name: "Fatima Khan", mobile: "9845456789", dept: "Dermatology", scheme: "Self Pay", doctor: "Dr. Bose", progress: 30, status: "waiting", date: formatDateDMY() },
  { id: "q-6", token: 6, uhid: "MRN-24506", name: "Vikram Rao", mobile: "9845567890", dept: "Cardiology", scheme: "Insurance", doctor: "Dr. Manikandan S", progress: 100, status: "completed", date: formatDateDMY() },
  { id: "q-7", token: 7, uhid: "MRN-24507", name: "Sneha Patil", mobile: "9845678901", dept: "ENT", scheme: "Self Pay", doctor: "Dr. Nair", progress: 20, status: "waiting", date: formatDateDMY() },
  { id: "q-8", token: 8, uhid: "MRN-24508", name: "Priya Menon", mobile: "9845789012", dept: "Cardiology", scheme: "Insurance", doctor: "Dr. Kapoor", progress: 100, status: "completed", date: formatDateDMY() },
  { id: "q-9", token: 9, uhid: "MRN-24509", name: "Kiran Desai", mobile: "9845890123", dept: "General Medicine", scheme: "Self Pay", doctor: "Dr. Shah", progress: 100, status: "admitted", date: formatDateDMY() },
  { id: "q-10", token: 10, uhid: "MRN-24510", name: "Sana Mir", mobile: "9845901234", dept: "Pediatrics", scheme: "TPA", doctor: "Dr. Bose", progress: 0, status: "cancelled", date: formatDateDMY() },
];

const QUEUE_SECTIONS = [
  { key: "waiting", label: "PENDING / WAITING", statusLabel: "Waiting", emptyText: "No waiting patients", alwaysShow: true, bg: COLORS.waitingBg, text: COLORS.waitingText, badge: COLORS.waitingBadge },
  { key: "consult", label: "IN CONSULTATION", statusLabel: "In Consultation", emptyText: "No patients in consultation", alwaysShow: false, bg: COLORS.consultBg, text: COLORS.consultText, badge: COLORS.consultBadge },
  { key: "completed", label: "CONSULTED", statusLabel: "Completed", emptyText: "No consulted patients yet", alwaysShow: true, bg: COLORS.completedBg, text: COLORS.completedText, badge: COLORS.completedBadge },
  { key: "admitted", label: "IP ADMITTED", statusLabel: "IP Admitted", emptyText: "No IP admitted patients", alwaysShow: false, bg: COLORS.admittedBg, text: COLORS.admittedText, badge: COLORS.admittedBadge },
  { key: "cancelled", label: "CANCELLED", statusLabel: "Cancelled", emptyText: "No cancelled patients", alwaysShow: false, bg: COLORS.cancelledBg, text: COLORS.cancelledText, badge: COLORS.cancelledBadge },
];

const STATUS_PILLS = [
  {
    key: "waiting",
    label: "Waiting",
    count: 0,
    bg: COLORS.waitingBg,
    text: COLORS.waitingText,
    badge: COLORS.waitingBadge,
    border: "rgba(180, 83, 9, 0.3)",
  },
  {
    key: "consult",
    label: "In Consultation",
    count: 0,
    bg: COLORS.consultBg,
    text: COLORS.consultText,
    badge: COLORS.consultBadge,
    border: "rgba(3, 105, 161, 0.3)",
  },
  {
    key: "completed",
    label: "Completed",
    count: 0,
    bg: COLORS.completedBg,
    text: COLORS.completedText,
    badge: COLORS.completedBadge,
    border: "rgba(21, 128, 61, 0.3)",
  },
  {
    key: "cancelled",
    label: "Cancelled",
    count: 0,
    bg: COLORS.cancelledBg,
    text: COLORS.cancelledText,
    badge: COLORS.cancelledBadge,
    border: "rgba(100, 116, 139, 0.3)",
  },
  {
    key: "admitted",
    label: "IP Admitted",
    count: 0,
    bg: COLORS.admittedBg,
    text: COLORS.admittedText,
    badge: COLORS.admittedBadge,
    border: "rgba(37, 99, 235, 0.3)",
  },
];

const TABLE_COLUMNS = [
  "S.NO",
  "TOKEN",
  "UHID",
  "PATIENT",
  "MOBILE",
  "DEPT",
  "SCHEME",
  "DOCTOR",
  "PROGRESS",
  "STATUS",
  "ACTION",
];

const inputBaseStyle = {
  boxSizing: "border-box",
  padding: "8px 12px",
  borderRadius: "6px",
  backgroundColor: COLORS.surfaceCard,
  border: `1px solid ${COLORS.outlineStrong}`,
  fontFamily: FONTS.body,
  fontSize: "13px",
  lineHeight: "18px",
  fontWeight: 400,
  color: COLORS.onSurface,
  outline: "none",
};

export default function EMRPatientQueue({
  initialPatients = DEFAULT_QUEUE,
  doctors = DEFAULT_DOCTORS,
  initialDoctor = "All Doctors",
  initialDate = formatDateDMY(),
  autoRefreshSeconds = 30,
} = {}) {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("patient-queue");
  const [hoveredNav, setHoveredNav] = useState(null);
  const [hoveredApps, setHoveredApps] = useState(false);
  const [hoveredRefresh, setHoveredRefresh] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [records, setRecords] = useState(() => initialPatients);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [lastRefreshed, setLastRefreshed] = useState(() => new Date());
  const [doctor, setDoctor] = useState(initialDoctor);
  const [date, setDate] = useState(initialDate);
  const [uhid, setUhid] = useState("");
  const [patientName, setPatientName] = useState("");
  const [mobile, setMobile] = useState("");
  const [token, setToken] = useState("");

  const handleRefresh = () => {
    setRecords(initialPatients);
    setSelectedStatus(null);
    setDoctor(initialDoctor);
    setDate(initialDate);
    setUhid("");
    setPatientName("");
    setMobile("");
    setToken("");
    setLastRefreshed(new Date());
  };

  useEffect(() => {
    if (!autoRefreshSeconds || autoRefreshSeconds <= 0) return undefined;
    const timer = setInterval(() => {
      setLastRefreshed(new Date());
    }, autoRefreshSeconds * 1000);
    return () => clearInterval(timer);
  }, [autoRefreshSeconds]);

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

  const doctorOptions = useMemo(
    () => Array.from(new Set(doctors)),
    [doctors]
  );

  const dateDoctorRecords = useMemo(() => {
    const dateQuery = date.trim();
    return records.filter(
      (item) =>
        (doctor === "All Doctors" || item.doctor === doctor) &&
        (!dateQuery || item.date.includes(dateQuery))
    );
  }, [records, doctor, date]);

  const pillCounts = useMemo(() => {
    const counts = {};
    STATUS_PILLS.forEach((pill) => {
      counts[pill.key] = dateDoctorRecords.filter(
        (item) => item.status === pill.key
      ).length;
    });
    return counts;
  }, [dateDoctorRecords]);

  const filteredRecords = useMemo(() => {
    const uhidQuery = uhid.trim().toLowerCase();
    const nameQuery = patientName.trim().toLowerCase();
    const mobileQuery = mobile.trim();
    const tokenQuery = token.trim();

    return dateDoctorRecords.filter(
      (item) =>
        (!selectedStatus || item.status === selectedStatus) &&
        (!uhidQuery || item.uhid.toLowerCase().includes(uhidQuery)) &&
        (!nameQuery || item.name.toLowerCase().includes(nameQuery)) &&
        (!mobileQuery || item.mobile.includes(mobileQuery)) &&
        (!tokenQuery || String(item.token).includes(tokenQuery))
    );
  }, [dateDoctorRecords, selectedStatus, uhid, patientName, mobile, token]);

  const updateRecordStatus = (id, nextStatus, nextProgress) => {
    setRecords((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: nextStatus, progress: nextProgress }
          : item
      )
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: COLORS.surface,
        color: COLORS.onSurface,
        fontFamily: FONTS.body,
        boxSizing: "border-box",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      {/* Global Top Header */}
      <header
        style={{
          height: "72px",
          backgroundColor: COLORS.primary,
          color: COLORS.onPrimary,
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${COLORS.primaryDark}`,
          flexShrink: 0,
          zIndex: 30,
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              backgroundColor: COLORS.surfaceCard,
              color: COLORS.primary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.headline,
                fontSize: "14px",
                lineHeight: "20px",
                fontWeight: 600,
              }}
            >
              NH
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontFamily: FONTS.headline,
                fontSize: "13px",
                lineHeight: "18px",
                fontWeight: 600,
                letterSpacing: "0.025em",
                textTransform: "uppercase",
              }}
            >
              NAVIRA HEALTH MULTISPECIALITY CLINIC
            </span>
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize: "12px",
                lineHeight: "16px",
                fontWeight: 400,
                color: COLORS.onPrimary,
              }}
            >
              Hospital Information System
            </span>
          </div>

          <div
            style={{
              height: "28px",
              width: "1px",
              backgroundColor: COLORS.primaryDark,
              margin: "0 4px",
            }}
          />

          <button
            type="button"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              padding: "4px 12px",
              borderRadius: "8px",
              backgroundColor: COLORS.primaryDark,
              color: COLORS.onPrimary,
              border: "1px solid rgba(255, 255, 255, 0.2)",
              cursor: "pointer",
              transition: "opacity 100ms ease-out",
            }}
          >
            <MapPin size={14} aria-hidden="true" />
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize: "12px",
                lineHeight: "16px",
                fontWeight: 600,
              }}
            >
              Main Branch
            </span>
            <ChevronDown size={14} aria-hidden="true" />
          </button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button
            type="button"
            onClick={() => navigate("/select-application")}
            onMouseEnter={() => setHoveredApps(true)}
            onMouseLeave={() => setHoveredApps(false)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "8px 12px",
              borderRadius: "8px",
              backgroundColor: hoveredApps
                ? COLORS.primaryTint
                : COLORS.surfaceCard,
              color: COLORS.primary,
              border: "none",
              cursor: "pointer",
              transition: "background-color 100ms ease-out",
            }}
          >
            <LayoutGrid size={16} aria-hidden="true" />
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize: "13px",
                lineHeight: "18px",
                fontWeight: 600,
              }}
            >
              Applications
            </span>
          </button>

          <button
            type="button"
            aria-label="Home"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              backgroundColor: COLORS.primaryDark,
              color: COLORS.onPrimary,
              border: "1px solid rgba(255, 255, 255, 0.25)",
              cursor: "pointer",
              transition: "opacity 100ms ease-out",
            }}
          >
            <Home size={16} aria-hidden="true" />
          </button>

          <button
            type="button"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "4px 12px",
              borderRadius: "8px",
              backgroundColor: COLORS.primaryDark,
              color: COLORS.onPrimary,
              border: "1px solid rgba(255, 255, 255, 0.25)",
              cursor: "pointer",
            }}
          >
            <span
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "9999px",
                backgroundColor: COLORS.primary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: "12px",
                  lineHeight: "14px",
                  letterSpacing: "0.4px",
                  fontWeight: 600,
                }}
              >
                MS
              </span>
            </span>
            <span
              style={{
                display: "flex",
                flexDirection: "column",
                textAlign: "left",
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: "12px",
                  lineHeight: 1.25,
                  fontWeight: 600,
                }}
              >
                MANIKANDAN S
              </span>
              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: "12px",
                  lineHeight: 1.25,
                  fontWeight: 400,
                  color: COLORS.primaryTint,
                }}
              >
                Admin
              </span>
            </span>
            <ChevronDown size={14} aria-hidden="true" />
          </button>

          <div
            style={{
              padding: "4px 12px",
              borderRadius: "8px",
              backgroundColor: COLORS.surfaceCard,
              color: COLORS.primary,
              display: "flex",
              alignItems: "center",
              gap: "4px",
              flexShrink: 0,
            }}
          >
            <Hospital size={16} aria-hidden="true" />
            <span
              style={{
                fontFamily: FONTS.headline,
                fontSize: "12px",
                lineHeight: "14px",
                letterSpacing: "0.4px",
                fontWeight: 600,
              }}
            >
              NAVIRA
            </span>
          </div>
        </div>
      </header>

      {/* Body Shell: Sidebar + Main Content */}
      <div style={{ display: "flex", flex: 1 }}>
        {/* Persistent Left Sidebar */}
        <aside
          style={{
            width: sidebarCollapsed ? "72px" : "224px",
            flexShrink: 0,
            backgroundColor: COLORS.sidebarBg,
            color: COLORS.onSidebar,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "12px",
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
                justifyContent: sidebarCollapsed ? "center" : "space-between",
                marginBottom: "16px",
              }}
            >
              {!sidebarCollapsed && (
                <div
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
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
                onClick={() => setSidebarCollapsed((prev) => !prev)}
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
            {!sidebarCollapsed && (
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
                      if (item.path) {
                        navigate(item.path);
                      }
                    }}
                    onMouseEnter={() => setHoveredNav(item.id)}
                    onMouseLeave={() => setHoveredNav(null)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: sidebarCollapsed ? "center" : "flex-start",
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
                      color:
                        isActive || isHovered
                          ? COLORS.onSidebar
                          : COLORS.sidebarMuted,
                      transition: "background-color 100ms ease-out, color 100ms ease-out",
                    }}
                  >
                    <span
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "6px",
                        backgroundColor: isActive
                          ? COLORS.primary
                          : COLORS.sidebarBgDeep,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={14} aria-hidden="true" />
                    </span>
                    {!sidebarCollapsed && (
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

            {!sidebarCollapsed && (
              <div
                style={{
                  marginTop: "16px",
                  paddingTop: "12px",
                  borderTop: "1px solid rgba(255, 255, 255, 0.15)",
                }}
              >
                <button
                  type="button"
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "4px 8px",
                    backgroundColor: "transparent",
                    border: "none",
                    color: COLORS.sidebarMuted,
                    cursor: "pointer",
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.body,
                      fontSize: "12px",
                      lineHeight: "14px",
                      letterSpacing: "0.4px",
                      fontWeight: 600,
                      textTransform: "uppercase",
                    }}
                  >
                    REPORTS
                  </span>
                  <ChevronRight size={14} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              paddingTop: "16px",
            }}
          >
            <button
              type="button"
              onClick={() => navigate("/select-application")}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: sidebarCollapsed ? "center" : "space-between",
                padding: "8px 12px",
                borderRadius: "8px",
                backgroundColor: COLORS.sidebarBgDeep,
                border: "1px solid rgba(255, 255, 255, 0.15)",
                color: COLORS.onSidebar,
                cursor: "pointer",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <LayoutGrid
                  size={14}
                  color={COLORS.sidebarMuted}
                  aria-hidden="true"
                />
                {!sidebarCollapsed && (
                  <span
                    style={{
                      fontFamily: FONTS.body,
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: 600,
                    }}
                  >
                    All Applications
                  </span>
                )}
              </span>
              {!sidebarCollapsed && (
                <ChevronRight
                  size={14}
                  color={COLORS.sidebarMuted}
                  aria-hidden="true"
                />
              )}
            </button>

            <div
              style={{
                borderRadius: "8px",
                backgroundColor: COLORS.surfaceCard,
                padding: "8px 12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
            >
              <span
                style={{
                  width: "16px",
                  height: "16px",
                  borderRadius: "4px",
                  backgroundColor: COLORS.error,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: COLORS.onError,
                  flexShrink: 0,
                }}
              >
                <Zap size={11} aria-hidden="true" />
              </span>
              {!sidebarCollapsed && (
                <span
                  style={{
                    fontFamily: FONTS.headline,
                    fontSize: "14px",
                    lineHeight: "20px",
                    fontWeight: 600,
                    color: COLORS.sidebarBg,
                  }}
                >
                  s3 infosystem
                </span>
              )}
            </div>
          </div>
        </aside>

        {/* Main Workspace */}
        <main
          style={{
            flex: 1,
            backgroundColor: COLORS.surface,
            display: "flex",
            flexDirection: "column",
            paddingBottom: "96px",
            minWidth: 0,
          }}
        >
          {/* Breadcrumb Bar */}
          <div
            style={{
              backgroundColor: COLORS.surfaceCard,
              borderBottom: `1px solid ${COLORS.outline}`,
              padding: "8px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: 400,
                  color: COLORS.onSurfaceMuted,
                }}
              >
                EMR
              </span>
              <ChevronRight
                size={12}
                color={COLORS.onSurfaceMuted}
                aria-hidden="true"
              />
              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: 600,
                  color: COLORS.onSurface,
                }}
              >
                EMR — Patient Queue
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                color: COLORS.onSurfaceMuted,
              }}
            >
              <Calendar size={13} aria-hidden="true" />
              <span
                style={{
                  fontFamily: FONTS.body,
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

          {/* Screen Content */}
          <div
            style={{
              padding: "16px",
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {/* Main Queue Container Card */}
            <section
              style={{
                backgroundColor: COLORS.surfaceCard,
                border: `1px solid ${COLORS.outline}`,
                borderRadius: "12px",
                boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Filter Toolbar */}
              <div
                style={{
                  padding: "16px",
                  borderBottom: `1px solid ${COLORS.outline}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {/* Row 1: Doctor Pill + Date + Search Inputs */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      backgroundColor: COLORS.primary,
                      borderRadius: "12px",
                      padding: "8px 12px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.body,
                        fontSize: "12px",
                        lineHeight: "14px",
                        letterSpacing: "0.4px",
                        fontWeight: 600,
                        color: COLORS.onPrimary,
                        textTransform: "uppercase",
                      }}
                    >
                      ADMIN — EMR
                    </span>
                    <select
                      aria-label="Select Doctor"
                      value={doctor}
                      onChange={(e) => setDoctor(e.target.value)}
                      style={{
                        borderRadius: "6px",
                        backgroundColor: COLORS.surfaceCard,
                        color: COLORS.onSurface,
                        border: "none",
                        padding: "4px 28px 4px 8px",
                        fontFamily: FONTS.body,
                        fontSize: "12px",
                        lineHeight: "16px",
                        fontWeight: 600,
                        outline: "none",
                        cursor: "pointer",
                      }}
                    >
                      <option value="All Doctors">All Doctors</option>
                      {doctorOptions.map((doc) => (
                        <option key={doc} value={doc}>
                          {doc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div
                    style={{ display: "flex", alignItems: "center", gap: "8px" }}
                  >
                    <label
                      htmlFor="queue-date"
                      style={{
                        fontFamily: FONTS.body,
                        fontSize: "13px",
                        lineHeight: "18px",
                        fontWeight: 400,
                        color: COLORS.onSurfaceMuted,
                      }}
                    >
                      Date:
                    </label>
                    <div
                      style={{
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <input
                        id="queue-date"
                        type="text"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        style={{
                          ...inputBaseStyle,
                          width: "128px",
                          paddingRight: "32px",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      />
                      <Calendar
                        size={14}
                        color={COLORS.onSurfaceMuted}
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          right: "10px",
                          pointerEvents: "none",
                        }}
                      />
                    </div>
                  </div>

                  <input
                    type="text"
                    aria-label="UHID"
                    placeholder="UHID"
                    value={uhid}
                    onChange={(e) => setUhid(e.target.value)}
                    style={{ ...inputBaseStyle, width: "112px" }}
                  />
                  <input
                    type="text"
                    aria-label="Patient Name"
                    placeholder="Patient Name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    style={{ ...inputBaseStyle, flex: 1, minWidth: "160px" }}
                  />
                  <input
                    type="text"
                    aria-label="Mobile"
                    placeholder="Mobile"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    style={{ ...inputBaseStyle, width: "128px" }}
                  />
                  <input
                    type="text"
                    aria-label="Token"
                    placeholder="Token"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    style={{ ...inputBaseStyle, width: "96px" }}
                  />
                </div>

                {/* Row 2: Status Filter Pills + Refresh */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  {STATUS_PILLS.map((pill) => {
                    const isSelected = selectedStatus === pill.key;
                    return (
                      <button
                        key={pill.key}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedStatus((prev) =>
                            prev === pill.key ? null : pill.key
                          )
                        }
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "4px 12px",
                          borderRadius: "9999px",
                          backgroundColor: pill.bg,
                          border: `1px solid ${pill.border}`,
                          outline: isSelected ? `2px solid ${pill.badge}` : "none",
                          outlineOffset: "1px",
                          color: pill.text,
                          cursor: "pointer",
                        }}
                      >
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "20px",
                            height: "20px",
                            borderRadius: "9999px",
                            backgroundColor: pill.badge,
                            color: COLORS.onPrimary,
                          }}
                        >
                          <span
                            style={{
                              fontFamily: FONTS.body,
                              fontSize: "12px",
                              lineHeight: "14px",
                              letterSpacing: "0.4px",
                              fontWeight: 600,
                              fontVariantNumeric: "tabular-nums",
                            }}
                          >
                            {pillCounts[pill.key] ?? pill.count}
                          </span>
                        </span>
                        <span
                          style={{
                            fontFamily: FONTS.body,
                            fontSize: "12px",
                            lineHeight: "16px",
                            fontWeight: 600,
                          }}
                        >
                          {pill.label}
                        </span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={handleRefresh}
                    onMouseEnter={() => setHoveredRefresh(true)}
                    onMouseLeave={() => setHoveredRefresh(false)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      padding: "4px 16px",
                      borderRadius: "6px",
                      backgroundColor: hoveredRefresh
                        ? COLORS.surfaceSubtle
                        : COLORS.surfaceCard,
                      color: COLORS.onSurface,
                      border: `1px solid ${COLORS.outlineStrong}`,
                      cursor: "pointer",
                      transition: "background-color 100ms ease-out",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.body,
                        fontSize: "12px",
                        lineHeight: "16px",
                        fontWeight: 600,
                      }}
                    >
                      Refresh
                    </span>
                  </button>
                </div>
              </div>

              {/* Queue Table */}
              <div style={{ overflowX: "auto" }}>
                <table
                  style={{
                    width: "100%",
                    textAlign: "left",
                    borderCollapse: "collapse",
                  }}
                >
                  <thead style={{ borderBottom: `1px solid ${COLORS.outline}` }}>
                    <tr>
                      {TABLE_COLUMNS.map((col) => (
                        <th
                          key={col}
                          scope="col"
                          style={{
                            padding: "12px",
                            textTransform: "uppercase",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: FONTS.body,
                              fontSize: "12px",
                              lineHeight: "14px",
                              letterSpacing: "0.4px",
                              fontWeight: 600,
                              color: COLORS.onSurfaceMuted,
                            }}
                          >
                            {col}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {QUEUE_SECTIONS.map((section) => {
                      const sectionRows = filteredRecords.filter(
                        (item) => item.status === section.key
                      );
                      const showSection =
                        sectionRows.length > 0 ||
                        (section.alwaysShow && selectedStatus === null);

                      if (!showSection) return null;

                      return (
                        <Fragment key={section.key}>
                          <tr
                            style={{
                              backgroundColor: section.bg,
                              borderBottom: `1px solid ${COLORS.outline}`,
                            }}
                          >
                            <td
                              colSpan={TABLE_COLUMNS.length}
                              style={{ padding: "8px 16px" }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                }}
                              >
                                <span
                                  style={{
                                    fontFamily: FONTS.body,
                                    fontSize: "12px",
                                    lineHeight: "16px",
                                    fontWeight: 600,
                                    color: section.text,
                                    textTransform: "uppercase",
                                  }}
                                >
                                  {section.label}
                                </span>
                                <span
                                  style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    width: "20px",
                                    height: "20px",
                                    borderRadius: "9999px",
                                    backgroundColor: section.badge,
                                    color: COLORS.onPrimary,
                                  }}
                                >
                                  <span
                                    style={{
                                      fontFamily: FONTS.body,
                                      fontSize: "12px",
                                      lineHeight: "14px",
                                      letterSpacing: "0.4px",
                                      fontWeight: 600,
                                      fontVariantNumeric: "tabular-nums",
                                    }}
                                  >
                                    {sectionRows.length}
                                  </span>
                                </span>
                              </div>
                            </td>
                          </tr>

                          {sectionRows.length === 0 ? (
                            <tr
                              style={{
                                borderBottom: `1px solid ${COLORS.outline}`,
                              }}
                            >
                              <td
                                colSpan={TABLE_COLUMNS.length}
                                style={{
                                  padding: "24px 16px",
                                  textAlign: "center",
                                }}
                              >
                                <span
                                  style={{
                                    fontFamily: FONTS.body,
                                    fontSize: "13px",
                                    lineHeight: "18px",
                                    fontWeight: 400,
                                    color: COLORS.onSurfaceMuted,
                                  }}
                                >
                                  {section.emptyText}
                                </span>
                              </td>
                            </tr>
                          ) : (
                            sectionRows.map((row, index) => (
                              <tr
                                key={row.id}
                                style={{
                                  borderBottom: `1px solid ${COLORS.outline}`,
                                }}
                              >
                                <td style={{ padding: "12px" }}>{index + 1}</td>
                                <td style={{ padding: "12px", fontWeight: 600 }}>
                                  {row.token}
                                </td>
                                <td style={{ padding: "12px", fontWeight: 600, color: COLORS.primary }}>
                                  {row.uhid}
                                </td>
                                <td style={{ padding: "12px", fontWeight: 600 }}>
                                  {row.name}
                                </td>
                                <td style={{ padding: "12px" }}>{row.mobile}</td>
                                <td style={{ padding: "12px" }}>{row.dept}</td>
                                <td style={{ padding: "12px" }}>{row.scheme}</td>
                                <td style={{ padding: "12px" }}>{row.doctor}</td>
                                <td style={{ padding: "12px" }}>
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: "8px",
                                    }}
                                  >
                                    <div
                                      style={{
                                        width: "56px",
                                        height: "6px",
                                        borderRadius: "9999px",
                                        backgroundColor: COLORS.surfaceSubtle,
                                        overflow: "hidden",
                                      }}
                                    >
                                      <div
                                        style={{
                                          width: `${row.progress}%`,
                                          height: "100%",
                                          backgroundColor: section.badge,
                                        }}
                                      />
                                    </div>
                                    <span style={{ fontSize: "12px", color: COLORS.onSurfaceMuted }}>
                                      {row.progress}%
                                    </span>
                                  </div>
                                </td>
                                <td style={{ padding: "12px" }}>
                                  <span
                                    style={{
                                      display: "inline-flex",
                                      alignItems: "center",
                                      padding: "2px 10px",
                                      borderRadius: "9999px",
                                      backgroundColor: section.bg,
                                      color: section.text,
                                      fontSize: "12px",
                                      fontWeight: 600,
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    {section.statusLabel}
                                  </span>
                                </td>
                                <td style={{ padding: "12px" }}>
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: "6px",
                                      flexWrap: "wrap",
                                    }}
                                  >
                                    {row.status === "waiting" && (
                                      <button
                                        type="button"
                                        onClick={() => updateRecordStatus(row.id, "consult", 60)}
                                        style={{
                                          padding: "4px 10px",
                                          borderRadius: "6px",
                                          border: "none",
                                          backgroundColor: COLORS.primary,
                                          color: COLORS.onPrimary,
                                          fontSize: "12px",
                                          fontWeight: 600,
                                          cursor: "pointer",
                                        }}
                                      >
                                        Consult
                                      </button>
                                    )}
                                    {row.status === "consult" && (
                                      <button
                                        type="button"
                                        onClick={() => updateRecordStatus(row.id, "completed", 100)}
                                        style={{
                                          padding: "4px 10px",
                                          borderRadius: "6px",
                                          border: "none",
                                          backgroundColor: COLORS.completedBadge,
                                          color: COLORS.onPrimary,
                                          fontSize: "12px",
                                          fontWeight: 600,
                                          cursor: "pointer",
                                        }}
                                      >
                                        Complete
                                      </button>
                                    )}
                                    {(row.status === "waiting" || row.status === "consult") && (
                                      <button
                                        type="button"
                                        onClick={() => updateRecordStatus(row.id, "admitted", 100)}
                                        style={{
                                          padding: "4px 10px",
                                          borderRadius: "6px",
                                          border: `1px solid ${COLORS.outlineStrong}`,
                                          backgroundColor: COLORS.surfaceCard,
                                          color: COLORS.admittedText,
                                          fontSize: "12px",
                                          fontWeight: 600,
                                          cursor: "pointer",
                                        }}
                                      >
                                        Admit IP
                                      </button>
                                    )}
                                    {row.status === "completed" && (
                                      <button
                                        type="button"
                                        onClick={() => updateRecordStatus(row.id, "consult", 60)}
                                        style={{
                                          padding: "4px 10px",
                                          borderRadius: "6px",
                                          border: `1px solid ${COLORS.outlineStrong}`,
                                          backgroundColor: COLORS.surfaceCard,
                                          color: COLORS.onSurface,
                                          fontSize: "12px",
                                          fontWeight: 600,
                                          cursor: "pointer",
                                        }}
                                      >
                                        Reopen
                                      </button>
                                    )}
                                    {row.status === "admitted" && (
                                      <span style={{ fontSize: "12px", color: COLORS.admittedText, fontWeight: 600 }}>
                                        In IP
                                      </span>
                                    )}
                                    {row.status === "cancelled" && (
                                      <button
                                        type="button"
                                        onClick={() => updateRecordStatus(row.id, "waiting", 20)}
                                        style={{
                                          padding: "4px 10px",
                                          borderRadius: "6px",
                                          border: `1px solid ${COLORS.outlineStrong}`,
                                          backgroundColor: COLORS.surfaceCard,
                                          color: COLORS.onSurface,
                                          fontSize: "12px",
                                          fontWeight: 600,
                                          cursor: "pointer",
                                        }}
                                      >
                                        Restore
                                      </button>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Table Footer */}
              <div
                style={{
                  padding: "12px 16px",
                  borderTop: `1px solid ${COLORS.outline}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "12px" }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.body,
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: 400,
                      color: COLORS.onSurfaceMuted,
                    }}
                  >
                    Total:{" "}
                    <strong
                      style={{
                        color: COLORS.onSurface,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {records.length}
                    </strong>
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.body,
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: 400,
                      color: COLORS.onSurfaceMuted,
                    }}
                  >
                    Showing:{" "}
                    <strong
                      style={{
                        color: COLORS.onSurface,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {filteredRecords.length}
                    </strong>
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: "12px",
                    lineHeight: "16px",
                    fontWeight: 400,
                    color: COLORS.onSurfaceMuted,
                  }}
                >
                  {`Last updated: ${lastRefreshed.toLocaleTimeString("en-GB")} · Auto-refreshes every ${autoRefreshSeconds}s`}
                </span>
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* Bottom-Right Floating IP Badge */}
      <div
        style={{
          position: "fixed",
          bottom: "16px",
          right: "20px",
          zIndex: 20,
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          padding: "4px 12px",
          borderRadius: "9999px",
          backgroundColor: COLORS.surfaceCard,
          border: `1px solid ${COLORS.outline}`,
          boxShadow:
            "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Monitor size={14} color={COLORS.onSurfaceMuted} aria-hidden="true" />
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: "12px",
            lineHeight: "16px",
            fontWeight: 500,
            color: COLORS.onSurface,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          IP: 223.239.63.207
        </span>
      </div>
    </div>
  );
}