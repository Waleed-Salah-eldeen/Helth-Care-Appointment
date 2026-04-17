import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { DoctorService } from '../../../core/services/doctor.service';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-doctor-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LoadingSpinnerComponent],
  templateUrl: './doctor-profile.component.html',
  styleUrls: ['./doctor-profile.component.scss']
})
export class DoctorProfileComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private doctorService = inject(DoctorService);

  user = this.authService.getCurrentUser()!;
  loading = false;
  success = '';
  error = '';

  days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  specializations = [
    'Cardiology', 'Dermatology', 'Neurology', 'Orthopedics',
    'Pediatrics', 'Ophthalmology', 'Gynecology', 'Psychiatry',
    'General Medicine', 'ENT', 'Oncology', 'Urology'
  ];

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    password: [''],
    specialization: ['', Validators.required],
    experience: [0, [Validators.required, Validators.min(0)]],
    bio: ['', Validators.required],
    availableSlots: this.fb.array([])
  });

  get f() { return this.form.controls; }
  get slotsArray() { return this.form.get('availableSlots') as FormArray; }

  createSlot(slot?: any) {
    return this.fb.group({
      day: [slot?.day || 'Sunday', Validators.required],
      startTime: [slot?.startTime || '09:00', Validators.required],
      endTime: [slot?.endTime || '09:30', Validators.required],
      isBooked: [slot?.isBooked || false]
    });
  }

  addSlot() { this.slotsArray.push(this.createSlot()); }
  removeSlot(i: number) { this.slotsArray.removeAt(i); }

  ngOnInit() {
    this.doctorService.getDoctorById(this.user.id).subscribe(doc => {
      this.form.patchValue({
        name: doc.name,
        email: doc.email,
        phone: doc.phone,
        specialization: doc.specialization,
        experience: doc.experience,
        bio: doc.bio
      });
      this.slotsArray.clear();
      (doc.availableSlots || []).forEach((s: any) => this.slotsArray.push(this.createSlot(s)));
    });
  }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true; this.success = ''; this.error = '';
    const updateData: any = {
      ...this.user,
      name: this.f['name'].value,
      email: this.f['email'].value,
      phone: this.f['phone'].value,
      specialization: this.f['specialization'].value,
      experience: this.f['experience'].value,
      bio: this.f['bio'].value,
      availableSlots: this.slotsArray.value
    };
    if (this.f['password'].value) updateData.password = this.f['password'].value;

    this.doctorService.updateDoctor(this.user.id, updateData).subscribe({
      next: () => {
        this.authService.updateUser(this.user.id, updateData).subscribe(() => {
          this.loading = false;
          this.success = 'Profile updated successfully!';
        });
      },
      error: () => { this.loading = false; this.error = 'Failed to update profile.'; }
    });
  }
}
