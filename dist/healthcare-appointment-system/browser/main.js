import {
  AuthService
} from "./chunk-TLX7J4WM.js";
import "./chunk-63O4K7RH.js";
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  bootstrapApplication,
  provideRouter
} from "./chunk-SRPEBT2G.js";
import {
  CommonModule,
  Component,
  NgClass,
  catchError,
  inject,
  provideHttpClient,
  provideZoneChangeDetection,
  setClassMetadata,
  throwError,
  withInterceptors,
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
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction3,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-4LHLV3GG.js";

// src/app/core/guards/auth.guard.ts
var authGuard = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isLoggedIn()) {
    return true;
  }
  router.navigate(["/login"], { queryParams: { returnUrl: state.url } });
  return false;
};

// src/app/core/guards/role.guard.ts
var roleGuard = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (!authService.isLoggedIn()) {
    router.navigate(["/login"]);
    return false;
  }
  const allowedRoles = getRolesFromRoute(route);
  if (allowedRoles.length === 0) {
    return true;
  }
  const userRole = authService.getUserRole();
  if (userRole && allowedRoles.includes(userRole)) {
    return true;
  }
  router.navigate(["/not-found"]);
  return false;
};
function getRolesFromRoute(route) {
  let current = route;
  while (current) {
    const roles = current.data?.["roles"] || [];
    if (roles.length > 0)
      return roles;
    current = current.parent;
  }
  return [];
}

// src/app/app.routes.ts
var routes = [
  {
    path: "",
    loadComponent: () => import("./chunk-IILTBDCQ.js").then((m) => m.HomeComponent)
  },
  {
    path: "login",
    loadComponent: () => import("./chunk-ZSUD2LIN.js").then((m) => m.LoginComponent)
  },
  {
    path: "register",
    loadComponent: () => import("./chunk-65RAZJQ2.js").then((m) => m.RegisterComponent)
  },
  {
    path: "doctors",
    loadComponent: () => import("./chunk-HBDL4AF5.js").then((m) => m.DoctorListComponent)
  },
  {
    path: "doctors/:id",
    loadComponent: () => import("./chunk-AQLHDOWU.js").then((m) => m.DoctorDetailComponent)
  },
  {
    path: "patient",
    canActivate: [authGuard, roleGuard],
    canActivateChild: [authGuard, roleGuard],
    data: { roles: ["patient"] },
    children: [
      {
        path: "dashboard",
        loadComponent: () => import("./chunk-34DNZVSJ.js").then((m) => m.PatientDashboardComponent)
      },
      {
        path: "appointments",
        loadComponent: () => import("./chunk-26MBAKGP.js").then((m) => m.PatientAppointmentsComponent)
      },
      {
        path: "records",
        loadComponent: () => import("./chunk-FBAUPBQE.js").then((m) => m.MedicalRecordsComponent)
      },
      {
        path: "profile",
        loadComponent: () => import("./chunk-QB566I65.js").then((m) => m.PatientProfileComponent)
      },
      { path: "", redirectTo: "dashboard", pathMatch: "full" }
    ]
  },
  {
    path: "doctor",
    canActivate: [authGuard, roleGuard],
    canActivateChild: [authGuard, roleGuard],
    data: { roles: ["doctor"] },
    children: [
      {
        path: "dashboard",
        loadComponent: () => import("./chunk-DLZR346C.js").then((m) => m.DoctorDashboardComponent)
      },
      {
        path: "appointments",
        loadComponent: () => import("./chunk-7VQAQZL4.js").then((m) => m.DoctorAppointmentsComponent)
      },
      {
        path: "patients/:id",
        loadComponent: () => import("./chunk-KIWLUECY.js").then((m) => m.PatientHistoryComponent)
      },
      {
        path: "prescriptions",
        loadComponent: () => import("./chunk-AXFUDLOL.js").then((m) => m.DoctorPrescriptionsComponent)
      },
      {
        path: "profile",
        loadComponent: () => import("./chunk-Q3V3VKNS.js").then((m) => m.DoctorProfileComponent)
      },
      { path: "", redirectTo: "dashboard", pathMatch: "full" }
    ]
  },
  {
    path: "admin",
    canActivate: [authGuard, roleGuard],
    canActivateChild: [authGuard, roleGuard],
    data: { roles: ["admin"] },
    children: [
      {
        path: "dashboard",
        loadComponent: () => import("./chunk-SX3SKU5L.js").then((m) => m.AdminDashboardComponent)
      },
      {
        path: "doctors",
        loadComponent: () => import("./chunk-A5PO3VFR.js").then((m) => m.ManageDoctorsComponent)
      },
      {
        path: "patients",
        loadComponent: () => import("./chunk-UG6JVARA.js").then((m) => m.ManagePatientsComponent)
      },
      {
        path: "appointments",
        loadComponent: () => import("./chunk-EUTNYQYJ.js").then((m) => m.ManageAppointmentsComponent)
      },
      { path: "", redirectTo: "dashboard", pathMatch: "full" }
    ]
  },
  {
    path: "not-found",
    loadComponent: () => import("./chunk-BYCLKAUE.js").then((m) => m.NotFoundComponent)
  },
  { path: "**", redirectTo: "not-found" }
];

