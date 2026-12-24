import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import "./EncountersToday.css";

const localDate = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

export default function EncountersToday({ queue = [] }) {
  const navigate = useNavigate();
  const [records, setRecords] = useState(queue);
  const [uhid, setUhid] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [visitNo, setVisitNo] = useState("");
  const [date, setDate] = useState(localDate());
  const [doctor, setDoctor] = useState("All Doctors");
  const [status, setStatus] = useState("All Status");
  const [, setRefresh] = useState(0);
  const visitDate = date.replaceAll("-", "");
  const rows = useMemo(() => records.filter((p) => `${p.mrn} ${p.name}`.toLowerCase().includes(`${uhid} ${name}`.trim().toLowerCase()) && (!mobile || (p.phone || "").includes(mobile)) && (!visitNo || `OP-${visitDate}-${String(p.token).padStart(4, "0")}`.toLowerCase().includes(visitNo.toLowerCase())) && (status === "All Status" || p.status === status) && (doctor === "All Doctors" || (p.doctor || "Dr. Nair") === doctor)), [records, uhid, name, mobile, visitNo, visitDate, status, doctor]);
  const count = (state) => records.filter((p) => p.status === state).length;
  const updateStatus = (id, nextStatus) => setRecords((current) => current.map((p) => p.id === id ? { ...p, status: nextStatus } : p));

  return <div className="et-page">
    <header className="et-heading"><h1>Encounters Today</h1><button onClick={() => setRefresh((n) => n + 1)}><RefreshCw size={15}/> Refresh</button></header>
    <div className="et-summary"><div className="et-pills"><span className="waiting"><b>{count("Waiting")}</b> Waiting</span><span className="consult"><b>{count("In Consultation")}</b> In Consultation</span><span className="completed"><b>{count("Completed")}</b> Completed</span><span className="cancelled"><b>{count("Cancelled")}</b> Cancelled</span><span className="admitted"><b>{count("Admitted (IP)")}</b> Admitted (IP)</span></div><span className="et-total">Total: {records.length}</span></div>
    <section className="et-filter"><input aria-label="Search UHID" placeholder="UHID" value={uhid} onChange={(e) => setUhid(e.target.value)}/><input aria-label="Search patient name" placeholder="Patient Name" value={name} onChange={(e) => setName(e.target.value)}/><input aria-label="Search mobile" placeholder="Mobile" value={mobile} onChange={(e) => setMobile(e.target.value)}/><input aria-label="Search visit number" placeholder="Visit No" value={visitNo} onChange={(e) => setVisitNo(e.target.value)}/><input aria-label="Encounter date" type="date" value={date} onChange={(e) => setDate(e.target.value)}/><select aria-label="Filter doctor" value={doctor} onChange={(e) => setDoctor(e.target.value)}><option>All Doctors</option><option>Dr. Nair</option></select><select aria-label="Filter status" value={status} onChange={(e) => setStatus(e.target.value)}>{["All Status", "Waiting", "In Consultation", "Completed", "Cancelled", "Admitted (IP)"].map((s) => <option key={s}>{s}</option>)}</select></section>
    <section className="et-table-card"><div className="et-table-scroll"><table><thead><tr><th>S.No</th><th>Token</th><th>UHID</th><th>Patient name</th><th>Visit no.</th><th>Department</th><th>Doctor</th><th>Age/Sex</th><th>Mobile</th><th>Package</th><th>Status</th><th>Actions</th></tr></thead><tbody>{rows.map((p, i) => <tr key={p.id}><td>{i + 1}</td><td className="et-token">{p.token}</td><td><strong className="et-uhid">{p.mrn}</strong></td><td><strong>{p.name}</strong></td><td className="et-visit">OP-{visitDate}-{String(p.token).padStart(4, "0")}</td><td>{p.department}</td><td>{p.doctor || "Dr. Nair"}</td><td>{p.age ? `${p.age}Y` : "—"} / {p.gender ? p.gender[0] : "—"}</td><td>{p.phone || "—"}</td><td>—</td><td><span className={`et-status ${p.status.toLowerCase().replaceAll(" ", "-")}`}>{p.status}</span></td><td><div className="et-actions"><button className="patient" title="Patient details" onClick={() => navigate("/front-office/patients")}>▣</button><button className="bill" onClick={() => navigate("/billing")}>OP Bill</button><button className="admit" onClick={() => updateStatus(p.id, "Admitted (IP)")}>Admit to IP</button><button className="cancel" title="Cancel encounter" onClick={() => updateStatus(p.id, "Cancelled")}>×</button></div></td></tr>)}{rows.length === 0 && <tr><td colSpan="12" className="et-empty">No encounters found for this date / filters</td></tr>}</tbody></table></div><footer>Showing {rows.length} of {records.length} encounters</footer></section>
  </div>;
}
