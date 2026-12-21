import { useEffect, useMemo, useState } from 'react'

export type PatientStatus = 'Waiting' | 'In Consultation' | 'Completed' | 'Follow-up'

export interface PatientRecord {
  id: string
  mrn: string
  name: string
  age: number
  gender: 'Male' | 'Female' | 'Other'
  bloodGroup: string
  phone: string
  email: string
  address: string
  department: string
  doctor: string
  visitType: string
  status: PatientStatus
  lastVisit: string
  diagnosis: string
  symptoms: string
  treatment: string
  medicines: string
  notes: string
}

const samplePatients: PatientRecord[] = [
  {
    id: 'p-24',
    mrn: 'MRN-24502',
    name: 'Aarav Sharma',
    age: 34,
    gender: 'Male',
    bloodGroup: 'O+',
    phone: '+91 98765 43210',
    email: 'aarav.sharma@example.com',
    address: '12, MG Road, Bengaluru, Karnataka',
    department: 'General Medicine',
    doctor: 'Dr. Nair',
    visitType: 'OP Consultation',
    status: 'In Consultation',
    lastVisit: '21 Apr 2026',
    diagnosis: 'Upper respiratory tract infection',
    symptoms: 'Fever, dry cough, sore throat, mild body ache (3 days)',
    treatment: 'Clinical examination and vitals check. Symptomatic treatment advised with rest and hydration.',
    medicines: 'Paracetamol 500mg (1-0-1, 5 days), Cetirizine 10mg (0-0-1, 5 days), cough syrup 10ml (1-1-1, 5 days)',
    notes: 'Review after 5 days if symptoms persist. No known drug allergies.',
  },
  {
    id: 'p-25',
    mrn: 'MRN-24503',
    name: 'Meera Iyer',
    age: 7,
    gender: 'Female',
    bloodGroup: 'A+',
    phone: '+91 98450 12345',
    email: 'meera.iyer@example.com',
    address: '18, Jayanagar 3rd Block, Bengaluru, Karnataka',
    department: 'Pediatrics',
    doctor: 'Dr. Menon',
    visitType: 'OP Consultation',
    status: 'Waiting',
    lastVisit: '18 Apr 2026',
    diagnosis: 'Viral fever with mild dehydration',
    symptoms: 'Fever, reduced appetite, lethargy for 2 days',
    treatment: 'Pediatric assessment, weight and vitals recorded. Oral rehydration advised.',
    medicines: 'Paracetamol suspension 250mg/5ml (as needed), ORS after each loose stool',
    notes: 'Guardian advised to watch for high fever or reduced urine output. Review in 3 days.',
  },
  {
    id: 'p-26',
    mrn: 'MRN-24504',
    name: 'Rohan Verma',
    age: 28,
    gender: 'Male',
    bloodGroup: 'B+',
    phone: '+91 99887 66554',
    email: 'rohan.verma@example.com',
    address: '8, Whitefield Main Road, Bengaluru, Karnataka',
    department: 'Orthopaedics',
    doctor: 'Dr. Shah',
    visitType: 'OP Consultation',
    status: 'Waiting',
    lastVisit: '21 Apr 2026',
    diagnosis: 'Right ankle sprain (Grade I)',
    symptoms: 'Pain and swelling over right ankle after a fall, difficulty bearing weight',
    treatment: 'X-Ray right ankle (AP/Lateral) done. No fracture detected. Crepe bandage applied, RICE protocol advised.',
    medicines: 'Ibuprofen 400mg (1-0-1, 5 days), Omeprazole 20mg (1-0-0, 5 days)',
    notes: 'Avoid weight bearing for 3 days. Physiotherapy review if pain persists after 1 week.',
  },
  {
    id: 'p-27',
    mrn: 'MRN-24505',
    name: 'Fatima Khan',
    age: 31,
    gender: 'Female',
    bloodGroup: 'AB+',
    phone: '+91 99001 23456',
    email: 'fatima.khan@example.com',
    address: '32, Indiranagar, Bengaluru, Karnataka',
    department: 'Dermatology',
    doctor: 'Dr. Bose',
    visitType: 'Follow-up',
    status: 'Follow-up',
    lastVisit: '14 Apr 2026',
    diagnosis: 'Allergic contact dermatitis',
    symptoms: 'Itchy rash on both forearms, mild redness and dryness',
    treatment: 'Clinical examination advised. Patch testing planned. Emollient and antihistamine started.',
    medicines: 'Cetirizine 10mg (0-0-1, 10 days), topical hydrocortisone 1% (twice daily, 7 days)',
    notes: 'Avoid suspected detergent allergen. Review with patch test report.',
  },
  {
    id: 'p-28',
    mrn: 'MRN-24506',
    name: 'Vikram Rao',
    age: 52,
    gender: 'Male',
    bloodGroup: 'O-',
    phone: '+91 97400 55678',
    email: 'vikram.rao@example.com',
    address: '5, Koramangala 5th Block, Bengaluru, Karnataka',
    department: 'Cardiology',
    doctor: 'Dr. Kapoor',
    visitType: 'Follow-up',
    status: 'Completed',
    lastVisit: '21 Apr 2026',
    diagnosis: 'Essential hypertension - review',
    symptoms: 'No chest pain. Occasional headache, otherwise asymptomatic',
    treatment: 'BP recorded at 138/86 mmHg. ECG reviewed. Current medication continued.',
    medicines: 'Amlodipine 5mg (1-0-0, 30 days), Aspirin 75mg (0-1-0, 30 days)',
    notes: 'Home BP logging advised. Review after 30 days with readings.',
  },
  {
    id: 'p-29',
    mrn: 'MRN-24507',
    name: 'Sneha Patil',
    age: 26,
    gender: 'Female',
    bloodGroup: 'A-',
    phone: '+91 96110 44332',
    email: 'sneha.patil@example.com',
    address: '11, Malleshwaram, Bengaluru, Karnataka',
    department: 'ENT',
    doctor: 'Dr. Mehta',
    visitType: 'OP Consultation',
    status: 'Waiting',
    lastVisit: '10 Apr 2026',
    diagnosis: 'Acute sinusitis',
    symptoms: 'Nasal blockage, facial pain, post-nasal drip for 5 days',
    treatment: 'Nasal examination done. Steam inhalation and saline irrigation advised.',
    medicines: 'Amoxicillin 500mg (1-0-1, 7 days), Pantoprazole 40mg (1-0-0, 7 days)',
    notes: 'Return if fever persists beyond 3 days or symptoms worsen.',
  },
  {
    id: 'p-30',
    mrn: 'MRN-24488',
    name: 'Priya Menon',
    age: 45,
    gender: 'Female',
    bloodGroup: 'B-',
    phone: '+91 91234 56780',
    email: 'priya.menon@example.com',
    address: '44, Indiranagar, Bengaluru, Karnataka',
    department: 'Cardiology',
    doctor: 'Dr. Kapoor',
    visitType: 'OP Consultation',
    status: 'Waiting',
    lastVisit: '21 Apr 2026',
    diagnosis: 'Chest discomfort - evaluation / suspected angina',
    symptoms: 'Intermittent chest tightness on exertion, shortness of breath, fatigue',
    treatment: 'ECG performed, cardiology consultation, blood pressure monitoring. Advised echo and blood work.',
    medicines: 'Aspirin 75mg (0-1-0, 30 days), Atorvastatin 10mg (0-0-1, 30 days)',
    notes: 'Follow up with echo report. Avoid strenuous activity until review.',
  },
  {
    id: 'p-31',
    mrn: 'MRN-24391',
    name: 'Kiran Desai',
    age: 39,
    gender: 'Male',
    bloodGroup: 'AB-',
    phone: '+91 93456 78901',
    email: 'kiran.desai@example.com',
    address: '27, Rajajinagar, Bengaluru, Karnataka',
    department: 'General Medicine',
    doctor: 'Dr. Nair',
    visitType: 'Follow-up',
    status: 'Follow-up',
    lastVisit: '16 Apr 2026',
    diagnosis: 'General health review',
    symptoms: 'Routine follow-up, no active complaints',
    treatment: 'Vitals and weight recorded. Investigations reviewed and lifestyle advice given.',
    medicines: 'Multivitamin (1-0-0, 30 days)',
    notes: 'Annual health package suggested. Next review after 3 months.',
  },
]

