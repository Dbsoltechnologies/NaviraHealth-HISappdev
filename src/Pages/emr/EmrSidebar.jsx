import { createContext, useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Stethoscope,
  PanelLeftClose,
  Search,
  ClipboardList,
  ClipboardCheck,
  CreditCard,
} from "lucide-react";
import EmrReportsMenu from "./EmrReportsMenu";
import "./EmrSidebar.css";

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

export const EMR_NAV_ITEMS = [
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

const EmrSidebarContext = createContext(null);

export function EmrSidebarProvider({ children }) {
  const [collapsed, setCollapsed] = useState(
    () => typeof window !== "undefined" && window.sessionStorage.getItem("emr.sidebarCollapsed") === "1"
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.sessionStorage.setItem("emr.sidebarCollapsed", collapsed ? "1" : "0");
    document.documentElement.style.setProperty("--emr-sidebar-width", collapsed ? "72px" : "224px");
  }, [collapsed]);

  return (
    <EmrSidebarContext.Provider value={{ collapsed, setCollapsed }}>
      {children}
    </EmrSidebarContext.Provider>
  );
}

export function useEmrSidebar() {
  const ctx = useContext(EmrSidebarContext);
  return ctx || { collapsed: false, setCollapsed: () => {} };
}

export default function EmrSidebar({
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
