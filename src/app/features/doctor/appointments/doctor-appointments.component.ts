import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { DoctorService } from '../../../core/services/doctor.service';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { StatusBadgePipe } from '../../../shared/pipes/status-badge.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-doctor-appointments',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, DateFormatPipe, StatusBadgePipe, LoadingSpinnerComponent, ConfirmDialogComponent],
  templateUrl: './doctor-appointments.component.html',
  styleUrls: ['./doctor-appointments.component.scss']
})
export class DoctorAppointmentsComponent implements OnInit {
  private authService = inject(AuthService);
  private appointmentService = inject(AppointmentService);
  private doctorService = inject(DoctorService);

  user = this.authService.getCurrentUser()!;
  appointments: any[] = [];
  filtered: any[] = [];
  loading = true;
  filterStatus = 'all';
  filterDate = '';

  showConfirm = false;
  confirmId = '';
  confirmAction: 'accept' | 'reject' | 'complete' = 'accept';

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.appointmentService.getDoctorAppointments(this.user.id).subscribe({
      next: appts => {
        this.doctorService.getAllPatients().subscribe(pts => {
          this.appointments = appts.map(a => ({
            ...a,
            patientName: pts.find((p: any) => p.id === a.patientId)?.name || 'Unknown',
            patientPhone: pts.find((p: any) => p.id === a.patientId)?.phone || ''
          }));
          this.applyFilter();
          this.loading = false;
        });
      },
      error: () => this.loading = false
    });
  }

  applyFilter() {
    this.filtered = this.appointments.filter(a => {
      const matchStatus = this.filterStatus === 'all' || a.status === this.filterStatus;
      const matchDate = !this.filterDate || a.date === this.filterDate;
      return matchStatus && matchDate;
    });
  }

  openConfirm(id: string, action: 'accept' | 'reject' | 'complete') {
    this.confirmId = id;
    this.confirmAction = action;
    this.showConfirm = true;
  }

  onConfirmed() {
    this.showConfirm = false;
    const appt = this.appointments.find(a => a.id === this.confirmId);
    if (!appt) return;
    const statusMap = { accept: 'confirmed', reject: 'cancelled', complete: 'completed' };
    const newStatus = statusMap[this.confirmAction] as any;
    this.appointmentService.updateAppointment(this.confirmId, { ...appt, status: newStatus }).subscribe(() => this.load());
  }

  getConfirmMessage() {
    const msgs = {
      accept: 'Accept this appointment and confirm it?',
      reject: 'Reject and cancel this appointment?',
      complete: 'Mark this appointment as completed?'
    };
    return msgs[this.confirmAction];
  }

  getConfirmTitle() {
    return { accept: 'Accept Appointment', reject: 'Reject Appointment', complete: 'Complete Appointment' }[this.confirmAction];
  }

  clearFilters() { this.filterStatus = 'all'; this.filterDate = ''; this.applyFilter(); }
}
