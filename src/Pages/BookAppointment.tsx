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
    phone: string
    notes: string
    visitType: string
    bookingChannel: string
    patientType: string
    emergency: boolean
    vip: boolean
    priority: boolean
    patientId?: string
    age?: string
    gender?: string
    email?: string
    mode?: string
    duration?: string
    reason?: string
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

const visitTypes = ['OP Consultation', 'Follow-up', 'Review', 'Procedure'] as const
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
  const [mode, setMode] = useState<(typeof appointmentModes)[number]>('In-person')
  const [duration, setDuration] = useState<(typeof durations)[number]>('30 min')
  const [reason, setReason] = useState('')
  const [notes, setNotes] = useState('')
  const [message, setMessage] = useState('')
  const [visitType, setVisitType] = useState<(typeof visitTypes)[number]>('OP Consultation')
  const [bookingChannel, setBookingChannel] = useState('Front Desk')
  const [patientType, setPatientType] = useState('General')
  const [emergency, setEmergency] = useState(false)
  const [vip, setVip] = useState(false)
  const [priority, setPriority] = useState(false)
  const [walkIn, setWalkIn] = useState(false)

  const doctors = useMemo(() => doctorsByDepartment[department], [department])

  const handleDepartmentChange = (value: Department) => {
    setDepartment(value)
    const list = doctorsByDepartment[value]
    if (!list.includes(doctor)) setDoctor(list[0])
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const submitMode = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('data-mode')
    const name = patient.trim()
    if (!name) return

    const record = {
      date,
      time,
      patient: name,
      mrn: mrn.trim(),
      doctor,
      department,
      phone: phone.trim(),
      notes: notes.trim(),
      visitType,
      bookingChannel,
      patientType,
      emergency,
      vip,
      priority,
      patientId: patientId.trim() || undefined,
      age: age.trim() || undefined,
      gender: gender || undefined,
      email: email.trim() || undefined,
      mode,
      duration,
      reason: reason.trim() || undefined,
    }

    onBook?.(record)
    setMessage(submitMode === 'instant'
      ? `Instant token booked for ${name} with ${doctor} on ${date} at ${time}.`
      : `Appointment booked for ${name} with ${doctor} on ${date} at ${time} (${mode}, ${duration}).`)

    setPatientId('')
    setPatient('')
    setMrn('')
    setAge('')
    setGender('')
    setPhone('')
    setEmail('')
    setMode('In-person')
    setDuration('30 min')
    setReason('')
    setNotes('')
    setVisitType('OP Consultation')
    setBookingChannel('Front Desk')
    setPatientType('General')
    setEmergency(false)
    setVip(false)
    setPriority(false)
    setWalkIn(false)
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
          <section className="ba-booking-layout">
            <div className="ba-patient-panel">
              <h2>Search Patient</h2>
              <div className="ba-search-fields">
                <label className="ba-field">Patient ID (optional)<input value={patientId} onChange={(e) => setPatientId(e.target.value)} placeholder="e.g. PID-1024" /></label>
                <label className="ba-field">UHID<input value={mrn} onChange={(e) => setMrn(e.target.value)} placeholder="UHID" /></label>
                <label className="ba-field">Patient name<input value={patient} onChange={(e) => setPatient(e.target.value)} placeholder="Patient Name" required /></label>
                <label className="ba-field">Mobile<input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Mobile" inputMode="tel" /></label>
                <label className="ba-field">Age<input type="number" min={0} max={120} value={age} onChange={(e) => setAge(e.target.value)} placeholder="Years" inputMode="numeric" /></label>
                <label className="ba-field">Gender<select value={gender} onChange={(e) => setGender(e.target.value)}><option value="">Select gender</option><option value="Female">Female</option><option value="Male">Male</option><option value="Other">Other</option><option value="Prefer not to say">Prefer not to say</option></select></label>
                <label className="ba-field ba-field-wide">Email address (optional)<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" /></label>
              </div>
              <div className="ba-walkin"><span>Patient not registered yet?</span><button type="button" onClick={() => { setWalkIn(true); if (!patient.trim()) setPatient('Walk-in Patient') }}>＋ Book as Walk-in Patient</button>{walkIn && <small>Walk-in patient selected. Add the patient name and mobile above.</small>}</div>
            </div>

            <div className="ba-details-panel">
              <div className="ba-detail-grid">
                <label className="ba-field">Department<select value={department} onChange={(e) => handleDepartmentChange(e.target.value as Department)}>{departments.map((d) => <option key={d} value={d}>{d}</option>)}</select></label>
                <label className="ba-field">Doctor<select value={doctor} onChange={(e) => setDoctor(e.target.value)}>{doctors.map((d) => <option key={d} value={d}>{d}</option>)}</select></label>
                <label className="ba-field">Appointment date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></label>
                <label className="ba-field">Appointment time<input type="time" value={time} onChange={(e) => setTime(e.target.value)} required /></label>
                <label className="ba-field">Visit type<select value={visitType} onChange={(e) => setVisitType(e.target.value as (typeof visitTypes)[number])}>{visitTypes.map((item) => <option key={item}>{item}</option>)}</select></label>
                <label className="ba-field">Appointment mode<select value={mode} onChange={(e) => setMode(e.target.value as (typeof appointmentModes)[number])}>{appointmentModes.map((item) => <option key={item}>{item}</option>)}</select></label>
                <label className="ba-field">Duration<select value={duration} onChange={(e) => setDuration(e.target.value as (typeof durations)[number])}>{durations.map((item) => <option key={item}>{item}</option>)}</select></label>
                <label className="ba-field">Booking channel<select value={bookingChannel} onChange={(e) => setBookingChannel(e.target.value)}>{['Front Desk', 'Phone', 'Website', 'Referral', 'Walk-in'].map((item) => <option key={item}>{item}</option>)}</select></label>
                <label className="ba-field">Patient type<select value={patientType} onChange={(e) => setPatientType(e.target.value)}>{['General', 'VIP', 'Camp', 'Geriatrics', 'Privileged'].map((item) => <option key={item}>{item}</option>)}</select></label>
                <label className="ba-field ba-field-wide">Reason for visit<input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Fever, follow-up, consultation" /></label>
              </div>
              <div className="ba-flags"><label className="emergency"><input type="checkbox" checked={emergency} onChange={(e) => setEmergency(e.target.checked)} /> Emergency</label><label className="vip"><input type="checkbox" checked={vip} onChange={(e) => setVip(e.target.checked)} /> VIP</label><label className="priority"><input type="checkbox" checked={priority} onChange={(e) => setPriority(e.target.checked)} /> Priority</label></div>
              <label className="ba-field ba-notes-field">Notes<textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Optional remarks or clinical notes..." rows={4} /></label>
              <div className="ba-actions"><button type="submit" data-mode="instant" className="ba-token">Instant Token</button>{onBack && <button type="button" className="ba-cancel" onClick={onBack}>Cancel</button>}<button type="submit" data-mode="appointment" className="ba-submit">Book Appointment</button></div>
            </div>
          </section>
        </form>
      </div>
    </div>
  )
}

