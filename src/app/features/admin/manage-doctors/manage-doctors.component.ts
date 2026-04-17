import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { DoctorService } from '../../../core/services/doctor.service';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { SearchPipe } from '../../../shared/pipes/search.pipe';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';

@Component({
  selector: 'app-manage-doctors',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, LoadingSpinnerComponent, ConfirmDialogComponent, SearchPipe, DateFormatPipe],
  templateUrl: './manage-doctors.component.html',
  styleUrls: ['./manage-doctors.component.scss']
})
export class ManageDoctorsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private doctorService = inject(DoctorService);

  doctors: any[] = [];
  loading = true;
  searchText = '';
  showForm = false;
  editMode = false;
  editId = '';
  saving = false;
  success = '';
  error = '';
  showConfirm = false;
  deleteId = '';

  specializations = [
    'Cardiology', 'Dermatology', 'Neurology', 'Orthopedics',
    'Pediatrics', 'Ophthalmology', 'Gynecology', 'Psychiatry',
    'General Medicine', 'ENT', 'Oncology', 'Urology'
  ];

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    phone: ['', Validators.required],
    specialization: ['', Validators.required],
    experience: [0, [Validators.required, Validators.min(0)]],
    bio: ['', Validators.required]
  });

  get f() { return this.form.controls; }

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.doctorService.getAllDoctors().subscribe({
      next: docs => { this.doctors = docs; this.loading = false; },
      error: () => this.loading = false
    });
  }

  openAddForm() {
    this.editMode = false; this.editId = '';
    this.form.reset(); this.showForm = true;
    this.f['password'].setValidators([Validators.required, Validators.minLength(6)]);
    this.f['password'].updateValueAndValidity();
  }

  openEditForm(doc: any) {
    this.editMode = true; this.editId = doc.id;
    this.form.patchValue({
      name: doc.name, email: doc.email, phone: doc.phone,
      specialization: doc.specialization, experience: doc.experience, bio: doc.bio, password: ''
    });
    this.f['password'].clearValidators();
    this.f['password'].updateValueAndValidity();
    this.showForm = true;
  }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.saving = true; this.success = ''; this.error = '';

    if (this.editMode) {
      const existing = this.doctors.find(d => d.id === this.editId);
      const data: any = { ...existing, ...this.form.value };
      if (!this.f['password'].value) data.password = existing.password;
      this.doctorService.updateDoctor(this.editId, data).subscribe({
        next: () => { this.saving = false; this.success = 'Doctor updated!'; this.showForm = false; this.load(); },
        error: () => { this.saving = false; this.error = 'Update failed.'; }
      });
    } else {
      this.doctorService.createDoctor(this.form.value as any).subscribe({
        next: () => { this.saving = false; this.success = 'Doctor added!'; this.showForm = false; this.load(); },
        error: () => { this.saving = false; this.error = 'Add failed.'; }
      });
    }
  }

  confirmDelete(id: string) { this.deleteId = id; this.showConfirm = true; }

  onDeleteConfirmed() {
    this.showConfirm = false;
    this.doctorService.deleteDoctor(this.deleteId).subscribe({
      next: () => { this.success = 'Doctor removed.'; this.load(); },
      error: () => { this.error = 'Delete failed.'; }
    });
  }
}
