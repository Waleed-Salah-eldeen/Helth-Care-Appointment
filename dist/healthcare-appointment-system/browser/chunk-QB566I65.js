import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-2YLHNPNP.js";
import {
  AuthService
} from "./chunk-TLX7J4WM.js";
import {
  LoadingSpinnerComponent
} from "./chunk-4XLI6CUB.js";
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
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-4LHLV3GG.js";

// src/app/features/patient/profile/patient-profile.component.ts
function PatientProfileComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "i", 27);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.success);
  }
}
function PatientProfileComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "i", 28);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.error);
  }
}
function PatientProfileComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1, "Name must be at least 3 characters.");
    \u0275\u0275elementEnd();
  }
}
function PatientProfileComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1, "Phone is required.");
    \u0275\u0275elementEnd();
  }
}
function PatientProfileComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1, "Valid email is required.");
    \u0275\u0275elementEnd();
  }
}
function PatientProfileComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 29);
    \u0275\u0275text(1, " Saving... ");
  }
}
function PatientProfileComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 30);
    \u0275\u0275text(1, " Save Changes ");
  }
}
var _PatientProfileComponent = class _PatientProfileComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.authService = inject(AuthService);
    this.user = this.authService.getCurrentUser();
    this.loading = false;
    this.success = "";
    this.error = "";
    this.form = this.fb.group({
      name: ["", [Validators.required, Validators.minLength(3)]],
      email: ["", [Validators.required, Validators.email]],
      phone: ["", Validators.required],
      password: [""]
    });
  }
  get f() {
    return this.form.controls;
  }
  ngOnInit() {
    this.form.patchValue({
      name: this.user.name,
      email: this.user.email,
      phone: this.user.phone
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
      phone: this.f["phone"].value
    });
    if (this.f["password"].value) {
      updateData.password = this.f["password"].value;
    }
    this.authService.updateUser(this.user.id, updateData).subscribe({
      next: () => {
        this.loading = false;
        this.success = "Profile updated successfully!";
        this.user = this.authService.getCurrentUser();
      },
      error: () => {
        this.loading = false;
        this.error = "Failed to update profile. Please try again.";
      }
    });
  }
};
_PatientProfileComponent.\u0275fac = function PatientProfileComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PatientProfileComponent)();
};
_PatientProfileComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PatientProfileComponent, selectors: [["app-patient-profile"]], decls: 50, vars: 16, consts: [[1, "page-wrapper"], [1, "container", 2, "max-width", "700px"], [1, "page-header"], [1, "fas", "fa-user-edit"], [1, "alert", "alert-success"], [1, "alert", "alert-danger"], [1, "card"], [1, "card-body"], [1, "profile-avatar-section"], [1, "profile-avatar"], [1, "fas", "fa-user-circle"], [1, "profile-name"], [1, "badge", "badge-patient"], [1, "text-muted", "fs-sm", "mt-1"], [2, "border-color", "var(--border)", "margin", "24px 0"], [3, "ngSubmit", "formGroup"], [1, "grid-2"], [1, "form-group"], [1, "form-label"], ["type", "text", "formControlName", "name", 1, "form-control"], [1, "invalid-feedback"], ["type", "tel", "formControlName", "phone", 1, "form-control"], ["type", "email", "formControlName", "email", 1, "form-control"], [1, "text-muted", "fs-sm"], ["type", "password", "formControlName", "password", "placeholder", "Enter new password", 1, "form-control"], [1, "form-actions"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], [1, "fas", "fa-check-circle"], [1, "fas", "fa-exclamation-circle"], [1, "fas", "fa-spinner", "fa-spin"], [1, "fas", "fa-save"]], template: function PatientProfileComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1");
    \u0275\u0275element(4, "i", 3);
    \u0275\u0275text(5, " Edit Profile");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "Update your personal information");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, PatientProfileComponent_Conditional_8_Template, 3, 1, "div", 4);
    \u0275\u0275conditionalCreate(9, PatientProfileComponent_Conditional_9_Template, 3, 1, "div", 5);
    \u0275\u0275elementStart(10, "div", 6)(11, "div", 7)(12, "div", 8)(13, "div", 9);
    \u0275\u0275element(14, "i", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div")(16, "h2", 11);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 12);
    \u0275\u0275text(19, "Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 13);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(22, "hr", 14);
    \u0275\u0275elementStart(23, "form", 15);
    \u0275\u0275listener("ngSubmit", function PatientProfileComponent_Template_form_ngSubmit_23_listener() {
      return ctx.onSubmit();
    });
    \u0275\u0275elementStart(24, "div", 16)(25, "div", 17)(26, "label", 18);
    \u0275\u0275text(27, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(28, "input", 19);
    \u0275\u0275conditionalCreate(29, PatientProfileComponent_Conditional_29_Template, 2, 0, "div", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 17)(31, "label", 18);
    \u0275\u0275text(32, "Phone Number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(33, "input", 21);
    \u0275\u0275conditionalCreate(34, PatientProfileComponent_Conditional_34_Template, 2, 0, "div", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 17)(36, "label", 18);
    \u0275\u0275text(37, "Email Address");
    \u0275\u0275elementEnd();
    \u0275\u0275element(38, "input", 22);
    \u0275\u0275conditionalCreate(39, PatientProfileComponent_Conditional_39_Template, 2, 0, "div", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 17)(41, "label", 18);
    \u0275\u0275text(42, "New Password ");
    \u0275\u0275elementStart(43, "span", 23);
    \u0275\u0275text(44, "(leave blank to keep current)");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(45, "input", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "div", 25)(47, "button", 26);
    \u0275\u0275conditionalCreate(48, PatientProfileComponent_Conditional_48_Template, 2, 0)(49, PatientProfileComponent_Conditional_49_Template, 2, 0);
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx.success ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.error ? 9 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx.user.name);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Member since ", ctx.user.createdAt);
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx.form);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("is-invalid", ctx.f["name"].invalid && ctx.f["name"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.f["name"].invalid && ctx.f["name"].touched ? 29 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx.f["phone"].invalid && ctx.f["phone"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.f["phone"].invalid && ctx.f["phone"].touched ? 34 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx.f["email"].invalid && ctx.f["email"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.f["email"].invalid && ctx.f["email"].touched ? 39 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.loading ? 48 : 49);
  }
}, dependencies: [CommonModule, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName], styles: ["\n\n.profile-avatar-section[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.profile-avatar[_ngcontent-%COMP%] {\n  font-size: 4rem;\n  color: var(--primary);\n  line-height: 1;\n}\n.profile-name[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  margin-top: 8px;\n}\n/*# sourceMappingURL=patient-profile.component.css.map */"] });
var PatientProfileComponent = _PatientProfileComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PatientProfileComponent, [{
    type: Component,
    args: [{ selector: "app-patient-profile", standalone: true, imports: [CommonModule, ReactiveFormsModule, LoadingSpinnerComponent], template: `<div class="page-wrapper">
  <div class="container" style="max-width:700px">
    <div class="page-header">
      <h1><i class="fas fa-user-edit"></i> Edit Profile</h1>
      <p>Update your personal information</p>
    </div>

    @if (success) {
      <div class="alert alert-success"><i class="fas fa-check-circle"></i> {{ success }}</div>
    }
    @if (error) {
      <div class="alert alert-danger"><i class="fas fa-exclamation-circle"></i> {{ error }}</div>
    }

    <div class="card">
      <div class="card-body">
        <!-- Avatar -->
        <div class="profile-avatar-section">
          <div class="profile-avatar">
            <i class="fas fa-user-circle"></i>
          </div>
          <div>
            <h2 class="profile-name">{{ user.name }}</h2>
            <span class="badge badge-patient">Patient</span>
            <p class="text-muted fs-sm mt-1">Member since {{ user.createdAt }}</p>
          </div>
        </div>

        <hr style="border-color: var(--border); margin: 24px 0;">

        <form [formGroup]="form" (ngSubmit)="onSubmit()">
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
            <input type="password" class="form-control" formControlName="password"
              placeholder="Enter new password">
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn-primary" [disabled]="loading">
              @if (loading) { <i class="fas fa-spinner fa-spin"></i> Saving... }
              @else { <i class="fas fa-save"></i> Save Changes }
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</div>
`, styles: ["/* src/app/features/patient/profile/patient-profile.component.scss */\n.profile-avatar-section {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.profile-avatar {\n  font-size: 4rem;\n  color: var(--primary);\n  line-height: 1;\n}\n.profile-name {\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.form-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  margin-top: 8px;\n}\n/*# sourceMappingURL=patient-profile.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PatientProfileComponent, { className: "PatientProfileComponent", filePath: "src/app/features/patient/profile/patient-profile.component.ts", lineNumber: 14 });
})();
export {
  PatientProfileComponent
};
//# sourceMappingURL=chunk-QB566I65.js.map
