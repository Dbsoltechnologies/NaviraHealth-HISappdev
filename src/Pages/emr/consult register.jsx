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
  Search,
  Stethoscope,
} from "lucide-react";
import EmrHeader from "./EmrHeader";
import EmrReportsMenu from "./EmrReportsMenu";
import "./consult register.css";

const NAV_ITEMS = [
  { id: "patient-queue", label: "EMR — Patient Queue", icon: Stethoscope, path: "/emr-admin" },
  { id: "patient-search", label: "Patient Search", icon: Search, path: "/emr/patient-search" },
  { id: "cross-consult", label: "Cross Consult Queue", icon: ClipboardList, path: "/emr/cross-consult" },
  { id: "summaries", label: "Summaries to Sign", icon: ClipboardCheck, path: "/emr/summary" },
  { id: "op-billing", label: "OP Billing", icon: CreditCard, path: "/emr/op-billing" },
];

function formatDateDMY(value = new Date()) {
  const day = String(value.getDate()).padStart(2, "0");
  const month = String(value.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${value.getFullYear()}`;
}

export default function ConsultationRegister() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("consultation-register");
  const [hoveredNav, setHoveredNav] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [quickRange, setQuickRange] = useState("Today");
  const [fromDate, setFromDate] = useState(formatDateDMY);
  const [toDate, setToDate] = useState(formatDateDMY);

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

  const handleQuickRange = (value) => {
    setQuickRange(value);
    const now = new Date();
    if (value === "Today") {
      const today = formatDateDMY(now);
      setFromDate(today);
      setToDate(today);
    } else if (value === "Yesterday") {
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      const date = formatDateDMY(yesterday);
      setFromDate(date);
      setToDate(date);
    } else if (value === "Last 7 Days") {
      const start = new Date(now);
      start.setDate(start.getDate() - 6);
      setFromDate(formatDateDMY(start));
      setToDate(formatDateDMY(now));
    } else if (value === "This Month") {
      setFromDate(formatDateDMY(new Date(now.getFullYear(), now.getMonth(), 1)));
      setToDate(formatDateDMY(now));
    }
  };

  const handleGetReport = () => {
    // Hook up your consultation register report fetch here
  };

  return (
    <div className="cr-page">
      <EmrHeader />

      <div className="cr-body">
        <aside className={`cr-sidebar emr-sidebar-scroll${sidebarCollapsed ? " cr-sidebar--collapsed" : ""}`}>
          <div>
            <div className="cr-module-card">
              {!sidebarCollapsed && (
                <div className="cr-module-info">
                  <div className="cr-module-icon">
                    <Stethoscope size={16} aria-hidden="true" />
                  </div>
                  <div className="cr-module-text">
                    <span className="cr-module-label">MODULE</span>
                    <span className="cr-module-name">EMR</span>
                  </div>
                </div>
              )}
              <button
                type="button"
                className="cr-collapse-btn"
                aria-label="Collapse sidebar"
                onClick={() => setSidebarCollapsed((prev) => !prev)}
              >
                <PanelLeftClose size={14} aria-hidden="true" />
              </button>
            </div>

            {!sidebarCollapsed && <div className="cr-section-label">MENU</div>}

            <nav aria-label="EMR Navigation" className="cr-nav">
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
                      if (item.path) navigate(item.path);
                    }}
                    onMouseEnter={() => setHoveredNav(item.id)}
                    onMouseLeave={() => setHoveredNav(null)}
                    className={`cr-nav-item${isActive ? " cr-nav-item--active" : ""}${isHovered && !isActive ? " cr-nav-item--hover" : ""}`}
                  >
                    <span className={`cr-nav-icon${isActive ? " cr-nav-icon--active" : ""}`}>
                      <Icon size={14} aria-hidden="true" />
                    </span>
                    {!sidebarCollapsed && <span className="cr-nav-text">{item.label}</span>}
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

        <main className={`cr-main emr-sidebar-scroll${sidebarCollapsed ? " cr-main--collapsed" : ""}`}>
          <div className="cr-breadcrumb">
            <div className="cr-breadcrumb-left">
              <span className="cr-breadcrumb-muted">EMR</span>
              <ChevronRight size={12} color="#5B5F64" aria-hidden="true" />
              <span className="cr-breadcrumb-current">Consultation Register</span>
            </div>
            <div className="cr-breadcrumb-date">
              <Calendar size={13} aria-hidden="true" />
              <span>{todayLabel}</span>
            </div>
          </div>

          <div className="cr-page-header">
            <div className="cr-page-title">
              <BarChart3 size={16} aria-hidden="true" />
              <h1>EMR — Consultation Register</h1>
            </div>
            <button type="button" className="cr-print-btn" disabled>
              Print
            </button>
          </div>

          <div className="cr-content">
            <section className="cr-filter-card" aria-label="Report filters">
              <div className="cr-filter-row">
                <label className="cr-field cr-field--range">
                  <span className="cr-field-label">QUICK RANGE</span>
                  <select
                    value={quickRange}
                    onChange={(e) => handleQuickRange(e.target.value)}
                    className="cr-input"
                  >
                    <option>Today</option>
                    <option>Yesterday</option>
                    <option>Last 7 Days</option>
                    <option>This Month</option>
                  </select>
                </label>

                <label className="cr-field cr-field--date">
                  <span className="cr-field-label">FROM DATE</span>
                  <div className="cr-date-wrap">
                    <input
                      type="text"
                      value={fromDate}
                      onChange={(e) => setFromDate(e.target.value)}
                      className="cr-input cr-input--date"
                    />
                    <Calendar size={14} color="#5B5F64" aria-hidden="true" className="cr-date-icon" />
                  </div>
                </label>

                <label className="cr-field cr-field--date">
                  <span className="cr-field-label">TO DATE</span>
                  <div className="cr-date-wrap">
                    <input
                      type="text"
                      value={toDate}
                      onChange={(e) => setToDate(e.target.value)}
                      className="cr-input cr-input--date"
                    />
                    <Calendar size={14} color="#5B5F64" aria-hidden="true" className="cr-date-icon" />
                  </div>
                </label>

                <button type="button" className="cr-submit-btn" onClick={handleGetReport}>
                  Get Report
                </button>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
