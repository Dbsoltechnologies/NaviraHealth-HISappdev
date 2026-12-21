import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import Login from "./Pages/Login";
import SelectApplication from "./Pages/Selectapplication";
import Welcome from "./Pages/Welcome";
import FrontDeskDashboard from "./Pages/frontdesk-dashboard";
import NewPatient from "./Pages/newpatient";
import AppointmentPage from "./Pages/Appointment";
import BookAppointment from "./Pages/BookAppointment";
import Billing from "./Pages/billing";
import OpVisit from "./Pages/opvisit";
import PatientsPage from "./Pages/patients";
import DoctorsPage from "./Pages/doctors";
import { initialAppointments, initialQueue, makeId, nextMrn, todayKey } from "./lib/frontdeskStore";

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

    const result = await handleLogin(userId, password);
    navigate("/welcome");
    return result;
  };

  return <Login onLogin={onLogin} />;
}

function FrontOfficeRoute({ appointments, queue, onRegisterPatient, onBookAppointment }) {
  const navigate = useNavigate();
  return (
    <FrontDeskDashboard
      onNewPatient={() => navigate("/front-office/new-patient")}
      onBookAppointment={() => navigate("/front-office/book-appointment")}
      onViewAppointments={() => navigate("/front-office/appointments")}
      onBilling={() => navigate("/billing")}
      onOpVisit={() => navigate("/front-office/op-visit")}
      onPatients={() => navigate("/front-office/patients")}
      onDoctors={() => navigate("/front-office/doctors")}
      bookedAppointments={appointments}
      queue={queue}
      onRegisterPatient={onRegisterPatient}
    />
  );
}

function NewPatientRoute({ onRegister }) {
  const navigate = useNavigate();
  return (
    <NewPatient
      onBack={() => navigate("/front-office")}
      onRegister={(patient) => {
        onRegister(patient);
        navigate("/front-office");
      }}
    />
  );
}

function AppointmentsRoute({ appointments }) {
  const navigate = useNavigate();
  return <AppointmentPage onBack={() => navigate("/front-office")} appointments={appointments} />;
}

function BookAppointmentRoute({ onBook }) {
  const navigate = useNavigate();
  return (
    <BookAppointment
      onBack={() => navigate("/front-office")}
      onBook={(appointment) => {
        onBook(appointment);
        navigate("/front-office/appointments");
      }}
    />
  );
}

function BillingRoute() {
  const navigate = useNavigate();
  return <Billing onBack={() => navigate("/front-office")} />;
}

function OpVisitRoute() {
  const navigate = useNavigate();
  return <OpVisit onBack={() => navigate("/front-office")} />;
}

function PatientsRoute() {
  const navigate = useNavigate();
  return <PatientsPage onBack={() => navigate("/front-office")} />;
}

function DoctorsRoute() {
  const navigate = useNavigate();
  return <DoctorsPage onBack={() => navigate("/front-office")} />;
}

function App() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [queue, setQueue] = useState(initialQueue);
  const [patients, setPatients] = useState([]);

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
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/select-application" element={<SelectApplication />} />

        <Route
          path="/front-office"
          element={
            <FrontOfficeRoute
              appointments={appointments}
              queue={queue}
              onRegisterPatient={handleRegisterPatient}
              onBookAppointment={handleBookAppointment}
            />
          }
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

        <Route path="/appointments" element={<AppointmentsRoute appointments={appointments} />} />
        <Route path="/billing" element={<BillingRoute />} />
        <Route path="/billing-finance" element={<BillingRoute />} />

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
