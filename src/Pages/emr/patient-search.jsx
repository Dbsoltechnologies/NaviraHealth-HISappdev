import EmrSidebar, { useEmrSidebar } from "./EmrSidebar";
import { useMemo, useState } from "react";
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
  { id: "pat-1", uhid: "MRN-24501", name: "Arjun Krishnan", gender: "Male", dob: "1988-05-14", mobile: "9845012340", aadhaar: "482917365012", dept: "General Medicine", doctor: "Dr. Manikandan S" },
  { id: "pat-2", uhid: "MRN-24502", name: "Aarav Sharma", gender: "Male", dob: "1992-09-22", mobile: "9845123456", aadhaar: "593018274615", dept: "General Medicine", doctor: "Dr. Nair" },
  { id: "pat-3", uhid: "MRN-24503", name: "Meera Iyer", gender: "Female", dob: "2018-11-03", mobile: "9845234567", aadhaar: "617284950324", dept: "Pediatrics", doctor: "Dr. Kapoor" },
  { id: "pat-4", uhid: "MRN-24504", name: "Rohan Verma", gender: "Male", dob: "1985-02-19", mobile: "9845345678", aadhaar: "728495061738", dept: "Orthopaedics", doctor: "Dr. Shah" },
  { id: "pat-5", uhid: "MRN-24505", name: "Fatima Khan", gender: "Female", dob: "1995-07-27", mobile: "9845456789", aadhaar: "839506172849", dept: "Dermatology", doctor: "Dr. Bose" },
  { id: "pat-6", uhid: "MRN-24506", name: "Vikram Rao", gender: "Male", dob: "1974-12-11", mobile: "9845567890", aadhaar: "940617283950", dept: "Cardiology", doctor: "Dr. Manikandan S" },
  { id: "pat-7", uhid: "MRN-24507", name: "Sneha Patil", gender: "Female", dob: "2001-04-08", mobile: "9845678901", aadhaar: "152738496051", dept: "ENT", doctor: "Dr. Nair" },
  { id: "pat-8", uhid: "MRN-24508", name: "Priya Menon", gender: "Female", dob: "1990-01-30", mobile: "9845789012", aadhaar: "263849507162", dept: "Cardiology", doctor: "Dr. Kapoor" },
  { id: "pat-9", uhid: "MRN-24509", name: "Kiran Desai", gender: "Male", dob: "1969-08-16", mobile: "9845890123", aadhaar: "374950618273", dept: "General Medicine", doctor: "Dr. Shah" },
  { id: "pat-10", uhid: "MRN-24510", name: "Sana Mir", gender: "Female", dob: "2015-06-05", mobile: "9845901234", aadhaar: "485061729384", dept: "Pediatrics", doctor: "Dr. Bose" },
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
  const [hoveredClear, setHoveredClear] = useState(false);
  const { collapsed: sidebarCollapsed, setCollapsed: setSidebarCollapsed } = useEmrSidebar();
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
        <EmrSidebar />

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
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      onFocus={() => setFocusedField("dob")}
                      onBlur={() => setFocusedField(null)}
                      style={getInputStyle("dob", true)}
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
    </div>
  );
}