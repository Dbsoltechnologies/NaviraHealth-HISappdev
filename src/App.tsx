import { useState } from 'react'
import FrontDeskDashboard from './pages/frontdesk-dashboard'
import BookAppointment from './pages/book-appoinment'

type Screen = 'frontdesk' | 'book-appointment'

function App() {
  const [screen, setScreen] = useState<Screen>('frontdesk')

  if (screen === 'book-appointment') {
    return (
      <main>
        <BookAppointment onBack={() => setScreen('frontdesk')} />
      </main>
    )
  }

  return (
    <main>
      <FrontDeskDashboard onBookAppointment={() => setScreen('book-appointment')} />
    </main>
  )
}

export default App
