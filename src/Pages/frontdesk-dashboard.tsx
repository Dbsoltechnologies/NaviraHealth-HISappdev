import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'

import type { Appointment, Department, QueuePatient, QueueStatus } from '../lib/frontdeskStore'
import { departments, initialAppointments, nextMrn } from '../lib/frontdeskStore'
import SelectApplication from './Selectapplication'

type QueueFilter = 'All' | QueueStatus

const appointmentsStorageKey = 'navirahealth.frontdesk.appointments'

interface StoredAppointments {
  day: string
  booked: Appointment[]
  checkedInIds: string[]
}

function currentDayKey() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

function loadStoredAppointments(): StoredAppointments {
  const day = currentDayKey()
  try {
    const raw = localStorage.getItem(appointmentsStorageKey)
    if (raw) {
      const parsed = JSON.parse(raw) as StoredAppointments
      if (parsed.day === day) {
        return {
          day,
          booked: Array.isArray(parsed.booked) ? parsed.booked : [],
          checkedInIds: Array.isArray(parsed.checkedInIds) ? parsed.checkedInIds : [],
        }
      }
    }
  } catch {
    // Ignore unreadable storage and start with an empty list.
  }
  return { day, booked: [], checkedInIds: [] }
}

const initialQueue: QueuePatient[] = [
  { id: 'p-24', token: 24, name: 'Aarav Sharma', mrn: 'MRN-24502', department: 'General Medicine', status: 'In Consultation', waitMins: 0 },
  { id: 'p-25', token: 25, name: 'Meera Iyer', mrn: 'MRN-24503', department: 'Pediatrics', status: 'Waiting', waitMins: 12 },
  { id: 'p-26', token: 26, name: 'Rohan Verma', mrn: 'MRN-24504', department: 'Orthopaedics', status: 'Waiting', waitMins: 8 },
  { id: 'p-27', token: 27, name: 'Fatima Khan', mrn: 'MRN-24505', department: 'Dermatology', status: 'Waiting', waitMins: 5 },
  { id: 'p-28', token: 28, name: 'Vikram Rao', mrn: 'MRN-24506', department: 'Cardiology', status: 'Completed', waitMins: 0 },
  { id: 'p-29', token: 29, name: 'Sneha Patil', mrn: 'MRN-24507', department: 'ENT', status: 'Waiting', waitMins: 2 },
]

const seededAppointmentIds = new Set(initialAppointments.map((appointment) => appointment.id))

function formatAppointmentDate(date: string, day: string) {
  if (date === day) return 'Today'
  const parsed = new Date(`${date}T00:00:00`)
  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
}

type IconName =
  | 'register'
  | 'checkin'
  | 'calendar'
  | 'opd'
  | 'billing'
  | 'emergency'
  | 'discharge'
  | 'visitor'
  | 'patients'
  | 'doctors'
  | 'search'
  | 'list'

const iconPaths: Record<IconName, ReactNode> = {
  patients: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  doctors: (
    <>
      <path d="M6 3v6a5 5 0 0 0 10 0V3" />
      <path d="M4 3h4M16 3h4" />
      <path d="M11 14v2a5 5 0 0 0 10 0v-1" />
      <circle cx="21" cy="13" r="2" />
    </>
  ),
  register: (
    <>
      <circle cx="9" cy="7" r="4" />
      <path d="M2 21v-2a7 7 0 0 1 14 0v2" />
      <path d="M19 8v6" />
      <path d="M16 11h6" />
    </>
  ),
  checkin: (
    <>
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="m9 14 2 2 4-4" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  opd: <path d="M3 12h4l2-7 4 14 2-7h6" />,
  billing: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
    </>
  ),
  emergency: (
    <>
      <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </>
  ),
  discharge: (
    <>
      <path d="M2 4v16" />
      <path d="M2 8h18a2 2 0 0 1 2 2v10" />
      <path d="M2 17h20" />
      <path d="M6 8v9" />
    </>
  ),
  visitor: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="M6 17c0-2 1.5-3 3-3s3 1 3 3" />
      <path d="M14 9h4M14 13h4" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.35-4.35" />
    </>
  ),
  list: (
    <>
      <path d="M8 6h13M8 12h13M8 18h13" />
      <path d="M3 6h.01M3 12h.01M3 18h.01" />
    </>
  ),
}

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  )
}

interface QuickAction {
  id: string
  label: string
  hint: string
  icon: IconName
  run: () => void
}

