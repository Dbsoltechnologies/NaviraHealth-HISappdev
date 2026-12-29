import { useState } from "react";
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

const TABLE_COLUMNS = [
  "S.NO",
  "IP NO",
  "PATIENT",
  "DEPARTMENT",
  "YOUR STEP",
  "SENT BY",
  "SENT",
  "SIGNS NEXT",
];

export default function SummariesToSign() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("summaries");
  const [hoveredNav, setHoveredNav] = useState(null);
  const [hoveredApps, setHoveredApps] = useState(false);
  const [hoveredRefresh, setHoveredRefresh] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleRefresh = () => {
    // Hook up your API fetch/reload here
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
                Summaries to Sign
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
                Tue, 29 Dec, 2026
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
                flexWrap: "wrap",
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
                Discharge Summaries to Sign
              </h1>
              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: 400,
                  color: COLORS.onSurfaceMuted,
                }}
              >
                Summaries waiting for your signature — as the one who prepared,
                verified or approves them
              </span>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              onMouseEnter={() => setHoveredRefresh(true)}
              onMouseLeave={() => setHoveredRefresh(false)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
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
            <div
              style={{
                width: "100%",
                overflowX: "auto",
                backgroundColor: COLORS.surfaceCard,
                border: `1px solid ${COLORS.outline}`,
                borderRadius: "12px",
                boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
              }}
            >
              <table
                style={{
                  width: "100%",
                  textAlign: "left",
                  borderCollapse: "collapse",
                }}
              >
                <thead
                  style={{
                    borderBottom: `1px solid ${COLORS.outline}`,
                    backgroundColor: COLORS.surfaceCard,
                  }}
                >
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
                  <tr>
                    <td
                      colSpan={8}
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
                        No summary is waiting for your signature
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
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