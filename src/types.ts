export interface Appointment {
  id: number;
  patient_name: string;
  doctor_type: string;
  appointment_date: string;
  appointment_time: string;
  created_at: string;
}

export const DOCTOR_TYPES = [
  "Clínico Geral",
  "Cardiologia",
  "Dermatologia",
  "Pediatria",
  "Ginecologia",
  "Ortopedia",
  "Oftalmologia",
  "Psiquiatria",
  "Nutrição"
];