const statusClass: Record<QueueStatus, string> = {
  Waiting: 'fd-chip fd-chip-waiting',
  'In Consultation': 'fd-chip fd-chip-active',
  Completed: 'fd-chip fd-chip-done',
}

const queueFilters: QueueFilter[] = ['All', 'Waiting', 'In Consultation', 'Completed']

type MenuKey =
  | 'patients'
  | 'doctors'
  | 'new-patient'
  | 'book-appointment'
  | 'op-visit'
  | 'billing'
  | 'view-appointments'

interface MenuItem {
  key: MenuKey
  label: string
  icon: IconName
}

const menuItems: MenuItem[] = [
  { key: 'patients', label: 'Patients', icon: 'patients' },
  { key: 'doctors', label: 'Doctors', icon: 'doctors' },
  { key: 'new-patient', label: 'New Patient', icon: 'register' },
  { key: 'book-appointment', label: 'Book Appointment', icon: 'calendar' },

  { key: 'billing', label: 'Billing', icon: 'billing' },
  { key: 'view-appointments', label: 'View Appointments', icon: 'list' },
]

interface FrontDeskDashboardProps {
  onBookAppointment?: () => void
  onNewPatient?: () => void
  onOpVisit?: () => void
  onViewAppointments?: () => void
  onBilling?: () => void
  onPatients?: () => void
  onDoctors?: () => void
  bookedAppointments?: Appointment[]
  queue?: QueuePatient[]
  onRegisterPatient?: (patient: { name: string; phone: string; department: Department; visitType?: string }) => { mrn: string; token: number } | void
}

