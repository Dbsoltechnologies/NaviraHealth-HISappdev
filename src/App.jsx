import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import Login from "./Pages/Login";
import SelectApplication from "./Pages/frontdesk/Selectapplication";
import Welcome from "./Pages/frontdesk/Welcome";
import EmrAdmin from "./Pages/emr/Emr admin";
import PatientSearch from "./Pages/emr/patient-search";
import CrossConsultQueue from "./Pages/emr/Cross Consult Queue";
import Summary from "./Pages/emr/Summary";
import OPBilling from "./Pages/emr/opbilling";
import ConsultationRegister from "./Pages/emr/consult register";
import PrescriptionRegister from "./Pages/emr/Prescription-register";
import CrossConsultations from "./Pages/emr/Cross Consultations";
import OldOPVisits from "./Pages/emr/Old OP Visits";
import OldHisLabBills from "./Pages/emr/Old Lab Bills";
import { EmrSidebarProvider } from "./Pages/emr/EmrSidebar";
import ReceptionDashboard from "./Pages/frontdesk/ReceptionDashboard";
import EncountersToday from "./Pages/frontdesk/EncountersToday";
import NewPatient from "./Pages/frontdesk/newpatient";
import AppointmentList from "./Pages/frontdesk/AppointmentList";
import BookAppointment from "./Pages/frontdesk/BookAppointment";
import Billing from "./Pages/frontdesk/billing";
import OpVisit from "./Pages/frontdesk/opvisit";
import PatientsPage from "./Pages/frontdesk/patients";
import DoctorsPage from "./Pages/frontdesk/doctors";
import FrontOffice from "./Pages/FrontOffice";
import { initialQueue, makeId, nextMrn, todayKey } from "./lib/frontdeskStore";

const appointmentsStorageKey = "navirahealth.frontdesk.appointments";

const currentDayKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

function readStoredAppointments(day) {
  try {
    const raw = localStorage.getItem(appointmentsStorageKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.day === day && Array.isArray(parsed.booked)) return parsed;
    }
  } catch {
    // Ignore unreadable storage.
  }
  return { day, booked: [], checkedInIds: [] };
}

// Read JSON response safely
async function readJsonResponse(response) {
  try {
    return await response.json();
  } catch {
    throw new Error("The login service returned an unreadable response.");
  }
}

// Login API
async function handleLogin(userId, password) {
  const csrfResponse = await fetch("/api/auth/login/", {
    credentials: "same-origin",
  });

  if (!csrfResponse.ok) {
    throw new Error("Unable to contact the login service.");
  }

  const { csrfToken } = await readJsonResponse(csrfResponse);

  if (!csrfToken) {
    throw new Error("The login service did not provide a security token.");
  }

  const response = await fetch("/api/auth/login/", {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
    body: JSON.stringify({ userId, password }),
  });

  const result = await readJsonResponse(response);

  if (!response.ok) {
    throw new Error(result.detail || "Unable to sign in.");
  }

  return result;
}

function LoginPage() {
  const navigate = useNavigate();

  const onLogin = async (userId, password) => {
    if (userId === "Admin" && password === "Admin@123") {
      navigate("/welcome");
      return { userId };
    }

    if (userId === "emr" && password === "emr admin") {
      navigate("/emr-admin");
      return { userId };
    }

    const result = await handleLogin(userId, password);
    navigate("/welcome");
    return result;
  };

  return <Login onLogin={onLogin} />;
}

function FrontOfficeRoute({ appointments, queue, onRegisterPatient, onBookAppointment }) {
  const navigate = useNavigate();
  return (
    <FrontOffice pageTitle="Reception Dashboard">
    <ReceptionDashboard appointments={appointments} queue={queue} />
    </FrontOffice>
  );
}

function NewPatientRoute({ onRegister }) {
  const navigate = useNavigate();
  return (
    <FrontOffice pageTitle="New Patient">
    <NewPatient
      onBack={() => navigate("/front-office")}
      onRegister={(patient) => {
        onRegister(patient);
        navigate("/front-office");
      }}
    />
    </FrontOffice>
  );
}

function AppointmentsRoute({ appointments }) {
  return <FrontOffice pageTitle="Appointment List"><AppointmentList appointments={appointments} /></FrontOffice>;
}

