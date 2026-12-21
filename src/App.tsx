import { useState } from 'react'
import FrontDeskDashboard, { type Appointment } from './pages/frontdesk-dashboard'
import BookAppointment, { type BookedAppointmentPayload } from './forms/newappoinment'
import NewPatient from './forms/newpatient'
import AppointmentPage from './pages/Appointment'
import PatientsPage from './pages/patients'
import DoctorsPage from './pages/doctors'
import OpVisit from './pages/opvisit'
import Billing from './pages/billing'

type Screen =
  | 'frontdesk'
  | 'patients'
  | 'doctors'
  | 'book-appointment'
  | 'new-patient'
  | 'op-visit'
  | 'view-appointments'
  | 'billing'

function App() {
  const [screen, setScreen] = useState<Screen>('frontdesk')
  const [bookedAppointments, setBookedAppointments] = useState<Appointment[]>([])

  const handleBooked = (appointment: BookedAppointmentPayload) => {
    const { date: _date, ...appt } = appointment
    setBookedAppointments((prev) => [appt, ...prev])
    setScreen('frontdesk')
  }

  if (screen === 'patients') {
    return (
      <main>
        <PatientsPage onBack={() => setScreen('frontdesk')} />
      </main>
    )
  }

  if (screen === 'doctors') {
    return (
      <main>
        <DoctorsPage onBack={() => setScreen('frontdesk')} />
      </main>
    )
  }

  if (screen === 'book-appointment') {
    return (
      <main>
        <BookAppointment onBack={() => setScreen('frontdesk')} onBooked={handleBooked} />
      </main>
    )
  }

  if (screen === 'new-patient') {
    return (
      <main>
        <NewPatient onBack={() => setScreen('frontdesk')} />
      </main>
    )
  }

  if (screen === 'op-visit') {
    return (
      <main>
        <OpVisit onBack={() => setScreen('frontdesk')} />
      </main>
    )
  }

  if (screen === 'view-appointments') {
    return (
      <main>
        <AppointmentPage
          onBack={() => setScreen('frontdesk')}
          appointments={bookedAppointments}
        />
      </main>
    )
  }

  if (screen === 'billing') {
    return (
      <main>
        <Billing onBack={() => setScreen('frontdesk')} />
      </main>
    )
  }

  return (
    <main>
      <FrontDeskDashboard
        onBookAppointment={() => setScreen('book-appointment')}
        onNewPatient={() => setScreen('new-patient')}
        onOpVisit={() => setScreen('op-visit')}
        onViewAppointments={() => setScreen('view-appointments')}
        onBilling={() => setScreen('billing')}
        onPatients={() => setScreen('patients')}
        onDoctors={() => setScreen('doctors')}
        bookedAppointments={bookedAppointments}
      />
    </main>
  )
}

export default App
