import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'doctors',
    loadComponent: () => import('./features/doctor-listing/doctor-list/doctor-list.component').then(m => m.DoctorListComponent)
  },
  {
    path: 'doctors/:id',
    loadComponent: () => import('./features/doctor-listing/doctor-detail/doctor-detail.component').then(m => m.DoctorDetailComponent)
  },
  {
    path: 'patient',
    canActivate: [authGuard, roleGuard],
    canActivateChild: [authGuard, roleGuard],
    data: { roles: ['patient'] },
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/patient/dashboard/patient-dashboard.component').then(m => m.PatientDashboardComponent)
      },
      {
        path: 'appointments',
        loadComponent: () => import('./features/patient/appointments/patient-appointments.component').then(m => m.PatientAppointmentsComponent)
      },
      {
        path: 'records',
        loadComponent: () => import('./features/patient/medical-records/medical-records.component').then(m => m.MedicalRecordsComponent)
      },
      {
        path: 'profile',
        loadComponent: () => import('./features/patient/profile/patient-profile.component').then(m => m.PatientProfileComponent)
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  {
    path: 'doctor',
    canActivate: [authGuard, roleGuard],
    canActivateChild: [authGuard, roleGuard],
    data: { roles: ['doctor'] },
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/doctor/dashboard/doctor-dashboard.component').then(m => m.DoctorDashboardComponent)
      },
      {
        path: 'appointments',
        loadComponent: () => import('./features/doctor/appointments/doctor-appointments.component').then(m => m.DoctorAppointmentsComponent)
      },
      {
        path: 'patients/:id',
        loadComponent: () => import('./features/doctor/patients/patient-history.component').then(m => m.PatientHistoryComponent)
      },
      {
        path: 'prescriptions',
        loadComponent: () => import('./features/doctor/prescriptions/doctor-prescriptions.component').then(m => m.DoctorPrescriptionsComponent)
      },
      {
        path: 'profile',
        loadComponent: () => import('./features/doctor/profile/doctor-profile.component').then(m => m.DoctorProfileComponent)
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard],
    canActivateChild: [authGuard, roleGuard],
    data: { roles: ['admin'] },
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/admin/dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
      },
      {
        path: 'doctors',
        loadComponent: () => import('./features/admin/manage-doctors/manage-doctors.component').then(m => m.ManageDoctorsComponent)
      },
      {
        path: 'patients',
        loadComponent: () => import('./features/admin/manage-patients/manage-patients.component').then(m => m.ManagePatientsComponent)
      },
      {
        path: 'appointments',
        loadComponent: () => import('./features/admin/manage-appointments/manage-appointments.component').then(m => m.ManageAppointmentsComponent)
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  {
    path: 'not-found',
    loadComponent: () => import('./features/not-found/not-found.component').then(m => m.NotFoundComponent)
  },
  { path: '**', redirectTo: 'not-found' }
];
