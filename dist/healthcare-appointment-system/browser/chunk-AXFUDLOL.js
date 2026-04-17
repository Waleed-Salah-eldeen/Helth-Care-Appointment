import {
  PrescriptionService
} from "./chunk-KOMS7ZGL.js";
import {
  DefaultValueAccessor,
  FormArrayName,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-2YLHNPNP.js";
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
import "./chunk-SRPEBT2G.js";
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
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3
} from "./chunk-4LHLV3GG.js";

// src/app/features/doctor/prescriptions/doctor-prescriptions.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.name;
function DoctorPrescriptionsComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "i", 11);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.success);
  }
}
function DoctorPrescriptionsComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "i", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.error);
  }
}
function DoctorPrescriptionsComponent_Conditional_14_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const appt_r3 = ctx.$implicit;
    \u0275\u0275property("value", appt_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3("", appt_r3.patientName, " \u2014 ", appt_r3.date, " ", appt_r3.timeSlot);
  }
}
function DoctorPrescriptionsComponent_Conditional_14_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275text(1, "Please select an appointment.");
    \u0275\u0275elementEnd();
  }
}
function DoctorPrescriptionsComponent_Conditional_14_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275text(1, "Diagnosis is required.");
    \u0275\u0275elementEnd();
  }
}
function DoctorPrescriptionsComponent_Conditional_14_For_35_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 45);
    \u0275\u0275listener("click", function DoctorPrescriptionsComponent_Conditional_14_For_35_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const \u0275$index_99_r5 = \u0275\u0275nextContext().$index;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.removeMedication(\u0275$index_99_r5));
    });
    \u0275\u0275element(1, "i", 46);
    \u0275\u0275elementEnd();
  }
}
function DoctorPrescriptionsComponent_Conditional_14_For_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 39);
    \u0275\u0275element(4, "input", 40)(5, "input", 41)(6, "input", 42)(7, "input", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, DoctorPrescriptionsComponent_Conditional_14_For_35_Conditional_8_Template, 2, 0, "button", 44);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_14_0;
    let tmp_15_0;
    let tmp_16_0;
    let tmp_17_0;
    const med_r6 = ctx.$implicit;
    const \u0275$index_99_r5 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroupName", \u0275$index_99_r5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275$index_99_r5 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("is-invalid", ((tmp_14_0 = med_r6.get("name")) == null ? null : tmp_14_0.invalid) && ((tmp_14_0 = med_r6.get("name")) == null ? null : tmp_14_0.touched));
    \u0275\u0275advance();
    \u0275\u0275classProp("is-invalid", ((tmp_15_0 = med_r6.get("dosage")) == null ? null : tmp_15_0.invalid) && ((tmp_15_0 = med_r6.get("dosage")) == null ? null : tmp_15_0.touched));
    \u0275\u0275advance();
    \u0275\u0275classProp("is-invalid", ((tmp_16_0 = med_r6.get("frequency")) == null ? null : tmp_16_0.invalid) && ((tmp_16_0 = med_r6.get("frequency")) == null ? null : tmp_16_0.touched));
    \u0275\u0275advance();
    \u0275\u0275classProp("is-invalid", ((tmp_17_0 = med_r6.get("duration")) == null ? null : tmp_17_0.invalid) && ((tmp_17_0 = med_r6.get("duration")) == null ? null : tmp_17_0.touched));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.medications.length > 1 ? 8 : -1);
  }
}
function DoctorPrescriptionsComponent_Conditional_14_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 47);
    \u0275\u0275text(1, " Saving... ");
  }
}
function DoctorPrescriptionsComponent_Conditional_14_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 48);
    \u0275\u0275text(1, " Create Prescription ");
  }
}
function DoctorPrescriptionsComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 13)(2, "h2", 14);
    \u0275\u0275element(3, "i", 15);
    \u0275\u0275text(4, " New Prescription");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 16)(6, "form", 17);
    \u0275\u0275listener("ngSubmit", function DoctorPrescriptionsComponent_Conditional_14_Template_form_ngSubmit_6_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubmit());
    });
    \u0275\u0275elementStart(7, "div", 18)(8, "div", 19)(9, "label", 20);
    \u0275\u0275text(10, "Appointment ");
    \u0275\u0275elementStart(11, "span", 21);
    \u0275\u0275text(12, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "select", 22);
    \u0275\u0275listener("change", function DoctorPrescriptionsComponent_Conditional_14_Template_select_change_13_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onAppointmentSelect());
    });
    \u0275\u0275elementStart(14, "option", 23);
    \u0275\u0275text(15, "Select appointment...");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(16, DoctorPrescriptionsComponent_Conditional_14_For_17_Template, 2, 4, "option", 24, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(18, DoctorPrescriptionsComponent_Conditional_14_Conditional_18_Template, 2, 0, "div", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 19)(20, "label", 20);
    \u0275\u0275text(21, "Diagnosis ");
    \u0275\u0275elementStart(22, "span", 21);
    \u0275\u0275text(23, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(24, "input", 26);
    \u0275\u0275conditionalCreate(25, DoctorPrescriptionsComponent_Conditional_14_Conditional_25_Template, 2, 0, "div", 25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 27)(27, "div", 28)(28, "label", 29);
    \u0275\u0275text(29, "Medications");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 30);
    \u0275\u0275listener("click", function DoctorPrescriptionsComponent_Conditional_14_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.addMedication());
    });
    \u0275\u0275element(31, "i", 31);
    \u0275\u0275text(32, " Add Medication ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 32);
    \u0275\u0275repeaterCreate(34, DoctorPrescriptionsComponent_Conditional_14_For_35_Template, 9, 11, "div", 33, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 19)(37, "label", 20);
    \u0275\u0275text(38, "Additional Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275element(39, "textarea", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 35)(41, "button", 36);
    \u0275\u0275listener("click", function DoctorPrescriptionsComponent_Conditional_14_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.showForm = false);
    });
    \u0275\u0275text(42, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "button", 37);
    \u0275\u0275conditionalCreate(44, DoctorPrescriptionsComponent_Conditional_14_Conditional_44_Template, 2, 0)(45, DoctorPrescriptionsComponent_Conditional_14_Conditional_45_Template, 2, 0);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("formGroup", ctx_r0.form);
    \u0275\u0275advance(7);
    \u0275\u0275classProp("is-invalid", ((tmp_2_0 = ctx_r0.form.get("appointmentId")) == null ? null : tmp_2_0.invalid) && ((tmp_2_0 = ctx_r0.form.get("appointmentId")) == null ? null : tmp_2_0.touched));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.completedAppointments);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r0.form.get("appointmentId")) == null ? null : tmp_4_0.invalid) && ((tmp_4_0 = ctx_r0.form.get("appointmentId")) == null ? null : tmp_4_0.touched) ? 18 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", ((tmp_5_0 = ctx_r0.form.get("diagnosis")) == null ? null : tmp_5_0.invalid) && ((tmp_5_0 = ctx_r0.form.get("diagnosis")) == null ? null : tmp_5_0.touched));
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_6_0 = ctx_r0.form.get("diagnosis")) == null ? null : tmp_6_0.invalid) && ((tmp_6_0 = ctx_r0.form.get("diagnosis")) == null ? null : tmp_6_0.touched) ? 25 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx_r0.medications.controls);
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r0.saving);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.saving ? 44 : 45);
  }
}
function DoctorPrescriptionsComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner", 8);
  }
}
function DoctorPrescriptionsComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 16)(2, "div", 49)(3, "div", 50);
    \u0275\u0275element(4, "i", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6, "No prescriptions yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Create your first prescription using the button above.");
    \u0275\u0275elementEnd()()()();
  }
}
function DoctorPrescriptionsComponent_Conditional_17_For_2_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const med_r7 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(med_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", med_r7.dosage, " \xB7 ", med_r7.frequency, " \xB7 ", med_r7.duration);
  }
}
function DoctorPrescriptionsComponent_Conditional_17_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 60);
    \u0275\u0275element(1, "i", 61);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const presc_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", presc_r8.notes);
  }
}
function DoctorPrescriptionsComponent_Conditional_17_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "div", 13)(2, "div")(3, "h3", 53);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 54);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 55);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "dateFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 16)(11, "p", 56);
    \u0275\u0275element(12, "i", 57);
    \u0275\u0275text(13, " Medications");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 58);
    \u0275\u0275repeaterCreate(15, DoctorPrescriptionsComponent_Conditional_17_For_2_For_16_Template, 5, 4, "div", 59, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(17, DoctorPrescriptionsComponent_Conditional_17_For_2_Conditional_17_Template, 3, 1, "p", 60);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const presc_r8 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(presc_r8.patientName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(presc_r8.diagnosis);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 4, presc_r8.createdAt));
    \u0275\u0275advance(7);
    \u0275\u0275repeater(presc_r8.medications);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(presc_r8.notes ? 17 : -1);
  }
}
function DoctorPrescriptionsComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275repeaterCreate(1, DoctorPrescriptionsComponent_Conditional_17_For_2_Template, 18, 6, "div", 52, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.prescriptions);
  }
}
var _DoctorPrescriptionsComponent = class _DoctorPrescriptionsComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.authService = inject(AuthService);
    this.appointmentService = inject(AppointmentService);
    this.prescriptionService = inject(PrescriptionService);
    this.doctorService = inject(DoctorService);
    this.user = this.authService.getCurrentUser();
    this.prescriptions = [];
    this.completedAppointments = [];
    this.patients = [];
    this.loading = true;
    this.showForm = false;
    this.saving = false;
    this.success = "";
    this.error = "";
    this.form = this.fb.group({
      appointmentId: ["", Validators.required],
      patientId: ["", Validators.required],
      diagnosis: ["", Validators.required],
      notes: [""],
      medications: this.fb.array([this.createMedication()])
    });
  }
  get medications() {
    return this.form.get("medications");
  }
  createMedication() {
    return this.fb.group({
      name: ["", Validators.required],
      dosage: ["", Validators.required],
      frequency: ["", Validators.required],
      duration: ["", Validators.required]
    });
  }
  addMedication() {
    this.medications.push(this.createMedication());
  }
  removeMedication(i) {
    if (this.medications.length > 1)
      this.medications.removeAt(i);
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.doctorService.getAllPatients().subscribe((pts) => {
      this.patients = pts;
      this.appointmentService.getDoctorAppointments(this.user.id).subscribe((appts) => {
        this.completedAppointments = appts.filter((a) => a.status === "confirmed" || a.status === "completed").map((a) => __spreadProps(__spreadValues({}, a), {
          patientName: pts.find((p) => p.id === a.patientId)?.name || "Unknown"
        }));
        this.prescriptionService.getDoctorPrescriptions(this.user.id).subscribe((prescs) => {
          this.prescriptions = prescs.map((p) => __spreadProps(__spreadValues({}, p), {
            patientName: pts.find((pt) => pt.id === p.patientId)?.name || "Unknown"
          }));
          this.loading = false;
        });
      });
    });
  }
  onAppointmentSelect() {
    const apptId = this.form.get("appointmentId")?.value;
    const appt = this.completedAppointments.find((a) => a.id === apptId);
    if (appt)
      this.form.patchValue({ patientId: appt.patientId });
  }
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.error = "";
    const data = __spreadProps(__spreadValues({}, this.form.value), { doctorId: this.user.id });
    this.prescriptionService.createPrescription(data).subscribe({
      next: () => {
        this.saving = false;
        this.success = "Prescription created successfully!";
        this.showForm = false;
        this.form.reset();
        this.medications.clear();
        this.medications.push(this.createMedication());
        this.load();
      },
      error: () => {
        this.saving = false;
        this.error = "Failed to create prescription.";
      }
    });
  }
  getPatientName(id) {
    return this.patients.find((p) => p.id === id)?.name || "Unknown";
  }
};
_DoctorPrescriptionsComponent.\u0275fac = function DoctorPrescriptionsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DoctorPrescriptionsComponent)();
};
_DoctorPrescriptionsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorPrescriptionsComponent, selectors: [["app-doctor-prescriptions"]], decls: 18, vars: 7, consts: [[1, "page-wrapper"], [1, "container"], [1, "page-header", "d-flex", "justify-between", "align-center"], [1, "fas", "fa-prescription"], [1, "btn", "btn-primary", 3, "click"], [1, "alert", "alert-success"], [1, "alert", "alert-danger"], [1, "card", "mb-4"], ["message", "Loading prescriptions..."], [1, "card"], [1, "prescriptions-grid"], [1, "fas", "fa-check-circle"], [1, "fas", "fa-exclamation-circle"], [1, "card-header"], [1, "section-title"], [1, "fas", "fa-file-medical-alt"], [1, "card-body"], [3, "ngSubmit", "formGroup"], [1, "grid-2"], [1, "form-group"], [1, "form-label"], [1, "text-danger"], ["formControlName", "appointmentId", 1, "form-control", 3, "change"], ["value", ""], [3, "value"], [1, "invalid-feedback"], ["type", "text", "formControlName", "diagnosis", "placeholder", "e.g., Mild hypertension", 1, "form-control"], [1, "medications-section"], [1, "medications-header"], [1, "form-label", 2, "margin", "0"], ["type", "button", 1, "btn", "btn-outline-primary", "btn-sm", 3, "click"], [1, "fas", "fa-plus"], ["formArrayName", "medications"], [1, "med-row", 3, "formGroupName"], ["formControlName", "notes", "rows", "3", "placeholder", "Any additional instructions...", 1, "form-control"], [1, "form-actions"], ["type", "button", 1, "btn", "btn-secondary", 3, "click"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], [1, "med-num"], [1, "med-fields"], ["type", "text", "formControlName", "name", "placeholder", "Medication name", 1, "form-control"], ["type", "text", "formControlName", "dosage", "placeholder", "Dosage (e.g., 100mg)", 1, "form-control"], ["type", "text", "formControlName", "frequency", "placeholder", "Frequency", 1, "form-control"], ["type", "text", "formControlName", "duration", "placeholder", "Duration", 1, "form-control"], ["type", "button", 1, "btn", "btn-outline-danger", "btn-sm"], ["type", "button", 1, "btn", "btn-outline-danger", "btn-sm", 3, "click"], [1, "fas", "fa-trash"], [1, "fas", "fa-spinner", "fa-spin"], [1, "fas", "fa-save"], [1, "empty-state"], [1, "empty-icon"], [1, "fas", "fa-prescription-bottle"], [1, "card", "presc-card"], [1, "presc-patient"], [1, "presc-diagnosis"], [1, "text-muted", "fs-sm"], [1, "meds-label"], [1, "fas", "fa-pills"], [1, "meds-list"], [1, "med-chip"], [1, "presc-notes"], [1, "fas", "fa-info-circle"]], template: function DoctorPrescriptionsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div")(4, "h1");
    \u0275\u0275element(5, "i", 3);
    \u0275\u0275text(6, " Prescriptions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Create and manage patient prescriptions");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 4);
    \u0275\u0275listener("click", function DoctorPrescriptionsComponent_Template_button_click_9_listener() {
      return ctx.showForm = !ctx.showForm;
    });
    \u0275\u0275element(10, "i");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(12, DoctorPrescriptionsComponent_Conditional_12_Template, 3, 1, "div", 5);
    \u0275\u0275conditionalCreate(13, DoctorPrescriptionsComponent_Conditional_13_Template, 3, 1, "div", 6);
    \u0275\u0275conditionalCreate(14, DoctorPrescriptionsComponent_Conditional_14_Template, 46, 9, "div", 7);
    \u0275\u0275conditionalCreate(15, DoctorPrescriptionsComponent_Conditional_15_Template, 1, 0, "app-loading-spinner", 8)(16, DoctorPrescriptionsComponent_Conditional_16_Template, 9, 0, "div", 9)(17, DoctorPrescriptionsComponent_Conditional_17_Template, 3, 0, "div", 10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(10);
    \u0275\u0275classMap(ctx.showForm ? "fas fa-times" : "fas fa-plus");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx.showForm ? "Cancel" : "New Prescription", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.success ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.error ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.showForm ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.loading ? 15 : ctx.prescriptions.length === 0 ? 16 : 17);
  }
}, dependencies: [CommonModule, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, FormGroupName, FormArrayName, LoadingSpinnerComponent, DateFormatPipe], styles: ["\n\n.section-title[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n}\n.section-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary-dark);\n}\n.medications-section[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.medications-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 12px;\n}\n.med-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px;\n  background: var(--bg);\n  border-radius: var(--radius);\n  margin-bottom: 10px;\n}\n.med-num[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.8rem;\n  font-weight: 700;\n  flex-shrink: 0;\n}\n.med-fields[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 2fr 1fr 1.5fr 1.5fr;\n  gap: 10px;\n  flex: 1;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n.prescriptions-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));\n  gap: 20px;\n}\n.presc-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.presc-patient[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 2px;\n}\n.presc-diagnosis[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: var(--primary-dark);\n  font-weight: 500;\n}\n.meds-label[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: var(--text-light);\n  margin-bottom: 10px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.meds-label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.meds-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.med-chip[_ngcontent-%COMP%] {\n  background: var(--primary-light);\n  border: 1px solid var(--primary-mid);\n  border-radius: var(--radius);\n  padding: 8px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.med-chip[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  color: var(--text-dark);\n}\n.med-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: var(--text-light);\n}\n.presc-notes[_ngcontent-%COMP%] {\n  margin-top: 12px;\n  font-size: 0.82rem;\n  color: var(--text-light);\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n}\n.presc-notes[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n@media (max-width: 600px) {\n  .med-fields[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n/*# sourceMappingURL=doctor-prescriptions.component.css.map */"] });
var DoctorPrescriptionsComponent = _DoctorPrescriptionsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoctorPrescriptionsComponent, [{
    type: Component,
    args: [{ selector: "app-doctor-prescriptions", standalone: true, imports: [CommonModule, ReactiveFormsModule, DateFormatPipe, LoadingSpinnerComponent], template: `<div class="page-wrapper">
  <div class="container">
    <div class="page-header d-flex justify-between align-center">
      <div>
        <h1><i class="fas fa-prescription"></i> Prescriptions</h1>
        <p>Create and manage patient prescriptions</p>
      </div>
      <button class="btn btn-primary" (click)="showForm = !showForm">
        <i [class]="showForm ? 'fas fa-times' : 'fas fa-plus'"></i>
        {{ showForm ? 'Cancel' : 'New Prescription' }}
      </button>
    </div>

    @if (success) {
      <div class="alert alert-success"><i class="fas fa-check-circle"></i> {{ success }}</div>
    }
    @if (error) {
      <div class="alert alert-danger"><i class="fas fa-exclamation-circle"></i> {{ error }}</div>
    }

    <!-- Create Form -->
    @if (showForm) {
      <div class="card mb-4">
        <div class="card-header">
          <h2 class="section-title"><i class="fas fa-file-medical-alt"></i> New Prescription</h2>
        </div>
        <div class="card-body">
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Appointment <span class="text-danger">*</span></label>
                <select class="form-control" formControlName="appointmentId" (change)="onAppointmentSelect()"
                  [class.is-invalid]="form.get('appointmentId')?.invalid && form.get('appointmentId')?.touched">
                  <option value="">Select appointment...</option>
                  @for (appt of completedAppointments; track appt.id) {
                    <option [value]="appt.id">{{ appt.patientName }} \u2014 {{ appt.date }} {{ appt.timeSlot }}</option>
                  }
                </select>
                @if (form.get('appointmentId')?.invalid && form.get('appointmentId')?.touched) {
                  <div class="invalid-feedback">Please select an appointment.</div>
                }
              </div>
              <div class="form-group">
                <label class="form-label">Diagnosis <span class="text-danger">*</span></label>
                <input type="text" class="form-control" formControlName="diagnosis"
                  placeholder="e.g., Mild hypertension"
                  [class.is-invalid]="form.get('diagnosis')?.invalid && form.get('diagnosis')?.touched">
                @if (form.get('diagnosis')?.invalid && form.get('diagnosis')?.touched) {
                  <div class="invalid-feedback">Diagnosis is required.</div>
                }
              </div>
            </div>

            <!-- Medications -->
            <div class="medications-section">
              <div class="medications-header">
                <label class="form-label" style="margin:0">Medications</label>
                <button type="button" class="btn btn-outline-primary btn-sm" (click)="addMedication()">
                  <i class="fas fa-plus"></i> Add Medication
                </button>
              </div>

              <div formArrayName="medications">
                @for (med of medications.controls; track $index; let i = $index) {
                  <div [formGroupName]="i" class="med-row">
                    <div class="med-num">{{ i + 1 }}</div>
                    <div class="med-fields">
                      <input type="text" class="form-control" formControlName="name" placeholder="Medication name"
                        [class.is-invalid]="med.get('name')?.invalid && med.get('name')?.touched">
                      <input type="text" class="form-control" formControlName="dosage" placeholder="Dosage (e.g., 100mg)"
                        [class.is-invalid]="med.get('dosage')?.invalid && med.get('dosage')?.touched">
                      <input type="text" class="form-control" formControlName="frequency" placeholder="Frequency"
                        [class.is-invalid]="med.get('frequency')?.invalid && med.get('frequency')?.touched">
                      <input type="text" class="form-control" formControlName="duration" placeholder="Duration"
                        [class.is-invalid]="med.get('duration')?.invalid && med.get('duration')?.touched">
                    </div>
                    @if (medications.length > 1) {
                      <button type="button" class="btn btn-outline-danger btn-sm" (click)="removeMedication(i)">
                        <i class="fas fa-trash"></i>
                      </button>
                    }
                  </div>
                }
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Additional Notes</label>
              <textarea class="form-control" formControlName="notes" rows="3"
                placeholder="Any additional instructions..."></textarea>
            </div>

            <div class="form-actions">
              <button type="button" class="btn btn-secondary" (click)="showForm = false">Cancel</button>
              <button type="submit" class="btn btn-primary" [disabled]="saving">
                @if (saving) { <i class="fas fa-spinner fa-spin"></i> Saving... }
                @else { <i class="fas fa-save"></i> Create Prescription }
              </button>
            </div>
          </form>
        </div>
      </div>
    }

    <!-- List -->
    @if (loading) {
      <app-loading-spinner message="Loading prescriptions..."></app-loading-spinner>
    } @else if (prescriptions.length === 0) {
      <div class="card">
        <div class="card-body">
          <div class="empty-state">
            <div class="empty-icon"><i class="fas fa-prescription-bottle"></i></div>
            <h3>No prescriptions yet</h3>
            <p>Create your first prescription using the button above.</p>
          </div>
        </div>
      </div>
    } @else {
      <div class="prescriptions-grid">
        @for (presc of prescriptions; track presc.id) {
          <div class="card presc-card">
            <div class="card-header">
              <div>
                <h3 class="presc-patient">{{ presc.patientName }}</h3>
                <p class="presc-diagnosis">{{ presc.diagnosis }}</p>
              </div>
              <span class="text-muted fs-sm">{{ presc.createdAt | dateFormat }}</span>
            </div>
            <div class="card-body">
              <p class="meds-label"><i class="fas fa-pills"></i> Medications</p>
              <div class="meds-list">
                @for (med of presc.medications; track med.name) {
                  <div class="med-chip">
                    <strong>{{ med.name }}</strong>
                    <span>{{ med.dosage }} \xB7 {{ med.frequency }} \xB7 {{ med.duration }}</span>
                  </div>
                }
              </div>
              @if (presc.notes) {
                <p class="presc-notes"><i class="fas fa-info-circle"></i> {{ presc.notes }}</p>
              }
            </div>
          </div>
        }
      </div>
    }
  </div>
</div>
`, styles: ["/* src/app/features/doctor/prescriptions/doctor-prescriptions.component.scss */\n.section-title {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n}\n.section-title i {\n  color: var(--primary-dark);\n}\n.medications-section {\n  margin-bottom: 20px;\n}\n.medications-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 12px;\n}\n.med-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px;\n  background: var(--bg);\n  border-radius: var(--radius);\n  margin-bottom: 10px;\n}\n.med-num {\n  width: 28px;\n  height: 28px;\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.8rem;\n  font-weight: 700;\n  flex-shrink: 0;\n}\n.med-fields {\n  display: grid;\n  grid-template-columns: 2fr 1fr 1.5fr 1.5fr;\n  gap: 10px;\n  flex: 1;\n}\n.form-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n.prescriptions-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));\n  gap: 20px;\n}\n.presc-card .card-header {\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.presc-patient {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 2px;\n}\n.presc-diagnosis {\n  font-size: 0.85rem;\n  color: var(--primary-dark);\n  font-weight: 500;\n}\n.meds-label {\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: var(--text-light);\n  margin-bottom: 10px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.meds-label i {\n  color: var(--primary);\n}\n.meds-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.med-chip {\n  background: var(--primary-light);\n  border: 1px solid var(--primary-mid);\n  border-radius: var(--radius);\n  padding: 8px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.med-chip strong {\n  font-size: 0.875rem;\n  color: var(--text-dark);\n}\n.med-chip span {\n  font-size: 0.78rem;\n  color: var(--text-light);\n}\n.presc-notes {\n  margin-top: 12px;\n  font-size: 0.82rem;\n  color: var(--text-light);\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n}\n.presc-notes i {\n  color: var(--primary);\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n@media (max-width: 600px) {\n  .med-fields {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n/*# sourceMappingURL=doctor-prescriptions.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoctorPrescriptionsComponent, { className: "DoctorPrescriptionsComponent", filePath: "src/app/features/doctor/prescriptions/doctor-prescriptions.component.ts", lineNumber: 18 });
})();
export {
  DoctorPrescriptionsComponent
};
//# sourceMappingURL=chunk-AXFUDLOL.js.map
