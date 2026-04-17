import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Doctor } from '../models/doctor.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DoctorService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getAllDoctors(filters?: { specialization?: string; name?: string }): Observable<Doctor[]> {
    let params = new HttpParams().set('role', 'doctor');
    if (filters?.specialization) {
      params = params.set('specialization', filters.specialization);
    }
    if (filters?.name) {
      params = params.set('name_like', filters.name);
    }
    return this.http.get<Doctor[]>(`${this.apiUrl}/users`, { params });
  }

  getDoctorById(id: string): Observable<Doctor> {
    return this.http.get<Doctor>(`${this.apiUrl}/users/${id}`);
  }

  updateDoctor(id: string, data: Partial<Doctor>): Observable<Doctor> {
    return this.http.put<Doctor>(`${this.apiUrl}/users/${id}`, data);
  }

  deleteDoctor(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/users/${id}`);
  }

  createDoctor(data: Partial<Doctor>): Observable<Doctor> {
    return this.http.post<Doctor>(`${this.apiUrl}/users`, {
      ...data,
      role: 'doctor',
      rating: 0,
      reviewCount: 0,
      availableSlots: [],
      createdAt: new Date().toISOString().split('T')[0]
    });
  }

  getAllPatients(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/users?role=patient`);
  }

  getPatientById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/users/${id}`);
  }
}
