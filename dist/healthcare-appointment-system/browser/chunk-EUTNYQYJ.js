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
  LoadingSpinnerComponent
} from "./chunk-4XLI6CUB.js";
import {
  DoctorService
} from "./chunk-AJPLAV3C.js";
import "./chunk-63O4K7RH.js";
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

// src/app/features/admin/manage-appointments/manage-appointments.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function ManageAppointmentsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "i", 25);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.success);
  }
}
function ManageAppointmentsComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner", 23);
  }
}
function ManageAppointmentsComponent_Conditional_40_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 28)(2, "div", 29)(3, "div", 30);
    \u0275\u0275element(4, "i", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6, "No appointments found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Try adjusting your filters");
    \u0275\u0275elementEnd()()()();
  }
}
function ManageAppointmentsComponent_Conditional_40_For_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 32)(3, "div", 33);
    \u0275\u0275element(4, "i", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td")(7, "div", 32)(8, "div", 35);
    \u0275\u0275element(9, "i", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td")(12, "span", 37);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "dateFormat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td")(18, "span", 38);
    \u0275\u0275element(19, "i", 39);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "td")(22, "span");
    \u0275\u0275pipe(23, "statusBadge");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "td")(26, "button", 40);
    \u0275\u0275listener("click", function ManageAppointmentsComponent_Conditional_40_For_29_Template_button_click_26_listener() {
      const appt_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.confirmDelete(appt_r3.id));
    });
    \u0275\u0275element(27, "i", 41);
    \u0275\u0275text(28, " Delete ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const appt_r3 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", appt_r3.patientName, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", appt_r3.doctorName, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(appt_r3.doctorSpec);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 8, appt_r3.date));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", appt_r3.timeSlot);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(\u0275\u0275pipeBind1(23, 10, appt_r3.status));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(appt_r3.status);
  }
}
function ManageAppointmentsComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275text(1, " Showing ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " of ");
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " appointments ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 27)(9, "table")(10, "thead")(11, "tr")(12, "th");
    \u0275\u0275text(13, "Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Doctor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Specialization");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th");
    \u0275\u0275text(19, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "th");
    \u0275\u0275text(21, "Time Slot");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "th");
    \u0275\u0275text(23, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "th");
    \u0275\u0275text(25, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "tbody");
    \u0275\u0275conditionalCreate(27, ManageAppointmentsComponent_Conditional_40_Conditional_27_Template, 9, 0, "tr");
    \u0275\u0275repeaterCreate(28, ManageAppointmentsComponent_Conditional_40_For_29_Template, 29, 12, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.filtered.length);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.appointments.length);
    \u0275\u0275advance(21);
    \u0275\u0275conditional(ctx_r0.filtered.length === 0 ? 27 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.filtered);
  }
}
var _ManageAppointmentsComponent = class _ManageAppointmentsComponent {
  constructor() {
    this.appointmentService = inject(AppointmentService);
    this.doctorService = inject(DoctorService);
    this.appointments = [];
    this.filtered = [];
    this.loading = true;
    this.filterStatus = "all";
    this.filterDate = "";
    this.searchText = "";
    this.showConfirm = false;
    this.deleteId = "";
    this.success = "";
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.doctorService.getAllDoctors().subscribe((doctors) => {
      this.doctorService.getAllPatients().subscribe((patients) => {
        this.appointmentService.getAllAppointments().subscribe({
          next: (appts) => {
            this.appointments = appts.map((a) => __spreadProps(__spreadValues({}, a), {
              patientName: patients.find((p) => p.id === a.patientId)?.name || "Unknown",
              doctorName: doctors.find((d) => d.id === a.doctorId)?.name || "Unknown",
              doctorSpec: doctors.find((d) => d.id === a.doctorId)?.specialization || ""
            }));
            this.applyFilter();
            this.loading = false;
          },
          error: () => this.loading = false
        });
      });
    });
  }
  applyFilter() {
    this.filtered = this.appointments.filter((a) => {
      const matchStatus = this.filterStatus === "all" || a.status === this.filterStatus;
      const matchDate = !this.filterDate || a.date === this.filterDate;
      const matchSearch = !this.searchText || a.patientName.toLowerCase().includes(this.searchText.toLowerCase()) || a.doctorName.toLowerCase().includes(this.searchText.toLowerCase());
      return matchStatus && matchDate && matchSearch;
    });
  }
  confirmDelete(id) {
    this.deleteId = id;
    this.showConfirm = true;
  }
  onDeleteConfirmed() {
    this.showConfirm = false;
    this.appointmentService.cancelAppointment(this.deleteId).subscribe(() => {
      this.success = "Appointment deleted.";
      this.load();
    });
  }
  clearFilters() {
    this.filterStatus = "all";
    this.filterDate = "";
    this.searchText = "";
    this.applyFilter();
  }
};
_ManageAppointmentsComponent.\u0275fac = function ManageAppointmentsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ManageAppointmentsComponent)();
};
_ManageAppointmentsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ManageAppointmentsComponent, selectors: [["app-manage-appointments"]], decls: 42, vars: 6, consts: [[1, "page-wrapper"], [1, "container"], [1, "page-header"], [1, "fas", "fa-calendar-alt"], [1, "alert", "alert-success"], [1, "card", "mb-4"], [1, "card-body"], [1, "filters-row"], [1, "filter-group", 2, "flex", "2"], [1, "form-label"], [1, "search-bar"], [1, "fas", "fa-search"], ["type", "text", "placeholder", "Search by patient or doctor name...", 1, "form-control", 3, "ngModelChange", "input", "ngModel"], [1, "filter-group"], [1, "form-control", 3, "ngModelChange", "change", "ngModel"], ["value", "all"], ["value", "pending"], ["value", "confirmed"], ["value", "completed"], ["value", "cancelled"], ["type", "date", 1, "form-control", 3, "ngModelChange", "change", "ngModel"], [1, "btn", "btn-secondary", 2, "align-self", "flex-end", 3, "click"], [1, "fas", "fa-times"], ["message", "Loading appointments..."], ["title", "Delete Appointment", "message", "Are you sure you want to permanently delete this appointment?", "confirmText", "Yes, Delete", 3, "confirmed", "cancelled", "visible"], [1, "fas", "fa-check-circle"], [1, "results-info", "mb-2"], [1, "table-wrapper"], ["colspan", "7"], [1, "empty-state"], [1, "empty-icon"], [1, "fas", "fa-calendar-times"], [1, "name-cell"], [1, "name-icon", "patient"], [1, "fas", "fa-user"], [1, "name-icon", "doctor"], [1, "fas", "fa-user-md"], [1, "badge", "badge-doctor"], [1, "time-chip"], [1, "fas", "fa-clock"], [1, "btn", "btn-outline-danger", "btn-sm", 3, "click"], [1, "fas", "fa-trash"]], template: function ManageAppointmentsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1");
    \u0275\u0275element(4, "i", 3);
    \u0275\u0275text(5, " All Appointments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "View and manage all system appointments");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, ManageAppointmentsComponent_Conditional_8_Template, 3, 1, "div", 4);
    \u0275\u0275elementStart(9, "div", 5)(10, "div", 6)(11, "div", 7)(12, "div", 8)(13, "label", 9);
    \u0275\u0275text(14, "Search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 10);
    \u0275\u0275element(16, "i", 11);
    \u0275\u0275elementStart(17, "input", 12);
    \u0275\u0275twoWayListener("ngModelChange", function ManageAppointmentsComponent_Template_input_ngModelChange_17_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.searchText, $event) || (ctx.searchText = $event);
      return $event;
    });
    \u0275\u0275listener("input", function ManageAppointmentsComponent_Template_input_input_17_listener() {
      return ctx.applyFilter();
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 13)(19, "label", 9);
    \u0275\u0275text(20, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "select", 14);
    \u0275\u0275twoWayListener("ngModelChange", function ManageAppointmentsComponent_Template_select_ngModelChange_21_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.filterStatus, $event) || (ctx.filterStatus = $event);
      return $event;
    });
    \u0275\u0275listener("change", function ManageAppointmentsComponent_Template_select_change_21_listener() {
      return ctx.applyFilter();
    });
    \u0275\u0275elementStart(22, "option", 15);
    \u0275\u0275text(23, "All");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "option", 16);
    \u0275\u0275text(25, "Pending");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "option", 17);
    \u0275\u0275text(27, "Confirmed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "option", 18);
    \u0275\u0275text(29, "Completed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "option", 19);
    \u0275\u0275text(31, "Cancelled");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "div", 13)(33, "label", 9);
    \u0275\u0275text(34, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function ManageAppointmentsComponent_Template_input_ngModelChange_35_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.filterDate, $event) || (ctx.filterDate = $event);
      return $event;
    });
    \u0275\u0275listener("change", function ManageAppointmentsComponent_Template_input_change_35_listener() {
      return ctx.applyFilter();
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "button", 21);
    \u0275\u0275listener("click", function ManageAppointmentsComponent_Template_button_click_36_listener() {
      return ctx.clearFilters();
    });
    \u0275\u0275element(37, "i", 22);
    \u0275\u0275text(38, " Clear ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275conditionalCreate(39, ManageAppointmentsComponent_Conditional_39_Template, 1, 0, "app-loading-spinner", 23)(40, ManageAppointmentsComponent_Conditional_40_Template, 30, 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "app-confirm-dialog", 24);
    \u0275\u0275listener("confirmed", function ManageAppointmentsComponent_Template_app_confirm_dialog_confirmed_41_listener() {
      return ctx.onDeleteConfirmed();
    })("cancelled", function ManageAppointmentsComponent_Template_app_confirm_dialog_cancelled_41_listener() {
      return ctx.showConfirm = false;
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx.success ? 8 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx.searchText);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.filterStatus);
    \u0275\u0275advance(14);
    \u0275\u0275twoWayProperty("ngModel", ctx.filterDate);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx.loading ? 39 : 40);
    \u0275\u0275advance(2);
    \u0275\u0275property("visible", ctx.showConfirm);
  }
}, dependencies: [CommonModule, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, LoadingSpinnerComponent, ConfirmDialogComponent, DateFormatPipe, StatusBadgePipe], styles: ["\n\n.filters-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  align-items: flex-end;\n  flex-wrap: wrap;\n}\n.filter-group[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 150px;\n}\n.results-info[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  color: var(--text-light);\n}\n.name-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.875rem;\n}\n.name-icon[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.75rem;\n  flex-shrink: 0;\n}\n.name-icon.patient[_ngcontent-%COMP%] {\n  background: var(--primary-light);\n  color: var(--primary-dark);\n}\n.name-icon.doctor[_ngcontent-%COMP%] {\n  background: #ede9fe;\n  color: #6d28d9;\n}\n.time-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  background: var(--bg-alt);\n  padding: 3px 8px;\n  border-radius: var(--radius-sm);\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.time-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n/*# sourceMappingURL=manage-appointments.component.css.map */"] });
var ManageAppointmentsComponent = _ManageAppointmentsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ManageAppointmentsComponent, [{
    type: Component,
    args: [{ selector: "app-manage-appointments", standalone: true, imports: [CommonModule, FormsModule, DateFormatPipe, StatusBadgePipe, LoadingSpinnerComponent, ConfirmDialogComponent], template: '<div class="page-wrapper">\n  <div class="container">\n    <div class="page-header">\n      <h1><i class="fas fa-calendar-alt"></i> All Appointments</h1>\n      <p>View and manage all system appointments</p>\n    </div>\n\n    @if (success) { <div class="alert alert-success"><i class="fas fa-check-circle"></i> {{ success }}</div> }\n\n    <!-- Filters -->\n    <div class="card mb-4">\n      <div class="card-body">\n        <div class="filters-row">\n          <div class="filter-group" style="flex:2">\n            <label class="form-label">Search</label>\n            <div class="search-bar">\n              <i class="fas fa-search"></i>\n              <input type="text" class="form-control" [(ngModel)]="searchText"\n                (input)="applyFilter()" placeholder="Search by patient or doctor name...">\n            </div>\n          </div>\n          <div class="filter-group">\n            <label class="form-label">Status</label>\n            <select class="form-control" [(ngModel)]="filterStatus" (change)="applyFilter()">\n              <option value="all">All</option>\n              <option value="pending">Pending</option>\n              <option value="confirmed">Confirmed</option>\n              <option value="completed">Completed</option>\n              <option value="cancelled">Cancelled</option>\n            </select>\n          </div>\n          <div class="filter-group">\n            <label class="form-label">Date</label>\n            <input type="date" class="form-control" [(ngModel)]="filterDate" (change)="applyFilter()">\n          </div>\n          <button class="btn btn-secondary" (click)="clearFilters()" style="align-self:flex-end">\n            <i class="fas fa-times"></i> Clear\n          </button>\n        </div>\n      </div>\n    </div>\n\n    @if (loading) {\n      <app-loading-spinner message="Loading appointments..."></app-loading-spinner>\n    } @else {\n      <div class="results-info mb-2">\n        Showing <strong>{{ filtered.length }}</strong> of <strong>{{ appointments.length }}</strong> appointments\n      </div>\n      <div class="table-wrapper">\n        <table>\n          <thead>\n            <tr>\n              <th>Patient</th>\n              <th>Doctor</th>\n              <th>Specialization</th>\n              <th>Date</th>\n              <th>Time Slot</th>\n              <th>Status</th>\n              <th>Actions</th>\n            </tr>\n          </thead>\n          <tbody>\n            @if (filtered.length === 0) {\n              <tr><td colspan="7">\n                <div class="empty-state">\n                  <div class="empty-icon"><i class="fas fa-calendar-times"></i></div>\n                  <h3>No appointments found</h3>\n                  <p>Try adjusting your filters</p>\n                </div>\n              </td></tr>\n            }\n            @for (appt of filtered; track appt.id) {\n              <tr>\n                <td>\n                  <div class="name-cell">\n                    <div class="name-icon patient"><i class="fas fa-user"></i></div>\n                    {{ appt.patientName }}\n                  </div>\n                </td>\n                <td>\n                  <div class="name-cell">\n                    <div class="name-icon doctor"><i class="fas fa-user-md"></i></div>\n                    {{ appt.doctorName }}\n                  </div>\n                </td>\n                <td><span class="badge badge-doctor">{{ appt.doctorSpec }}</span></td>\n                <td>{{ appt.date | dateFormat }}</td>\n                <td>\n                  <span class="time-chip"><i class="fas fa-clock"></i> {{ appt.timeSlot }}</span>\n                </td>\n                <td><span [class]="appt.status | statusBadge">{{ appt.status }}</span></td>\n                <td>\n                  <button class="btn btn-outline-danger btn-sm" (click)="confirmDelete(appt.id)">\n                    <i class="fas fa-trash"></i> Delete\n                  </button>\n                </td>\n              </tr>\n            }\n          </tbody>\n        </table>\n      </div>\n    }\n  </div>\n</div>\n\n<app-confirm-dialog\n  [visible]="showConfirm"\n  title="Delete Appointment"\n  message="Are you sure you want to permanently delete this appointment?"\n  confirmText="Yes, Delete"\n  (confirmed)="onDeleteConfirmed()"\n  (cancelled)="showConfirm = false">\n</app-confirm-dialog>\n', styles: ["/* src/app/features/admin/manage-appointments/manage-appointments.component.scss */\n.filters-row {\n  display: flex;\n  gap: 16px;\n  align-items: flex-end;\n  flex-wrap: wrap;\n}\n.filter-group {\n  flex: 1;\n  min-width: 150px;\n}\n.results-info {\n  font-size: 0.875rem;\n  color: var(--text-light);\n}\n.name-cell {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.875rem;\n}\n.name-icon {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.75rem;\n  flex-shrink: 0;\n}\n.name-icon.patient {\n  background: var(--primary-light);\n  color: var(--primary-dark);\n}\n.name-icon.doctor {\n  background: #ede9fe;\n  color: #6d28d9;\n}\n.time-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  background: var(--bg-alt);\n  padding: 3px 8px;\n  border-radius: var(--radius-sm);\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.time-chip i {\n  color: var(--primary);\n}\n/*# sourceMappingURL=manage-appointments.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ManageAppointmentsComponent, { className: "ManageAppointmentsComponent", filePath: "src/app/features/admin/manage-appointments/manage-appointments.component.ts", lineNumber: 18 });
})();
export {
  ManageAppointmentsComponent
};
//# sourceMappingURL=chunk-EUTNYQYJ.js.map