export default function FrontDeskDashboard({
  onBookAppointment,
  onNewPatient,
  onOpVisit,
  onViewAppointments,
  onBilling,
  onPatients,
  onDoctors,
  bookedAppointments = [],
  queue: queueProp,
  onRegisterPatient,
}: FrontDeskDashboardProps) {
  const [localQueue, setLocalQueue] = useState<QueuePatient[]>(initialQueue)
  const queue = queueProp ?? localQueue
  const [stored] = useState<StoredAppointments>(loadStoredAppointments)
  const [day, setDay] = useState(stored.day)
  const [persistedAppointments, setPersistedAppointments] = useState<Appointment[]>(stored.booked)
  const [checkedInIds, setCheckedInIds] = useState<string[]>(stored.checkedInIds)
  const [registeredToday, setRegisteredToday] = useState(42)
  const [filter, setFilter] = useState<QueueFilter>('All')
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState<string | null>(null)
  const [showRegister, setShowRegister] = useState(false)
  const [showWalkIn, setShowWalkIn] = useState(false)
  const [showApplicationSelector, setShowApplicationSelector] = useState(false)
  const [walkInName, setWalkInName] = useState('')
  const [walkInDept, setWalkInDept] = useState<Department>('General Medicine')
  const [formName, setFormName] = useState('')
  const [formPhone, setFormPhone] = useState('')
  const [formDept, setFormDept] = useState<Department>('General Medicine')
  const [activeMenu, setActiveMenu] = useState<MenuKey>('new-patient')
  const searchRef = useRef<HTMLInputElement>(null)
  const appointmentsRef = useRef<HTMLDivElement>(null)

  const nextToken = queue.reduce((max: number, patient: QueuePatient) => Math.max(max, patient.token), 0) + 1
  const waitingCount = queue.filter((patient: QueuePatient) => patient.status === 'Waiting').length
  const longestWait = queue.reduce(
    (max, patient) => (patient.status === 'Waiting' ? Math.max(max, patient.waitMins) : max),
    0,
  )
  useEffect(() => {
    const fromProp = bookedAppointments.filter((appointment) => !seededAppointmentIds.has(appointment.id))
    setPersistedAppointments((current) => {
      const known = new Set(current.map((appointment) => appointment.id))
      const fresh = fromProp.filter((appointment) => !known.has(appointment.id))
      return fresh.length > 0 ? [...fresh, ...current] : current
    })
  }, [bookedAppointments])

  useEffect(() => {
    try {
      localStorage.setItem(
        appointmentsStorageKey,
        JSON.stringify({ day, booked: persistedAppointments, checkedInIds }),
      )
    } catch {
      // Ignore storage errors.
    }
  }, [day, persistedAppointments, checkedInIds])

  useEffect(() => {
    const resetIfDayChanged = () => {
      const liveDay = currentDayKey()
      if (liveDay !== day) {
        setDay(liveDay)
        setPersistedAppointments([])
        setCheckedInIds([])
        try {
          localStorage.removeItem(appointmentsStorageKey)
        } catch {
          // Ignore storage errors.
        }
      }
    }
    const timer = window.setInterval(resetIfDayChanged, 60_000)
    window.addEventListener('focus', resetIfDayChanged)
    document.addEventListener('visibilitychange', resetIfDayChanged)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', resetIfDayChanged)
      document.removeEventListener('visibilitychange', resetIfDayChanged)
    }
  }, [day])

  const appointmentsById = new Map<string, Appointment>()
  for (const appointment of bookedAppointments) {
    if (!seededAppointmentIds.has(appointment.id)) appointmentsById.set(appointment.id, appointment)
  }
  for (const appointment of persistedAppointments) appointmentsById.set(appointment.id, appointment)
  const displayAppointments = Array.from(appointmentsById.values()).map((appointment) =>
    checkedInIds.includes(appointment.id)
      ? { ...appointment, status: 'Checked In' as const }
      : appointment,
  )
  const todayAppointments = displayAppointments.filter((appointment) => appointment.date === day)
  const upcomingAppointments = displayAppointments.filter((appointment) => appointment.date > day)
  const scheduledCount = todayAppointments.filter((appointment) => appointment.status === 'Scheduled').length

  const filteredQueue = useMemo(() => {
    const search = query.trim().toLowerCase()
    return queue.filter((patient: QueuePatient) => {
      const matchesTab = filter === 'All' || patient.status === filter
      const matchesSearch =
        search === '' ||
        patient.name.toLowerCase().includes(search) ||
        patient.mrn.toLowerCase().includes(search) ||
        patient.department.toLowerCase().includes(search)
      return matchesTab && matchesSearch
    })
  }, [queue, filter, query])

  const callNext = () => {
    const next = queue.find((patient) => patient.status === 'Waiting')
    if (!next) {
      setNotice('No patients are waiting in the queue right now.')
      return
    }
    setLocalQueue((current: QueuePatient[]) =>
      current.map((patient) =>
        patient.id === next.id ? { ...patient, status: 'In Consultation', waitMins: 0 } : patient,
      ),
    )
    setNotice(`Token ${next.token} · ${next.name} called to ${next.department} consultation.`)
  }

  const registerPatient = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const name = formName.trim()
    if (!name) return
    if (onRegisterPatient) {
      const res = onRegisterPatient({ name, phone: formPhone.trim(), department: formDept, visitType: 'New visit' })
      const token = (res && res.token) || nextToken
      const mrn = (res && res.mrn) || nextMrn(queue.map((p: QueuePatient) => p.mrn))
      setRegisteredToday((count) => count + 1)
      setNotice(`${name} registered as ${mrn} \u2014 token ${token} (${formDept}).`)
    } else {
      const token = nextToken
      const mrn = nextMrn(queue.map((p: QueuePatient) => p.mrn))
      const patient: QueuePatient = {
        id: `p-${token}`,
        token,
        name,
        mrn,
        department: formDept,
        status: 'Waiting',
        waitMins: 0,
        phone: formPhone.trim() || undefined,
      }
      setLocalQueue((current: QueuePatient[]) => [patient, ...current])
      setRegisteredToday((count) => count + 1)
      setNotice(`${name} registered as ${mrn} \u2014 token ${token} (${formDept}).`)
    }
    setFormName('')
    setFormPhone('')
    setFormDept('General Medicine')
    setShowRegister(false)
  }

  const issueWalkInToken = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const name = walkInName.trim()
    if (!name) return
    const token = nextToken
    const patient: QueuePatient = {
      id: `p-${token}`,
      token,
      name,
      mrn: `MRN-${24500 + token}`,
      department: walkInDept,
      status: 'Waiting',
      waitMins: 0,
    }
    setLocalQueue((current: QueuePatient[]) => [patient, ...current])
    setRegisteredToday((count) => count + 1)
    setNotice(`Walk-in token ${token} issued for ${name} · ${walkInDept}.`)
    setWalkInName('')
    setShowWalkIn(false)
  }

  const checkInAppointment = (id: string) => {
    const appointment = displayAppointments.find((item) => item.id === id)
    if (!appointment || appointment.status === 'Checked In') return
    setCheckedInIds((current) => (current.includes(id) ? current : [...current, id]))
    setNotice(`${appointment.patient} checked in for ${appointment.time} · ${appointment.doctor}.`)
  }

  const handleMenuClick = (key: MenuKey) => {
    setActiveMenu(key)
    if (key === 'patients') {
      if (onPatients) {
        onPatients()
        return
      }
      setNotice('The patient directory is not connected to this page yet.')
      return
    }
    if (key === 'doctors') {
      if (onDoctors) {
        onDoctors()
        return
      }
      setNotice('The doctor directory is not connected to this page yet.')
      return
    }
    if (key === 'new-patient') {
      if (onNewPatient) {
        onNewPatient()
        return
      }
      setShowRegister(true)
      setShowWalkIn(false)
      return
    }
    if (key === 'book-appointment') {
      if (onBookAppointment) {
        onBookAppointment()
      } else {
        setNotice('Appointment booking is not connected to a screen yet.')
      }
      return
    }
    if (key === 'op-visit') {
      if (onOpVisit) {
        onOpVisit()
        return
      }
      setShowWalkIn(true)
      setShowRegister(false)
      return
    }
    if (key === 'billing') {
      if (onBilling) {
        onBilling()
        return
      }
      setNotice('The billing counter is not connected to this page yet.')
      return
    }
    if (key === 'view-appointments') {
      if (onViewAppointments) {
        onViewAppointments()
        return
      }
      appointmentsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const quickActions: QuickAction[] = [
   
    
    {
      id: 'walkin',
      label: 'Walk-in OPD',
      hint: 'Token counter',
      icon: 'opd',
      run: () => setShowWalkIn(true),
    },
    {
      id: 'emergency',
      label: 'Emergency',
      hint: 'Admission desk',
      icon: 'emergency',
      run: () => setNotice('Emergency admission is not connected to this page yet.'),
    },
    {
      id: 'discharge',
      label: 'Discharge',
      hint: 'Clearance desk',
      icon: 'discharge',
      run: () => setNotice('Discharge clearance is not connected to this page yet.'),
    },
    {
      id: 'visitor',
      label: 'Visitor pass',
      hint: 'Gate entry',
      icon: 'visitor',
      run: () => setNotice('The visitor pass desk is not connected to this page yet.'),
    },
  ]

  const stats = [
    { label: 'Registered today', value: String(registeredToday), note: '+6 since 9:00 am' },
    {
      label: 'Waiting now',
      value: String(waitingCount),
      note: waitingCount > 0 ? `Longest wait ${longestWait} min` : 'Queue is clear',
    },
    {
      label: 'Appointments',
      value: String(displayAppointments.length),
      note: `${scheduledCount} still to check in`,
    },
    { label: "Today's collection", value: '₹1,84,250', note: '12 bills pending' },
  ]

  return (
    <div className="fd-page">
      <style>{styles}</style>
      <div className="fd-layout">
        <aside className="fd-sidebar" aria-label="Front desk menu">
          <div className="fd-sidebar-brand">
            <span className="fd-sidebar-mark">NH</span>
            <div>
              <div className="fd-sidebar-title">NaviraHealth</div>
              <div className="fd-sidebar-sub">Front Desk</div>
            </div>
          </div>
          <nav className="fd-sidebar-nav">
            <p className="fd-sidebar-section">Menu</p>
            {menuItems.map((item) => (
              <button
                key={item.key}
                type="button"
                className={activeMenu === item.key ? 'fd-sidebar-item active' : 'fd-sidebar-item'}
                onClick={() => handleMenuClick(item.key)}
              >
                <span className="fd-sidebar-icon">
                  <Icon name={item.icon} size={18} />
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
          <div className="fd-sidebar-foot">
            <span className="fd-sidebar-shift">Shift ends 4:00 pm</span>
          </div>
        </aside>

        <div className="fd-shell">
        <header className="fd-header">
          <div>
            <p className="fd-eyebrow">FRONT DESK</p>
            <h1 className="fd-title">Welcome Ananya</h1>
          
          </div>
          <div className="fd-header-right">
            <button
              type="button"
              className="fd-btn fd-btn-ghost fd-btn-sm"
              onClick={() => setShowApplicationSelector(true)}
            >
              <Icon name="list" size={16} />
              Applications
            </button>
            <span className="fd-live">
              <span className="fd-live-dot" />
              Live queue
            </span>
            <div className="fd-user">
              <span className="fd-avatar">AN</span>
              <span className="fd-user-name">
                Ananya 
                <span className="fd-user-role">Front desk</span>
              </span>
            </div>
          </div>
        </header>

        {notice && (
          <div className="fd-notice" role="status">
            <span>{notice}</span>
            <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss message">
              ×
            </button>
          </div>
        )}

        <section className="fd-stats" aria-label="Front desk summary">
          {stats.map((stat) => (
            <article className="fd-stat" key={stat.label}>
              <span className="fd-stat-label">{stat.label}</span>
              <span className="fd-stat-value">{stat.value}</span>
              <span className="fd-stat-note">{stat.note}</span>
            </article>
          ))}
        </section>

        <div className="fd-main">
          <div className="fd-column">
            <section className="fd-card" aria-label="Quick actions">
              <div className="fd-card-head">
                <div>
                  <h2 className="fd-card-title">Quick actions</h2>
                  
                </div>
              </div>
              <div className="fd-actions">
                {quickActions.map((action) => (
                  <button
                    type="button"
                    className="fd-action"
                    key={action.id}
                    onClick={action.run}
                  >
                    <span className="fd-action-icon">
                      <Icon name={action.icon} />
                    </span>
                    <span className="fd-action-label">{action.label}</span>
                    <span className="fd-action-hint">{action.hint}</span>
                  </button>
                ))}
              </div>
            </section>

            {showRegister && (
              <section className="fd-card" aria-label="Register a new patient">
                <div className="fd-card-head">
                  <div>
                    <h2 className="fd-card-title">Register patient</h2>
                
                    </div>
                  <button type="button" className="fd-link" onClick={() => setShowRegister(false)}>
                    Close
                  </button>
                </div>
                <form className="fd-form" onSubmit={registerPatient}>
                  <label className="fd-field">
                    Full name
                    <input
                      value={formName}
                      onChange={(event) => setFormName(event.target.value)}
                      placeholder="Enter full name"
                      required
                    />
                  </label>
                  <label className="fd-field">
                    Phone
                    <input
                      value={formPhone}
                      onChange={(event) => setFormPhone(event.target.value)}
                      placeholder="Enter phone number"
                      inputMode="tel"
                    />
                  </label>
                  <label className="fd-field">
                    Department
                    <select
                      value={formDept}
                      onChange={(event) => setFormDept(event.target.value as Department)}
                    >
                      {departments.map((department) => (
                        <option key={department} value={department}>
                          {department}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="fd-form-actions">
                    <button type="submit" className="fd-btn fd-btn-primary">
                      Add to queue
                    </button>
                    <button
                      type="button"
                      className="fd-btn fd-btn-ghost"
                      onClick={() => setShowRegister(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </section>
            )}

            {showWalkIn && (
              <section className="fd-card" aria-label="Issue a walk-in OPD token">
                <div className="fd-card-head">
                  <div>
                    <h2 className="fd-card-title">Walk-in OPD token</h2>
                  
                    
                  </div>
                  <button type="button" className="fd-link" onClick={() => setShowWalkIn(false)}>
                    Close
                  </button>
                </div>
                <form className="fd-form" onSubmit={issueWalkInToken}>
                  <label className="fd-field">
                    Patient name
                    <input
                      value={walkInName}
                      onChange={(event) => setWalkInName(event.target.value)}
                      placeholder="e.g. Imran Sheikh"
                      required
                    />
                  </label>
                  <label className="fd-field">
                    Department
                    <select
                      value={walkInDept}
                      onChange={(event) => setWalkInDept(event.target.value as Department)}
                    >
                      {departments.map((department) => (
                        <option key={department} value={department}>
                          {department}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="fd-form-actions">
                    <button type="submit" className="fd-btn fd-btn-primary">
                      Issue token
                    </button>
                    <button
                      type="button"
                      className="fd-btn fd-btn-ghost"
                      onClick={() => setShowWalkIn(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </section>
            )}

            <section className="fd-card" aria-label="Live OPD queue">
              <div className="fd-card-head">
                <div>
                  <h2 className="fd-card-title">Live OPD queue</h2>
                  
                </div>
                <button type="button" className="fd-btn fd-btn-primary fd-btn-sm" onClick={callNext}>
                  Call next
                </button>
              </div>

              <div className="fd-toolbar">
                <div className="fd-search">
                  <Icon name="search" size={16} />
                  <input
                    ref={searchRef}
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search name, MRN or department"
                    aria-label="Search queue"
                  />
                </div>
                <div className="fd-tabs" role="tablist" aria-label="Filter queue">
                  {queueFilters.map((option) => (
                    <button
                      type="button"
                      role="tab"
                      aria-selected={filter === option}
                      className={filter === option ? 'fd-tab active' : 'fd-tab'}
                      key={option}
                      onClick={() => setFilter(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="fd-table-wrap">
                <table className="fd-table">
                  <thead>
                    <tr>
                      <th>Token</th>
                      <th>Patient</th>
                      <th>Department</th>
                      <th>Waiting</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredQueue.map((patient: QueuePatient) => (
                      <tr key={patient.id}>
                        <td>
                          <span className="fd-token">{patient.token}</span>
                        </td>
                        <td>
                          <div className="fd-patient-name">{patient.name}</div>
                          <div className="fd-muted">
                            {patient.mrn}
                            {patient.phone ? ` · ${patient.phone}` : ''}
                          </div>
                        </td>
                        <td>{patient.department}</td>
                        <td className="fd-muted">
                          {patient.status === 'Waiting' ? `${patient.waitMins} min` : '—'}
                        </td>
                        <td>
                          <span className={statusClass[patient.status as QueueStatus]}>{patient.status}</span>
                        </td>
                      </tr>
                    ))}
                    {filteredQueue.length === 0 && (
                      <tr>
                        <td colSpan={5} className="fd-empty">
                          No patients match this view.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <div className="fd-column">
            <section className="fd-card" aria-label="Today's appointments" ref={appointmentsRef}>
              <div className="fd-card-head">
                <div>
                  <h2 className="fd-card-title">Today&apos;s appointments</h2>
                  <p className="fd-card-sub">{scheduledCount} awaiting check-in.</p>
                </div>
              </div>
              {todayAppointments.map((appointment) => (
                <div className="fd-appt" key={appointment.id}>
                  <span className="fd-appt-time">{appointment.time}</span>
                  <div className="fd-appt-body">
                    <div className="fd-appt-name">{appointment.patient}</div>
                    <div className="fd-appt-meta">
                      {appointment.doctor} · {appointment.department}
                    </div>
                    <div className="fd-appt-meta">{appointment.mrn}</div>
                  </div>
                  {appointment.status === 'Checked In' ? (
                    <span className="fd-chip fd-chip-checked">Checked in</span>
                  ) : (
                    <button
                      type="button"
                      className="fd-mini-btn"
                      onClick={() => checkInAppointment(appointment.id)}
                    >
                      Check in
                    </button>
                  )}
                </div>
              ))}
              {todayAppointments.length === 0 && (
                <p className="fd-empty">No appointments booked for today.</p>
              )}
            </section>

            <section className="fd-card" aria-label="Upcoming appointments">
              <div className="fd-card-head">
                <div>
                  <h2 className="fd-card-title">Upcoming appointments</h2>
                  <p className="fd-card-sub">{upcomingAppointments.length} scheduled ahead.</p>
                </div>
              </div>
              {upcomingAppointments.map((appointment) => (
                <div className="fd-appt" key={appointment.id}>
                  <span className="fd-appt-time">{appointment.time}</span>
                  <div className="fd-appt-body">
                    <div className="fd-appt-name">{appointment.patient}</div>
                    <div className="fd-appt-meta">
                      {appointment.doctor} · {appointment.department}
                    </div>
                    <div className="fd-appt-meta">
                      {formatAppointmentDate(appointment.date, day)} · {appointment.mrn}
                    </div>
                  </div>
                  <span className="fd-chip fd-chip-upcoming">
                    {formatAppointmentDate(appointment.date, day)}
                  </span>
                </div>
              ))}
              {upcomingAppointments.length === 0 && (
                <p className="fd-empty">No upcoming appointments booked.</p>
              )}
            </section>
          </div>
        </div>

        <footer className="fd-footer">
          <span>NaviraHealth HIS · Front desk</span>
          <span>Shift ends at 4:00 pm</span>
        </footer>
        </div>
      </div>
      {showApplicationSelector && (
        <SelectApplication onClose={() => setShowApplicationSelector(false)} />
      )}
    </div>
  )
}

const styles = `
.fd-page {
  min-height: 100vh;
  background: #f3f6fb;
  color: #0f172a;
}
.fd-layout {
  display: flex;
  min-height: 100vh;
}
.fd-sidebar {
  width: 240px;
  flex: 0 0 240px;
  background: #ffffff;
  border-right: 1px solid #e2e8f0;
  padding: 24px 16px 20px;
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  align-self: flex-start;
  min-height: 100vh;
  box-sizing: border-box;
}
.fd-sidebar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 8px 20px;
  border-bottom: 1px solid #eef2f7;
  margin-bottom: 18px;
}
.fd-sidebar-mark {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: linear-gradient(135deg, #0f766e, #0ea5e9);
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.02em;
  flex: none;
}
.fd-sidebar-title {
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.2;
}
.fd-sidebar-sub {
  font-size: 11px;
  color: #94a3b8;
  margin-top: 2px;
}
.fd-sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.fd-sidebar-section {
  margin: 0 0 8px;
  padding: 0 10px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #94a3b8;
}
.fd-sidebar-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 12px;
  border: 1px solid transparent;
  background: transparent;
  border-radius: 10px;
  color: #475569;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  text-align: left;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}
.fd-sidebar-item:hover {
  background: #f8fafc;
  color: #0f172a;
}
.fd-sidebar-item.active {
  background: #f0fdfa;
  color: #0f766e;
  border-color: #ccfbf1;
}
.fd-sidebar-icon {
  width: 20px;
  height: 20px;
  display: grid;
  place-items: center;
  flex: none;
}
.fd-sidebar-foot {
  margin-top: auto;
  padding: 16px 10px 0;
  border-top: 1px solid #eef2f7;
}
.fd-sidebar-shift {
  font-size: 11px;
  color: #94a3b8;
}
.fd-shell {
  flex: 1;
  min-width: 0;
  max-width: 1240px;
  margin: 0 auto;
  padding: 28px 24px 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.fd-header {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
}
.fd-eyebrow {
  margin: 0 0 4px;
  font-size: 11px;
  letter-spacing: 0.14em;
  font-weight: 700;
  color: #0f766e;
}
.fd-title {
  margin: 0;
  font-size: 26px;
  letter-spacing: -0.02em;
}
.fd-subtitle {
  margin: 4px 0 0;
  color: #64748b;
  font-size: 13px;
}
.fd-header-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.fd-live {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #ecfdf5;
  color: #047857;
  border: 1px solid #a7f3d0;
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
}
.fd-live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
}
.fd-user {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #fff;
  border: 1px solid #e2e8f0;
  padding: 6px 12px 6px 6px;
  border-radius: 999px;
}
.fd-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, #0f766e, #0ea5e9);
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 12px;
}
.fd-user-name {
  display: flex;
  flex-direction: column;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.2;
}
.fd-user-role {
  font-size: 11px;
  font-weight: 500;
  color: #94a3b8;
}
.fd-notice {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1d4ed8;
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 13px;
}
.fd-notice button {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-size: 20px;
  line-height: 1;
  padding: 0;
}
.fd-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 14px;
}
.fd-stat {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.fd-stat-label {
  font-size: 11px;
  color: #64748b;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.fd-stat-value {
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.fd-stat-note {
  font-size: 12px;
  color: #0f766e;
}
.fd-main {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(300px, 1fr);
  gap: 20px;
  align-items: start;
}
.fd-column {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}
.fd-card {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 20px;
}
.fd-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}
.fd-card-title {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
}
.fd-card-sub {
  margin: 3px 0 0;
  font-size: 12px;
  color: #94a3b8;
}
.fd-link {
  border: none;
  background: none;
  color: #0f766e;
  font-weight: 600;
  font-size: 12px;
  cursor: pointer;
  padding: 0;
}
.fd-actions {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px;
}
.fd-action {
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: flex-start;
  padding: 12px;
  border: 1px solid #e2e8f0;
  background: #fff;
  border-radius: 12px;
  cursor: pointer;
  text-align: left;
  font: inherit;
  transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s;
}
.fd-action:hover {
  border-color: #99f6e4;
  box-shadow: 0 6px 18px rgba(15, 118, 110, 0.08);
  transform: translateY(-1px);
}
.fd-action-icon {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: #f0fdfa;
  color: #0f766e;
}
.fd-action-label {
  font-size: 13px;
  font-weight: 600;
  color: #0f172a;
}
.fd-action-hint {
  font-size: 11px;
  color: #94a3b8;
}
.fd-form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
  align-items: end;
}
.fd-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 12px;
  font-weight: 600;
  color: #475569;
}
.fd-field input,
.fd-field select {
  font: inherit;
  font-size: 13px;
  padding: 9px 11px;
  border: 1px solid #cbd5e1;
  border-radius: 9px;
  background: #fff;
  color: #0f172a;
}
.fd-field input:focus,
.fd-field select:focus {
  outline: 2px solid #99f6e4;
  border-color: #14b8a6;
}
.fd-form-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.fd-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-radius: 9px;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 9px 14px;
  cursor: pointer;
}
.fd-btn-primary {
  background: #0f766e;
  color: #fff;
  border: 1px solid #0f766e;
}
.fd-btn-primary:hover {
  background: #115e59;
}
.fd-btn-ghost {
  background: #fff;
  color: #475569;
  border: 1px solid #cbd5e1;
}
.fd-btn-sm {
  padding: 7px 11px;
  font-size: 12px;
  white-space: nowrap;
}
.fd-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.fd-search {
  position: relative;
  flex: 1 1 220px;
  max-width: 320px;
}
.fd-search svg {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
}
.fd-search input {
  width: 100%;
  padding: 9px 11px 9px 34px;
  border: 1px solid #cbd5e1;
  border-radius: 9px;
  font: inherit;
  font-size: 13px;
  background: #fff;
  color: #0f172a;
}
.fd-search input:focus {
  outline: 2px solid #99f6e4;
  border-color: #14b8a6;
}
.fd-tabs {
  display: flex;
  gap: 4px;
  background: #f1f5f9;
  padding: 3px;
  border-radius: 9px;
  flex-wrap: wrap;
}
.fd-tab {
  border: none;
  background: transparent;
  padding: 6px 10px;
  border-radius: 7px;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  cursor: pointer;
}
.fd-tab.active {
  background: #fff;
  color: #0f766e;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
}
.fd-table-wrap {
  overflow-x: auto;
}
.fd-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  min-width: 560px;
}
.fd-table th {
  text-align: left;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #94a3b8;
  font-weight: 700;
  padding: 8px 10px;
  border-bottom: 1px solid #e2e8f0;
}
.fd-table td {
  padding: 11px 10px;
  border-bottom: 1px solid #f1f5f9;
  vertical-align: middle;
}
.fd-table tr:last-child td {
  border-bottom: none;
}
.fd-token {
  display: inline-grid;
  place-items: center;
  min-width: 34px;
  padding: 3px 6px;
  border-radius: 7px;
  background: #f1f5f9;
  font-weight: 700;
  font-size: 12px;
}
.fd-patient-name {
  font-weight: 600;
}
.fd-muted {
  color: #94a3b8;
  font-size: 12px;
}
.fd-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
}
.fd-chip-waiting,
.fd-chip-active,
.fd-chip-done {
  width: 122px;
  box-sizing: border-box;
  justify-content: center;
  text-align: center;
  border-radius: 0;
}
.fd-chip-waiting {
  background: #fef9c3;
  color: #a16207;
}
.fd-chip-active {
  background: #dcfce7;
  color: #15803d;
}
.fd-chip-done {
  background: #f1f5f9;
  color: #64748b;
}
.fd-chip-checked {
  background: #dcfce7;
  color: #15803d;
  border-radius: 0;
}
.fd-chip-upcoming {
  background: #eff6ff;
  color: #1d4ed8;
}
.fd-empty {
  padding: 24px;
  text-align: center;
  color: #94a3b8;
  font-size: 13px;
}
.fd-appt {
  display: flex;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #f1f5f9;
  align-items: flex-start;
}
.fd-appt:last-child {
  border-bottom: none;
  padding-bottom: 0;
}
.fd-appt-time {
  flex: 0 0 44px;
  font-size: 12px;
  font-weight: 700;
  color: #334155;
  padding-top: 2px;
}
.fd-appt-body {
  flex: 1;
  min-width: 0;
}
.fd-appt-name {
  font-size: 13px;
  font-weight: 600;
}
.fd-appt-meta {
  font-size: 11px;
  color: #94a3b8;
}
.fd-mini-btn {
  border: 1px solid #99f6e4;
  background: #f0fdfa;
  color: #0f766e;
  font: inherit;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 0;
  cursor: pointer;
  white-space: nowrap;
}
.fd-mini-btn:hover {
  background: #ccfbf1;
}
.fd-count {
  display: inline-grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  border-radius: 999px;
  background: #fef3c7;
  color: #b45309;
  font-size: 11px;
  font-weight: 700;
  padding: 0 6px;
}
.fd-alert {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 10px 0;
  border-bottom: 1px dashed #e2e8f0;
}
.fd-alert:last-child {
  border-bottom: none;
  padding-bottom: 0;
}
.fd-alert-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-top: 5px;
  flex: none;
}
.fd-dot-warning {
  background: #f59e0b;
}
.fd-dot-danger {
  background: #ef4444;
}
.fd-dot-info {
  background: #0ea5e9;
}
.fd-alert-text {
  font-size: 12.5px;
  color: #334155;
  line-height: 1.4;
}
.fd-alert-meta {
  font-size: 11px;
  color: #94a3b8;
  margin-top: 1px;
}
.fd-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  color: #94a3b8;
  font-size: 12px;
  padding: 4px 2px;
}
@media (max-width: 900px) {
  .fd-main {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 520px) {
  .fd-page {
    padding: 16px 14px 28px;
  }
  .fd-title {
    font-size: 22px;
  }
  .fd-card {
    padding: 16px;
  }
}
`
