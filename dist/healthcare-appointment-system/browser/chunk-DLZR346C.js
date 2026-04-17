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
  SlicePipe,
  __spreadProps,
  __spreadValues,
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-4LHLV3GG.js";

// src/app/features/doctor/dashboard/doctor-dashboard.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function DoctorDashboardComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner", 8);
  }
}
function DoctorDashboardComponent_Conditional_16_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 36);
    \u0275\u0275element(2, "i", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "No appointments today");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Enjoy your free day!");
    \u0275\u0275elementEnd()();
  }
}
function DoctorDashboardComponent_Conditional_16_Conditional_44_For_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const appt_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(appt_r1.notes);
  }
}
function DoctorDashboardComponent_Conditional_16_Conditional_44_For_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "button", 43);
    \u0275\u0275listener("click", function DoctorDashboardComponent_Conditional_16_Conditional_44_For_1_Conditional_11_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r2);
      const appt_r1 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.acceptAppointment(appt_r1.id));
    });
    \u0275\u0275element(2, "i", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 45);
    \u0275\u0275listener("click", function DoctorDashboardComponent_Conditional_16_Conditional_44_For_1_Conditional_11_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r2);
      const appt_r1 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.rejectAppointment(appt_r1.id));
    });
    \u0275\u0275element(4, "i", 46);
    \u0275\u0275elementEnd()();
  }
}
function DoctorDashboardComponent_Conditional_16_Conditional_44_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "div", 39);
    \u0275\u0275element(2, "i", 17);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 40)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, DoctorDashboardComponent_Conditional_16_Conditional_44_For_1_Conditional_7_Template, 2, 1, "p", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275pipe(9, "statusBadge");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, DoctorDashboardComponent_Conditional_16_Conditional_44_For_1_Conditional_11_Template, 5, 0, "div", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const appt_r1 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", appt_r1.timeSlot, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(appt_r1.patientName);
    \u0275\u0275advance();
    \u0275\u0275conditional(appt_r1.notes ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275classMap(\u0275\u0275pipeBind1(9, 7, appt_r1.status));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(appt_r1.status);
    \u0275\u0275advance();
    \u0275\u0275conditional(appt_r1.status === "pending" ? 11 : -1);
  }
}
function DoctorDashboardComponent_Conditional_16_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DoctorDashboardComponent_Conditional_16_Conditional_44_For_1_Template, 12, 9, "div", 38, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r2.todayAppointments);
  }
}
function DoctorDashboardComponent_Conditional_16_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.pendingCount);
  }
}
function DoctorDashboardComponent_Conditional_16_For_54_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "div", 47)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 41);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "dateFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 43);
    \u0275\u0275listener("click", function DoctorDashboardComponent_Conditional_16_For_54_Conditional_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r4);
      const appt_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.acceptAppointment(appt_r5.id));
    });
    \u0275\u0275text(8, "Accept");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 45);
    \u0275\u0275listener("click", function DoctorDashboardComponent_Conditional_16_For_54_Conditional_0_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r4);
      const appt_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.rejectAppointment(appt_r5.id));
    });
    \u0275\u0275text(10, "Reject");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const appt_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(appt_r5.patientName || "Patient");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(6, 3, appt_r5.date), " \xB7 ", appt_r5.timeSlot);
  }
}
function DoctorDashboardComponent_Conditional_16_For_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DoctorDashboardComponent_Conditional_16_For_54_Conditional_0_Template, 11, 5, "div", 38);
  }
  if (rf & 2) {
    const appt_r5 = ctx.$implicit;
    \u0275\u0275conditional(appt_r5.status === "pending" ? 0 : -1);
  }
}
function DoctorDashboardComponent_Conditional_16_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "p", 48);
    \u0275\u0275text(2, "No pending requests");
    \u0275\u0275elementEnd()();
  }
}
function DoctorDashboardComponent_Conditional_16_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "p", 48);
    \u0275\u0275text(2, "No upcoming appointments");
    \u0275\u0275elementEnd()();
  }
}
function DoctorDashboardComponent_Conditional_16_Conditional_66_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "div", 47)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 41);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "dateFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275pipe(8, "statusBadge");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const appt_r6 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(appt_r6.patientName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(6, 6, appt_r6.date), " \xB7 ", appt_r6.timeSlot);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(\u0275\u0275pipeBind1(8, 8, appt_r6.status));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(appt_r6.status);
  }
}
function DoctorDashboardComponent_Conditional_16_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DoctorDashboardComponent_Conditional_16_Conditional_66_For_1_Template, 10, 10, "div", 38, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r2.upcomingAppointments);
  }
}
function DoctorDashboardComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 10)(2, "div", 11);
    \u0275\u0275element(3, "i", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 13)(5, "div", 14);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 15);
    \u0275\u0275text(8, "Today's Appointments");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 10)(10, "div", 16);
    \u0275\u0275element(11, "i", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 13)(13, "div", 14);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 15);
    \u0275\u0275text(16, "Pending Requests");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 10)(18, "div", 18);
    \u0275\u0275element(19, "i", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 13)(21, "div", 14);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 15);
    \u0275\u0275text(24, "Completed");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 10)(26, "div", 20);
    \u0275\u0275element(27, "i", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 13)(29, "div", 14);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 15);
    \u0275\u0275text(32, "Total Appointments");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(33, "div", 22)(34, "div", 23)(35, "div", 24)(36, "h2", 25);
    \u0275\u0275element(37, "i", 12);
    \u0275\u0275text(38, " Today's Schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span", 26);
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "dateFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 27);
    \u0275\u0275conditionalCreate(43, DoctorDashboardComponent_Conditional_16_Conditional_43_Template, 7, 0, "div", 28)(44, DoctorDashboardComponent_Conditional_16_Conditional_44_Template, 2, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 29)(46, "div", 30)(47, "div", 24)(48, "h2", 25);
    \u0275\u0275element(49, "i", 31);
    \u0275\u0275text(50, " Pending Requests");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(51, DoctorDashboardComponent_Conditional_16_Conditional_51_Template, 2, 1, "span", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "div", 27);
    \u0275\u0275repeaterCreate(53, DoctorDashboardComponent_Conditional_16_For_54_Template, 1, 1, null, null, _forTrack0);
    \u0275\u0275pipe(55, "slice");
    \u0275\u0275conditionalCreate(56, DoctorDashboardComponent_Conditional_16_Conditional_56_Template, 3, 0, "div", 33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "div", 23)(58, "div", 24)(59, "h2", 25);
    \u0275\u0275element(60, "i", 34);
    \u0275\u0275text(61, " Upcoming");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "a", 35);
    \u0275\u0275text(63, "View All");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(64, "div", 27);
    \u0275\u0275conditionalCreate(65, DoctorDashboardComponent_Conditional_16_Conditional_65_Template, 3, 0, "div", 33)(66, DoctorDashboardComponent_Conditional_16_Conditional_66_Template, 2, 0);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.stats.today);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r2.stats.pending);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r2.stats.completed);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r2.stats.total);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(41, 9, ctx_r2.today, "long"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.todayAppointments.length === 0 ? 43 : 44);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r2.pendingCount > 0 ? 51 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pipeBind3(55, 12, ctx_r2.appointments, 0, 5));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.pendingCount === 0 ? 56 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx_r2.upcomingAppointments.length === 0 ? 65 : 66);
  }
}
var _DoctorDashboardComponent = class _DoctorDashboardComponent {
  constructor() {
    this.authService = inject(AuthService);
    this.appointmentService = inject(AppointmentService);
    this.doctorService = inject(DoctorService);
    this.user = this.authService.getCurrentUser();
    this.appointments = [];
    this.patients = [];
    this.loading = true;
    this.today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    this.todayAppointments = [];
    this.upcomingAppointments = [];
    this.pendingCount = 0;
  }
  ngOnInit() {
    this.appointmentService.getDoctorAppointments(this.user.id).subscribe({
      next: (appts) => {
        this.pendingCount = appts.filter((a) => a.status === "pending").length;
        const todayRaw = appts.filter((a) => a.date === this.today);
        const upcomingRaw = appts.filter((a) => a.date > this.today && a.status !== "cancelled").sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
        this.doctorService.getAllPatients().subscribe((pts) => {
          this.patients = pts;
          this.appointments = appts.map((a) => __spreadProps(__spreadValues({}, a), {
            patientName: pts.find((p) => p.id === a.patientId)?.name || "Unknown"
          }));
          this.todayAppointments = todayRaw.map((a) => __spreadProps(__spreadValues({}, a), {
            patientName: pts.find((p) => p.id === a.patientId)?.name || "Unknown"
          }));
          this.upcomingAppointments = upcomingRaw.map((a) => __spreadProps(__spreadValues({}, a), {
            patientName: pts.find((p) => p.id === a.patientId)?.name || "Unknown"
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
      today: this.todayAppointments.length,
      pending: this.pendingCount,
      completed: this.appointments.filter((a) => a.status === "completed").length
    };
  }
  acceptAppointment(id) {
    const appt = this.appointments.find((a) => a.id === id);
    if (!appt)
      return;
    this.appointmentService.updateAppointment(id, __spreadProps(__spreadValues({}, appt), { status: "confirmed" })).subscribe(() => {
      this.ngOnInit();
    });
  }
  rejectAppointment(id) {
    const appt = this.appointments.find((a) => a.id === id);
    if (!appt)
      return;
    this.appointmentService.updateAppointment(id, __spreadProps(__spreadValues({}, appt), { status: "cancelled" })).subscribe(() => {
      this.ngOnInit();
    });
  }
};
_DoctorDashboardComponent.\u0275fac = function DoctorDashboardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DoctorDashboardComponent)();
};
_DoctorDashboardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorDashboardComponent, selectors: [["app-doctor-dashboard"]], decls: 17, vars: 2, consts: [[1, "page-wrapper"], [1, "container"], [1, "page-header", "d-flex", "justify-between", "align-center"], [1, "d-flex", "gap-2"], ["routerLink", "/doctor/appointments", 1, "btn", "btn-outline-primary", "btn-sm"], [1, "fas", "fa-calendar"], ["routerLink", "/doctor/profile", 1, "btn", "btn-secondary", "btn-sm"], [1, "fas", "fa-user-edit"], ["message", "Loading dashboard..."], [1, "stats-grid"], [1, "stat-card"], [1, "stat-icon", 2, "background", "#d1fae5", "color", "#065f46"], [1, "fas", "fa-calendar-day"], [1, "stat-info"], [1, "stat-value"], [1, "stat-label"], [1, "stat-icon", 2, "background", "#fef3c7", "color", "#92400e"], [1, "fas", "fa-clock"], [1, "stat-icon", 2, "background", "#dbeafe", "color", "#1e40af"], [1, "fas", "fa-check-double"], [1, "stat-icon", 2, "background", "#ede9fe", "color", "#6d28d9"], [1, "fas", "fa-calendar-alt"], [1, "dashboard-grid"], [1, "card"], [1, "card-header"], [1, "section-title"], [1, "badge", "badge-primary"], [1, "card-body", 2, "padding", "0"], [1, "empty-state"], [1, "right-col"], [1, "card", "mb-4"], [1, "fas", "fa-bell"], [1, "badge", 2, "background", "#fef3c7", "color", "#92400e"], [1, "empty-state", 2, "padding", "24px"], [1, "fas", "fa-calendar-week"], ["routerLink", "/doctor/appointments", 1, "btn", "btn-sm", "btn-outline-primary"], [1, "empty-icon"], [1, "fas", "fa-calendar-check"], [1, "appt-row"], [1, "appt-time"], [1, "appt-info"], [1, "text-muted", "fs-sm"], [1, "appt-actions"], [1, "btn", "btn-success", "btn-sm", 3, "click"], [1, "fas", "fa-check"], [1, "btn", "btn-outline-danger", "btn-sm", 3, "click"], [1, "fas", "fa-times"], [1, "appt-info", 2, "flex", "1"], [1, "text-muted"]], template: function DoctorDashboardComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div")(4, "h1");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "Here's your schedule overview for today");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 3)(9, "a", 4);
    \u0275\u0275element(10, "i", 5);
    \u0275\u0275text(11, " Appointments ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "a", 6);
    \u0275\u0275element(13, "i", 7);
    \u0275\u0275text(14, " Profile ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(15, DoctorDashboardComponent_Conditional_15_Template, 1, 0, "app-loading-spinner", 8)(16, DoctorDashboardComponent_Conditional_16_Template, 67, 16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Good day, ", ctx.user.name, " \u{1F44B}");
    \u0275\u0275advance(10);
    \u0275\u0275conditional(ctx.loading ? 15 : 16);
  }
}, dependencies: [CommonModule, RouterLink, LoadingSpinnerComponent, SlicePipe, DateFormatPipe, StatusBadgePipe], styles: ["\n\n.dashboard-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 380px;\n  gap: 20px;\n  align-items: start;\n}\n.right-col[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.section-title[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n}\n.section-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary-dark);\n}\n.appt-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border-light);\n  transition: var(--transition);\n}\n.appt-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.appt-row[_ngcontent-%COMP%]:hover {\n  background: #f9fffe;\n}\n.appt-time[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: var(--primary-dark);\n  white-space: nowrap;\n  min-width: 120px;\n}\n.appt-time[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n}\n.appt-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.appt-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: var(--text-dark);\n}\n.appt-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n}\n@media (max-width: 900px) {\n  .dashboard-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=doctor-dashboard.component.css.map */"] });
var DoctorDashboardComponent = _DoctorDashboardComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoctorDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-doctor-dashboard", standalone: true, imports: [CommonModule, RouterLink, DateFormatPipe, StatusBadgePipe, LoadingSpinnerComponent], template: `<div class="page-wrapper">
  <div class="container">
    <!-- Header -->
    <div class="page-header d-flex justify-between align-center">
      <div>
        <h1>Good day, {{ user.name }} \u{1F44B}</h1>
        <p>Here's your schedule overview for today</p>
      </div>
      <div class="d-flex gap-2">
        <a routerLink="/doctor/appointments" class="btn btn-outline-primary btn-sm">
          <i class="fas fa-calendar"></i> Appointments
        </a>
        <a routerLink="/doctor/profile" class="btn btn-secondary btn-sm">
          <i class="fas fa-user-edit"></i> Profile
        </a>
      </div>
    </div>

    @if (loading) {
      <app-loading-spinner message="Loading dashboard..."></app-loading-spinner>
    } @else {
      <!-- Stats -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon" style="background:#d1fae5; color:#065f46;">
            <i class="fas fa-calendar-day"></i>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.today }}</div>
            <div class="stat-label">Today's Appointments</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background:#fef3c7; color:#92400e;">
            <i class="fas fa-clock"></i>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.pending }}</div>
            <div class="stat-label">Pending Requests</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background:#dbeafe; color:#1e40af;">
            <i class="fas fa-check-double"></i>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.completed }}</div>
            <div class="stat-label">Completed</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background:#ede9fe; color:#6d28d9;">
            <i class="fas fa-calendar-alt"></i>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.total }}</div>
            <div class="stat-label">Total Appointments</div>
          </div>
        </div>
      </div>

      <div class="dashboard-grid">
        <!-- Today's Schedule -->
        <div class="card">
          <div class="card-header">
            <h2 class="section-title"><i class="fas fa-calendar-day"></i> Today's Schedule</h2>
            <span class="badge badge-primary">{{ today | dateFormat:'long' }}</span>
          </div>
          <div class="card-body" style="padding:0">
            @if (todayAppointments.length === 0) {
              <div class="empty-state">
                <div class="empty-icon"><i class="fas fa-calendar-check"></i></div>
                <h3>No appointments today</h3>
                <p>Enjoy your free day!</p>
              </div>
            } @else {
              @for (appt of todayAppointments; track appt.id) {
                <div class="appt-row">
                  <div class="appt-time">
                    <i class="fas fa-clock"></i> {{ appt.timeSlot }}
                  </div>
                  <div class="appt-info">
                    <strong>{{ appt.patientName }}</strong>
                    @if (appt.notes) { <p class="text-muted fs-sm">{{ appt.notes }}</p> }
                  </div>
                  <span [class]="appt.status | statusBadge">{{ appt.status }}</span>
                  @if (appt.status === 'pending') {
                    <div class="appt-actions">
                      <button class="btn btn-success btn-sm" (click)="acceptAppointment(appt.id)">
                        <i class="fas fa-check"></i>
                      </button>
                      <button class="btn btn-outline-danger btn-sm" (click)="rejectAppointment(appt.id)">
                        <i class="fas fa-times"></i>
                      </button>
                    </div>
                  }
                </div>
              }
            }
          </div>
        </div>

        <!-- Right column -->
        <div class="right-col">
          <!-- Pending Requests -->
          <div class="card mb-4">
            <div class="card-header">
              <h2 class="section-title"><i class="fas fa-bell"></i> Pending Requests</h2>
              @if (pendingCount > 0) {
                <span class="badge" style="background:#fef3c7; color:#92400e;">{{ pendingCount }}</span>
              }
            </div>
            <div class="card-body" style="padding:0">
              @for (appt of appointments | slice:0:5; track appt.id) {
                @if (appt.status === 'pending') {
                  <div class="appt-row">
                    <div class="appt-info" style="flex:1">
                      <strong>{{ appt.patientName || 'Patient' }}</strong>
                      <p class="text-muted fs-sm">{{ appt.date | dateFormat }} \xB7 {{ appt.timeSlot }}</p>
                    </div>
                    <button class="btn btn-success btn-sm" (click)="acceptAppointment(appt.id)">Accept</button>
                    <button class="btn btn-outline-danger btn-sm" (click)="rejectAppointment(appt.id)">Reject</button>
                  </div>
                }
              }
              @if (pendingCount === 0) {
                <div class="empty-state" style="padding:24px">
                  <p class="text-muted">No pending requests</p>
                </div>
              }
            </div>
          </div>

          <!-- Upcoming -->
          <div class="card">
            <div class="card-header">
              <h2 class="section-title"><i class="fas fa-calendar-week"></i> Upcoming</h2>
              <a routerLink="/doctor/appointments" class="btn btn-sm btn-outline-primary">View All</a>
            </div>
            <div class="card-body" style="padding:0">
              @if (upcomingAppointments.length === 0) {
                <div class="empty-state" style="padding:24px">
                  <p class="text-muted">No upcoming appointments</p>
                </div>
              } @else {
                @for (appt of upcomingAppointments; track appt.id) {
                  <div class="appt-row">
                    <div class="appt-info" style="flex:1">
                      <strong>{{ appt.patientName }}</strong>
                      <p class="text-muted fs-sm">{{ appt.date | dateFormat }} \xB7 {{ appt.timeSlot }}</p>
                    </div>
                    <span [class]="appt.status | statusBadge">{{ appt.status }}</span>
                  </div>
                }
              }
            </div>
          </div>
        </div>
      </div>
    }
  </div>
