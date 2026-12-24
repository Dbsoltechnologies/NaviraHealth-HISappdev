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
  const [referral, setReferral] = useState('All')
  const [referredBy, setReferredBy] = useState('')
  const [agentName, setAgentName] = useState('')
  const [agentNumber, setAgentNumber] = useState('')
  const [occupation, setOccupation] = useState('')
  const [aadhaar, setAadhaar] = useState('')
  const [religion, setReligion] = useState('')
  const [patientType, setPatientType] = useState('General')
  const [maritalStatus, setMaritalStatus] = useState('Single')
  const [category, setCategory] = useState('General')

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
              <label className="np-field">Referral category<select value={referral} onChange={(e) => setReferral(e.target.value)}>{['All', 'Walk-in', 'Doctor referral', 'Camp', 'Corporate'].map((item) => <option key={item}>{item}</option>)}</select></label>
              <label className="np-field">Referred by<input value={referredBy} onChange={(e) => setReferredBy(e.target.value)} placeholder="Referred by" /></label>
              <label className="np-field">Alternate number<input value={altPhone} onChange={(e) => setAltPhone(e.target.value)} placeholder="Alternate number" /></label>
              <label className="np-field">Agent name<input value={agentName} onChange={(e) => setAgentName(e.target.value)} placeholder="Search agent name..." /></label>
              <label className="np-field">Agent number<input value={agentNumber} onChange={(e) => setAgentNumber(e.target.value)} placeholder="Agent number" /></label>
              <label className="np-field">Occupation<input value={occupation} onChange={(e) => setOccupation(e.target.value)} placeholder="Occupation" /></label>
              <label className="np-field">Aadhaar number<input value={aadhaar} onChange={(e) => setAadhaar(e.target.value)} placeholder="Aadhaar number" inputMode="numeric" /></label>
              <label className="np-field">Religion<input value={religion} onChange={(e) => setReligion(e.target.value)} placeholder="Religion" /></label>
              <label className="np-field">Patient type<select value={patientType} onChange={(e) => setPatientType(e.target.value)}>{['General', 'VIP', 'Camp', 'Geriatrics', 'Privileged'].map((item) => <option key={item}>{item}</option>)}</select></label>
              <label className="np-field">Marital status<select value={maritalStatus} onChange={(e) => setMaritalStatus(e.target.value)}>{['Single', 'Married', 'Widowed', 'Divorced'].map((item) => <option key={item}>{item}</option>)}</select></label>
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

          <section className="np-section np-category-section"><h2 className="np-section-title">Patient category</h2><div className="np-categories">{['General', 'VIP', 'Camp', 'Geriatrics', 'Privileged'].map((item) => <button type="button" key={item} className={category === item ? 'np-category active' : 'np-category'} onClick={() => { setCategory(item); setPatientType(item) }}>{item}</button>)}</div></section>

          <div className="np-actions">
            {onBack && (
              <button type="button" className="np-cancel" onClick={onBack}>
                Cancel
              </button>
            )}
            <button type="submit" className="np-submit">Register Patient</button>
          </div>
        </form>
      </div>
    </div>
  )
}

const styles = `
.np-page { min-height: calc(100vh - 116px); background: #f3f6fb; color: #0f172a; padding: 18px 22px 28px; }
.np-card { width: 100%; margin: 0 auto; background: #fff; border: 1px solid #e2e8f0; border-radius: 17px; padding: 22px; box-shadow: 0 2px 5px rgba(23,58,87,.04); }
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
.np-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; align-items: end; }
.np-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; font-size: 12px; font-weight: 600; color: #475569; }
.np-field input, .np-field select, .np-field textarea { font: inherit; font-size: 14px; min-height: 44px; padding: 10px 13px; border: 1px solid #d2dfeb; border-radius: 10px; background: #fff; color: #17324f; font-weight: 400; }
.np-field textarea { resize: vertical; }
.np-field input:focus, .np-field select:focus, .np-field textarea:focus { outline: 2px solid #99f6e4; border-color: #14b8a6; }
.np-field input[readonly] { background: #f8fafc; color: #64748b; }
.np-actions { display: flex; justify-content: flex-end; gap: 10px; flex-wrap: wrap; padding: 0 0 2px; }
.np-submit { border: 1px solid #128944; background: #128944; color: #fff; font: inherit; font-size: 14px; font-weight: 700; padding: 13px 22px; border-radius: 11px; cursor: pointer; }
.np-submit:hover { background: #115e59; }
.np-category-section { border: 0; border-top: 1px solid #dfe7ef; border-radius: 0; padding: 18px 0 2px; }
.np-category-section .np-section-title { color: #35516c; text-transform: uppercase; letter-spacing: .04em; }
.np-categories { display: flex; flex-wrap: wrap; gap: 10px; }
.np-category { min-width: 92px; height: 44px; padding: 0 22px; border-radius: 99px; border: 2px solid #e1e8ef; color: #75899d; background: white; font: inherit; font-weight: 700; cursor: pointer; }
.np-category.active { color: #168036; border-color: #bce4ad; background: #edf8e8; }
.np-cancel { padding: 13px 20px; font-size: 14px; border-radius: 11px; }
@media (max-width: 1000px) { .np-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 520px) { .np-page { padding: 12px; } .np-card { padding: 16px; } .np-grid { grid-template-columns: 1fr; } .np-head { margin-bottom: 12px; } }
`
