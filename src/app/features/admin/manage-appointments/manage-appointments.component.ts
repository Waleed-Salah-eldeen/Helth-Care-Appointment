import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppointmentService } from '../../../core/services/appointment.service';
import { DoctorService } from '../../../core/services/doctor.service';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { StatusBadgePipe } from '../../../shared/pipes/status-badge.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-manage-appointments',
  standalone: true,
  imports: [CommonModule, FormsModule, DateFormatPipe, StatusBadgePipe, LoadingSpinnerComponent, ConfirmDialogComponent],
  templateUrl: './manage-appointments.component.html',
  styleUrls: ['./manage-appointments.component.scss']
})
export class ManageAppointmentsComponent implements OnInit {
  private appointmentService = inject(AppointmentService);
  private doctorService = inject(DoctorService);

  appointments: any[] = [];
  filtered: any[] = [];
  loading = true;
  filterStatus = 'all';
  filterDate = '';
  searchText = '';
  showConfirm = false;
  deleteId = '';
  success = '';

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.doctorService.getAllDoctors().subscribe(doctors => {
      this.doctorService.getAllPatients().subscribe(patients => {
        this.appointmentService.getAllAppointments().subscribe({
          next: appts => {
            this.appointments = appts.map(a => ({
              ...a,
              patientName: patients.find((p: any) => p.id === a.patientId)?.name || 'Unknown',
              doctorName: doctors.find((d: any) => d.id === a.doctorId)?.name || 'Unknown',
              doctorSpec: doctors.find((d: any) => d.id === a.doctorId)?.specialization || ''
            }));
            this.applyFilter();
            this.loading = false;
          },
          error: () => this.loading = false
        });
      });
    });
  }

  applyFilter() {
    this.filtered = this.appointments.filter(a => {
      const matchStatus = this.filterStatus === 'all' || a.status === this.filterStatus;
      const matchDate = !this.filterDate || a.date === this.filterDate;
      const matchSearch = !this.searchText ||
        a.patientName.toLowerCase().includes(this.searchText.toLowerCase()) ||
        a.doctorName.toLowerCase().includes(this.searchText.toLowerCase());
      return matchStatus && matchDate && matchSearch;
    });
  }

  confirmDelete(id: string) { this.deleteId = id; this.showConfirm = true; }

  onDeleteConfirmed() {
    this.showConfirm = false;
    this.appointmentService.cancelAppointment(this.deleteId).subscribe(() => {
      this.success = 'Appointment deleted.';
      this.load();
    });
  }

  clearFilters() {
    this.filterStatus = 'all'; this.filterDate = ''; this.searchText = '';
    this.applyFilter();
  }
}
