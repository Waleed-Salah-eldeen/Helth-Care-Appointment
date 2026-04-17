import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-patient-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LoadingSpinnerComponent],
  templateUrl: './patient-profile.component.html',
  styleUrls: ['./patient-profile.component.scss']
})
export class PatientProfileComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  user = this.authService.getCurrentUser()!;
  loading = false;
  success = '';
  error = '';

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    password: ['']
  });

  get f() { return this.form.controls; }

  ngOnInit() {
    this.form.patchValue({
      name: this.user.name,
      email: this.user.email,
      phone: this.user.phone
    });
  }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    this.success = '';
    this.error = '';

    const updateData: any = {
      ...this.user,
      name: this.f['name'].value,
      email: this.f['email'].value,
      phone: this.f['phone'].value
    };
    if (this.f['password'].value) {
      updateData.password = this.f['password'].value;
    }

    this.authService.updateUser(this.user.id, updateData).subscribe({
      next: () => {
        this.loading = false;
        this.success = 'Profile updated successfully!';
        this.user = this.authService.getCurrentUser()!;
      },
      error: () => {
        this.loading = false;
        this.error = 'Failed to update profile. Please try again.';
      }
    });
  }
}
