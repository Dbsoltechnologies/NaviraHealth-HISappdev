import { useState } from "react";
import {
  ChevronDown,
  ClipboardList,
  FileText,
  History,
  ReceiptText,
  Users,
} from "lucide-react";

const COLORS = {
  primary: "#0077BE",
  sidebarBgDeep: "#092241",
  onSidebar: "#FFFFFF",
  sidebarMuted: "#9ACBFF",
  reportBadge: "#0077BE",
};

const FONTS = {
  headline: '"Public Sans", sans-serif',
  body: '"Open Sans", sans-serif',
};

const REPORT_ITEMS = [
  { id: "consultation-register", label: "Consultation Register", icon: ClipboardList, path: "/emr/consultation-register" },
  { id: "prescription-register", label: "Prescription Register", icon: FileText, path: "/emr/prescription-register" },
  { id: "cross-consultations", label: "Cross Consultations", icon: Users, path: "/emr/cross-consultations" },
  { id: "old-his-op-visits", label: "Old HIS — OP Visits", icon: History, path: "/emr/old-his-op-visits" },
  { id: "old-his-lab-bills", label: "Old HIS — Lab Bills", icon: ReceiptText, path: "/emr/old-his-lab-bills" },
];

export default function EmrReportsMenu({
  activeNav,
  setActiveNav,
  hoveredNav,
  setHoveredNav,
  navigate,
}) {
  const [reportsOpen, setReportsOpen] = useState(true);

  return (
    <div
      style={{
        marginTop: "16px",
        paddingTop: "12px",
        borderTop: "1px solid rgba(255, 255, 255, 0.15)",
      }}
    >
      <button
        type="button"
        aria-expanded={reportsOpen}
        onClick={() => setReportsOpen((prev) => !prev)}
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
        <ChevronDown
          size={14}
          aria-hidden="true"
          style={{
            transform: reportsOpen ? "rotate(0deg)" : "rotate(-90deg)",
            transition: "transform 180ms ease-out",
          }}
        />
      </button>

      {reportsOpen && (
        <nav
          aria-label="EMR Reports Navigation"
          style={{ display: "flex", flexDirection: "column", gap: "4px" }}
        >
          {REPORT_ITEMS.map((item) => {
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
                  setActiveNav?.(item.id);
                  if (item.path) navigate?.(item.path);
                }}
                onMouseEnter={() => setHoveredNav?.(item.id)}
                onMouseLeave={() => setHoveredNav?.(null)}
                style={{
                  display: "flex",
                  alignItems: "center",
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
                      ? COLORS.reportBadge
                      : COLORS.sidebarBgDeep,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={14} aria-hidden="true" />
                </span>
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
              </a>
            );
          })}
        </nav>
      )}
    </div>
  );
}
