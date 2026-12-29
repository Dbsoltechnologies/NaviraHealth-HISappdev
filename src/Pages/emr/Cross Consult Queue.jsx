import { useMemo, useState } from "react";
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
  waitingText: "#92400E",
  consultBg: "#E0F2FE",
  consultText: "#0369A1",
  completedBg: "#DCFCE7",
  completedText: "#166534",
  cancelledBg: "#F1F5F9",
  cancelledText: "#475569",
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

function formatDateDMY(offsetDays = 0) {
  const value = new Date();
  value.setDate(value.getDate() + offsetDays);
  const day = String(value.getDate()).padStart(2, "0");
  const month = String(value.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${value.getFullYear()}`;
}

const STATUS_PILLS = [
  {
    key: "all",
    label: "All",
    bg: COLORS.surfaceCard,
    border: `1px solid ${COLORS.outlineStrong}`,
    color: COLORS.onSurface,
  },
  {
    key: "pending",
    label: "Pending",
    bg: COLORS.waitingText,
    border: "none",
    color: COLORS.onPrimary,
  },
  {
    key: "accepted",
    label: "Accepted",
    bg: COLORS.consultBg,
    border: "1px solid rgba(3, 105, 161, 0.3)",
    color: COLORS.consultText,
  },
  {
    key: "completed",
    label: "Completed",
    bg: COLORS.completedBg,
    border: "1px solid rgba(21, 128, 61, 0.3)",
    color: COLORS.completedText,
  },
  {
    key: "cancelled",
    label: "Cancelled",
    bg: COLORS.cancelledBg,
    border: "1px solid rgba(100, 116, 139, 0.3)",
    color: COLORS.cancelledText,
  },
];

const STATUS_META = {
  pending: { label: "Pending", bg: "#FEF3C7", text: COLORS.waitingText },
  accepted: { label: "Accepted", bg: COLORS.consultBg, text: COLORS.consultText },
  completed: { label: "Completed", bg: COLORS.completedBg, text: COLORS.completedText },
  cancelled: { label: "Cancelled", bg: COLORS.cancelledBg, text: COLORS.cancelledText },
};

const PRIORITY_META = {
  Urgent: { bg: "#FEE2E2", text: COLORS.error },
  High: { bg: "#FEF3C7", text: COLORS.waitingText },
  Routine: { bg: COLORS.consultBg, text: COLORS.consultText },
};

const DEFAULT_CONSULTS = [
  { id: "cc-1", requestNo: "CC-1001", token: 1, uhid: "MRN-24501", patient: "Arjun Krishnan", fromDept: "Cardiology", fromDoctor: "Dr. Kapoor", toDept: "General Medicine", toDoctor: "Dr. Manikandan S", reason: "Breathlessness with hypertension", priority: "Urgent", status: "pending", tab: "incoming", date: formatDateDMY() },
  { id: "cc-2", requestNo: "CC-1002", token: 7, uhid: "MRN-24507", patient: "Sneha Patil", fromDept: "ENT", fromDoctor: "Dr. Nair", toDept: "General Medicine", toDoctor: "Dr. Manikandan S", reason: "Recurrent sinusitis evaluation", priority: "Routine", status: "pending", tab: "incoming", date: formatDateDMY() },
  { id: "cc-3", requestNo: "CC-1003", token: 3, uhid: "MRN-24503", patient: "Meera Iyer", fromDept: "Pediatrics", fromDoctor: "Dr. Kapoor", toDept: "General Medicine", toDoctor: "Dr. Manikandan S", reason: "Fever workup opinion", priority: "High", status: "accepted", tab: "incoming", date: formatDateDMY() },
  { id: "cc-4", requestNo: "CC-1004", token: 6, uhid: "MRN-24506", patient: "Vikram Rao", fromDept: "Cardiology", fromDoctor: "Dr. Kapoor", toDept: "General Medicine", toDoctor: "Dr. Manikandan S", reason: "Cardiac clearance review", priority: "Routine", status: "completed", tab: "incoming", date: formatDateDMY() },
  { id: "cc-5", requestNo: "CC-1005", token: 2, uhid: "MRN-24508", patient: "Priya Menon", fromDept: "Cardiology", fromDoctor: "Dr. Bose", toDept: "General Medicine", toDoctor: "Dr. Manikandan S", reason: "Diabetes co-management", priority: "Routine", status: "pending", tab: "incoming", date: formatDateDMY(-1) },
  { id: "cc-6", requestNo: "CC-1006", token: 5, uhid: "MRN-24505", patient: "Fatima Khan", fromDept: "Dermatology", fromDoctor: "Dr. Bose", toDept: "General Medicine", toDoctor: "Dr. Manikandan S", reason: "Steroid protocol opinion", priority: "Routine", status: "cancelled", tab: "incoming", date: formatDateDMY() },
  { id: "cc-7", requestNo: "CC-2001", token: 4, uhid: "MRN-24504", patient: "Rohan Verma", fromDept: "General Medicine", fromDoctor: "Dr. Manikandan S", toDept: "Orthopaedics", toDoctor: "Dr. Shah", reason: "Knee pain imaging advice", priority: "Routine", status: "pending", tab: "sent", date: formatDateDMY() },
  { id: "cc-8", requestNo: "CC-2002", token: 9, uhid: "MRN-24509", patient: "Kiran Desai", fromDept: "General Medicine", fromDoctor: "Dr. Manikandan S", toDept: "Cardiology", toDoctor: "Dr. Kapoor", reason: "ECG changes evaluation", priority: "Urgent", status: "pending", tab: "sent", date: formatDateDMY() },
  { id: "cc-9", requestNo: "CC-2003", token: 10, uhid: "MRN-24510", patient: "Sana Mir", fromDept: "General Medicine", fromDoctor: "Dr. Manikandan S", toDept: "Pediatrics", toDoctor: "Dr. Nair", reason: "Pediatric dosing review", priority: "Routine", status: "accepted", tab: "sent", date: formatDateDMY() },
  { id: "cc-10", requestNo: "CC-2004", token: 2, uhid: "MRN-24502", patient: "Aarav Sharma", fromDept: "General Medicine", fromDoctor: "Dr. Manikandan S", toDept: "ENT", toDoctor: "Dr. Bose", reason: "Persistent throat pain", priority: "Routine", status: "completed", tab: "sent", date: formatDateDMY() },
  { id: "cc-11", requestNo: "CC-2005", token: 1, uhid: "MRN-24501", patient: "Arjun Krishnan", fromDept: "General Medicine", fromDoctor: "Dr. Manikandan S", toDept: "Dermatology", toDoctor: "Dr. Bose", reason: "Drug rash assessment", priority: "High", status: "cancelled", tab: "sent", date: formatDateDMY() },
];

export default function CrossConsultQueue({
  initialConsults = DEFAULT_CONSULTS,
  initialDate = formatDateDMY(),
  initialTab = "incoming",
  initialStatus = "pending",
} = {}) {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("cross-consult");
  const [hoveredNav, setHoveredNav] = useState(null);
  const [hoveredApps, setHoveredApps] = useState(false);
  const [hoveredBtn, setHoveredBtn] = useState(null);
  const [hoveredTab, setHoveredTab] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [consults, setConsults] = useState(() => initialConsults);
  const [consultDate, setConsultDate] = useState(initialDate);
  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedStatus, setSelectedStatus] = useState(initialStatus);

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

  const tabDateRecords = useMemo(() => {
    const dateQuery = consultDate.trim();
    return consults.filter(
      (item) =>
        item.tab === activeTab &&
        (!dateQuery || item.date.includes(dateQuery))
    );
  }, [consults, activeTab, consultDate]);

  const statusCounts = useMemo(() => {
    const counts = { all: tabDateRecords.length };
    STATUS_PILLS.forEach((pill) => {
      if (pill.key !== "all") {
        counts[pill.key] = tabDateRecords.filter(
          (item) => item.status === pill.key
        ).length;
      }
    });
    return counts;
  }, [tabDateRecords]);

  const filteredConsults = useMemo(
    () =>
      tabDateRecords.filter(
        (item) => selectedStatus === "all" || item.status === selectedStatus
      ),
    [tabDateRecords, selectedStatus]
  );

  const updateConsultStatus = (id, nextStatus) => {
    setConsults((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      )
    );
  };

  const handleRefresh = () => {
    setConsults(initialConsults);
    setConsultDate(initialDate);
    setActiveTab(initialTab);
    setSelectedStatus(initialStatus);
  };

  const secondaryButtonStyle = (id) => ({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "8px 12px",
    borderRadius: "6px",
    backgroundColor:
      hoveredBtn === id ? COLORS.surfaceSubtle : COLORS.surfaceCard,
    color: COLORS.onSurface,
    border: `1px solid ${COLORS.outlineStrong}`,
    cursor: "pointer",
    transition: "background-color 100ms ease-out",
  });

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
          height: "56px",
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
                      justifyContent: sidebarCollapsed
                        ? "center"
                        : "flex-start",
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
                      transition:
                        "background-color 100ms ease-out, color 100ms ease-out",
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
                Cross Consult Queue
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

          {/* Page Header */}
          <div
            style={{
              backgroundColor: COLORS.surfaceCard,
              borderBottom: `1px solid ${COLORS.outline}`,
              padding: "12px 20px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "12px",
              }}
            >
              <h1
                style={{
                  margin: 0,
                  fontFamily: FONTS.headline,
                  fontSize: "20px",
                  lineHeight: "28px",
                  letterSpacing: "-0.2px",
                  fontWeight: 600,
                  color: COLORS.onSurface,
                }}
              >
                Cross Consultation Queue
              </h1>
              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: "13px",
                  lineHeight: "18px",
                  fontWeight: 400,
                  color: COLORS.onSurfaceMuted,
                }}
              >
                Dr. MANIKANDAN S
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <input
                  type="text"
                  aria-label="Consult Date"
                  value={consultDate}
                  onChange={(e) => setConsultDate(e.target.value)}
                  style={{
                    width: "144px",
                    boxSizing: "border-box",
                    padding: "8px 36px 8px 12px",
                    borderRadius: "6px",
                    backgroundColor: COLORS.surfaceCard,
                    border: `1px solid ${COLORS.outlineStrong}`,
                    fontFamily: FONTS.body,
                    fontSize: "13px",
                    lineHeight: "18px",
                    fontWeight: 400,
                    color: COLORS.onSurface,
                    fontVariantNumeric: "tabular-nums",
                    outline: "none",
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

              <button
                type="button"
                onClick={() => setConsultDate("")}
                onMouseEnter={() => setHoveredBtn("all-dates")}
                onMouseLeave={() => setHoveredBtn(null)}
                style={secondaryButtonStyle("all-dates")}
              >
                <span
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: "12px",
                    lineHeight: "16px",
                    fontWeight: 600,
                  }}
                >
                  All Dates
                </span>
              </button>

              <button
                type="button"
                onClick={handleRefresh}
                onMouseEnter={() => setHoveredBtn("refresh")}
                onMouseLeave={() => setHoveredBtn(null)}
                style={secondaryButtonStyle("refresh")}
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

          {/* Tabs Bar */}
          <div
            style={{
              backgroundColor: COLORS.surfaceCard,
              borderBottom: `1px solid ${COLORS.outline}`,
              padding: "0 20px",
            }}
          >
            <div
              role="tablist"
              aria-label="Cross consult views"
              style={{ display: "flex", alignItems: "center", gap: "24px" }}
            >
              {[
                { id: "incoming", label: "Incoming Requests" },
                { id: "sent", label: "My Sent Requests" },
              ].map((tab) => {
                const isSelected = activeTab === tab.id;
                const isHovered = hoveredTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onMouseEnter={() => setHoveredTab(tab.id)}
                    onMouseLeave={() => setHoveredTab(null)}
                    style={{
                      padding: "12px 0",
                      backgroundColor: "transparent",
                      border: "none",
                      borderBottom: isSelected
                        ? `2px solid ${COLORS.primary}`
                        : "2px solid transparent",
                      color: isSelected
                        ? COLORS.primary
                        : isHovered
                        ? COLORS.onSurface
                        : COLORS.onSurfaceMuted,
                      cursor: "pointer",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.body,
                        fontSize: "13px",
                        lineHeight: "18px",
                        fontWeight: 600,
                      }}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Screen Content */}
          <div
            role="tabpanel"
            id={`panel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
            style={{
              padding: "16px",
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {/* Status Filter Pills */}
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
                    onClick={() => setSelectedStatus(pill.key)}
                    style={{
                      padding: "4px 12px",
                      borderRadius: "9999px",
                      backgroundColor: pill.bg,
                      border: pill.border,
                      color: pill.color,
                      cursor: "pointer",
                      outline:
                        isSelected && pill.key !== "pending"
                          ? `2px solid ${COLORS.primary}`
                          : "none",
                      outlineOffset: "1px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.body,
                        fontSize: "12px",
                        lineHeight: "16px",
                        fontWeight: 600,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {`${pill.label} (${statusCounts[pill.key] ?? 0})`}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Consultation List or Empty State */}
            {filteredConsults.length === 0 ? (
              <section
                style={{
                  backgroundColor: COLORS.surfaceCard,
                  border: `1px solid ${COLORS.outline}`,
                  borderRadius: "12px",
                  padding: "24px 20px",
                  boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  minHeight: "256px",
                  textAlign: "center",
                }}
              >
                <Stethoscope
                  size={20}
                  color={COLORS.onSurfaceMuted}
                  aria-hidden="true"
                />
                <h2
                  style={{
                    margin: 0,
                    fontFamily: FONTS.headline,
                    fontSize: "14px",
                    lineHeight: "20px",
                    fontWeight: 600,
                    color: COLORS.onSurfaceMuted,
                  }}
                >
                  {selectedStatus !== "all"
                    ? `No ${STATUS_META[selectedStatus]?.label.toLowerCase() || selectedStatus} consultations`
                    : activeTab === "incoming"
                    ? "No consultations"
                    : "No sent consultations"}
                </h2>
                <p
                  style={{
                    margin: 0,
                    fontFamily: FONTS.body,
                    fontSize: "12px",
                    lineHeight: "16px",
                    fontWeight: 400,
                    color: COLORS.onSurfaceMuted,
                  }}
                >
                  {activeTab === "incoming"
                    ? "No cross-consult requests match this filter"
                    : "No sent cross-consult requests match this filter"}
                </p>
                {(consultDate || selectedStatus !== "all") && (
                  <button
                    type="button"
                    onClick={() => {
                      setConsultDate("");
                      setSelectedStatus("all");
                    }}
                    onMouseEnter={() => setHoveredBtn("show-all")}
                    onMouseLeave={() => setHoveredBtn(null)}
                    style={{ ...secondaryButtonStyle("show-all"), marginTop: "8px" }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.body,
                        fontSize: "12px",
                        lineHeight: "16px",
                        fontWeight: 600,
                      }}
                    >
                      Show All {activeTab === "incoming" ? "Incoming" : "Sent"} Requests
                    </span>
                  </button>
                )}
              </section>
            ) : (
              <section
                style={{
                  backgroundColor: COLORS.surfaceCard,
                  border: `1px solid ${COLORS.outline}`,
                  borderRadius: "12px",
                  boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                  overflow: "hidden",
                }}
              >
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
                        {[
                          "S.NO",
                          "REQUEST NO",
                          "PATIENT",
                          "UHID",
                          activeTab === "incoming" ? "FROM" : "TO",
                          "REASON",
                          "PRIORITY",
                          "DATE",
                          "STATUS",
                          "ACTION",
                        ].map((col) => (
                          <th key={col} scope="col" style={{ padding: "12px", whiteSpace: "nowrap" }}>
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
                      {filteredConsults.map((item, index) => {
                        const statusMeta = STATUS_META[item.status] || STATUS_META.pending;
                        const priorityMeta = PRIORITY_META[item.priority] || PRIORITY_META.Routine;
                        return (
                          <tr
                            key={item.id}
                            style={{
                              borderBottom:
                                index < filteredConsults.length - 1
                                  ? `1px solid ${COLORS.outline}`
                                  : "none",
                            }}
                          >
                            <td style={{ padding: "12px" }}>{index + 1}</td>
                            <td style={{ padding: "12px", fontWeight: 600, color: COLORS.primary, whiteSpace: "nowrap" }}>
                              {item.requestNo}
                            </td>
                            <td style={{ padding: "12px", fontWeight: 600, whiteSpace: "nowrap" }}>
                              {item.patient}
                              <div style={{ fontSize: "12px", fontWeight: 400, color: COLORS.onSurfaceMuted }}>
                                Token #{item.token}
                              </div>
                            </td>
                            <td style={{ padding: "12px", whiteSpace: "nowrap" }}>{item.uhid}</td>
                            <td style={{ padding: "12px", whiteSpace: "nowrap" }}>
                              <div style={{ fontWeight: 600 }}>
                                {item.tab === "incoming" ? item.fromDoctor : item.toDoctor}
                              </div>
                              <div style={{ fontSize: "12px", color: COLORS.onSurfaceMuted }}>
                                {item.tab === "incoming" ? item.fromDept : item.toDept}
                              </div>
                            </td>
                            <td style={{ padding: "12px", minWidth: "180px" }}>{item.reason}</td>
                            <td style={{ padding: "12px" }}>
                              <span
                                style={{
                                  display: "inline-flex",
                                  padding: "2px 10px",
                                  borderRadius: "9999px",
                                  backgroundColor: priorityMeta.bg,
                                  color: priorityMeta.text,
                                  fontSize: "12px",
                                  fontWeight: 600,
                                }}
                              >
                                {item.priority}
                              </span>
                            </td>
                            <td style={{ padding: "12px", whiteSpace: "nowrap" }}>{item.date}</td>
                            <td style={{ padding: "12px" }}>
                              <span
                                style={{
                                  display: "inline-flex",
                                  padding: "2px 10px",
                                  borderRadius: "9999px",
                                  backgroundColor: statusMeta.bg,
                                  color: statusMeta.text,
                                  fontSize: "12px",
                                  fontWeight: 600,
                                }}
                              >
                                {statusMeta.label}
                              </span>
                            </td>
                            <td style={{ padding: "12px" }}>
                              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                                {item.status === "pending" && item.tab === "incoming" && (
                                  <button
                                    type="button"
                                    onClick={() => updateConsultStatus(item.id, "accepted")}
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
                                    Accept
                                  </button>
                                )}
                                {item.status === "accepted" && item.tab === "incoming" && (
                                  <button
                                    type="button"
                                    onClick={() => updateConsultStatus(item.id, "completed")}
                                    style={{
                                      padding: "4px 10px",
                                      borderRadius: "6px",
                                      border: "none",
                                      backgroundColor: COLORS.completedText,
                                      color: COLORS.onPrimary,
                                      fontSize: "12px",
                                      fontWeight: 600,
                                      cursor: "pointer",
                                    }}
                                  >
                                    Complete
                                  </button>
                                )}
                                {item.status === "pending" && (
                                  <button
                                    type="button"
                                    onClick={() => updateConsultStatus(item.id, "cancelled")}
                                    style={{
                                      padding: "4px 10px",
                                      borderRadius: "6px",
                                      border: `1px solid ${COLORS.outlineStrong}`,
                                      backgroundColor: COLORS.surfaceCard,
                                      color: COLORS.cancelledText,
                                      fontSize: "12px",
                                      fontWeight: 600,
                                      cursor: "pointer",
                                    }}
                                  >
                                    {item.tab === "incoming" ? "Decline" : "Cancel"}
                                  </button>
                                )}
                                {(item.status === "completed" || item.status === "cancelled") && (
                                  <span style={{ fontSize: "12px", color: COLORS.onSurfaceMuted }}>
                                    {statusMeta.label}
                                  </span>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div
                  style={{
                    padding: "12px 16px",
                    borderTop: `1px solid ${COLORS.outline}`,
                    fontFamily: FONTS.body,
                    fontSize: "12px",
                    color: COLORS.onSurfaceMuted,
                  }}
                >
                  Showing <strong style={{ color: COLORS.onSurface }}>{filteredConsults.length}</strong> of{" "}
                  <strong style={{ color: COLORS.onSurface }}>{tabDateRecords.length}</strong>{" "}
                  {activeTab === "incoming" ? "incoming" : "sent"} requests
                  {!consultDate ? " (all dates)" : ` for ${consultDate}`}
                </div>
              </section>
            )}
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