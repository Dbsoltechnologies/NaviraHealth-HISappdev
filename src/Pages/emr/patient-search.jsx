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

const labelStyle = {
  fontFamily: FONTS.body,
  fontSize: "12px",
  lineHeight: "16px",
  fontWeight: 600,
  color: COLORS.onSurfaceMuted,
};

const fieldWrapperStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const DEFAULT_FILTERS = {
  uhid: "",
  patientName: "",
  mobile: "",
  aadhaar: "",
  dob: "",
  gender: "All",
};

const DEFAULT_PATIENTS = [
  { id: "pat-1", uhid: "MRN-24501", name: "Arjun Krishnan", gender: "Male", dob: "14-05-1988", mobile: "9845012340", aadhaar: "482917365012", dept: "General Medicine", doctor: "Dr. Manikandan S" },
  { id: "pat-2", uhid: "MRN-24502", name: "Aarav Sharma", gender: "Male", dob: "22-09-1992", mobile: "9845123456", aadhaar: "593018274615", dept: "General Medicine", doctor: "Dr. Nair" },
  { id: "pat-3", uhid: "MRN-24503", name: "Meera Iyer", gender: "Female", dob: "03-11-2018", mobile: "9845234567", aadhaar: "617284950324", dept: "Pediatrics", doctor: "Dr. Kapoor" },
  { id: "pat-4", uhid: "MRN-24504", name: "Rohan Verma", gender: "Male", dob: "19-02-1985", mobile: "9845345678", aadhaar: "728495061738", dept: "Orthopaedics", doctor: "Dr. Shah" },
  { id: "pat-5", uhid: "MRN-24505", name: "Fatima Khan", gender: "Female", dob: "27-07-1995", mobile: "9845456789", aadhaar: "839506172849", dept: "Dermatology", doctor: "Dr. Bose" },
  { id: "pat-6", uhid: "MRN-24506", name: "Vikram Rao", gender: "Male", dob: "11-12-1974", mobile: "9845567890", aadhaar: "940617283950", dept: "Cardiology", doctor: "Dr. Manikandan S" },
  { id: "pat-7", uhid: "MRN-24507", name: "Sneha Patil", gender: "Female", dob: "08-04-2001", mobile: "9845678901", aadhaar: "152738496051", dept: "ENT", doctor: "Dr. Nair" },
  { id: "pat-8", uhid: "MRN-24508", name: "Priya Menon", gender: "Female", dob: "30-01-1990", mobile: "9845789012", aadhaar: "263849507162", dept: "Cardiology", doctor: "Dr. Kapoor" },
  { id: "pat-9", uhid: "MRN-24509", name: "Kiran Desai", gender: "Male", dob: "16-08-1969", mobile: "9845890123", aadhaar: "374950618273", dept: "General Medicine", doctor: "Dr. Shah" },
  { id: "pat-10", uhid: "MRN-24510", name: "Sana Mir", gender: "Female", dob: "05-06-2015", mobile: "9845901234", aadhaar: "485061729384", dept: "Pediatrics", doctor: "Dr. Bose" },
];

const PATIENT_COLUMNS = [
  "S.NO",
  "UHID",
  "PATIENT NAME",
  "GENDER",
  "DATE OF BIRTH",
  "MOBILE",
  "AADHAAR",
  "DEPARTMENT",
  "DOCTOR",
];

function formatAadhaar(value) {
  return value.replace(/(\d{4})(?=\d)/g, "$1 ");
}

