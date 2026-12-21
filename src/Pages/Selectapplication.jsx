import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Selectapplication.css";

const applications = [
  { name: "EMR", icon: "🩺", category: "Clinical & Patient Care", path: "/emr", color: "#e1f3ff" },
  { name: "In-Patient (IP)", icon: "🛏️", category: "Clinical & Patient Care", path: "/inpatient", color: "#eaf7e5" },
  { name: "Nursing Station", icon: "💚", category: "Clinical & Patient Care", path: "/nursing-station", color: "#d9fbf3" },
  { name: "Nursing Care", icon: "💉", category: "Clinical & Patient Care", path: "/nursing-care", color: "#e1f3ff" },
  { name: "Laboratory (LIS)", icon: "⚗️", category: "Clinical & Patient Care", path: "/laboratory", color: "#e1f3ff" },
  { name: "Blood Bank", icon: "🩸", category: "Clinical & Patient Care", path: "/blood-bank", color: "#fdebec" },
  { name: "Operation Theatre", icon: "🏥", category: "Clinical & Patient Care", path: "/operation-theater", color: "#fdebec" },
  { name: "Diet & Canteen", icon: "🍽️", category: "Clinical & Patient Care", path: "/diet-canteen", color: "#fff2de" },
  { name: "MRD", icon: "🗂️", category: "Clinical & Patient Care", path: "/mrd", color: "#f3f5f8" },
  { name: "Front Office", icon: "🏢", category: "Admin & Finance", path: "/front-office", color: "#eaf7e5" },
  { name: "Appointments & Queue", icon: "📅", category: "Admin & Finance", path: "/appointments", color: "#fff2de" },
  { name: "Doctor Configuration", icon: "⚙️", category: "Admin & Finance", path: "/doctor-configuration", color: "#e7efff" },
  { name: "Billing & Finance", icon: "🧾", category: "Admin & Finance", path: "/billing-finance", color: "#e7efff" },
  { name: "Radiology (RIS)", icon: "🩻", category: "Admin & Finance", path: "/radiology", color: "#fff2de" },
  { name: "Pharmacy", icon: "💊", category: "Admin & Finance", path: "/pharmacy", color: "#d9fbf3" },
  { name: "Inventory & Stock", icon: "📦", category: "Admin & Finance", path: "/inventory-stock", color: "#fdebec" },
  { name: "Masters", icon: "🗃️", category: "System Tools", path: "/masters", color: "#f3f5f8" },
  { name: "Reports", icon: "📊", category: "System Tools", path: "/reports", color: "#e7efff" },
  { name: "Insurance & TPA", icon: "🛡️", category: "System Tools", path: "/insurance-tpa", color: "#d9fbf3" },
  { name: "Administration", icon: "🏛️", category: "System Tools", path: "/administration", color: "#f3f5f8" },
];

function SelectApplication() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredApplications = applications.filter((app) =>
    app.name.toLowerCase().includes(search.toLowerCase())
  );

  const clinicalApps = filteredApplications.filter(
    (app) => app.category === "Clinical & Patient Care"
  );

  const adminApps = filteredApplications.filter(
    (app) => app.category === "Admin & Finance"
  );

  const systemTools = filteredApplications.filter(
    (app) => app.category === "System Tools"
  );

  const openApplication = (app) => {
    navigate(app.path);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        navigate("/login");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [navigate]);

  const renderApplications = (apps) => (
    <div className="application-grid">
      {apps.map((app) => (
        <button
          className="application-card"
          key={app.name}
          onClick={() => openApplication(app)}
          type="button"
        >
          <div
            className="application-icon"
            style={{ backgroundColor: app.color }}
          >
            <span>{app.icon}</span>
          </div>
          <span className="application-name">{app.name}</span>
        </button>
      ))}
    </div>
  );

  return (
    <div className="application-page">
      <div className="application-window">
        <header className="application-header">
          <div className="header-brand">
            <div className="his-logo">HIS</div>
            <div>
              <h2>Select Application</h2>
              <p>NAVIRA HEALTH MULTISPECIALITY CLINIC Information System</p>
            </div>
          </div>

          <div className="header-actions">
            <input
              type="text"
              placeholder="Search application..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="application-search"
            />

            <button
              className="close-button"
              onClick={() => navigate("/login")}
              type="button"
              title="Close"
            >
              ×
            </button>
          </div>
        </header>

        <main className="application-content">
          {clinicalApps.length > 0 && (
            <section className="application-section clinical-section">
              <h3 className="section-title clinical-title">CLINICAL &amp; PATIENT CARE</h3>
              {renderApplications(clinicalApps)}
            </section>
          )}

          {adminApps.length > 0 && (
            <section className="application-section admin-section">
              <h3 className="section-title admin-title">ADMIN &amp; FINANCE</h3>
              {renderApplications(adminApps)}
            </section>
          )}

          {systemTools.length > 0 && (
            <section className="application-section system-tools-section">
              <h3 className="section-title system-title">SYSTEM TOOLS</h3>
              {renderApplications(systemTools)}
            </section>
          )}

          {filteredApplications.length === 0 && (
            <div className="no-results">
              <span>🔍</span>
              <h3>No applications found</h3>
              <p>Try searching with another application name.</p>
            </div>
          )}
        </main>

        <footer className="application-footer">
          <p>
            Press <kbd>ESC</kbd> to close. Click any application to open it.
          </p>
          <span>{filteredApplications.length} applications</span>
        </footer>
      </div>
    </div>
  );
}

export default SelectApplication;
