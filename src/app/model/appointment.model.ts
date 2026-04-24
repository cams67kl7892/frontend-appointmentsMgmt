import { Dentist } from "./dentist.model";
import { Patient } from "./patient.model";
import { Surgery } from "./surgery.model";

export interface Appointment {
    appointmentId: number;
    appointmentDate: string;   // ISO date string (e.g. 2026-04-23)
    appointmentTime: string;   // "10:30"
    surgery: Surgery;
    dentist: Dentist;
    patient: Patient;
}