const styles = `
.ba-page { min-height: calc(100vh - 116px); background: #f3f6fa; color: #17324f; padding: 18px 22px 30px; box-sizing: border-box; }
.ba-card { width: 100%; margin: 0 auto; background: #fff; border: 1px solid #dfe7ef; border-radius: 17px; padding: 22px; box-shadow: 0 2px 5px rgba(23,58,87,.04); }
.ba-head { display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start; justify-content: space-between; margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid #e8eef3; }
.ba-eyebrow { display: none; }
.ba-title { margin: 0; font-size: 23px; letter-spacing: -.02em; color: #17324f; }
.ba-subtitle { margin: 5px 0 0; color: #7a8fa2; font-size: 13px; }
.ba-back { display: none; }
.ba-cancel { border: 1px solid #d2dfea; background: #fff; color: #35516c; font: inherit; font-size: 14px; font-weight: 650; padding: 12px 20px; border-radius: 10px; cursor: pointer; }
.ba-cancel:hover { background: #f8fafc; }
.ba-notice { background: #eff9ef; border: 1px solid #c8e7c4; color: #26723b; padding: 12px 15px; border-radius: 11px; font-size: 13px; margin-bottom: 16px; }
.ba-form { display: flex; flex-direction: column; gap: 16px; }
.ba-booking-layout { display: grid; grid-template-columns: minmax(340px,.8fr) minmax(0,1.45fr); gap: 20px; align-items: stretch; }
.ba-patient-panel,.ba-details-panel { border: 1px solid #dfe7ef; border-radius: 17px; padding: 22px; background: #fff; }
.ba-patient-panel h2 { margin: 0 0 19px; font-size: 20px; color: #17324f; }
.ba-search-fields { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; }
.ba-field-wide { grid-column: span 2; }
.ba-walkin { margin-top: 22px; padding-top: 18px; border-top: 1px dashed #e1e9f0; display: grid; gap: 12px; color: #70879b; }
.ba-walkin button { min-height: 48px; border: 2px solid #7542d7; border-radius: 11px; background: #fff; color: #246fe0; font: inherit; font-size: 15px; font-weight: 750; cursor: pointer; }
.ba-walkin button:hover { background: #f8f5ff; }
.ba-walkin small { color: #688198; }
.ba-detail-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 17px 20px; align-items: end; }
.ba-notes-field { margin-top: 22px; }
.ba-field { display: flex; flex-direction: column; gap: 8px; min-width: 0; font-size: 12px; font-weight: 750; color: #294761; text-transform: uppercase; letter-spacing: .045em; }
.ba-field input, .ba-field select, .ba-field textarea { width: 100%; min-height: 44px; font: inherit; font-size: 14px; padding: 10px 13px; border: 1px solid #d2dfeb; border-radius: 10px; background: #fff; color: #17324f; font-weight: 450; text-transform: none; letter-spacing: 0; outline: none; }
.ba-field textarea { resize: vertical; }
.ba-field input::placeholder, .ba-field textarea::placeholder { color: #91a3b4; }
.ba-field input:focus, .ba-field select:focus, .ba-field textarea:focus { border-color: #168cbb; box-shadow: 0 0 0 3px rgba(22,140,187,.12); }
.ba-flags { display: flex; flex-wrap: wrap; gap: 24px; margin: 22px 0; }
.ba-flags label { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; }
.ba-flags input { width: 19px; height: 19px; accent-color: #0789c5; }
.ba-flags .emergency { color: #df3545; }.ba-flags .vip { color: #b66b08; }.ba-flags .priority { color: #0789c5; }
.ba-actions { display: flex; justify-content: flex-end; gap: 10px; flex-wrap: wrap; padding-top: 20px; margin-top: 22px; border-top: 1px solid #e8eef3; }
.ba-submit { border: 1px solid #0789c5; background: #0789c5; color: #fff; font: inherit; font-size: 15px; font-weight: 750; padding: 14px 22px; border-radius: 11px; cursor: pointer; box-shadow: 0 4px 10px #0789c526; }
.ba-submit:hover { background: #0678ad; }
.ba-token { border: 2px solid #0789c5; background: #fff; color: #0789c5; font: inherit; font-size: 14px; font-weight: 750; padding: 12px 21px; border-radius: 11px; cursor: pointer; }
@media (max-width: 1050px) { .ba-booking-layout { grid-template-columns: 1fr; } }
@media (max-width: 650px) { .ba-page { padding: 12px; } .ba-card { padding: 16px; } .ba-search-fields,.ba-detail-grid { grid-template-columns: 1fr; } .ba-field-wide { grid-column: span 1; } .ba-patient-panel,.ba-details-panel { padding: 16px; } .ba-actions>* { flex: 1 1 auto; } }
`