</div>
`, styles: ["/* src/app/features/doctor/dashboard/doctor-dashboard.component.scss */\n.dashboard-grid {\n  display: grid;\n  grid-template-columns: 1fr 380px;\n  gap: 20px;\n  align-items: start;\n}\n.right-col {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.section-title {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n}\n.section-title i {\n  color: var(--primary-dark);\n}\n.appt-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border-light);\n  transition: var(--transition);\n}\n.appt-row:last-child {\n  border-bottom: none;\n}\n.appt-row:hover {\n  background: #f9fffe;\n}\n.appt-time {\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: var(--primary-dark);\n  white-space: nowrap;\n  min-width: 120px;\n}\n.appt-time i {\n  margin-right: 4px;\n}\n.appt-info {\n  flex: 1;\n}\n.appt-info strong {\n  font-size: 0.9rem;\n  color: var(--text-dark);\n}\n.appt-actions {\n  display: flex;\n  gap: 6px;\n}\n@media (max-width: 900px) {\n  .dashboard-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=doctor-dashboard.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoctorDashboardComponent, { className: "DoctorDashboardComponent", filePath: "src/app/features/doctor/dashboard/doctor-dashboard.component.ts", lineNumber: 18 });
})();
export {
  DoctorDashboardComponent
};
//# sourceMappingURL=chunk-DLZR346C.js.map
