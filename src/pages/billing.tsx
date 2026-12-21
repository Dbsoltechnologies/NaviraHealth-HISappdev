import { useMemo, useState, type FormEvent } from 'react'

interface BillingProps {
  onBack?: () => void
}

type BillStatus = 'Paid' | 'Pending' | 'Partial'
type BillFilter = 'All' | BillStatus

interface TreatmentItem {
  description: string
  qty: number
  amount: number
}

interface BillRecord {
  id: string
  billNo: string
  date: string
  patient: string
  mrn: string
  age: number
  gender: 'Male' | 'Female' | 'Other'
  phone: string
  address: string
  department: string
  doctor: string
  visitType: string
  diagnosis: string
  symptoms: string
  treatment: string
  medicines: string
  notes: string
  service: string
  consultationCharge: number
  admissionDays: number
  admissionCharge: number
  fromDate?: string
  toDate?: string
  items: TreatmentItem[]
  amount: number
  paid: number
  mode: 'Cash' | 'UPI' | 'Card' | 'Insurance' | '-'
  status: BillStatus
}

const CONSULTATION_FEE = 1500
const ADMISSION_FEE_PER_DAY = 1000

type SeedBill = Omit<BillRecord, 'consultationCharge' | 'admissionDays' | 'admissionCharge'> & {
  admissionDays?: number
}

function formatINR(value: number): string {
  return `₹${value.toLocaleString('en-IN')}`
}

function formatSeedBill(seed: SeedBill): BillRecord {
  const admissionDays = seed.admissionDays ?? 0
  return {
    ...seed,
    consultationCharge: CONSULTATION_FEE,
    admissionDays,
    admissionCharge: admissionDays * ADMISSION_FEE_PER_DAY,
    items: [
      { description: 'Consultation', qty: 1, amount: CONSULTATION_FEE },
      ...(admissionDays > 0
        ? [
            {
              description: `Admission (${admissionDays} day${admissionDays === 1 ? '' : 's'} × ${formatINR(ADMISSION_FEE_PER_DAY)})`,
              qty: 1,
              amount: admissionDays * ADMISSION_FEE_PER_DAY,
            },
          ]
        : []),
      ...seed.items.filter(
        (item) =>
          !/consult/i.test(item.description) && !/admission/i.test(item.description),
      ),
    ],
  }
}

