import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, RefreshCw, UserRoundPlus } from "lucide-react";
import "./ReceptionDashboard.css";

const today = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

export default function ReceptionDashboard({ appointments = [], queue = [] }) {
  const navigate = useNavigate();
  const [date, setDate] = useState(today());
  const [department, setDepartment] = useState("All Departments");
  const [doctor, setDoctor] = useState("All Doctors");
  const [, setRefreshKey] = useState(0);

  const departments = useMemo(() => ["All Departments", ...new Set(appointments.map((item) => item.department).filter(Boolean))], [appointments]);
  const doctors = useMemo(() => ["All Doctors", ...new Set(appointments.map((item) => item.doctor).filter(Boolean))], [appointments]);
  const rows = useMemo(() => appointments.filter((item) => item.date === date && (department === "All Departments" || item.department === department) && (doctor === "All Doctors" || item.doctor === doctor)), [appointments, date, department, doctor]);
  const counts = [
    { label: "Total", value: queue.length, color: "blue" },
    { label: "Waiting", value: queue.filter((item) => item.status === "Waiting").length, color: "orange" },
    { label: "In Consultation", value: queue.filter((item) => item.status === "In Consultation").length, color: "blue" },
    { label: "Completed", value: queue.filter((item) => item.status === "Completed").length, color: "green" },
    { label: "No Show", value: 0, color: "red" },
  ];
  const dateLabel = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "long", year: "numeric" }).format(new Date(`${date}T00:00:00`));

  return <div className="rd-page">
    <header className="rd-toolbar"><h1>Reception Dashboard</h1><div className="rd-controls"><label className="rd-date"><CalendarDays size={17}/><input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label><select aria-label="Filter by department" value={department} onChange={(event) => setDepartment(event.target.value)}>{departments.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Filter by doctor" value={doctor} onChange={(event) => setDoctor(event.target.value)}>{doctors.map((item) => <option key={item}>{item}</option>)}</select><button className="rd-refresh" onClick={() => setRefreshKey((value) => value + 1)}><RefreshCw size={15}/> Refresh</button><button className="rd-walkin" onClick={() => navigate("/front-office/op-visit")}><UserRoundPlus size={16}/> Walk-In</button></div></header>
    <section className="rd-stats" aria-label="Patient queue summary">{counts.map((item) => <article className={`rd-stat ${item.color}`} key={item.label}><strong>{item.value}</strong><span>{item.label}</span></article>)}</section>
    <section className="rd-table-card"><div className="rd-table-title"><h2>Appointment Queue — {dateLabel}</h2><span>({rows.length} {rows.length === 1 ? "appointment" : "appointments"})</span></div><div className="rd-table-scroll"><table><thead><tr><th>S.No</th><th>Token</th><th>UHID</th><th>Patient</th><th>Age / Gender</th><th>Doctor</th><th>Department</th><th>Appt type</th><th>Appt date</th><th>Appt time</th><th>Status</th><th>Action</th></tr></thead><tbody>{rows.map((item, index) => <tr key={item.id}><td>{index + 1}</td><td>{item.token ?? "—"}</td><td>{item.mrn || "—"}</td><td><strong>{item.patient}</strong></td><td>{item.age ? `${item.age} / ` : "— / "}{item.gender || "—"}</td><td>{item.doctor}</td><td>{item.department}</td><td>{item.visitType || "OP Consultation"}</td><td>{item.date}</td><td>{item.time}</td><td><span className={`rd-status ${item.status === "Checked In" ? "checked" : "scheduled"}`}>{item.status || "Scheduled"}</span></td><td><button className="rd-action" onClick={() => navigate("/front-office/op-visit")}>Open</button></td></tr>)}{rows.length === 0 && <tr><td colSpan="12" className="rd-empty">No appointments found for this date / filters</td></tr>}</tbody></table></div></section>
  </div>;
}
