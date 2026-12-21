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

export default function BookAppointment({ onBack, onBook }: BookAppointmentProps) {
  const [patient, setPatient] = useState('')
  const [mrn, setMrn] = useState('')
  const [phone, setPhone] = useState('')
  const [department, setDepartment] = useState<Department>('General Medicine')
  const [doctor, setDoctor] = useState(doctorsByDepartment['General Medicine'][0])
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [time, setTime] = useState('09:30')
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
    }

    onBook?.(record)
    setMessage(`Appointment booked for ${name} with ${doctor} on ${date} at ${time}.`)

    setPatient('')
    setMrn('')
    setPhone('')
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
            <p className="ba-subtitle">Schedule a patient visit with a doctor.</p>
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
                Patient name
                <input
                  value={patient}
                  onChange={(e) => setPatient(e.target.value)}
                  placeholder="e.g. Riya Kapoor"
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
                Mobile number
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile"
                  inputMode="tel"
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
                Date
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
              </label>
              <label className="ba-field">
                Time
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
              </label>
              <label className="ba-field ba-field-wide">
                Notes (optional)
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Reason for visit / notes"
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
