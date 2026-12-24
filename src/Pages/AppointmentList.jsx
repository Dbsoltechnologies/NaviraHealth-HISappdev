import { useMemo, useState } from "react";
import { Download, RefreshCw } from "lucide-react";
import "./AppointmentList.css";

const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export default function AppointmentList({ appointments = [] }) {
  const [date, setDate] = useState(todayKey());
  const [doctor, setDoctor] = useState("All Doctors");
  const [department, setDepartment] = useState("All Departments");
  const [status, setStatus] = useState("All Statuses");
  const [uhid, setUhid] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [appointmentNo, setAppointmentNo] = useState("");
  const [token, setToken] = useState("");
  const [, setRefresh] = useState(0);
  const doctors = useMemo(() => ["All Doctors", ...new Set(appointments.map((a) => a.doctor).filter(Boolean))], [appointments]);
  const departments = useMemo(() => ["All Departments", ...new Set(appointments.map((a) => a.department).filter(Boolean))], [appointments]);
  const rows = useMemo(() => appointments.filter((a, i) => (a.date || date) === date && (doctor === "All Doctors" || a.doctor === doctor) && (department === "All Departments" || a.department === department) && (status === "All Statuses" || a.status === status) && (!uhid || a.mrn.toLowerCase().includes(uhid.toLowerCase())) && (!name || a.patient.toLowerCase().includes(name.toLowerCase())) && (!mobile || (a.phone || "").includes(mobile)) && (!appointmentNo || `APT-${String(i + 1).padStart(4, "0")}`.toLowerCase().includes(appointmentNo.toLowerCase())) && (!token || String(a.token || "").includes(token))), [appointments, date, doctor, department, status, uhid, name, mobile, appointmentNo, token]);
  const dateLabel = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "long", year: "numeric" }).format(new Date(`${date}T00:00:00`));
  const stats = [
    ["Total", rows.length, "blue"], ["Booked", rows.filter((a) => a.status === "Scheduled").length, "slate"],
    ["Confirmed", rows.filter((a) => a.status === "Confirmed").length, "blue"], ["Arrived/Waiting", rows.filter((a) => a.status === "Checked In" || a.status === "Waiting").length, "orange"],
    ["In Consultation", rows.filter((a) => a.status === "In Consultation").length, "blue"], ["Completed", rows.filter((a) => a.status === "Completed").length, "green"],
    ["No Show", rows.filter((a) => a.status === "No Show").length, "red"], ["Cancelled", rows.filter((a) => a.status === "Cancelled").length, "slate"],
  ];
  const exportCsv = () => {
    const header = ["Appointment No", "Date", "Time", "UHID", "Patient", "Mobile", "Doctor", "Department", "Status"];
    const body = rows.map((a, i) => [`APT-${String(i + 1).padStart(4, "0")}`, a.date || date, a.time, a.mrn, a.patient, a.phone || "", a.doctor, a.department, a.status]);
    const csv = [header, ...body].map((line) => line.map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`).join(",")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    link.download = `appointments-${date}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return <div className="al-page">
    <header className="al-heading"><h1>Appointment List</h1><button className="al-export" onClick={exportCsv}><Download size={16}/> Export CSV</button></header>
    <section className="al-filter-card"><div className="al-filter-top"><input type="date" aria-label="Appointment date" value={date} onChange={(e) => setDate(e.target.value)}/><select aria-label="Filter doctor" value={doctor} onChange={(e) => setDoctor(e.target.value)}>{doctors.map((x) => <option key={x}>{x}</option>)}</select><select aria-label="Filter department" value={department} onChange={(e) => setDepartment(e.target.value)}>{departments.map((x) => <option key={x}>{x}</option>)}</select><select aria-label="Filter status" value={status} onChange={(e) => setStatus(e.target.value)}>{["All Statuses", "Scheduled", "Confirmed", "Checked In", "In Consultation", "Completed", "No Show", "Cancelled"].map((x) => <option key={x}>{x}</option>)}</select></div><div className="al-filter-bottom"><input placeholder="UHID" aria-label="Search UHID" value={uhid} onChange={(e) => setUhid(e.target.value)}/><input placeholder="Patient Name" aria-label="Search patient name" value={name} onChange={(e) => setName(e.target.value)}/><input placeholder="Mobile" aria-label="Search mobile" value={mobile} onChange={(e) => setMobile(e.target.value)}/><input placeholder="Appt No" aria-label="Search appointment number" value={appointmentNo} onChange={(e) => setAppointmentNo(e.target.value)}/><input placeholder="Token" aria-label="Search token" value={token} onChange={(e) => setToken(e.target.value)}/><button className="al-refresh" onClick={() => setRefresh((x) => x + 1)}><RefreshCw size={15}/> Refresh</button></div></section>
    <section className="al-stats">{stats.map(([label, value, tone]) => <article className={`al-stat ${tone}`} key={label}><strong>{value}</strong><span>{label}</span></article>)}</section>
    <section className="al-table-card"><div className="al-table-title"><h2>Appointments — {dateLabel}</h2><span>({rows.length} {rows.length === 1 ? "record" : "records"})</span></div><div className="al-table-scroll"><table><thead><tr><th>S.No</th><th>Appt No</th><th>Token</th><th>Time</th><th>UHID</th><th>Patient</th><th>Mobile</th><th>Doctor</th><th>Department</th><th>Status</th></tr></thead><tbody>{rows.map((a, i) => <tr key={a.id}><td>{i + 1}</td><td>APT-{String(i + 1).padStart(4, "0")}</td><td>{a.token || "—"}</td><td className="al-time">{a.time}</td><td className="al-uhid">{a.mrn}</td><td><strong>{a.patient}</strong></td><td>{a.phone || "—"}</td><td>{a.doctor}</td><td>{a.department}</td><td><span className={`al-status ${a.status.toLowerCase().replaceAll(" ", "-")}`}>{a.status}</span></td></tr>)}{rows.length === 0 && <tr><td colSpan="10" className="al-empty">No appointments found for the selected filters.</td></tr>}</tbody></table></div></section>
  </div>;
}