const seedBills: SeedBill[] = [
  {
    id: 'b-1',
    billNo: 'BILL-1042',
    date: '21 Apr 2026',
    patient: 'Aarav Sharma',
    mrn: 'MRN-24502',
    age: 34,
    gender: 'Male',
    phone: '+91 98765 43210',
    address: '12, MG Road, Bengaluru, Karnataka',
    department: 'General Medicine',
    doctor: 'Dr. Nair',
    visitType: 'OP Consultation',
    diagnosis: 'Upper respiratory tract infection',
    symptoms: 'Fever, dry cough, sore throat, mild body ache (3 days)',
    treatment: 'Clinical examination, vitals check, symptomatic treatment advised. Rest and hydration recommended.',
    medicines: 'Paracetamol 500mg (1-0-1, 5 days), Cetirizine 10mg (0-0-1, 5 days), Cough syrup 10ml (1-1-1, 5 days)',
    notes: 'Review after 5 days if symptoms persist. No known drug allergies.',
    service: 'OP Consultation',
    items: [
      { description: 'Consultation', qty: 1, amount: 1500 },
    ],
    amount: 1500,
    paid: 1500,
    mode: 'UPI',
    status: 'Paid',
  },
  {
    id: 'b-2',
    billNo: 'BILL-1043',
    date: '21 Apr 2026',
    patient: 'Priya Menon',
    mrn: 'MRN-24488',
    age: 45,
    gender: 'Female',
    phone: '+91 91234 56780',
    address: '44, Indiranagar, Bengaluru, Karnataka',
    department: 'Cardiology',
    doctor: 'Dr. Kapoor',
    visitType: 'OP Consultation',
    diagnosis: 'Chest discomfort - evaluation / suspected angina',
    symptoms: 'Intermittent chest tightness on exertion, shortness of breath, fatigue',
    treatment: 'ECG performed, cardiology consultation, blood pressure monitoring. Advised further echo and blood work.',
    medicines: 'Aspirin 75mg (0-1-0, 30 days), Atorvastatin 10mg (0-0-1, 30 days)',
    notes: 'Follow-up with echo report. Advised to avoid strenuous activity until review.',
    service: 'ECG + Consultation',
    items: [
      { description: 'Consultation', qty: 1, amount: 1500 },
      { description: 'ECG', qty: 1, amount: 800 },
      { description: 'Blood pressure monitoring', qty: 1, amount: 200 },
    ],
    amount: 2500,
    paid: 0,
    mode: '-',
    status: 'Pending',
  },
  {
    id: 'b-3',
    billNo: 'BILL-1044',
    date: '21 Apr 2026',
    patient: 'Rohan Verma',
    mrn: 'MRN-24504',
    age: 28,
    gender: 'Male',
    phone: '+91 99887 66554',
    address: '8, Whitefield Main Road, Bengaluru, Karnataka',
    department: 'Orthopaedics',
    doctor: 'Dr. Shah',
    visitType: 'OP Consultation',
    diagnosis: 'Right ankle sprain (Grade I)',
    symptoms: 'Pain and swelling over right ankle after a fall, difficulty bearing weight',
    treatment: 'X-Ray right ankle (AP/Lateral) done. No fracture detected. Crepe bandage applied, RICE protocol advised.',
    medicines: 'Ibuprofen 400mg (1-0-1, 5 days), Omeprazole 20mg (1-0-0, 5 days)',
    notes: 'Avoid weight bearing for 3 days. Physiotherapy review if pain persists after 1 week.',
    service: 'X-Ray + Consultation',
    items: [
      { description: 'Consultation', qty: 1, amount: 1500 },
      { description: 'X-Ray ankle (AP/Lateral)', qty: 1, amount: 1700 },
    ],
    amount: 3200,
    paid: 2000,
    mode: 'Cash',
    status: 'Partial',
  },
  {
    id: 'b-4',
    billNo: 'BILL-1045',
    date: '21 Apr 2026',
    patient: 'Fatima Khan',
    mrn: 'MRN-24505',
    age: 22,
    gender: 'Female',
    phone: '+91 90011 22334',
    address: '21, JP Nagar 5th Phase, Bengaluru, Karnataka',
    department: 'Dermatology',
    doctor: 'Dr. Bose',
    visitType: 'OP Consultation',
    diagnosis: 'Allergic contact dermatitis',
    symptoms: 'Itching and redness on both forearms, small rash patches (2 days)',
    treatment: 'Skin examination done. Advised to avoid suspected allergen (new detergent). Topical treatment prescribed.',
    medicines: 'Hydrocortisone cream 1% (apply twice daily, 7 days), Levocetirizine 5mg (0-0-1, 7 days)',
    notes: 'Review if rash spreads or worsens. Patch test advised if recurrent.',
    service: 'OP Consultation',
    items: [
      { description: 'Consultation', qty: 1, amount: 1500 },
    ],
    amount: 1500,
    paid: 1500,
    mode: 'Card',
    status: 'Paid',
  },
  {
    id: 'b-5',
    billNo: 'BILL-1046',
    date: '21 Apr 2026',
    patient: 'Vikram Rao',
    mrn: 'MRN-24506',
    age: 52,
    gender: 'Male',
    phone: '+91 95566 77889',
    address: '77, Jayanagar 4th Block, Bengaluru, Karnataka',
    department: 'Cardiology',
    doctor: 'Dr. Mehta',
    visitType: 'OP Consultation',
    diagnosis: 'Hypertension follow-up / lipid profile review',
    symptoms: 'Known hypertensive, routine follow-up. Occasional headache.',
    treatment: 'Vitals checked (BP 150/95). Lab tests ordered: lipid profile, fasting blood sugar, HbA1c, creatinine.',
    medicines: 'Amlodipine 5mg (1-0-0, continued), Telmisartan 40mg (1-0-0, continued)',
    notes: 'Insurance pre-authorisation pending. Review with lab reports in 3 days.',
    service: 'Lab Tests',
    items: [
      { description: 'Consultation', qty: 1, amount: 1500 },
      { description: 'Lipid profile', qty: 1, amount: 900 },
      { description: 'Fasting blood sugar', qty: 1, amount: 150 },
      { description: 'HbA1c', qty: 1, amount: 850 },
      { description: 'Serum creatinine', qty: 1, amount: 300 },
      { description: 'Sample collection charges', qty: 1, amount: 300 },
    ],
    fromDate: '2026-04-21',
    toDate: '2026-04-22',
    admissionDays: 2,
    amount: 6500,
    paid: 0,
    mode: 'Insurance',
    status: 'Pending',
  },
  {
    id: 'b-6',
    billNo: 'BILL-1047',
    date: '21 Apr 2026',
    patient: 'Sneha Patil',
    mrn: 'MRN-24507',
    age: 19,
    gender: 'Female',
    phone: '+91 94433 22110',
    address: '5, HSR Layout Sector 2, Bengaluru, Karnataka',
    department: 'ENT',
    doctor: 'Dr. Rao',
    visitType: 'OP Consultation',
    diagnosis: 'Acute tonsillitis',
    symptoms: 'Throat pain, difficulty swallowing, mild fever (2 days)',
    treatment: 'Throat examination done. Tonsillar inflammation noted. Symptomatic treatment and antibiotics prescribed.',
    medicines: 'Amoxicillin 500mg (1-0-1, 5 days), Paracetamol 500mg (1-0-1, 3 days), Betadine gargle (twice daily)',
    notes: 'Drink warm fluids. Review if fever persists beyond 3 days.',
    service: 'OP Consultation',
    items: [
      { description: 'Consultation', qty: 1, amount: 1500 },
    ],
    amount: 1500,
    paid: 1500,
    mode: 'Cash',
    status: 'Paid',
  },
  {
    id: 'b-7',
    billNo: 'BILL-1048',
    date: '21 Apr 2026',
    patient: 'Kiran Desai',
    mrn: 'MRN-24391',
    age: 61,
    gender: 'Male',
    phone: '+91 93322 11009',
    address: '3, Malleshwaram, Bengaluru, Karnataka',
    department: 'General Medicine',
    doctor: 'Dr. Nair',
    visitType: 'OP Procedure',
    diagnosis: 'Minor wound - dressing and follow-up',
    symptoms: 'Small laceration on left forearm, follow-up dressing required',
    treatment: 'Wound cleaned and dressed. Tetanus toxoid given. Dressing changed and medication prescribed.',
    medicines: 'Amoxicillin-Clavulanate 625mg (1-0-1, 5 days), Paracetamol 500mg (SOS)',
    notes: 'Next dressing change after 2 days. Watch for signs of infection (redness, discharge, fever).',
    service: 'Dressing + Medication',
    items: [
      { description: 'Consultation', qty: 1, amount: 1500 },
      { description: 'Wound dressing', qty: 1, amount: 350 },
    ],
    amount: 1850,
    paid: 1000,
    mode: 'UPI',
    status: 'Partial',
  },
]

const initialBills: BillRecord[] = seedBills.map(formatSeedBill)

const filters: BillFilter[] = ['All', 'Paid', 'Pending', 'Partial']

const statusClass: Record<BillStatus, string> = {
  Paid: 'bill-chip bill-chip-paid',
  Pending: 'bill-chip bill-chip-pending',
  Partial: 'bill-chip bill-chip-partial',
}

interface FormState {
  billNo: string
  date: string
  patient: string
  mrn: string
  age: string
  gender: BillRecord['gender']
  phone: string
  address: string
  consultationDoctor: string
  consultationDepartment: string
  consultationDate: string
  consultationNotes: string
  treatmentName: string
  treatmentDate: string
  treatmentDetails: string
  treatmentDoctor: string
  treatmentCharge: string
  admissionType: string
  roomType: string
  fromDate: string
  toDate: string
  admissionNotes: string
  paid: string
  mode: BillRecord['mode']
  status: BillStatus
}

