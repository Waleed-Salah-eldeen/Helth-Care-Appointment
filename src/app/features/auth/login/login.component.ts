import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  loading = false;
  error = '';
  showPassword = false;

  get f() { return this.form.controls; }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    this.error = '';
    const { email, password } = this.form.value;

    this.authService.login(email!, password!).subscribe({
      next: user => {
        this.loading = false;
        if (!user) { this.error = 'Invalid email or password.'; return; }
        switch (user.role) {
          case 'admin': this.router.navigate(['/admin/dashboard']); break;
          case 'doctor': this.router.navigate(['/doctor/dashboard']); break;
          case 'patient': this.router.navigate(['/patient/dashboard']); break;
        }
      },
      error: () => { this.loading = false; this.error = 'Something went wrong. Please try again.'; }
    });
  }
}
