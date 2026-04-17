import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { PrescriptionService } from '../../../core/services/prescription.service';
import { DoctorService } from '../../../core/services/doctor.service';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-medical-records',
  standalone: true,
  imports: [CommonModule, DateFormatPipe, LoadingSpinnerComponent],
  templateUrl: './medical-records.component.html',
  styleUrls: ['./medical-records.component.scss']
})
export class MedicalRecordsComponent implements OnInit {
  private authService = inject(AuthService);
  private prescriptionService = inject(PrescriptionService);
  private doctorService = inject(DoctorService);

  user = this.authService.getCurrentUser()!;
  records: any[] = [];
  prescriptions: any[] = [];
  loading = true;
  activeTab: 'records' | 'prescriptions' = 'records';

  ngOnInit() {
    this.doctorService.getAllDoctors().subscribe(docs => {
      this.prescriptionService.getPatientMedicalRecords(this.user.id).subscribe(recs => {
        this.records = recs.map(r => ({
          ...r, doctorName: docs.find(d => d.id === r.doctorId)?.name || 'Unknown',
          doctorSpec: docs.find(d => d.id === r.doctorId)?.specialization || ''
        }));
      });
      this.prescriptionService.getPatientPrescriptions(this.user.id).subscribe(prescs => {
        this.prescriptions = prescs.map(p => ({
          ...p, doctorName: docs.find(d => d.id === p.doctorId)?.name || 'Unknown'
        }));
        this.loading = false;
      });
    });
  }
}
