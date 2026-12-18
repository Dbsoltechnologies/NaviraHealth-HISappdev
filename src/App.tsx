import { useState } from 'react'
import FrontDeskDashboard, { type Appointment } from './pages/frontdesk-dashboard'
import BookAppointment, { type BookedAppointmentPayload } from './pages/book-appoinment'

type Screen = 'frontdesk' | 'book-appointment'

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

  return (
    <main>
      <FrontDeskDashboard
        onBookAppointment={() => setScreen('book-appointment')}
        bookedAppointments={bookedAppointments}
      />
    </main>
  )
}

export default App