function BookAppointmentRoute({ onBook }) {
  const navigate = useNavigate();
  return (
    <FrontOffice pageTitle="Book Appointment">
    <BookAppointment
      onBack={() => navigate("/front-office")}
      onBook={(appointment) => {
        onBook(appointment);
        navigate("/front-office/appointments");
      }}
    />
    </FrontOffice>
  );
}

function BillingRoute() {
  const navigate = useNavigate();
  return <FrontOffice pageTitle="Billing"><Billing onBack={() => navigate("/front-office")} /></FrontOffice>;
}

function OpVisitRoute() {
  const navigate = useNavigate();
  return <FrontOffice pageTitle="OP Visit"><OpVisit onBack={() => navigate("/front-office")} /></FrontOffice>;
}

function PatientsRoute() {
  const navigate = useNavigate();
  return <FrontOffice pageTitle="Advance Search"><PatientsPage onBack={() => navigate("/front-office")} /></FrontOffice>;
}

function DoctorsRoute() {
  const navigate = useNavigate();
  return <FrontOffice pageTitle="Doctors"><DoctorsPage onBack={() => navigate("/front-office")} /></FrontOffice>;
}

function QueuePage({ title, queue }) {
  const waitingOnly = title === "Patient Waiting List";
  const rows = waitingOnly ? queue.filter((patient) => patient.status === "Waiting") : queue;
  return <section className="fo-table-card fo-route-card"><div className="fo-table-meta"><div><h2>{title}</h2><p>{waitingOnly ? "Patients currently waiting to be seen" : "Patient encounters recorded today"}</p></div><span className="fo-record-count">{rows.length} patients</span></div><div className="fo-table-wrap"><table><thead><tr><th>Token</th><th>UHID</th><th>Patient</th><th>Department</th><th>Status</th><th>Wait time</th></tr></thead><tbody>{rows.map((p) => <tr key={p.id}><td>{p.token}</td><td>{p.mrn}</td><td><strong>{p.name}</strong></td><td>{p.department}</td><td><span className={`fo-status ${p.status === "Waiting" ? "returning" : "new"}`}>{p.status}</span></td><td>{p.status === "Waiting" ? `${p.waitMins} min` : "—"}</td></tr>)}</tbody></table></div></section>;
}

