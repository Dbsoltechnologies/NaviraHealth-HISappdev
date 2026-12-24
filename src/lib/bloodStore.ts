export type BloodGroup = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";
export type RequestStatus = "Pending" | "Reserved" | "Issued";
export type RequestFilter = "All" | RequestStatus;

export interface InventoryItem {
  group: BloodGroup;
  units: number;
  minStock: number;
  expiringSoon: number;
}

export interface BloodRequest {
  id: string;
  patient: string;
  mrn: string;
  group: BloodGroup;
  units: number;
  department: string;
  status: RequestStatus;
  requestedAt: string;
}

export interface AlertItem {
  id: string;
  title: string;
  meta: string;
  tone: "warning" | "danger" | "info";
}

export const initialInventory: InventoryItem[] = [
  { group: "A+", units: 24, minStock: 10, expiringSoon: 2 },
  { group: "A-", units: 6, minStock: 8, expiringSoon: 1 },
  { group: "B+", units: 18, minStock: 10, expiringSoon: 3 },
  { group: "B-", units: 4, minStock: 6, expiringSoon: 0 },
  { group: "AB+", units: 11, minStock: 6, expiringSoon: 1 },
  { group: "AB-", units: 3, minStock: 5, expiringSoon: 0 },
  { group: "O+", units: 32, minStock: 12, expiringSoon: 4 },
  { group: "O-", units: 9, minStock: 8, expiringSoon: 1 },
];

export const initialRequests: BloodRequest[] = [
  {
    id: "BR-1042",
    patient: "Aarav Sharma",
    mrn: "MRN-24502",
    group: "O+",
    units: 2,
    department: "Surgery",
    status: "Pending",
    requestedAt: "09:15",
  },
  {
    id: "BR-1041",
    patient: "Meera Iyer",
    mrn: "MRN-24503",
    group: "B+",
    units: 1,
    department: "General Medicine",
    status: "Pending",
    requestedAt: "08:40",
  },
  {
    id: "BR-1040",
    patient: "Rohan Verma",
    mrn: "MRN-24504",
    group: "A-",
    units: 2,
    department: "Orthopaedics",
    status: "Reserved",
    requestedAt: "08:05",
  },
  {
    id: "BR-1039",
    patient: "Fatima Khan",
    mrn: "MRN-24505",
    group: "O-",
    units: 1,
    department: "Emergency",
    status: "Issued",
    requestedAt: "07:30",
  },
];

export const requestFilters: RequestFilter[] = ["All", "Pending", "Reserved", "Issued"];

export const statusClass: Record<RequestStatus, string> = {
  Pending: "bb-chip bb-chip-pending",
  Reserved: "bb-chip bb-chip-reserved",
  Issued: "bb-chip bb-chip-issued",
};
