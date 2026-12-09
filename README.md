# 🏥 Healthcare Appointment System

A full-featured Angular 20 application for managing healthcare appointments, medical records, and prescriptions — with role-based access for **Patients**, **Doctors**, and **Admins**.

---

## 📋 Project Description:

This system allows::
- **Patients** to browse doctors, book appointments, view medical records and prescriptions
- **Doctors** to manage their schedule, accept/reject appointments, write prescriptions
- **Admins** to manage the entire platform with a statistics dashboard

Authentication is simulated via `json-server` — credentials are matched against `/users` and a fake token is stored in `localStorage`.

---

## 🚀 Setup & Run Instructions

### Prerequisites
- Node.js 18+
- npm 9+

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd healthcare-appointment-system
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the mock API (json-server)
```bash
npm run server
# API runs at http://localhost:3000
```

### 4. Start the Angular app (new terminal)
```bash
npm start
# App runs at http://localhost:4200
```

---

## 🔑 Demo Credentials

| Role    | Email                    | Password    |
|---------|--------------------------|-------------|
| Admin   | admin@health.com         | admin123    |
| Doctor  | ahmed@health.com         | doctor123   |
| Patient | mohamed@patient.com      | patient123  |

---

## 🗺️ Routes

| Route | Page | Access |
|-------|------|--------|
| `/` | Landing Page | Public |
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/doctors` | Doctor Listing | Public |
| `/doctors/:id` | Doctor Profile | Public |
| `/patient/dashboard` | Patient Dashboard | Patient |
| `/patient/appointments` | My Appointments | Patient |
| `/patient/records` | Medical Records | Patient |
| `/patient/profile` | Edit Profile | Patient |
| `/doctor/dashboard` | Doctor Dashboard | Doctor |
| `/doctor/appointments` | Manage Appointments | Doctor |
| `/doctor/patients/:id` | Patient History | Doctor |
| `/doctor/prescriptions` | Prescriptions | Doctor |
| `/doctor/profile` | Edit Profile & Availability | Doctor |
| `/admin/dashboard` | Admin Dashboard | Admin |
| `/admin/doctors` | Manage Doctors | Admin |
| `/admin/patients` | Manage Patients | Admin |
| `/admin/appointments` | All Appointments | Admin |

---

## 🛠️ Technologies Used

- **Angular 20** — Standalone components, signals-ready, lazy loading
- **TypeScript 5.8**
- **RxJS** — Reactive data streams
- **Angular Reactive Forms** — Form validation
- **Angular Router** — Route guards, lazy loading
- **json-server** — Mock REST API
- **Font Awesome 6** — Icons
- **Google Fonts (Inter)** — Typography
- **SCSS** — Component styling with CSS custom properties

## 🧩 Angular Concepts Demonstrated

| Concept | Where Used |
|---------|-----------|
| Routing + Lazy Loading | `app.routes.ts` — all feature routes lazy-loaded |
| Reactive Forms | Login, Register, Booking, Prescription, Profile pages |
| Services & DI | AuthService, DoctorService, AppointmentService, PrescriptionService |
| HttpClient | All API calls via json-server |
| HTTP Interceptors | `auth.interceptor.ts` — attaches token, handles 401 errors |
| Route Guards | `auth.guard.ts` (login check), `role.guard.ts` (role check) |
| Custom Pipes | `DateFormatPipe`, `StatusBadgePipe`, `SearchPipe` |
| @Input / @Output | ConfirmDialogComponent uses Input/Output for parent-child communication |
| Responsive Design | CSS Grid/Flexbox, media queries — works on mobile and desktop |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── guards/          # auth.guard.ts, role.guard.ts
│   │   ├── interceptors/    # auth.interceptor.ts
│   │   ├── services/        # auth, doctor, appointment, prescription
│   │   └── models/          # user, doctor, appointment, prescription
│   ├── shared/
│   │   ├── components/      # navbar, footer, loading-spinner, confirm-dialog
│   │   └── pipes/           # date-format, status-badge, search
│   ├── features/
│   │   ├── auth/            # login, register
│   │   ├── home/            # landing page
│   │   ├── doctor-listing/  # doctor-list, doctor-detail
│   │   ├── patient/         # dashboard, appointments, records, profile
│   │   ├── doctor/          # dashboard, appointments, patients, prescriptions, profile
│   │   └── admin/           # dashboard, manage-doctors, manage-patients, manage-appointments
│   ├── app.component.ts
│   ├── app.routes.ts
│   └── app.config.ts
├── environments/
└── styles.scss
```
---

## 👥 Team Member

|Waleed Salah
|Mohammed Mamdouh
|Hatem Mustafa 

---
