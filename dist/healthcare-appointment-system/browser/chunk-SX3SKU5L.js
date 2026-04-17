import {
  StatusBadgePipe
} from "./chunk-EEB6XHFF.js";
import {
  DateFormatPipe
} from "./chunk-YANHIX2V.js";
import {
  AppointmentService
} from "./chunk-MQLUVEH3.js";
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
  __spreadProps,
  __spreadValues,
  forkJoin,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-4LHLV3GG.js";

// src/app/features/admin/dashboard/admin-dashboard.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function AdminDashboardComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner", 4);
  }
}
function AdminDashboardComponent_Conditional_9_Conditional_125_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 47);
    \u0275\u0275text(2, "No appointments found");
    \u0275\u0275elementEnd()();
  }
}
function AdminDashboardComponent_Conditional_9_For_127_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "dateFormat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td")(12, "span");
    \u0275\u0275pipe(13, "statusBadge");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const appt_r1 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(appt_r1.patientName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(appt_r1.doctorName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 7, appt_r1.date));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(appt_r1.timeSlot);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(\u0275\u0275pipeBind1(13, 9, appt_r1.status));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(appt_r1.status);
  }
}
function AdminDashboardComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 6)(2, "div", 7);
    \u0275\u0275element(3, "i", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 9)(5, "div", 10);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 11);
    \u0275\u0275text(8, "Total Doctors");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 6)(10, "div", 12);
    \u0275\u0275element(11, "i", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 9)(13, "div", 10);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 11);
    \u0275\u0275text(16, "Total Patients");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 6)(18, "div", 14);
    \u0275\u0275element(19, "i", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 9)(21, "div", 10);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 11);
    \u0275\u0275text(24, "Total Appointments");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 6)(26, "div", 16);
    \u0275\u0275element(27, "i", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 9)(29, "div", 10);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 11);
    \u0275\u0275text(32, "Pending");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(33, "div", 18)(34, "div", 19)(35, "div", 20)(36, "h2", 21);
    \u0275\u0275element(37, "i", 22);
    \u0275\u0275text(38, " Appointment Status");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 23)(40, "div", 24)(41, "div", 25)(42, "span", 26);
    \u0275\u0275text(43, "Pending");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 27);
    \u0275\u0275element(45, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "span", 29);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(48, "div", 25)(49, "span", 26);
    \u0275\u0275text(50, "Confirmed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "div", 27);
    \u0275\u0275element(52, "div", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "span", 29);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "div", 25)(56, "span", 26);
    \u0275\u0275text(57, "Completed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "div", 27);
    \u0275\u0275element(59, "div", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "span", 29);
    \u0275\u0275text(61);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "div", 25)(63, "span", 26);
    \u0275\u0275text(64, "Cancelled");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "div", 27);
    \u0275\u0275element(66, "div", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "span", 29);
    \u0275\u0275text(68);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(69, "div", 19)(70, "div", 20)(71, "h2", 21);
    \u0275\u0275element(72, "i", 33);
    \u0275\u0275text(73, " Quick Actions");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(74, "div", 34)(75, "a", 35)(76, "div", 36);
    \u0275\u0275element(77, "i", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "div")(79, "strong");
    \u0275\u0275text(80, "Manage Doctors");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "p", 37);
    \u0275\u0275text(82, "Add, edit or remove doctors");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(83, "i", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "a", 39)(85, "div", 40);
    \u0275\u0275element(86, "i", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "div")(88, "strong");
    \u0275\u0275text(89, "Manage Patients");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(90, "p", 37);
    \u0275\u0275text(91, "View patient records");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(92, "i", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "a", 41)(94, "div", 42);
    \u0275\u0275element(95, "i", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(96, "div")(97, "strong");
    \u0275\u0275text(98, "All Appointments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(99, "p", 37);
    \u0275\u0275text(100, "View and manage appointments");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(101, "i", 38);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(102, "div", 19)(103, "div", 20)(104, "h2", 21);
    \u0275\u0275element(105, "i", 43);
    \u0275\u0275text(106, " Recent Appointments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(107, "a", 44);
    \u0275\u0275text(108, "View All");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(109, "div", 45)(110, "div", 46)(111, "table")(112, "thead")(113, "tr")(114, "th");
    \u0275\u0275text(115, "Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(116, "th");
    \u0275\u0275text(117, "Doctor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(118, "th");
    \u0275\u0275text(119, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(120, "th");
    \u0275\u0275text(121, "Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(122, "th");
    \u0275\u0275text(123, "Status");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(124, "tbody");
    \u0275\u0275conditionalCreate(125, AdminDashboardComponent_Conditional_9_Conditional_125_Template, 3, 0, "tr");
    \u0275\u0275repeaterCreate(126, AdminDashboardComponent_Conditional_9_For_127_Template, 15, 11, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.stats.doctors);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.stats.patients);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.stats.appointments);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.stats.pending);
    \u0275\u0275advance(15);
    \u0275\u0275styleProp("width", ctx_r1.stats.appointments ? ctx_r1.stats.pending / ctx_r1.stats.appointments * 100 : 0, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.stats.pending);
    \u0275\u0275advance(5);
    \u0275\u0275styleProp("width", ctx_r1.stats.appointments ? ctx_r1.stats.confirmed / ctx_r1.stats.appointments * 100 : 0, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.stats.confirmed);
    \u0275\u0275advance(5);
    \u0275\u0275styleProp("width", ctx_r1.stats.appointments ? ctx_r1.stats.completed / ctx_r1.stats.appointments * 100 : 0, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.stats.completed);
    \u0275\u0275advance(5);
    \u0275\u0275styleProp("width", ctx_r1.stats.appointments ? ctx_r1.stats.cancelled / ctx_r1.stats.appointments * 100 : 0, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.stats.cancelled);
    \u0275\u0275advance(57);
    \u0275\u0275conditional(ctx_r1.recentAppointments.length === 0 ? 125 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.recentAppointments);
  }
}
var _AdminDashboardComponent = class _AdminDashboardComponent {
  constructor() {
    this.doctorService = inject(DoctorService);
    this.appointmentService = inject(AppointmentService);
    this.loading = true;
    this.stats = { doctors: 0, patients: 0, appointments: 0, pending: 0, confirmed: 0, completed: 0, cancelled: 0 };
    this.recentAppointments = [];
    this.doctors = [];
    this.patients = [];
  }
  ngOnInit() {
    forkJoin({
      doctors: this.doctorService.getAllDoctors(),
      patients: this.doctorService.getAllPatients(),
      appointments: this.appointmentService.getAllAppointments()
    }).subscribe({
      next: ({ doctors, patients, appointments }) => {
        this.doctors = doctors;
        this.patients = patients;
        this.stats = {
          doctors: doctors.length,
          patients: patients.length,
          appointments: appointments.length,
          pending: appointments.filter((a) => a.status === "pending").length,
          confirmed: appointments.filter((a) => a.status === "confirmed").length,
          completed: appointments.filter((a) => a.status === "completed").length,
          cancelled: appointments.filter((a) => a.status === "cancelled").length
        };
        this.recentAppointments = appointments.sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6).map((a) => __spreadProps(__spreadValues({}, a), {
          patientName: patients.find((p) => p.id === a.patientId)?.name || "Unknown",
          doctorName: doctors.find((d) => d.id === a.doctorId)?.name || "Unknown"
        }));
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }
};
_AdminDashboardComponent.\u0275fac = function AdminDashboardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdminDashboardComponent)();
};
_AdminDashboardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminDashboardComponent, selectors: [["app-admin-dashboard"]], decls: 10, vars: 1, consts: [[1, "page-wrapper"], [1, "container"], [1, "page-header"], [1, "fas", "fa-tachometer-alt"], ["message", "Loading dashboard..."], [1, "stats-grid"], [1, "stat-card"], [1, "stat-icon", 2, "background", "#ede9fe", "color", "#6d28d9"], [1, "fas", "fa-user-md"], [1, "stat-info"], [1, "stat-value"], [1, "stat-label"], [1, "stat-icon", 2, "background", "#d1fae5", "color", "#065f46"], [1, "fas", "fa-users"], [1, "stat-icon", 2, "background", "#dbeafe", "color", "#1e40af"], [1, "fas", "fa-calendar-alt"], [1, "stat-icon", 2, "background", "#fef3c7", "color", "#92400e"], [1, "fas", "fa-clock"], [1, "grid-2", "mb-6"], [1, "card"], [1, "card-header"], [1, "section-title"], [1, "fas", "fa-chart-pie"], [1, "card-body"], [1, "status-bars"], [1, "status-bar-row"], [1, "status-label"], [1, "bar-wrap"], [1, "bar", "bar-pending"], [1, "status-count"], [1, "bar", "bar-confirmed"], [1, "bar", "bar-completed"], [1, "bar", "bar-cancelled"], [1, "fas", "fa-bolt"], [1, "card-body", 2, "display", "flex", "flex-direction", "column", "gap", "12px"], ["routerLink", "/admin/doctors", 1, "quick-action-btn"], [1, "qa-icon", 2, "background", "#ede9fe", "color", "#6d28d9"], [1, "text-muted", "fs-sm"], [1, "fas", "fa-chevron-right", 2, "color", "var(--text-muted)", "margin-left", "auto"], ["routerLink", "/admin/patients", 1, "quick-action-btn"], [1, "qa-icon", 2, "background", "#d1fae5", "color", "#065f46"], ["routerLink", "/admin/appointments", 1, "quick-action-btn"], [1, "qa-icon", 2, "background", "#dbeafe", "color", "#1e40af"], [1, "fas", "fa-history"], ["routerLink", "/admin/appointments", 1, "btn", "btn-sm", "btn-outline-primary"], [1, "card-body", 2, "padding", "0"], [1, "table-wrapper", 2, "box-shadow", "none", "border", "none", "border-radius", "0"], ["colspan", "5", 1, "text-center", "text-muted", 2, "padding", "40px"]], template: function AdminDashboardComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1");
    \u0275\u0275element(4, "i", 3);
    \u0275\u0275text(5, " Admin Dashboard");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "System overview and statistics");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, AdminDashboardComponent_Conditional_8_Template, 1, 0, "app-loading-spinner", 4)(9, AdminDashboardComponent_Conditional_9_Template, 128, 17);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx.loading ? 8 : 9);
  }
}, dependencies: [CommonModule, RouterLink, LoadingSpinnerComponent, DateFormatPipe, StatusBadgePipe], styles: ["\n\n.section-title[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n}\n.section-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary-dark);\n}\n.mb-6[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.status-bars[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.status-bar-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.status-label[_ngcontent-%COMP%] {\n  width: 80px;\n  font-size: 0.82rem;\n  color: var(--text);\n  flex-shrink: 0;\n}\n.bar-wrap[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 8px;\n  background: var(--border);\n  border-radius: 4px;\n  overflow: hidden;\n}\n.bar[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 4px;\n  transition: width 0.6s ease;\n  min-width: 4px;\n}\n.bar-pending[_ngcontent-%COMP%] {\n  background: #f59e0b;\n}\n.bar-confirmed[_ngcontent-%COMP%] {\n  background: var(--primary);\n}\n.bar-completed[_ngcontent-%COMP%] {\n  background: var(--secondary);\n}\n.bar-cancelled[_ngcontent-%COMP%] {\n  background: var(--danger);\n}\n.status-count[_ngcontent-%COMP%] {\n  width: 24px;\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  text-align: right;\n}\n.quick-action-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 14px;\n  border-radius: var(--radius);\n  border: 1.5px solid var(--border);\n  text-decoration: none;\n  color: var(--text-dark);\n  transition: var(--transition);\n}\n.quick-action-btn[_ngcontent-%COMP%]:hover {\n  border-color: var(--primary-mid);\n  background: var(--primary-light);\n  transform: translateX(4px);\n}\n.quick-action-btn[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  display: block;\n  margin-bottom: 2px;\n}\n.qa-icon[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: var(--radius);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1rem;\n  flex-shrink: 0;\n}\n/*# sourceMappingURL=admin-dashboard.component.css.map */"] });
var AdminDashboardComponent = _AdminDashboardComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-admin-dashboard", standalone: true, imports: [CommonModule, RouterLink, DateFormatPipe, StatusBadgePipe, LoadingSpinnerComponent], template: '<div class="page-wrapper">\n  <div class="container">\n    <div class="page-header">\n      <h1><i class="fas fa-tachometer-alt"></i> Admin Dashboard</h1>\n      <p>System overview and statistics</p>\n    </div>\n\n    @if (loading) {\n      <app-loading-spinner message="Loading dashboard..."></app-loading-spinner>\n    } @else {\n      <!-- Main Stats -->\n      <div class="stats-grid">\n        <div class="stat-card">\n          <div class="stat-icon" style="background:#ede9fe; color:#6d28d9;">\n            <i class="fas fa-user-md"></i>\n          </div>\n          <div class="stat-info">\n            <div class="stat-value">{{ stats.doctors }}</div>\n            <div class="stat-label">Total Doctors</div>\n          </div>\n        </div>\n        <div class="stat-card">\n          <div class="stat-icon" style="background:#d1fae5; color:#065f46;">\n            <i class="fas fa-users"></i>\n          </div>\n          <div class="stat-info">\n            <div class="stat-value">{{ stats.patients }}</div>\n            <div class="stat-label">Total Patients</div>\n          </div>\n        </div>\n        <div class="stat-card">\n          <div class="stat-icon" style="background:#dbeafe; color:#1e40af;">\n            <i class="fas fa-calendar-alt"></i>\n          </div>\n          <div class="stat-info">\n            <div class="stat-value">{{ stats.appointments }}</div>\n            <div class="stat-label">Total Appointments</div>\n          </div>\n        </div>\n        <div class="stat-card">\n          <div class="stat-icon" style="background:#fef3c7; color:#92400e;">\n            <i class="fas fa-clock"></i>\n          </div>\n          <div class="stat-info">\n            <div class="stat-value">{{ stats.pending }}</div>\n            <div class="stat-label">Pending</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Status breakdown -->\n      <div class="grid-2 mb-6">\n        <div class="card">\n          <div class="card-header">\n            <h2 class="section-title"><i class="fas fa-chart-pie"></i> Appointment Status</h2>\n          </div>\n          <div class="card-body">\n            <div class="status-bars">\n              <div class="status-bar-row">\n                <span class="status-label">Pending</span>\n                <div class="bar-wrap">\n                  <div class="bar bar-pending" [style.width.%]="stats.appointments ? (stats.pending / stats.appointments * 100) : 0"></div>\n                </div>\n                <span class="status-count">{{ stats.pending }}</span>\n              </div>\n              <div class="status-bar-row">\n                <span class="status-label">Confirmed</span>\n                <div class="bar-wrap">\n                  <div class="bar bar-confirmed" [style.width.%]="stats.appointments ? (stats.confirmed / stats.appointments * 100) : 0"></div>\n                </div>\n                <span class="status-count">{{ stats.confirmed }}</span>\n              </div>\n              <div class="status-bar-row">\n                <span class="status-label">Completed</span>\n                <div class="bar-wrap">\n                  <div class="bar bar-completed" [style.width.%]="stats.appointments ? (stats.completed / stats.appointments * 100) : 0"></div>\n                </div>\n                <span class="status-count">{{ stats.completed }}</span>\n              </div>\n              <div class="status-bar-row">\n                <span class="status-label">Cancelled</span>\n                <div class="bar-wrap">\n                  <div class="bar bar-cancelled" [style.width.%]="stats.appointments ? (stats.cancelled / stats.appointments * 100) : 0"></div>\n                </div>\n                <span class="status-count">{{ stats.cancelled }}</span>\n              </div>\n            </div>\n          </div>\n        </div>\n\n        <!-- Quick Links -->\n        <div class="card">\n          <div class="card-header">\n            <h2 class="section-title"><i class="fas fa-bolt"></i> Quick Actions</h2>\n          </div>\n          <div class="card-body" style="display:flex; flex-direction:column; gap:12px">\n            <a routerLink="/admin/doctors" class="quick-action-btn">\n              <div class="qa-icon" style="background:#ede9fe; color:#6d28d9;"><i class="fas fa-user-md"></i></div>\n              <div>\n                <strong>Manage Doctors</strong>\n                <p class="text-muted fs-sm">Add, edit or remove doctors</p>\n              </div>\n              <i class="fas fa-chevron-right" style="color:var(--text-muted); margin-left:auto"></i>\n            </a>\n            <a routerLink="/admin/patients" class="quick-action-btn">\n              <div class="qa-icon" style="background:#d1fae5; color:#065f46;"><i class="fas fa-users"></i></div>\n              <div>\n                <strong>Manage Patients</strong>\n                <p class="text-muted fs-sm">View patient records</p>\n              </div>\n              <i class="fas fa-chevron-right" style="color:var(--text-muted); margin-left:auto"></i>\n            </a>\n            <a routerLink="/admin/appointments" class="quick-action-btn">\n              <div class="qa-icon" style="background:#dbeafe; color:#1e40af;"><i class="fas fa-calendar-alt"></i></div>\n              <div>\n                <strong>All Appointments</strong>\n                <p class="text-muted fs-sm">View and manage appointments</p>\n              </div>\n              <i class="fas fa-chevron-right" style="color:var(--text-muted); margin-left:auto"></i>\n            </a>\n          </div>\n        </div>\n      </div>\n\n      <!-- Recent Appointments -->\n      <div class="card">\n        <div class="card-header">\n          <h2 class="section-title"><i class="fas fa-history"></i> Recent Appointments</h2>\n          <a routerLink="/admin/appointments" class="btn btn-sm btn-outline-primary">View All</a>\n        </div>\n        <div class="card-body" style="padding:0">\n          <div class="table-wrapper" style="box-shadow:none; border:none; border-radius:0">\n            <table>\n              <thead>\n                <tr>\n                  <th>Patient</th>\n                  <th>Doctor</th>\n                  <th>Date</th>\n                  <th>Time</th>\n                  <th>Status</th>\n                </tr>\n              </thead>\n              <tbody>\n                @if (recentAppointments.length === 0) {\n                  <tr><td colspan="5" class="text-center text-muted" style="padding:40px">No appointments found</td></tr>\n                }\n                @for (appt of recentAppointments; track appt.id) {\n                  <tr>\n                    <td><strong>{{ appt.patientName }}</strong></td>\n                    <td>{{ appt.doctorName }}</td>\n                    <td>{{ appt.date | dateFormat }}</td>\n                    <td>{{ appt.timeSlot }}</td>\n                    <td><span [class]="appt.status | statusBadge">{{ appt.status }}</span></td>\n                  </tr>\n                }\n              </tbody>\n            </table>\n          </div>\n        </div>\n      </div>\n    }\n  </div>\n</div>\n', styles: ["/* src/app/features/admin/dashboard/admin-dashboard.component.scss */\n.section-title {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n}\n.section-title i {\n  color: var(--primary-dark);\n}\n.mb-6 {\n  margin-bottom: 24px;\n}\n.status-bars {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.status-bar-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.status-label {\n  width: 80px;\n  font-size: 0.82rem;\n  color: var(--text);\n  flex-shrink: 0;\n}\n.bar-wrap {\n  flex: 1;\n  height: 8px;\n  background: var(--border);\n  border-radius: 4px;\n  overflow: hidden;\n}\n.bar {\n  height: 100%;\n  border-radius: 4px;\n  transition: width 0.6s ease;\n  min-width: 4px;\n}\n.bar-pending {\n  background: #f59e0b;\n}\n.bar-confirmed {\n  background: var(--primary);\n}\n.bar-completed {\n  background: var(--secondary);\n}\n.bar-cancelled {\n  background: var(--danger);\n}\n.status-count {\n  width: 24px;\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  text-align: right;\n}\n.quick-action-btn {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 14px;\n  border-radius: var(--radius);\n  border: 1.5px solid var(--border);\n  text-decoration: none;\n  color: var(--text-dark);\n  transition: var(--transition);\n}\n.quick-action-btn:hover {\n  border-color: var(--primary-mid);\n  background: var(--primary-light);\n  transform: translateX(4px);\n}\n.quick-action-btn strong {\n  font-size: 0.9rem;\n  display: block;\n  margin-bottom: 2px;\n}\n.qa-icon {\n  width: 42px;\n  height: 42px;\n  border-radius: var(--radius);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1rem;\n  flex-shrink: 0;\n}\n/*# sourceMappingURL=admin-dashboard.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminDashboardComponent, { className: "AdminDashboardComponent", filePath: "src/app/features/admin/dashboard/admin-dashboard.component.ts", lineNumber: 18 });
})();
export {
  AdminDashboardComponent
};
//# sourceMappingURL=chunk-SX3SKU5L.js.map