interface PatientsPageProps {
  onBack?: () => void
  patients?: PatientRecord[]
}

function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function statusClass(status: PatientStatus): string {
  if (status === 'In Consultation') return 'pt-chip pt-chip-active'
  if (status === 'Waiting') return 'pt-chip pt-chip-waiting'
  if (status === 'Follow-up') return 'pt-chip pt-chip-follow'
  return 'pt-chip pt-chip-done'
}

export default function PatientsPage({ onBack, patients }: PatientsPageProps) {
  const rows = patients && patients.length > 0 ? patients : samplePatients
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('All')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const departments = useMemo(
    () => ['All', ...Array.from(new Set(rows.map((patient) => patient.department)))],
    [rows],
  )

  const filteredPatients = useMemo(() => {
    const search = query.trim().toLowerCase()
    return rows.filter((patient) => {
      const matchesDepartment = department === 'All' || patient.department === department
      const matchesSearch =
        search === '' ||
        patient.name.toLowerCase().includes(search) ||
        patient.mrn.toLowerCase().includes(search) ||
        patient.phone.toLowerCase().includes(search) ||
        patient.doctor.toLowerCase().includes(search) ||
        patient.department.toLowerCase().includes(search)
      return matchesDepartment && matchesSearch
    })
  }, [rows, query, department])

  const selected = rows.find((patient) => patient.id === selectedId) ?? null

  useEffect(() => {
    if (!selectedId) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedId(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedId])

  return (
    <div className="pt-page">
      <style>{styles}</style>
      <div className="pt-shell">
        <header className="pt-header">
          <div>
            <p className="pt-eyebrow">FRONT DESK</p>
            <h1 className="pt-title">Patients</h1>
            <p className="pt-subtitle">View registered patient records and visit details.</p>
          </div>
          {onBack && (
            <button type="button" className="pt-back" onClick={onBack}>
              ← Back to dashboard
            </button>
          )}
        </header>

        <section className="pt-toolbar" aria-label="Patient filters">
          <input
            className="pt-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, MRN, phone or doctor"
            aria-label="Search patients"
          />
          <select
            className="pt-select"
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
            aria-label="Filter by department"
          >
            {departments.map((item) => (
              <option key={item} value={item}>
                {item === 'All' ? 'All departments' : item}
              </option>
            ))}
          </select>
          <span className="pt-count">{filteredPatients.length} patients</span>
        </section>

        <section className="pt-card pt-table-card" aria-label="Patient directory">
          <div className="pt-table-head">
            <h2 className="pt-table-title">Patient directory</h2>
            <span className="pt-count">{filteredPatients.length} records</span>
          </div>

          <div className="pt-table-wrap">
            <table className="pt-table">
              <thead>
                <tr>
                  <th>MRN</th>
                  <th>Patient</th>
                  <th>Age / Gender</th>
                  <th>Department</th>
                  <th>Doctor</th>
                  <th>Last visit</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((patient) => (
                  <tr key={patient.id}>
                    <td className="pt-muted">{patient.mrn}</td>
                    <td>
                      <div className="pt-patient-cell">
                        <span className="pt-avatar">{initials(patient.name)}</span>
                        <span>
                          <span className="pt-patient-name">{patient.name}</span>
                          <span className="pt-patient-sub">{patient.phone}</span>
                        </span>
                      </div>
                    </td>
                    <td className="pt-muted">
                      {patient.age} yrs / {patient.gender}
                    </td>
                    <td>{patient.department}</td>
                    <td>{patient.doctor}</td>
                    <td className="pt-muted">{patient.lastVisit}</td>
                    <td>
                      <span className={statusClass(patient.status)}>{patient.status}</span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="pt-view-btn"
                        onClick={() => setSelectedId(patient.id)}
                      >
                        View more
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredPatients.length === 0 && (
                  <tr>
                    <td colSpan={8} className="pt-empty-row">
                      No patients match this search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {selected && (
        <div
          className="pt-modal-backdrop"
          onClick={() => setSelectedId(null)}
          role="presentation"
        >
          <div
            className="pt-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pt-modal-name"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="pt-modal-head">
              <span className="pt-avatar pt-avatar-lg">{initials(selected.name)}</span>
              <div>
                <h2 className="pt-modal-name" id="pt-modal-name">
                  {selected.name}
                </h2>
                <p className="pt-modal-meta">
                  {selected.mrn} · {selected.visitType}
                </p>
              </div>
              <span className={statusClass(selected.status)}>{selected.status}</span>
              <button
                type="button"
                className="pt-modal-close"
                onClick={() => setSelectedId(null)}
                aria-label="Close patient details"
              >
                ×
              </button>
            </div>

            <div className="pt-modal-body">
              <dl className="pt-details">
                <div>
                  <dt>Age</dt>
                  <dd>{selected.age} years</dd>
                </div>
                <div>
                  <dt>Gender</dt>
                  <dd>{selected.gender}</dd>
                </div>
                <div>
                  <dt>Blood group</dt>
                  <dd>{selected.bloodGroup}</dd>
                </div>
                <div>
                  <dt>Department</dt>
                  <dd>{selected.department}</dd>
                </div>
                <div>
                  <dt>Doctor</dt>
                  <dd>{selected.doctor}</dd>
                </div>
                <div>
                  <dt>Last visit</dt>
                  <dd>{selected.lastVisit}</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>{selected.phone}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{selected.email}</dd>
                </div>
                <div className="pt-wide">
                  <dt>Address</dt>
                  <dd>{selected.address}</dd>
                </div>
                <div className="pt-wide">
                  <dt>Diagnosis</dt>
                  <dd>{selected.diagnosis}</dd>
                </div>
                <div className="pt-wide">
                  <dt>Symptoms</dt>
                  <dd>{selected.symptoms}</dd>
                </div>
                <div className="pt-wide">
                  <dt>Treatment</dt>
                  <dd>{selected.treatment}</dd>
                </div>
                <div className="pt-wide">
                  <dt>Medicines</dt>
                  <dd>{selected.medicines}</dd>
                </div>
                <div className="pt-wide">
                  <dt>Notes</dt>
                  <dd>{selected.notes}</dd>
                </div>
              </dl>
            </div>

            <div className="pt-modal-foot">
              <button type="button" className="pt-modal-btn" onClick={() => setSelectedId(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const styles = `
.pt-page {
  min-height: 100vh;
  background: #f3f6fb;
  color: #0f172a;
}
.pt-shell {
  max-width: 1240px;
  margin: 0 auto;
  padding: 28px 24px 40px;
}
.pt-header {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}
.pt-eyebrow {
  margin: 0 0 4px;
  font-size: 11px;
  letter-spacing: 0.14em;
  font-weight: 700;
  color: #0f766e;
}
.pt-title {
  margin: 0;
  font-size: 26px;
  letter-spacing: -0.02em;
}
.pt-subtitle {
  margin: 4px 0 0;
  color: #64748b;
  font-size: 13px;
}
.pt-back {
  border: 1px solid #cbd5e1;
  background: #fff;
  color: #475569;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 9px 14px;
  border-radius: 9px;
  cursor: pointer;
}
.pt-back:hover {
  border-color: #14b8a6;
  color: #0f766e;
}
.pt-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}
.pt-search,
.pt-select {
  font: inherit;
  font-size: 13px;
  padding: 9px 11px;
  border: 1px solid #cbd5e1;
  border-radius: 9px;
  background: #fff;
  color: #0f172a;
}
.pt-search {
  flex: 1 1 260px;
  min-width: 0;
}
.pt-search:focus,
.pt-select:focus {
  outline: 2px solid #99f6e4;
  border-color: #14b8a6;
}
.pt-count {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
}
.pt-card {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
}
.pt-table-card {
  padding: 20px;
}
.pt-table-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}
.pt-table-title {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
}
.pt-table-wrap {
  overflow-x: auto;
}
.pt-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  min-width: 820px;
}
.pt-table th {
  text-align: left;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #94a3b8;
  font-weight: 700;
  padding: 8px 10px;
  border-bottom: 1px solid #e2e8f0;
  white-space: nowrap;
}
.pt-table td {
  padding: 11px 10px;
  border-bottom: 1px solid #f1f5f9;
  vertical-align: middle;
}
.pt-table tr:last-child td {
  border-bottom: none;
}
.pt-patient-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}
.pt-patient-cell > span:last-child {
  display: flex;
  flex-direction: column;
}
.pt-avatar {
  width: 36px;
  height: 36px;
  flex: none;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #0f766e, #0ea5e9);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}
.pt-avatar-lg {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  font-size: 13px;
}
.pt-patient-name {
  font-weight: 600;
  color: #0f172a;
}
.pt-patient-sub {
  font-size: 11px;
  color: #94a3b8;
}
.pt-muted {
  color: #64748b;
  font-size: 12px;
}
.pt-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}
.pt-chip-waiting {
  background: #fef9c3;
  color: #a16207;
}
.pt-chip-active {
  background: #dcfce7;
  color: #15803d;
}
.pt-chip-follow {
  background: #eff6ff;
  color: #1d4ed8;
}
.pt-chip-done {
  background: #f1f5f9;
  color: #64748b;
}
.pt-view-btn {
  border: 1px solid #99f6e4;
  background: #f0fdfa;
  color: #0f766e;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  padding: 6px 10px;
  border-radius: 8px;
  cursor: pointer;
  white-space: nowrap;
}
.pt-view-btn:hover {
  background: #ccfbf1;
}
.pt-empty-row {
  padding: 28px;
  text-align: center;
  color: #94a3b8;
  font-size: 13px;
}
.pt-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  display: grid;
  place-items: center;
  padding: 20px;
  z-index: 50;
}
.pt-modal {
  width: min(720px, 100%);
  max-height: min(86vh, 900px);
  overflow-y: auto;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  box-shadow: 0 20px 60px rgba(15, 23, 42, 0.2);
}
.pt-modal-head {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px 22px;
  background: #fff;
  border-bottom: 1px solid #e2e8f0;
}
.pt-modal-head > div {
  flex: 1;
  min-width: 0;
}
.pt-modal-name {
  margin: 0;
  font-size: 18px;
  letter-spacing: -0.01em;
}
.pt-modal-meta {
  margin: 3px 0 0;
  font-size: 12px;
  color: #94a3b8;
}
.pt-modal-close {
  width: 30px;
  height: 30px;
  flex: none;
  border: none;
  border-radius: 8px;
  background: #f1f5f9;
  color: #475569;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}
.pt-modal-close:hover {
  background: #e2e8f0;
}
.pt-modal-body {
  padding: 20px 22px 4px;
}
.pt-modal-foot {
  display: flex;
  justify-content: flex-end;
  padding: 16px 22px 22px;
}
.pt-modal-btn {
  border: 1px solid #cbd5e1;
  background: #fff;
  color: #475569;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 9px 14px;
  border-radius: 9px;
  cursor: pointer;
}
.pt-modal-btn:hover {
  border-color: #14b8a6;
  color: #0f766e;
}
.pt-details {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.pt-details > div {
  min-width: 0;
}
.pt-wide {
  grid-column: 1 / -1;
}
.pt-details dt {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #94a3b8;
  margin-bottom: 2px;
}
.pt-details dd {
  margin: 0;
  font-size: 12.5px;
  color: #334155;
  overflow-wrap: anywhere;
}
@media (max-width: 520px) {
  .pt-shell {
    padding: 20px 14px 30px;
  }
  .pt-title {
    font-size: 22px;
  }
  .pt-table-card {
    padding: 16px;
  }
  .pt-modal-backdrop {
    padding: 10px;
  }
  .pt-modal-head,
  .pt-modal-body,
  .pt-modal-foot {
    padding-left: 16px;
    padding-right: 16px;
  }
}
`

