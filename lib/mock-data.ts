export const TODAY = '2026-12-09'

export type Role = 'Owner' | 'Dentist' | 'Receptionist'

export const currentUser = {
  name: 'Dr. Sarah Chen',
  email: 'sarah.chen@brightsmile.dental',
  role: 'Owner' as Role,
}

export const clinic = {
  name: 'Brightsmile Dental',
  branch: 'Downtown',
  address: '214 Harbor Street, Suite 300, Eastport',
  phone: '+1 (555) 014-2290',
  email: 'hello@brightsmile.dental',
  registration: 'DC-REG-48213',
  website: 'brightsmile.dental',
  hours: 'Mon–Sat, 8:00 – 18:00',
}

export const branches = ['Downtown', 'Riverside', 'North Hills']

export const dentists = [
  { id: 'd1', name: 'Dr. Sarah Chen', specialty: 'General Dentistry' },
  { id: 'd2', name: 'Dr. Marcus Patel', specialty: 'Endodontics' },
  { id: 'd3', name: 'Dr. Elena Rossi', specialty: 'Prosthodontics' },
]

export function dentistName(id: string) {
  return dentists.find((d) => d.id === id)?.name ?? 'Unassigned'
}

export const procedures = [
  { name: 'Consultation', price: 60 },
  { name: 'Scaling & Polishing', price: 120 },
  { name: 'Filling', price: 150 },
  { name: 'Root Canal', price: 780 },
  { name: 'Extraction', price: 220 },
  { name: 'Crown', price: 950 },
  { name: 'Teeth Whitening', price: 400 },
  { name: 'X-ray (OPG)', price: 75 },
]

export type Patient = {
  id: string
  name: string
  gender: 'Female' | 'Male'
  dob: string
  age: number
  phone: string
  email: string
  address: string
  bloodGroup: string
  allergies: string[]
  conditions: string[]
  medications: string[]
  dentistId: string
  lastVisit: string
  nextVisit?: string
  balance: number
  status: 'active' | 'inactive'
  registeredAt: string
}

const patientSeed: [string, 'Female' | 'Male', number][] = [
  ['Amelia Hart', 'Female', 34],
  ['Noah Bennett', 'Male', 41],
  ['Priya Nair', 'Female', 29],
  ['Lucas Moreau', 'Male', 52],
  ['Grace Okafor', 'Female', 47],
  ['Ethan Walsh', 'Male', 23],
  ['Sofia Alvarez', 'Female', 38],
  ['Daniel Kim', 'Male', 61],
  ['Hannah Schmidt', 'Female', 19],
  ['Omar Haddad', 'Male', 36],
  ['Mia Johansson', 'Female', 44],
  ['Ryan Fletcher', 'Male', 30],
  ['Chloe Dubois', 'Female', 27],
  ['Arjun Mehta', 'Male', 55],
  ['Isabella Rossi', 'Female', 63],
  ['Liam O’Connor', 'Male', 12],
  ['Zara Ahmed', 'Female', 31],
  ['Benjamin Tan', 'Male', 48],
  ['Nora Lindqvist', 'Female', 39],
  ['Samuel Adeyemi', 'Male', 26],
  ['Leah Goldberg', 'Female', 58],
  ['Mateo Silva', 'Male', 42],
  ['Ava Thompson', 'Female', 8],
  ['Jonah Park', 'Male', 33],
]

const allergyPool = [[], ['Penicillin'], [], ['Latex'], [], [], ['Lidocaine'], [], ['Penicillin', 'Aspirin'], []]
const conditionPool = [['Hypertension'], [], ['Type 2 diabetes'], [], ['Asthma'], [], [], ['Hypertension', 'High cholesterol'], [], []]
const bloodGroups = ['O+', 'A+', 'B+', 'AB+', 'O-', 'A-']
const streets = ['Maple Ave', 'Cedar Lane', 'Harbor St', 'Elm Court', 'Park Road', 'Willow Way']

