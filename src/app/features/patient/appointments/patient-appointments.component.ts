import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { DoctorService } from '../../../core/services/doctor.service';
import { Appointment } from '../../../core/models/appointment.model';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-patient-appointments',
  standalone: true,
  imports: [CommonModule, RouterLink, DateFormatPipe, ConfirmDialogComponent, LoadingSpinnerComponent],
  templateUrl: './patient-appointments.component.html',
  styleUrls: ['./patient-appointments.component.scss']
})
export class PatientAppointmentsComponent implements OnInit {
  private authService = inject(AuthService);
  private appointmentService = inject(AppointmentService);
  private doctorService = inject(DoctorService);

  user = this.authService.getCurrentUser()!;
  appointments: any[] = [];
  loading = true;
  activeTab: 'upcoming' | 'past' | 'all' = 'upcoming';
  showConfirm = false;
  selectedId = '';
  successMsg = '';

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.appointmentService.getPatientAppointments(this.user.id).subscribe({
      next: appts => {
        this.doctorService.getAllDoctors().subscribe(docs => {
          this.appointments = appts.map(a => ({
            ...a,
            doctorName: docs.find(d => d.id === a.doctorId)?.name || 'Unknown',
            doctorSpec: docs.find(d => d.id === a.doctorId)?.specialization || ''
          }));
          this.loading = false;
        });
      },
      error: () => this.loading = false
    });
  }

  get filtered() {
    const today = new Date().toISOString().split('T')[0];
    if (this.activeTab === 'upcoming') return this.appointments.filter(a => a.date >= today && a.status !== 'cancelled');
    if (this.activeTab === 'past') return this.appointments.filter(a => a.date < today || a.status === 'completed' || a.status === 'cancelled');
    return this.appointments;
  }

  confirmCancel(id: string) { this.selectedId = id; this.showConfirm = true; }

  doCancel() {
    this.showConfirm = false;
    this.appointmentService.cancelAppointment(this.selectedId).subscribe(() => {
      this.successMsg = 'Appointment cancelled successfully.';
      this.load();
      setTimeout(() => this.successMsg = '', 3000);
    });
  }

  getStatusClass(status: string) {
    const map: Record<string, string> = { pending: 'badge-pending', confirmed: 'badge-confirmed', completed: 'badge-completed', cancelled: 'badge-cancelled' };
    return 'badge ' + (map[status] || '');
  }
}
