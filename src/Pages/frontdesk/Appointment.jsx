import { useState } from 'react'
import { initialAppointments, type Appointment as BookedAppointment } from '../../lib/frontdeskStore'

interface AppointmentPageProps {
  onBack?: () => void
  appointments?: BookedAppointment[]
}

type AppointmentRow = BookedAppointment & { date: string }

const appointmentsStorageKey = 'navirahealth.frontdesk.appointments'
const seededAppointmentIds = new Set(initialAppointments.map((appointment) => appointment.id))

function currentDayKey(): string {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

function loadDayAppointments(): BookedAppointment[] {
  const day = currentDayKey()
  try {
    const raw = localStorage.getItem(appointmentsStorageKey)
    if (raw) {
      const parsed = JSON.parse(raw) as { day?: string; booked?: BookedAppointment[] }
      if (parsed.day === day && Array.isArray(parsed.booked)) return parsed.booked
    }
  } catch {
    // Ignore unreadable storage.
  }
  return []
}

export default function AppointmentPage({ onBack, appointments = [] }: AppointmentPageProps) {
  const [selectedDate, setSelectedDate] = useState('')

  const rowsById = new Map<string, AppointmentRow>()
  for (const appointment of [...appointments, ...loadDayAppointments()]) {
    if (seededAppointmentIds.has(appointment.id)) continue
    rowsById.set(appointment.id, {
      ...appointment,
      date: (appointment as AppointmentRow).date || currentDayKey(),
    })
  }
  const rows = Array.from(rowsById.values())

  const filteredRows = selectedDate
    ? rows.filter((appointment) => appointment.date === selectedDate)
    : rows

  return (
    <div className="ap-page">
      <style>{styles}</style>
      <div className="ap-card">
        <div className="ap-head">
          <div>
            <p className="ap-eyebrow">FRONT DESK</p>
            <h1 className="ap-title">Appointments</h1>
            <p className="ap-subtitle">
              {selectedDate ? `All appointments for ${selectedDate}.` : 'All scheduled patient visits by date.'}
            </p>
          </div>
          {onBack && (
            <button type="button" className="ap-back" onClick={onBack}>
              ← Back to dashboard
            </button>
          )}
        </div>

        <div className="ap-filter">
          <div className="ap-filter-field">
            <label className="ap-filter-label" htmlFor="ap-date-filter">
              Filter by date
            </label>
            <div className="ap-filter-control">
              <svg
                className="ap-filter-icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              <input
                id="ap-date-filter"
                type="date"
                value={selectedDate}
                onChange={(event) => setSelectedDate(event.target.value)}
              />
            </div>
          </div>
          {selectedDate && (
            <button type="button" className="ap-clear" onClick={() => setSelectedDate('')}>
              Clear filter
            </button>
          )}
          <span className="ap-count">
            {filteredRows.length} appointment{filteredRows.length === 1 ? '' : 's'}
          </span>
        </div>

        <div className="ap-table-wrap">
          <table className="ap-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Patient</th>
                <th>MRN</th>
                <th>Doctor</th>
                <th>Department</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((appointment) => (
                <tr key={appointment.id}>
                  <td className="ap-time">{appointment.time}</td>
                  <td className="ap-patient">{appointment.patient}</td>
                  <td>{appointment.mrn}</td>
                  <td>{appointment.doctor}</td>
                  <td>{appointment.department}</td>
                  <td>
                    <span
                      className={
                        appointment.status === 'Checked In'
                          ? 'ap-chip ap-chip-checked'
                          : 'ap-chip ap-chip-scheduled'
                      }
                    >
                      {appointment.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredRows.length === 0 && (
                <tr>
                  <td colSpan={6} className="ap-empty">
                    No appointments for this date.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

const styles = `
.ap-page {
  min-height: 100vh;
  background: #f3f6fb;
  color: #0f172a;
  padding: 32px 24px;
}
.ap-card {
  max-width: 1400px;
  margin: 0 auto;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 24px;
}
.ap-head {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 20px;
}
.ap-eyebrow {
  margin: 0 0 4px;
  font-size: 11px;
  letter-spacing: 0.14em;
  font-weight: 700;
  color: #0f766e;
}
.ap-title {
  margin: 0;
  font-size: 24px;
}
.ap-subtitle {
  margin: 4px 0 0;
  color: #64748b;
  font-size: 13px;
}
.ap-back {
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
.ap-back:hover {
  background: #f8fafc;
}
.ap-filter {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 14px;
  padding: 14px 16px;
  margin-bottom: 18px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}
.ap-filter-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ap-filter-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #64748b;
}
.ap-filter-control {
  position: relative;
  display: flex;
  align-items: center;
}
.ap-filter-icon {
  position: absolute;
  left: 11px;
  color: #94a3b8;
  pointer-events: none;
}
.ap-filter input {
  font: inherit;
  font-size: 13px;
  min-width: 200px;
  padding: 9px 12px 9px 34px;
  border: 1px solid #cbd5e1;
  border-radius: 9px;
  color: #0f172a;
  background: #fff;
}
.ap-filter input:focus {
  outline: 2px solid #99f6e4;
  border-color: #14b8a6;
}
.ap-clear {
  border: 1px solid #cbd5e1;
  background: #fff;
  color: #475569;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  padding: 9px 12px;
  border-radius: 9px;
  cursor: pointer;
}
.ap-clear:hover {
  background: #f1f5f9;
  color: #0f172a;
}
.ap-count {
  margin-left: auto;
  background: #f0fdfa;
  color: #0f766e;
  border: 1px solid #ccfbf1;
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}
.ap-table-wrap {
  overflow-x: auto;
}
.ap-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  min-width: 700px;
}
.ap-table th {
  text-align: left;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #94a3b8;
  font-weight: 700;
  padding: 10px 12px;
  border-bottom: 1px solid #e2e8f0;
}
.ap-table td {
  padding: 12px;
  border-bottom: 1px solid #f1f5f9;
  color: #475569;
}
.ap-table tr:last-child td {
  border-bottom: none;
}
.ap-time {
  font-weight: 700;
  color: #334155 !important;
}
.ap-patient {
  font-weight: 600;
  color: #0f172a !important;
}
.ap-chip {
  display: inline-flex;
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
}
.ap-chip-checked {
  background: #dcfce7;
  color: #15803d;
}
.ap-chip-scheduled {
  background: #eff6ff;
  color: #1d4ed8;
}
.ap-empty {
  padding: 24px;
  text-align: center;
  color: #94a3b8;
  font-size: 13px;
}
@media (max-width: 520px) {
  .ap-page {
    padding: 16px 14px 28px;
  }
  .ap-card {
    padding: 18px;
  }
}
`