export const patients: Patient[] = patientSeed.map(([name, gender, age], i) => {
  const birthYear = 2026 - age
  const month = ((i * 5) % 12) + 1
  const day = ((i * 7) % 27) + 1
  const lastDay = ((i * 3) % 27) + 1
  const lastMonth = 11 - (i % 4)
  return {
    id: `P-${1001 + i}`,
    name,
    gender,
    dob: `${birthYear}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    age,
    phone: `+1 (555) ${String(200 + i * 13).padStart(3, '0')}-${String(1000 + i * 271).slice(0, 4)}`,
    email: `${name.toLowerCase().replace(/[^a-z]+/g, '.')}@mail.com`,
    address: `${12 + i * 9} ${streets[i % streets.length]}, Eastport`,
    bloodGroup: bloodGroups[i % bloodGroups.length],
    allergies: allergyPool[i % allergyPool.length],
    conditions: conditionPool[i % conditionPool.length],
    medications: i % 3 === 0 ? ['Amlodipine 5mg'] : [],
    dentistId: dentists[i % 3].id,
    lastVisit: `2026-${String(lastMonth).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`,
    nextVisit: i % 3 !== 2 ? `2026-12-${String(9 + (i % 10)).padStart(2, '0')}` : undefined,
    balance: [0, 120, 0, 780, 0, 0, 340, 0, 95, 0, 0, 1250][i % 12],
    status: i % 9 === 8 ? 'inactive' : 'active',
    registeredAt: i < 6 ? `2026-12-0${(i % 8) + 1}` : `2025-0${(i % 9) + 1}-14`,
  }
})

export function getPatient(id: string) {
  return patients.find((p) => p.id === id)
}

export type AppointmentStatus = 'scheduled' | 'confirmed' | 'checked-in' | 'completed' | 'cancelled' | 'no-show'

export type Appointment = {
  id: string
  patientId: string
  patientName: string
  dentistId: string
  date: string
  start: string
  duration: number
  procedure: string
  status: AppointmentStatus
  room: string
  notes?: string
}

const apptSeed: [number, string, number, number, string, AppointmentStatus][] = [
  // [dayOfMonth, start, duration, patientIndex, procedure, status]
  [7, '09:00', 60, 3, 'Root Canal', 'completed'],
  [7, '10:30', 30, 8, 'Consultation', 'completed'],
  [7, '13:00', 45, 11, 'Filling', 'no-show'],
  [7, '15:00', 30, 5, 'Scaling & Polishing', 'completed'],
  [8, '08:30', 30, 14, 'X-ray (OPG)', 'completed'],
  [8, '09:30', 90, 7, 'Crown', 'completed'],
  [8, '11:30', 30, 19, 'Consultation', 'cancelled'],
  [8, '14:00', 60, 2, 'Extraction', 'completed'],
  [9, '08:30', 45, 0, 'Scaling & Polishing', 'completed'],
  [9, '09:30', 60, 1, 'Root Canal', 'checked-in'],
  [9, '10:00', 30, 9, 'Consultation', 'confirmed'],
  [9, '11:00', 45, 4, 'Filling', 'confirmed'],
  [9, '13:30', 90, 6, 'Crown', 'scheduled'],
  [9, '14:00', 30, 12, 'Teeth Whitening', 'scheduled'],
  [9, '15:30', 30, 15, 'Consultation', 'scheduled'],
  [9, '16:30', 45, 17, 'Filling', 'scheduled'],
  [10, '09:00', 60, 13, 'Root Canal', 'confirmed'],
  [10, '11:00', 30, 20, 'Scaling & Polishing', 'scheduled'],
  [10, '14:30', 45, 10, 'Extraction', 'scheduled'],
  [11, '08:30', 30, 22, 'Consultation', 'scheduled'],
  [11, '10:00', 90, 18, 'Crown', 'confirmed'],
  [11, '13:00', 45, 21, 'Filling', 'scheduled'],
  [11, '15:00', 30, 16, 'Teeth Whitening', 'scheduled'],
  [12, '09:00', 60, 23, 'Root Canal', 'scheduled'],
  [12, '10:30', 30, 5, 'Scaling & Polishing', 'scheduled'],
]

export const appointments: Appointment[] = apptSeed.map(([day, start, duration, pi, procedure, status], i) => ({
  id: `A-${5200 + i}`,
  patientId: patients[pi].id,
  patientName: patients[pi].name,
  dentistId: dentists[i % 3].id,
  date: `2026-12-${String(day).padStart(2, '0')}`,
  start,
  duration,
  procedure,
  status,
  room: `Chair ${(i % 3) + 1}`,
  notes: i % 4 === 0 ? 'Patient prefers morning slots. Mild dental anxiety.' : undefined,
}))

export type TreatmentStatus = 'planned' | 'in-progress' | 'completed' | 'cancelled'

export type Treatment = {
  id: string
  patientId: string
  patientName: string
  procedure: string
  tooth: string
  dentistId: string
  status: TreatmentStatus
  startDate: string
  nextSession?: string
  sessionsDone: number
  sessionsTotal: number
  cost: number
}

const treatmentSeed: [number, string, string, TreatmentStatus, number, number][] = [
  [1, 'Root Canal', '36', 'in-progress', 2, 3],
  [3, 'Root Canal', '46', 'completed', 3, 3],
  [6, 'Crown', '21', 'in-progress', 1, 2],
  [7, 'Crown', '16', 'completed', 2, 2],
  [4, 'Filling', '24', 'planned', 0, 1],
  [2, 'Extraction', '38', 'completed', 1, 1],
  [13, 'Root Canal', '26', 'planned', 0, 3],
  [0, 'Scaling & Polishing', 'Full mouth', 'completed', 1, 1],
  [10, 'Extraction', '48', 'planned', 0, 1],
  [18, 'Crown', '11', 'in-progress', 1, 2],
  [11, 'Filling', '15', 'cancelled', 0, 1],
  [21, 'Filling', '45', 'planned', 0, 1],
  [12, 'Teeth Whitening', 'Full mouth', 'in-progress', 1, 2],
  [23, 'Root Canal', '37', 'planned', 0, 3],
]

export const treatments: Treatment[] = treatmentSeed.map(([pi, procedure, tooth, status, done, total], i) => ({
  id: `T-${3300 + i}`,
  patientId: patients[pi].id,
  patientName: patients[pi].name,
  procedure,
  tooth,
  dentistId: dentists[i % 3].id,
  status,
  startDate: `2026-${i < 7 ? '11' : '12'}-${String(((i * 4) % 27) + 1).padStart(2, '0')}`,
  nextSession: status === 'in-progress' || status === 'planned' ? `2026-12-${String(10 + (i % 15)).padStart(2, '0')}` : undefined,
  sessionsDone: done,
  sessionsTotal: total,
  cost: procedures.find((p) => p.name === procedure)?.price ?? 100,
}))

export type FollowUpStatus = 'pending' | 'completed' | 'overdue'

export type FollowUp = {
  id: string
  patientId: string
  patientName: string
  reason: string
  dueDate: string
  dentistId: string
  status: FollowUpStatus
  channel: 'Call' | 'SMS' | 'Email'
}

const followSeed: [number, string, string, FollowUpStatus, FollowUp['channel']][] = [
  [3, 'Post root canal check — tooth 46', '2026-12-04', 'overdue', 'Call'],
  [7, 'Crown fit review', '2026-12-06', 'overdue', 'Call'],
  [2, 'Extraction healing check', '2026-12-09', 'pending', 'SMS'],
  [0, '6-month recall — scaling', '2026-12-09', 'pending', 'Email'],
  [14, 'Review OPG results', '2026-12-10', 'pending', 'Call'],
  [5, 'Whitening touch-up reminder', '2026-12-11', 'pending', 'SMS'],
  [19, 'Reschedule cancelled consult', '2026-12-12', 'pending', 'Call'],
  [11, 'Missed appointment — rebook filling', '2026-12-08', 'overdue', 'SMS'],
  [8, 'Orthodontic referral follow-up', '2026-12-15', 'pending', 'Email'],
  [1, 'Root canal session 3 booking', '2026-12-02', 'completed', 'Call'],
  [16, 'Sensitivity check after whitening', '2026-11-28', 'completed', 'SMS'],
]

export const followUps: FollowUp[] = followSeed.map(([pi, reason, dueDate, status, channel], i) => ({
  id: `F-${700 + i}`,
  patientId: patients[pi].id,
  patientName: patients[pi].name,
  reason,
  dueDate,
  dentistId: dentists[i % 3].id,
  status,
  channel,
}))

export type InvoiceStatus = 'paid' | 'pending' | 'overdue' | 'cancelled'

export type Invoice = {
  id: string
  patientId: string
  patientName: string
  date: string
  dueDate: string
  dentistId: string
  items: { description: string; tooth?: string; qty: number; unitPrice: number }[]
  discount: number
  payments: { id: string; date: string; amount: number; method: 'Cash' | 'Card' | 'Bank transfer' | 'Insurance' }[]
  status: InvoiceStatus
}

const invoiceSeed: [number, string[], number, number, InvoiceStatus][] = [
  [1, ['Root Canal', 'X-ray (OPG)'], 50, 400, 'pending'],
  [3, ['Root Canal', 'Crown'], 100, 1630, 'paid'],
  [6, ['Crown'], 0, 610, 'pending'],
  [7, ['Crown', 'Consultation'], 0, 1010, 'paid'],
  [0, ['Scaling & Polishing'], 0, 120, 'paid'],
  [11, ['Filling', 'Consultation'], 0, 0, 'overdue'],
  [2, ['Extraction', 'X-ray (OPG)'], 20, 275, 'paid'],
  [9, ['Consultation'], 0, 0, 'pending'],
  [8, ['Filling'], 0, 55, 'overdue'],
  [14, ['X-ray (OPG)', 'Consultation'], 0, 135, 'paid'],
  [19, ['Consultation'], 0, 0, 'cancelled'],
  [12, ['Teeth Whitening'], 40, 200, 'pending'],
  [13, ['Root Canal'], 0, 0, 'overdue'],
  [4, ['Filling', 'Filling'], 0, 300, 'paid'],
]

export const invoices: Invoice[] = invoiceSeed.map(([pi, items, discount, paid, status], i) => {
  const date = `2026-${i < 6 ? '12' : '11'}-${String(((i * 5) % 27) + 1).padStart(2, '0')}`
  return {
    id: `INV-2026-${String(142 - i).padStart(4, '0')}`,
    patientId: patients[pi].id,
    patientName: patients[pi].name,
    date,
    dueDate: date.replace(/-(\d\d)$/, (_, d) => `-${String(Math.min(Number(d) + 14, 28)).padStart(2, '0')}`),
    dentistId: dentists[i % 3].id,
    items: items.map((name, j) => ({
      description: name,
      tooth: name === 'Root Canal' || name === 'Crown' || name === 'Filling' || name === 'Extraction' ? String(16 + j * 10 + (i % 8)) : undefined,
      qty: 1,
      unitPrice: procedures.find((p) => p.name === name)?.price ?? 0,
    })),
    discount,
    payments:
      paid > 0
        ? [
            { id: `PAY-${900 + i}`, date, amount: Math.round(paid * 0.6), method: i % 2 ? 'Card' : 'Cash' },
            { id: `PAY-${950 + i}`, date, amount: paid - Math.round(paid * 0.6), method: i % 3 ? 'Insurance' : 'Bank transfer' },
          ].filter((p) => p.amount > 0)
        : [],
    status,
  }
})

export function invoiceTotals(inv: Invoice) {
  const subtotal = inv.items.reduce((s, it) => s + it.qty * it.unitPrice, 0)
  const total = Math.max(subtotal - inv.discount, 0)
  const paid = inv.payments.reduce((s, p) => s + p.amount, 0)
  return { subtotal, total, paid, due: inv.status === 'cancelled' ? 0 : Math.max(total - paid, 0) }
}

export type Prescription = {
  id: string
  patientId: string
  patientName: string
  dentistId: string
  date: string
  diagnosis: string
  medications: { name: string; dosage: string; frequency: string; duration: string; notes?: string }[]
  advice: string
}

export const prescriptions: Prescription[] = [
  {
    id: 'RX-2041',
    patientId: patients[1].id,
    patientName: patients[1].name,
    dentistId: 'd2',
    date: '2026-12-09',
    diagnosis: 'Irreversible pulpitis, tooth 36',
    medications: [
      { name: 'Amoxicillin 500mg', dosage: '1 capsule', frequency: '3× daily', duration: '5 days', notes: 'After meals' },
      { name: 'Ibuprofen 400mg', dosage: '1 tablet', frequency: 'Every 8 hours as needed', duration: '3 days' },
      { name: 'Chlorhexidine 0.12% mouthwash', dosage: '15 ml', frequency: '2× daily', duration: '7 days', notes: 'Do not eat for 30 min after' },
    ],
    advice: 'Avoid chewing on the treated side until the next session. Return if swelling increases.',
  },
  {
    id: 'RX-2040',
    patientId: patients[2].id,
    patientName: patients[2].name,
    dentistId: 'd1',
    date: '2026-12-08',
    diagnosis: 'Post-extraction care, tooth 38',
    medications: [
      { name: 'Paracetamol 500mg', dosage: '2 tablets', frequency: 'Every 6 hours as needed', duration: '3 days' },
      { name: 'Metronidazole 400mg', dosage: '1 tablet', frequency: '3× daily', duration: '5 days' },
    ],
    advice: 'Soft diet for 48 hours. No smoking or straws. Warm salt rinses from day 2.',
  },
  {
    id: 'RX-2039',
    patientId: patients[7].id,
    patientName: patients[7].name,
    dentistId: 'd3',
    date: '2026-12-08',
    diagnosis: 'Crown preparation sensitivity, tooth 16',
    medications: [{ name: 'Sensodyne Rapid Relief', dosage: 'Pea-sized', frequency: '2× daily', duration: '14 days' }],
    advice: 'Avoid very hot or cold food until the permanent crown is fitted.',
  },
  {
    id: 'RX-2038',
    patientId: patients[4].id,
    patientName: patients[4].name,
    dentistId: 'd1',
    date: '2026-12-03',
    diagnosis: 'Localized gingivitis',
    medications: [{ name: 'Chlorhexidine 0.12% mouthwash', dosage: '15 ml', frequency: '2× daily', duration: '10 days' }],
    advice: 'Floss daily. Review at next scaling appointment.',
  },
  {
    id: 'RX-2037',
    patientId: patients[13].id,
    patientName: patients[13].name,
    dentistId: 'd2',
    date: '2026-11-29',
    diagnosis: 'Periapical abscess, tooth 26',
    medications: [
      { name: 'Amoxicillin + Clavulanate 625mg', dosage: '1 tablet', frequency: '2× daily', duration: '7 days' },
      { name: 'Ibuprofen 400mg', dosage: '1 tablet', frequency: 'Every 8 hours as needed', duration: '5 days' },
    ],
    advice: 'Root canal treatment scheduled. Complete the full antibiotic course.',
  },
]

export type ConsentTemplate = {
  id: string
  name: string
  procedure: string
  updatedAt: string
  risks: string[]
  body: string
}

export const consentTemplates: ConsentTemplate[] = [
  {
    id: 'CT-1',
    name: 'Root Canal Treatment Consent',
    procedure: 'Root Canal',
    updatedAt: '2026-10-14',
    body: 'I authorize the dentist to perform root canal (endodontic) treatment on the tooth identified below. The procedure involves removing infected or inflamed pulp tissue, cleaning and shaping the canals, and sealing them.',
    risks: [
      'Post-operative discomfort or swelling for several days',
      'Instrument separation inside the canal',
      'Tooth fracture; a crown is usually recommended afterwards',
      'Possible need for retreatment or extraction if infection persists',
    ],
  },
  {
    id: 'CT-2',
    name: 'Tooth Extraction Consent',
    procedure: 'Extraction',
    updatedAt: '2026-09-02',
    body: 'I authorize the removal of the tooth or teeth identified below under local anaesthesia. Alternatives to extraction have been explained to me.',
    risks: ['Bleeding, swelling and bruising', 'Dry socket', 'Temporary or permanent numbness of lip, chin or tongue', 'Sinus involvement for upper molars'],
  },
  {
    id: 'CT-3',
    name: 'Crown & Bridge Consent',
    procedure: 'Crown',
    updatedAt: '2026-08-21',
    body: 'I consent to the preparation of my tooth or teeth for a crown or bridge. This requires removing tooth structure and wearing a temporary restoration until the final one is fitted.',
    risks: ['Tooth sensitivity', 'Need for root canal treatment if the nerve becomes inflamed', 'Temporary crown dislodgement', 'Shade differences from neighbouring teeth'],
  },
  {
    id: 'CT-4',
    name: 'Teeth Whitening Consent',
    procedure: 'Teeth Whitening',
    updatedAt: '2026-06-11',
    body: 'I consent to professional in-office whitening. Results vary and existing fillings or crowns will not change colour.',
    risks: ['Temporary sensitivity', 'Gum irritation', 'Uneven results on restored teeth'],
  },
]

export type SignedConsent = {
  id: string
  templateId: string
  templateName: string
  patientName: string
  tooth: string
  signedAt: string
  witness: string
}

export const signedConsents: SignedConsent[] = [
  { id: 'SC-881', templateId: 'CT-1', templateName: 'Root Canal Treatment Consent', patientName: patients[1].name, tooth: '36', signedAt: '2026-11-25', witness: 'Jessica Moore' },
  { id: 'SC-880', templateId: 'CT-2', templateName: 'Tooth Extraction Consent', patientName: patients[2].name, tooth: '38', signedAt: '2026-12-08', witness: 'Jessica Moore' },
  { id: 'SC-879', templateId: 'CT-3', templateName: 'Crown & Bridge Consent', patientName: patients[7].name, tooth: '16', signedAt: '2026-11-18', witness: 'Kevin Brooks' },
  { id: 'SC-878', templateId: 'CT-3', templateName: 'Crown & Bridge Consent', patientName: patients[6].name, tooth: '21', signedAt: '2026-11-30', witness: 'Jessica Moore' },
]

export type Expense = {
  id: string
  date: string
  category: 'Supplies' | 'Lab fees' | 'Rent' | 'Utilities' | 'Salaries' | 'Equipment' | 'Marketing'
  vendor: string
  description: string
  amount: number
  method: 'Card' | 'Bank transfer' | 'Cash'
  status: 'paid' | 'pending'
}

export const expenses: Expense[] = [
  { id: 'E-410', date: '2026-12-08', category: 'Lab fees', vendor: 'Precision Dental Lab', description: 'Zirconia crowns ×3', amount: 840, method: 'Bank transfer', status: 'pending' },
  { id: 'E-409', date: '2026-12-07', category: 'Supplies', vendor: 'DentSupply Co.', description: 'Composite resin, bonding agents', amount: 615, method: 'Card', status: 'paid' },
  { id: 'E-408', date: '2026-12-05', category: 'Utilities', vendor: 'Eastport Power', description: 'Electricity — November', amount: 412, method: 'Bank transfer', status: 'paid' },
  { id: 'E-407', date: '2026-12-01', category: 'Rent', vendor: 'Harbor Properties', description: 'Clinic rent — December', amount: 4200, method: 'Bank transfer', status: 'paid' },
  { id: 'E-406', date: '2026-11-30', category: 'Salaries', vendor: 'Payroll', description: 'Support staff — November', amount: 9800, method: 'Bank transfer', status: 'paid' },
  { id: 'E-405', date: '2026-11-27', category: 'Equipment', vendor: 'MedTech Services', description: 'Autoclave annual service', amount: 380, method: 'Card', status: 'paid' },
  { id: 'E-404', date: '2026-11-22', category: 'Marketing', vendor: 'LocalReach Ads', description: 'Search ads — November', amount: 250, method: 'Card', status: 'paid' },
  { id: 'E-403', date: '2026-11-18', category: 'Supplies', vendor: 'DentSupply Co.', description: 'Gloves, masks, bibs', amount: 290, method: 'Card', status: 'paid' },
  { id: 'E-402', date: '2026-11-12', category: 'Lab fees', vendor: 'Precision Dental Lab', description: 'PFM crown, night guard', amount: 520, method: 'Bank transfer', status: 'paid' },
  { id: 'E-401', date: '2026-11-04', category: 'Supplies', vendor: 'EndoPro', description: 'Rotary files, gutta-percha', amount: 465, method: 'Card', status: 'paid' },
]

export type InventoryItem = {
  id: string
  sku: string
  name: string
  category: 'Consumables' | 'Restorative' | 'Endodontic' | 'Anaesthetic' | 'PPE' | 'Instruments'
  unit: string
  stock: number
  reorderLevel: number
  supplier: string
  unitCost: number
  expiry?: string
}

export const inventory: InventoryItem[] = [
  { id: 'I-1', sku: 'ANS-LID-2', name: 'Lidocaine 2% cartridges', category: 'Anaesthetic', unit: 'box of 50', stock: 2, reorderLevel: 5, supplier: 'DentSupply Co.', unitCost: 48, expiry: '2027-06-30' },
  { id: 'I-2', sku: 'PPE-GLV-M', name: 'Nitrile gloves (M)', category: 'PPE', unit: 'box of 100', stock: 18, reorderLevel: 10, supplier: 'SafeHands', unitCost: 9 },
  { id: 'I-3', sku: 'RST-CMP-A2', name: 'Composite resin A2', category: 'Restorative', unit: 'syringe', stock: 3, reorderLevel: 6, supplier: 'DentSupply Co.', unitCost: 32, expiry: '2027-03-15' },
  { id: 'I-4', sku: 'END-FIL-25', name: 'Rotary files 25/.06', category: 'Endodontic', unit: 'pack of 6', stock: 0, reorderLevel: 4, supplier: 'EndoPro', unitCost: 54 },
  { id: 'I-5', sku: 'END-GP-25', name: 'Gutta-percha points', category: 'Endodontic', unit: 'box of 60', stock: 7, reorderLevel: 4, supplier: 'EndoPro', unitCost: 18 },
  { id: 'I-6', sku: 'CON-BIB', name: 'Patient bibs', category: 'Consumables', unit: 'pack of 500', stock: 4, reorderLevel: 2, supplier: 'SafeHands', unitCost: 22 },
  { id: 'I-7', sku: 'CON-SUC', name: 'Saliva ejectors', category: 'Consumables', unit: 'bag of 100', stock: 1, reorderLevel: 3, supplier: 'SafeHands', unitCost: 7 },
  { id: 'I-8', sku: 'RST-GIC', name: 'Glass ionomer cement', category: 'Restorative', unit: 'kit', stock: 5, reorderLevel: 2, supplier: 'DentSupply Co.', unitCost: 64, expiry: '2027-09-01' },
  { id: 'I-9', sku: 'PPE-MSK', name: 'Surgical masks', category: 'PPE', unit: 'box of 50', stock: 12, reorderLevel: 8, supplier: 'SafeHands', unitCost: 6 },
  { id: 'I-10', sku: 'INS-MIR', name: 'Mouth mirrors #4', category: 'Instruments', unit: 'each', stock: 26, reorderLevel: 10, supplier: 'MedTech Services', unitCost: 4 },
]

export function stockStatus(item: InventoryItem) {
  if (item.stock === 0) return 'out of stock'
  if (item.stock <= item.reorderLevel) return 'low stock'
  return 'in stock'
}

export type StaffMember = {
  id: string
  name: string
  email: string
  role: Role
  status: 'active' | 'invited' | 'deactivated'
  lastActive: string
}

export const staff: StaffMember[] = [
  { id: 'S-1', name: 'Dr. Sarah Chen', email: 'sarah.chen@brightsmile.dental', role: 'Owner', status: 'active', lastActive: 'Just now' },
  { id: 'S-2', name: 'Dr. Marcus Patel', email: 'marcus.patel@brightsmile.dental', role: 'Dentist', status: 'active', lastActive: '12 min ago' },
  { id: 'S-3', name: 'Dr. Elena Rossi', email: 'elena.rossi@brightsmile.dental', role: 'Dentist', status: 'active', lastActive: '1 hour ago' },
  { id: 'S-4', name: 'Jessica Moore', email: 'jessica.moore@brightsmile.dental', role: 'Receptionist', status: 'active', lastActive: '3 min ago' },
  { id: 'S-5', name: 'Kevin Brooks', email: 'kevin.brooks@brightsmile.dental', role: 'Receptionist', status: 'active', lastActive: 'Yesterday' },
  { id: 'S-6', name: 'Dr. Aisha Bello', email: 'aisha.bello@brightsmile.dental', role: 'Dentist', status: 'invited', lastActive: '—' },
  { id: 'S-7', name: 'Tom Riley', email: 'tom.riley@brightsmile.dental', role: 'Receptionist', status: 'deactivated', lastActive: 'Sep 30, 2026' },
]

export const monthlyFinance = [
  { month: 'Jul', revenue: 38200, expenses: 21400 },
  { month: 'Aug', revenue: 41750, expenses: 22900 },
  { month: 'Sep', revenue: 39900, expenses: 21800 },
  { month: 'Oct', revenue: 44600, expenses: 23500 },
  { month: 'Nov', revenue: 46100, expenses: 24200 },
  { month: 'Dec', revenue: 18950, expenses: 6467 },
]

export const dentistPerformance = [
  { dentistId: 'd1', appointments: 142, completed: 131, revenue: 48250, avgRating: 4.9, newPatients: 21 },
  { dentistId: 'd2', appointments: 98, completed: 92, revenue: 61400, avgRating: 4.8, newPatients: 9 },
  { dentistId: 'd3', appointments: 87, completed: 79, revenue: 52800, avgRating: 4.7, newPatients: 12 },
]

export const notifications = [
  { id: 'n1', title: 'Noah Bennett checked in', detail: 'Chair 2 · Root Canal', time: '5 min ago', unread: true },
  { id: 'n2', title: 'Low stock: Lidocaine 2%', detail: '2 boxes left, reorder level 5', time: '1 hour ago', unread: true },
  { id: 'n3', title: 'Payment received', detail: 'INV-2026-0139 · Amelia Hart', time: '2 hours ago', unread: true },
  { id: 'n4', title: 'Consent signed', detail: 'Tooth Extraction · Priya Nair', time: 'Yesterday', unread: false },
]

export type PatientFile = { id: string; name: string; type: 'OPG' | 'Periapical' | 'Bitewing' | 'Photo'; date: string; tooth?: string; size: string }

export const patientFiles: PatientFile[] = [
  { id: 'X-1', name: 'OPG_full_mouth.dcm', type: 'OPG', date: '2026-11-25', size: '4.2 MB' },
  { id: 'X-2', name: 'PA_tooth_36_pre.dcm', type: 'Periapical', date: '2026-11-25', tooth: '36', size: '1.1 MB' },
  { id: 'X-3', name: 'PA_tooth_36_working_length.dcm', type: 'Periapical', date: '2026-12-02', tooth: '36', size: '1.0 MB' },
  { id: 'X-4', name: 'Bitewing_left.dcm', type: 'Bitewing', date: '2026-06-14', size: '1.6 MB' },
]

export type ToothCondition = 'healthy' | 'filling' | 'crown' | 'root-canal' | 'missing' | 'planned' | 'decay'

export const dentalChart: Record<string, { condition: ToothCondition; note?: string }> = {
  '16': { condition: 'crown', note: 'Zirconia crown, Nov 2026' },
  '14': { condition: 'filling', note: 'Composite, occlusal' },
  '26': { condition: 'decay', note: 'Distal caries — monitor' },
  '36': { condition: 'root-canal', note: 'RCT in progress, session 2 of 3' },
  '38': { condition: 'missing', note: 'Extracted 2024' },
  '46': { condition: 'filling', note: 'Amalgam, MO' },
  '47': { condition: 'planned', note: 'Crown planned after RCT review' },
  '48': { condition: 'missing' },
  '11': { condition: 'healthy' },
}

// Platform admin

export type PlanName = 'Starter' | 'Growth' | 'Enterprise'

export const plans = [
  { id: 'pl-1', name: 'Starter' as PlanName, price: 79, limits: { staff: 5, patients: 1500, storageGb: 10, branches: 1 }, features: ['Appointments & billing', 'Patient records', 'Email reminders'], active: true },
  { id: 'pl-2', name: 'Growth' as PlanName, price: 199, limits: { staff: 20, patients: 10000, storageGb: 100, branches: 3 }, features: ['Everything in Starter', 'Inventory & expenses', 'SMS reminders', 'Advanced reports'], active: true },
  { id: 'pl-3', name: 'Enterprise' as PlanName, price: 499, limits: { staff: 100, patients: 100000, storageGb: 1000, branches: 20 }, features: ['Everything in Growth', 'Unlimited branches on request', 'SSO & audit logs', 'Priority support'], active: true },
]

export type PlatformClinic = {
  id: string
  name: string
  owner: string
  email: string
  city: string
  plan: PlanName
  status: 'active' | 'trial' | 'suspended' | 'expired'
  mrr: number
  expiry: string
  createdAt: string
  usage: { staff: number; patients: number; storageGb: number; branches: number }
}

export const platformClinics: PlatformClinic[] = [
  { id: 'c-101', name: 'Brightsmile Dental', owner: 'Dr. Sarah Chen', email: 'sarah.chen@brightsmile.dental', city: 'Eastport', plan: 'Growth', status: 'active', mrr: 199, expiry: '2027-03-01', createdAt: '2025-03-01', usage: { staff: 7, patients: 2840, storageGb: 38, branches: 3 } },
  { id: 'c-102', name: 'Pearl Family Dentistry', owner: 'Dr. James Okoro', email: 'james@pearlfamily.dental', city: 'Lakeview', plan: 'Starter', status: 'active', mrr: 79, expiry: '2026-12-14', createdAt: '2025-12-14', usage: { staff: 4, patients: 1320, storageGb: 8.6, branches: 1 } },
  { id: 'c-103', name: 'Northgate Dental Group', owner: 'Dr. Linda Hsu', email: 'linda@northgatedental.com', city: 'Northgate', plan: 'Enterprise', status: 'active', mrr: 499, expiry: '2027-08-20', createdAt: '2024-08-20', usage: { staff: 46, patients: 38200, storageGb: 412, branches: 7 } },
  { id: 'c-104', name: 'Smile Studio', owner: 'Dr. Tomas Varga', email: 'tomas@smilestudio.io', city: 'Eastport', plan: 'Growth', status: 'trial', mrr: 0, expiry: '2026-12-18', createdAt: '2026-11-18', usage: { staff: 6, patients: 410, storageGb: 3.2, branches: 1 } },
  { id: 'c-105', name: 'Cedar Dental Care', owner: 'Dr. Rachel Green', email: 'rachel@cedardental.care', city: 'Westbrook', plan: 'Starter', status: 'suspended', mrr: 0, expiry: '2026-11-30', createdAt: '2025-05-30', usage: { staff: 3, patients: 980, storageGb: 5.1, branches: 1 } },
  { id: 'c-106', name: 'Harbor Orthodontics', owner: 'Dr. Felix Brandt', email: 'felix@harborortho.com', city: 'Eastport', plan: 'Growth', status: 'active', mrr: 199, expiry: '2026-12-21', createdAt: '2025-12-21', usage: { staff: 12, patients: 6400, storageGb: 71, branches: 2 } },
  { id: 'c-107', name: 'Gentle Touch Dental', owner: 'Dr. Mei Lin', email: 'mei@gentletouch.dental', city: 'Southport', plan: 'Starter', status: 'expired', mrr: 0, expiry: '2026-10-31', createdAt: '2025-10-31', usage: { staff: 2, patients: 640, storageGb: 2.4, branches: 1 } },
  { id: 'c-108', name: 'Summit Dental Partners', owner: 'Dr. Owen Price', email: 'owen@summitdental.co', city: 'Highland', plan: 'Enterprise', status: 'active', mrr: 499, expiry: '2027-05-11', createdAt: '2025-05-11', usage: { staff: 31, patients: 22100, storageGb: 268, branches: 5 } },
  { id: 'c-109', name: 'Riverbend Dental', owner: 'Dr. Ana Costa', email: 'ana@riverbend.dental', city: 'Riverbend', plan: 'Growth', status: 'active', mrr: 199, expiry: '2027-01-04', createdAt: '2026-01-04', usage: { staff: 18, patients: 9100, storageGb: 92, branches: 3 } },
  { id: 'c-110', name: 'Clearview Dental', owner: 'Dr. Paul Mercer', email: 'paul@clearview.dental', city: 'Lakeview', plan: 'Starter', status: 'trial', mrr: 0, expiry: '2026-12-26', createdAt: '2026-11-26', usage: { staff: 2, patients: 120, storageGb: 0.6, branches: 1 } },
]

export const mrrHistory = [
  { month: 'Jul', mrr: 1310 },
  { month: 'Aug', mrr: 1430 },
  { month: 'Sep', mrr: 1510 },
  { month: 'Oct', mrr: 1590 },
  { month: 'Nov', mrr: 1750 },
  { month: 'Dec', mrr: 1674 },
]

export const supportLogs = [
  { id: 'SL-311', admin: 'Maya Torres', clinic: 'Brightsmile Dental', reason: 'Owner reported invoice totals not matching payments on INV-2026-0131.', startedAt: '2026-12-08 14:12', duration: '18 min', actions: 4 },
  { id: 'SL-310', admin: 'Daniel Wu', clinic: 'Harbor Orthodontics', reason: 'Assist with importing patient list from previous system.', startedAt: '2026-12-07 10:40', duration: '42 min', actions: 12 },
  { id: 'SL-309', admin: 'Maya Torres', clinic: 'Smile Studio', reason: 'Trial onboarding — configure clinic profile and staff roles.', startedAt: '2026-12-03 16:05', duration: '25 min', actions: 7 },
  { id: 'SL-308', admin: 'Daniel Wu', clinic: 'Northgate Dental Group', reason: 'Investigate SMS reminders not sending for Riverside branch.', startedAt: '2026-11-29 09:18', duration: '11 min', actions: 2 },
  { id: 'SL-307', admin: 'Maya Torres', clinic: 'Cedar Dental Care', reason: 'Export data before suspension at owner request.', startedAt: '2026-11-28 11:50', duration: '9 min', actions: 1 },
]
