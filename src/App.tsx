import { useState } from 'react'
import FrontDeskDashboard, { type Appointment } from './pages/frontdesk-dashboard'
import BookAppointment, { type BookedAppointmentPayload } from './pages/book-appoinment'
import NewPatient from './pages/newpatient'

type Screen = 'frontdesk' | 'book-appointment' | 'new-patient'

function App() {
  const [screen, setScreen] = useState<Screen>('frontdesk')
  const [bookedAppointments, setBookedAppointments] = useState<Appointment[]>([])

  const handleBooked = (appointment: BookedAppointmentPayload) => {
    const { date: _date, ...appt } = appointment
    setBookedAppointments((prev) => [appt, ...prev])
    setScreen('frontdesk')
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

  return (
    <main>
      <FrontDeskDashboard
        onBookAppointment={() => setScreen('book-appointment')}
        onNewPatient={() => setScreen('new-patient')}
        bookedAppointments={bookedAppointments}
      />
    </main>
  )
}

export default App
