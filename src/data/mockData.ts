import { VitalRecord, RiskLevel } from '../types';

export const predictMaternalRisk = (vitals: Partial<VitalRecord>): RiskLevel => {
  const { systolicBP, diastolicBP, glucoseLevel, bodyTemp, heartRate, spO2 } = vitals;
  
  // Rule-based logic for demo (Normal ranges for pregnancy)
  // Systolic: 110-120, Diastolic: 70-80
  // Heart Rate: 60-100
  // Glucose: < 140 (post-meal)
  // Temp: 36.5-37.5 C
  // SpO2: 95-100%

  const isHighRisk = 
    (systolicBP && (systolicBP > 140 || systolicBP < 90)) ||
    (diastolicBP && (diastolicBP > 90 || diastolicBP < 60)) ||
    (heartRate && (heartRate > 110 || heartRate < 60)) ||
    (glucoseLevel && (glucoseLevel > 180 || glucoseLevel < 70)) ||
    (bodyTemp && (bodyTemp > 38 || bodyTemp < 35.5)) ||
    (spO2 && spO2 < 94);

  return isHighRisk ? 'High Risk' : 'Low Risk';
};

export const INITIAL_VITALS: VitalRecord[] = [
  {
    id: '1',
    patientId: 'p1',
    timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
    age: 28,
    systolicBP: 115,
    diastolicBP: 75,
    heartRate: 72,
    glucoseLevel: 110,
    bodyTemp: 36.8,
    spO2: 98,
    riskLevel: 'Low Risk'
  },
  {
    id: '2',
    patientId: 'p1',
    timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
    age: 28,
    systolicBP: 120,
    diastolicBP: 80,
    heartRate: 78,
    glucoseLevel: 130,
    bodyTemp: 37.0,
    spO2: 99,
    riskLevel: 'Low Risk'
  },
  {
    id: '3',
    patientId: 'p1',
    timestamp: new Date(Date.now() - 86400000 * 1).toISOString(),
    age: 28,
    systolicBP: 135,
    diastolicBP: 88,
    heartRate: 85,
    glucoseLevel: 145,
    bodyTemp: 37.2,
    spO2: 97,
    riskLevel: 'Low Risk'
  }
];
