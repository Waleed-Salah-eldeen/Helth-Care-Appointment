import {
  SearchPipe
} from "./chunk-JUPXDOIS.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-2YLHNPNP.js";
import {
  ConfirmDialogComponent
} from "./chunk-2P6Q7XIE.js";
import {
  DateFormatPipe
} from "./chunk-YANHIX2V.js";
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
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-4LHLV3GG.js";

// src/app/features/admin/manage-doctors/manage-doctors.component.ts
var _c0 = () => ["name", "specialization"];
var _forTrack0 = ($index, $item) => $item.id;
function ManageDoctorsComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.success);
  }
}
function ManageDoctorsComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275element(1, "i", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.error);
  }
}
function ManageDoctorsComponent_Conditional_14_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275text(1, "Name is required (min 3 chars).");
    \u0275\u0275elementEnd();
  }
}
function ManageDoctorsComponent_Conditional_14_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275text(1, "Valid email is required.");
    \u0275\u0275elementEnd();
  }
}
function ManageDoctorsComponent_Conditional_14_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1, "(leave blank to keep)");
    \u0275\u0275elementEnd();
  }
}
function ManageDoctorsComponent_Conditional_14_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275text(1, "Password is required (min 6 chars).");
    \u0275\u0275elementEnd();
  }
}
function ManageDoctorsComponent_Conditional_14_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275text(1, "Phone is required.");
    \u0275\u0275elementEnd();
  }
}
function ManageDoctorsComponent_Conditional_14_For_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r3 = ctx.$implicit;
    \u0275\u0275property("value", s_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r3);
  }
}
function ManageDoctorsComponent_Conditional_14_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275text(1, "Specialization is required.");
    \u0275\u0275elementEnd();
  }
}
function ManageDoctorsComponent_Conditional_14_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275text(1, "Bio is required.");
    \u0275\u0275elementEnd();
  }
}
function ManageDoctorsComponent_Conditional_14_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 41);
    \u0275\u0275text(1, " Saving... ");
  }
}
function ManageDoctorsComponent_Conditional_14_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 42);
    \u0275\u0275text(1);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.editMode ? "Update" : "Add Doctor", " ");
  }
}
function ManageDoctorsComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 18)(2, "h2", 19);
    \u0275\u0275element(3, "i");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 20);
    \u0275\u0275listener("click", function ManageDoctorsComponent_Conditional_14_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.showForm = false);
    });
    \u0275\u0275element(6, "i", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 22)(8, "form", 23);
    \u0275\u0275listener("ngSubmit", function ManageDoctorsComponent_Conditional_14_Template_form_ngSubmit_8_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubmit());
    });
    \u0275\u0275elementStart(9, "div", 24)(10, "div", 25)(11, "label", 26);
    \u0275\u0275text(12, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 27);
    \u0275\u0275conditionalCreate(14, ManageDoctorsComponent_Conditional_14_Conditional_14_Template, 2, 0, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 25)(16, "label", 26);
    \u0275\u0275text(17, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 29);
    \u0275\u0275conditionalCreate(19, ManageDoctorsComponent_Conditional_14_Conditional_19_Template, 2, 0, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 25)(21, "label", 26);
    \u0275\u0275text(22, " Password ");
    \u0275\u0275conditionalCreate(23, ManageDoctorsComponent_Conditional_14_Conditional_23_Template, 2, 0, "span", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275element(24, "input", 31);
    \u0275\u0275conditionalCreate(25, ManageDoctorsComponent_Conditional_14_Conditional_25_Template, 2, 0, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 25)(27, "label", 26);
    \u0275\u0275text(28, "Phone");
    \u0275\u0275elementEnd();
    \u0275\u0275element(29, "input", 32);
    \u0275\u0275conditionalCreate(30, ManageDoctorsComponent_Conditional_14_Conditional_30_Template, 2, 0, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 25)(32, "label", 26);
    \u0275\u0275text(33, "Specialization");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "select", 33)(35, "option", 34);
    \u0275\u0275text(36, "Select...");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(37, ManageDoctorsComponent_Conditional_14_For_38_Template, 2, 2, "option", 35, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(39, ManageDoctorsComponent_Conditional_14_Conditional_39_Template, 2, 0, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 25)(41, "label", 26);
    \u0275\u0275text(42, "Experience (years)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(43, "input", 36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 25)(45, "label", 26);
    \u0275\u0275text(46, "Bio");
    \u0275\u0275elementEnd();
    \u0275\u0275element(47, "textarea", 37);
    \u0275\u0275conditionalCreate(48, ManageDoctorsComponent_Conditional_14_Conditional_48_Template, 2, 0, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "div", 38)(50, "button", 39);
    \u0275\u0275listener("click", function ManageDoctorsComponent_Conditional_14_Template_button_click_50_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.showForm = false);
    });
    \u0275\u0275text(51, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "button", 40);
    \u0275\u0275conditionalCreate(53, ManageDoctorsComponent_Conditional_14_Conditional_53_Template, 2, 0)(54, ManageDoctorsComponent_Conditional_14_Conditional_54_Template, 2, 1);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275classMap(ctx_r0.editMode ? "fas fa-edit" : "fas fa-user-plus");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.editMode ? "Edit Doctor" : "Add New Doctor", " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("formGroup", ctx_r0.form);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("is-invalid", ctx_r0.f["name"].invalid && ctx_r0.f["name"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.f["name"].invalid && ctx_r0.f["name"].touched ? 14 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx_r0.f["email"].invalid && ctx_r0.f["email"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.f["email"].invalid && ctx_r0.f["email"].touched ? 19 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.editMode ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("is-invalid", ctx_r0.f["password"].invalid && ctx_r0.f["password"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.f["password"].invalid && ctx_r0.f["password"].touched ? 25 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx_r0.f["phone"].invalid && ctx_r0.f["phone"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.f["phone"].invalid && ctx_r0.f["phone"].touched ? 30 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx_r0.f["specialization"].invalid && ctx_r0.f["specialization"].touched);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.specializations);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.f["specialization"].invalid && ctx_r0.f["specialization"].touched ? 39 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275classProp("is-invalid", ctx_r0.f["bio"].invalid && ctx_r0.f["bio"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.f["bio"].invalid && ctx_r0.f["bio"].touched ? 48 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.saving);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.saving ? 53 : 54);
  }
}
function ManageDoctorsComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner", 13);
  }
}
function ManageDoctorsComponent_Conditional_21_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 43)(3, "div", 44);
    \u0275\u0275element(4, "i", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 45);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(10, "td")(11, "span", 46);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td")(16, "span", 47);
    \u0275\u0275text(17, "\u2605");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "td")(22, "div", 48)(23, "button", 49);
    \u0275\u0275listener("click", function ManageDoctorsComponent_Conditional_21_For_18_Template_button_click_23_listener() {
      const doc_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openEditForm(doc_r5));
    });
    \u0275\u0275element(24, "i", 50);
    \u0275\u0275text(25, " Edit ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 51);
    \u0275\u0275listener("click", function ManageDoctorsComponent_Conditional_21_For_18_Template_button_click_26_listener() {
      const doc_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.confirmDelete(doc_r5.id));
    });
    \u0275\u0275element(27, "i", 52);
    \u0275\u0275text(28, " Remove ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const doc_r5 = ctx.$implicit;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(doc_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(doc_r5.email);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(doc_r5.specialization);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", doc_r5.experience, " yrs");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", doc_r5.rating || "N/A", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(doc_r5.phone);
  }
}
function ManageDoctorsComponent_Conditional_21_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 53)(2, "div", 54)(3, "div", 55);
    \u0275\u0275element(4, "i", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6, "No doctors found");
    \u0275\u0275elementEnd()()()();
  }
}
function ManageDoctorsComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "table")(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Doctor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Specialization");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Experience");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Rating");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275repeaterCreate(17, ManageDoctorsComponent_Conditional_21_For_18_Template, 29, 6, "tr", null, _forTrack0);
    \u0275\u0275pipe(19, "search");
    \u0275\u0275conditionalCreate(20, ManageDoctorsComponent_Conditional_21_Conditional_20_Template, 7, 0, "tr");
    \u0275\u0275pipe(21, "search");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275repeater(\u0275\u0275pipeBind3(19, 1, ctx_r0.doctors, ctx_r0.searchText, \u0275\u0275pureFunction0(9, _c0)));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(\u0275\u0275pipeBind3(21, 5, ctx_r0.doctors, ctx_r0.searchText, \u0275\u0275pureFunction0(10, _c0)).length === 0 ? 20 : -1);
  }
}
var _ManageDoctorsComponent = class _ManageDoctorsComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.doctorService = inject(DoctorService);
    this.doctors = [];
    this.loading = true;
    this.searchText = "";
    this.showForm = false;
    this.editMode = false;
    this.editId = "";
    this.saving = false;
    this.success = "";
    this.error = "";
    this.showConfirm = false;
    this.deleteId = "";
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
      password: ["", [Validators.required, Validators.minLength(6)]],
      phone: ["", Validators.required],
      specialization: ["", Validators.required],
      experience: [0, [Validators.required, Validators.min(0)]],
      bio: ["", Validators.required]
    });
  }
  get f() {
    return this.form.controls;
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.doctorService.getAllDoctors().subscribe({
      next: (docs) => {
        this.doctors = docs;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }
  openAddForm() {
    this.editMode = false;
    this.editId = "";
    this.form.reset();
    this.showForm = true;
    this.f["password"].setValidators([Validators.required, Validators.minLength(6)]);
    this.f["password"].updateValueAndValidity();
  }
  openEditForm(doc) {
    this.editMode = true;
    this.editId = doc.id;
    this.form.patchValue({
      name: doc.name,
      email: doc.email,
      phone: doc.phone,
      specialization: doc.specialization,
      experience: doc.experience,
      bio: doc.bio,
      password: ""
    });
    this.f["password"].clearValidators();
    this.f["password"].updateValueAndValidity();
    this.showForm = true;
  }
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.success = "";
    this.error = "";
    if (this.editMode) {
      const existing = this.doctors.find((d) => d.id === this.editId);
      const data = __spreadValues(__spreadValues({}, existing), this.form.value);
      if (!this.f["password"].value)
        data.password = existing.password;
      this.doctorService.updateDoctor(this.editId, data).subscribe({
        next: () => {
          this.saving = false;
          this.success = "Doctor updated!";
          this.showForm = false;
          this.load();
        },
        error: () => {
          this.saving = false;
          this.error = "Update failed.";
        }
      });
    } else {
      this.doctorService.createDoctor(this.form.value).subscribe({
        next: () => {
          this.saving = false;
          this.success = "Doctor added!";
          this.showForm = false;
          this.load();
        },
        error: () => {
          this.saving = false;
          this.error = "Add failed.";
        }
      });
    }
  }
  confirmDelete(id) {
    this.deleteId = id;
    this.showConfirm = true;
  }
  onDeleteConfirmed() {
    this.showConfirm = false;
    this.doctorService.deleteDoctor(this.deleteId).subscribe({
      next: () => {
        this.success = "Doctor removed.";
        this.load();
      },
      error: () => {
        this.error = "Delete failed.";
      }
    });
  }
};
_ManageDoctorsComponent.\u0275fac = function ManageDoctorsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ManageDoctorsComponent)();
};
_ManageDoctorsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ManageDoctorsComponent, selectors: [["app-manage-doctors"]], decls: 23, vars: 6, consts: [[1, "page-wrapper"], [1, "container"], [1, "page-header", "d-flex", "justify-between", "align-center"], [1, "fas", "fa-user-md"], [1, "btn", "btn-primary", 3, "click"], [1, "fas", "fa-plus"], [1, "alert", "alert-success"], [1, "alert", "alert-danger"], [1, "card", "mb-4"], [1, "card-body", 2, "padding", "14px 20px"], [1, "search-bar"], [1, "fas", "fa-search"], ["type", "text", "placeholder", "Search doctors by name or specialization...", 1, "form-control", 3, "ngModelChange", "ngModel"], ["message", "Loading doctors..."], [1, "table-wrapper"], ["title", "Remove Doctor", "message", "Are you sure you want to remove this doctor from the system?", "confirmText", "Yes, Remove", 3, "confirmed", "cancelled", "visible"], [1, "fas", "fa-check-circle"], [1, "fas", "fa-exclamation-circle"], [1, "card-header"], [1, "section-title"], [1, "btn", "btn-secondary", "btn-sm", 3, "click"], [1, "fas", "fa-times"], [1, "card-body"], [3, "ngSubmit", "formGroup"], [1, "grid-2"], [1, "form-group"], [1, "form-label"], ["type", "text", "formControlName", "name", 1, "form-control"], [1, "invalid-feedback"], ["type", "email", "formControlName", "email", 1, "form-control"], [1, "text-muted", "fs-sm"], ["type", "password", "formControlName", "password", 1, "form-control"], ["type", "tel", "formControlName", "phone", 1, "form-control"], ["formControlName", "specialization", 1, "form-control"], ["value", ""], [3, "value"], ["type", "number", "formControlName", "experience", "min", "0", 1, "form-control"], ["formControlName", "bio", "rows", "3", 1, "form-control"], [1, "form-actions"], ["type", "button", 1, "btn", "btn-secondary", 3, "click"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], [1, "fas", "fa-spinner", "fa-spin"], [1, "fas", "fa-save"], [1, "doctor-cell"], [1, "doc-icon"], [1, "text-muted", "fs-xs"], [1, "badge", "badge-doctor"], [1, "stars"], [1, "action-buttons"], [1, "btn", "btn-outline-primary", "btn-sm", 3, "click"], [1, "fas", "fa-edit"], [1, "btn", "btn-outline-danger", "btn-sm", 3, "click"], [1, "fas", "fa-trash"], ["colspan", "6"], [1, "empty-state"], [1, "empty-icon"]], template: function ManageDoctorsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div")(4, "h1");
    \u0275\u0275element(5, "i", 3);
    \u0275\u0275text(6, " Manage Doctors");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Add, edit or remove doctors from the system");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 4);
    \u0275\u0275listener("click", function ManageDoctorsComponent_Template_button_click_9_listener() {
      return ctx.openAddForm();
    });
    \u0275\u0275element(10, "i", 5);
    \u0275\u0275text(11, " Add Doctor ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(12, ManageDoctorsComponent_Conditional_12_Template, 3, 1, "div", 6);
    \u0275\u0275conditionalCreate(13, ManageDoctorsComponent_Conditional_13_Template, 3, 1, "div", 7);
    \u0275\u0275conditionalCreate(14, ManageDoctorsComponent_Conditional_14_Template, 55, 25, "div", 8);
    \u0275\u0275elementStart(15, "div", 8)(16, "div", 9)(17, "div", 10);
    \u0275\u0275element(18, "i", 11);
    \u0275\u0275elementStart(19, "input", 12);
    \u0275\u0275twoWayListener("ngModelChange", function ManageDoctorsComponent_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.searchText, $event) || (ctx.searchText = $event);
      return $event;
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275conditionalCreate(20, ManageDoctorsComponent_Conditional_20_Template, 1, 0, "app-loading-spinner", 13)(21, ManageDoctorsComponent_Conditional_21_Template, 22, 11, "div", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "app-confirm-dialog", 15);
    \u0275\u0275listener("confirmed", function ManageDoctorsComponent_Template_app_confirm_dialog_confirmed_22_listener() {
      return ctx.onDeleteConfirmed();
    })("cancelled", function ManageDoctorsComponent_Template_app_confirm_dialog_cancelled_22_listener() {
      return ctx.showConfirm = false;
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(12);
    \u0275\u0275conditional(ctx.success ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.error ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.showForm ? 14 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx.searchText);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.loading ? 20 : 21);
    \u0275\u0275advance(2);
    \u0275\u0275property("visible", ctx.showConfirm);
  }
}, dependencies: [CommonModule, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, FormsModule, NgModel, LoadingSpinnerComponent, ConfirmDialogComponent, SearchPipe], styles: ["\n\n.section-title[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n}\n.section-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary-dark);\n}\n.doctor-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.doc-icon[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  background: #ede9fe;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #6d28d9;\n  font-size: 0.9rem;\n  flex-shrink: 0;\n}\n.action-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  margin-top: 8px;\n}\n.stars[_ngcontent-%COMP%] {\n  color: #f59e0b;\n}\n/*# sourceMappingURL=manage-doctors.component.css.map */"] });
var ManageDoctorsComponent = _ManageDoctorsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ManageDoctorsComponent, [{
    type: Component,
    args: [{ selector: "app-manage-doctors", standalone: true, imports: [CommonModule, ReactiveFormsModule, FormsModule, LoadingSpinnerComponent, ConfirmDialogComponent, SearchPipe, DateFormatPipe], template: `<div class="page-wrapper">
  <div class="container">
    <div class="page-header d-flex justify-between align-center">
      <div>
        <h1><i class="fas fa-user-md"></i> Manage Doctors</h1>
        <p>Add, edit or remove doctors from the system</p>
      </div>
      <button class="btn btn-primary" (click)="openAddForm()">
        <i class="fas fa-plus"></i> Add Doctor
      </button>
    </div>

    @if (success) { <div class="alert alert-success"><i class="fas fa-check-circle"></i> {{ success }}</div> }
    @if (error)   { <div class="alert alert-danger"><i class="fas fa-exclamation-circle"></i> {{ error }}</div> }

    <!-- Form -->
    @if (showForm) {
      <div class="card mb-4">
        <div class="card-header">
          <h2 class="section-title">
            <i [class]="editMode ? 'fas fa-edit' : 'fas fa-user-plus'"></i>
            {{ editMode ? 'Edit Doctor' : 'Add New Doctor' }}
          </h2>
          <button class="btn btn-secondary btn-sm" (click)="showForm = false"><i class="fas fa-times"></i></button>
        </div>
        <div class="card-body">
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Full Name</label>
                <input type="text" class="form-control" formControlName="name"
                  [class.is-invalid]="f['name'].invalid && f['name'].touched">
                @if (f['name'].invalid && f['name'].touched) {
                  <div class="invalid-feedback">Name is required (min 3 chars).</div>
                }
              </div>
              <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" class="form-control" formControlName="email"
                  [class.is-invalid]="f['email'].invalid && f['email'].touched">
                @if (f['email'].invalid && f['email'].touched) {
                  <div class="invalid-feedback">Valid email is required.</div>
                }
              </div>
              <div class="form-group">
                <label class="form-label">
                  Password
                  @if (editMode) { <span class="text-muted fs-sm">(leave blank to keep)</span> }
                </label>
                <input type="password" class="form-control" formControlName="password"
                  [class.is-invalid]="f['password'].invalid && f['password'].touched">
                @if (f['password'].invalid && f['password'].touched) {
                  <div class="invalid-feedback">Password is required (min 6 chars).</div>
                }
              </div>
              <div class="form-group">
                <label class="form-label">Phone</label>
                <input type="tel" class="form-control" formControlName="phone"
                  [class.is-invalid]="f['phone'].invalid && f['phone'].touched">
                @if (f['phone'].invalid && f['phone'].touched) {
                  <div class="invalid-feedback">Phone is required.</div>
                }
              </div>
              <div class="form-group">
                <label class="form-label">Specialization</label>
                <select class="form-control" formControlName="specialization"
                  [class.is-invalid]="f['specialization'].invalid && f['specialization'].touched">
                  <option value="">Select...</option>
                  @for (s of specializations; track s) { <option [value]="s">{{ s }}</option> }
                </select>
                @if (f['specialization'].invalid && f['specialization'].touched) {
                  <div class="invalid-feedback">Specialization is required.</div>
                }
              </div>
              <div class="form-group">
                <label class="form-label">Experience (years)</label>
                <input type="number" class="form-control" formControlName="experience" min="0">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Bio</label>
              <textarea class="form-control" formControlName="bio" rows="3"
                [class.is-invalid]="f['bio'].invalid && f['bio'].touched"></textarea>
              @if (f['bio'].invalid && f['bio'].touched) {
                <div class="invalid-feedback">Bio is required.</div>
              }
            </div>
            <div class="form-actions">
              <button type="button" class="btn btn-secondary" (click)="showForm = false">Cancel</button>
              <button type="submit" class="btn btn-primary" [disabled]="saving">
                @if (saving) { <i class="fas fa-spinner fa-spin"></i> Saving... }
                @else { <i class="fas fa-save"></i> {{ editMode ? 'Update' : 'Add Doctor' }} }
              </button>
            </div>
          </form>
        </div>
      </div>
    }

    <!-- Search -->
    <div class="card mb-4">
      <div class="card-body" style="padding:14px 20px">
        <div class="search-bar">
          <i class="fas fa-search"></i>
          <input type="text" class="form-control" [(ngModel)]="searchText" placeholder="Search doctors by name or specialization...">
        </div>
      </div>
    </div>

    <!-- Table -->
    @if (loading) {
      <app-loading-spinner message="Loading doctors..."></app-loading-spinner>
    } @else {
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Specialization</th>
              <th>Experience</th>
              <th>Rating</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (doc of doctors | search:searchText:['name','specialization']; track doc.id) {
              <tr>
                <td>
                  <div class="doctor-cell">
                    <div class="doc-icon"><i class="fas fa-user-md"></i></div>
                    <div>
                      <strong>{{ doc.name }}</strong>
                      <p class="text-muted fs-xs">{{ doc.email }}</p>
                    </div>
                  </div>
                </td>
                <td><span class="badge badge-doctor">{{ doc.specialization }}</span></td>
                <td>{{ doc.experience }} yrs</td>
                <td>
                  <span class="stars">\u2605</span> {{ doc.rating || 'N/A' }}
                </td>
                <td>{{ doc.phone }}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn btn-outline-primary btn-sm" (click)="openEditForm(doc)">
                      <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn btn-outline-danger btn-sm" (click)="confirmDelete(doc.id)">
                      <i class="fas fa-trash"></i> Remove
                    </button>
                  </div>
                </td>
              </tr>
            }
            @if ((doctors | search:searchText:['name','specialization']).length === 0) {
              <tr><td colspan="6">
                <div class="empty-state">
                  <div class="empty-icon"><i class="fas fa-user-md"></i></div>
                  <h3>No doctors found</h3>
                </div>
              </td></tr>
            }
          </tbody>
        </table>
      </div>
    }
  </div>
</div>

<app-confirm-dialog
  [visible]="showConfirm"
  title="Remove Doctor"
  message="Are you sure you want to remove this doctor from the system?"
  confirmText="Yes, Remove"
  (confirmed)="onDeleteConfirmed()"
  (cancelled)="showConfirm = false">
</app-confirm-dialog>
`, styles: ["/* src/app/features/admin/manage-doctors/manage-doctors.component.scss */\n.section-title {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n}\n.section-title i {\n  color: var(--primary-dark);\n}\n.doctor-cell {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.doc-icon {\n  width: 36px;\n  height: 36px;\n  background: #ede9fe;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #6d28d9;\n  font-size: 0.9rem;\n  flex-shrink: 0;\n}\n.action-buttons {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.form-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  margin-top: 8px;\n}\n.stars {\n  color: #f59e0b;\n}\n/*# sourceMappingURL=manage-doctors.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ManageDoctorsComponent, { className: "ManageDoctorsComponent", filePath: "src/app/features/admin/manage-doctors/manage-doctors.component.ts", lineNumber: 18 });
})();
export {
  ManageDoctorsComponent
};
//# sourceMappingURL=chunk-A5PO3VFR.js.map
