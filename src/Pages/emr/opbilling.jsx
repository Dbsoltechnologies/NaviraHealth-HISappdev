import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Stethoscope,
  PanelLeftClose,
  Search,
  ClipboardList,
  ClipboardCheck,
  CreditCard,
  ChevronRight,
  Calendar,} from "lucide-react";
import EmrHeader from "./EmrHeader";
import EmrReportsMenu from "./EmrReportsMenu";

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
  actionGreen: "#15803D",
  onActionGreen: "#FFFFFF",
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
  { id: "op-billing", label: "OP Billing", icon: CreditCard, path: "/emr/op-billing" },
];

const TABLE_COLUMNS = [
  "#",
  "UHID",
  "PATIENT NAME",
  "VISIT NO",
  "VISIT DATE",
  "AGE / SEX",
  "MOBILE",
  "DEPARTMENT",
  "DOCTOR",
  "PAYMENT TYPE",
  "BILL AMOUNT",
  "PAID",
  "REFUNDED",
  "BALANCE",
  "ACTIONS",
];

const fieldWrapperStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const fieldLabelStyle = {
  fontFamily: FONTS.body,
  fontSize: "12px",
  lineHeight: "14px",
  letterSpacing: "0.4px",
  fontWeight: 600,
  color: COLORS.onSurfaceMuted,
  textTransform: "uppercase",
};

const inputBaseStyle = {
  width: "100%",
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

export default function OPBilling() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("op-billing");
  const [hoveredNav, setHoveredNav] = useState(null);
  const [hoveredBtn, setHoveredBtn] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [fromDate, setFromDate] = useState("29-12-2026");
  const [toDate, setToDate] = useState("29-12-2026");
  const [uhid, setUhid] = useState("");
  const [patientName, setPatientName] = useState("");
  const [mobile, setMobile] = useState("");

  const handleSearch = () => {
    // Hook up your OP billing search here
  };

  const handleReset = () => {
    setFromDate("29-12-2026");
    setToDate("29-12-2026");
    setUhid("");
    setPatientName("");
    setMobile("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        paddingTop: "68px",
        display: "flex",
        flexDirection: "column",
        backgroundColor: COLORS.surface,
        color: COLORS.onSurface,
        fontFamily: FONTS.body,
        boxSizing: "border-box",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      <EmrHeader />

      {/* Body Shell: Sidebar + Main Content */}
      <div style={{ display: "flex", flex: 1 }}>
        {/* Persistent Left Sidebar */}
        <aside
          className="emr-sidebar-scroll"
          style={{
            position: "fixed",
            top: "68px",
            left: 0,
            bottom: 0,
            zIndex: 4,
            width: sidebarCollapsed ? "72px" : "224px",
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

            <EmrReportsMenu
              activeNav={activeNav}
              setActiveNav={setActiveNav}
              hoveredNav={hoveredNav}
              setHoveredNav={setHoveredNav}
              navigate={navigate}
            />
          </div>
        </aside>

        {/* Main Workspace */}
        <main
          className="emr-sidebar-scroll"
          style={{
            position: "fixed",
            top: "68px",
            left: sidebarCollapsed ? "72px" : "224px",
            right: 0,
            bottom: 0,
            overflowY: "auto",
            overflowX: "hidden",
            backgroundColor: COLORS.surface,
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
                OP Billing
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
              Outpatient List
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
            {/* Filter Card */}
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
                  gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
                  gap: "12px",
                }}
              >
                <label style={fieldWrapperStyle}>
                  <span style={fieldLabelStyle}>FROM DATE</span>
                  <div
                    style={{
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <input
                      type="text"
                      value={fromDate}
                      onChange={(e) => setFromDate(e.target.value)}
                      style={{
                        ...inputBaseStyle,
                        paddingRight: "36px",
                        fontVariantNumeric: "tabular-nums",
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
                  <span style={fieldLabelStyle}>TO DATE</span>
                  <div
                    style={{
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <input
                      type="text"
                      value={toDate}
                      onChange={(e) => setToDate(e.target.value)}
                      style={{
                        ...inputBaseStyle,
                        paddingRight: "36px",
                        fontVariantNumeric: "tabular-nums",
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
                  <span style={fieldLabelStyle}>UHID</span>
                  <input
                    type="text"
                    placeholder="UHID"
                    value={uhid}
                    onChange={(e) => setUhid(e.target.value)}
                    style={inputBaseStyle}
                  />
                </label>

                <label style={fieldWrapperStyle}>
                  <span style={fieldLabelStyle}>PATIENT NAME</span>
                  <input
                    type="text"
                    placeholder="Patient Name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    style={inputBaseStyle}
                  />
                </label>

                <label style={fieldWrapperStyle}>
                  <span style={fieldLabelStyle}>MOBILE</span>
                  <input
                    type="tel"
                    placeholder="Mobile"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    style={inputBaseStyle}
                  />
                </label>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <button
                  type="button"
                  onClick={handleSearch}
                  onMouseEnter={() => setHoveredBtn("search")}
                  onMouseLeave={() => setHoveredBtn(null)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "8px 16px",
                    borderRadius: "6px",
                    backgroundColor: COLORS.actionGreen,
                    color: COLORS.onActionGreen,
                    border: "none",
                    opacity: hoveredBtn === "search" ? 0.95 : 1,
                    cursor: "pointer",
                    transition: "opacity 100ms ease-out",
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
                    Search
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  onMouseEnter={() => setHoveredBtn("reset")}
                  onMouseLeave={() => setHoveredBtn(null)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "8px 16px",
                    borderRadius: "6px",
                    backgroundColor:
                      hoveredBtn === "reset"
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
                    Reset
                  </span>
                </button>
              </div>
            </section>

            {/* OP Patients Table Card */}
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
              <div
                style={{
                  padding: "12px 16px",
                  borderBottom: `1px solid ${COLORS.outline}`,
                }}
              >
                <h2
                  style={{
                    margin: 0,
                    fontFamily: FONTS.headline,
                    fontSize: "16px",
                    lineHeight: "24px",
                    fontWeight: 600,
                    color: COLORS.onSurface,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  OP Patients (0)
                </h2>
              </div>

              <div style={{ overflowX: "auto" }}>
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
                            padding: "12px 8px",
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
                        colSpan={15}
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
                          No records found
                        </span>
                      </td>
                    </tr>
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