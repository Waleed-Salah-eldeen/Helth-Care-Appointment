import {
  PrescriptionService
} from "./chunk-KOMS7ZGL.js";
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
  ActivatedRoute,
  RouterLink
} from "./chunk-SRPEBT2G.js";
import {
  CommonModule,
  Component,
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
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-4LHLV3GG.js";

// src/app/features/doctor/patients/patient-history.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.name;
function PatientHistoryComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner", 5);
  }
}
function PatientHistoryComponent_Conditional_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 12)(2, "div", 13)(3, "div", 14);
    \u0275\u0275element(4, "i", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "h2", 16);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 17);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 18);
    \u0275\u0275text(11, "Patient");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.patient.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r1.patient.email, " \xB7 ", ctx_r1.patient.phone);
  }
}
function PatientHistoryComponent_Conditional_7_Conditional_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 12)(2, "div", 21);
    \u0275\u0275element(3, "i", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5, "No appointments found");
    \u0275\u0275elementEnd()()();
  }
}
function PatientHistoryComponent_Conditional_7_Conditional_11_Conditional_1_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "dateFormat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 17);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td")(9, "span");
    \u0275\u0275pipe(10, "statusBadge");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const a_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 6, a_r3.date));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(a_r3.timeSlot);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r3.notes || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(\u0275\u0275pipeBind1(10, 8, a_r3.status));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r3.status);
  }
}
function PatientHistoryComponent_Conditional_7_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "table")(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Time Slot");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Status");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "tbody");
    \u0275\u0275repeaterCreate(13, PatientHistoryComponent_Conditional_7_Conditional_11_Conditional_1_For_14_Template, 12, 10, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(13);
    \u0275\u0275repeater(ctx_r1.appointments);
  }
}
function PatientHistoryComponent_Conditional_7_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PatientHistoryComponent_Conditional_7_Conditional_11_Conditional_0_Template, 6, 0, "div", 19)(1, PatientHistoryComponent_Conditional_7_Conditional_11_Conditional_1_Template, 15, 0, "div", 20);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r1.appointments.length === 0 ? 0 : 1);
  }
}
function PatientHistoryComponent_Conditional_7_Conditional_12_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 12)(2, "div", 21);
    \u0275\u0275element(3, "i", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5, "No medical records");
    \u0275\u0275elementEnd()()();
  }
}
function PatientHistoryComponent_Conditional_7_Conditional_12_Conditional_1_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 12)(2, "div", 23)(3, "h3", 24);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 25);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "dateFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "p", 17);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const rec_r4 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(rec_r4.diagnosis);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 3, rec_r4.date, "long"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(rec_r4.notes);
  }
}
function PatientHistoryComponent_Conditional_7_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PatientHistoryComponent_Conditional_7_Conditional_12_Conditional_1_For_1_Template, 10, 6, "div", 22, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r1.records);
  }
}
function PatientHistoryComponent_Conditional_7_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PatientHistoryComponent_Conditional_7_Conditional_12_Conditional_0_Template, 6, 0, "div", 19)(1, PatientHistoryComponent_Conditional_7_Conditional_12_Conditional_1_Template, 2, 0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r1.records.length === 0 ? 0 : 1);
  }
}
function PatientHistoryComponent_Conditional_7_Conditional_13_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 12)(2, "div", 21);
    \u0275\u0275element(3, "i", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5, "No prescriptions found");
    \u0275\u0275elementEnd()()();
  }
}
function PatientHistoryComponent_Conditional_7_Conditional_13_Conditional_1_For_1_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275element(1, "i", 31);
    \u0275\u0275elementStart(2, "div")(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementStart(6, "p", 32);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const med_r5 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(med_r5.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2014 ", med_r5.dosage, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", med_r5.frequency, " for ", med_r5.duration);
  }
}
function PatientHistoryComponent_Conditional_7_Conditional_13_Conditional_1_For_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 30);
    \u0275\u0275element(1, "i", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const presc_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", presc_r6.notes);
  }
}
function PatientHistoryComponent_Conditional_7_Conditional_13_Conditional_1_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 26)(2, "h3", 27);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 25);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "dateFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 12)(8, "div", 28);
    \u0275\u0275repeaterCreate(9, PatientHistoryComponent_Conditional_7_Conditional_13_Conditional_1_For_1_For_10_Template, 8, 4, "div", 29, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, PatientHistoryComponent_Conditional_7_Conditional_13_Conditional_1_For_1_Conditional_11_Template, 3, 1, "p", 30);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const presc_r6 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(presc_r6.diagnosis);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, presc_r6.createdAt));
    \u0275\u0275advance(4);
    \u0275\u0275repeater(presc_r6.medications);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(presc_r6.notes ? 11 : -1);
  }
}
function PatientHistoryComponent_Conditional_7_Conditional_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PatientHistoryComponent_Conditional_7_Conditional_13_Conditional_1_For_1_Template, 12, 5, "div", 22, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r1.prescriptions);
  }
}
function PatientHistoryComponent_Conditional_7_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PatientHistoryComponent_Conditional_7_Conditional_13_Conditional_0_Template, 6, 0, "div", 19)(1, PatientHistoryComponent_Conditional_7_Conditional_13_Conditional_1_Template, 2, 0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r1.prescriptions.length === 0 ? 0 : 1);
  }
}
function PatientHistoryComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, PatientHistoryComponent_Conditional_7_Conditional_0_Template, 12, 3, "div", 6);
    \u0275\u0275elementStart(1, "div", 7)(2, "button", 8);
    \u0275\u0275listener("click", function PatientHistoryComponent_Conditional_7_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeTab = "appointments");
    });
    \u0275\u0275element(3, "i", 9);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 8);
    \u0275\u0275listener("click", function PatientHistoryComponent_Conditional_7_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeTab = "records");
    });
    \u0275\u0275element(6, "i", 10);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 8);
    \u0275\u0275listener("click", function PatientHistoryComponent_Conditional_7_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeTab = "prescriptions");
    });
    \u0275\u0275element(9, "i", 11);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(11, PatientHistoryComponent_Conditional_7_Conditional_11_Template, 2, 1);
    \u0275\u0275conditionalCreate(12, PatientHistoryComponent_Conditional_7_Conditional_12_Template, 2, 1);
    \u0275\u0275conditionalCreate(13, PatientHistoryComponent_Conditional_7_Conditional_13_Template, 2, 1);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.patient ? 0 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.activeTab === "appointments");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Appointments (", ctx_r1.appointments.length, ") ");
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r1.activeTab === "records");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Medical Records (", ctx_r1.records.length, ") ");
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r1.activeTab === "prescriptions");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Prescriptions (", ctx_r1.prescriptions.length, ") ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeTab === "appointments" ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeTab === "records" ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeTab === "prescriptions" ? 13 : -1);
  }
}
var _PatientHistoryComponent = class _PatientHistoryComponent {
  constructor() {
    this.route = inject(ActivatedRoute);
    this.doctorService = inject(DoctorService);
    this.appointmentService = inject(AppointmentService);
    this.prescriptionService = inject(PrescriptionService);
    this.patientId = "";
    this.patient = null;
    this.appointments = [];
    this.records = [];
    this.prescriptions = [];
    this.loading = true;
    this.activeTab = "appointments";
  }
  ngOnInit() {
    this.patientId = this.route.snapshot.paramMap.get("id");
    this.doctorService.getPatientById(this.patientId).subscribe((p) => {
      this.patient = p;
    });
    this.appointmentService.getPatientAppointments(this.patientId).subscribe((appts) => {
      this.appointments = appts;
    });
    this.prescriptionService.getPatientMedicalRecords(this.patientId).subscribe((recs) => {
      this.records = recs;
    });
    this.prescriptionService.getPatientPrescriptions(this.patientId).subscribe((prescs) => {
      this.prescriptions = prescs;
      this.loading = false;
    });
  }
};
_PatientHistoryComponent.\u0275fac = function PatientHistoryComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PatientHistoryComponent)();
};
_PatientHistoryComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PatientHistoryComponent, selectors: [["app-patient-history"]], decls: 8, vars: 1, consts: [[1, "page-wrapper"], [1, "container", 2, "max-width", "900px"], [1, "mb-4"], ["routerLink", "/doctor/appointments", 1, "btn", "btn-secondary", "btn-sm"], [1, "fas", "fa-arrow-left"], ["message", "Loading patient history..."], [1, "card", "mb-4"], [1, "tabs", "mb-4"], [1, "tab-btn", 3, "click"], [1, "fas", "fa-calendar"], [1, "fas", "fa-file-medical"], [1, "fas", "fa-prescription"], [1, "card-body"], [1, "patient-header"], [1, "patient-avatar"], [1, "fas", "fa-user-circle"], [1, "patient-name"], [1, "text-muted"], [1, "badge", "badge-patient"], [1, "empty-state", "card"], [1, "table-wrapper"], [1, "empty-icon"], [1, "card", "mb-3"], [1, "d-flex", "justify-between", "align-center", "mb-2"], [1, "diagnosis"], [1, "text-muted", "fs-sm"], [1, "card-header"], [2, "margin", "0", "font-size", "1rem", "color", "var(--text-dark)"], [1, "medications-list"], [1, "med-item"], [1, "text-muted", "fs-sm", "mt-3"], [1, "fas", "fa-pills", 2, "color", "var(--primary)"], [1, "text-muted", "fs-xs"], [1, "fas", "fa-info-circle"]], template: function PatientHistoryComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "a", 3);
    \u0275\u0275element(4, "i", 4);
    \u0275\u0275text(5, " Back to Appointments ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, PatientHistoryComponent_Conditional_6_Template, 1, 0, "app-loading-spinner", 5)(7, PatientHistoryComponent_Conditional_7_Template, 14, 13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx.loading ? 6 : 7);
  }
}, dependencies: [CommonModule, RouterLink, LoadingSpinnerComponent, DateFormatPipe, StatusBadgePipe], styles: ["\n\n.patient-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.patient-avatar[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  color: var(--primary);\n  line-height: 1;\n}\n.patient-name[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  border-bottom: 2px solid var(--border);\n  padding-bottom: 0;\n}\n.tab-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 10px 18px;\n  border: none;\n  background: none;\n  cursor: pointer;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: var(--text-light);\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  transition: var(--transition);\n  font-family: var(--font);\n  border-radius: var(--radius-sm) var(--radius-sm) 0 0;\n}\n.tab-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n}\n.tab-btn[_ngcontent-%COMP%]:hover {\n  color: var(--primary-dark);\n  background: var(--primary-light);\n}\n.tab-btn.active[_ngcontent-%COMP%] {\n  color: var(--primary-dark);\n  border-bottom-color: var(--primary);\n  font-weight: 600;\n}\n.diagnosis[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  margin: 0;\n}\n.medications-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.med-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 12px;\n  background: var(--bg);\n  border-radius: var(--radius);\n}\n.med-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-top: 3px;\n  font-size: 1rem;\n}\n/*# sourceMappingURL=patient-history.component.css.map */"] });
var PatientHistoryComponent = _PatientHistoryComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PatientHistoryComponent, [{
    type: Component,
    args: [{ selector: "app-patient-history", standalone: true, imports: [CommonModule, RouterLink, DateFormatPipe, StatusBadgePipe, LoadingSpinnerComponent], template: `<div class="page-wrapper">
  <div class="container" style="max-width:900px">
    <div class="mb-4">
      <a routerLink="/doctor/appointments" class="btn btn-secondary btn-sm">
        <i class="fas fa-arrow-left"></i> Back to Appointments
      </a>
    </div>

    @if (loading) {
      <app-loading-spinner message="Loading patient history..."></app-loading-spinner>
    } @else {
      <!-- Patient Info Card -->
      @if (patient) {
        <div class="card mb-4">
          <div class="card-body">
            <div class="patient-header">
              <div class="patient-avatar"><i class="fas fa-user-circle"></i></div>
              <div>
                <h2 class="patient-name">{{ patient.name }}</h2>
                <p class="text-muted">{{ patient.email }} \xB7 {{ patient.phone }}</p>
                <span class="badge badge-patient">Patient</span>
              </div>
            </div>
          </div>
        </div>
      }

      <!-- Tabs -->
      <div class="tabs mb-4">
        <button class="tab-btn" [class.active]="activeTab === 'appointments'" (click)="activeTab = 'appointments'">
          <i class="fas fa-calendar"></i> Appointments ({{ appointments.length }})
        </button>
        <button class="tab-btn" [class.active]="activeTab === 'records'" (click)="activeTab = 'records'">
          <i class="fas fa-file-medical"></i> Medical Records ({{ records.length }})
        </button>
        <button class="tab-btn" [class.active]="activeTab === 'prescriptions'" (click)="activeTab = 'prescriptions'">
          <i class="fas fa-prescription"></i> Prescriptions ({{ prescriptions.length }})
        </button>
      </div>

      <!-- Appointments Tab -->
      @if (activeTab === 'appointments') {
        @if (appointments.length === 0) {
          <div class="empty-state card"><div class="card-body">
            <div class="empty-icon"><i class="fas fa-calendar"></i></div>
            <h3>No appointments found</h3>
          </div></div>
        } @else {
          <div class="table-wrapper">
            <table>
              <thead><tr><th>Date</th><th>Time Slot</th><th>Notes</th><th>Status</th></tr></thead>
              <tbody>
                @for (a of appointments; track a.id) {
                  <tr>
                    <td>{{ a.date | dateFormat }}</td>
                    <td>{{ a.timeSlot }}</td>
                    <td class="text-muted">{{ a.notes || '\u2014' }}</td>
                    <td><span [class]="a.status | statusBadge">{{ a.status }}</span></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      }

      <!-- Records Tab -->
      @if (activeTab === 'records') {
        @if (records.length === 0) {
          <div class="empty-state card"><div class="card-body">
            <div class="empty-icon"><i class="fas fa-file-medical"></i></div>
            <h3>No medical records</h3>
          </div></div>
        } @else {
          @for (rec of records; track rec.id) {
            <div class="card mb-3">
              <div class="card-body">
                <div class="d-flex justify-between align-center mb-2">
                  <h3 class="diagnosis">{{ rec.diagnosis }}</h3>
                  <span class="text-muted fs-sm">{{ rec.date | dateFormat:'long' }}</span>
                </div>
                <p class="text-muted">{{ rec.notes }}</p>
              </div>
            </div>
          }
        }
      }

      <!-- Prescriptions Tab -->
      @if (activeTab === 'prescriptions') {
        @if (prescriptions.length === 0) {
          <div class="empty-state card"><div class="card-body">
            <div class="empty-icon"><i class="fas fa-prescription"></i></div>
            <h3>No prescriptions found</h3>
          </div></div>
        } @else {
          @for (presc of prescriptions; track presc.id) {
            <div class="card mb-3">
              <div class="card-header">
                <h3 style="margin:0; font-size:1rem; color:var(--text-dark)">{{ presc.diagnosis }}</h3>
                <span class="text-muted fs-sm">{{ presc.createdAt | dateFormat }}</span>
              </div>
              <div class="card-body">
                <div class="medications-list">
                  @for (med of presc.medications; track med.name) {
                    <div class="med-item">
                      <i class="fas fa-pills" style="color:var(--primary)"></i>
                      <div>
                        <strong>{{ med.name }}</strong> \u2014 {{ med.dosage }}
                        <p class="text-muted fs-xs">{{ med.frequency }} for {{ med.duration }}</p>
                      </div>
                    </div>
                  }
                </div>
                @if (presc.notes) {
                  <p class="text-muted fs-sm mt-3"><i class="fas fa-info-circle"></i> {{ presc.notes }}</p>
                }
              </div>
            </div>
          }
        }
      }
    }
  </div>
</div>
`, styles: ["/* src/app/features/doctor/patients/patient-history.component.scss */\n.patient-header {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.patient-avatar {\n  font-size: 3.5rem;\n  color: var(--primary);\n  line-height: 1;\n}\n.patient-name {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.tabs {\n  display: flex;\n  gap: 4px;\n  border-bottom: 2px solid var(--border);\n  padding-bottom: 0;\n}\n.tab-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 10px 18px;\n  border: none;\n  background: none;\n  cursor: pointer;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: var(--text-light);\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  transition: var(--transition);\n  font-family: var(--font);\n  border-radius: var(--radius-sm) var(--radius-sm) 0 0;\n}\n.tab-btn i {\n  font-size: 0.8rem;\n}\n.tab-btn:hover {\n  color: var(--primary-dark);\n  background: var(--primary-light);\n}\n.tab-btn.active {\n  color: var(--primary-dark);\n  border-bottom-color: var(--primary);\n  font-weight: 600;\n}\n.diagnosis {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  margin: 0;\n}\n.medications-list {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.med-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 12px;\n  background: var(--bg);\n  border-radius: var(--radius);\n}\n.med-item i {\n  margin-top: 3px;\n  font-size: 1rem;\n}\n/*# sourceMappingURL=patient-history.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PatientHistoryComponent, { className: "PatientHistoryComponent", filePath: "src/app/features/doctor/patients/patient-history.component.ts", lineNumber: 19 });
})();
export {
  PatientHistoryComponent
};
//# sourceMappingURL=chunk-KIWLUECY.js.map
