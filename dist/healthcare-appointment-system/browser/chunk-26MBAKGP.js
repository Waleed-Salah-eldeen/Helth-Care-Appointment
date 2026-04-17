import {
  ConfirmDialogComponent
} from "./chunk-2P6Q7XIE.js";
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
  __spreadProps,
  __spreadValues,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-4LHLV3GG.js";

// src/app/features/patient/appointments/patient-appointments.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function PatientAppointmentsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "i", 11);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.successMsg);
  }
}
function PatientAppointmentsComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner");
  }
}
function PatientAppointmentsComponent_Conditional_20_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 14);
    \u0275\u0275element(2, "i", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "No appointments found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 16);
    \u0275\u0275text(8, "Book an Appointment");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("You have no ", ctx_r0.activeTab, " appointments.");
  }
}
function PatientAppointmentsComponent_Conditional_20_Conditional_1_For_2_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275element(1, "i", 29);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const appt_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", appt_r2.notes);
  }
}
function PatientAppointmentsComponent_Conditional_20_Conditional_1_For_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function PatientAppointmentsComponent_Conditional_20_Conditional_1_For_2_Conditional_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const appt_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.confirmCancel(appt_r2.id));
    });
    \u0275\u0275element(1, "i", 31);
    \u0275\u0275text(2, " Cancel ");
    \u0275\u0275elementEnd();
  }
}
function PatientAppointmentsComponent_Conditional_20_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18)(2, "div", 19)(3, "div", 20);
    \u0275\u0275element(4, "i", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 22)(6, "h3");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 23);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 24)(11, "span");
    \u0275\u0275element(12, "i", 25);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "dateFormat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275element(16, "i", 7);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(18, PatientAppointmentsComponent_Conditional_20_Conditional_1_For_2_Conditional_18_Template, 3, 1, "p", 26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 27)(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(22, PatientAppointmentsComponent_Conditional_20_Conditional_1_For_2_Conditional_22_Template, 3, 0, "button", 28);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const appt_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(appt_r2.doctorName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(appt_r2.doctorSpec);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(14, 9, appt_r2.date, "long"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", appt_r2.timeSlot);
    \u0275\u0275advance();
    \u0275\u0275conditional(appt_r2.notes ? 18 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r0.getStatusClass(appt_r2.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(appt_r2.status);
    \u0275\u0275advance();
    \u0275\u0275conditional(appt_r2.status === "pending" || appt_r2.status === "confirmed" ? 22 : -1);
  }
}
function PatientAppointmentsComponent_Conditional_20_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275repeaterCreate(1, PatientAppointmentsComponent_Conditional_20_Conditional_1_For_2_Template, 23, 12, "div", 17, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.filtered);
  }
}
function PatientAppointmentsComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PatientAppointmentsComponent_Conditional_20_Conditional_0_Template, 9, 1, "div", 12)(1, PatientAppointmentsComponent_Conditional_20_Conditional_1_Template, 3, 0, "div", 13);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.filtered.length === 0 ? 0 : 1);
  }
}
var _PatientAppointmentsComponent = class _PatientAppointmentsComponent {
  constructor() {
    this.authService = inject(AuthService);
    this.appointmentService = inject(AppointmentService);
    this.doctorService = inject(DoctorService);
    this.user = this.authService.getCurrentUser();
    this.appointments = [];
    this.loading = true;
    this.activeTab = "upcoming";
    this.showConfirm = false;
    this.selectedId = "";
    this.successMsg = "";
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.appointmentService.getPatientAppointments(this.user.id).subscribe({
      next: (appts) => {
        this.doctorService.getAllDoctors().subscribe((docs) => {
          this.appointments = appts.map((a) => __spreadProps(__spreadValues({}, a), {
            doctorName: docs.find((d) => d.id === a.doctorId)?.name || "Unknown",
            doctorSpec: docs.find((d) => d.id === a.doctorId)?.specialization || ""
          }));
          this.loading = false;
        });
      },
      error: () => this.loading = false
    });
  }
  get filtered() {
    const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    if (this.activeTab === "upcoming")
      return this.appointments.filter((a) => a.date >= today && a.status !== "cancelled");
    if (this.activeTab === "past")
      return this.appointments.filter((a) => a.date < today || a.status === "completed" || a.status === "cancelled");
    return this.appointments;
  }
  confirmCancel(id) {
    this.selectedId = id;
    this.showConfirm = true;
  }
  doCancel() {
    this.showConfirm = false;
    this.appointmentService.cancelAppointment(this.selectedId).subscribe(() => {
      this.successMsg = "Appointment cancelled successfully.";
      this.load();
      setTimeout(() => this.successMsg = "", 3e3);
    });
  }
  getStatusClass(status) {
    const map = { pending: "badge-pending", confirmed: "badge-confirmed", completed: "badge-completed", cancelled: "badge-cancelled" };
    return "badge " + (map[status] || "");
  }
};
_PatientAppointmentsComponent.\u0275fac = function PatientAppointmentsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PatientAppointmentsComponent)();
};
_PatientAppointmentsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PatientAppointmentsComponent, selectors: [["app-patient-appointments"]], decls: 22, vars: 10, consts: [[1, "page-wrapper"], [1, "container"], [1, "page-header"], [1, "fas", "fa-calendar-alt", 2, "color", "var(--primary)"], [1, "alert", "alert-success"], [1, "tabs-bar", "mb-4"], [1, "tab-btn", 3, "click"], [1, "fas", "fa-clock"], [1, "fas", "fa-history"], [1, "fas", "fa-list"], ["title", "Cancel Appointment", "message", "Are you sure you want to cancel this appointment? This cannot be undone.", "confirmText", "Yes, Cancel", 3, "confirmed", "cancelled", "visible"], [1, "fas", "fa-check-circle"], [1, "empty-state"], [1, "appointments-list"], [1, "empty-icon"], [1, "fas", "fa-calendar-times"], ["routerLink", "/doctors", 1, "btn", "btn-primary", "mt-4"], [1, "appt-card", "card"], [1, "appt-card-body"], [1, "appt-left"], [1, "appt-avatar"], [1, "fas", "fa-user-md"], [1, "appt-details"], [1, "spec-tag"], [1, "appt-meta"], [1, "fas", "fa-calendar"], [1, "appt-notes"], [1, "appt-right"], [1, "btn", "btn-outline-danger", "btn-sm", "mt-3"], [1, "fas", "fa-sticky-note"], [1, "btn", "btn-outline-danger", "btn-sm", "mt-3", 3, "click"], [1, "fas", "fa-times"]], template: function PatientAppointmentsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1");
    \u0275\u0275element(4, "i", 3);
    \u0275\u0275text(5, " My Appointments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "Track and manage all your medical appointments");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, PatientAppointmentsComponent_Conditional_8_Template, 3, 1, "div", 4);
    \u0275\u0275elementStart(9, "div", 5)(10, "button", 6);
    \u0275\u0275listener("click", function PatientAppointmentsComponent_Template_button_click_10_listener() {
      return ctx.activeTab = "upcoming";
    });
    \u0275\u0275element(11, "i", 7);
    \u0275\u0275text(12, " Upcoming ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 6);
    \u0275\u0275listener("click", function PatientAppointmentsComponent_Template_button_click_13_listener() {
      return ctx.activeTab = "past";
    });
    \u0275\u0275element(14, "i", 8);
    \u0275\u0275text(15, " Past ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 6);
    \u0275\u0275listener("click", function PatientAppointmentsComponent_Template_button_click_16_listener() {
      return ctx.activeTab = "all";
    });
    \u0275\u0275element(17, "i", 9);
    \u0275\u0275text(18, " All ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(19, PatientAppointmentsComponent_Conditional_19_Template, 1, 0, "app-loading-spinner");
    \u0275\u0275conditionalCreate(20, PatientAppointmentsComponent_Conditional_20_Template, 2, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "app-confirm-dialog", 10);
    \u0275\u0275listener("confirmed", function PatientAppointmentsComponent_Template_app_confirm_dialog_confirmed_21_listener() {
      return ctx.doCancel();
    })("cancelled", function PatientAppointmentsComponent_Template_app_confirm_dialog_cancelled_21_listener() {
      return ctx.showConfirm = false;
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx.successMsg ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx.activeTab === "upcoming");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx.activeTab === "past");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx.activeTab === "all");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx.loading ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx.loading ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("visible", ctx.showConfirm);
  }
}, dependencies: [CommonModule, RouterLink, ConfirmDialogComponent, LoadingSpinnerComponent, DateFormatPipe], styles: ["\n\n.tabs-bar[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  background: var(--bg-alt);\n  padding: 4px;\n  border-radius: var(--radius-lg);\n  width: fit-content;\n}\n.tab-btn[_ngcontent-%COMP%] {\n  padding: 8px 18px;\n  border-radius: var(--radius);\n  border: none;\n  background: transparent;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: var(--text-light);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--transition);\n}\n.tab-btn.active[_ngcontent-%COMP%] {\n  background: #fff;\n  color: var(--primary-dark);\n  box-shadow: var(--shadow-sm);\n}\n.tab-btn[_ngcontent-%COMP%]:hover:not(.active) {\n  color: var(--text-dark);\n}\n.appointments-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.appt-card[_ngcontent-%COMP%] {\n  transition: var(--transition);\n}\n.appt-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.appt-card-body[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.appt-left[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  flex: 1;\n}\n.appt-avatar[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: var(--radius);\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.3rem;\n  flex-shrink: 0;\n}\n.appt-details[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 2px;\n}\n.spec-tag[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  font-size: 0.72rem;\n  font-weight: 600;\n  padding: 2px 8px;\n  border-radius: 12px;\n  margin-bottom: 8px;\n}\n.appt-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  font-size: 0.82rem;\n  color: var(--text-light);\n}\n.appt-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n  margin-right: 4px;\n}\n.appt-notes[_ngcontent-%COMP%] {\n  margin-top: 6px;\n  font-size: 0.8rem;\n  color: var(--text-light);\n}\n.appt-notes[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--warning);\n  margin-right: 4px;\n}\n.appt-right[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n}\n/*# sourceMappingURL=patient-appointments.component.css.map */"] });
var PatientAppointmentsComponent = _PatientAppointmentsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PatientAppointmentsComponent, [{
    type: Component,
    args: [{ selector: "app-patient-appointments", standalone: true, imports: [CommonModule, RouterLink, DateFormatPipe, ConfirmDialogComponent, LoadingSpinnerComponent], template: `<div class="page-wrapper">
  <div class="container">
    <div class="page-header">
      <h1><i class="fas fa-calendar-alt" style="color:var(--primary)"></i> My Appointments</h1>
      <p>Track and manage all your medical appointments</p>
    </div>

    @if (successMsg) {
      <div class="alert alert-success"><i class="fas fa-check-circle"></i> {{ successMsg }}</div>
    }

    <!-- Tabs -->
    <div class="tabs-bar mb-4">
      <button class="tab-btn" [class.active]="activeTab==='upcoming'" (click)="activeTab='upcoming'">
        <i class="fas fa-clock"></i> Upcoming
      </button>
      <button class="tab-btn" [class.active]="activeTab==='past'" (click)="activeTab='past'">
        <i class="fas fa-history"></i> Past
      </button>
      <button class="tab-btn" [class.active]="activeTab==='all'" (click)="activeTab='all'">
        <i class="fas fa-list"></i> All
      </button>
    </div>

    @if (loading) { <app-loading-spinner></app-loading-spinner> }

    @if (!loading) {
      @if (filtered.length === 0) {
        <div class="empty-state">
          <div class="empty-icon"><i class="fas fa-calendar-times"></i></div>
          <h3>No appointments found</h3>
          <p>You have no {{ activeTab }} appointments.</p>
          <a routerLink="/doctors" class="btn btn-primary mt-4">Book an Appointment</a>
        </div>
      } @else {
        <div class="appointments-list">
          @for (appt of filtered; track appt.id) {
            <div class="appt-card card">
              <div class="appt-card-body">
                <div class="appt-left">
                  <div class="appt-avatar"><i class="fas fa-user-md"></i></div>
                  <div class="appt-details">
                    <h3>{{ appt.doctorName }}</h3>
                    <span class="spec-tag">{{ appt.doctorSpec }}</span>
                    <div class="appt-meta">
                      <span><i class="fas fa-calendar"></i> {{ appt.date | dateFormat:'long' }}</span>
                      <span><i class="fas fa-clock"></i> {{ appt.timeSlot }}</span>
                    </div>
                    @if (appt.notes) {
                      <p class="appt-notes"><i class="fas fa-sticky-note"></i> {{ appt.notes }}</p>
                    }
                  </div>
                </div>
                <div class="appt-right">
                  <span [class]="getStatusClass(appt.status)">{{ appt.status }}</span>
                  @if (appt.status === 'pending' || appt.status === 'confirmed') {
                    <button class="btn btn-outline-danger btn-sm mt-3" (click)="confirmCancel(appt.id)">
                      <i class="fas fa-times"></i> Cancel
                    </button>
                  }
                </div>
              </div>
            </div>
          }
        </div>
      }
    }
  </div>
</div>

<app-confirm-dialog
  [visible]="showConfirm"
  title="Cancel Appointment"
  message="Are you sure you want to cancel this appointment? This cannot be undone."
  confirmText="Yes, Cancel"
  (confirmed)="doCancel()"
  (cancelled)="showConfirm = false">
</app-confirm-dialog>
`, styles: ["/* src/app/features/patient/appointments/patient-appointments.component.scss */\n.tabs-bar {\n  display: flex;\n  gap: 4px;\n  background: var(--bg-alt);\n  padding: 4px;\n  border-radius: var(--radius-lg);\n  width: fit-content;\n}\n.tab-btn {\n  padding: 8px 18px;\n  border-radius: var(--radius);\n  border: none;\n  background: transparent;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: var(--text-light);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--transition);\n}\n.tab-btn.active {\n  background: #fff;\n  color: var(--primary-dark);\n  box-shadow: var(--shadow-sm);\n}\n.tab-btn:hover:not(.active) {\n  color: var(--text-dark);\n}\n.appointments-list {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.appt-card {\n  transition: var(--transition);\n}\n.appt-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.appt-card-body {\n  padding: 20px 24px;\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.appt-left {\n  display: flex;\n  gap: 16px;\n  flex: 1;\n}\n.appt-avatar {\n  width: 52px;\n  height: 52px;\n  border-radius: var(--radius);\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.3rem;\n  flex-shrink: 0;\n}\n.appt-details h3 {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 2px;\n}\n.spec-tag {\n  display: inline-block;\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  font-size: 0.72rem;\n  font-weight: 600;\n  padding: 2px 8px;\n  border-radius: 12px;\n  margin-bottom: 8px;\n}\n.appt-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  font-size: 0.82rem;\n  color: var(--text-light);\n}\n.appt-meta i {\n  color: var(--primary);\n  margin-right: 4px;\n}\n.appt-notes {\n  margin-top: 6px;\n  font-size: 0.8rem;\n  color: var(--text-light);\n}\n.appt-notes i {\n  color: var(--warning);\n  margin-right: 4px;\n}\n.appt-right {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n}\n/*# sourceMappingURL=patient-appointments.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PatientAppointmentsComponent, { className: "PatientAppointmentsComponent", filePath: "src/app/features/patient/appointments/patient-appointments.component.ts", lineNumber: 19 });
})();
export {
  PatientAppointmentsComponent
};
//# sourceMappingURL=chunk-26MBAKGP.js.map
