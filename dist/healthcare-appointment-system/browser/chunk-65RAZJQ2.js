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
import "./chunk-63O4K7RH.js";
import {
  Router,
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
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-4LHLV3GG.js";

// src/app/features/auth/register/register.component.ts
function RegisterComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "i", 27);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.error);
  }
}
function RegisterComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1, "Name is required (min 2 chars).");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1, "Valid phone required (10-11 digits).");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1, "Valid email is required.");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1, "Password must be at least 6 characters.");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 28);
    \u0275\u0275text(1, " Creating account... ");
  }
}
function RegisterComponent_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 4);
    \u0275\u0275text(1, " Create Account ");
  }
}
var _RegisterComponent = class _RegisterComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.authService = inject(AuthService);
    this.router = inject(Router);
    this.selectedRole = "patient";
    this.loading = false;
    this.error = "";
    this.showPassword = false;
    this.form = this.fb.group({
      name: ["", [Validators.required, Validators.minLength(2)]],
      email: ["", [Validators.required, Validators.email]],
      phone: ["", [Validators.required, Validators.pattern(/^[0-9]{10,11}$/)]],
      password: ["", [Validators.required, Validators.minLength(6)]],
      specialization: [""],
      experience: [null],
      bio: [""]
    });
  }
  get f() {
    return this.form.controls;
  }
  selectRole(role) {
    this.selectedRole = role;
    this.f["specialization"].clearValidators();
    this.f["experience"].clearValidators();
    this.f["specialization"].updateValueAndValidity();
    this.f["experience"].updateValueAndValidity();
  }
  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.error = "";
    const payload = {
      name: this.form.value.name,
      email: this.form.value.email,
      phone: this.form.value.phone,
      password: this.form.value.password,
      role: this.selectedRole
    };
    this.authService.register(payload).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(["/login"]);
      },
      error: () => {
        this.loading = false;
        this.error = "Registration failed. Please try again.";
      }
    });
  }
};
_RegisterComponent.\u0275fac = function RegisterComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _RegisterComponent)();
};
_RegisterComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegisterComponent, selectors: [["app-register"]], decls: 56, vars: 21, consts: [[1, "auth-page"], [1, "auth-card", 2, "max-width", "520px"], [1, "auth-header"], [1, "auth-logo"], [1, "fas", "fa-user-plus"], [1, "alert", "alert-danger"], [1, "form-group"], [1, "form-label"], [1, "role-selector"], [1, "role-option", 3, "click"], [1, "fas", "fa-user"], [3, "ngSubmit", "formGroup"], [1, "grid-2"], [1, "input-icon-wrap"], [1, "fas", "fa-user", "input-icon"], ["type", "text", "formControlName", "name", "placeholder", "Your full name", 1, "form-control", "input-with-icon"], [1, "invalid-feedback"], [1, "fas", "fa-phone", "input-icon"], ["type", "tel", "formControlName", "phone", "placeholder", "01XXXXXXXXX", 1, "form-control", "input-with-icon"], [1, "fas", "fa-envelope", "input-icon"], ["type", "email", "formControlName", "email", "placeholder", "you@example.com", 1, "form-control", "input-with-icon"], [1, "fas", "fa-lock", "input-icon"], ["formControlName", "password", "placeholder", "Min. 6 characters", 1, "form-control", "input-with-icon", "input-with-right-icon", 3, "type"], ["type", "button", 1, "toggle-pass", 3, "click"], ["type", "submit", 1, "btn", "btn-primary", "btn-block", "btn-lg", 3, "disabled"], [1, "auth-footer"], ["routerLink", "/login"], [1, "fas", "fa-exclamation-circle"], [1, "fas", "fa-spinner", "fa-spin"]], template: function RegisterComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
    \u0275\u0275element(4, "i", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h1");
    \u0275\u0275text(6, "Create Account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Join HealthCare \u2014 it's free");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(9, RegisterComponent_Conditional_9_Template, 3, 1, "div", 5);
    \u0275\u0275elementStart(10, "div", 6)(11, "label", 7);
    \u0275\u0275text(12, "I am a\u2026");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 8)(14, "div", 9);
    \u0275\u0275listener("click", function RegisterComponent_Template_div_click_14_listener() {
      return ctx.selectRole("patient");
    });
    \u0275\u0275element(15, "i", 10);
    \u0275\u0275text(16, " Patient ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "form", 11);
    \u0275\u0275listener("ngSubmit", function RegisterComponent_Template_form_ngSubmit_17_listener() {
      return ctx.submit();
    });
    \u0275\u0275elementStart(18, "div", 12)(19, "div", 6)(20, "label", 7);
    \u0275\u0275text(21, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 13);
    \u0275\u0275element(23, "i", 14)(24, "input", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(25, RegisterComponent_Conditional_25_Template, 2, 0, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 6)(27, "label", 7);
    \u0275\u0275text(28, "Phone Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 13);
    \u0275\u0275element(30, "i", 17)(31, "input", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(32, RegisterComponent_Conditional_32_Template, 2, 0, "div", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 6)(34, "label", 7);
    \u0275\u0275text(35, "Email Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 13);
    \u0275\u0275element(37, "i", 19)(38, "input", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(39, RegisterComponent_Conditional_39_Template, 2, 0, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 6)(41, "label", 7);
    \u0275\u0275text(42, "Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "div", 13);
    \u0275\u0275element(44, "i", 21)(45, "input", 22);
    \u0275\u0275elementStart(46, "button", 23);
    \u0275\u0275listener("click", function RegisterComponent_Template_button_click_46_listener() {
      return ctx.showPassword = !ctx.showPassword;
    });
    \u0275\u0275element(47, "i");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(48, RegisterComponent_Conditional_48_Template, 2, 0, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "button", 24);
    \u0275\u0275conditionalCreate(50, RegisterComponent_Conditional_50_Template, 2, 0)(51, RegisterComponent_Conditional_51_Template, 2, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "div", 25);
    \u0275\u0275text(53, " Already have an account? ");
    \u0275\u0275elementStart(54, "a", 26);
    \u0275\u0275text(55, "Sign in");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx.error ? 9 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("selected", ctx.selectedRole === "patient");
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx.form);
    \u0275\u0275advance(7);
    \u0275\u0275classProp("is-invalid", ctx.f["name"].invalid && ctx.f["name"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.f["name"].invalid && ctx.f["name"].touched ? 25 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", ctx.f["phone"].invalid && ctx.f["phone"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.f["phone"].invalid && ctx.f["phone"].touched ? 32 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", ctx.f["email"].invalid && ctx.f["email"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.f["email"].invalid && ctx.f["email"].touched ? 39 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", ctx.f["password"].invalid && ctx.f["password"].touched);
    \u0275\u0275property("type", ctx.showPassword ? "text" : "password");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx.showPassword ? "fas fa-eye-slash" : "fas fa-eye");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.f["password"].invalid && ctx.f["password"].touched ? 48 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.loading ? 50 : 51);
  }
}, dependencies: [CommonModule, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: ['@charset "UTF-8";\n\n\n\n.auth-page[_ngcontent-%COMP%] {\n  min-height: calc(100vh - 68px);\n  background:\n    linear-gradient(\n      135deg,\n      #f0faf6 0%,\n      #e8f8f2 50%,\n      #f4f7f9 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 32px 16px;\n}\n.auth-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: var(--radius-xl);\n  box-shadow: var(--shadow-lg);\n  border: 1px solid var(--border);\n  padding: 40px;\n  width: 100%;\n  max-width: 520px;\n}\n.auth-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 28px;\n}\n.auth-header[_ngcontent-%COMP%]   .auth-logo[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px;\n  font-size: 1.6rem;\n  color: var(--primary-dark);\n}\n.auth-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 6px;\n}\n.auth-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--text-light);\n  font-size: 0.9rem;\n}\n.input-icon-wrap[_ngcontent-%COMP%] {\n  position: relative;\n}\n.input-icon-wrap[_ngcontent-%COMP%]   .input-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 14px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n  font-size: 0.85rem;\n  pointer-events: none;\n}\n.input-icon-wrap[_ngcontent-%COMP%]   .input-with-icon[_ngcontent-%COMP%] {\n  padding-left: 40px;\n}\n.input-icon-wrap[_ngcontent-%COMP%]   .input-with-right-icon[_ngcontent-%COMP%] {\n  padding-right: 42px;\n}\n.input-icon-wrap[_ngcontent-%COMP%]   .toggle-pass[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: var(--text-muted);\n  cursor: pointer;\n  font-size: 0.85rem;\n  padding: 4px;\n}\n.input-icon-wrap[_ngcontent-%COMP%]   .toggle-pass[_ngcontent-%COMP%]:hover {\n  color: var(--text);\n}\n.auth-footer[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 20px;\n  font-size: 0.875rem;\n  color: var(--text-light);\n}\n.auth-footer[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--primary-dark);\n  font-weight: 600;\n}\n.role-selector[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n  margin-bottom: 4px;\n}\n.role-selector[_ngcontent-%COMP%]   .role-option[_ngcontent-%COMP%] {\n  border: 2px solid var(--border);\n  border-radius: var(--radius);\n  padding: 12px;\n  cursor: pointer;\n  text-align: center;\n  transition: var(--transition);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.82rem;\n  font-weight: 500;\n  color: var(--text);\n}\n.role-selector[_ngcontent-%COMP%]   .role-option[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: var(--text-muted);\n}\n.role-selector[_ngcontent-%COMP%]   .role-option.selected[_ngcontent-%COMP%] {\n  border-color: var(--primary);\n  background: var(--primary-light);\n  color: var(--primary-dark);\n}\n.role-selector[_ngcontent-%COMP%]   .role-option.selected[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary-dark);\n}\n.role-selector[_ngcontent-%COMP%]   .role-option[_ngcontent-%COMP%]:hover:not(.selected) {\n  border-color: var(--primary-mid);\n  background: var(--bg);\n}\n.doctor-fields[_ngcontent-%COMP%] {\n  background: var(--primary-light);\n  border: 1px solid var(--primary-mid);\n  border-radius: var(--radius);\n  padding: 16px;\n  margin-bottom: 16px;\n}\n/*# sourceMappingURL=register.component.css.map */'] });
var RegisterComponent = _RegisterComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RegisterComponent, [{
    type: Component,
    args: [{ selector: "app-register", standalone: true, imports: [CommonModule, ReactiveFormsModule, RouterLink], template: `<div class="auth-page">
  <div class="auth-card" style="max-width:520px">
    <div class="auth-header">
      <div class="auth-logo"><i class="fas fa-user-plus"></i></div>
      <h1>Create Account</h1>
      <p>Join HealthCare \u2014 it's free</p>
    </div>

    @if (error) {
      <div class="alert alert-danger"><i class="fas fa-exclamation-circle"></i> {{ error }}</div>
    }

    <!-- Role Selector -->
    <div class="form-group">
      <label class="form-label">I am a\u2026</label>
      <div class="role-selector">
        <div class="role-option" [class.selected]="selectedRole==='patient'" (click)="selectRole('patient')">
          <i class="fas fa-user"></i> Patient
        </div>
        <!-- <div class="role-option" [class.selected]="selectedRole==='doctor'" (click)="selectRole('doctor')">
          <i class="fas fa-user-md"></i> Doctor
        </div> -->
      </div>
    </div>

    <form [formGroup]="form" (ngSubmit)="submit()">
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Full Name</label>
          <div class="input-icon-wrap">
            <i class="fas fa-user input-icon"></i>
            <input type="text" class="form-control input-with-icon" formControlName="name"
              placeholder="Your full name"
              [class.is-invalid]="f['name'].invalid && f['name'].touched">
          </div>
          @if (f['name'].invalid && f['name'].touched) {
            <div class="invalid-feedback">Name is required (min 2 chars).</div>
          }
        </div>

        <div class="form-group">
          <label class="form-label">Phone Number</label>
          <div class="input-icon-wrap">
            <i class="fas fa-phone input-icon"></i>
            <input type="tel" class="form-control input-with-icon" formControlName="phone"
              placeholder="01XXXXXXXXX"
              [class.is-invalid]="f['phone'].invalid && f['phone'].touched">
          </div>
          @if (f['phone'].invalid && f['phone'].touched) {
            <div class="invalid-feedback">Valid phone required (10-11 digits).</div>
          }
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Email Address</label>
        <div class="input-icon-wrap">
          <i class="fas fa-envelope input-icon"></i>
          <input type="email" class="form-control input-with-icon" formControlName="email"
            placeholder="you@example.com"
            [class.is-invalid]="f['email'].invalid && f['email'].touched">
        </div>
        @if (f['email'].invalid && f['email'].touched) {
          <div class="invalid-feedback">Valid email is required.</div>
        }
      </div>

      <div class="form-group">
        <label class="form-label">Password</label>
        <div class="input-icon-wrap">
          <i class="fas fa-lock input-icon"></i>
          <input [type]="showPassword ? 'text' : 'password'"
            class="form-control input-with-icon input-with-right-icon"
            formControlName="password" placeholder="Min. 6 characters"
            [class.is-invalid]="f['password'].invalid && f['password'].touched">
          <button type="button" class="toggle-pass" (click)="showPassword = !showPassword">
            <i [class]="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
          </button>
        </div>
        @if (f['password'].invalid && f['password'].touched) {
          <div class="invalid-feedback">Password must be at least 6 characters.</div>
        }
      </div>

      <!-- Doctor fields
      @if (selectedRole === 'doctor') {
        <div class="doctor-fields">
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Specialization</label>
              <select class="form-control" formControlName="specialization"
                [class.is-invalid]="f['specialization'].invalid && f['specialization'].touched">
                <option value="">Select specialization</option>
                <option>Cardiology</option>
                <option>Dermatology</option>
                <option>Neurology</option>
                <option>Orthopedics</option>
                <option>Pediatrics</option>
                <option>Ophthalmology</option>
                <option>General Practice</option>
                <option>Psychiatry</option>
              </select>
              @if (f['specialization'].invalid && f['specialization'].touched) {
                <div class="invalid-feedback">Specialization is required.</div>
              }
            </div>
            <div class="form-group">
              <label class="form-label">Years of Experience</label>
              <div class="input-icon-wrap">
                <i class="fas fa-briefcase input-icon"></i>
                <input type="number" class="form-control input-with-icon"
                  formControlName="experience" placeholder="e.g. 5" min="0"
                  [class.is-invalid]="f['experience'].invalid && f['experience'].touched">
              </div>
              @if (f['experience'].invalid && f['experience'].touched) {
                <div class="invalid-feedback">Experience is required.</div>
              }
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Bio <span class="text-muted fs-xs">(optional)</span></label>
            <textarea class="form-control" formControlName="bio"
              placeholder="Brief description about yourself..." rows="3"></textarea>
          </div>
        </div>
      } -->

      <button type="submit" class="btn btn-primary btn-block btn-lg" [disabled]="loading">
        @if (loading) { <i class="fas fa-spinner fa-spin"></i> Creating account... }
        @else { <i class="fas fa-user-plus"></i> Create Account }
      </button>
    </form>

    <div class="auth-footer">
      Already have an account? <a routerLink="/login">Sign in</a>
    </div>
  </div>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/auth/register/register.component.scss */\n.auth-page {\n  min-height: calc(100vh - 68px);\n  background:\n    linear-gradient(\n      135deg,\n      #f0faf6 0%,\n      #e8f8f2 50%,\n      #f4f7f9 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 32px 16px;\n}\n.auth-card {\n  background: #fff;\n  border-radius: var(--radius-xl);\n  box-shadow: var(--shadow-lg);\n  border: 1px solid var(--border);\n  padding: 40px;\n  width: 100%;\n  max-width: 520px;\n}\n.auth-header {\n  text-align: center;\n  margin-bottom: 28px;\n}\n.auth-header .auth-logo {\n  width: 64px;\n  height: 64px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px;\n  font-size: 1.6rem;\n  color: var(--primary-dark);\n}\n.auth-header h1 {\n  font-size: 1.6rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 6px;\n}\n.auth-header p {\n  color: var(--text-light);\n  font-size: 0.9rem;\n}\n.input-icon-wrap {\n  position: relative;\n}\n.input-icon-wrap .input-icon {\n  position: absolute;\n  left: 14px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n  font-size: 0.85rem;\n  pointer-events: none;\n}\n.input-icon-wrap .input-with-icon {\n  padding-left: 40px;\n}\n.input-icon-wrap .input-with-right-icon {\n  padding-right: 42px;\n}\n.input-icon-wrap .toggle-pass {\n  position: absolute;\n  right: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: var(--text-muted);\n  cursor: pointer;\n  font-size: 0.85rem;\n  padding: 4px;\n}\n.input-icon-wrap .toggle-pass:hover {\n  color: var(--text);\n}\n.auth-footer {\n  text-align: center;\n  margin-top: 20px;\n  font-size: 0.875rem;\n  color: var(--text-light);\n}\n.auth-footer a {\n  color: var(--primary-dark);\n  font-weight: 600;\n}\n.role-selector {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n  margin-bottom: 4px;\n}\n.role-selector .role-option {\n  border: 2px solid var(--border);\n  border-radius: var(--radius);\n  padding: 12px;\n  cursor: pointer;\n  text-align: center;\n  transition: var(--transition);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.82rem;\n  font-weight: 500;\n  color: var(--text);\n}\n.role-selector .role-option i {\n  font-size: 1.2rem;\n  color: var(--text-muted);\n}\n.role-selector .role-option.selected {\n  border-color: var(--primary);\n  background: var(--primary-light);\n  color: var(--primary-dark);\n}\n.role-selector .role-option.selected i {\n  color: var(--primary-dark);\n}\n.role-selector .role-option:hover:not(.selected) {\n  border-color: var(--primary-mid);\n  background: var(--bg);\n}\n.doctor-fields {\n  background: var(--primary-light);\n  border: 1px solid var(--primary-mid);\n  border-radius: var(--radius);\n  padding: 16px;\n  margin-bottom: 16px;\n}\n/*# sourceMappingURL=register.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegisterComponent, { className: "RegisterComponent", filePath: "src/app/features/auth/register/register.component.ts", lineNumber: 14 });
})();
export {
  RegisterComponent
};
//# sourceMappingURL=chunk-65RAZJQ2.js.map
