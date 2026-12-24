export type Department =
  | 'General Medicine'
  | 'Cardiology'
  | 'Orthopaedics'
  | 'Pediatrics'
  | 'Dermatology'
  | 'ENT'

export const departments: Department[] = [
  'General Medicine',
  'Cardiology',
  'Orthopaedics',
  'Pediatrics',
  'Dermatology',
  'ENT',
]

export type QueueStatus = 'Waiting' | 'In Consultation' | 'Completed'

export interface QueuePatient {
  id: string
  token: number
  name: string
  mrn: string
  department: Department
  status: QueueStatus
  waitMins: number
  phone?: string
}

export interface Appointment {
  id: string
  time: string
  date: string
  patient: string
  mrn: string
  doctor: string
  department: string
  status: 'Scheduled' | 'Checked In'
  phone?: string
  notes?: string
  visitType?: string
  bookingChannel?: string
  patientType?: string
  emergency?: boolean
  vip?: boolean
  priority?: boolean
}

export interface PatientRecord {
  id: string
  mrn: string
  name: string
  dob: string
  gender: string
  phone: string
  department: Department
  visitType: string
  registeredAt: string
}

function dateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const today = dateKey(new Date())
const tomorrow = dateKey(new Date(Date.now() + 24 * 60 * 60 * 1000))
const later = dateKey(new Date(Date.now() + 2 * 24 * 60 * 60 * 1000))

export const todayKey = today

export const initialQueue: QueuePatient[] = [
  { id: 'p-24', token: 24, name: 'Aarav Sharma', mrn: 'MRN-24502', department: 'General Medicine', status: 'In Consultation', waitMins: 0 },
  { id: 'p-25', token: 25, name: 'Meera Iyer', mrn: 'MRN-24503', department: 'Pediatrics', status: 'Waiting', waitMins: 12 },
  { id: 'p-26', token: 26, name: 'Rohan Verma', mrn: 'MRN-24504', department: 'Orthopaedics', status: 'Waiting', waitMins: 8 },
  { id: 'p-27', token: 27, name: 'Fatima Khan', mrn: 'MRN-24505', department: 'Dermatology', status: 'Waiting', waitMins: 5 },
  { id: 'p-28', token: 28, name: 'Vikram Rao', mrn: 'MRN-24506', department: 'Cardiology', status: 'Completed', waitMins: 0 },
  { id: 'p-29', token: 29, name: 'Sneha Patil', mrn: 'MRN-24507', department: 'ENT', status: 'Waiting', waitMins: 2 },
]

export const initialAppointments: Appointment[] = [
  { id: 'a-1', time: '09:30', date: today, patient: 'Aarav Sharma', mrn: 'MRN-24502', doctor: 'Dr. Nair', department: 'General Medicine', status: 'Checked In' },
  { id: 'a-2', time: '10:00', date: today, patient: 'Priya Menon', mrn: 'MRN-24488', doctor: 'Dr. Kapoor', department: 'Cardiology', status: 'Scheduled' },
  { id: 'a-3', time: '11:15', date: today, patient: 'Rohan Verma', mrn: 'MRN-24504', doctor: 'Dr. Shah', department: 'Orthopaedics', status: 'Scheduled' },
  { id: 'a-4', time: '14:00', date: today, patient: 'Fatima Khan', mrn: 'MRN-24505', doctor: 'Dr. Bose', department: 'Dermatology', status: 'Scheduled' },
  { id: 'a-5', time: '09:00', date: tomorrow, patient: 'Kiran Desai', mrn: 'MRN-24391', doctor: 'Dr. Nair', department: 'General Medicine', status: 'Scheduled' },
  { id: 'a-6', time: '11:30', date: tomorrow, patient: 'Sana Mir', mrn: 'MRN-24412', doctor: 'Dr. Kapoor', department: 'Cardiology', status: 'Scheduled' },
  { id: 'a-7', time: '15:45', date: tomorrow, patient: 'Rahul Jain', mrn: 'MRN-24387', doctor: 'Dr. Shah', department: 'Pediatrics', status: 'Scheduled' },
  { id: 'a-8', time: '10:15', date: later, patient: 'Meera Iyer', mrn: 'MRN-24503', doctor: 'Dr. Menon', department: 'Pediatrics', status: 'Scheduled' },
  { id: 'a-9', time: '12:30', date: later, patient: 'Vikram Rao', mrn: 'MRN-24506', doctor: 'Dr. Mehta', department: 'Cardiology', status: 'Scheduled' },
]

export function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export function nextMrn(existing: string[]) {
  const nums = existing
    .map((m) => Number(m.replace(/\D/g, '')))
    .filter((n) => Number.isFinite(n))
  const next = (nums.length ? Math.max(...nums) : 24500) + 1
  return `MRN-${next}`
}
