import {
  StatusBadgePipe
} from "./chunk-EEB6XHFF.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-2YLHNPNP.js";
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
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-4LHLV3GG.js";

// src/app/features/doctor/appointments/doctor-appointments.component.ts
var _c0 = (a0) => ["/doctor/patients", a0];
var _forTrack0 = ($index, $item) => $item.id;
function DoctorAppointmentsComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner", 18);
  }
}
function DoctorAppointmentsComponent_Conditional_33_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 21)(2, "div", 22)(3, "div", 23);
    \u0275\u0275element(4, "i", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6, "No appointments found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Try adjusting your filters");
    \u0275\u0275elementEnd()()()();
  }
}
function DoctorAppointmentsComponent_Conditional_33_For_19_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const appt_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(appt_r1.patientPhone);
  }
}
function DoctorAppointmentsComponent_Conditional_33_For_19_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function DoctorAppointmentsComponent_Conditional_33_For_19_Conditional_24_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const appt_r1 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openConfirm(appt_r1.id, "accept"));
    });
    \u0275\u0275element(1, "i", 38);
    \u0275\u0275text(2, " Accept ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 39);
    \u0275\u0275listener("click", function DoctorAppointmentsComponent_Conditional_33_For_19_Conditional_24_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r2);
      const appt_r1 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openConfirm(appt_r1.id, "reject"));
    });
    \u0275\u0275element(4, "i", 17);
    \u0275\u0275text(5, " Reject ");
    \u0275\u0275elementEnd();
  }
}
function DoctorAppointmentsComponent_Conditional_33_For_19_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 40);
    \u0275\u0275listener("click", function DoctorAppointmentsComponent_Conditional_33_For_19_Conditional_25_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const appt_r1 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openConfirm(appt_r1.id, "complete"));
    });
    \u0275\u0275element(1, "i", 41);
    \u0275\u0275text(2, " Complete ");
    \u0275\u0275elementEnd();
  }
}
function DoctorAppointmentsComponent_Conditional_33_For_19_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function DoctorAppointmentsComponent_Conditional_33_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 25)(3, "div", 26);
    \u0275\u0275element(4, "i", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, DoctorAppointmentsComponent_Conditional_33_For_19_Conditional_8_Template, 2, 1, "p", 28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "dateFormat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td")(13, "span", 29);
    \u0275\u0275element(14, "i", 30);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td", 31);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td")(19, "span");
    \u0275\u0275pipe(20, "statusBadge");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "td")(23, "div", 32);
    \u0275\u0275conditionalCreate(24, DoctorAppointmentsComponent_Conditional_33_For_19_Conditional_24_Template, 6, 0);
    \u0275\u0275conditionalCreate(25, DoctorAppointmentsComponent_Conditional_33_For_19_Conditional_25_Template, 3, 0, "button", 33);
    \u0275\u0275conditionalCreate(26, DoctorAppointmentsComponent_Conditional_33_For_19_Conditional_26_Template, 2, 0, "span", 34);
    \u0275\u0275elementStart(27, "a", 35);
    \u0275\u0275element(28, "i", 36);
    \u0275\u0275text(29, " History ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const appt_r1 = ctx.$implicit;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(appt_r1.patientName);
    \u0275\u0275advance();
    \u0275\u0275conditional(appt_r1.patientPhone ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 12, appt_r1.date));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", appt_r1.timeSlot);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(appt_r1.notes || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(\u0275\u0275pipeBind1(20, 14, appt_r1.status));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(appt_r1.status);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(appt_r1.status === "pending" ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(appt_r1.status === "confirmed" ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(appt_r1.status !== "pending" && appt_r1.status !== "confirmed" ? 26 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(16, _c0, appt_r1.patientId));
  }
}
function DoctorAppointmentsComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "table")(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Time Slot");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275conditionalCreate(17, DoctorAppointmentsComponent_Conditional_33_Conditional_17_Template, 9, 0, "tr");
    \u0275\u0275repeaterCreate(18, DoctorAppointmentsComponent_Conditional_33_For_19_Template, 30, 18, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275conditional(ctx_r2.filtered.length === 0 ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.filtered);
  }
}
var _DoctorAppointmentsComponent = class _DoctorAppointmentsComponent {
  constructor() {
    this.authService = inject(AuthService);
    this.appointmentService = inject(AppointmentService);
    this.doctorService = inject(DoctorService);
    this.user = this.authService.getCurrentUser();
    this.appointments = [];
    this.filtered = [];
    this.loading = true;
    this.filterStatus = "all";
    this.filterDate = "";
    this.showConfirm = false;
    this.confirmId = "";
    this.confirmAction = "accept";
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.appointmentService.getDoctorAppointments(this.user.id).subscribe({
      next: (appts) => {
        this.doctorService.getAllPatients().subscribe((pts) => {
          this.appointments = appts.map((a) => __spreadProps(__spreadValues({}, a), {
            patientName: pts.find((p) => p.id === a.patientId)?.name || "Unknown",
            patientPhone: pts.find((p) => p.id === a.patientId)?.phone || ""
          }));
          this.applyFilter();
          this.loading = false;
        });
      },
      error: () => this.loading = false
    });
  }
  applyFilter() {
    this.filtered = this.appointments.filter((a) => {
      const matchStatus = this.filterStatus === "all" || a.status === this.filterStatus;
      const matchDate = !this.filterDate || a.date === this.filterDate;
      return matchStatus && matchDate;
    });
  }
  openConfirm(id, action) {
    this.confirmId = id;
    this.confirmAction = action;
    this.showConfirm = true;
  }
  onConfirmed() {
    this.showConfirm = false;
    const appt = this.appointments.find((a) => a.id === this.confirmId);
    if (!appt)
      return;
    const statusMap = { accept: "confirmed", reject: "cancelled", complete: "completed" };
    const newStatus = statusMap[this.confirmAction];
    this.appointmentService.updateAppointment(this.confirmId, __spreadProps(__spreadValues({}, appt), { status: newStatus })).subscribe(() => this.load());
  }
  getConfirmMessage() {
    const msgs = {
      accept: "Accept this appointment and confirm it?",
      reject: "Reject and cancel this appointment?",
      complete: "Mark this appointment as completed?"
    };
    return msgs[this.confirmAction];
  }
  getConfirmTitle() {
    return { accept: "Accept Appointment", reject: "Reject Appointment", complete: "Complete Appointment" }[this.confirmAction];
  }
  clearFilters() {
    this.filterStatus = "all";
    this.filterDate = "";
    this.applyFilter();
  }
};
_DoctorAppointmentsComponent.\u0275fac = function DoctorAppointmentsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DoctorAppointmentsComponent)();
};
_DoctorAppointmentsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorAppointmentsComponent, selectors: [["app-doctor-appointments"]], decls: 35, vars: 6, consts: [[1, "page-wrapper"], [1, "container"], [1, "page-header"], [1, "fas", "fa-calendar-alt"], [1, "card", "mb-4"], [1, "card-body"], [1, "filters-row"], [1, "filter-group"], [1, "form-label"], [1, "form-control", 3, "ngModelChange", "change", "ngModel"], ["value", "all"], ["value", "pending"], ["value", "confirmed"], ["value", "completed"], ["value", "cancelled"], ["type", "date", 1, "form-control", 3, "ngModelChange", "change", "ngModel"], [1, "btn", "btn-secondary", 2, "align-self", "flex-end", 3, "click"], [1, "fas", "fa-times"], ["message", "Loading appointments..."], [1, "table-wrapper"], ["confirmText", "Yes, Proceed", 3, "confirmed", "cancelled", "visible", "title", "message"], ["colspan", "6"], [1, "empty-state"], [1, "empty-icon"], [1, "fas", "fa-calendar-times"], [1, "patient-cell"], [1, "patient-icon"], [1, "fas", "fa-user"], [1, "text-muted", "fs-xs"], [1, "time-badge"], [1, "fas", "fa-clock"], [1, "notes-cell"], [1, "action-buttons"], [1, "btn", "btn-primary", "btn-sm"], [1, "text-muted", "fs-sm"], [1, "btn", "btn-secondary", "btn-sm", 3, "routerLink"], [1, "fas", "fa-history"], [1, "btn", "btn-success", "btn-sm", 3, "click"], [1, "fas", "fa-check"], [1, "btn", "btn-outline-danger", "btn-sm", 3, "click"], [1, "btn", "btn-primary", "btn-sm", 3, "click"], [1, "fas", "fa-check-double"]], template: function DoctorAppointmentsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1");
    \u0275\u0275element(4, "i", 3);
    \u0275\u0275text(5, " Manage Appointments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "Review and manage patient appointment requests");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 4)(9, "div", 5)(10, "div", 6)(11, "div", 7)(12, "label", 8);
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "select", 9);
    \u0275\u0275twoWayListener("ngModelChange", function DoctorAppointmentsComponent_Template_select_ngModelChange_14_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.filterStatus, $event) || (ctx.filterStatus = $event);
      return $event;
    });
    \u0275\u0275listener("change", function DoctorAppointmentsComponent_Template_select_change_14_listener() {
      return ctx.applyFilter();
    });
    \u0275\u0275elementStart(15, "option", 10);
    \u0275\u0275text(16, "All Statuses");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "option", 11);
    \u0275\u0275text(18, "Pending");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "option", 12);
    \u0275\u0275text(20, "Confirmed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "option", 13);
    \u0275\u0275text(22, "Completed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "option", 14);
    \u0275\u0275text(24, "Cancelled");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 7)(26, "label", 8);
    \u0275\u0275text(27, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "input", 15);
    \u0275\u0275twoWayListener("ngModelChange", function DoctorAppointmentsComponent_Template_input_ngModelChange_28_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.filterDate, $event) || (ctx.filterDate = $event);
      return $event;
    });
    \u0275\u0275listener("change", function DoctorAppointmentsComponent_Template_input_change_28_listener() {
      return ctx.applyFilter();
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "button", 16);
    \u0275\u0275listener("click", function DoctorAppointmentsComponent_Template_button_click_29_listener() {
      return ctx.clearFilters();
    });
    \u0275\u0275element(30, "i", 17);
    \u0275\u0275text(31, " Clear ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275conditionalCreate(32, DoctorAppointmentsComponent_Conditional_32_Template, 1, 0, "app-loading-spinner", 18)(33, DoctorAppointmentsComponent_Conditional_33_Template, 20, 1, "div", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "app-confirm-dialog", 20);
    \u0275\u0275listener("confirmed", function DoctorAppointmentsComponent_Template_app_confirm_dialog_confirmed_34_listener() {
      return ctx.onConfirmed();
    })("cancelled", function DoctorAppointmentsComponent_Template_app_confirm_dialog_cancelled_34_listener() {
      return ctx.showConfirm = false;
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(14);
    \u0275\u0275twoWayProperty("ngModel", ctx.filterStatus);
    \u0275\u0275advance(14);
    \u0275\u0275twoWayProperty("ngModel", ctx.filterDate);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx.loading ? 32 : 33);
    \u0275\u0275advance(2);
    \u0275\u0275property("visible", ctx.showConfirm)("title", ctx.getConfirmTitle())("message", ctx.getConfirmMessage());
  }
}, dependencies: [CommonModule, RouterLink, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, LoadingSpinnerComponent, ConfirmDialogComponent, DateFormatPipe, StatusBadgePipe], styles: ["\n\n.filters-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  align-items: flex-end;\n  flex-wrap: wrap;\n}\n.filter-group[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 160px;\n}\n.patient-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.patient-icon[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--primary-dark);\n  font-size: 0.85rem;\n  flex-shrink: 0;\n}\n.time-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  background: var(--bg-alt);\n  padding: 3px 10px;\n  border-radius: var(--radius-sm);\n  font-size: 0.8rem;\n  font-weight: 500;\n}\n.time-badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.notes-cell[_ngcontent-%COMP%] {\n  max-width: 180px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-size: 0.82rem;\n  color: var(--text-light);\n}\n.action-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n/*# sourceMappingURL=doctor-appointments.component.css.map */"] });
var DoctorAppointmentsComponent = _DoctorAppointmentsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoctorAppointmentsComponent, [{
    type: Component,
    args: [{ selector: "app-doctor-appointments", standalone: true, imports: [CommonModule, RouterLink, FormsModule, DateFormatPipe, StatusBadgePipe, LoadingSpinnerComponent, ConfirmDialogComponent], template: `<div class="page-wrapper">
  <div class="container">
    <div class="page-header">
      <h1><i class="fas fa-calendar-alt"></i> Manage Appointments</h1>
      <p>Review and manage patient appointment requests</p>
    </div>

    <!-- Filters -->
    <div class="card mb-4">
      <div class="card-body">
        <div class="filters-row">
          <div class="filter-group">
            <label class="form-label">Status</label>
            <select class="form-control" [(ngModel)]="filterStatus" (change)="applyFilter()">
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div class="filter-group">
            <label class="form-label">Date</label>
            <input type="date" class="form-control" [(ngModel)]="filterDate" (change)="applyFilter()">
          </div>
          <button class="btn btn-secondary" (click)="clearFilters()" style="align-self:flex-end">
            <i class="fas fa-times"></i> Clear
          </button>
        </div>
      </div>
    </div>

    @if (loading) {
      <app-loading-spinner message="Loading appointments..."></app-loading-spinner>
    } @else {
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Date</th>
              <th>Time Slot</th>
              <th>Notes</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @if (filtered.length === 0) {
              <tr>
                <td colspan="6">
                  <div class="empty-state">
                    <div class="empty-icon"><i class="fas fa-calendar-times"></i></div>
                    <h3>No appointments found</h3>
                    <p>Try adjusting your filters</p>
                  </div>
                </td>
              </tr>
            }
            @for (appt of filtered; track appt.id) {
              <tr>
                <td>
                  <div class="patient-cell">
                    <div class="patient-icon"><i class="fas fa-user"></i></div>
                    <div>
                      <strong>{{ appt.patientName }}</strong>
                      @if (appt.patientPhone) {
                        <p class="text-muted fs-xs">{{ appt.patientPhone }}</p>
                      }
                    </div>
                  </div>
                </td>
                <td>{{ appt.date | dateFormat }}</td>
                <td><span class="time-badge"><i class="fas fa-clock"></i> {{ appt.timeSlot }}</span></td>
                <td class="notes-cell">{{ appt.notes || '\u2014' }}</td>
                <td><span [class]="appt.status | statusBadge">{{ appt.status }}</span></td>
                <td>
                  <div class="action-buttons">
                    @if (appt.status === 'pending') {
                      <button class="btn btn-success btn-sm" (click)="openConfirm(appt.id, 'accept')">
                        <i class="fas fa-check"></i> Accept
                      </button>
                      <button class="btn btn-outline-danger btn-sm" (click)="openConfirm(appt.id, 'reject')">
                        <i class="fas fa-times"></i> Reject
                      </button>
                    }
                    @if (appt.status === 'confirmed') {
                      <button class="btn btn-primary btn-sm" (click)="openConfirm(appt.id, 'complete')">
                        <i class="fas fa-check-double"></i> Complete
                      </button>
                    }
                    @if (appt.status !== 'pending' && appt.status !== 'confirmed') {
                      <span class="text-muted fs-sm">\u2014</span>
                    }
                    <a [routerLink]="['/doctor/patients', appt.patientId]" class="btn btn-secondary btn-sm">
                      <i class="fas fa-history"></i> History
                    </a>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }
  </div>
</div>

<app-confirm-dialog
  [visible]="showConfirm"
  [title]="getConfirmTitle()"
  [message]="getConfirmMessage()"
  confirmText="Yes, Proceed"
  (confirmed)="onConfirmed()"
  (cancelled)="showConfirm = false">
</app-confirm-dialog>
`, styles: ["/* src/app/features/doctor/appointments/doctor-appointments.component.scss */\n.filters-row {\n  display: flex;\n  gap: 16px;\n  align-items: flex-end;\n  flex-wrap: wrap;\n}\n.filter-group {\n  flex: 1;\n  min-width: 160px;\n}\n.patient-cell {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.patient-icon {\n  width: 34px;\n  height: 34px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--primary-dark);\n  font-size: 0.85rem;\n  flex-shrink: 0;\n}\n.time-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  background: var(--bg-alt);\n  padding: 3px 10px;\n  border-radius: var(--radius-sm);\n  font-size: 0.8rem;\n  font-weight: 500;\n}\n.time-badge i {\n  color: var(--primary);\n}\n.notes-cell {\n  max-width: 180px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-size: 0.82rem;\n  color: var(--text-light);\n}\n.action-buttons {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n/*# sourceMappingURL=doctor-appointments.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoctorAppointmentsComponent, { className: "DoctorAppointmentsComponent", filePath: "src/app/features/doctor/appointments/doctor-appointments.component.ts", lineNumber: 20 });
})();
export {
  DoctorAppointmentsComponent
};
//# sourceMappingURL=chunk-7VQAQZL4.js.map
