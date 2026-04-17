import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { DoctorService } from '../../../core/services/doctor.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { AuthService } from '../../../core/services/auth.service';
import { Doctor, TimeSlot } from '../../../core/models/doctor.model';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-doctor-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, LoadingSpinnerComponent],
  templateUrl: './doctor-detail.component.html',
  styleUrls: ['./doctor-detail.component.scss']
})
export class DoctorDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private doctorService = inject(DoctorService);
  private appointmentService = inject(AppointmentService);
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);

  doctor: Doctor | null = null;
  loading = true;
  bookingLoading = false;
  bookingSuccess = false;
  bookingError = '';
  showBooking = false;

  
  today = new Date().toISOString().split('T')[0];

  selectedDay = '';
  slotsForDay: TimeSlot[] = [];
  uniqueDays: string[] = [];

  bookingForm = this.fb.group({
    date: ['', Validators.required],
    timeSlot: ['', Validators.required],
    notes: ['']
  });

  get isLoggedIn() { return this.authService.isLoggedIn(); }
  get isPatient() { return this.authService.getUserRole() === 'patient'; }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.doctorService.getDoctorById(id).subscribe({
      next: doc => {
        this.doctor = doc;
        this.uniqueDays = [...new Set((doc.availableSlots || []).map(s => s.day))];
        this.loading = false;
      },
      error: () => { this.loading = false; this.router.navigate(['/not-found']); }
    });
  }

  selectDay(day: string) {
    this.selectedDay = day;
    this.slotsForDay = (this.doctor?.availableSlots || []).filter(s => s.day === day && !s.isBooked);
    this.bookingForm.patchValue({ timeSlot: '' });
  }

  selectSlot(slot: TimeSlot) {
    this.bookingForm.patchValue({ timeSlot: `${slot.startTime} - ${slot.endTime}` });
  }

  getStars(rating: number): boolean[] {
    return Array(5).fill(false).map((_, i) => i < Math.round(rating));
  }

  toggleBooking() {
    if (!this.isLoggedIn) { this.router.navigate(['/login']); return; }
    if (!this.isPatient) return;
    this.showBooking = !this.showBooking;
    this.bookingSuccess = false;
    this.bookingError = '';
  }

  submitBooking() {
    if (this.bookingForm.invalid) { this.bookingForm.markAllAsTouched(); return; }
    this.bookingLoading = true;
    const user = this.authService.getCurrentUser()!;

    this.appointmentService.bookAppointment({
      patientId: user.id,
      doctorId: this.doctor!.id,
      date: this.bookingForm.value.date!,
      timeSlot: this.bookingForm.value.timeSlot!,
      notes: this.bookingForm.value.notes || ''
    }).subscribe({
      next: () => {
        this.bookingLoading = false;
        this.bookingSuccess = true;
        this.bookingForm.reset();
        this.selectedDay = '';
        this.slotsForDay = [];
      },
      error: () => { this.bookingLoading = false; this.bookingError = 'Booking failed. Please try again.'; }
    });
  }
}
