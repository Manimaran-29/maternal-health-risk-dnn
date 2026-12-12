export type RiskLevel = 'Low Risk' | 'High Risk';

export interface VitalRecord {
  id: string;
  patientId: string;
  timestamp: string;
  age: number;
  systolicBP: number;
  diastolicBP: number;
  heartRate: number;
  glucoseLevel: number;
  bodyTemp: number;
  spO2: number;
  riskLevel: RiskLevel;
  notes?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'Pending' | 'Approved' | 'Completed' | 'Cancelled';
  type: 'Routine Checkup' | 'Emergency' | 'Consultation';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Patient' | 'Hospital';
  avatar?: string;
  // Patient specific
  age?: number;
  bloodType?: string;
  emergencyContact?: string;
  hospitalName?: string;
  phone?: string;
  medicalNotes?: string;
}
