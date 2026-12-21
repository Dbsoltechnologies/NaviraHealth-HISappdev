import { useEffect, useMemo, useState } from 'react'

export interface DoctorRecord {
  id: string
  name: string
  department: string
  specialization: string
  qualification: string
  experience: string
  availability: string
  room: string
  phone: string
  email: string
  interests: string
}

const sampleDoctors: DoctorRecord[] = [
  {
    id: 'd-1',
    name: 'Dr. Nair',
    department: 'General Medicine',
    specialization: 'Internal Medicine',
    qualification: 'MBBS, MD (Internal Medicine)',
    experience: '12 years',
    availability: 'Available today',
    room: 'Room 101 · OPD 1',
    phone: '+91 80 4500 1101',
    email: 'dr.nair@navirahealth.example',
    interests: 'Fever, respiratory infections, lifestyle disorders',
  },
  {
    id: 'd-2',
    name: 'Dr. Kapoor',
    department: 'Cardiology',
    specialization: 'Interventional Cardiology',
    qualification: 'MBBS, DM (Cardiology)',
    experience: '15 years',
    availability: 'In OPD',
    room: 'Room 204 · OPD 2',
    phone: '+91 80 4500 1204',
    email: 'dr.kapoor@navirahealth.example',
    interests: 'Chest pain, hypertension, ECG and echo evaluation',
  },
  {
    id: 'd-3',
    name: 'Dr. Shah',
    department: 'Orthopaedics',
    specialization: 'Orthopaedic Surgery',
    qualification: 'MBBS, MS (Orthopaedics)',
    experience: '10 years',
    availability: 'Available today',
    room: 'Room 118 · OPD 1',
    phone: '+91 80 4500 1118',
    email: 'dr.shah@navirahealth.example',
    interests: 'Sprains, fractures, joint pain and sports injuries',
  },
  {
    id: 'd-4',
    name: 'Dr. Menon',
    department: 'Pediatrics',
    specialization: 'General Pediatrics',
    qualification: 'MBBS, DNB (Pediatrics)',
    experience: '9 years',
    availability: 'In OPD',
    room: 'Room 108 · OPD 1',
    phone: '+91 80 4500 1108',
    email: 'dr.menon@navirahealth.example',
    interests: 'Child health, vaccination, nutrition and growth',
  },
  {
    id: 'd-5',
    name: 'Dr. Bose',
    department: 'Dermatology',
    specialization: 'Clinical Dermatology',
    qualification: 'MBBS, MD (Dermatology)',
    experience: '8 years',
    availability: 'Available today',
    room: 'Room 302 · OPD 3',
    phone: '+91 80 4500 1302',
    email: 'dr.bose@navirahealth.example',
    interests: 'Rashes, allergies, acne and chronic skin conditions',
  },
  {
    id: 'd-6',
    name: 'Dr. Mehta',
    department: 'ENT',
    specialization: 'Ear, Nose and Throat',
    qualification: 'MBBS, MS (ENT)',
    experience: '11 years',
    availability: 'Available tomorrow',
    room: 'Room 210 · OPD 2',
    phone: '+91 80 4500 1210',
    email: 'dr.mehta@navirahealth.example',
    interests: 'Sinusitis, ear infections, vertigo and throat disorders',
  },
]

interface DoctorsPageProps {
  onBack?: () => void
}

