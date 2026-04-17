import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DoctorService } from '../../core/services/doctor.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  private doctorService = inject(DoctorService);
  private authService = inject(AuthService);

  featuredDoctors: any[] = [];
  isLoggedIn = false;
  userRole: string | null = null;

  specialties = [
    { name: 'Cardiology', icon: 'fas fa-heart', color: '#fee2e2' },
    { name: 'Dermatology', icon: 'fas fa-spa', color: '#fef3c7' },
    { name: 'Neurology', icon: 'fas fa-brain', color: '#ede9fe' },
    { name: 'Orthopedics', icon: 'fas fa-bone', color: '#dbeafe' },
    { name: 'Pediatrics', icon: 'fas fa-baby', color: '#d1fae5' },
    { name: 'Ophthalmology', icon: 'fas fa-eye', color: '#fce7f3' },
  ];

  stats = [
    { value: '50+', label: 'Expert Doctors', icon: 'fas fa-user-md' },
    { value: '5,000+', label: 'Happy Patients', icon: 'fas fa-smile' },
    { value: '20+', label: 'Specializations', icon: 'fas fa-stethoscope' },
    { value: '10+', label: 'Years of Service', icon: 'fas fa-award' },
  ];

  ngOnInit() {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.userRole = this.authService.getUserRole();
    this.doctorService.getAllDoctors().subscribe(docs => {
      this.featuredDoctors = docs.slice(0, 3);
    });
  }

  getDashboardRoute(): string {
    switch (this.userRole) {
      case 'admin': return '/admin/dashboard';
      case 'doctor': return '/doctor/dashboard';
      case 'patient': return '/patient/dashboard';
      default: return '/register';
    }
  }

  getStars(rating: number): string[] {
    return Array(5).fill('').map((_, i) => i < Math.floor(rating) ? 'fas fa-star' : 'far fa-star');
  }
}
