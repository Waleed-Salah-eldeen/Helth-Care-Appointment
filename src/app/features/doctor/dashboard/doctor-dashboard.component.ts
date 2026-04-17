import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { DoctorService } from '../../../core/services/doctor.service';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { StatusBadgePipe } from '../../../shared/pipes/status-badge.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, DateFormatPipe, StatusBadgePipe, LoadingSpinnerComponent],
  templateUrl: './doctor-dashboard.component.html',
  styleUrls: ['./doctor-dashboard.component.scss']
})
export class DoctorDashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private appointmentService = inject(AppointmentService);
  private doctorService = inject(DoctorService);

  user = this.authService.getCurrentUser()!;
  appointments: any[] = [];
  patients: any[] = [];
  loading = true;
  today = new Date().toISOString().split('T')[0];

  todayAppointments: any[] = [];
  upcomingAppointments: any[] = [];
  pendingCount = 0;

  ngOnInit() {
    this.appointmentService.getDoctorAppointments(this.user.id).subscribe({
      next: appts => {
        this.pendingCount = appts.filter(a => a.status === 'pending').length;
        const todayRaw = appts.filter(a => a.date === this.today);
        const upcomingRaw = appts
          .filter(a => a.date > this.today && a.status !== 'cancelled')
          .sort((a, b) => a.date.localeCompare(b.date))
          .slice(0, 5);

        this.doctorService.getAllPatients().subscribe(pts => {
          this.patients = pts;

          // Enrich ALL appointments with patient names for the pending panel
          this.appointments = appts.map(a => ({
            ...a,
            patientName: pts.find((p: any) => p.id === a.patientId)?.name || 'Unknown'
          }));

          this.todayAppointments = todayRaw.map(a => ({
            ...a,
            patientName: pts.find((p: any) => p.id === a.patientId)?.name || 'Unknown'
          }));

          this.upcomingAppointments = upcomingRaw.map(a => ({
            ...a,
            patientName: pts.find((p: any) => p.id === a.patientId)?.name || 'Unknown'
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
      today: this.todayAppointments.length,
      pending: this.pendingCount,
      completed: this.appointments.filter(a => a.status === 'completed').length
    };
  }

  acceptAppointment(id: string) {
    const appt = this.appointments.find(a => a.id === id);
    if (!appt) return;
    this.appointmentService.updateAppointment(id, { ...appt, status: 'confirmed' }).subscribe(() => {
      this.ngOnInit();
    });
  }

  rejectAppointment(id: string) {
    const appt = this.appointments.find(a => a.id === id);
    if (!appt) return;
    this.appointmentService.updateAppointment(id, { ...appt, status: 'cancelled' }).subscribe(() => {
      this.ngOnInit();
    });
  }
}
