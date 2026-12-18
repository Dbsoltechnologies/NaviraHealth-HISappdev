import { useEffect, useMemo, useState, type FormEvent } from 'react'

type Department =
  | 'Cardiology'
  | 'Neurology'
  | 'Orthopedics'
  | 'Dermatology'
  | 'Pediatrics'
  | 'Gynecology'
  | 'Obstetrics'
  | 'General Medicine'
  | 'General Surgery'
  | 'Ophthalmology'
  | 'ENT (Otorhinolaryngology)'
  | 'Psychiatry'
  | 'Urology'
  | 'Nephrology'
  | 'Gastroenterology'
  | 'Pulmonology'
  | 'Oncology'
  | 'Endocrinology'
  | 'Rheumatology'
  | 'Anesthesiology'
  | 'Radiology'
  | 'Pathology'
  | 'Physiotherapy'
  | 'Dentistry'
  | 'Emergency Medicine'

type Gender = 'Female' | 'Male' | 'Other'
type VisitType = 'New visit' | 'Follow-up'
type BloodGroup = '' | 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-' | 'Unknown'

const departments: Department[] = [
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Dermatology',
  'Pediatrics',
  'Gynecology',
  'Obstetrics',
  'General Medicine',
  'General Surgery',
  'Ophthalmology',
  'ENT (Otorhinolaryngology)',
  'Psychiatry',
  'Urology',
  'Nephrology',
  'Gastroenterology',
  'Pulmonology',
  'Oncology',
  'Endocrinology',
  'Rheumatology',
  'Anesthesiology',
  'Radiology',
  'Pathology',
  'Physiotherapy',
  'Dentistry',
  'Emergency Medicine',
]

const doctors: Record<Department, string[]> = {
  Cardiology: ['Dr. Kapoor', 'Dr. Mehta'],
  Neurology: ['Dr. Rao', 'Dr. Sen'],
  Orthopedics: ['Dr. Fernandez', 'Dr. Kulkarni'],
  Dermatology: ['Dr. Bose', 'Dr. Jain'],
  Pediatrics: ['Dr. Shah', 'Dr. Menon'],
  Gynecology: ['Dr. Iyer', 'Dr. Desai'],
  Obstetrics: ['Dr. Patel', 'Dr. Thomas'],
  'General Medicine': ['Dr. Nair', 'Dr. Gupta'],
  'General Surgery': ['Dr. Reddy', 'Dr. Khan'],
  Ophthalmology: ['Dr. Pillai', 'Dr. Verma'],
  'ENT (Otorhinolaryngology)': ['Dr. Chatterjee', 'Dr. Bhat'],
  Psychiatry: ['Dr. Mishra', 'Dr. Roy'],
  Urology: ['Dr. Saxena', 'Dr. Das'],
  Nephrology: ['Dr. Aggarwal', 'Dr. Joshi'],
  Gastroenterology: ['Dr. Malhotra', 'Dr. Sinha'],
  Pulmonology: ['Dr. Prasad', 'Dr. George'],
  Oncology: ['Dr. Banerjee', 'Dr. Chopra'],
  Endocrinology: ['Dr. Kuldeep', 'Dr. Hegde'],
  Rheumatology: ['Dr. Shetty', 'Dr. Anand'],
  Anesthesiology: ['Dr. Bhatt', 'Dr. Singh'],
  Radiology: ['Dr. Dubey', 'Dr. Kaur'],
  Pathology: ['Dr. Arora', 'Dr. Mathew'],
  Physiotherapy: ['Dr. Sawant', 'Dr. John'],
  Dentistry: ['Dr. Gill', 'Dr. Dutta'],
  'Emergency Medicine': ['Dr. Suresh', 'Dr. Lone'],
}

const genders: Gender[] = ['Female', 'Male', 'Other']
const visitTypes: VisitType[] = ['New visit', 'Follow-up']
const bloodGroups: BloodGroup[] = ['', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown']

const timeSlots = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM',
  '04:30 PM',
  '05:00 PM',
]

