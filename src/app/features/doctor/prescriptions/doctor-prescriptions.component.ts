import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { PrescriptionService } from '../../../core/services/prescription.service';
import { DoctorService } from '../../../core/services/doctor.service';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-doctor-prescriptions',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DateFormatPipe, LoadingSpinnerComponent],
  templateUrl: './doctor-prescriptions.component.html',
  styleUrls: ['./doctor-prescriptions.component.scss']
})
export class DoctorPrescriptionsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private appointmentService = inject(AppointmentService);
  private prescriptionService = inject(PrescriptionService);
  private doctorService = inject(DoctorService);

  user = this.authService.getCurrentUser()!;
  prescriptions: any[] = [];
  completedAppointments: any[] = [];
  patients: any[] = [];
  loading = true;
  showForm = false;
  saving = false;
  success = '';
  error = '';

  form = this.fb.group({
    appointmentId: ['', Validators.required],
    patientId: ['', Validators.required],
    diagnosis: ['', Validators.required],
    notes: [''],
    medications: this.fb.array([this.createMedication()])
  });

  get medications() { return this.form.get('medications') as FormArray; }

  createMedication() {
    return this.fb.group({
      name: ['', Validators.required],
      dosage: ['', Validators.required],
      frequency: ['', Validators.required],
      duration: ['', Validators.required]
    });
  }

  addMedication() { this.medications.push(this.createMedication()); }
  removeMedication(i: number) { if (this.medications.length > 1) this.medications.removeAt(i); }

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.doctorService.getAllPatients().subscribe(pts => {
      this.patients = pts;
      this.appointmentService.getDoctorAppointments(this.user.id).subscribe(appts => {
        this.completedAppointments = appts
          .filter(a => a.status === 'confirmed' || a.status === 'completed')
          .map(a => ({
            ...a, patientName: pts.find((p: any) => p.id === a.patientId)?.name || 'Unknown'
          }));
        this.prescriptionService.getDoctorPrescriptions(this.user.id).subscribe(prescs => {
          this.prescriptions = prescs.map(p => ({
            ...p, patientName: pts.find((pt: any) => pt.id === p.patientId)?.name || 'Unknown'
          }));
          this.loading = false;
        });
      });
    });
  }

  onAppointmentSelect() {
    const apptId = this.form.get('appointmentId')?.value;
    const appt = this.completedAppointments.find(a => a.id === apptId);
    if (appt) this.form.patchValue({ patientId: appt.patientId });
  }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.saving = true;
    this.error = '';
    const data = { ...this.form.value, doctorId: this.user.id };
    this.prescriptionService.createPrescription(data as any).subscribe({
      next: () => {
        this.saving = false;
        this.success = 'Prescription created successfully!';
        this.showForm = false;
        this.form.reset();
        this.medications.clear();
        this.medications.push(this.createMedication());
        this.load();
      },
      error: () => { this.saving = false; this.error = 'Failed to create prescription.'; }
    });
  }

  getPatientName(id: string) { return this.patients.find(p => p.id === id)?.name || 'Unknown'; }
}
