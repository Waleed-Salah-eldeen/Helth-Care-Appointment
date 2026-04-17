import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DoctorService } from '../../../core/services/doctor.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { StatusBadgePipe } from '../../../shared/pipes/status-badge.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, DateFormatPipe, StatusBadgePipe, LoadingSpinnerComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  private doctorService = inject(DoctorService);
  private appointmentService = inject(AppointmentService);

  loading = true;
  stats = { doctors: 0, patients: 0, appointments: 0, pending: 0, confirmed: 0, completed: 0, cancelled: 0 };
  recentAppointments: any[] = [];
  doctors: any[] = [];
  patients: any[] = [];

  ngOnInit() {
    forkJoin({
      doctors: this.doctorService.getAllDoctors(),
      patients: this.doctorService.getAllPatients(),
      appointments: this.appointmentService.getAllAppointments()
    }).subscribe({
      next: ({ doctors, patients, appointments }) => {
        this.doctors = doctors;
        this.patients = patients;
        this.stats = {
          doctors: doctors.length,
          patients: patients.length,
          appointments: appointments.length,
          pending: appointments.filter((a: any) => a.status === 'pending').length,
          confirmed: appointments.filter((a: any) => a.status === 'confirmed').length,
          completed: appointments.filter((a: any) => a.status === 'completed').length,
          cancelled: appointments.filter((a: any) => a.status === 'cancelled').length
        };
        this.recentAppointments = appointments
          .sort((a: any, b: any) => b.createdAt.localeCompare(a.createdAt))
          .slice(0, 6)
          .map((a: any) => ({
            ...a,
            patientName: patients.find((p: any) => p.id === a.patientId)?.name || 'Unknown',
            doctorName: doctors.find((d: any) => d.id === a.doctorId)?.name || 'Unknown'
          }));
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }
}