function initials(name: string): string {
  return name
    .replace(/^Dr\.\s*/i, '')
    .trim()
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function availabilityClass(availability: string): string {
  if (availability === 'Available tomorrow') return 'dc-chip dc-chip-follow'
  return 'dc-chip dc-chip-active'
}

export default function DoctorsPage({ onBack }: DoctorsPageProps) {
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('All')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const departments = useMemo(
    () => ['All', ...Array.from(new Set(sampleDoctors.map((doctor) => doctor.department)))],
    [],
  )

  const filteredDoctors = useMemo(() => {
    const search = query.trim().toLowerCase()
    return sampleDoctors.filter((doctor) => {
      const matchesDepartment = department === 'All' || doctor.department === department
      const matchesSearch =
        search === '' ||
        doctor.name.toLowerCase().includes(search) ||
        doctor.specialization.toLowerCase().includes(search) ||
        doctor.department.toLowerCase().includes(search)
      return matchesDepartment && matchesSearch
    })
  }, [query, department])

  const selected = sampleDoctors.find((doctor) => doctor.id === selectedId) ?? null

  useEffect(() => {
    if (!selectedId) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedId(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedId])

  return (
    <div className="dc-page">
      <style>{styles}</style>
      <div className="dc-shell">
        <header className="dc-header">
          <div>
            <p className="dc-eyebrow">FRONT DESK</p>
            <h1 className="dc-title">Doctors</h1>
            <p className="dc-subtitle">Find the available consultant for each department.</p>
          </div>
          {onBack && (
            <button type="button" className="dc-back" onClick={onBack}>
              ← Back to dashboard
            </button>
          )}
        </header>

        <section className="dc-toolbar" aria-label="Doctor filters">
          <input
            className="dc-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search doctor, department or specialization"
            aria-label="Search doctors"
          />
          <select
            className="dc-select"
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
          <span className="dc-count">{filteredDoctors.length} doctors</span>
        </section>

        <section className="dc-card dc-table-card" aria-label="Doctor directory">
          <div className="dc-table-head">
            <h2 className="dc-table-title">Doctor directory</h2>
            <span className="dc-count">{filteredDoctors.length} records</span>
          </div>

          <div className="dc-table-wrap">
            <table className="dc-table">
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Department</th>
                  <th>Specialization</th>
                  <th>Qualification</th>
                  <th>Experience</th>
                  <th>Availability</th>
                  <th>Location</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredDoctors.map((doctor) => (
                  <tr key={doctor.id}>
                    <td>
                      <div className="dc-doctor-cell">
                        <span className="dc-avatar">{initials(doctor.name)}</span>
                        <span>
                          <span className="dc-doctor-name">{doctor.name}</span>
                          <span className="dc-doctor-sub">{doctor.phone}</span>
                        </span>
                      </div>
                    </td>
                    <td>{doctor.department}</td>
                    <td className="dc-muted">{doctor.specialization}</td>
                    <td className="dc-muted">{doctor.qualification}</td>
                    <td className="dc-muted">{doctor.experience}</td>
                    <td>
                      <span className={availabilityClass(doctor.availability)}>
                        {doctor.availability}
                      </span>
                    </td>
                    <td className="dc-muted">{doctor.room}</td>
                    <td>
                      <button
                        type="button"
                        className="dc-view-btn"
                        onClick={() => setSelectedId(doctor.id)}
                      >
                        View more
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredDoctors.length === 0 && (
                  <tr>
                    <td colSpan={8} className="dc-empty-row">
                      No doctors match this search.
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
          className="dc-modal-backdrop"
          onClick={() => setSelectedId(null)}
          role="presentation"
        >
          <div
            className="dc-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dc-modal-name"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="dc-modal-head">
              <span className="dc-avatar dc-avatar-lg">{initials(selected.name)}</span>
              <div>
                <h2 className="dc-modal-name" id="dc-modal-name">
                  {selected.name}
                </h2>
                <p className="dc-modal-meta">
                  {selected.specialization} · {selected.department}
                </p>
              </div>
              <span className={availabilityClass(selected.availability)}>
                {selected.availability}
              </span>
              <button
                type="button"
                className="dc-modal-close"
                onClick={() => setSelectedId(null)}
                aria-label="Close doctor details"
              >
                ×
              </button>
            </div>

            <div className="dc-modal-body">
              <dl className="dc-details">
                <div>
                  <dt>Department</dt>
                  <dd>{selected.department}</dd>
                </div>
                <div>
                  <dt>Specialization</dt>
                  <dd>{selected.specialization}</dd>
                </div>
                <div>
                  <dt>Qualification</dt>
                  <dd>{selected.qualification}</dd>
                </div>
                <div>
                  <dt>Experience</dt>
                  <dd>{selected.experience}</dd>
                </div>
                <div>
                  <dt>Availability</dt>
                  <dd>{selected.availability}</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>{selected.room}</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>{selected.phone}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{selected.email}</dd>
                </div>
                <div className="dc-wide">
                  <dt>Areas of interest</dt>
                  <dd>{selected.interests}</dd>
                </div>
              </dl>
            </div>

            <div className="dc-modal-foot">
              <button type="button" className="dc-modal-btn" onClick={() => setSelectedId(null)}>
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
.dc-page {
  min-height: 100vh;
  background: #f3f6fb;
  color: #0f172a;
}
.dc-shell {
  max-width: 1240px;
  margin: 0 auto;
  padding: 28px 24px 40px;
}
.dc-header {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}
.dc-eyebrow {
  margin: 0 0 4px;
  font-size: 11px;
  letter-spacing: 0.14em;
  font-weight: 700;
  color: #0f766e;
}
.dc-title {
  margin: 0;
  font-size: 26px;
  letter-spacing: -0.02em;
}
.dc-subtitle {
  margin: 4px 0 0;
  color: #64748b;
  font-size: 13px;
}
.dc-back {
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
.dc-back:hover {
  border-color: #14b8a6;
  color: #0f766e;
}
.dc-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}
.dc-search,
.dc-select {
  font: inherit;
  font-size: 13px;
  padding: 9px 11px;
  border: 1px solid #cbd5e1;
  border-radius: 9px;
  background: #fff;
  color: #0f172a;
}
.dc-search {
  flex: 1 1 260px;
  min-width: 0;
}
.dc-search:focus,
.dc-select:focus {
  outline: 2px solid #99f6e4;
  border-color: #14b8a6;
}
.dc-count {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
}
.dc-card {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
}
.dc-table-card {
  padding: 20px;
}
.dc-table-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}
.dc-table-title {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
}
.dc-table-wrap {
  overflow-x: auto;
}
.dc-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  min-width: 900px;
}
.dc-table th {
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
.dc-table td {
  padding: 11px 10px;
  border-bottom: 1px solid #f1f5f9;
  vertical-align: middle;
}
.dc-table tr:last-child td {
  border-bottom: none;
}
.dc-doctor-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}
.dc-doctor-cell > span:last-child {
  display: flex;
  flex-direction: column;
}
.dc-avatar {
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
.dc-avatar-lg {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  font-size: 13px;
}
.dc-doctor-name {
  font-weight: 600;
  color: #0f172a;
}
.dc-doctor-sub {
  font-size: 11px;
  color: #94a3b8;
}
.dc-muted {
  color: #64748b;
  font-size: 12px;
}
.dc-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}
.dc-chip-active {
  background: #dcfce7;
  color: #15803d;
}
.dc-chip-follow {
  background: #eff6ff;
  color: #1d4ed8;
}
.dc-view-btn {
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
.dc-view-btn:hover {
  background: #ccfbf1;
}
.dc-empty-row {
  padding: 28px;
  text-align: center;
  color: #94a3b8;
  font-size: 13px;
}
.dc-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  display: grid;
  place-items: center;
  padding: 20px;
  z-index: 50;
}
.dc-modal {
  width: min(720px, 100%);
  max-height: min(86vh, 900px);
  overflow-y: auto;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  box-shadow: 0 20px 60px rgba(15, 23, 42, 0.2);
}
.dc-modal-head {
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
.dc-modal-head > div {
  flex: 1;
  min-width: 0;
}
.dc-modal-name {
  margin: 0;
  font-size: 18px;
  letter-spacing: -0.01em;
}
.dc-modal-meta {
  margin: 3px 0 0;
  font-size: 12px;
  color: #94a3b8;
}
.dc-modal-close {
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
.dc-modal-close:hover {
  background: #e2e8f0;
}
.dc-modal-body {
  padding: 20px 22px 4px;
}
.dc-modal-foot {
  display: flex;
  justify-content: flex-end;
  padding: 16px 22px 22px;
}
.dc-modal-btn {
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
.dc-modal-btn:hover {
  border-color: #14b8a6;
  color: #0f766e;
}
.dc-details {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.dc-details > div {
  min-width: 0;
}
.dc-wide {
  grid-column: 1 / -1;
}
.dc-details dt {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #94a3b8;
  margin-bottom: 2px;
}
.dc-details dd {
  margin: 0;
  font-size: 12.5px;
  color: #334155;
  overflow-wrap: anywhere;
}
@media (max-width: 520px) {
  .dc-shell {
    padding: 20px 14px 30px;
  }
  .dc-title {
    font-size: 22px;
  }
  .dc-table-card {
    padding: 16px;
  }
  .dc-modal-backdrop {
    padding: 10px;
  }
  .dc-modal-head,
  .dc-modal-body,
  .dc-modal-foot {
    padding-left: 16px;
    padding-right: 16px;
  }
}
`

