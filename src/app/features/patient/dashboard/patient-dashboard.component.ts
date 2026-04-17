import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { DoctorService } from '../../../core/services/doctor.service';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, DateFormatPipe, LoadingSpinnerComponent],
  templateUrl: './patient-dashboard.component.html',
  styleUrls: ['./patient-dashboard.component.scss']
})
export class PatientDashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private appointmentService = inject(AppointmentService);
  private doctorService = inject(DoctorService);

  user = this.authService.getCurrentUser()!;
  appointments: any[] = [];
  doctors: any[] = [];
  loading = true;

  upcoming: any[] = [];
  past: any[] = [];

  ngOnInit() {
    this.appointmentService.getPatientAppointments(this.user.id).subscribe({
      next: appts => {
        this.appointments = appts;
        const today = new Date().toISOString().split('T')[0];
        this.upcoming = appts.filter(a => a.date >= today && a.status !== 'cancelled').slice(0, 3);
        this.past = appts.filter(a => a.date < today || a.status === 'completed').slice(0, 3);

      
        this.doctorService.getAllDoctors().subscribe(docs => {
          this.doctors = docs;
          this.upcoming = this.upcoming.map(a => ({
            ...a, doctorName: docs.find(d => d.id === a.doctorId)?.name || 'Unknown',
            doctorSpec: docs.find(d => d.id === a.doctorId)?.specialization || ''
          }));
          this.loading = false;
        });
      },
      error: () => this.loading = false
    });
  }

  get stats() {
    return {
      total: this.appointments.length,
      upcoming: this.appointments.filter(a => a.status === 'pending' || a.status === 'confirmed').length,
      completed: this.appointments.filter(a => a.status === 'completed').length,
      cancelled: this.appointments.filter(a => a.status === 'cancelled').length
    };
  }
}