export default function PatientSearch({
  initialPatients = DEFAULT_PATIENTS,
  initialFilters = DEFAULT_FILTERS,
} = {}) {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("patient-search");
  const [hoveredNav, setHoveredNav] = useState(null);
  const [hoveredApps, setHoveredApps] = useState(false);
  const [hoveredClear, setHoveredClear] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [selectedUhid, setSelectedUhid] = useState(null);

  const [uhid, setUhid] = useState(initialFilters.uhid ?? "");
  const [patientName, setPatientName] = useState(initialFilters.patientName ?? "");
  const [mobile, setMobile] = useState(initialFilters.mobile ?? "");
  const [aadhaar, setAadhaar] = useState(initialFilters.aadhaar ?? "");
  const [dob, setDob] = useState(initialFilters.dob ?? "");
  const [gender, setGender] = useState(initialFilters.gender ?? "All");

  const getInputStyle = (name, bold = false) => {
    const isFocused = focusedField === name;
    return {
      width: "100%",
      boxSizing: "border-box",
      padding: isFocused ? "7px 11px" : "8px 12px",
      borderRadius: "6px",
      backgroundColor: COLORS.surfaceCard,
      border: isFocused
        ? `2px solid ${COLORS.primary}`
        : `1px solid ${COLORS.outlineStrong}`,
      fontFamily: FONTS.body,
      fontSize: bold ? "12px" : "13px",
      lineHeight: bold ? "16px" : "18px",
      fontWeight: bold ? 600 : 400,
      color: COLORS.onSurface,
      outline: "none",
    };
  };

  const handleClear = () => {
    setUhid(initialFilters.uhid ?? "");
    setPatientName(initialFilters.patientName ?? "");
    setMobile(initialFilters.mobile ?? "");
    setAadhaar(initialFilters.aadhaar ?? "");
    setDob(initialFilters.dob ?? "");
    setGender(initialFilters.gender ?? "All");
    setSelectedUhid(null);
  };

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

  const hasActiveFilters = Boolean(
    uhid || patientName || mobile || aadhaar || dob || gender !== "All"
  );

  const filteredPatients = useMemo(() => {
    const uhidQuery = uhid.trim().toLowerCase();
    const nameQuery = patientName.trim().toLowerCase();
    const mobileQuery = mobile.replace(/\D/g, "");
    const aadhaarQuery = aadhaar.replace(/\D/g, "");
    const dobQuery = dob.trim();

    return initialPatients.filter(
      (patient) =>
        (!uhidQuery || patient.uhid.toLowerCase().includes(uhidQuery)) &&
        (!nameQuery || patient.name.toLowerCase().includes(nameQuery)) &&
        (!mobileQuery || patient.mobile.includes(mobileQuery)) &&
        (!aadhaarQuery || patient.aadhaar.includes(aadhaarQuery)) &&
        (!dobQuery || patient.dob.includes(dobQuery)) &&
        (gender === "All" || patient.gender === gender)
    );
  }, [initialPatients, uhid, patientName, mobile, aadhaar, dob, gender]);

  const selectedPatient = useMemo(
    () => initialPatients.find((patient) => patient.uhid === selectedUhid) || null,
    [initialPatients, selectedUhid]
  );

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
                Patient Search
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
              Patient Search
            </h1>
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
            {/* Search Filter Card */}
            <section
              style={{
                backgroundColor: COLORS.surfaceCard,
                border: `1px solid ${COLORS.outline}`,
                borderRadius: "12px",
                padding: "20px",
                boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
                  gap: "12px",
                }}
              >
                <label style={fieldWrapperStyle}>
                  <span style={labelStyle}>UHID</span>
                  <input
                    type="text"
                    placeholder="MRN-24503"
                    autoFocus
                    value={uhid}
                    onChange={(e) => setUhid(e.target.value)}
                    onFocus={() => setFocusedField("uhid")}
                    onBlur={() => setFocusedField(null)}
                    style={getInputStyle("uhid")}
                  />
                </label>

                <label style={fieldWrapperStyle}>
                  <span style={labelStyle}>Patient Name</span>
                  <input
                    type="text"
                    placeholder="Patient Name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    onFocus={() => setFocusedField("patientName")}
                    onBlur={() => setFocusedField(null)}
                    style={getInputStyle("patientName")}
                  />
                </label>

                <label style={fieldWrapperStyle}>
                  <span style={labelStyle}>Mobile</span>
                  <input
                    type="tel"
                    placeholder="Mobile Number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    onFocus={() => setFocusedField("mobile")}
                    onBlur={() => setFocusedField(null)}
                    style={getInputStyle("mobile")}
                  />
                </label>

                <label style={fieldWrapperStyle}>
                  <span style={labelStyle}>Aadhaar</span>
                  <input
                    type="text"
                    placeholder="12-digit Aadhaar"
                    value={aadhaar}
                    onChange={(e) => setAadhaar(e.target.value)}
                    onFocus={() => setFocusedField("aadhaar")}
                    onBlur={() => setFocusedField(null)}
                    style={getInputStyle("aadhaar")}
                  />
                </label>

                <label style={fieldWrapperStyle}>
                  <span style={labelStyle}>Date of Birth</span>
                  <div
                    style={{
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <input
                      type="text"
                      placeholder="dd-mm-yyyy"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      onFocus={() => setFocusedField("dob")}
                      onBlur={() => setFocusedField(null)}
                      style={{
                        ...getInputStyle("dob", true),
                        paddingRight: "36px",
                      }}
                    />
                    <Calendar
                      size={14}
                      color={COLORS.onSurfaceMuted}
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        right: "12px",
                        pointerEvents: "none",
                      }}
                    />
                  </div>
                </label>

                <label style={fieldWrapperStyle}>
                  <span style={labelStyle}>Gender</span>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    onFocus={() => setFocusedField("gender")}
                    onBlur={() => setFocusedField(null)}
                    style={{
                      ...getInputStyle("gender", true),
                      cursor: "pointer",
                    }}
                  >
                    <option value="All">All</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleClear}
                  onMouseEnter={() => setHoveredClear(true)}
                  onMouseLeave={() => setHoveredClear(false)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "8px 24px",
                    borderRadius: "6px",
                    backgroundColor: hoveredClear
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
                      fontSize: "13px",
                      lineHeight: "18px",
                      fontWeight: 600,
                    }}
                  >
                    Clear
                  </span>
                </button>
              </div>
            </section>

            {/* Results Card */}
            <section
              style={{
                backgroundColor: COLORS.surfaceCard,
                border: `1px solid ${COLORS.outline}`,
                borderRadius: "12px",
                boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  padding: "12px 20px",
                  borderBottom: `1px solid ${COLORS.outline}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span
                    style={{
                      fontFamily: FONTS.headline,
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: 600,
                      color: COLORS.onSurface,
                    }}
                  >
                    {hasActiveFilters ? "Search Results" : "All Patients"}
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.body,
                      fontSize: "12px",
                      lineHeight: "16px",
                      color: COLORS.onSurfaceMuted,
                    }}
                  >
                    {hasActiveFilters
                      ? "Filtered by the criteria above"
                      : "Showing default patient records — enter at least 2 characters in any filter to narrow the results."}
                  </span>
                </div>
                <span
                  style={{
                    padding: "4px 12px",
                    borderRadius: "9999px",
                    backgroundColor: COLORS.primaryTint,
                    color: COLORS.primary,
                    fontFamily: FONTS.body,
                    fontSize: "12px",
                    fontWeight: 600,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {filteredPatients.length} {filteredPatients.length === 1 ? "patient" : "patients"}
                </span>
              </div>

              {filteredPatients.length === 0 ? (
                <div
                  style={{
                    padding: "32px 20px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "8px",
                    textAlign: "center",
                  }}
                >
                  <Search size={20} color={COLORS.onSurfaceMuted} aria-hidden="true" />
                  <p
                    style={{
                      margin: 0,
                      fontFamily: FONTS.body,
                      fontSize: "13px",
                      fontWeight: 600,
                      color: COLORS.onSurface,
                    }}
                  >
                    No patients found matching your search.
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: FONTS.body,
                      fontSize: "12px",
                      color: COLORS.onSurfaceMuted,
                    }}
                  >
                    Try different criteria or click Clear to reset the filters.
                  </p>
                </div>
              ) : (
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
                        {PATIENT_COLUMNS.map((col) => (
                          <th
                            key={col}
                            scope="col"
                            style={{ padding: "12px", whiteSpace: "nowrap" }}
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
                      {filteredPatients.map((patient, index) => {
                        const isSelected = selectedUhid === patient.uhid;
                        return (
                          <tr
                            key={patient.id}
                            onClick={() =>
                              setSelectedUhid(isSelected ? null : patient.uhid)
                            }
                            style={{
                              cursor: "pointer",
                              backgroundColor: isSelected
                                ? COLORS.primaryTint
                                : "transparent",
                              borderBottom:
                                index < filteredPatients.length - 1
                                  ? `1px solid ${COLORS.outline}`
                                  : "none",
                            }}
                          >
                            <td style={{ padding: "12px" }}>{index + 1}</td>
                            <td
                              style={{
                                padding: "12px",
                                fontWeight: 600,
                                color: COLORS.primary,
                                whiteSpace: "nowrap",
                              }}
                            >
                              {patient.uhid}
                            </td>
                            <td style={{ padding: "12px", fontWeight: 600, whiteSpace: "nowrap" }}>
                              {patient.name}
                            </td>
                            <td style={{ padding: "12px" }}>{patient.gender}</td>
                            <td style={{ padding: "12px", whiteSpace: "nowrap" }}>{patient.dob}</td>
                            <td style={{ padding: "12px", whiteSpace: "nowrap" }}>{patient.mobile}</td>
                            <td style={{ padding: "12px", whiteSpace: "nowrap" }}>
                              {formatAadhaar(patient.aadhaar)}
                            </td>
                            <td style={{ padding: "12px", whiteSpace: "nowrap" }}>{patient.dept}</td>
                            <td style={{ padding: "12px", whiteSpace: "nowrap" }}>{patient.doctor}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              <div
                style={{
                  padding: "12px 20px",
                  borderTop: `1px solid ${COLORS.outline}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "8px",
                  fontFamily: FONTS.body,
                  fontSize: "12px",
                  color: COLORS.onSurfaceMuted,
                }}
              >
                <span>
                  Showing <strong style={{ color: COLORS.onSurface }}>{filteredPatients.length}</strong> of{" "}
                  <strong style={{ color: COLORS.onSurface }}>{initialPatients.length}</strong> patients
                </span>
                <span>
                  {selectedPatient
                    ? `Selected: ${selectedPatient.name} (${selectedPatient.uhid})`
                    : "Click a row to select a patient"}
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