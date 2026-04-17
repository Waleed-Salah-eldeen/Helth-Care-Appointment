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

// src/app/features/auth/login/login.component.ts
function LoginComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "i", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.error);
  }
}
function LoginComponent_Conditional_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Email is required. ");
  }
}
function LoginComponent_Conditional_17_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Enter a valid email. ");
  }
}
function LoginComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275conditionalCreate(1, LoginComponent_Conditional_17_Conditional_1_Template, 1, 0)(2, LoginComponent_Conditional_17_Conditional_2_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r0.f["email"].errors == null ? null : ctx_r0.f["email"].errors["required"]) ? 1 : 2);
  }
}
function LoginComponent_Conditional_26_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Password is required. ");
  }
}
function LoginComponent_Conditional_26_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " At least 6 characters. ");
  }
}
function LoginComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275conditionalCreate(1, LoginComponent_Conditional_26_Conditional_1_Template, 1, 0)(2, LoginComponent_Conditional_26_Conditional_2_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r0.f["password"].errors == null ? null : ctx_r0.f["password"].errors["required"]) ? 1 : 2);
  }
}
function LoginComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 27);
    \u0275\u0275text(1, " Signing in... ");
  }
}
function LoginComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 28);
    \u0275\u0275text(1, " Sign In ");
  }
}
var _LoginComponent = class _LoginComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.authService = inject(AuthService);
    this.router = inject(Router);
    this.form = this.fb.group({
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(6)]]
    });
    this.loading = false;
    this.error = "";
    this.showPassword = false;
  }
  get f() {
    return this.form.controls;
  }
  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.error = "";
    const { email, password } = this.form.value;
    this.authService.login(email, password).subscribe({
      next: (user) => {
        this.loading = false;
        if (!user) {
          this.error = "Invalid email or password.";
          return;
        }
        switch (user.role) {
          case "admin":
            this.router.navigate(["/admin/dashboard"]);
            break;
          case "doctor":
            this.router.navigate(["/doctor/dashboard"]);
            break;
          case "patient":
            this.router.navigate(["/patient/dashboard"]);
            break;
        }
      },
      error: () => {
        this.loading = false;
        this.error = "Something went wrong. Please try again.";
      }
    });
  }
};
_LoginComponent.\u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LoginComponent)();
};
_LoginComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 62, vars: 13, consts: [[1, "auth-page"], [1, "auth-card"], [1, "auth-header"], [1, "auth-logo"], [1, "fas", "fa-heartbeat"], [1, "alert", "alert-danger"], [3, "ngSubmit", "formGroup"], [1, "form-group"], [1, "form-label"], [1, "input-icon-wrap"], [1, "fas", "fa-envelope", "input-icon"], ["type", "email", "formControlName", "email", "placeholder", "you@example.com", 1, "form-control", "input-with-icon"], [1, "invalid-feedback"], [1, "fas", "fa-lock", "input-icon"], ["formControlName", "password", "placeholder", "Your password", 1, "form-control", "input-with-icon", "input-with-right-icon", 3, "type"], ["type", "button", 1, "toggle-pass", 3, "click"], ["type", "submit", 1, "btn", "btn-primary", "btn-block", "btn-lg", 3, "disabled"], [1, "auth-footer"], ["routerLink", "/register"], [1, "demo-box"], [1, "demo-title"], [1, "fas", "fa-info-circle"], [1, "demo-row"], [1, "badge", "badge-admin"], [1, "badge", "badge-doctor"], [1, "badge", "badge-patient"], [1, "fas", "fa-exclamation-circle"], [1, "fas", "fa-spinner", "fa-spin"], [1, "fas", "fa-sign-in-alt"]], template: function LoginComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
    \u0275\u0275element(4, "i", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h1");
    \u0275\u0275text(6, "Welcome Back");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Sign in to your HealthCare account");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(9, LoginComponent_Conditional_9_Template, 3, 1, "div", 5);
    \u0275\u0275elementStart(10, "form", 6);
    \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_10_listener() {
      return ctx.submit();
    });
    \u0275\u0275elementStart(11, "div", 7)(12, "label", 8);
    \u0275\u0275text(13, "Email Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 9);
    \u0275\u0275element(15, "i", 10)(16, "input", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(17, LoginComponent_Conditional_17_Template, 3, 1, "div", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 7)(19, "label", 8);
    \u0275\u0275text(20, "Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 9);
    \u0275\u0275element(22, "i", 13)(23, "input", 14);
    \u0275\u0275elementStart(24, "button", 15);
    \u0275\u0275listener("click", function LoginComponent_Template_button_click_24_listener() {
      return ctx.showPassword = !ctx.showPassword;
    });
    \u0275\u0275element(25, "i");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(26, LoginComponent_Conditional_26_Template, 3, 1, "div", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "button", 16);
    \u0275\u0275conditionalCreate(28, LoginComponent_Conditional_28_Template, 2, 0)(29, LoginComponent_Conditional_29_Template, 2, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 17);
    \u0275\u0275text(31, " Don't have an account? ");
    \u0275\u0275elementStart(32, "a", 18);
    \u0275\u0275text(33, "Register now");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 19)(35, "p", 20);
    \u0275\u0275element(36, "i", 21);
    \u0275\u0275text(37, " Demo Credentials");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 22)(39, "span", 23);
    \u0275\u0275text(40, "Admin");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "code");
    \u0275\u0275text(42, "admin@health.com");
    \u0275\u0275elementEnd();
    \u0275\u0275text(43, " / ");
    \u0275\u0275elementStart(44, "code");
    \u0275\u0275text(45, "admin123");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 22)(47, "span", 24);
    \u0275\u0275text(48, "Doctor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "code");
    \u0275\u0275text(50, "ahmed@health.com");
    \u0275\u0275elementEnd();
    \u0275\u0275text(51, " / ");
    \u0275\u0275elementStart(52, "code");
    \u0275\u0275text(53, "doctor123");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "div", 22)(55, "span", 25);
    \u0275\u0275text(56, "Patient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "code");
    \u0275\u0275text(58, "mohamed@patient.com");
    \u0275\u0275elementEnd();
    \u0275\u0275text(59, " / ");
    \u0275\u0275elementStart(60, "code");
    \u0275\u0275text(61, "patient123");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx.error ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx.form);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", ctx.f["email"].invalid && ctx.f["email"].touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.f["email"].invalid && ctx.f["email"].touched ? 17 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", ctx.f["password"].invalid && ctx.f["password"].touched);
    \u0275\u0275property("type", ctx.showPassword ? "text" : "password");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx.showPassword ? "fas fa-eye-slash" : "fas fa-eye");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.f["password"].invalid && ctx.f["password"].touched ? 26 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.loading ? 28 : 29);
  }
}, dependencies: [CommonModule, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: ["\n\n.auth-page[_ngcontent-%COMP%] {\n  min-height: calc(100vh - 68px);\n  background:\n    linear-gradient(\n      135deg,\n      #f0faf6 0%,\n      #e8f8f2 50%,\n      #f4f7f9 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 32px 16px;\n}\n.auth-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: var(--radius-xl);\n  box-shadow: var(--shadow-lg);\n  border: 1px solid var(--border);\n  padding: 40px;\n  width: 100%;\n  max-width: 460px;\n}\n.auth-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 28px;\n}\n.auth-header[_ngcontent-%COMP%]   .auth-logo[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px;\n  font-size: 1.6rem;\n  color: var(--primary-dark);\n}\n.auth-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 6px;\n}\n.auth-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--text-light);\n  font-size: 0.9rem;\n}\n.input-icon-wrap[_ngcontent-%COMP%] {\n  position: relative;\n}\n.input-icon-wrap[_ngcontent-%COMP%]   .input-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 14px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n  font-size: 0.85rem;\n  pointer-events: none;\n}\n.input-icon-wrap[_ngcontent-%COMP%]   .input-with-icon[_ngcontent-%COMP%] {\n  padding-left: 40px;\n}\n.input-icon-wrap[_ngcontent-%COMP%]   .input-with-right-icon[_ngcontent-%COMP%] {\n  padding-right: 42px;\n}\n.input-icon-wrap[_ngcontent-%COMP%]   .toggle-pass[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: var(--text-muted);\n  cursor: pointer;\n  font-size: 0.85rem;\n  padding: 4px;\n}\n.input-icon-wrap[_ngcontent-%COMP%]   .toggle-pass[_ngcontent-%COMP%]:hover {\n  color: var(--text);\n}\n.auth-footer[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 20px;\n  font-size: 0.875rem;\n  color: var(--text-light);\n}\n.auth-footer[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--primary-dark);\n  font-weight: 600;\n}\n.demo-box[_ngcontent-%COMP%] {\n  margin-top: 24px;\n  background: var(--primary-light);\n  border: 1px solid var(--primary-mid);\n  border-radius: var(--radius);\n  padding: 14px 16px;\n}\n.demo-box[_ngcontent-%COMP%]   .demo-title[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: var(--primary-dark);\n  margin-bottom: 10px;\n}\n.demo-box[_ngcontent-%COMP%]   .demo-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n}\n.demo-box[_ngcontent-%COMP%]   .demo-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 6px;\n  font-size: 0.78rem;\n  flex-wrap: wrap;\n}\n.demo-box[_ngcontent-%COMP%]   .demo-row[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  background: rgba(0, 0, 0, 0.06);\n  padding: 2px 6px;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  color: var(--text-dark);\n}\n.role-selector[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n  margin-bottom: 4px;\n}\n.role-selector[_ngcontent-%COMP%]   .role-option[_ngcontent-%COMP%] {\n  border: 2px solid var(--border);\n  border-radius: var(--radius);\n  padding: 12px;\n  cursor: pointer;\n  text-align: center;\n  transition: var(--transition);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.82rem;\n  font-weight: 500;\n  color: var(--text);\n}\n.role-selector[_ngcontent-%COMP%]   .role-option[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: var(--text-muted);\n}\n.role-selector[_ngcontent-%COMP%]   .role-option.selected[_ngcontent-%COMP%] {\n  border-color: var(--primary);\n  background: var(--primary-light);\n  color: var(--primary-dark);\n}\n.role-selector[_ngcontent-%COMP%]   .role-option.selected[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary-dark);\n}\n.role-selector[_ngcontent-%COMP%]   .role-option[_ngcontent-%COMP%]:hover:not(.selected) {\n  border-color: var(--primary-mid);\n  background: var(--bg);\n}\n/*# sourceMappingURL=login.component.css.map */"] });
var LoginComponent = _LoginComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ selector: "app-login", standalone: true, imports: [CommonModule, ReactiveFormsModule, RouterLink], template: `<div class="auth-page">
  <div class="auth-card">
    <!-- Header -->
    <div class="auth-header">
      <div class="auth-logo"><i class="fas fa-heartbeat"></i></div>
      <h1>Welcome Back</h1>
      <p>Sign in to your HealthCare account</p>
    </div>

    <!-- Error -->
    @if (error) {
      <div class="alert alert-danger"><i class="fas fa-exclamation-circle"></i> {{ error }}</div>
    }

    <!-- Form -->
    <form [formGroup]="form" (ngSubmit)="submit()">
      <div class="form-group">
        <label class="form-label">Email Address</label>
        <div class="input-icon-wrap">
          <i class="fas fa-envelope input-icon"></i>
          <input type="email" class="form-control input-with-icon"
            formControlName="email" placeholder="you@example.com"
            [class.is-invalid]="f['email'].invalid && f['email'].touched">
        </div>
        @if (f['email'].invalid && f['email'].touched) {
          <div class="invalid-feedback">
            @if (f['email'].errors?.['required']) { Email is required. }
            @else { Enter a valid email. }
          </div>
        }
      </div>

      <div class="form-group">
        <label class="form-label">Password</label>
        <div class="input-icon-wrap">
          <i class="fas fa-lock input-icon"></i>
          <input [type]="showPassword ? 'text' : 'password'"
            class="form-control input-with-icon input-with-right-icon"
            formControlName="password" placeholder="Your password"
            [class.is-invalid]="f['password'].invalid && f['password'].touched">
          <button type="button" class="toggle-pass" (click)="showPassword = !showPassword">
            <i [class]="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
          </button>
        </div>
        @if (f['password'].invalid && f['password'].touched) {
          <div class="invalid-feedback">
            @if (f['password'].errors?.['required']) { Password is required. }
            @else { At least 6 characters. }
          </div>
        }
      </div>

      <button type="submit" class="btn btn-primary btn-block btn-lg" [disabled]="loading">
        @if (loading) { <i class="fas fa-spinner fa-spin"></i> Signing in... }
        @else { <i class="fas fa-sign-in-alt"></i> Sign In }
      </button>
    </form>

    <div class="auth-footer">
      Don't have an account? <a routerLink="/register">Register now</a>
    </div>

    <!-- Demo Credentials -->
    <div class="demo-box">
      <p class="demo-title"><i class="fas fa-info-circle"></i> Demo Credentials</p>
      <div class="demo-row"><span class="badge badge-admin">Admin</span> <code>admin&#64;health.com</code> / <code>admin123</code></div>
      <div class="demo-row"><span class="badge badge-doctor">Doctor</span> <code>ahmed&#64;health.com</code> / <code>doctor123</code></div>
      <div class="demo-row"><span class="badge badge-patient">Patient</span> <code>mohamed&#64;patient.com</code> / <code>patient123</code></div>
    </div>
  </div>
</div>
`, styles: ["/* src/app/features/auth/login/login.component.scss */\n.auth-page {\n  min-height: calc(100vh - 68px);\n  background:\n    linear-gradient(\n      135deg,\n      #f0faf6 0%,\n      #e8f8f2 50%,\n      #f4f7f9 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 32px 16px;\n}\n.auth-card {\n  background: #fff;\n  border-radius: var(--radius-xl);\n  box-shadow: var(--shadow-lg);\n  border: 1px solid var(--border);\n  padding: 40px;\n  width: 100%;\n  max-width: 460px;\n}\n.auth-header {\n  text-align: center;\n  margin-bottom: 28px;\n}\n.auth-header .auth-logo {\n  width: 64px;\n  height: 64px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px;\n  font-size: 1.6rem;\n  color: var(--primary-dark);\n}\n.auth-header h1 {\n  font-size: 1.6rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 6px;\n}\n.auth-header p {\n  color: var(--text-light);\n  font-size: 0.9rem;\n}\n.input-icon-wrap {\n  position: relative;\n}\n.input-icon-wrap .input-icon {\n  position: absolute;\n  left: 14px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n  font-size: 0.85rem;\n  pointer-events: none;\n}\n.input-icon-wrap .input-with-icon {\n  padding-left: 40px;\n}\n.input-icon-wrap .input-with-right-icon {\n  padding-right: 42px;\n}\n.input-icon-wrap .toggle-pass {\n  position: absolute;\n  right: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: var(--text-muted);\n  cursor: pointer;\n  font-size: 0.85rem;\n  padding: 4px;\n}\n.input-icon-wrap .toggle-pass:hover {\n  color: var(--text);\n}\n.auth-footer {\n  text-align: center;\n  margin-top: 20px;\n  font-size: 0.875rem;\n  color: var(--text-light);\n}\n.auth-footer a {\n  color: var(--primary-dark);\n  font-weight: 600;\n}\n.demo-box {\n  margin-top: 24px;\n  background: var(--primary-light);\n  border: 1px solid var(--primary-mid);\n  border-radius: var(--radius);\n  padding: 14px 16px;\n}\n.demo-box .demo-title {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: var(--primary-dark);\n  margin-bottom: 10px;\n}\n.demo-box .demo-title i {\n  margin-right: 4px;\n}\n.demo-box .demo-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 6px;\n  font-size: 0.78rem;\n  flex-wrap: wrap;\n}\n.demo-box .demo-row code {\n  background: rgba(0, 0, 0, 0.06);\n  padding: 2px 6px;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  color: var(--text-dark);\n}\n.role-selector {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n  margin-bottom: 4px;\n}\n.role-selector .role-option {\n  border: 2px solid var(--border);\n  border-radius: var(--radius);\n  padding: 12px;\n  cursor: pointer;\n  text-align: center;\n  transition: var(--transition);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.82rem;\n  font-weight: 500;\n  color: var(--text);\n}\n.role-selector .role-option i {\n  font-size: 1.2rem;\n  color: var(--text-muted);\n}\n.role-selector .role-option.selected {\n  border-color: var(--primary);\n  background: var(--primary-light);\n  color: var(--primary-dark);\n}\n.role-selector .role-option.selected i {\n  color: var(--primary-dark);\n}\n.role-selector .role-option:hover:not(.selected) {\n  border-color: var(--primary-mid);\n  background: var(--bg);\n}\n/*# sourceMappingURL=login.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/app/features/auth/login/login.component.ts", lineNumber: 14 });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-ZSUD2LIN.js.map
