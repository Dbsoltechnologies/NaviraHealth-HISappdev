import { useState, type FormEvent } from 'react'
import { departments, type Department } from '../lib/frontdeskStore'

const genders = ['Female', 'Male', 'Other'] as const
type Gender = (typeof genders)[number]
type VisitType = 'New visit' | 'Follow-up'
type BloodGroup = '' | 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-' | 'Unknown'

const visitTypes: VisitType[] = ['New visit', 'Follow-up']
const bloodGroups: BloodGroup[] = ['', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown']

export interface NewPatientData {
  name: string
  dob: string
  gender: Gender
  bloodGroup: string
  phone: string
  email: string
  altPhone: string
  address: string
  city: string
  stateName: string
  pincode: string
  emergencyName: string
  emergencyRelation: string
  emergencyPhone: string
  department: Department
  visitType: VisitType
  medicalNotes: string
}

interface NewPatientProps {
  onBack?: () => void
  onRegister?: (patient: NewPatientData) => void
}

function ageFromDob(dob: string): string {
  if (!dob) return '—'
  const birthDate = new Date(dob)
  if (Number.isNaN(birthDate.getTime())) return '—'
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age -= 1
  }
  return `${age} year${age === 1 ? '' : 's'}`
}

export default function NewPatient({ onBack, onRegister }: NewPatientProps) {
  const [fullName, setFullName] = useState('')
  const [dob, setDob] = useState('')
  const [gender, setGender] = useState<Gender>('Female')
  const [bloodGroup, setBloodGroup] = useState<BloodGroup>('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [altPhone, setAltPhone] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [stateName, setStateName] = useState('')
  const [pincode, setPincode] = useState('')
  const [emergencyName, setEmergencyName] = useState('')
  const [emergencyRelation, setEmergencyRelation] = useState('')
  const [emergencyPhone, setEmergencyPhone] = useState('')
  const [department, setDepartment] = useState<Department>('General Medicine')
  const [visitType, setVisitType] = useState<VisitType>('New visit')
  const [medicalNotes, setMedicalNotes] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const patientName = fullName.trim()
    if (!patientName) return

    const payload: NewPatientData = {
      name: patientName,
      dob,
      gender,
      bloodGroup,
      phone,
      email,
      altPhone,
      address,
      city,
      stateName,
      pincode,
      emergencyName,
      emergencyRelation,
      emergencyPhone,
      department,
      visitType,
      medicalNotes,
    }

    onRegister?.(payload)
    setMessage(`${patientName} registered under ${department} — ${visitType}.`)

    setFullName('')
    setDob('')
    setGender('Female')
    setBloodGroup('')
    setPhone('')
    setEmail('')
    setAltPhone('')
    setAddress('')
    setCity('')
    setStateName('')
    setPincode('')
    setEmergencyName('')
    setEmergencyRelation('')
    setEmergencyPhone('')
    setDepartment('General Medicine')
    setVisitType('New visit')
    setMedicalNotes('')
  }

  return (
    <div className="np-page">
      <style>{styles}</style>
      <div className="np-card">
        <div className="np-head">
          <div>
            <p className="np-eyebrow">FRONT DESK</p>
            <h1 className="np-title">New Patient</h1>
            <p className="np-subtitle">Register a patient and add them to today&apos;s OPD queue.</p>
          </div>
          {onBack && (
            <button type="button" className="np-back" onClick={onBack}>
              ← Back to dashboard
            </button>
          )}
        </div>

        {message && (
          <div className="np-notice" role="status">
            {message}
          </div>
        )}

        <form className="np-form" onSubmit={handleSubmit}>
          <section className="np-section">
            <h2 className="np-section-title">Personal details</h2>
            <div className="np-grid">
              <label className="np-field">
                Full name
                <input
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="e.g. Riya Kapoor"
                  required
                />
              </label>
              <label className="np-field">
                Date of birth
                <input
                  type="date"
                  value={dob}
                  onChange={(event) => setDob(event.target.value)}
                  max={new Date().toISOString().slice(0, 10)}
                  required
                />
              </label>
              <label className="np-field">
                Age
                <input value={ageFromDob(dob)} readOnly aria-readonly="true" />
              </label>
              <label className="np-field">
                Gender
                <select value={gender} onChange={(event) => setGender(event.target.value as Gender)}>
                  {genders.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <label className="np-field">
                Blood group
                <select
                  value={bloodGroup}
                  onChange={(event) => setBloodGroup(event.target.value as BloodGroup)}
                >
                  {bloodGroups.map((item) => (
                    <option key={item} value={item}>
                      {item || 'Select'}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </section>

          <section className="np-section">
            <h2 className="np-section-title">Contact details</h2>
            <div className="np-grid">
              <label className="np-field">
                Mobile number
                <input
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="10-digit mobile"
                  inputMode="tel"
                  pattern="[0-9]{10}"
                  title="Enter a 10-digit mobile number"
                  required
                />
              </label>
              <label className="np-field">
                Email
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@example.com"
                />
              </label>
              <label className="np-field">
                Alternate phone
                <input
                  value={altPhone}
                  onChange={(event) => setAltPhone(event.target.value)}
                  placeholder="10-digit mobile"
                  inputMode="tel"
                  pattern="[0-9]{10}"
                  title="Enter a 10-digit mobile number"
                />
              </label>
              <label className="np-field">
                Address
                <input
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="House / flat, street, area"
                />
              </label>
              <label className="np-field">
                City
                <input value={city} onChange={(event) => setCity(event.target.value)} />
              </label>
              <label className="np-field">
                State
                <input value={stateName} onChange={(event) => setStateName(event.target.value)} />
              </label>
              <label className="np-field">
                PIN code
                <input
                  value={pincode}
                  onChange={(event) => setPincode(event.target.value)}
                  placeholder="6-digit PIN"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  title="Enter a 6-digit PIN code"
                />
              </label>
            </div>
          </section>

          <section className="np-section">
            <h2 className="np-section-title">Emergency contact</h2>
            <div className="np-grid">
              <label className="np-field">
                Contact name
                <input
                  value={emergencyName}
                  onChange={(event) => setEmergencyName(event.target.value)}
                  placeholder="e.g. Amit Kapoor"
                  required
                />
              </label>
              <label className="np-field">
                Relation
                <input
                  value={emergencyRelation}
                  onChange={(event) => setEmergencyRelation(event.target.value)}
                  placeholder="e.g. Spouse"
                />
              </label>
              <label className="np-field">
                Contact number
                <input
                  value={emergencyPhone}
                  onChange={(event) => setEmergencyPhone(event.target.value)}
                  placeholder="10-digit mobile"
                  inputMode="tel"
                  pattern="[0-9]{10}"
                  title="Enter a 10-digit mobile number"
                  required
                />
              </label>
            </div>
          </section>

          <section className="np-section">
            <h2 className="np-section-title">Registration</h2>
            <div className="np-grid">
              <label className="np-field">
                Department
                <select
                  value={department}
                  onChange={(event) => setDepartment(event.target.value as Department)}
                >
                  {departments.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <label className="np-field">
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
              <label className="np-field">
                Known allergies / medical history
                <textarea
                  value={medicalNotes}
                  onChange={(event) => setMedicalNotes(event.target.value)}
                  placeholder="Optional notes for the consulting doctor"
                  rows={3}
                />
              </label>
            </div>
          </section>

          <div className="np-actions">
            <button type="submit" className="np-submit">
              Register patient
            </button>
            {onBack && (
              <button type="button" className="np-cancel" onClick={onBack}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

const styles = `
.np-page { min-height: 100vh; background: #f3f6fb; color: #0f172a; padding: 32px 24px; }
.np-card { max-width: 980px; margin: 0 auto; background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; }
.np-head { display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start; justify-content: space-between; margin-bottom: 20px; }
.np-eyebrow { margin: 0 0 4px; font-size: 11px; letter-spacing: 0.14em; font-weight: 700; color: #0f766e; }
.np-title { margin: 0; font-size: 24px; }
.np-subtitle { margin: 4px 0 0; color: #64748b; font-size: 13px; }
.np-back, .np-cancel { border: 1px solid #cbd5e1; background: #fff; color: #475569; font: inherit; font-size: 13px; font-weight: 600; padding: 8px 12px; border-radius: 9px; cursor: pointer; }
.np-back:hover, .np-cancel:hover { background: #f8fafc; }
.np-notice { background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; padding: 10px 14px; border-radius: 10px; font-size: 13px; margin-bottom: 16px; }
.np-form { display: flex; flex-direction: column; gap: 20px; }
.np-section { border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; }
.np-section-title { margin: 0 0 14px; font-size: 13px; font-weight: 700; color: #0f766e; }
.np-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; align-items: end; }
.np-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; font-size: 12px; font-weight: 600; color: #475569; }
.np-field input, .np-field select, .np-field textarea { font: inherit; font-size: 13px; padding: 9px 11px; border: 1px solid #cbd5e1; border-radius: 9px; background: #fff; color: #0f172a; font-weight: 400; }
.np-field textarea { resize: vertical; }
.np-field input:focus, .np-field select:focus, .np-field textarea:focus { outline: 2px solid #99f6e4; border-color: #14b8a6; }
.np-field input[readonly] { background: #f8fafc; color: #64748b; }
.np-actions { display: flex; gap: 10px; flex-wrap: wrap; }
.np-submit { border: 1px solid #0f766e; background: #0f766e; color: #fff; font: inherit; font-size: 13px; font-weight: 600; padding: 10px 16px; border-radius: 9px; cursor: pointer; }
.np-submit:hover { background: #115e59; }
@media (max-width: 900px) { .np-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 520px) { .np-page { padding: 16px 14px 28px; } .np-card { padding: 18px; } .np-grid { grid-template-columns: 1fr; } }
`
