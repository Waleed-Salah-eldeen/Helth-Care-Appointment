import {
  DateFormatPipe
} from "./chunk-YANHIX2V.js";
import {
  AppointmentService
} from "./chunk-MQLUVEH3.js";
import {
  AuthService
} from "./chunk-TLX7J4WM.js";
import {
  LoadingSpinnerComponent
} from "./chunk-4XLI6CUB.js";
import {
  DoctorService
} from "./chunk-AJPLAV3C.js";
import "./chunk-63O4K7RH.js";
import {
  RouterLink
} from "./chunk-SRPEBT2G.js";
import {
  CommonModule,
  Component,
  NgClass,
  __spreadProps,
  __spreadValues,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-4LHLV3GG.js";

// src/app/features/patient/dashboard/patient-dashboard.component.ts
var _c0 = (a0, a1) => ({ "badge-pending": a0, "badge-confirmed": a1 });
var _forTrack0 = ($index, $item) => $item.id;
function PatientDashboardComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner");
  }
}
function PatientDashboardComponent_Conditional_12_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "div", 40);
    \u0275\u0275element(2, "i", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "No upcoming appointments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 42);
    \u0275\u0275text(6, "Book Now");
    \u0275\u0275elementEnd()();
  }
}
function PatientDashboardComponent_Conditional_12_For_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 43);
    \u0275\u0275element(2, "i", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 45)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 46);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 47);
    \u0275\u0275element(9, "i", 48);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "dateFormat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 47);
    \u0275\u0275element(13, "i", 49);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "span", 50);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const appt_r1 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(appt_r1.doctorName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(appt_r1.doctorSpec);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 6, appt_r1.date));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", appt_r1.timeSlot);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(8, _c0, appt_r1.status === "pending", appt_r1.status === "confirmed"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(appt_r1.status);
  }
}
function PatientDashboardComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 6)(2, "div", 7);
    \u0275\u0275element(3, "i", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 9)(5, "div", 10);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 11);
    \u0275\u0275text(8, "Total Appointments");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 6)(10, "div", 12);
    \u0275\u0275element(11, "i", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 9)(13, "div", 10);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 11);
    \u0275\u0275text(16, "Upcoming");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 6)(18, "div", 14);
    \u0275\u0275element(19, "i", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 9)(21, "div", 10);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 11);
    \u0275\u0275text(24, "Completed");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 6)(26, "div", 16);
    \u0275\u0275element(27, "i", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 9)(29, "div", 10);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 11);
    \u0275\u0275text(32, "Cancelled");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(33, "div", 18)(34, "div", 19)(35, "div", 20)(36, "h3");
    \u0275\u0275element(37, "i", 21);
    \u0275\u0275text(38, " Upcoming Appointments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "a", 22);
    \u0275\u0275text(40, "View All");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 23);
    \u0275\u0275conditionalCreate(42, PatientDashboardComponent_Conditional_12_Conditional_42_Template, 7, 0, "div", 24);
    \u0275\u0275repeaterCreate(43, PatientDashboardComponent_Conditional_12_For_44_Template, 17, 11, "div", 25, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 19)(46, "div", 20)(47, "h3");
    \u0275\u0275element(48, "i", 26);
    \u0275\u0275text(49, " Quick Access");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 27)(51, "div", 28)(52, "a", 29)(53, "div", 30);
    \u0275\u0275element(54, "i", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "span");
    \u0275\u0275text(56, "Find Doctors");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "a", 32)(58, "div", 33);
    \u0275\u0275element(59, "i", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "span");
    \u0275\u0275text(61, "My Appointments");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "a", 34)(63, "div", 35);
    \u0275\u0275element(64, "i", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "span");
    \u0275\u0275text(66, "Medical Records");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(67, "a", 37)(68, "div", 38);
    \u0275\u0275element(69, "i", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "span");
    \u0275\u0275text(71, "My Profile");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.stats.total);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.stats.upcoming);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.stats.completed);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.stats.cancelled);
    \u0275\u0275advance(12);
    \u0275\u0275conditional(ctx_r1.upcoming.length === 0 ? 42 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.upcoming);
  }
}
var _PatientDashboardComponent = class _PatientDashboardComponent {
  constructor() {
    this.authService = inject(AuthService);
    this.appointmentService = inject(AppointmentService);
    this.doctorService = inject(DoctorService);
    this.user = this.authService.getCurrentUser();
    this.appointments = [];
    this.doctors = [];
    this.loading = true;
    this.upcoming = [];
    this.past = [];
  }
  ngOnInit() {
    this.appointmentService.getPatientAppointments(this.user.id).subscribe({
      next: (appts) => {
        this.appointments = appts;
        const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
        this.upcoming = appts.filter((a) => a.date >= today && a.status !== "cancelled").slice(0, 3);
        this.past = appts.filter((a) => a.date < today || a.status === "completed").slice(0, 3);
        this.doctorService.getAllDoctors().subscribe((docs) => {
          this.doctors = docs;
          this.upcoming = this.upcoming.map((a) => __spreadProps(__spreadValues({}, a), {
            doctorName: docs.find((d) => d.id === a.doctorId)?.name || "Unknown",
            doctorSpec: docs.find((d) => d.id === a.doctorId)?.specialization || ""
          }));
          this.loading = false;
        });
      },
      error: () => this.loading = false
    });
  }
  get stats() {
    return {
      total: this.appointments.length,
      upcoming: this.appointments.filter((a) => a.status === "pending" || a.status === "confirmed").length,
      completed: this.appointments.filter((a) => a.status === "completed").length,
      cancelled: this.appointments.filter((a) => a.status === "cancelled").length
    };
  }
};
_PatientDashboardComponent.\u0275fac = function PatientDashboardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PatientDashboardComponent)();
};
_PatientDashboardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PatientDashboardComponent, selectors: [["app-patient-dashboard"]], decls: 13, vars: 3, consts: [[1, "page-wrapper"], [1, "container"], [1, "dashboard-header"], ["routerLink", "/doctors", 1, "btn", "btn-primary"], [1, "fas", "fa-calendar-plus"], [1, "stats-grid"], [1, "stat-card"], [1, "stat-icon", 2, "background", "#dbeafe", "color", "#1d4ed8"], [1, "fas", "fa-calendar-alt"], [1, "stat-info"], [1, "stat-value"], [1, "stat-label"], [1, "stat-icon", 2, "background", "#d1fae5", "color", "#065f46"], [1, "fas", "fa-clock"], [1, "stat-icon", 2, "background", "#ede9fe", "color", "#6d28d9"], [1, "fas", "fa-check-circle"], [1, "stat-icon", 2, "background", "#fee2e2", "color", "#991b1b"], [1, "fas", "fa-times-circle"], [1, "grid-2"], [1, "card"], [1, "card-header"], [1, "fas", "fa-calendar-check", 2, "color", "var(--primary)"], ["routerLink", "/patient/appointments", 1, "btn", "btn-outline-primary", "btn-sm"], [1, "card-body", 2, "padding", "0"], [1, "empty-state", 2, "padding", "30px"], [1, "appt-item"], [1, "fas", "fa-th", 2, "color", "var(--primary)"], [1, "card-body"], [1, "quick-links"], ["routerLink", "/doctors", 1, "quick-link"], [1, "ql-icon", 2, "background", "#dbeafe", "color", "#1d4ed8"], [1, "fas", "fa-search"], ["routerLink", "/patient/appointments", 1, "quick-link"], [1, "ql-icon", 2, "background", "#d1fae5", "color", "#065f46"], ["routerLink", "/patient/records", 1, "quick-link"], [1, "ql-icon", 2, "background", "#ede9fe", "color", "#6d28d9"], [1, "fas", "fa-file-medical"], ["routerLink", "/patient/profile", 1, "quick-link"], [1, "ql-icon", 2, "background", "#fef3c7", "color", "#92400e"], [1, "fas", "fa-user-edit"], [1, "empty-icon"], [1, "fas", "fa-calendar"], ["routerLink", "/doctors", 1, "btn", "btn-primary", "btn-sm", "mt-3"], [1, "appt-icon"], [1, "fas", "fa-user-md"], [1, "appt-info"], [1, "text-muted", "fs-sm"], [1, "fs-sm"], [1, "fas", "fa-calendar", 2, "color", "var(--primary)"], [1, "fas", "fa-clock", 2, "color", "var(--primary)"], [1, "badge", 3, "ngClass"]], template: function PatientDashboardComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div")(4, "h1");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "Welcome to your health dashboard");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "a", 3);
    \u0275\u0275element(9, "i", 4);
    \u0275\u0275text(10, " Book Appointment ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(11, PatientDashboardComponent_Conditional_11_Template, 1, 0, "app-loading-spinner");
    \u0275\u0275conditionalCreate(12, PatientDashboardComponent_Conditional_12_Template, 72, 5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Hello, ", ctx.user.name, " \u{1F44B}");
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx.loading ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx.loading ? 12 : -1);
  }
}, dependencies: [CommonModule, NgClass, RouterLink, LoadingSpinnerComponent, DateFormatPipe], styles: ["\n\n.dashboard-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 16px;\n  margin-bottom: 28px;\n}\n.dashboard-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.dashboard-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--text-light);\n}\n.appt-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border-light);\n  transition: var(--transition);\n}\n.appt-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.appt-item[_ngcontent-%COMP%]:hover {\n  background: #f9fffe;\n}\n.appt-icon[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: var(--radius);\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.1rem;\n  flex-shrink: 0;\n}\n.appt-info[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.appt-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: var(--text-dark);\n}\n.appt-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--text-light);\n}\n.appt-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n}\n.quick-links[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n.quick-link[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 16px 10px;\n  border-radius: var(--radius);\n  background: var(--bg);\n  border: 1.5px solid var(--border);\n  text-decoration: none;\n  color: var(--text);\n  font-size: 0.82rem;\n  font-weight: 500;\n  text-align: center;\n  transition: var(--transition);\n}\n.quick-link[_ngcontent-%COMP%]   .ql-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: var(--radius);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.1rem;\n}\n.quick-link[_ngcontent-%COMP%]:hover {\n  border-color: var(--primary);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow);\n}\n/*# sourceMappingURL=patient-dashboard.component.css.map */"] });
var PatientDashboardComponent = _PatientDashboardComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PatientDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-patient-dashboard", standalone: true, imports: [CommonModule, RouterLink, DateFormatPipe, LoadingSpinnerComponent], template: `<div class="page-wrapper">
  <div class="container">
    <!-- Header -->
    <div class="dashboard-header">
      <div>
        <h1>Hello, {{ user.name }} \u{1F44B}</h1>
        <p>Welcome to your health dashboard</p>
      </div>
      <a routerLink="/doctors" class="btn btn-primary">
        <i class="fas fa-calendar-plus"></i> Book Appointment
      </a>
    </div>

    @if (loading) { <app-loading-spinner></app-loading-spinner> }

    @if (!loading) {
      <!-- Stats -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon" style="background:#dbeafe; color:#1d4ed8"><i class="fas fa-calendar-alt"></i></div>
          <div class="stat-info"><div class="stat-value">{{ stats.total }}</div><div class="stat-label">Total Appointments</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background:#d1fae5; color:#065f46"><i class="fas fa-clock"></i></div>
          <div class="stat-info"><div class="stat-value">{{ stats.upcoming }}</div><div class="stat-label">Upcoming</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background:#ede9fe; color:#6d28d9"><i class="fas fa-check-circle"></i></div>
          <div class="stat-info"><div class="stat-value">{{ stats.completed }}</div><div class="stat-label">Completed</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background:#fee2e2; color:#991b1b"><i class="fas fa-times-circle"></i></div>
          <div class="stat-info"><div class="stat-value">{{ stats.cancelled }}</div><div class="stat-label">Cancelled</div></div>
        </div>
      </div>

      <div class="grid-2">
        <!-- Upcoming Appointments -->
        <div class="card">
          <div class="card-header">
            <h3><i class="fas fa-calendar-check" style="color:var(--primary)"></i> Upcoming Appointments</h3>
            <a routerLink="/patient/appointments" class="btn btn-outline-primary btn-sm">View All</a>
          </div>
          <div class="card-body" style="padding: 0">
            @if (upcoming.length === 0) {
              <div class="empty-state" style="padding: 30px">
                <div class="empty-icon"><i class="fas fa-calendar"></i></div>
                <h3>No upcoming appointments</h3>
                <a routerLink="/doctors" class="btn btn-primary btn-sm mt-3">Book Now</a>
              </div>
            }
            @for (appt of upcoming; track appt.id) {
              <div class="appt-item">
                <div class="appt-icon"><i class="fas fa-user-md"></i></div>
                <div class="appt-info">
                  <strong>{{ appt.doctorName }}</strong>
                  <span class="text-muted fs-sm">{{ appt.doctorSpec }}</span>
                  <span class="fs-sm"><i class="fas fa-calendar" style="color:var(--primary)"></i> {{ appt.date | dateFormat }}</span>
                  <span class="fs-sm"><i class="fas fa-clock" style="color:var(--primary)"></i> {{ appt.timeSlot }}</span>
                </div>
                <span class="badge" [ngClass]="{
                  'badge-pending': appt.status === 'pending',
                  'badge-confirmed': appt.status === 'confirmed'
                }">{{ appt.status }}</span>
              </div>
            }
          </div>
        </div>

        <!-- Quick Links -->
        <div class="card">
          <div class="card-header"><h3><i class="fas fa-th" style="color:var(--primary)"></i> Quick Access</h3></div>
          <div class="card-body">
            <div class="quick-links">
              <a routerLink="/doctors" class="quick-link">
                <div class="ql-icon" style="background:#dbeafe; color:#1d4ed8"><i class="fas fa-search"></i></div>
                <span>Find Doctors</span>
              </a>
              <a routerLink="/patient/appointments" class="quick-link">
                <div class="ql-icon" style="background:#d1fae5; color:#065f46"><i class="fas fa-calendar-alt"></i></div>
                <span>My Appointments</span>
              </a>
              <a routerLink="/patient/records" class="quick-link">
                <div class="ql-icon" style="background:#ede9fe; color:#6d28d9"><i class="fas fa-file-medical"></i></div>
                <span>Medical Records</span>
              </a>
              <a routerLink="/patient/profile" class="quick-link">
                <div class="ql-icon" style="background:#fef3c7; color:#92400e"><i class="fas fa-user-edit"></i></div>
                <span>My Profile</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    }
  </div>
