import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DoctorService } from '../../../core/services/doctor.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { SearchPipe } from '../../../shared/pipes/search.pipe';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';

@Component({
  selector: 'app-manage-patients',
  standalone: true,
  imports: [CommonModule, FormsModule, LoadingSpinnerComponent, SearchPipe, DateFormatPipe],
  templateUrl: './manage-patients.component.html',
  styleUrls: ['./manage-patients.component.scss']
})
export class ManagePatientsComponent implements OnInit {
  private doctorService = inject(DoctorService);
  private appointmentService = inject(AppointmentService);

  patients: any[] = [];
  appointments: any[] = [];
  loading = true;
  searchText = '';
  selectedPatient: any = null;
  patientAppointments: any[] = [];

  ngOnInit() {
    this.doctorService.getAllPatients().subscribe({
      next: pts => {
        this.patients = pts;
        this.appointmentService.getAllAppointments().subscribe(appts => {
          this.appointments = appts;
          this.loading = false;
        });
      },
      error: () => this.loading = false
    });
  }

  viewPatient(patient: any) {
    this.selectedPatient = patient;
    this.patientAppointments = this.appointments.filter(a => a.patientId === patient.id);
  }

  getAppointmentCount(patientId: string): number {
    return this.appointments.filter(a => a.patientId === patientId).length;
  }
}
