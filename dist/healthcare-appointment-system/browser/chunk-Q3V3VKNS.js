import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormArrayName,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  NumberValueAccessor,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-2YLHNPNP.js";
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
  ɵɵclassProp,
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
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-4LHLV3GG.js";

// src/app/features/doctor/profile/doctor-profile.component.ts
function DoctorProfileComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "i", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.success);
  }
}
function DoctorProfileComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "i", 35);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.error);
  }
}
function DoctorProfileComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1, "Name must be at least 3 characters.");
    \u0275\u0275elementEnd();
  }
}
function DoctorProfileComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1, "Phone is required.");
    \u0275\u0275elementEnd();
  }
}
function DoctorProfileComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1, "Valid email is required.");
    \u0275\u0275elementEnd();
  }
}
function DoctorProfileComponent_For_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const spec_r2 = ctx.$implicit;
    \u0275\u0275property("value", spec_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(spec_r2);
  }
}
function DoctorProfileComponent_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1, "Specialization is required.");
    \u0275\u0275elementEnd();
  }
}
function DoctorProfileComponent_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1, "Bio is required.");
    \u0275\u0275elementEnd();
  }
}
function DoctorProfileComponent_For_75_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r4 = ctx.$implicit;
    \u0275\u0275property("value", day_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(day_r4);
  }
}
function DoctorProfileComponent_For_75_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "select", 36);
    \u0275\u0275repeaterCreate(2, DoctorProfileComponent_For_75_For_3_Template, 2, 2, "option", 24, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "input", 37);
    \u0275\u0275elementStart(5, "span", 38);
    \u0275\u0275text(6, "to");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "input", 39);
    \u0275\u0275elementStart(8, "div", 40);
    \u0275\u0275element(9, "input", 41);
    \u0275\u0275elementStart(10, "label", 42);
    \u0275\u0275text(11, "Booked");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 43);
    \u0275\u0275listener("click", function DoctorProfileComponent_For_75_Template_button_click_12_listener() {
      const \u0275$index_152_r5 = \u0275\u0275restoreView(_r3).$index;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.removeSlot(\u0275$index_152_r5));
    });
    \u0275\u0275element(13, "i", 44);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const \u0275$index_152_r5 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroupName", \u0275$index_152_r5);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.days);
    \u0275\u0275advance(7);
    \u0275\u0275property("id", \u0275\u0275interpolate1("booked_", \u0275$index_152_r5));
    \u0275\u0275advance();
    \u0275\u0275property("for", "booked_" + \u0275$index_152_r5);
  }
}
function DoctorProfileComponent_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1, 'No slots added yet. Click "Add Slot" to add your availability.');
    \u0275\u0275elementEnd();
  }
}
function DoctorProfileComponent_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 45);
    \u0275\u0275text(1, " Saving... ");
  }
}
function DoctorProfileComponent_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 46);
    \u0275\u0275text(1, " Save Changes ");
  }
}
var _DoctorProfileComponent = class _DoctorProfileComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.authService = inject(AuthService);
    this.doctorService = inject(DoctorService);
    this.user = this.authService.getCurrentUser();
    this.loading = false;
    this.success = "";
    this.error = "";
    this.days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    this.specializations = [
      "Cardiology",
      "Dermatology",
      "Neurology",
      "Orthopedics",
      "Pediatrics",
      "Ophthalmology",
      "Gynecology",
      "Psychiatry",
      "General Medicine",
      "ENT",
      "Oncology",
      "Urology"
    ];
    this.form = this.fb.group({
      name: ["", [Validators.required, Validators.minLength(3)]],
      email: ["", [Validators.required, Validators.email]],
      phone: ["", Validators.required],
      password: [""],
      specialization: ["", Validators.required],
      experience: [0, [Validators.required, Validators.min(0)]],
      bio: ["", Validators.required],
      availableSlots: this.fb.array([])
    });
  }
  get f() {
    return this.form.controls;
  }
  get slotsArray() {
    return this.form.get("availableSlots");
  }
  createSlot(slot) {
    return this.fb.group({
      day: [slot?.day || "Sunday", Validators.required],
      startTime: [slot?.startTime || "09:00", Validators.required],
      endTime: [slot?.endTime || "09:30", Validators.required],
      isBooked: [slot?.isBooked || false]
    });
  }
  addSlot() {
    this.slotsArray.push(this.createSlot());
  }
  removeSlot(i) {
    this.slotsArray.removeAt(i);
  }
  ngOnInit() {
    this.doctorService.getDoctorById(this.user.id).subscribe((doc) => {
      this.form.patchValue({
        name: doc.name,
        email: doc.email,
        phone: doc.phone,
        specialization: doc.specialization,
        experience: doc.experience,
        bio: doc.bio
      });
      this.slotsArray.clear();
      (doc.availableSlots || []).forEach((s) => this.slotsArray.push(this.createSlot(s)));
    });
  }
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.success = "";
    this.error = "";
    const updateData = __spreadProps(__spreadValues({}, this.user), {
      name: this.f["name"].value,
      email: this.f["email"].value,
      phone: this.f["phone"].value,
      specialization: this.f["specialization"].value,
      experience: this.f["experience"].value,
      bio: this.f["bio"].value,
      availableSlots: this.slotsArray.value
    });
    if (this.f["password"].value)
      updateData.password = this.f["password"].value;
    this.doctorService.updateDoctor(this.user.id, updateData).subscribe({
      next: () => {
        this.authService.updateUser(this.user.id, updateData).subscribe(() => {
          this.loading = false;
          this.success = "Profile updated successfully!";
        });
      },
      error: () => {
        this.loading = false;
        this.error = "Failed to update profile.";
      }
    });
  }
};
_DoctorProfileComponent.\u0275fac = function DoctorProfileComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DoctorProfileComponent)();
};
_DoctorProfileComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorProfileComponent, selectors: [["app-doctor-profile"]], decls: 81, vars: 23, consts: [[1, "page-wrapper"], [1, "container", 2, "max-width", "800px"], [1, "page-header"], [1, "fas", "fa-user-md"], [1, "alert", "alert-success"], [1, "alert", "alert-danger"], [3, "ngSubmit", "formGroup"], [1, "card", "mb-4"], [1, "card-header"], [1, "section-title"], [1, "fas", "fa-user"], [1, "card-body"], [1, "grid-2"], [1, "form-group"], [1, "form-label"], ["type", "text", "formControlName", "name", 1, "form-control"], [1, "invalid-feedback"], ["type", "tel", "formControlName", "phone", 1, "form-control"], ["type", "email", "formControlName", "email", 1, "form-control"], [1, "text-muted", "fs-sm"], ["type", "password", "formControlName", "password", "placeholder", "New password", 1, "form-control"], [1, "fas", "fa-stethoscope"], ["formControlName", "specialization", 1, "form-control"], ["value", ""], [3, "value"], ["type", "number", "formControlName", "experience", "min", "0", 1, "form-control"], ["formControlName", "bio", "rows", "4", "placeholder", "Describe your expertise and experience...", 1, "form-control"], [1, "fas", "fa-clock"], ["type", "button", 1, "btn", "btn-outline-primary", "btn-sm", 3, "click"], [1, "fas", "fa-plus"], ["formArrayName", "availableSlots"], [1, "slot-row", 3, "formGroupName"], [1, "form-actions"], ["type", "submit", 1, "btn", "btn-primary", "btn-lg", 3, "disabled"], [1, "fas", "fa-check-circle"], [1, "fas", "fa-exclamation-circle"], ["formControlName", "day", 1, "form-control"], ["type", "time", "formControlName", "startTime", 1, "form-control"], [1, "slot-sep"], ["type", "time", "formControlName", "endTime", 1, "form-control"], [1, "slot-booked"], ["type", "checkbox", "formControlName", "isBooked", 3, "id"], [1, "fs-sm", 3, "for"], ["type", "button", 1, "btn", "btn-outline-danger", "btn-sm", 3, "click"], [1, "fas", "fa-trash"], [1, "fas", "fa-spinner", "fa-spin"], [1, "fas", "fa-save"]], template: function DoctorProfileComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1");
    \u0275\u0275element(4, "i", 3);
    \u0275\u0275text(5, " Edit Doctor Profile");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "Update your professional information and availability");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, DoctorProfileComponent_Conditional_8_Template, 3, 1, "div", 4);
    \u0275\u0275conditionalCreate(9, DoctorProfileComponent_Conditional_9_Template, 3, 1, "div", 5);
    \u0275\u0275elementStart(10, "form", 6);
    \u0275\u0275listener("ngSubmit", function DoctorProfileComponent_Template_form_ngSubmit_10_listener() {
      return ctx.onSubmit();
    });
    \u0275\u0275elementStart(11, "div", 7)(12, "div", 8)(13, "h2", 9);
    \u0275\u0275element(14, "i", 10);
    \u0275\u0275text(15, " Personal Information");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 11)(17, "div", 12)(18, "div", 13)(19, "label", 14);
    \u0275\u0275text(20, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "input", 15);
    \u0275\u0275conditionalCreate(22, DoctorProfileComponent_Conditional_22_Template, 2, 0, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 13)(24, "label", 14);
    \u0275\u0275text(25, "Phone Number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "input", 17);
    \u0275\u0275conditionalCreate(27, DoctorProfileComponent_Conditional_27_Template, 2, 0, "div", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 13)(29, "label", 14);
    \u0275\u0275text(30, "Email Address");
    \u0275\u0275elementEnd();
    \u0275\u0275element(31, "input", 18);
    \u0275\u0275conditionalCreate(32, DoctorProfileComponent_Conditional_32_Template, 2, 0, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div", 13)(34, "label", 14);
    \u0275\u0275text(35, "New Password ");
    \u0275\u0275elementStart(36, "span", 19);
    \u0275\u0275text(37, "(leave blank to keep current)");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(38, "input", 20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(39, "div", 7)(40, "div", 8)(41, "h2", 9);
    \u0275\u0275element(42, "i", 21);
    \u0275\u0275text(43, " Professional Information");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 11)(45, "div", 12)(46, "div", 13)(47, "label", 14);
    \u0275\u0275text(48, "Specialization");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "select", 22)(50, "option", 23);
    \u0275\u0275text(51, "Select specialization...");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(52, DoctorProfileComponent_For_53_Template, 2, 2, "option", 24, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(54, DoctorProfileComponent_Conditional_54_Template, 2, 0, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "div", 13)(56, "label", 14);
    \u0275\u0275text(57, "Years of Experience");
    \u0275\u0275elementEnd();
    \u0275\u0275element(58, "input", 25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "div", 13)(60, "label", 14);
    \u0275\u0275text(61, "Bio / Professional Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275element(62, "textarea", 26);
    \u0275\u0275conditionalCreate(63, DoctorProfileComponent_Conditional_63_Template, 2, 0, "div", 16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(64, "div", 7)(65, "div", 8)(66, "h2", 9);
    \u0275\u0275element(67, "i", 27);
    \u0275\u0275text(68, " Availability Schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "button", 28);
    \u0275\u0275listener("click", function DoctorProfileComponent_Template_button_click_69_listener() {
      return ctx.addSlot();
    });
    \u0275\u0275element(70, "i", 29);
    \u0275\u0275text(71, " Add Slot ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(72, "div", 11)(73, "div", 30);
    \u0275\u0275repeaterCreate(74, DoctorProfileComponent_For_75_Template, 14, 4, "div", 31, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275conditionalCreate(76, DoctorProfileComponent_Conditional_76_Template, 2, 0, "p", 19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(77, "div", 32)(78, "button", 33);
    \u0275\u0275conditionalCreate(79, DoctorProfileComponent_Conditional_79_Template, 2, 0)(80, DoctorProfileComponent_Conditional_80_Template, 2, 0);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx.success ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.error ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx.form);
    \u0275\u0275advance(11);
    \u0275\u0275classProp("is-invalid", ctx.f["name"].invalid && ctx.f["name"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.f["name"].invalid && ctx.f["name"].touched ? 22 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx.f["phone"].invalid && ctx.f["phone"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.f["phone"].invalid && ctx.f["phone"].touched ? 27 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx.f["email"].invalid && ctx.f["email"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.f["email"].invalid && ctx.f["email"].touched ? 32 : -1);
    \u0275\u0275advance(17);
    \u0275\u0275classProp("is-invalid", ctx.f["specialization"].invalid && ctx.f["specialization"].touched);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx.specializations);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.f["specialization"].invalid && ctx.f["specialization"].touched ? 54 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx.f["experience"].invalid && ctx.f["experience"].touched);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx.f["bio"].invalid && ctx.f["bio"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.f["bio"].invalid && ctx.f["bio"].touched ? 63 : -1);
    \u0275\u0275advance(11);
    \u0275\u0275repeater(ctx.slotsArray.controls);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.slotsArray.length === 0 ? 76 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.loading ? 79 : 80);
  }
}, dependencies: [CommonModule, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, FormGroupName, FormArrayName], styles: ["\n\n.section-title[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n}\n.section-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary-dark);\n}\n.slot-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px;\n  background: var(--bg);\n  border-radius: var(--radius);\n  margin-bottom: 10px;\n  flex-wrap: wrap;\n}\n.slot-row[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.slot-row[_ngcontent-%COMP%]   input[type=time][_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 120px;\n}\n.slot-sep[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: var(--text-muted);\n  white-space: nowrap;\n}\n.slot-booked[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.slot-booked[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--primary);\n  cursor: pointer;\n}\n.slot-booked[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  cursor: pointer;\n  color: var(--text-light);\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n}\n/*# sourceMappingURL=doctor-profile.component.css.map */"] });
var DoctorProfileComponent = _DoctorProfileComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoctorProfileComponent, [{
    type: Component,
    args: [{ selector: "app-doctor-profile", standalone: true, imports: [CommonModule, ReactiveFormsModule, LoadingSpinnerComponent], template: `<div class="page-wrapper">
  <div class="container" style="max-width:800px">
    <div class="page-header">
      <h1><i class="fas fa-user-md"></i> Edit Doctor Profile</h1>
      <p>Update your professional information and availability</p>
    </div>

    @if (success) {
      <div class="alert alert-success"><i class="fas fa-check-circle"></i> {{ success }}</div>
    }
    @if (error) {
      <div class="alert alert-danger"><i class="fas fa-exclamation-circle"></i> {{ error }}</div>
    }

    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <!-- Personal Info -->
      <div class="card mb-4">
        <div class="card-header">
          <h2 class="section-title"><i class="fas fa-user"></i> Personal Information</h2>
        </div>
        <div class="card-body">
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input type="text" class="form-control" formControlName="name"
                [class.is-invalid]="f['name'].invalid && f['name'].touched">
              @if (f['name'].invalid && f['name'].touched) {
                <div class="invalid-feedback">Name must be at least 3 characters.</div>
              }
            </div>
            <div class="form-group">
              <label class="form-label">Phone Number</label>
              <input type="tel" class="form-control" formControlName="phone"
                [class.is-invalid]="f['phone'].invalid && f['phone'].touched">
              @if (f['phone'].invalid && f['phone'].touched) {
                <div class="invalid-feedback">Phone is required.</div>
              }
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" class="form-control" formControlName="email"
              [class.is-invalid]="f['email'].invalid && f['email'].touched">
            @if (f['email'].invalid && f['email'].touched) {
              <div class="invalid-feedback">Valid email is required.</div>
            }
          </div>
          <div class="form-group">
            <label class="form-label">New Password <span class="text-muted fs-sm">(leave blank to keep current)</span></label>
            <input type="password" class="form-control" formControlName="password" placeholder="New password">
          </div>
        </div>
      </div>

      <!-- Professional Info -->
      <div class="card mb-4">
        <div class="card-header">
          <h2 class="section-title"><i class="fas fa-stethoscope"></i> Professional Information</h2>
        </div>
        <div class="card-body">
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Specialization</label>
              <select class="form-control" formControlName="specialization"
                [class.is-invalid]="f['specialization'].invalid && f['specialization'].touched">
                <option value="">Select specialization...</option>
                @for (spec of specializations; track spec) {
                  <option [value]="spec">{{ spec }}</option>
                }
              </select>
              @if (f['specialization'].invalid && f['specialization'].touched) {
                <div class="invalid-feedback">Specialization is required.</div>
              }
            </div>
            <div class="form-group">
              <label class="form-label">Years of Experience</label>
              <input type="number" class="form-control" formControlName="experience" min="0"
                [class.is-invalid]="f['experience'].invalid && f['experience'].touched">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Bio / Professional Summary</label>
            <textarea class="form-control" formControlName="bio" rows="4"
              placeholder="Describe your expertise and experience..."
              [class.is-invalid]="f['bio'].invalid && f['bio'].touched"></textarea>
            @if (f['bio'].invalid && f['bio'].touched) {
              <div class="invalid-feedback">Bio is required.</div>
            }
          </div>
        </div>
      </div>

      <!-- Availability -->
      <div class="card mb-4">
        <div class="card-header">
          <h2 class="section-title"><i class="fas fa-clock"></i> Availability Schedule</h2>
          <button type="button" class="btn btn-outline-primary btn-sm" (click)="addSlot()">
            <i class="fas fa-plus"></i> Add Slot
          </button>
        </div>
        <div class="card-body">
          <div formArrayName="availableSlots">
            @for (slot of slotsArray.controls; track $index; let i = $index) {
              <div [formGroupName]="i" class="slot-row">
                <select class="form-control" formControlName="day">
                  @for (day of days; track day) {
                    <option [value]="day">{{ day }}</option>
                  }
                </select>
                <input type="time" class="form-control" formControlName="startTime">
                <span class="slot-sep">to</span>
                <input type="time" class="form-control" formControlName="endTime">
                <div class="slot-booked">
                  <input type="checkbox" formControlName="isBooked" id="booked_{{i}}">
                  <label [for]="'booked_' + i" class="fs-sm">Booked</label>
                </div>
                <button type="button" class="btn btn-outline-danger btn-sm" (click)="removeSlot(i)">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            }
            @if (slotsArray.length === 0) {
              <p class="text-muted fs-sm">No slots added yet. Click "Add Slot" to add your availability.</p>
            }
          </div>
        </div>
      </div>

      <div class="form-actions">
        <button type="submit" class="btn btn-primary btn-lg" [disabled]="loading">
          @if (loading) { <i class="fas fa-spinner fa-spin"></i> Saving... }
          @else { <i class="fas fa-save"></i> Save Changes }
        </button>
      </div>
    </form>
  </div>
</div>
`, styles: ["/* src/app/features/doctor/profile/doctor-profile.component.scss */\n.section-title {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n}\n.section-title i {\n  color: var(--primary-dark);\n}\n.slot-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px;\n  background: var(--bg);\n  border-radius: var(--radius);\n  margin-bottom: 10px;\n  flex-wrap: wrap;\n}\n.slot-row select,\n.slot-row input[type=time] {\n  flex: 1;\n  min-width: 120px;\n}\n.slot-sep {\n  font-size: 0.82rem;\n  color: var(--text-muted);\n  white-space: nowrap;\n}\n.slot-booked {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.slot-booked input[type=checkbox] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--primary);\n  cursor: pointer;\n}\n.slot-booked label {\n  cursor: pointer;\n  color: var(--text-light);\n}\n.form-actions {\n  display: flex;\n  justify-content: flex-end;\n}\n/*# sourceMappingURL=doctor-profile.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoctorProfileComponent, { className: "DoctorProfileComponent", filePath: "src/app/features/doctor/profile/doctor-profile.component.ts", lineNumber: 15 });
})();
export {
  DoctorProfileComponent
};
//# sourceMappingURL=chunk-Q3V3VKNS.js.map
