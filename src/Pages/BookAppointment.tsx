import { useMemo, useState, type FormEvent } from 'react'
import { departments, type Department } from '../lib/frontdeskStore'

interface BookAppointmentProps {
  onBack?: () => void
  onBook?: (appointment: {
    date: string
    time: string
    patient: string
    mrn: string
    doctor: string
    department: string
    patientId?: string
    age?: string
    gender?: string
    phone?: string
    email?: string
    visitType?: string
    mode?: string
    duration?: string
    reason?: string
    notes?: string
  }) => void
}

const doctorsByDepartment: Record<Department, string[]> = {
  'General Medicine': ['Dr. Nair', 'Dr. Rao'],
  Cardiology: ['Dr. Kapoor', 'Dr. Mehta'],
  Orthopaedics: ['Dr. Shah'],
  Pediatrics: ['Dr. Menon'],
  Dermatology: ['Dr. Bose'],
  ENT: ['Dr. Iyer'],
}

const visitTypes = ['New visit', 'Follow-up', 'Review', 'Procedure'] as const
const appointmentModes = ['In-person', 'Teleconsult'] as const
const durations = ['15 min', '30 min', '45 min', '60 min'] as const

export default function BookAppointment({ onBack, onBook }: BookAppointmentProps) {
  const [patientId, setPatientId] = useState('')
  const [patient, setPatient] = useState('')
  const [mrn, setMrn] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState<Department>('General Medicine')
  const [doctor, setDoctor] = useState(doctorsByDepartment['General Medicine'][0])
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [time, setTime] = useState('09:30')
  const [duration, setDuration] = useState<(typeof durations)[number]>('30 min')
  const [visitType, setVisitType] = useState<(typeof visitTypes)[number]>('New visit')
  const [mode, setMode] = useState<(typeof appointmentModes)[number]>('In-person')
  const [reason, setReason] = useState('')
  const [notes, setNotes] = useState('')
  const [message, setMessage] = useState('')

  const doctors = useMemo(() => doctorsByDepartment[department], [department])

  const handleDepartmentChange = (value: Department) => {
    setDepartment(value)
    const list = doctorsByDepartment[value]
    if (!list.includes(doctor)) setDoctor(list[0])
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const name = patient.trim()
    if (!name) return

    const record = {
      date,
      time,
      patient: name,
      mrn: mrn.trim(),
      doctor,
      department,
      patientId: patientId.trim() || undefined,
      age: age.trim() || undefined,
      gender: gender || undefined,
      phone: phone.trim() || undefined,
      email: email.trim() || undefined,
      visitType,
      mode,
      duration,
      reason: reason.trim() || undefined,
      notes: notes.trim() || undefined,
    }

    onBook?.(record)
    const when = new Date(`${date}T${time}`).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
    setMessage(`Appointment booked for ${name} with ${doctor} on ${when} (${mode}, ${duration}).`)

    setPatientId('')
    setPatient('')
    setMrn('')
    setAge('')
    setGender('')
    setPhone('')
    setEmail('')
    setDuration('30 min')
    setVisitType('New visit')
    setMode('In-person')
    setReason('')
    setNotes('')
  }

  return (
    <div className="ba-page">
      <style>{styles}</style>
      <div className="ba-card">
        <div className="ba-head">
          <div>
            <p className="ba-eyebrow">FRONT DESK</p>
            <h1 className="ba-title">Book Appointment</h1>
            
          </div>
          {onBack && (
            <button type="button" className="ba-back" onClick={onBack}>
              ← Back to dashboard
            </button>
          )}
        </div>

        {message && <div className="ba-notice" role="status">{message}</div>}

        <form className="ba-form" onSubmit={handleSubmit}>
          <section className="ba-section">
            <h2 className="ba-section-title">Patient details</h2>
            <div className="ba-grid">
              <label className="ba-field">
                Patient ID (optional)
                <input
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  placeholder="e.g. PID-1024"
                />
              </label>
              <label className="ba-field">
                Patient name
                <input
                  value={patient}
                  onChange={(e) => setPatient(e.target.value)}
                  placeholder="Enter patient name"
                  required
                />
              </label>
              <label className="ba-field">
                MRN (optional)
                <input
                  value={mrn}
                  onChange={(e) => setMrn(e.target.value)}
                  placeholder="e.g. MRN-24510"
                />
              </label>
              <label className="ba-field">
                Age
                <input
                  type="number"
                  min={0}
                  max={120}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Years"
                  inputMode="numeric"
                />
              </label>
              <label className="ba-field">
                Gender
                <select value={gender} onChange={(e) => setGender(e.target.value)}>
                  <option value="">Select gender</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </label>
              <label className="ba-field">
                Mobile number
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile"
                  inputMode="tel"
                />
              </label>
              <label className="ba-field ba-field-wide">
                Email address (optional)
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                />
              </label>
            </div>
          </section>

          <section className="ba-section">
            <h2 className="ba-section-title">Appointment details</h2>
            <div className="ba-grid">
              <label className="ba-field">
                Department
                <select
                  value={department}
                  onChange={(e) => handleDepartmentChange(e.target.value as Department)}
                >
                  {departments.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </label>
              <label className="ba-field">
                Doctor
                <select value={doctor} onChange={(e) => setDoctor(e.target.value)}>
                  {doctors.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </label>
              <label className="ba-field">
                Visit type
                <select value={visitType} onChange={(e) => setVisitType(e.target.value as (typeof visitTypes)[number])}>
                  {visitTypes.map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </label>
              <label className="ba-field">
                Appointment mode
                <select value={mode} onChange={(e) => setMode(e.target.value as (typeof appointmentModes)[number])}>
                  {appointmentModes.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </label>
              <label className="ba-field">
                Date
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
              </label>
              <label className="ba-field">
                Time
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
              </label>
              <label className="ba-field">
                Duration
                <select value={duration} onChange={(e) => setDuration(e.target.value as (typeof durations)[number])}>
                  {durations.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </label>
              <label className="ba-field">
                Reason for visit
                <input
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="e.g. Fever, follow-up, consultation"
                />
              </label>
              <label className="ba-field ba-field-wide">
                Notes (optional)
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any additional notes for the front desk / doctor"
                  rows={3}
                />
              </label>
            </div>
          </section>

          <div className="ba-actions">
            <button type="submit" className="ba-submit">Book appointment</button>
            {onBack && (
              <button type="button" className="ba-cancel" onClick={onBack}>Cancel</button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

const styles = `
.ba-page { min-height: 100vh; background: #f3f6fb; color: #0f172a; padding: 32px 24px; box-sizing: border-box; }
.ba-card { max-width: 980px; margin: 0 auto; background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; }
.ba-head { display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start; justify-content: space-between; margin-bottom: 20px; }
.ba-eyebrow { margin: 0 0 4px; font-size: 11px; letter-spacing: 0.14em; font-weight: 700; color: #0f766e; }
.ba-title { margin: 0; font-size: 24px; }
.ba-subtitle { margin: 4px 0 0; color: #64748b; font-size: 13px; }
.ba-back, .ba-cancel { border: 1px solid #cbd5e1; background: #fff; color: #475569; font: inherit; font-size: 13px; font-weight: 600; padding: 8px 12px; border-radius: 9px; cursor: pointer; }
.ba-back:hover, .ba-cancel:hover { background: #f8fafc; }
.ba-notice { background: #ecfdf5; border: 1px solid #a7f3d0; color: #047857; padding: 10px 14px; border-radius: 10px; font-size: 13px; margin-bottom: 16px; }
.ba-form { display: flex; flex-direction: column; gap: 20px; }
.ba-section { border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; }
.ba-section-title { margin: 0 0 14px; font-size: 13px; font-weight: 700; color: #0f766e; }
.ba-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; align-items: end; }
.ba-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; font-size: 12px; font-weight: 600; color: #475569; }
.ba-field-wide { grid-column: span 2; }
.ba-field input, .ba-field select, .ba-field textarea { font: inherit; font-size: 13px; padding: 9px 11px; border: 1px solid #cbd5e1; border-radius: 9px; background: #fff; color: #0f172a; font-weight: 400; }
.ba-field textarea { resize: vertical; }
.ba-field input:focus, .ba-field select:focus, .ba-field textarea:focus { outline: 2px solid #99f6e4; border-color: #14b8a6; }
.ba-actions { display: flex; gap: 10px; flex-wrap: wrap; }
.ba-submit { border: 1px solid #0f766e; background: #0f766e; color: #fff; font: inherit; font-size: 13px; font-weight: 600; padding: 10px 16px; border-radius: 9px; cursor: pointer; }
.ba-submit:hover { background: #115e59; }
@media (max-width: 900px) { .ba-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .ba-field-wide { grid-column: span 2; } }
@media (max-width: 520px) { .ba-page { padding: 16px 14px 28px; } .ba-card { padding: 18px; } .ba-grid { grid-template-columns: 1fr; } .ba-field-wide { grid-column: span 1; } }
`
