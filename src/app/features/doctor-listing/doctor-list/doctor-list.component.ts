import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DoctorService } from '../../../core/services/doctor.service';
import { Doctor } from '../../../core/models/doctor.model';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-doctor-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, LoadingSpinnerComponent],
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.scss']
})
export class DoctorListComponent implements OnInit {
  private doctorService = inject(DoctorService);
  private route = inject(ActivatedRoute);

  doctors: Doctor[] = [];
  filtered: Doctor[] = [];
  loading = true;
  searchText = '';
  selectedSpec = '';

  specializations = ['Cardiology', 'Dermatology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Ophthalmology', 'General Practice', 'Psychiatry'];

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['specialization']) this.selectedSpec = params['specialization'];
    });
    this.loadDoctors();
  }

  loadDoctors() {
    this.loading = true;
    this.doctorService.getAllDoctors().subscribe({
      next: docs => { this.doctors = docs; this.applyFilter(); this.loading = false; },
      error: () => this.loading = false
    });
  }

  applyFilter() {
    let result = [...this.doctors];
    if (this.selectedSpec) result = result.filter(d => d.specialization === this.selectedSpec);
    if (this.searchText.trim()) {
      const q = this.searchText.toLowerCase();
      result = result.filter(d => d.name.toLowerCase().includes(q) || d.specialization?.toLowerCase().includes(q));
    }
    this.filtered = result;
  }

  clearFilters() { this.searchText = ''; this.selectedSpec = ''; this.applyFilter(); }

  getStars(rating: number): boolean[] {
    return Array(5).fill(false).map((_, i) => i < Math.round(rating));
  }
}