function bookedSlotsFor(doctor: string, date: string): Set<string> {
  // Deterministic mock availability so the UI can show open vs booked slots.
  const seed = `${doctor}|${date}`
  let hash = 0
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0
  }
  const booked = new Set<string>()
  timeSlots.forEach((slot, index) => {
    const score = (hash + index * 17) % 10
    if (score < 3) booked.add(slot)
  })
  // Keep at least a few slots open for a realistic demo.
  if (booked.size > timeSlots.length - 4) {
    ;[0, 2, 4, 6].forEach((i) => booked.delete(timeSlots[i]))
  }
  return booked
}

export interface BookedAppointmentPayload {
  id: string
  time: string
  patient: string
  mrn: string
  doctor: string
  department: string
  status: 'Scheduled' | 'Checked In'
  date: string
}

interface ConfirmationDetails {
  patient: string
  phone: string
  doctor: string
  slot: string
  reason: string
  date: string
}

interface BookAppointmentProps {
  onBack?: () => void
  onBooked?: (appointment: BookedAppointmentPayload) => void
}

export default function BookAppointment({ onBack, onBooked }: BookAppointmentProps) {
  const [patientName, setPatientName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [altPhone, setAltPhone] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState<Gender>('Female')
  const [visitType, setVisitType] = useState<VisitType>('New visit')
  const [addressLine, setAddressLine] = useState('')
  const [city, setCity] = useState('')
  const [stateName, setStateName] = useState('')
  const [pincode, setPincode] = useState('')
  const [pincodeInfo, setPincodeInfo] = useState<{ area: string; city: string; state: string } | null>(null)
  const [pincodeStatus, setPincodeStatus] = useState<'idle' | 'loading' | 'found' | 'not-found' | 'error'>('idle')
  const [emergencyName, setEmergencyName] = useState('')
  const [emergencyPhone, setEmergencyPhone] = useState('')
  const [bloodGroup, setBloodGroup] = useState<BloodGroup>('')
  const [previousTreatmentDetails, setPreviousTreatmentDetails] = useState('')
  const [documents, setDocuments] = useState<File[]>([])
  const [fileInputKey, setFileInputKey] = useState(0)
  const [department, setDepartment] = useState<Department>('General Medicine')
  const [doctor, setDoctor] = useState(doctors['General Medicine'][0])
  const [date, setDate] = useState('')
  const [selectedSlot, setSelectedSlot] = useState('')
  const [reason, setReason] = useState('')
  const [confirmation, setConfirmation] = useState<ConfirmationDetails | null>(null)
  const [pendingAppointment, setPendingAppointment] = useState<BookedAppointmentPayload | null>(null)
  const [error, setError] = useState<string | null>(null)

  const availableDoctors = doctors[department]
  const today = getLocalToday()

  const booked = useMemo(() => {
    if (!date) return new Set<string>()
    return bookedSlotsFor(doctor, date)
  }, [doctor, date])

  const closeConfirmation = () => {
    const appointment = pendingAppointment
    setConfirmation(null)
    setPendingAppointment(null)
    if (appointment && onBooked) onBooked(appointment)
  }

  useEffect(() => {
    const code = pincode.trim()
    if (code.length !== 6) {
      setPincodeInfo(null)
      setPincodeStatus('idle')
      return
    }

    let cancelled = false
    const lookup = async () => {
      setPincodeStatus('loading')
      setPincodeInfo(null)
      try {
        const res = await fetch(`https://api.postalpincode.in/pincode/${code}`)
        if (!res.ok) throw new Error('lookup failed')
        const data = (await res.json()) as Array<{
          Status: string
          PostOffice: Array<{ Name: string; District: string; State: string; Block: string }> | null
        }>
        if (cancelled) return
        const entry = data[0]
        if (entry?.Status === 'Success' && entry.PostOffice && entry.PostOffice.length > 0) {
          const po = entry.PostOffice[0]
          const area = po.Name
          const city = po.District || po.Block || ''
          const state = po.State || ''
          setPincodeInfo({ area, city, state })
          setPincodeStatus('found')
          setCity((prev) => (prev.trim() ? prev : city))
          setStateName((prev) => (prev.trim() ? prev : state))
        } else {
          setPincodeStatus('not-found')
        }
      } catch {
        if (!cancelled) setPincodeStatus('error')
      }
    }

    void lookup()
    return () => {
      cancelled = true
    }
  }, [pincode])

  const changeDepartment = (value: Department) => {
    setDepartment(value)
    const nextDoctor = doctors[value][0]
    setDoctor(nextDoctor)
    setSelectedSlot('')
  }

  const changeDoctor = (value: string) => {
    setDoctor(value)
    setSelectedSlot('')
  }

  const changeDate = (value: string) => {
    setDate(value)
    setSelectedSlot('')
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    const name = patientName.trim()
    const phoneValue = phone.trim()
    if (
      !name ||
      !phoneValue ||
      !age.trim() ||
      !addressLine.trim() ||
      !city.trim() ||
      !date ||
      !selectedSlot ||
      !reason.trim()
    ) {
      setError('Please fill in all required details and select an available time slot.')
      return
    }

    const appointment: BookedAppointmentPayload = {
      id: `booked-${Date.now()}`,
      time: to24Hour(selectedSlot),
      patient: name,
      mrn: `MRN-${Date.now().toString().slice(-5)}`,
      doctor,
      department,
      status: 'Scheduled',
      date,
    }

    setConfirmation({
      patient: name,
      phone: phoneValue,
      doctor,
      slot: selectedSlot,
      reason: reason.trim(),
      date: formatDate(date),
    })
    setPendingAppointment(date === getLocalToday() && onBooked ? appointment : null)

    setPatientName('')
    setPhone('')
    setEmail('')
    setAltPhone('')
    setAge('')
    setGender('Female')
    setVisitType('New visit')
    setAddressLine('')
    setCity('')
    setStateName('')
    setPincode('')
    setPincodeInfo(null)
    setPincodeStatus('idle')
    setEmergencyName('')
    setEmergencyPhone('')
    setBloodGroup('')
    setPreviousTreatmentDetails('')
    setDocuments([])
    setFileInputKey((k) => k + 1)
    setDepartment('General Medicine')
    setDoctor(doctors['General Medicine'][0])
    setDate('')
    setSelectedSlot('')
    setReason('')
  }

  return (
    <div className="ba-page">
      <style>{styles}</style>
      <div className="ba-shell">
        <header className="ba-header">
          <div>
            <p className="ba-eyebrow">FRONT DESK</p>
            <h1 className="ba-title">Book appointment</h1>
          </div>
          {onBack && (
            <button type="button" className="ba-back" onClick={onBack}>
              ← Back to dashboard
            </button>
          )}
        </header>

        {error && (
          <div className="ba-notice ba-notice-error" role="alert">
            <span>{error}</span>
            <button type="button" onClick={() => setError(null)} aria-label="Dismiss message">
              ×
            </button>
          </div>
        )}

        <form className="ba-card" onSubmit={submit}>
          <section className="ba-section">
            <div className="ba-section-head">
              <h2 className="ba-section-title">Patient details</h2>
        
            </div>
            <div className="ba-grid">
              <label className="ba-field">
                Patient name
                <input
                  value={patientName}
                  onChange={(event) => setPatientName(event.target.value)}
                  placeholder="Enter full name"
                  required
                />
              </label>
              <label className="ba-field">
                Age
                <input
                  value={age}
                  onChange={(event) => setAge(event.target.value.replace(/[^\d]/g, '').slice(0, 3))}
                  placeholder="Enter age"
                  inputMode="numeric"
                  required
                />
              </label>
              <label className="ba-field">
                Gender
                <select value={gender} onChange={(event) => setGender(event.target.value as Gender)}>
                  {genders.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
             
              <label className="ba-field">
                Visit type
                <select
                  value={visitType}
                  onChange={(event) => setVisitType(event.target.value as VisitType)}
                >
                  {visitTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <label className="ba-field">
                Blood group
                <select
                  value={bloodGroup}
                  onChange={(event) => setBloodGroup(event.target.value as BloodGroup)}
                >
                  <option value="">Select blood group</option>
                  {bloodGroups
                    .filter((item) => item !== '')
                    .map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                </select>
              </label>
            </div>
          </section>

          <div className="ba-divider" />

          <section className="ba-section">
            <div className="ba-section-head">
              <h2 className="ba-section-title">Contact details</h2>
              
            </div>
            <div className="ba-grid">
              <label className="ba-field">
                Phone number
                <input
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="Enter contact number"
                  inputMode="tel"
                  required
                />
              </label>
              <label className="ba-field">
                Email address
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter email address"
                />
              </label>
              <label className="ba-field">
                Alternate phone
                <input
                  value={altPhone}
                  onChange={(event) => setAltPhone(event.target.value)}
                  placeholder="Enter alternate contact number"
                  inputMode="tel"
                />
              </label>
              <label className="ba-field">
                Emergency contact name
                <input
                  value={emergencyName}
                  onChange={(event) => setEmergencyName(event.target.value)}
                  placeholder="Emergency contact name"
                />
              </label>
              <label className="ba-field">
                Emergency contact phone
                <input
                  value={emergencyPhone}
                  onChange={(event) => setEmergencyPhone(event.target.value)}
                  placeholder="Emergency contact number"
                  inputMode="tel"
                />
              </label>
            </div>
          </section>

          <div className="ba-divider" />

          <section className="ba-section">
            <div className="ba-section-head">
              <h2 className="ba-section-title">Address</h2>
              
            </div>
            <div className="ba-grid">
              <label className="ba-field">
                Address line
                <input
                  value={addressLine}
                  onChange={(event) => setAddressLine(event.target.value)}
                  placeholder="House / flat no., street, area"
                  required
                />
              </label>
              <label className="ba-field">
                City
                <input
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  placeholder="Enter city"
                  required
                />
              </label>
              <label className="ba-field">
                State
                <input
                  value={stateName}
                  onChange={(event) => setStateName(event.target.value)}
                  placeholder="Enter state"
                />
              </label>
              <label className="ba-field">
                Pincode
                <input
                  value={pincode}
                  onChange={(event) => setPincode(event.target.value.replace(/[^\d]/g, '').slice(0, 6))}
                  placeholder="6-digit pincode"
                  inputMode="numeric"
                  maxLength={6}
                />
                {pincodeStatus === 'loading' && (
                  <span className="ba-pincode-hint">Looking up pincode...</span>
                )}
                {pincodeStatus === 'found' && pincodeInfo && (
                  <span className="ba-pincode-hint ba-pincode-found">
                    Location: {pincodeInfo.area}, {pincodeInfo.city}, {pincodeInfo.state}
                  </span>
                )}
                {pincodeStatus === 'not-found' && (
                  <span className="ba-pincode-hint ba-pincode-error">
                    No location found for this pincode.
                  </span>
                )}
                {pincodeStatus === 'error' && (
                  <span className="ba-pincode-hint ba-pincode-error">
                    Could not fetch pincode location. Check the pincode or try again.
                  </span>
                )}
              </label>
            </div>
          </section>

          <div className="ba-divider" />

          <section className="ba-section">
            <div className="ba-section-head">
              <h2 className="ba-section-title">Previous medical information.</h2>
              
            </div>
            <div className="ba-grid ba-grid-2">
              <label className="ba-field">
                Previous treatment 
                <textarea
                  value={previousTreatmentDetails}
                  onChange={(event) => setPreviousTreatmentDetails(event.target.value)}
                  placeholder=" Previous hospitalization medical history"
                  rows={4}
                />
              </label>
              <div className="ba-field">
                <span className="ba-field-label">Upload documents (doc, pic, PDF)</span>
                <label className="ba-upload" htmlFor="ba-documents">
                  <input
                    key={fileInputKey}
                    id="ba-documents"
                    className="ba-file-input"
                    type="file"
                    accept=".pdf,.doc,.docx,image/*"
                    multiple
                    onChange={(event) => {
                      const files = Array.from(event.target.files ?? [])
                      setDocuments(files)
                    }}
                  />
                  <span className="ba-upload-btn">Choose files</span>
                  
                </label>
                {documents.length > 0 && (
                  <ul className="ba-file-list">
                    {documents.map((file, index) => (
                      <li key={`${file.name}-${index}`} className="ba-file-item">
                        <span className="ba-file-name" title={file.name}>
                          {file.name}
                        </span>
                        <button
                          type="button"
                          className="ba-file-remove"
                          aria-label={`Remove ${file.name}`}
                          onClick={() =>
                            setDocuments((prev) => prev.filter((_, i) => i !== index))
                          }
                        >
                          ×
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>

          <div className="ba-divider" />

          <section className="ba-section">
            <div className="ba-section-head">
              <h2 className="ba-section-title">Appointment details</h2>
              
            </div>
            <div className="ba-grid">
              <label className="ba-field">
                Department
                <select
                  value={department}
                  onChange={(event) => changeDepartment(event.target.value as Department)}
                >
                  {departments.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <label className="ba-field">
                Doctor
                <select value={doctor} onChange={(event) => changeDoctor(event.target.value)}>
                  {availableDoctors.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <label className="ba-field">
                Appointment date
                <input
                  type="date"
                  value={date}
                  min={today}
                  onChange={(event) => changeDate(event.target.value)}
                  required
                />
              </label>
              <label className="ba-field">
                Reason for visit
                <input
                  value={reason}
                  onChange={(event) => setReason(event.target.value)}
                  placeholder="Fever, follow-up, consultation"
                  required
                />
              </label>
            </div>

            <div className="ba-slots-block">
              <div className="ba-slots-head">
                <div>
                  <div className="ba-field-label">
                    Available time slot
                  </div>
                  
                </div>
                {selectedSlot && <span className="ba-selected-pill">Selected: {selectedSlot}</span>}
              </div>

              <div className="ba-slots" role="radiogroup" aria-label="Available time slots">
                {timeSlots.map((slot) => {
                  const isBooked = date ? booked.has(slot) : false
                  const isSelected = selectedSlot === slot
                  const isDisabled = !date || isBooked
                  return (
                    <button
                      key={slot}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      aria-label={`${slot}${isBooked ? ' (booked)' : ''}`}
                      className={[
                        'ba-slot',
                        isSelected ? 'is-selected' : '',
                        isBooked ? 'is-booked' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      disabled={isDisabled}
                      onClick={() => {
                        setSelectedSlot(slot)
                        setError(null)
                      }}
                    >
                      <span className="ba-slot-time">{slot}</span>
                      <span className="ba-slot-status">
                        {!date ? 'Pick a date' : isBooked ? 'Booked' : isSelected ? 'Selected' : 'Available'}
                      </span>
                    </button>
                  )
                })}
              </div>
             
            </div>
          </section>

          <div className="ba-actions">
            <button type="submit" className="ba-btn ba-btn-primary" disabled={!selectedSlot}>
              Confirm appointment
            </button>
            {onBack && (
              <button type="button" className="ba-btn ba-btn-ghost" onClick={onBack}>
                Cancel
              </button>
            )}
          </div>
        </form>

        {confirmation && (
          <div className="ba-modal-backdrop">
            <div
              className="ba-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="ba-confirm-title"
            >
              <button
                type="button"
                className="ba-modal-close"
                onClick={closeConfirmation}
                aria-label="Close confirmation"
              >
                ×
              </button>
              <div className="ba-modal-check" aria-hidden="true">
                ✓
              </div>
              <h2 id="ba-confirm-title" className="ba-modal-title">
                Booking confirmed
              </h2>
              <p className="ba-modal-subtitle">
                Your appointment has been booked successfully.
              </p>
              <dl className="ba-modal-details">
                <div className="ba-modal-row">
                  <dt>Patient name</dt>
                  <dd>{confirmation.patient}</dd>
                </div>
                <div className="ba-modal-row">
                  <dt>Phone number</dt>
                  <dd>{confirmation.phone}</dd>
                </div>
                <div className="ba-modal-row">
                  <dt>Doctor name</dt>
                  <dd>{confirmation.doctor}</dd>
                </div>
                <div className="ba-modal-row">
                  <dt>Time slot</dt>
                  <dd>{confirmation.slot}</dd>
                </div>
                <div className="ba-modal-row">
                  <dt>Reason for visit</dt>
                  <dd>{confirmation.reason}</dd>
                </div>
                <div className="ba-modal-row">
                  <dt>Date</dt>
                  <dd>{confirmation.date}</dd>
                </div>
              </dl>
              <div className="ba-modal-actions">
                <button
                  type="button"
                  className="ba-btn ba-btn-primary"
                  onClick={closeConfirmation}
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function formatDate(value: string): string {
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function to24Hour(slot: string): string {
  const match = slot.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
  if (!match) return slot
  let hours = Number(match[1])
  const minutes = match[2]
  const period = match[3].toUpperCase()
  if (period === 'AM' && hours === 12) hours = 0
  if (period === 'PM' && hours !== 12) hours += 12
  return `${String(hours).padStart(2, '0')}:${minutes}`
}

function getLocalToday(): string {
  const d = new Date()
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const styles = `
.ba-page {
  min-height: 100vh;
  background: #f3f6fb;
  color: #0f172a;
  padding: 28px 24px 40px;
}
.ba-shell {
  max-width: 1180px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.ba-header {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: flex-start;
  justify-content: space-between;
}
.ba-back {
  border: 1px solid #cbd5e1;
  background: #fff;
  color: #475569;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 8px 12px;
  border-radius: 9px;
  cursor: pointer;
}
.ba-back:hover {
  background: #f8fafc;
}
.ba-eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.14em;
  font-weight: 700;
  color: #0f766e;
}
.ba-title {
  margin: 0;
  font-size: 26px;
  letter-spacing: -0.02em;
}
.ba-subtitle {
  margin: 0;
  color: #64748b;
  font-size: 13px;
}
.ba-notice {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 13px;
}
.ba-notice-success {
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #047857;
}
.ba-notice-error {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
}
.ba-notice button {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-size: 20px;
  line-height: 1;
  padding: 0;
}
.ba-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(15, 23, 42, 0.55);
}
.ba-modal {
  position: relative;
  width: min(420px, 100%);
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 20px 45px rgba(15, 23, 42, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.ba-modal-close {
  position: absolute;
  top: 12px;
  right: 14px;
  border: none;
  background: transparent;
  color: #94a3b8;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  padding: 2px 4px;
}
.ba-modal-close:hover {
  color: #475569;
}
.ba-modal-check {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ecfdf5;
  color: #047857;
  font-size: 22px;
  font-weight: 700;
}
.ba-modal-title {
  margin: 0;
  font-size: 20px;
  color: #0f172a;
}
.ba-modal-subtitle {
  margin: 0;
  font-size: 12px;
  color: #64748b;
  text-align: center;
}
.ba-modal-details {
  width: 100%;
  margin: 4px 0 0;
  padding: 14px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: #f8fafc;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ba-modal-row {
  display: grid;
  grid-template-columns: 130px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
}
.ba-modal-row dt {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
}
.ba-modal-row dd {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: #0f172a;
  word-break: break-word;
}
.ba-modal-actions {
  width: 100%;
  display: flex;
  justify-content: center;
  padding-top: 4px;
}
.ba-card {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.ba-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.ba-section-head {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ba-section-title {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
}
.ba-section-sub {
  margin: 0;
  font-size: 12px;
  color: #94a3b8;
}
.ba-divider {
  height: 1px;
  background: #e2e8f0;
}
.ba-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px 20px;
  align-items: start;
}
.ba-grid-2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.ba-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: #475569;
  min-width: 0;
}
.ba-field-wide {
  grid-column: 1 / -1;
}
.ba-span-2 {
  grid-column: span 2;
}
.ba-field-label {
  font-size: 12px;
  font-weight: 600;
  color: #475569;
}
.ba-field input,
.ba-field select,
.ba-field textarea {
  font: inherit;
  font-size: 13px;
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 9px;
  background: #fff;
  color: #0f172a;
  min-width: 0;
  width: 100%;
  resize: vertical;
}
.ba-field input:focus,
.ba-field select:focus,
.ba-field textarea:focus {
  outline: 2px solid #99f6e4;
  border-color: #14b8a6;
}
.ba-pincode-hint {
  font-size: 11px;
  line-height: 1.4;
  color: #64748b;
  font-weight: 500;
}
.ba-pincode-found {
  color: #0f766e;
}
.ba-pincode-error {
  color: #b91c1c;
}
.ba-upload {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 9px;
  background: #fff;
  cursor: pointer;
  min-height: 120px;
  width: 100%;
  box-sizing: border-box;
  font: inherit;
  font-size: 13px;
  color: #0f172a;
}
.ba-upload:hover {
  border-color: #14b8a6;
}
.ba-upload:focus-within {
  outline: 2px solid #99f6e4;
  border-color: #14b8a6;
}
.ba-file-input {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.ba-upload-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 32px;
  border-radius: 8px;
  background: #fff;
  border: 1px solid #cbd5e1;
  color: #0f766e;
  font-size: 13px;
  font-weight: 700;
  min-width: 260px;
}
.ba-upload-hint {
  font-size: 11px;
  color: #64748b;
  font-weight: 500;
}
.ba-file-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ba-file-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 10px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: #fff;
  min-width: 0;
}
.ba-file-name {
  font-size: 12px;
  color: #334155;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}
.ba-file-remove {
  border: none;
  background: transparent;
  color: #94a3b8;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  padding: 0;
  flex: none;
}
.ba-file-remove:hover {
  color: #dc2626;
}
.ba-slots-block {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.ba-slots-head {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  text-align: center;
}
.ba-slots-head .ba-field-label {
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
}
.ba-slots-sub {
  margin: 4px 0 0;
  font-size: 12px;
  color: #64748b;
}
.ba-selected-pill {
  display: inline-flex;
  align-items: center;
  padding: 6px 10px;
  border-radius: 999px;
  background: #f0fdfa;
  border: 1px solid #99f6e4;
  color: #0f766e;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}
.ba-slots {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
  gap: 10px;
}
.ba-slot {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #fff;
  cursor: pointer;
  font: inherit;
  text-align: left;
  transition: border-color 0.15s, background 0.15s, transform 0.15s;
}
.ba-slot:hover:not(:disabled):not(.is-selected) {
  border-color: #5eead4;
  background: #f8fffe;
  transform: translateY(-1px);
}
.ba-slot.is-selected {
  border-color: #0f766e;
  background: #f0fdfa;
  box-shadow: inset 0 0 0 1px #0f766e;
}
.ba-slot.is-booked,
.ba-slot:disabled {
  cursor: not-allowed;
}
.ba-slot.is-booked {
  background: #f8fafc;
  border-color: #e2e8f0;
}
.ba-slot:disabled:not(.is-booked) {
  background: #f8fafc;
  border-color: #e2e8f0;
  opacity: 0.75;
}
.ba-slot-time {
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
}
.ba-slot.is-booked .ba-slot-time,
.ba-slot:disabled:not(.is-booked) .ba-slot-time {
  color: #94a3b8;
}
.ba-slot-status {
  font-size: 11px;
  color: #0f766e;
  font-weight: 600;
}
.ba-slot.is-booked .ba-slot-status {
  color: #b91c1c;
}
.ba-slot:disabled:not(.is-booked) .ba-slot-status {
  color: #94a3b8;
}
.ba-slots-note {
  margin: 0;
  font-size: 11px;
  color: #94a3b8;
}
.ba-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 4px;
}
.ba-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 9px 14px;
  cursor: pointer;
}
.ba-btn-primary {
  background: #0f766e;
  color: #fff;
  border: 1px solid #0f766e;
}
.ba-btn-primary:hover:not(:disabled) {
  background: #115e59;
}
.ba-btn-primary:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.ba-btn-ghost {
  background: #fff;
  color: #475569;
  border: 1px solid #cbd5e1;
}
@media (max-width: 900px) {
  .ba-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ba-span-2 {
    grid-column: span 2;
  }
}
@media (max-width: 600px) {
  .ba-page {
    padding: 16px 14px 28px;
  }
  .ba-title {
    font-size: 22px;
  }
  .ba-card {
    padding: 16px;
  }
  .ba-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .ba-span-2 {
    grid-column: span 1;
  }
  .ba-slots {
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  }
}
`
