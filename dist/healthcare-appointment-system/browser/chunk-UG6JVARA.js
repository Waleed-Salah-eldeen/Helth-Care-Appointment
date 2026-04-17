import {
  SearchPipe
} from "./chunk-JUPXDOIS.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-2YLHNPNP.js";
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
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-4LHLV3GG.js";

// src/app/features/admin/manage-patients/manage-patients.component.ts
var _c0 = () => ["name", "email", "phone"];
var _forTrack0 = ($index, $item) => $item.id;
function ManagePatientsComponent_Conditional_13_Conditional_30_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "span", 25);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "dateFormat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const appt_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(3, 6, appt_r3.date), " \xB7 ", appt_r3.timeSlot);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(\u0275\u0275interpolate1("badge badge-", appt_r3.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(appt_r3.status);
  }
}
function ManagePatientsComponent_Conditional_13_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h4", 23);
    \u0275\u0275text(1, "Appointment History");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(2, ManagePatientsComponent_Conditional_13_Conditional_30_For_3_Template, 6, 8, "div", 24, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.patientAppointments);
  }
}
function ManagePatientsComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275listener("click", function ManagePatientsComponent_Conditional_13_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectedPatient = null);
    });
    \u0275\u0275elementStart(1, "div", 13);
    \u0275\u0275listener("click", function ManagePatientsComponent_Conditional_13_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 14)(3, "div", 15)(4, "div", 16);
    \u0275\u0275element(5, "i", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "h2");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 18);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "button", 19);
    \u0275\u0275listener("click", function ManagePatientsComponent_Conditional_13_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectedPatient = null);
    });
    \u0275\u0275element(12, "i", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 21)(14, "div", 22)(15, "span");
    \u0275\u0275text(16, "Phone:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "strong");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 22)(20, "span");
    \u0275\u0275text(21, "Joined:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "strong");
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "dateFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 22)(26, "span");
    \u0275\u0275text(27, "Total Appointments:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "strong");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(30, ManagePatientsComponent_Conditional_13_Conditional_30_Template, 4, 0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.selectedPatient.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.selectedPatient.email);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.selectedPatient.phone);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(24, 6, ctx_r1.selectedPatient.createdAt, "long"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.patientAppointments.length);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.patientAppointments.length > 0 ? 30 : -1);
  }
}
function ManagePatientsComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner", 10);
  }
}
function ManagePatientsComponent_Conditional_15_For_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 26)(3, "div", 27);
    \u0275\u0275element(4, "i", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 29);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "dateFormat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td")(16, "span", 30);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td")(19, "button", 31);
    \u0275\u0275listener("click", function ManagePatientsComponent_Conditional_15_For_16_Template_button_click_19_listener() {
      const patient_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.viewPatient(patient_r5));
    });
    \u0275\u0275element(20, "i", 32);
    \u0275\u0275text(21, " View ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const patient_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(patient_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(patient_r5.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(patient_r5.phone);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 5, patient_r5.createdAt));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getAppointmentCount(patient_r5.id));
  }
}
function ManagePatientsComponent_Conditional_15_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 33)(2, "div", 34)(3, "div", 35);
    \u0275\u0275element(4, "i", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6, "No patients found");
    \u0275\u0275elementEnd()()()();
  }
}
function ManagePatientsComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "table")(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Joined");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Appointments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275repeaterCreate(15, ManagePatientsComponent_Conditional_15_For_16_Template, 22, 7, "tr", null, _forTrack0);
    \u0275\u0275pipe(17, "search");
    \u0275\u0275conditionalCreate(18, ManagePatientsComponent_Conditional_15_Conditional_18_Template, 7, 0, "tr");
    \u0275\u0275pipe(19, "search");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275repeater(\u0275\u0275pipeBind3(17, 1, ctx_r1.patients, ctx_r1.searchText, \u0275\u0275pureFunction0(9, _c0)));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(\u0275\u0275pipeBind3(19, 5, ctx_r1.patients, ctx_r1.searchText, \u0275\u0275pureFunction0(10, _c0)).length === 0 ? 18 : -1);
  }
}
var _ManagePatientsComponent = class _ManagePatientsComponent {
  constructor() {
    this.doctorService = inject(DoctorService);
    this.appointmentService = inject(AppointmentService);
    this.patients = [];
    this.appointments = [];
    this.loading = true;
    this.searchText = "";
    this.selectedPatient = null;
    this.patientAppointments = [];
  }
  ngOnInit() {
    this.doctorService.getAllPatients().subscribe({
      next: (pts) => {
        this.patients = pts;
        this.appointmentService.getAllAppointments().subscribe((appts) => {
          this.appointments = appts;
          this.loading = false;
        });
      },
      error: () => this.loading = false
    });
  }
  viewPatient(patient) {
    this.selectedPatient = patient;
    this.patientAppointments = this.appointments.filter((a) => a.patientId === patient.id);
  }
  getAppointmentCount(patientId) {
    return this.appointments.filter((a) => a.patientId === patientId).length;
  }
};
_ManagePatientsComponent.\u0275fac = function ManagePatientsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ManagePatientsComponent)();
};
_ManagePatientsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ManagePatientsComponent, selectors: [["app-manage-patients"]], decls: 16, vars: 3, consts: [[1, "page-wrapper"], [1, "container"], [1, "page-header"], [1, "fas", "fa-users"], [1, "card", "mb-4"], [1, "card-body", 2, "padding", "14px 20px"], [1, "search-bar"], [1, "fas", "fa-search"], ["type", "text", "placeholder", "Search by name, email or phone...", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "modal-backdrop"], ["message", "Loading patients..."], [1, "table-wrapper"], [1, "modal-backdrop", 3, "click"], [1, "modal-box", 3, "click"], [1, "modal-header"], [1, "modal-patient-header"], [1, "patient-avatar-lg"], [1, "fas", "fa-user-circle"], [1, "text-muted"], [1, "btn", "btn-secondary", "btn-sm", 3, "click"], [1, "fas", "fa-times"], [1, "modal-body"], [1, "detail-row"], [1, "modal-section-title", "mt-4"], [1, "appt-item"], [1, "text-muted", "fs-sm"], [1, "patient-cell"], [1, "patient-icon"], [1, "fas", "fa-user"], [1, "text-muted", "fs-xs"], [1, "appt-count"], [1, "btn", "btn-outline-primary", "btn-sm", 3, "click"], [1, "fas", "fa-eye"], ["colspan", "5"], [1, "empty-state"], [1, "empty-icon"]], template: function ManagePatientsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1");
    \u0275\u0275element(4, "i", 3);
    \u0275\u0275text(5, " Manage Patients");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "View and manage all registered patients");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 4)(9, "div", 5)(10, "div", 6);
    \u0275\u0275element(11, "i", 7);
    \u0275\u0275elementStart(12, "input", 8);
    \u0275\u0275twoWayListener("ngModelChange", function ManagePatientsComponent_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.searchText, $event) || (ctx.searchText = $event);
      return $event;
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275conditionalCreate(13, ManagePatientsComponent_Conditional_13_Template, 31, 9, "div", 9);
    \u0275\u0275conditionalCreate(14, ManagePatientsComponent_Conditional_14_Template, 1, 0, "app-loading-spinner", 10)(15, ManagePatientsComponent_Conditional_15_Template, 20, 11, "div", 11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx.searchText);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.selectedPatient ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.loading ? 14 : 15);
  }
}, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, LoadingSpinnerComponent, SearchPipe, DateFormatPipe], styles: ["\n\n.patient-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.patient-icon[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--primary-dark);\n  font-size: 0.9rem;\n  flex-shrink: 0;\n}\n.appt-count[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 28px;\n  height: 28px;\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  border-radius: 50%;\n  font-size: 0.8rem;\n  font-weight: 700;\n}\n.modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.4);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 2000;\n  padding: 20px;\n}\n.modal-box[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: var(--radius-lg);\n  width: 100%;\n  max-width: 520px;\n  max-height: 80vh;\n  overflow-y: auto;\n  box-shadow: var(--shadow-lg);\n  animation: _ngcontent-%COMP%_pop 0.2s ease;\n}\n@keyframes _ngcontent-%COMP%_pop {\n  from {\n    transform: scale(0.92);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border);\n}\n.modal-patient-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.modal-patient-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 2px;\n}\n.patient-avatar-lg[_ngcontent-%COMP%] {\n  font-size: 2.8rem;\n  color: var(--primary);\n  line-height: 1;\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n}\n.detail-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  padding: 10px 0;\n  border-bottom: 1px solid var(--border-light);\n}\n.detail-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--text-light);\n  font-size: 0.875rem;\n  min-width: 140px;\n}\n.detail-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  color: var(--text-dark);\n}\n.modal-section-title[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: var(--text);\n  margin-bottom: 10px;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.appt-item[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 8px 12px;\n  background: var(--bg);\n  border-radius: var(--radius);\n  margin-bottom: 6px;\n}\n/*# sourceMappingURL=manage-patients.component.css.map */"] });
var ManagePatientsComponent = _ManagePatientsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ManagePatientsComponent, [{
    type: Component,
    args: [{ selector: "app-manage-patients", standalone: true, imports: [CommonModule, FormsModule, LoadingSpinnerComponent, SearchPipe, DateFormatPipe], template: `<div class="page-wrapper">
  <div class="container">
    <div class="page-header">
      <h1><i class="fas fa-users"></i> Manage Patients</h1>
      <p>View and manage all registered patients</p>
    </div>

    <!-- Search -->
    <div class="card mb-4">
      <div class="card-body" style="padding:14px 20px">
        <div class="search-bar">
          <i class="fas fa-search"></i>
          <input type="text" class="form-control" [(ngModel)]="searchText" placeholder="Search by name, email or phone...">
        </div>
      </div>
    </div>

    <!-- Patient Detail Modal -->
    @if (selectedPatient) {
      <div class="modal-backdrop" (click)="selectedPatient = null">
        <div class="modal-box" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <div class="modal-patient-header">
              <div class="patient-avatar-lg"><i class="fas fa-user-circle"></i></div>
              <div>
                <h2>{{ selectedPatient.name }}</h2>
                <p class="text-muted">{{ selectedPatient.email }}</p>
              </div>
            </div>
            <button class="btn btn-secondary btn-sm" (click)="selectedPatient = null">
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div class="modal-body">
            <div class="detail-row"><span>Phone:</span><strong>{{ selectedPatient.phone }}</strong></div>
            <div class="detail-row"><span>Joined:</span><strong>{{ selectedPatient.createdAt | dateFormat:'long' }}</strong></div>
            <div class="detail-row"><span>Total Appointments:</span><strong>{{ patientAppointments.length }}</strong></div>

            @if (patientAppointments.length > 0) {
              <h4 class="modal-section-title mt-4">Appointment History</h4>
              @for (appt of patientAppointments; track appt.id) {
                <div class="appt-item">
                  <span class="text-muted fs-sm">{{ appt.date | dateFormat }} \xB7 {{ appt.timeSlot }}</span>
                  <span class="badge badge-{{ appt.status }}">{{ appt.status }}</span>
                </div>
              }
            }
          </div>
        </div>
      </div>
    }

    @if (loading) {
      <app-loading-spinner message="Loading patients..."></app-loading-spinner>
    } @else {
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Phone</th>
              <th>Joined</th>
              <th>Appointments</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (patient of patients | search:searchText:['name','email','phone']; track patient.id) {
              <tr>
                <td>
                  <div class="patient-cell">
                    <div class="patient-icon"><i class="fas fa-user"></i></div>
                    <div>
                      <strong>{{ patient.name }}</strong>
                      <p class="text-muted fs-xs">{{ patient.email }}</p>
                    </div>
                  </div>
                </td>
                <td>{{ patient.phone }}</td>
                <td>{{ patient.createdAt | dateFormat }}</td>
                <td>
                  <span class="appt-count">{{ getAppointmentCount(patient.id) }}</span>
                </td>
                <td>
                  <button class="btn btn-outline-primary btn-sm" (click)="viewPatient(patient)">
                    <i class="fas fa-eye"></i> View
                  </button>
                </td>
              </tr>
            }
            @if ((patients | search:searchText:['name','email','phone']).length === 0) {
              <tr><td colspan="5">
                <div class="empty-state">
                  <div class="empty-icon"><i class="fas fa-users"></i></div>
                  <h3>No patients found</h3>
                </div>
              </td></tr>
            }
          </tbody>
        </table>
      </div>
    }
  </div>
</div>
`, styles: ["/* src/app/features/admin/manage-patients/manage-patients.component.scss */\n.patient-cell {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.patient-icon {\n  width: 36px;\n  height: 36px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--primary-dark);\n  font-size: 0.9rem;\n  flex-shrink: 0;\n}\n.appt-count {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 28px;\n  height: 28px;\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  border-radius: 50%;\n  font-size: 0.8rem;\n  font-weight: 700;\n}\n.modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.4);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 2000;\n  padding: 20px;\n}\n.modal-box {\n  background: #fff;\n  border-radius: var(--radius-lg);\n  width: 100%;\n  max-width: 520px;\n  max-height: 80vh;\n  overflow-y: auto;\n  box-shadow: var(--shadow-lg);\n  animation: pop 0.2s ease;\n}\n@keyframes pop {\n  from {\n    transform: scale(0.92);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border);\n}\n.modal-patient-header {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.modal-patient-header h2 {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 2px;\n}\n.patient-avatar-lg {\n  font-size: 2.8rem;\n  color: var(--primary);\n  line-height: 1;\n}\n.modal-body {\n  padding: 20px 24px;\n}\n.detail-row {\n  display: flex;\n  gap: 12px;\n  padding: 10px 0;\n  border-bottom: 1px solid var(--border-light);\n}\n.detail-row span {\n  color: var(--text-light);\n  font-size: 0.875rem;\n  min-width: 140px;\n}\n.detail-row strong {\n  font-size: 0.875rem;\n  color: var(--text-dark);\n}\n.modal-section-title {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: var(--text);\n  margin-bottom: 10px;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.appt-item {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 8px 12px;\n  background: var(--bg);\n  border-radius: var(--radius);\n  margin-bottom: 6px;\n}\n/*# sourceMappingURL=manage-patients.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ManagePatientsComponent, { className: "ManagePatientsComponent", filePath: "src/app/features/admin/manage-patients/manage-patients.component.ts", lineNumber: 17 });
})();
export {
  ManagePatientsComponent
};
//# sourceMappingURL=chunk-UG6JVARA.js.map
