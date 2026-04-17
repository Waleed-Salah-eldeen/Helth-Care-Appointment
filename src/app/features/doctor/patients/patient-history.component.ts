import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { PrescriptionService } from '../../../core/services/prescription.service';
import { DoctorService } from '../../../core/services/doctor.service';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { StatusBadgePipe } from '../../../shared/pipes/status-badge.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-patient-history',
  standalone: true,
  imports: [CommonModule, RouterLink, DateFormatPipe, StatusBadgePipe, LoadingSpinnerComponent],
  templateUrl: './patient-history.component.html',
  styleUrls: ['./patient-history.component.scss']
})
export class PatientHistoryComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private doctorService = inject(DoctorService);
  private appointmentService = inject(AppointmentService);
  private prescriptionService = inject(PrescriptionService);

  patientId = '';
  patient: any = null;
  appointments: any[] = [];
  records: any[] = [];
  prescriptions: any[] = [];
  loading = true;
  activeTab: 'appointments' | 'records' | 'prescriptions' = 'appointments';

  ngOnInit() {
    this.patientId = this.route.snapshot.paramMap.get('id')!;
    this.doctorService.getPatientById(this.patientId).subscribe(p => {
      this.patient = p;
    });
    this.appointmentService.getPatientAppointments(this.patientId).subscribe(appts => {
      this.appointments = appts;
    });
    this.prescriptionService.getPatientMedicalRecords(this.patientId).subscribe(recs => {
      this.records = recs;
    });
    this.prescriptionService.getPatientPrescriptions(this.patientId).subscribe(prescs => {
      this.prescriptions = prescs;
      this.loading = false;
    });
  }
}
