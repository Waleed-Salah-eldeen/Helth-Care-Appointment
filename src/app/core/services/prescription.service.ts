import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Prescription, MedicalRecord } from '../models/prescription.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PrescriptionService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getPatientPrescriptions(patientId: string): Observable<Prescription[]> {
    return this.http.get<Prescription[]>(`${this.apiUrl}/prescriptions?patientId=${patientId}`);
  }

  getDoctorPrescriptions(doctorId: string): Observable<Prescription[]> {
    return this.http.get<Prescription[]>(`${this.apiUrl}/prescriptions?doctorId=${doctorId}`);
  }

  getAppointmentPrescription(appointmentId: string): Observable<Prescription[]> {
    return this.http.get<Prescription[]>(`${this.apiUrl}/prescriptions?appointmentId=${appointmentId}`);
  }

  createPrescription(data: Partial<Prescription>): Observable<Prescription> {
    return this.http.post<Prescription>(`${this.apiUrl}/prescriptions`, {
      ...data,
      createdAt: new Date().toISOString().split('T')[0]
    });
  }

  getPatientMedicalRecords(patientId: string): Observable<MedicalRecord[]> {
    return this.http.get<MedicalRecord[]>(`${this.apiUrl}/medicalRecords?patientId=${patientId}`);
  }

  createMedicalRecord(data: Partial<MedicalRecord>): Observable<MedicalRecord> {
    return this.http.post<MedicalRecord>(`${this.apiUrl}/medicalRecords`, {
      ...data,
      date: new Date().toISOString().split('T')[0]
    });
  }
}