</div>
`, styles: ["/* src/app/features/patient/dashboard/patient-dashboard.component.scss */\n.dashboard-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 16px;\n  margin-bottom: 28px;\n}\n.dashboard-header h1 {\n  font-size: 1.6rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.dashboard-header p {\n  color: var(--text-light);\n}\n.appt-item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border-light);\n  transition: var(--transition);\n}\n.appt-item:last-child {\n  border-bottom: none;\n}\n.appt-item:hover {\n  background: #f9fffe;\n}\n.appt-icon {\n  width: 42px;\n  height: 42px;\n  border-radius: var(--radius);\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.1rem;\n  flex-shrink: 0;\n}\n.appt-info {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.appt-info strong {\n  font-size: 0.9rem;\n  color: var(--text-dark);\n}\n.appt-info span {\n  color: var(--text-light);\n}\n.appt-info i {\n  margin-right: 4px;\n}\n.quick-links {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n.quick-link {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 16px 10px;\n  border-radius: var(--radius);\n  background: var(--bg);\n  border: 1.5px solid var(--border);\n  text-decoration: none;\n  color: var(--text);\n  font-size: 0.82rem;\n  font-weight: 500;\n  text-align: center;\n  transition: var(--transition);\n}\n.quick-link .ql-icon {\n  width: 44px;\n  height: 44px;\n  border-radius: var(--radius);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.1rem;\n}\n.quick-link:hover {\n  border-color: var(--primary);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow);\n}\n/*# sourceMappingURL=patient-dashboard.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PatientDashboardComponent, { className: "PatientDashboardComponent", filePath: "src/app/features/patient/dashboard/patient-dashboard.component.ts", lineNumber: 17 });
})();
export {
  PatientDashboardComponent
};
//# sourceMappingURL=chunk-34DNZVSJ.js.map