// src/app/core/interceptors/auth.interceptor.ts
var authInterceptor = (req, next) => {
  const router = inject(Router);
  const token = localStorage.getItem("token");
  const cloned = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
  return next(cloned).pipe(catchError((error) => {
    if (error.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("currentUser");
      router.navigate(["/login"]);
    }
    return throwError(() => error);
  }));
};

// src/app/app.config.ts
var appConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};

// src/app/shared/components/navbar/navbar.component.ts
var _c0 = () => ({ exact: true });
var _c1 = (a0, a1, a2) => ({ "badge-doctor": a0, "badge-patient": a1, "badge-admin": a2 });
function NavbarComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 9);
    \u0275\u0275text(1, "Dashboard");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", ctx_r0.getDashboardRoute());
  }
}
function NavbarComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 14);
    \u0275\u0275text(1, "Login");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "a", 15);
    \u0275\u0275text(3, "Register");
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 16);
    \u0275\u0275element(2, "i", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 18)(4, "span", 19);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 20);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 21);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_15_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.logout());
    });
    \u0275\u0275element(9, "i", 22);
    \u0275\u0275text(10, " Logout ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.currentUser == null ? null : ctx_r0.currentUser.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(3, _c1, ctx_r0.role === "doctor", ctx_r0.role === "patient", ctx_r0.role === "admin"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.role);
  }
}
function NavbarComponent_Conditional_20_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 27);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_20_Conditional_7_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.closeMenu());
    });
    \u0275\u0275element(1, "i", 28);
    \u0275\u0275text(2, " Dashboard ");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "div", 29);
    \u0275\u0275elementStart(4, "div", 30)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 31);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 32);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_20_Conditional_7_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.logout());
    });
    \u0275\u0275element(10, "i", 22);
    \u0275\u0275text(11, " Logout ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", ctx_r0.getDashboardRoute());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.currentUser == null ? null : ctx_r0.currentUser.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.currentUser == null ? null : ctx_r0.currentUser.email);
  }
}
function NavbarComponent_Conditional_20_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275element(0, "div", 29);
    \u0275\u0275elementStart(1, "a", 33);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_20_Conditional_8_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.closeMenu());
    });
    \u0275\u0275text(2, "Login");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 34);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_20_Conditional_8_Template_a_click_3_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.closeMenu());
    });
    \u0275\u0275text(4, "Register");
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "a", 23);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_20_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeMenu());
    });
    \u0275\u0275element(2, "i", 24);
    \u0275\u0275text(3, " Home ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a", 25);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_20_Template_a_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeMenu());
    });
    \u0275\u0275element(5, "i", 26);
    \u0275\u0275text(6, " Doctors ");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, NavbarComponent_Conditional_20_Conditional_7_Template, 12, 3)(8, NavbarComponent_Conditional_20_Conditional_8_Template, 5, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r0.isLoggedIn ? 7 : 8);
  }
}
var _NavbarComponent = class _NavbarComponent {
  constructor() {
    this.authService = inject(AuthService);
    this.currentUser = null;
    this.menuOpen = false;
  }
  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
  }
  get isLoggedIn() {
    return this.authService.isLoggedIn();
  }
  get role() {
    return this.authService.getUserRole();
  }
  getDashboardRoute() {
    switch (this.role) {
      case "admin":
        return "/admin/dashboard";
      case "doctor":
        return "/doctor/dashboard";
      case "patient":
        return "/patient/dashboard";
      default:
        return "/";
    }
  }
  logout() {
    this.authService.logout();
    this.menuOpen = false;
  }
  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
  closeMenu() {
    this.menuOpen = false;
  }
};
_NavbarComponent.\u0275fac = function NavbarComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _NavbarComponent)();
};
_NavbarComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NavbarComponent, selectors: [["app-navbar"]], decls: 21, vars: 7, consts: [[1, "navbar"], [1, "nav-container"], ["routerLink", "/", 1, "nav-brand", 3, "click"], [1, "brand-icon"], [1, "fas", "fa-heartbeat"], [1, "brand-text"], [1, "nav-links"], ["routerLink", "/", "routerLinkActive", "active", 1, "nav-link", 3, "routerLinkActiveOptions"], ["routerLink", "/doctors", "routerLinkActive", "active", 1, "nav-link"], ["routerLinkActive", "active", 1, "nav-link", 3, "routerLink"], [1, "nav-actions"], [1, "user-menu"], [1, "hamburger", 3, "click"], [1, "mobile-menu"], ["routerLink", "/login", 1, "btn", "btn-outline-primary", "btn-sm"], ["routerLink", "/register", 1, "btn", "btn-primary", "btn-sm"], [1, "user-avatar"], [1, "fas", "fa-user-circle"], [1, "user-info"], [1, "user-name"], [1, "user-role", "badge", 3, "ngClass"], [1, "btn", "btn-sm", "btn-outline-danger", 3, "click"], [1, "fas", "fa-sign-out-alt"], ["routerLink", "/", 1, "mobile-link", 3, "click"], [1, "fas", "fa-home"], ["routerLink", "/doctors", 1, "mobile-link", 3, "click"], [1, "fas", "fa-user-md"], [1, "mobile-link", 3, "click", "routerLink"], [1, "fas", "fa-tachometer-alt"], [1, "mobile-divider"], [1, "mobile-user"], [1, "text-muted", "fs-sm"], [1, "btn", "btn-outline-danger", "btn-sm", "btn-block", 3, "click"], ["routerLink", "/login", 1, "btn", "btn-outline-primary", "btn-block", 3, "click"], ["routerLink", "/register", 1, "btn", "btn-primary", "btn-block", "mt-2", 3, "click"]], template: function NavbarComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "nav", 0)(1, "div", 1)(2, "a", 2);
    \u0275\u0275listener("click", function NavbarComponent_Template_a_click_2_listener() {
      return ctx.closeMenu();
    });
    \u0275\u0275elementStart(3, "div", 3);
    \u0275\u0275element(4, "i", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 5);
    \u0275\u0275text(6, "HealthCare");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 6)(8, "a", 7);
    \u0275\u0275text(9, "Home");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "a", 8);
    \u0275\u0275text(11, "Doctors");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, NavbarComponent_Conditional_12_Template, 2, 1, "a", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 10);
    \u0275\u0275conditionalCreate(14, NavbarComponent_Conditional_14_Template, 4, 0)(15, NavbarComponent_Conditional_15_Template, 11, 7, "div", 11);
    \u0275\u0275elementStart(16, "button", 12);
    \u0275\u0275listener("click", function NavbarComponent_Template_button_click_16_listener() {
      return ctx.toggleMenu();
    });
    \u0275\u0275element(17, "span")(18, "span")(19, "span");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(20, NavbarComponent_Conditional_20_Template, 9, 1, "div", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275property("routerLinkActiveOptions", \u0275\u0275pureFunction0(6, _c0));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx.isLoggedIn ? 12 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx.isLoggedIn ? 14 : 15);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("open", ctx.menuOpen);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx.menuOpen ? 20 : -1);
  }
}, dependencies: [CommonModule, NgClass, RouterLink, RouterLinkActive], styles: ["\n\n.navbar[_ngcontent-%COMP%] {\n  background: #fff;\n  border-bottom: 1px solid var(--border);\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);\n  position: sticky;\n  top: 0;\n  z-index: 1000;\n}\n.nav-container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 20px;\n  height: 68px;\n  display: flex;\n  align-items: center;\n  gap: 24px;\n}\n.nav-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  text-decoration: none;\n  flex-shrink: 0;\n}\n.nav-brand[_ngcontent-%COMP%]   .brand-icon[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--primary-dark));\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  font-size: 1rem;\n}\n.nav-brand[_ngcontent-%COMP%]   .brand-text[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.nav-links[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex: 1;\n}\n.nav-links[_ngcontent-%COMP%]   .nav-link[_ngcontent-%COMP%] {\n  padding: 7px 14px;\n  border-radius: var(--radius);\n  color: var(--text);\n  font-size: 0.9rem;\n  font-weight: 500;\n  transition: var(--transition);\n  text-decoration: none;\n}\n.nav-links[_ngcontent-%COMP%]   .nav-link[_ngcontent-%COMP%]:hover, \n.nav-links[_ngcontent-%COMP%]   .nav-link.active[_ngcontent-%COMP%] {\n  background: var(--primary-light);\n  color: var(--primary-dark);\n}\n.nav-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-left: auto;\n}\n.user-menu[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.user-menu[_ngcontent-%COMP%]   .user-avatar[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  color: var(--primary);\n}\n.user-menu[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n}\n.user-menu[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%]   .user-name[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  white-space: nowrap;\n}\n.user-menu[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%]   .user-role[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n}\n.hamburger[_ngcontent-%COMP%] {\n  display: none;\n  flex-direction: column;\n  gap: 5px;\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 4px;\n}\n.hamburger[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  width: 22px;\n  height: 2px;\n  background: var(--text-dark);\n  border-radius: 2px;\n  transition: var(--transition);\n}\n.hamburger.open[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(1) {\n  transform: rotate(45deg) translate(5px, 5px);\n}\n.hamburger.open[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(2) {\n  opacity: 0;\n}\n.hamburger.open[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(3) {\n  transform: rotate(-45deg) translate(5px, -5px);\n}\n.mobile-menu[_ngcontent-%COMP%] {\n  padding: 16px 20px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  background: #fff;\n}\n.mobile-link[_ngcontent-%COMP%] {\n  padding: 10px 14px;\n  border-radius: var(--radius);\n  color: var(--text);\n  font-size: 0.9rem;\n  font-weight: 500;\n  text-decoration: none;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  transition: var(--transition);\n}\n.mobile-link[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  width: 16px;\n  color: var(--primary-dark);\n}\n.mobile-link[_ngcontent-%COMP%]:hover {\n  background: var(--primary-light);\n  color: var(--primary-dark);\n}\n.mobile-divider[_ngcontent-%COMP%] {\n  height: 1px;\n  background: var(--border);\n  margin: 4px 0;\n}\n.mobile-user[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  padding: 8px 14px;\n  gap: 2px;\n}\n@media (max-width: 768px) {\n  .nav-links[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .user-menu[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%], \n   .user-menu[_ngcontent-%COMP%]   .user-avatar[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .hamburger[_ngcontent-%COMP%] {\n    display: flex;\n  }\n  .nav-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .hamburger[_ngcontent-%COMP%] {\n    display: flex !important;\n  }\n}\n@media (min-width: 769px) {\n  .mobile-menu[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=navbar.component.css.map */"] });
var NavbarComponent = _NavbarComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NavbarComponent, [{
    type: Component,
    args: [{ selector: "app-navbar", standalone: true, imports: [CommonModule, RouterLink, RouterLinkActive], template: `<nav class="navbar">
  <div class="nav-container">
    <!-- Logo -->
    <a routerLink="/" class="nav-brand" (click)="closeMenu()">
      <div class="brand-icon"><i class="fas fa-heartbeat"></i></div>
      <span class="brand-text">HealthCare</span>
    </a>

    <!-- Desktop Links -->
    <div class="nav-links">
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" class="nav-link">Home</a>
      <a routerLink="/doctors" routerLinkActive="active" class="nav-link">Doctors</a>

      @if (isLoggedIn) {
        <a [routerLink]="getDashboardRoute()" routerLinkActive="active" class="nav-link">Dashboard</a>
      }
    </div>

    <!-- Right side -->
    <div class="nav-actions">
      @if (!isLoggedIn) {
        <a routerLink="/login" class="btn btn-outline-primary btn-sm">Login</a>
        <a routerLink="/register" class="btn btn-primary btn-sm">Register</a>
      } @else {
        <div class="user-menu">
          <div class="user-avatar">
            <i class="fas fa-user-circle"></i>
          </div>
          <div class="user-info">
            <span class="user-name">{{ currentUser?.name }}</span>
            <span class="user-role badge" [ngClass]="{
              'badge-doctor': role === 'doctor',
              'badge-patient': role === 'patient',
              'badge-admin': role === 'admin'
            }">{{ role }}</span>
          </div>
          <button class="btn btn-sm btn-outline-danger" (click)="logout()">
            <i class="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      }

      <!-- Hamburger -->
      <button class="hamburger" (click)="toggleMenu()" [class.open]="menuOpen">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>

  <!-- Mobile Menu -->
  @if (menuOpen) {
    <div class="mobile-menu">
      <a routerLink="/" (click)="closeMenu()" class="mobile-link">
        <i class="fas fa-home"></i> Home
      </a>
      <a routerLink="/doctors" (click)="closeMenu()" class="mobile-link">
        <i class="fas fa-user-md"></i> Doctors
      </a>
      @if (isLoggedIn) {
        <a [routerLink]="getDashboardRoute()" (click)="closeMenu()" class="mobile-link">
          <i class="fas fa-tachometer-alt"></i> Dashboard
        </a>
        <div class="mobile-divider"></div>
        <div class="mobile-user">
          <strong>{{ currentUser?.name }}</strong>
          <span class="text-muted fs-sm">{{ currentUser?.email }}</span>
        </div>
        <button class="btn btn-outline-danger btn-sm btn-block" (click)="logout()">
          <i class="fas fa-sign-out-alt"></i> Logout
        </button>
      } @else {
        <div class="mobile-divider"></div>
        <a routerLink="/login" (click)="closeMenu()" class="btn btn-outline-primary btn-block">Login</a>
        <a routerLink="/register" (click)="closeMenu()" class="btn btn-primary btn-block mt-2">Register</a>
      }
    </div>
  }
</nav>
`, styles: ["/* src/app/shared/components/navbar/navbar.component.scss */\n.navbar {\n  background: #fff;\n  border-bottom: 1px solid var(--border);\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);\n  position: sticky;\n  top: 0;\n  z-index: 1000;\n}\n.nav-container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 20px;\n  height: 68px;\n  display: flex;\n  align-items: center;\n  gap: 24px;\n}\n.nav-brand {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  text-decoration: none;\n  flex-shrink: 0;\n}\n.nav-brand .brand-icon {\n  width: 38px;\n  height: 38px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--primary-dark));\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  font-size: 1rem;\n}\n.nav-brand .brand-text {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.nav-links {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex: 1;\n}\n.nav-links .nav-link {\n  padding: 7px 14px;\n  border-radius: var(--radius);\n  color: var(--text);\n  font-size: 0.9rem;\n  font-weight: 500;\n  transition: var(--transition);\n  text-decoration: none;\n}\n.nav-links .nav-link:hover,\n.nav-links .nav-link.active {\n  background: var(--primary-light);\n  color: var(--primary-dark);\n}\n.nav-actions {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-left: auto;\n}\n.user-menu {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.user-menu .user-avatar {\n  font-size: 1.8rem;\n  color: var(--primary);\n}\n.user-menu .user-info {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n}\n.user-menu .user-info .user-name {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  white-space: nowrap;\n}\n.user-menu .user-info .user-role {\n  font-size: 0.68rem;\n}\n.hamburger {\n  display: none;\n  flex-direction: column;\n  gap: 5px;\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 4px;\n}\n.hamburger span {\n  display: block;\n  width: 22px;\n  height: 2px;\n  background: var(--text-dark);\n  border-radius: 2px;\n  transition: var(--transition);\n}\n.hamburger.open span:nth-child(1) {\n  transform: rotate(45deg) translate(5px, 5px);\n}\n.hamburger.open span:nth-child(2) {\n  opacity: 0;\n}\n.hamburger.open span:nth-child(3) {\n  transform: rotate(-45deg) translate(5px, -5px);\n}\n.mobile-menu {\n  padding: 16px 20px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  background: #fff;\n}\n.mobile-link {\n  padding: 10px 14px;\n  border-radius: var(--radius);\n  color: var(--text);\n  font-size: 0.9rem;\n  font-weight: 500;\n  text-decoration: none;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  transition: var(--transition);\n}\n.mobile-link i {\n  width: 16px;\n  color: var(--primary-dark);\n}\n.mobile-link:hover {\n  background: var(--primary-light);\n  color: var(--primary-dark);\n}\n.mobile-divider {\n  height: 1px;\n  background: var(--border);\n  margin: 4px 0;\n}\n.mobile-user {\n  display: flex;\n  flex-direction: column;\n  padding: 8px 14px;\n  gap: 2px;\n}\n@media (max-width: 768px) {\n  .nav-links {\n    display: none;\n  }\n  .user-menu .user-info,\n  .user-menu .user-avatar {\n    display: none;\n  }\n  .hamburger {\n    display: flex;\n  }\n  .nav-actions .btn {\n    display: none;\n  }\n  .hamburger {\n    display: flex !important;\n  }\n}\n@media (min-width: 769px) {\n  .mobile-menu {\n    display: none;\n  }\n}\n/*# sourceMappingURL=navbar.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NavbarComponent, { className: "NavbarComponent", filePath: "src/app/shared/components/navbar/navbar.component.ts", lineNumber: 14 });
})();

// src/app/shared/components/footer/footer.component.ts
var _FooterComponent = class _FooterComponent {
};
_FooterComponent.\u0275fac = function FooterComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FooterComponent)();
};
_FooterComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FooterComponent, selectors: [["app-footer"]], decls: 18, vars: 0, consts: [[1, "footer"], [1, "footer-content"], [1, "footer-brand"], [1, "brand-icon"], [1, "fas", "fa-heartbeat"], [1, "footer-text"], [1, "footer-links"], ["routerLink", "/"], ["routerLink", "/doctors"], ["routerLink", "/login"], [1, "footer-copy"]], template: function FooterComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "footer", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
    \u0275\u0275element(4, "i", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "HealthCare");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p", 5);
    \u0275\u0275text(8, "Quality healthcare at your fingertips.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 6)(10, "a", 7);
    \u0275\u0275text(11, "Home");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "a", 8);
    \u0275\u0275text(13, "Doctors");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "a", 9);
    \u0275\u0275text(15, "Login");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "p", 10);
    \u0275\u0275text(17, "\xA9 2026 HealthCare. All rights reserved.");
    \u0275\u0275elementEnd()()();
  }
}, dependencies: [RouterLink], styles: ["\n\n.footer[_ngcontent-%COMP%] {\n  background: var(--text-dark);\n  color: #aaa;\n  padding: 32px 20px;\n  text-align: center;\n  margin-top: auto;\n}\n.footer-content[_ngcontent-%COMP%] {\n  max-width: 600px;\n  margin: 0 auto;\n}\n.footer-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  margin-bottom: 8px;\n}\n.footer-brand[_ngcontent-%COMP%]   .brand-icon[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  background: var(--primary);\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n}\n.footer-brand[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #fff;\n}\n.footer-text[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  margin-bottom: 16px;\n}\n.footer-links[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n  justify-content: center;\n  margin-bottom: 16px;\n}\n.footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #aaa;\n  font-size: 0.85rem;\n  text-decoration: none;\n}\n.footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n}\n.footer-copy[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n}\n/*# sourceMappingURL=footer.component.css.map */"] });
var FooterComponent = _FooterComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FooterComponent, [{
    type: Component,
    args: [{ selector: "app-footer", standalone: true, imports: [RouterLink], template: `
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-brand">
          <div class="brand-icon"><i class="fas fa-heartbeat"></i></div>
          <span>HealthCare</span>
        </div>
        <p class="footer-text">Quality healthcare at your fingertips.</p>
        <div class="footer-links">
          <a routerLink="/">Home</a>
          <a routerLink="/doctors">Doctors</a>
          <a routerLink="/login">Login</a>
        </div>
        <p class="footer-copy">&copy; 2026 HealthCare. All rights reserved.</p>
      </div>
    </footer>
  `, styles: ["/* angular:styles/component:css;bbf5bf1d13a483541d325ee513d0c3352355a28776b2c2f385112614221ba5a3;H:/iti_lecture/Angular/17 - Angular/project/healthcare-app/src/app/shared/components/footer/footer.component.ts */\n.footer {\n  background: var(--text-dark);\n  color: #aaa;\n  padding: 32px 20px;\n  text-align: center;\n  margin-top: auto;\n}\n.footer-content {\n  max-width: 600px;\n  margin: 0 auto;\n}\n.footer-brand {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  margin-bottom: 8px;\n}\n.footer-brand .brand-icon {\n  width: 32px;\n  height: 32px;\n  background: var(--primary);\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n}\n.footer-brand span {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #fff;\n}\n.footer-text {\n  font-size: 0.85rem;\n  margin-bottom: 16px;\n}\n.footer-links {\n  display: flex;\n  gap: 20px;\n  justify-content: center;\n  margin-bottom: 16px;\n}\n.footer-links a {\n  color: #aaa;\n  font-size: 0.85rem;\n  text-decoration: none;\n}\n.footer-links a:hover {\n  color: var(--primary);\n}\n.footer-copy {\n  font-size: 0.78rem;\n}\n/*# sourceMappingURL=footer.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FooterComponent, { className: "FooterComponent", filePath: "src/app/shared/components/footer/footer.component.ts", lineNumber: 53 });
})();

// src/app/app.component.ts
var _AppComponent = class _AppComponent {
};
_AppComponent.\u0275fac = function AppComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppComponent)();
};
_AppComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 5, vars: 0, consts: [[1, "app-shell"], [1, "main-content"]], template: function AppComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275element(1, "app-navbar");
    \u0275\u0275elementStart(2, "main", 1);
    \u0275\u0275element(3, "router-outlet");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "app-footer");
    \u0275\u0275elementEnd();
  }
}, dependencies: [RouterOutlet, NavbarComponent, FooterComponent], styles: ["\n\n.app-shell[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  flex-direction: column;\n}\n.main-content[_ngcontent-%COMP%] {\n  flex: 1;\n}\n/*# sourceMappingURL=app.component.css.map */"] });
var AppComponent = _AppComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", standalone: true, imports: [RouterOutlet, NavbarComponent, FooterComponent], template: `
    <div class="app-shell">
      <app-navbar></app-navbar>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
      <app-footer></app-footer>
    </div>
  `, styles: ["/* angular:styles/component:css;6efbbb18f5e35237177289a76b242989f05a730a6e29cf87e69f2a9bafc0b887;H:/iti_lecture/Angular/17 - Angular/project/healthcare-app/src/app/app.component.ts */\n.app-shell {\n  min-height: 100vh;\n  display: flex;\n  flex-direction: column;\n}\n.main-content {\n  flex: 1;\n}\n/*# sourceMappingURL=app.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 30 });
})();

// src/main.ts
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
//# sourceMappingURL=main.js.map