function AdmissionRequestsPage() {
  return <><section className="fo-route-title"><div><h1>Admission Requests</h1><p>Patients a doctor has asked to be admitted (raised from EMR). Admit opens New IP Admission for the patient.</p></div><button className="fo-secondary" onClick={() => window.location.reload()}>↻ Refresh</button></section><section className="fo-search-card fo-admission-filter"><label>UHID<input placeholder="UHID" /></label><label>Patient name<input placeholder="Patient Name" /></label><label>Request no<input placeholder="Request No" /></label><label>Status<select defaultValue="Waiting for admission"><option>Waiting for admission</option><option>Admitted</option><option>All</option></select></label></section><section className="fo-table-card fo-route-card"><div className="fo-table-wrap"><table><thead><tr>{["S.No", "Request No", "Requested", "UHID", "Patient", "Age/Sex", "Doctor", "Department", "Reason", "Priority", "Status", "Actions"].map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody><tr><td colSpan="12" className="fo-empty">No admission requests</td></tr></tbody></table></div></section></>;
}

function App() {
  const [day, setDay] = useState(currentDayKey);
  const [appointments, setAppointments] = useState(() => readStoredAppointments(day).booked);
  const [queue, setQueue] = useState(initialQueue);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    const existing = readStoredAppointments(day);
    try {
      localStorage.setItem(
        appointmentsStorageKey,
        JSON.stringify({ ...existing, day, booked: appointments }),
      );
    } catch {
      // Ignore storage errors.
    }
  }, [day, appointments]);

  useEffect(() => {
    const resetIfDayChanged = () => {
      const liveDay = currentDayKey();
      if (liveDay !== day) {
        setDay(liveDay);
        setAppointments([]);
        try {
          localStorage.removeItem(appointmentsStorageKey);
        } catch {
          // Ignore storage errors.
        }
      }
    };
    const timer = window.setInterval(resetIfDayChanged, 60_000);
    window.addEventListener("focus", resetIfDayChanged);
    document.addEventListener("visibilitychange", resetIfDayChanged);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", resetIfDayChanged);
      document.removeEventListener("visibilitychange", resetIfDayChanged);
    };
  }, [day]);

  const handleRegisterPatient = (patient) => {
    const mrn = patient.mrn || nextMrn([
      ...queue.map((p) => p.mrn),
      ...appointments.map((a) => a.mrn),
      ...patients.map((p) => p.mrn),
    ]);
    const record = {
      id: makeId("pat"),
      mrn,
      name: patient.name,
      dob: patient.dob || "",
      gender: patient.gender || "",
      phone: patient.phone || "",
      department: patient.department,
      visitType: patient.visitType || "New visit",
      registeredAt: new Date().toISOString(),
    };
    const token = queue.reduce((max, p) => Math.max(max, p.token), 0) + 1;
    const queueEntry = {
      id: makeId("q"),
      token,
      name: record.name,
      mrn: record.mrn,
      department: record.department,
      status: "Waiting",
      waitMins: 0,
      phone: record.phone,
    };
    setPatients((prev) => [record, ...prev]);
    setQueue((prev) => [queueEntry, ...prev]);
    return { ...record, token };
  };

  const handleBookAppointment = (appointment) => {
    const mrn = appointment.mrn || nextMrn([
      ...queue.map((p) => p.mrn),
      ...appointments.map((a) => a.mrn),
      ...patients.map((p) => p.mrn),
    ]);
    const record = {
      ...appointment,
      id: makeId("appt"),
      date: appointment.date || todayKey,
      time: appointment.time,
      patient: appointment.patient,
      mrn,
      doctor: appointment.doctor,
      department: appointment.department,
      status: "Scheduled",
    };
    setAppointments((prev) => [record, ...prev]);
    return record;
  };

  return (
    <BrowserRouter>
      <EmrSidebarProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/select-application" element={<SelectApplication />} />
        <Route path="/emr" element={<EmrAdmin />} />
        <Route path="/emr-admin" element={<EmrAdmin />} />
        <Route path="/emr/patient-search" element={<PatientSearch />} />
        <Route path="/emr/cross-consult" element={<CrossConsultQueue />} />
        <Route path="/emr/summary" element={<Summary />} />
        <Route path="/emr/op-billing" element={<OPBilling />} />
        <Route path="/emr/consultation-register" element={<ConsultationRegister />} />
        <Route path="/emr/prescription-register" element={<PrescriptionRegister />} />
        <Route path="/emr/cross-consultations" element={<CrossConsultations />} />
        <Route path="/emr/old-his-op-visits" element={<OldOPVisits />} />
        <Route path="/emr/old-his-lab-bills" element={<OldHisLabBills />} />

        <Route
          path="/front-office"
          element={<FrontOffice />}
        />
        <Route
          path="/front-office/new-patient"
          element={<NewPatientRoute onRegister={handleRegisterPatient} />}
        />
        <Route
          path="/front-office/appointments"
          element={<AppointmentsRoute appointments={appointments} />}
        />
        <Route
          path="/front-office/book-appointment"
          element={<BookAppointmentRoute onBook={handleBookAppointment} />}
        />
        <Route path="/front-office/op-visit" element={<OpVisitRoute />} />
        <Route path="/front-office/patients" element={<PatientsRoute />} />
        <Route path="/front-office/doctors" element={<DoctorsRoute />} />
        <Route path="/front-office/dashboard" element={<FrontOfficeRoute appointments={appointments} queue={queue} onRegisterPatient={handleRegisterPatient} onBookAppointment={handleBookAppointment} />} />
        <Route path="/front-office/encounters" element={<FrontOffice pageTitle="Encounters Today"><EncountersToday queue={queue} /></FrontOffice>} />
        <Route path="/front-office/waiting-list" element={<FrontOffice pageTitle="Patient Waiting List"><QueuePage title="Patient Waiting List" queue={queue} /></FrontOffice>} />
        <Route path="/front-office/admission-requests" element={<FrontOffice pageTitle="Admission Requests"><AdmissionRequestsPage /></FrontOffice>} />
        <Route path="/front-office/advanced-search" element={<PatientsRoute />} />

        <Route path="/appointments" element={<AppointmentsRoute appointments={appointments} />} />
        <Route path="/billing" element={<BillingRoute />} />
        <Route path="/billing-finance" element={<BillingRoute />} />

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
      </EmrSidebarProvider>
    </BrowserRouter>
  );
}

export default App;