const emptyForm: FormState = {
  billNo: '',
  date: '',
  patient: '',
  mrn: '',
  age: '',
  gender: 'Male',
  phone: '',
  address: '',
  consultationDoctor: '',
  consultationDepartment: '',
  consultationDate: '',
  consultationNotes: '',
  treatmentName: '',
  treatmentDate: '',
  treatmentDetails: '',
  treatmentDoctor: '',
  treatmentCharge: '0',
  admissionType: '',
  roomType: '',
  fromDate: '',
  toDate: '',
  admissionNotes: '',
  paid: '0',
  mode: 'Cash',
  status: 'Pending',
}

function todayDisplayDate(): string {
  return new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function daysBetweenDates(fromDate: string, toDate: string): number {
  if (!fromDate || !toDate) return 0
  const from = new Date(fromDate)
  const to = new Date(toDate)
  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) return 0
  const diff = Math.ceil((to.getTime() - from.getTime()) / (24 * 60 * 60 * 1000)) + 1
  return diff > 0 ? diff : 0
}

export default function Billing({ onBack }: BillingProps) {
  const [bills, setBills] = useState<BillRecord[]>(initialBills)
  const [filter, setFilter] = useState<BillFilter>('All')
  const [query, setQuery] = useState('')
  const [selectedBill, setSelectedBill] = useState<BillRecord | null>(null)
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState<FormState>(() => ({
    ...emptyForm,
    date: todayDisplayDate(),
    billNo: `BILL-${1050 + initialBills.length}`,
    mrn: `MRN-${24500 + initialBills.length + 1}`,
  }))
  const [formError, setFormError] = useState('')

  const totalCollection = bills.reduce((sum, bill) => sum + bill.paid, 0)
  const pendingAmount = bills.reduce((sum, bill) => sum + (bill.amount - bill.paid), 0)
  const pendingCount = bills.filter((bill) => bill.status !== 'Paid').length

  const filteredBills = useMemo(() => {
    const search = query.trim().toLowerCase()
    return bills.filter((bill) => {
      const matchesFilter = filter === 'All' || bill.status === filter
      const matchesSearch =
        search === '' ||
        bill.patient.toLowerCase().includes(search) ||
        bill.mrn.toLowerCase().includes(search) ||
        bill.billNo.toLowerCase().includes(search) ||
        bill.department.toLowerCase().includes(search)
      return matchesFilter && matchesSearch
    })
  }, [filter, query, bills])

  const handlePrint = () => {
    window.print()
  }

  const setFormField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const consultationCharge = CONSULTATION_FEE
  const treatmentCharge = Math.max(Number(form.treatmentCharge) || 0, 0)
  const hasAdmissionDates = Boolean(form.fromDate || form.toDate)
  const admissionDays = hasAdmissionDates ? daysBetweenDates(form.fromDate, form.toDate) : 0
  const admissionCharge = admissionDays * ADMISSION_FEE_PER_DAY
  const formTotal = consultationCharge + treatmentCharge + admissionCharge
  const formPaid = Math.max(Number(form.paid) || 0, 0)
  const formBalance = Math.max(formTotal - formPaid, 0)

  const openCreate = () => {
    setForm({
      ...emptyForm,
      date: todayDisplayDate(),
      billNo: `BILL-${1050 + bills.length}`,
      mrn: `MRN-${24500 + bills.length + 1}`,
    })
    setFormError('')
    setSelectedBill(null)
    setShowCreate(true)
  }

  const submitNewBill = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.patient.trim() || !form.mrn.trim()) {
      setFormError('Patient name and MRN are required.')
      return
    }
    if (hasAdmissionDates && (!form.fromDate || !form.toDate)) {
      setFormError('Select both admission from date and to date.')
      return
    }
    if (hasAdmissionDates && admissionDays === 0) {
      setFormError('Admission to date must be on or after from date.')
      return
    }
    const amount = formTotal
    const paid = Math.min(formPaid, amount)
    const status: BillStatus = paid === 0 ? 'Pending' : paid >= amount ? 'Paid' : 'Partial'
    const items: TreatmentItem[] = []
    if (consultationCharge > 0) {
      items.push({
        description: `Consultation${form.consultationDoctor ? ` · ${form.consultationDoctor.trim()}` : ''}`,
        qty: 1,
        amount: consultationCharge,
      })
    }
    if (treatmentCharge > 0) {
      items.push({
        description: `Treatment${form.treatmentName ? ` · ${form.treatmentName.trim()}` : ''}`,
        qty: 1,
        amount: treatmentCharge,
      })
    }
    if (admissionCharge > 0) {
      items.push({
        description: `Admission${form.admissionType ? ` · ${form.admissionType.trim()}` : ''} (${admissionDays} day${admissionDays === 1 ? '' : 's'} × ${formatINR(ADMISSION_FEE_PER_DAY)})`,
        qty: 1,
        amount: admissionCharge,
      })
    }
    const visitType = admissionDays > 0 ? 'Admission' : 'OP Consultation'
    const serviceParts = [
      form.consultationDepartment.trim(),
      form.treatmentName.trim(),
      admissionDays > 0 ? form.admissionType.trim() : '',
    ].filter(Boolean)
    const record: BillRecord = {
      id: `b-${Date.now()}`,
      billNo: form.billNo.trim() || `BILL-${1050 + bills.length}`,
      date: form.date.trim() || todayDisplayDate(),
      patient: form.patient.trim(),
      mrn: form.mrn.trim(),
      age: Number(form.age) || 0,
      gender: form.gender,
      phone: form.phone.trim(),
      address: form.address.trim(),
      department: form.consultationDepartment.trim(),
      doctor: form.consultationDoctor.trim() || form.treatmentDoctor.trim(),
      visitType,
      diagnosis: form.treatmentName.trim(),
      symptoms: form.consultationNotes.trim(),
      treatment: form.treatmentDetails.trim(),
      medicines: form.admissionNotes.trim(),
      notes: [
        `Consultation charge: ${formatINR(consultationCharge)}`,
        `Treatment charge: ${formatINR(treatmentCharge)}`,
        `Admission: ${formatINR(ADMISSION_FEE_PER_DAY)}/day × ${admissionDays} day${admissionDays === 1 ? '' : 's'} (${form.fromDate || '-'} to ${form.toDate || '-'}) = ${formatINR(admissionCharge)}`,
      ].join(' · '),
      service: serviceParts.join(' + ') || visitType,
      consultationCharge,
      admissionDays,
      admissionCharge,
      fromDate: admissionDays > 0 ? form.fromDate : undefined,
      toDate: admissionDays > 0 ? form.toDate : undefined,
      items,
      amount,
      paid,
      mode: form.mode,
      status,
    }
    setBills((current) => [record, ...current])
    setShowCreate(false)
    setFormError('')
    setSelectedBill(record)
  }

  return (
    <div className={selectedBill ? 'bill-page bill-modal-open' : 'bill-page'}>
      <style>{styles}</style>

      <header className="bill-header">
        <div>
          <p className="bill-eyebrow">FRONT DESK</p>
          <h1 className="bill-title">Billing</h1>
          <p className="bill-subtitle">Manage patient bills and payment status.</p>
        </div>
        {onBack && (
          <button type="button" className="bill-back" onClick={onBack}>
            Back to dashboard
          </button>
        )}
      </header>

      <section className="bill-stats" aria-label="Billing summary">
        <article className="bill-stat">
          <span className="bill-stat-label">Today&apos;s collection</span>
          <span className="bill-stat-value">{formatINR(totalCollection)}</span>
          <span className="bill-stat-note">Received so far</span>
        </article>
        <article className="bill-stat">
          <span className="bill-stat-label">Pending amount</span>
          <span className="bill-stat-value">{formatINR(pendingAmount)}</span>
          <span className="bill-stat-note">{pendingCount} bills pending</span>
        </article>
        <article className="bill-stat">
          <span className="bill-stat-label">Total bills</span>
          <span className="bill-stat-value">{bills.length}</span>
          <span className="bill-stat-note">For today</span>
        </article>
        <article className="bill-stat">
          <span className="bill-stat-label">Paid bills</span>
          <span className="bill-stat-value">{bills.length - pendingCount}</span>
          <span className="bill-stat-note">Cleared at counter</span>
        </article>
      </section>

      <section className="bill-card" aria-label="Billing details">
        <div className="bill-card-head">
          <div>
            <h2 className="bill-card-title">Billing details</h2>
            <p className="bill-card-sub">Patient billing records for the front desk.</p>
          </div>
          <button type="button" className="bill-create-btn" onClick={openCreate}>
            Create New
          </button>
        </div>

        <div className="bill-toolbar">
          <div className="bill-search">
            <svg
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
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search patient, MRN or bill no."
              aria-label="Search bills"
            />
          </div>
          <div className="bill-tabs" role="tablist" aria-label="Filter bills">
            {filters.map((option) => (
              <button
                type="button"
                role="tab"
                aria-selected={filter === option}
                className={filter === option ? 'bill-tab active' : 'bill-tab'}
                key={option}
                onClick={() => setFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="bill-table-wrap">
          <table className="bill-table">
            <thead>
              <tr>
                <th>Bill No.</th>
                <th>Patient</th>
                <th>Department</th>
                <th>Service</th>
                <th>Amount</th>
                <th>Paid</th>
                <th>Balance</th>
                <th>Mode</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredBills.map((bill) => {
                const balance = bill.amount - bill.paid
                return (
                  <tr key={bill.id}>
                    <td>
                      <div className="bill-no">{bill.billNo}</div>
                      <div className="bill-muted">{bill.date}</div>
                    </td>
                    <td>
                      <div className="bill-patient">{bill.patient}</div>
                      <div className="bill-muted">{bill.mrn}</div>
                    </td>
                    <td>{bill.department}</td>
                    <td>{bill.service}</td>
                    <td className="bill-amount">{formatINR(bill.amount)}</td>
                    <td className="bill-amount">{formatINR(bill.paid)}</td>
                    <td className={balance > 0 ? 'bill-amount bill-due' : 'bill-amount'}>
                      {formatINR(balance)}
                    </td>
                    <td>{bill.mode}</td>
                    <td>
                      <span className={statusClass[bill.status]}>{bill.status}</span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="bill-view-btn"
                        onClick={() => setSelectedBill(bill)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                )
              })}
              {filteredBills.length === 0 && (
                <tr>
                  <td colSpan={10} className="bill-empty">
                    No bills match this view.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {showCreate && (
        <div className="bill-modal-overlay" role="dialog" aria-modal="true" aria-label="Create new bill">
          <div className="bill-modal">
            <div className="bill-modal-top">
              <div>
                <p className="bill-eyebrow">NEW BILL</p>
                <h2 className="bill-modal-title">Create New Bill</h2>
                <p className="bill-modal-sub">Enter consultation, treatment and admission details with charges.</p>
              </div>
              <button
                type="button"
                className="bill-close"
                onClick={() => setShowCreate(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form onSubmit={submitNewBill}>
              <section className="bill-detail-section">
                <h3 className="bill-section-title">Bill Details</h3>
                <div className="bill-form-grid">
                  <label className="bill-field">
                    Bill No.
                    <input
                      value={form.billNo}
                      onChange={(event) => setFormField('billNo', event.target.value)}
                      required
                    />
                  </label>
                  <label className="bill-field">
                    Date
                    <input
                      value={form.date}
                      onChange={(event) => setFormField('date', event.target.value)}
                      placeholder="e.g. 21 Apr 2026"
                      required
                    />
                  </label>
                </div>
              </section>

              <section className="bill-detail-section">
                <h3 className="bill-section-title">Patient Details</h3>
                <div className="bill-form-grid">
                  <label className="bill-field bill-field-wide">
                    Patient Name
                    <input
                      value={form.patient}
                      onChange={(event) => setFormField('patient', event.target.value)}
                      placeholder="Enter full name"
                      required
                    />
                  </label>
                  <label className="bill-field">
                    MRN
                    <input
                      value={form.mrn}
                      onChange={(event) => setFormField('mrn', event.target.value)}
                      placeholder="e.g. MRN-24508"
                      required
                    />
                  </label>
                  <label className="bill-field">
                    Age
                    <input
                      type="number"
                      min="0"
                      value={form.age}
                      onChange={(event) => setFormField('age', event.target.value)}
                      placeholder="Years"
                    />
                  </label>
                  <label className="bill-field">
                    Gender
                    <select
                      value={form.gender}
                      onChange={(event) =>
                        setFormField('gender', event.target.value as BillRecord['gender'])
                      }
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>
                  <label className="bill-field">
                    Phone
                    <input
                      value={form.phone}
                      onChange={(event) => setFormField('phone', event.target.value)}
                      placeholder="e.g. +91 98765 43210"
                    />
                  </label>
                  <label className="bill-field bill-field-wide">
                    Address
                    <input
                      value={form.address}
                      onChange={(event) => setFormField('address', event.target.value)}
                      placeholder="Enter address"
                    />
                  </label>
                </div>
              </section>

              <section className="bill-detail-section">
                <h3 className="bill-section-title">Consultation Details</h3>
                <div className="bill-form-grid">
                  <label className="bill-field">
                    Consulting Doctor
                    <input
                      value={form.consultationDoctor}
                      onChange={(event) => setFormField('consultationDoctor', event.target.value)}
                      placeholder="e.g. Dr. Nair"
                    />
                  </label>
                  <label className="bill-field">
                    Department
                    <input
                      value={form.consultationDepartment}
                      onChange={(event) => setFormField('consultationDepartment', event.target.value)}
                      placeholder="e.g. General Medicine"
                    />
                  </label>
                  <label className="bill-field">
                    Consultation Date
                    <input
                      value={form.consultationDate}
                      onChange={(event) => setFormField('consultationDate', event.target.value)}
                      placeholder="e.g. 21 Apr 2026"
                    />
                  </label>
                  <label className="bill-field bill-field-wide">
                    Consultation Notes / Symptoms
                    <textarea
                      rows={2}
                      value={form.consultationNotes}
                      onChange={(event) => setFormField('consultationNotes', event.target.value)}
                      placeholder="Describe symptoms and consultation findings"
                    />
                  </label>
                  <label className="bill-field">
                    Consultation Amount (Fixed)
                    <input type="text" value={formatINR(CONSULTATION_FEE)} readOnly />
                  </label>
                </div>
              </section>

              <section className="bill-detail-section">
                <h3 className="bill-section-title">Treatment Details</h3>
                <div className="bill-form-grid">
                  <label className="bill-field">
                    Treatment / Procedure
                    <input
                      value={form.treatmentName}
                      onChange={(event) => setFormField('treatmentName', event.target.value)}
                      placeholder="e.g. Wound dressing, ECG, Lab tests"
                    />
                  </label>
                  <label className="bill-field">
                    Treatment Date
                    <input
                      value={form.treatmentDate}
                      onChange={(event) => setFormField('treatmentDate', event.target.value)}
                      placeholder="e.g. 21 Apr 2026"
                    />
                  </label>
                  <label className="bill-field">
                    Treating Doctor
                    <input
                      value={form.treatmentDoctor}
                      onChange={(event) => setFormField('treatmentDoctor', event.target.value)}
                      placeholder="e.g. Dr. Shah"
                    />
                  </label>
                  <label className="bill-field bill-field-wide">
                    Treatment Details / Medicines
                    <textarea
                      rows={2}
                      value={form.treatmentDetails}
                      onChange={(event) => setFormField('treatmentDetails', event.target.value)}
                      placeholder="Describe procedure, treatment given and medicines prescribed"
                    />
                  </label>
                  <label className="bill-field">
                    Treatment Amount
                    <input
                      type="number"
                      min="0"
                      value={form.treatmentCharge}
                      onChange={(event) => setFormField('treatmentCharge', event.target.value)}
                    />
                  </label>
                </div>
              </section>

              <section className="bill-detail-section">
                <h3 className="bill-section-title">Admission Details</h3>
                <p className="bill-card-sub">
                  {formatINR(ADMISSION_FEE_PER_DAY)} per day. Enter from/to dates to add admission charges automatically.
                </p>
                <div className="bill-form-grid">
                  <label className="bill-field">
                    From Date
                    <input
                      type="date"
                      value={form.fromDate}
                      onChange={(event) => setFormField('fromDate', event.target.value)}
                    />
                  </label>
                  <label className="bill-field">
                    To Date
                    <input
                      type="date"
                      value={form.toDate}
                      onChange={(event) => setFormField('toDate', event.target.value)}
                    />
                  </label>
                  <label className="bill-field">
                    Number of Days
                    <input type="text" value={admissionDays || ''} readOnly placeholder="Auto" />
                  </label>
                  <label className="bill-field">
                    Admission Amount ({formatINR(ADMISSION_FEE_PER_DAY)} per day)
                    <input type="text" readOnly value={formatINR(admissionCharge)} />
                  </label>
                  <label className="bill-field">
                    Admission Type
                    <input
                      value={form.admissionType}
                      onChange={(event) => setFormField('admissionType', event.target.value)}
                      placeholder="e.g. IPD / Day care / Observation"
                    />
                  </label>
                  <label className="bill-field">
                    Room Type
                    <input
                      value={form.roomType}
                      onChange={(event) => setFormField('roomType', event.target.value)}
                      placeholder="e.g. General ward / Private room"
                    />
                  </label>
                  <label className="bill-field bill-field-wide">
                    Admission Notes
                    <textarea
                      rows={2}
                      value={form.admissionNotes}
                      onChange={(event) => setFormField('admissionNotes', event.target.value)}
                      placeholder="Ward, room, nursing care or other admission notes"
                    />
                  </label>
                </div>
              </section>

              <section className="bill-detail-section">
                <h3 className="bill-section-title">Amount To Pay</h3>
                <div className="bill-form-grid">
                  <label className="bill-field">
                    Amount Paid Now
                    <input
                      type="number"
                      min="0"
                      value={form.paid}
                      onChange={(event) => setFormField('paid', event.target.value)}
                    />
                  </label>
                  <label className="bill-field">
                    Payment Mode
                    <select
                      value={form.mode}
                      onChange={(event) =>
                        setFormField('mode', event.target.value as BillRecord['mode'])
                      }
                    >
                      <option value="Cash">Cash</option>
                      <option value="UPI">UPI</option>
                      <option value="Card">Card</option>
                      <option value="Insurance">Insurance</option>
                      <option value="-">-</option>
                    </select>
                  </label>
                </div>
                <div className="bill-form-totals">
                  <div>
                    Consultation: <strong>{formatINR(consultationCharge)}</strong>
                  </div>
                  <div>
                    Treatment: <strong>{formatINR(treatmentCharge)}</strong>
                  </div>
                  <div>
                    Admission ({admissionDays} day{admissionDays === 1 ? '' : 's'}):{' '}
                    <strong>{formatINR(admissionCharge)}</strong>
                  </div>
                  <div>
                    Paid: <strong>{formatINR(formPaid)}</strong>
                  </div>
                </div>
                <div className="bill-final-total">
                  <span>Amount to pay</span>
                  <strong>{formatINR(formBalance)}</strong>
                </div>
                <div className="bill-final-total bill-final-grand">
                  <span>Final amount</span>
                  <strong>{formatINR(formTotal)}</strong>
                </div>
              </section>

              {formError && <div className="bill-form-error">{formError}</div>}

              <div className="bill-modal-actions">
                <button type="submit" className="bill-print-btn">
                  Create Bill
                </button>
                <button
                  type="button"
                  className="bill-back"
                  onClick={() => setShowCreate(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedBill && (
        <div className="bill-modal-overlay" role="dialog" aria-modal="true" aria-label="Bill details">
          <div className="bill-modal">
            <div className="bill-modal-top">
              <div>
                <p className="bill-eyebrow">BILL DETAILS</p>
                <h2 className="bill-modal-title">{selectedBill.billNo}</h2>
                <p className="bill-modal-sub">
                  {selectedBill.date} · {selectedBill.visitType}
                </p>
              </div>
              <div className="bill-modal-top-right">
                <span className={statusClass[selectedBill.status]}>{selectedBill.status}</span>
                <button
                  type="button"
                  className="bill-close"
                  onClick={() => setSelectedBill(null)}
                  aria-label="Close"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="bill-detail-grid">
              <section className="bill-detail-section">
                <h3 className="bill-section-title">Patient Details</h3>
                <div className="bill-detail-list">
                  <div className="bill-detail-row">
                    <span className="bill-detail-label">Patient Name</span>
                    <span className="bill-detail-value">{selectedBill.patient}</span>
                  </div>
                  <div className="bill-detail-row">
                    <span className="bill-detail-label">MRN</span>
                    <span className="bill-detail-value">{selectedBill.mrn}</span>
                  </div>
                  <div className="bill-detail-row">
                    <span className="bill-detail-label">Age / Gender</span>
                    <span className="bill-detail-value">
                      {selectedBill.age} years / {selectedBill.gender}
                    </span>
                  </div>
                  <div className="bill-detail-row">
                    <span className="bill-detail-label">Phone</span>
                    <span className="bill-detail-value">{selectedBill.phone}</span>
                  </div>
                  <div className="bill-detail-row">
                    <span className="bill-detail-label">Address</span>
                    <span className="bill-detail-value">{selectedBill.address}</span>
                  </div>
                </div>
              </section>

              <section className="bill-detail-section">
                <h3 className="bill-section-title">Visit Details</h3>
                <div className="bill-detail-list">
                  <div className="bill-detail-row">
                    <span className="bill-detail-label">Department</span>
                    <span className="bill-detail-value">{selectedBill.department}</span>
                  </div>
                  <div className="bill-detail-row">
                    <span className="bill-detail-label">Consulting Doctor</span>
                    <span className="bill-detail-value">{selectedBill.doctor}</span>
                  </div>
                  <div className="bill-detail-row">
                    <span className="bill-detail-label">Visit Type</span>
                    <span className="bill-detail-value">{selectedBill.visitType}</span>
                  </div>
                  <div className="bill-detail-row">
                    <span className="bill-detail-label">Bill Date</span>
                    <span className="bill-detail-value">{selectedBill.date}</span>
                  </div>
                  <div className="bill-detail-row">
                    <span className="bill-detail-label">Payment Mode</span>
                    <span className="bill-detail-value">{selectedBill.mode}</span>
                  </div>
                  <div className="bill-detail-row">
                    <span className="bill-detail-label">Consultation Fee</span>
                    <span className="bill-detail-value">{formatINR(selectedBill.consultationCharge)}</span>
                  </div>
                  <div className="bill-detail-row">
                    <span className="bill-detail-label">Admission</span>
                    <span className="bill-detail-value">
                      {selectedBill.admissionDays > 0
                        ? `${selectedBill.admissionDays} day${selectedBill.admissionDays === 1 ? '' : 's'} × ${formatINR(ADMISSION_FEE_PER_DAY)}${selectedBill.fromDate || selectedBill.toDate ? ` (${selectedBill.fromDate || '-'} to ${selectedBill.toDate || '-'})` : ''} = ${formatINR(selectedBill.admissionCharge)}`
                        : 'No admission'}
                    </span>
                  </div>
                </div>
              </section>
            </div>

            <section className="bill-detail-section">
              <h3 className="bill-section-title">Treatment Details</h3>
              <div className="bill-detail-list">
                <div className="bill-detail-row">
                  <span className="bill-detail-label">Diagnosis</span>
                  <span className="bill-detail-value">{selectedBill.diagnosis}</span>
                </div>
                <div className="bill-detail-row">
                  <span className="bill-detail-label">Symptoms / Complaints</span>
                  <span className="bill-detail-value">{selectedBill.symptoms}</span>
                </div>
                <div className="bill-detail-row">
                  <span className="bill-detail-label">Treatment / Procedure</span>
                  <span className="bill-detail-value">{selectedBill.treatment}</span>
                </div>
                <div className="bill-detail-row">
                  <span className="bill-detail-label">Medicines Prescribed</span>
                  <span className="bill-detail-value">{selectedBill.medicines}</span>
                </div>
                <div className="bill-detail-row">
                  <span className="bill-detail-label">Notes</span>
                  <span className="bill-detail-value">{selectedBill.notes}</span>
                </div>
              </div>
            </section>

            <section className="bill-detail-section">
              <h3 className="bill-section-title">Charges Breakdown</h3>
              <div className="bill-table-wrap">
                <table className="bill-table bill-items-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Description</th>
                      <th>Qty</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedBill.items.map((item, index) => (
                      <tr key={`${selectedBill.id}-item-${index}`}>
                        <td>{index + 1}</td>
                        <td>{item.description}</td>
                        <td>{item.qty}</td>
                        <td className="bill-amount">{formatINR(item.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="bill-summary">
              <div className="bill-summary-row">
                <span>Total Amount</span>
                <span className="bill-summary-value">{formatINR(selectedBill.amount)}</span>
              </div>
              <div className="bill-summary-row">
                <span>Amount Paid</span>
                <span className="bill-summary-value">{formatINR(selectedBill.paid)}</span>
              </div>
              <div className="bill-summary-row bill-summary-balance">
                <span>Balance Due</span>
                <span className="bill-summary-value">
                  {formatINR(selectedBill.amount - selectedBill.paid)}
                </span>
              </div>
            </section>

            <div className="bill-modal-actions">
              <button type="button" className="bill-print-btn" onClick={handlePrint}>
                Print Bill
              </button>
              <button type="button" className="bill-back" onClick={() => setSelectedBill(null)}>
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
.bill-page {
  min-height: 100vh;
  background: #f3f6fb;
  color: #0f172a;
  padding: 28px 24px 40px;
  box-sizing: border-box;
}
.bill-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}
.bill-eyebrow {
  margin: 0 0 4px;
  font-size: 11px;
  letter-spacing: 0.14em;
  font-weight: 700;
  color: #0f766e;
}
.bill-title {
  margin: 0;
  font-size: 26px;
  letter-spacing: -0.02em;
}
.bill-subtitle {
  margin: 4px 0 0;
  color: #64748b;
  font-size: 13px;
}
.bill-back {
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
.bill-back:hover {
  background: #f8fafc;
}
.bill-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 14px;
  margin-bottom: 20px;
}
.bill-stat {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.bill-stat-label {
  font-size: 11px;
  color: #64748b;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.bill-stat-value {
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.bill-stat-note {
  font-size: 12px;
  color: #0f766e;
}
.bill-card {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 20px;
}
.bill-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}
.bill-card-title {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
}
.bill-card-sub {
  margin: 3px 0 0;
  font-size: 12px;
  color: #94a3b8;
}
.bill-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.bill-search {
  position: relative;
  flex: 1 1 220px;
  max-width: 320px;
}
.bill-search svg {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
}
.bill-search input {
  width: 100%;
  padding: 9px 11px 9px 34px;
  border: 1px solid #cbd5e1;
  border-radius: 9px;
  font: inherit;
  font-size: 13px;
  background: #fff;
  color: #0f172a;
  box-sizing: border-box;
}
.bill-search input:focus {
  outline: 2px solid #99f6e4;
  border-color: #14b8a6;
}
.bill-tabs {
  display: flex;
  gap: 4px;
  background: #f1f5f9;
  padding: 3px;
  border-radius: 9px;
  flex-wrap: wrap;
}
.bill-tab {
  border: none;
  background: transparent;
  padding: 6px 10px;
  border-radius: 7px;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  cursor: pointer;
}
.bill-tab.active {
  background: #fff;
  color: #0f766e;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
}
.bill-table-wrap {
  overflow-x: auto;
}
.bill-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  min-width: 980px;
}
.bill-table th {
  text-align: left;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #94a3b8;
  font-weight: 700;
  padding: 8px 10px;
  border-bottom: 1px solid #e2e8f0;
}
.bill-table td {
  padding: 11px 10px;
  border-bottom: 1px solid #f1f5f9;
  vertical-align: middle;
}
.bill-table tr:last-child td {
  border-bottom: none;
}
.bill-no {
  font-weight: 700;
  color: #334155;
  font-size: 12px;
}
.bill-patient {
  font-weight: 600;
}
.bill-muted {
  color: #94a3b8;
  font-size: 12px;
}
.bill-amount {
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.bill-due {
  color: #b45309;
  font-weight: 600;
}
.bill-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 92px;
  box-sizing: border-box;
  padding: 4px 8px;
  border-radius: 0;
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
}
.bill-chip-paid {
  background: #dcfce7;
  color: #15803d;
}
.bill-chip-pending {
  background: #fef9c3;
  color: #a16207;
}
.bill-chip-partial {
  background: #dbeafe;
  color: #1d4ed8;
}
.bill-view-btn {
  border: 1px solid #99f6e4;
  background: #f0fdfa;
  color: #0f766e;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
}
.bill-view-btn:hover {
  background: #ccfbf1;
}
.bill-empty {
  padding: 24px;
  text-align: center;
  color: #94a3b8;
  font-size: 13px;
}
.bill-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 24px;
  overflow-y: auto;
  z-index: 1000;
}
.bill-modal {
  width: min(980px, 100%);
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.18);
  margin: auto 0;
}
.bill-modal-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding-bottom: 16px;
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 18px;
}
.bill-modal-title {
  margin: 0;
  font-size: 24px;
  letter-spacing: -0.02em;
  color: #0f172a;
}
.bill-modal-sub {
  margin: 4px 0 0;
  font-size: 13px;
  color: #64748b;
}
.bill-modal-top-right {
  display: flex;
  align-items: center;
  gap: 10px;
}
.bill-close {
  border: 1px solid #cbd5e1;
  background: #fff;
  color: #64748b;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  display: grid;
  place-items: center;
  padding: 0;
}
.bill-close:hover {
  background: #f8fafc;
  color: #0f172a;
}
.bill-detail-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 16px;
}
.bill-detail-section {
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
}
.bill-detail-grid .bill-detail-section {
  margin-bottom: 0;
}
.bill-section-title {
  margin: 0 0 12px;
  font-size: 13px;
  font-weight: 700;
  color: #0f766e;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.bill-detail-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.bill-detail-row {
  display: flex;
  gap: 12px;
  font-size: 13px;
  align-items: flex-start;
}
.bill-detail-label {
  flex: 0 0 170px;
  color: #64748b;
  font-weight: 600;
}
.bill-detail-value {
  color: #0f172a;
  line-height: 1.5;
}
.bill-items-table {
  min-width: 520px;
}
.bill-summary {
  margin-left: auto;
  width: min(340px, 100%);
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 14px 16px;
  background: #f8fafc;
}
.bill-summary-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 6px 0;
  font-size: 13px;
  color: #475569;
}
.bill-summary-value {
  font-weight: 700;
  color: #0f172a;
  font-variant-numeric: tabular-nums;
}
.bill-summary-balance {
  border-top: 1px dashed #cbd5e1;
  margin-top: 6px;
  padding-top: 10px;
  font-weight: 700;
  color: #0f172a;
}
.bill-summary-balance .bill-summary-value {
  color: #b45309;
}
.bill-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #e2e8f0;
}
.bill-print-btn {
  border: 1px solid #0f766e;
  background: #0f766e;
  color: #fff;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 9px 16px;
  border-radius: 9px;
  cursor: pointer;
}
.bill-print-btn:hover {
  background: #115e59;
}
.bill-create-btn {
  border: 1px solid #0f766e;
  background: #0f766e;
  color: #fff;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 9px 16px;
  border-radius: 9px;
  cursor: pointer;
  white-space: nowrap;
}
.bill-create-btn:hover {
  background: #115e59;
}
.bill-form-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.bill-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: #475569;
}
.bill-field-wide {
  grid-column: 1 / -1;
}
.bill-field-small {
  max-width: 130px;
}
.bill-field input,
.bill-field select,
.bill-field textarea {
  font: inherit;
  font-size: 13px;
  padding: 9px 11px;
  border: 1px solid #cbd5e1;
  border-radius: 9px;
  background: #fff;
  color: #0f172a;
  box-sizing: border-box;
  width: 100%;
  resize: vertical;
}
.bill-field input:focus,
.bill-field select:focus,
.bill-field textarea:focus {
  outline: 2px solid #99f6e4;
  border-color: #14b8a6;
}
.bill-items-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}
.bill-items-head .bill-section-title {
  margin-bottom: 0;
}
.bill-add-item {
  border: 1px solid #99f6e4;
  background: #f0fdfa;
  color: #0f766e;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  padding: 6px 10px;
  border-radius: 7px;
  cursor: pointer;
}
.bill-add-item:hover {
  background: #ccfbf1;
}
.bill-form-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.bill-form-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 130px 130px 36px;
  gap: 10px;
  align-items: end;
}
.bill-remove-item {
  width: 36px;
  height: 36px;
  border: 1px solid #fecaca;
  background: #fff;
  color: #b91c1c;
  border-radius: 8px;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  display: grid;
  place-items: center;
  padding: 0;
}
.bill-remove-item:hover {
  background: #fef2f2;
}
.bill-form-totals {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin-top: 14px;
  padding: 12px 14px;
  border-radius: 10px;
  background: #f8fafc;
  font-size: 13px;
  color: #475569;
}
.bill-form-totals strong {
  color: #0f172a;
  font-variant-numeric: tabular-nums;
}
.bill-final-total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 10px;
  padding: 12px 14px;
  border-radius: 10px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  font-size: 13px;
  color: #475569;
}
.bill-final-total strong {
  color: #0f172a;
  font-size: 18px;
  font-variant-numeric: tabular-nums;
}
.bill-final-grand {
  background: #0f766e;
  border-color: #0f766e;
  color: #fff;
  font-weight: 700;
}
.bill-final-grand strong {
  color: #fff;
  font-size: 22px;
}
.bill-form-error {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  padding: 10px 12px;
  border-radius: 9px;
  font-size: 13px;
  margin-bottom: 16px;
}
@media (max-width: 800px) {
  .bill-detail-grid {
    grid-template-columns: 1fr;
  }
  .bill-detail-row {
    flex-direction: column;
    gap: 2px;
  }
  .bill-detail-label {
    flex: none;
  }
  .bill-form-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .bill-form-item {
    grid-template-columns: minmax(0, 1fr) 110px 110px 36px;
  }
  .bill-field-small {
    max-width: none;
  }
}
@media (max-width: 520px) {
  .bill-page {
    padding: 16px 14px 28px;
  }
  .bill-title {
    font-size: 22px;
  }
  .bill-card {
    padding: 16px;
  }
  .bill-modal-overlay {
    padding: 12px;
  }
  .bill-modal {
    padding: 16px;
  }
}
@media print {
  .bill-page {
    background: #fff;
    padding: 0;
    min-height: auto;
  }
  .bill-page > :not(.bill-modal-overlay) {
    display: none !important;
  }
  .bill-modal-overlay {
    position: static;
    inset: auto;
    background: #fff;
    padding: 0;
    overflow: visible;
    display: block;
  }
  .bill-modal {
    width: 100%;
    max-width: none;
    border: none;
    box-shadow: none;
    padding: 0;
    margin: 0;
  }
  .bill-modal-actions,
  .bill-close {
    display: none !important;
  }
  .bill-detail-section,
  .bill-summary {
    break-inside: avoid;
  }
}
`
