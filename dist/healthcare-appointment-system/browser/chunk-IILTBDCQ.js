import {
  AuthService
} from "./chunk-TLX7J4WM.js";
import {
  DoctorService
} from "./chunk-AJPLAV3C.js";
import "./chunk-63O4K7RH.js";
import {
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
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-4LHLV3GG.js";

// src/app/features/home/home.component.ts
var _c0 = (a0) => ({ specialization: a0 });
var _c1 = (a0) => ["/doctors", a0];
var _forTrack0 = ($index, $item) => $item.label;
var _forTrack1 = ($index, $item) => $item.name;
var _forTrack2 = ($index, $item) => $item.id;
function HomeComponent_For_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 47);
    \u0275\u0275element(2, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 48);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 49);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const stat_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275classMap(stat_r1.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(stat_r1.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(stat_r1.label);
  }
}
function HomeComponent_For_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 32)(1, "div", 50);
    \u0275\u0275element(2, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const spec_r2 = ctx.$implicit;
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(6, _c0, spec_r2.name));
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", spec_r2.color);
    \u0275\u0275advance();
    \u0275\u0275classMap(spec_r2.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(spec_r2.name);
  }
}
function HomeComponent_For_70_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 60);
  }
  if (rf & 2) {
    const star_r3 = ctx.$implicit;
    \u0275\u0275classMap(star_r3);
  }
}
function HomeComponent_For_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 51);
    \u0275\u0275element(2, "i", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3", 52);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 53);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 54);
    \u0275\u0275repeaterCreate(8, HomeComponent_For_70_For_9_Template, 1, 2, "i", 55, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(10, "span", 56);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 57)(13, "span");
    \u0275\u0275element(14, "i", 58);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "a", 59);
    \u0275\u0275text(17, " View Profile ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const doctor_r4 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(doctor_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(doctor_r4.specialization);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r4.getStars(doctor_r4.rating));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", doctor_r4.rating, " (", doctor_r4.reviewCount, ")");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", doctor_r4.experience, " yrs exp");
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(6, _c1, doctor_r4.id));
  }
}
function HomeComponent_Conditional_112_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 46)(1, "div", 26)(2, "div", 61)(3, "h2");
    \u0275\u0275text(4, "Ready to take care of your health?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Join thousands of patients who trust HealthCare for their medical needs.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 62)(8, "a", 63);
    \u0275\u0275text(9, "Get Started Free");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "a", 64);
    \u0275\u0275text(11, "Login");
    \u0275\u0275elementEnd()()()()();
  }
}
var _HomeComponent = class _HomeComponent {
  constructor() {
    this.doctorService = inject(DoctorService);
    this.authService = inject(AuthService);
    this.featuredDoctors = [];
    this.isLoggedIn = false;
    this.userRole = null;
    this.specialties = [
      { name: "Cardiology", icon: "fas fa-heart", color: "#fee2e2" },
      { name: "Dermatology", icon: "fas fa-spa", color: "#fef3c7" },
      { name: "Neurology", icon: "fas fa-brain", color: "#ede9fe" },
      { name: "Orthopedics", icon: "fas fa-bone", color: "#dbeafe" },
      { name: "Pediatrics", icon: "fas fa-baby", color: "#d1fae5" },
      { name: "Ophthalmology", icon: "fas fa-eye", color: "#fce7f3" }
    ];
    this.stats = [
      { value: "50+", label: "Expert Doctors", icon: "fas fa-user-md" },
      { value: "5,000+", label: "Happy Patients", icon: "fas fa-smile" },
      { value: "20+", label: "Specializations", icon: "fas fa-stethoscope" },
      { value: "10+", label: "Years of Service", icon: "fas fa-award" }
    ];
  }
  ngOnInit() {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.userRole = this.authService.getUserRole();
    this.doctorService.getAllDoctors().subscribe((docs) => {
      this.featuredDoctors = docs.slice(0, 3);
    });
  }
  getDashboardRoute() {
    switch (this.userRole) {
      case "admin":
        return "/admin/dashboard";
      case "doctor":
        return "/doctor/dashboard";
      case "patient":
        return "/patient/dashboard";
      default:
        return "/register";
    }
  }
  getStars(rating) {
    return Array(5).fill("").map((_, i) => i < Math.floor(rating) ? "fas fa-star" : "far fa-star");
  }
};
_HomeComponent.\u0275fac = function HomeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HomeComponent)();
};
_HomeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeComponent, selectors: [["app-home"]], decls: 113, vars: 3, consts: [[1, "hero"], [1, "hero-content"], [1, "hero-badge"], [1, "fas", "fa-shield-heart"], [1, "hero-title"], [1, "highlight"], [1, "hero-subtitle"], [1, "hero-actions"], [1, "btn", "btn-primary", "btn-lg", 3, "routerLink"], [1, "fas", "fa-calendar-plus"], ["routerLink", "/doctors", 1, "btn", "btn-lg", 2, "background", "#fff", "color", "var(--primary-dark)", "border-color", "var(--primary-mid)"], [1, "fas", "fa-search"], [1, "hero-trust"], [1, "trust-item"], [1, "fas", "fa-check-circle"], [1, "hero-image"], [1, "hero-card"], [1, "hero-card-icon"], [1, "fas", "fa-heartbeat"], [1, "hero-card-label"], [1, "hero-card-value", 2, "color", "var(--primary)"], [1, "floating-badge", "badge1"], [1, "fas", "fa-user-md"], [1, "floating-badge", "badge2"], [1, "fas", "fa-star", 2, "color", "#f39c12"], [1, "section-stats"], [1, "container"], [1, "stats-row"], [1, "stat-item"], [1, "section-specialties"], [1, "section-header"], [1, "specialties-grid"], ["routerLink", "/doctors", 1, "specialty-card", 3, "queryParams"], [1, "section-doctors"], [1, "doctors-grid"], [1, "doctor-card"], [1, "text-center", "mt-6"], ["routerLink", "/doctors", 1, "btn", "btn-primary"], [1, "fas", "fa-th"], [1, "section-how"], [1, "steps-grid"], [1, "step-card"], [1, "step-num"], [1, "step-icon"], [1, "fas", "fa-user-plus"], [1, "fas", "fa-calendar-check"], [1, "section-cta"], [1, "stat-icon-wrap"], [1, "stat-value"], [1, "stat-label"], [1, "specialty-icon"], [1, "doctor-avatar"], [1, "doctor-name"], [1, "doctor-spec"], [1, "doctor-rating"], [1, "star-icon", 3, "class"], [1, "rating-text"], [1, "doctor-meta"], [1, "fas", "fa-briefcase"], [1, "btn", "btn-outline-primary", "btn-sm", "btn-block", "mt-3", 3, "routerLink"], [1, "star-icon"], [1, "cta-box"], [1, "cta-actions"], ["routerLink", "/register", 1, "btn", "btn-primary", "btn-lg"], ["routerLink", "/login", 1, "btn", "btn-lg", 2, "background", "rgba(255,255,255,0.15)", "color", "#fff", "border-color", "rgba(255,255,255,0.4)"]], template: function HomeComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2);
    \u0275\u0275element(3, "i", 3);
    \u0275\u0275text(4, " Trusted Healthcare");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h1", 4);
    \u0275\u0275text(6, "Your Health, Our ");
    \u0275\u0275elementStart(7, "span", 5);
    \u0275\u0275text(8, "Priority");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "p", 6);
    \u0275\u0275text(10, "Book appointments with top doctors, manage your health records, and take control of your wellbeing \u2014 all in one place.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 7)(12, "a", 8);
    \u0275\u0275element(13, "i", 9);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "a", 10);
    \u0275\u0275element(16, "i", 11);
    \u0275\u0275text(17, " Browse Doctors ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 12)(19, "div", 13);
    \u0275\u0275element(20, "i", 14);
    \u0275\u0275text(21, " Free Registration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 13);
    \u0275\u0275element(23, "i", 14);
    \u0275\u0275text(24, " Verified Doctors");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 13);
    \u0275\u0275element(26, "i", 14);
    \u0275\u0275text(27, " Secure & Private");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(28, "div", 15)(29, "div", 16)(30, "div", 17);
    \u0275\u0275element(31, "i", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "p", 19);
    \u0275\u0275text(33, "Health Monitoring");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "p", 20);
    \u0275\u0275text(35, "Active");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 21);
    \u0275\u0275element(37, "i", 22);
    \u0275\u0275text(38, " 50+ Doctors Online ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 23);
    \u0275\u0275element(40, "i", 24);
    \u0275\u0275text(41, " 4.9 Rating ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(42, "section", 25)(43, "div", 26)(44, "div", 27);
    \u0275\u0275repeaterCreate(45, HomeComponent_For_46_Template, 7, 4, "div", 28, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(47, "section", 29)(48, "div", 26)(49, "div", 30)(50, "h2");
    \u0275\u0275text(51, "Browse by ");
    \u0275\u0275elementStart(52, "span", 5);
    \u0275\u0275text(53, "Specialty");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "p");
    \u0275\u0275text(55, "Find the right specialist for your health needs");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "div", 31);
    \u0275\u0275repeaterCreate(57, HomeComponent_For_58_Template, 5, 8, "a", 32, _forTrack1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(59, "section", 33)(60, "div", 26)(61, "div", 30)(62, "h2");
    \u0275\u0275text(63, "Our ");
    \u0275\u0275elementStart(64, "span", 5);
    \u0275\u0275text(65, "Top Doctors");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(66, "p");
    \u0275\u0275text(67, "Meet our highly experienced medical professionals");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "div", 34);
    \u0275\u0275repeaterCreate(69, HomeComponent_For_70_Template, 18, 8, "div", 35, _forTrack2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "div", 36)(72, "a", 37);
    \u0275\u0275element(73, "i", 38);
    \u0275\u0275text(74, " View All Doctors ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(75, "section", 39)(76, "div", 26)(77, "div", 30)(78, "h2");
    \u0275\u0275text(79, "How It ");
    \u0275\u0275elementStart(80, "span", 5);
    \u0275\u0275text(81, "Works");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(82, "p");
    \u0275\u0275text(83, "Book your appointment in 3 simple steps");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(84, "div", 40)(85, "div", 41)(86, "div", 42);
    \u0275\u0275text(87, "01");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "div", 43);
    \u0275\u0275element(89, "i", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(90, "h3");
    \u0275\u0275text(91, "Create Account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "p");
    \u0275\u0275text(93, "Sign up as a patient to access all features and manage your health profile.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(94, "div", 41)(95, "div", 42);
    \u0275\u0275text(96, "02");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(97, "div", 43);
    \u0275\u0275element(98, "i", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(99, "h3");
    \u0275\u0275text(100, "Find a Doctor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(101, "p");
    \u0275\u0275text(102, "Search and filter doctors by specialization, availability, and ratings.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(103, "div", 41)(104, "div", 42);
    \u0275\u0275text(105, "03");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(106, "div", 43);
    \u0275\u0275element(107, "i", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(108, "h3");
    \u0275\u0275text(109, "Book Appointment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(110, "p");
    \u0275\u0275text(111, "Choose your preferred date and time slot and confirm your booking.");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275conditionalCreate(112, HomeComponent_Conditional_112_Template, 12, 0, "section", 46);
  }
  if (rf & 2) {
    \u0275\u0275advance(12);
    \u0275\u0275property("routerLink", ctx.getDashboardRoute());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx.isLoggedIn ? "Go to Dashboard" : "Book Appointment", " ");
    \u0275\u0275advance(31);
    \u0275\u0275repeater(ctx.stats);
    \u0275\u0275advance(12);
    \u0275\u0275repeater(ctx.specialties);
    \u0275\u0275advance(12);
    \u0275\u0275repeater(ctx.featuredDoctors);
    \u0275\u0275advance(43);
    \u0275\u0275conditional(!ctx.isLoggedIn ? 112 : -1);
  }
}, dependencies: [CommonModule, RouterLink], styles: ['\n\n.highlight[_ngcontent-%COMP%] {\n  color: var(--primary-dark);\n}\n.hero[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #f0faf6 0%,\n      #e8f8f2 50%,\n      #f4f7f9 100%);\n  padding: 80px 20px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 60px;\n  min-height: 520px;\n  position: relative;\n  overflow: hidden;\n}\n.hero[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: -100px;\n  right: -100px;\n  width: 400px;\n  height: 400px;\n  background:\n    radial-gradient(\n      circle,\n      rgba(46, 204, 135, 0.08) 0%,\n      transparent 70%);\n  border-radius: 50%;\n}\n.hero-content[_ngcontent-%COMP%] {\n  max-width: 580px;\n  z-index: 1;\n}\n.hero-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  padding: 6px 14px;\n  border-radius: 20px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  margin-bottom: 20px;\n  border: 1px solid var(--primary-mid);\n}\n.hero-title[_ngcontent-%COMP%] {\n  font-size: 2.8rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1.2;\n  margin-bottom: 16px;\n}\n.hero-subtitle[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  color: var(--text-light);\n  margin-bottom: 28px;\n  line-height: 1.7;\n}\n.hero-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-bottom: 24px;\n}\n.hero-trust[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n.hero-trust[_ngcontent-%COMP%]   .trust-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.82rem;\n  color: var(--text-light);\n}\n.hero-trust[_ngcontent-%COMP%]   .trust-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.hero-image[_ngcontent-%COMP%] {\n  position: relative;\n  flex-shrink: 0;\n}\n.hero-card[_ngcontent-%COMP%] {\n  width: 200px;\n  background: #fff;\n  border-radius: var(--radius-xl);\n  padding: 28px;\n  text-align: center;\n  box-shadow: var(--shadow-lg);\n  border: 1px solid var(--border);\n}\n.hero-card[_ngcontent-%COMP%]   .hero-card-icon[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 12px;\n  font-size: 1.6rem;\n  color: var(--primary);\n  animation: _ngcontent-%COMP%_pulse 2s ease-in-out infinite;\n}\n.hero-card[_ngcontent-%COMP%]   .hero-card-label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: var(--text-muted);\n}\n.hero-card[_ngcontent-%COMP%]   .hero-card-value[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0%, 100% {\n    transform: scale(1);\n  }\n  50% {\n    transform: scale(1.05);\n  }\n}\n.floating-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  background: #fff;\n  padding: 8px 14px;\n  border-radius: 20px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  box-shadow: var(--shadow-md);\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--text-dark);\n  animation: _ngcontent-%COMP%_float 3s ease-in-out infinite;\n  white-space: nowrap;\n}\n.floating-badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.floating-badge.badge1[_ngcontent-%COMP%] {\n  top: -20px;\n  left: -40px;\n  animation-delay: 0s;\n}\n.floating-badge.badge2[_ngcontent-%COMP%] {\n  bottom: -10px;\n  right: -30px;\n  animation-delay: 1.5s;\n}\n@keyframes _ngcontent-%COMP%_float {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-8px);\n  }\n}\n.section-stats[_ngcontent-%COMP%] {\n  background: var(--primary-dark);\n  padding: 40px 20px;\n}\n.stats-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-around;\n  flex-wrap: wrap;\n  gap: 24px;\n}\n.stat-item[_ngcontent-%COMP%] {\n  text-align: center;\n  color: white;\n}\n.stat-item[_ngcontent-%COMP%]   .stat-icon-wrap[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 10px;\n  font-size: 1.2rem;\n}\n.stat-item[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 800;\n  margin-bottom: 4px;\n}\n.stat-item[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  opacity: 0.85;\n}\n.section-specialties[_ngcontent-%COMP%], \n.section-doctors[_ngcontent-%COMP%], \n.section-how[_ngcontent-%COMP%] {\n  padding: 70px 20px;\n}\n.section-specialties[_ngcontent-%COMP%] {\n  background: #fff;\n}\n.section-doctors[_ngcontent-%COMP%] {\n  background: var(--bg);\n}\n.section-how[_ngcontent-%COMP%] {\n  background: #fff;\n}\n.section-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 40px;\n}\n.section-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.9rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 8px;\n}\n.section-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--text-light);\n  font-size: 0.95rem;\n}\n.specialties-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(6, 1fr);\n  gap: 16px;\n  max-width: 1100px;\n  margin: 0 auto;\n}\n.specialty-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n  padding: 20px 12px;\n  background: #fff;\n  border: 1.5px solid var(--border);\n  border-radius: var(--radius-lg);\n  text-decoration: none;\n  color: var(--text);\n  font-size: 0.8rem;\n  font-weight: 600;\n  transition: var(--transition);\n  text-align: center;\n}\n.specialty-card[_ngcontent-%COMP%]   .specialty-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: var(--radius);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.3rem;\n  color: var(--text-dark);\n  transition: var(--transition);\n}\n.specialty-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--primary);\n  transform: translateY(-3px);\n  box-shadow: var(--shadow-md);\n  color: var(--primary-dark);\n}\n.doctors-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n  max-width: 1000px;\n  margin: 0 auto;\n}\n.doctor-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: var(--radius-lg);\n  padding: 28px;\n  text-align: center;\n  border: 1.5px solid var(--border);\n  box-shadow: var(--shadow);\n  transition: var(--transition);\n}\n.doctor-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--primary-mid);\n}\n.doctor-card[_ngcontent-%COMP%]   .doctor-avatar[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px;\n  font-size: 1.8rem;\n  color: var(--primary-dark);\n}\n.doctor-card[_ngcontent-%COMP%]   .doctor-name[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.doctor-card[_ngcontent-%COMP%]   .doctor-spec[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: var(--primary-dark);\n  font-weight: 500;\n  margin-bottom: 10px;\n}\n.doctor-card[_ngcontent-%COMP%]   .doctor-rating[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 2px;\n  margin-bottom: 10px;\n}\n.doctor-card[_ngcontent-%COMP%]   .doctor-rating[_ngcontent-%COMP%]   .star-icon[_ngcontent-%COMP%] {\n  color: #f39c12;\n  font-size: 0.75rem;\n}\n.doctor-card[_ngcontent-%COMP%]   .doctor-rating[_ngcontent-%COMP%]   .rating-text[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: var(--text-muted);\n  margin-left: 4px;\n}\n.doctor-card[_ngcontent-%COMP%]   .doctor-meta[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: var(--text-light);\n  display: flex;\n  justify-content: center;\n  gap: 12px;\n}\n.doctor-card[_ngcontent-%COMP%]   .doctor-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n  margin-right: 4px;\n}\n.steps-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 24px;\n  max-width: 900px;\n  margin: 0 auto;\n}\n.step-card[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 28px 20px;\n  border-radius: var(--radius-lg);\n  border: 1.5px solid var(--border);\n  background: #fff;\n  position: relative;\n  transition: var(--transition);\n}\n.step-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--primary-mid);\n  box-shadow: var(--shadow-md);\n}\n.step-card[_ngcontent-%COMP%]   .step-num[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 16px;\n  right: 20px;\n  font-size: 2rem;\n  font-weight: 800;\n  color: var(--primary-mid);\n  line-height: 1;\n}\n.step-card[_ngcontent-%COMP%]   .step-icon[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 60px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px;\n  font-size: 1.4rem;\n  color: var(--primary-dark);\n}\n.step-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 8px;\n}\n.step-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  color: var(--text-light);\n  line-height: 1.6;\n}\n.section-cta[_ngcontent-%COMP%] {\n  padding: 60px 20px;\n}\n.cta-box[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary-dark) 0%,\n      #1a8a5c 100%);\n  border-radius: var(--radius-xl);\n  padding: 60px 40px;\n  text-align: center;\n  color: white;\n}\n.cta-box[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 700;\n  margin-bottom: 12px;\n}\n.cta-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  opacity: 0.9;\n  margin-bottom: 28px;\n}\n.cta-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n  flex-wrap: wrap;\n}\n@media (max-width: 992px) {\n  .hero[_ngcontent-%COMP%] {\n    flex-direction: column;\n    text-align: center;\n    padding: 60px 20px;\n    gap: 40px;\n  }\n  .hero-trust[_ngcontent-%COMP%] {\n    justify-content: center;\n  }\n  .hero-actions[_ngcontent-%COMP%] {\n    justify-content: center;\n  }\n  .hero-image[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .specialties-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n  }\n  .doctors-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .steps-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 600px) {\n  .hero-title[_ngcontent-%COMP%] {\n    font-size: 2rem;\n  }\n  .specialties-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .doctors-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .steps-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=home.component.css.map */'] });
var HomeComponent = _HomeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomeComponent, [{
    type: Component,
    args: [{ selector: "app-home", standalone: true, imports: [CommonModule, RouterLink], template: `<!-- Hero Section -->
<section class="hero">
  <div class="hero-content">
    <div class="hero-badge"><i class="fas fa-shield-heart"></i> Trusted Healthcare</div>
    <h1 class="hero-title">Your Health, Our <span class="highlight">Priority</span></h1>
    <p class="hero-subtitle">Book appointments with top doctors, manage your health records, and take control of your wellbeing \u2014 all in one place.</p>
    <div class="hero-actions">
      <a [routerLink]="getDashboardRoute()" class="btn btn-primary btn-lg">
        <i class="fas fa-calendar-plus"></i>
        {{ isLoggedIn ? 'Go to Dashboard' : 'Book Appointment' }}
      </a>
      <a routerLink="/doctors" class="btn btn-lg" style="background:#fff; color: var(--primary-dark); border-color: var(--primary-mid);">
        <i class="fas fa-search"></i> Browse Doctors
      </a>
    </div>
    <div class="hero-trust">
      <div class="trust-item"><i class="fas fa-check-circle"></i> Free Registration</div>
      <div class="trust-item"><i class="fas fa-check-circle"></i> Verified Doctors</div>
      <div class="trust-item"><i class="fas fa-check-circle"></i> Secure & Private</div>
    </div>
  </div>
  <div class="hero-image">
    <div class="hero-card">
      <div class="hero-card-icon"><i class="fas fa-heartbeat"></i></div>
      <p class="hero-card-label">Health Monitoring</p>
      <p class="hero-card-value" style="color: var(--primary);">Active</p>
    </div>
    <div class="floating-badge badge1">
      <i class="fas fa-user-md"></i> 50+ Doctors Online
    </div>
    <div class="floating-badge badge2">
      <i class="fas fa-star" style="color:#f39c12"></i> 4.9 Rating
    </div>
  </div>
</section>

<!-- Stats -->
<section class="section-stats">
  <div class="container">
    <div class="stats-row">
      @for (stat of stats; track stat.label) {
        <div class="stat-item">
          <div class="stat-icon-wrap"><i [class]="stat.icon"></i></div>
          <div class="stat-value">{{ stat.value }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      }
    </div>
  </div>
</section>

<!-- Specialties -->
<section class="section-specialties">
  <div class="container">
    <div class="section-header">
      <h2>Browse by <span class="highlight">Specialty</span></h2>
      <p>Find the right specialist for your health needs</p>
    </div>
    <div class="specialties-grid">
      @for (spec of specialties; track spec.name) {
        <a routerLink="/doctors" [queryParams]="{specialization: spec.name}" class="specialty-card">
          <div class="specialty-icon" [style.background]="spec.color">
            <i [class]="spec.icon"></i>
          </div>
          <span>{{ spec.name }}</span>
        </a>
      }
    </div>
  </div>
</section>

<!-- Featured Doctors -->
<section class="section-doctors">
  <div class="container">
    <div class="section-header">
      <h2>Our <span class="highlight">Top Doctors</span></h2>
      <p>Meet our highly experienced medical professionals</p>
    </div>
    <div class="doctors-grid">
      @for (doctor of featuredDoctors; track doctor.id) {
        <div class="doctor-card">
          <div class="doctor-avatar">
            <i class="fas fa-user-md"></i>
          </div>
          <h3 class="doctor-name">{{ doctor.name }}</h3>
          <p class="doctor-spec">{{ doctor.specialization }}</p>
          <div class="doctor-rating">
            @for (star of getStars(doctor.rating); track $index) {
              <i [class]="star" class="star-icon"></i>
            }
            <span class="rating-text">{{ doctor.rating }} ({{ doctor.reviewCount }})</span>
          </div>
          <div class="doctor-meta">
            <span><i class="fas fa-briefcase"></i> {{ doctor.experience }} yrs exp</span>
          </div>
          <a [routerLink]="['/doctors', doctor.id]" class="btn btn-outline-primary btn-sm btn-block mt-3">
            View Profile
          </a>
        </div>
      }
    </div>
    <div class="text-center mt-6">
      <a routerLink="/doctors" class="btn btn-primary">
        <i class="fas fa-th"></i> View All Doctors
      </a>
    </div>
  </div>
</section>

<!-- How It Works -->
<section class="section-how">
  <div class="container">
    <div class="section-header">
      <h2>How It <span class="highlight">Works</span></h2>
      <p>Book your appointment in 3 simple steps</p>
    </div>
    <div class="steps-grid">
      <div class="step-card">
        <div class="step-num">01</div>
        <div class="step-icon"><i class="fas fa-user-plus"></i></div>
        <h3>Create Account</h3>
        <p>Sign up as a patient to access all features and manage your health profile.</p>
      </div>
      <div class="step-card">
        <div class="step-num">02</div>
        <div class="step-icon"><i class="fas fa-search"></i></div>
        <h3>Find a Doctor</h3>
        <p>Search and filter doctors by specialization, availability, and ratings.</p>
      </div>
      <div class="step-card">
        <div class="step-num">03</div>
        <div class="step-icon"><i class="fas fa-calendar-check"></i></div>
        <h3>Book Appointment</h3>
        <p>Choose your preferred date and time slot and confirm your booking.</p>
      </div>
    </div>
  </div>
</section>

<!-- CTA -->
@if (!isLoggedIn) {
  <section class="section-cta">
    <div class="container">
      <div class="cta-box">
        <h2>Ready to take care of your health?</h2>
        <p>Join thousands of patients who trust HealthCare for their medical needs.</p>
        <div class="cta-actions">
          <a routerLink="/register" class="btn btn-primary btn-lg">Get Started Free</a>
          <a routerLink="/login" class="btn btn-lg" style="background:rgba(255,255,255,0.15); color:#fff; border-color:rgba(255,255,255,0.4);">Login</a>
        </div>
      </div>
    </div>
  </section>
}
`, styles: ['/* src/app/features/home/home.component.scss */\n.highlight {\n  color: var(--primary-dark);\n}\n.hero {\n  background:\n    linear-gradient(\n      135deg,\n      #f0faf6 0%,\n      #e8f8f2 50%,\n      #f4f7f9 100%);\n  padding: 80px 20px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 60px;\n  min-height: 520px;\n  position: relative;\n  overflow: hidden;\n}\n.hero::before {\n  content: "";\n  position: absolute;\n  top: -100px;\n  right: -100px;\n  width: 400px;\n  height: 400px;\n  background:\n    radial-gradient(\n      circle,\n      rgba(46, 204, 135, 0.08) 0%,\n      transparent 70%);\n  border-radius: 50%;\n}\n.hero-content {\n  max-width: 580px;\n  z-index: 1;\n}\n.hero-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  padding: 6px 14px;\n  border-radius: 20px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  margin-bottom: 20px;\n  border: 1px solid var(--primary-mid);\n}\n.hero-title {\n  font-size: 2.8rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1.2;\n  margin-bottom: 16px;\n}\n.hero-subtitle {\n  font-size: 1.05rem;\n  color: var(--text-light);\n  margin-bottom: 28px;\n  line-height: 1.7;\n}\n.hero-actions {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-bottom: 24px;\n}\n.hero-trust {\n  display: flex;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n.hero-trust .trust-item {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.82rem;\n  color: var(--text-light);\n}\n.hero-trust .trust-item i {\n  color: var(--primary);\n}\n.hero-image {\n  position: relative;\n  flex-shrink: 0;\n}\n.hero-card {\n  width: 200px;\n  background: #fff;\n  border-radius: var(--radius-xl);\n  padding: 28px;\n  text-align: center;\n  box-shadow: var(--shadow-lg);\n  border: 1px solid var(--border);\n}\n.hero-card .hero-card-icon {\n  width: 64px;\n  height: 64px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 12px;\n  font-size: 1.6rem;\n  color: var(--primary);\n  animation: pulse 2s ease-in-out infinite;\n}\n.hero-card .hero-card-label {\n  font-size: 0.8rem;\n  color: var(--text-muted);\n}\n.hero-card .hero-card-value {\n  font-size: 1rem;\n  font-weight: 700;\n}\n@keyframes pulse {\n  0%, 100% {\n    transform: scale(1);\n  }\n  50% {\n    transform: scale(1.05);\n  }\n}\n.floating-badge {\n  position: absolute;\n  background: #fff;\n  padding: 8px 14px;\n  border-radius: 20px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  box-shadow: var(--shadow-md);\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--text-dark);\n  animation: float 3s ease-in-out infinite;\n  white-space: nowrap;\n}\n.floating-badge i {\n  color: var(--primary);\n}\n.floating-badge.badge1 {\n  top: -20px;\n  left: -40px;\n  animation-delay: 0s;\n}\n.floating-badge.badge2 {\n  bottom: -10px;\n  right: -30px;\n  animation-delay: 1.5s;\n}\n@keyframes float {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-8px);\n  }\n}\n.section-stats {\n  background: var(--primary-dark);\n  padding: 40px 20px;\n}\n.stats-row {\n  display: flex;\n  justify-content: space-around;\n  flex-wrap: wrap;\n  gap: 24px;\n}\n.stat-item {\n  text-align: center;\n  color: white;\n}\n.stat-item .stat-icon-wrap {\n  width: 48px;\n  height: 48px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 10px;\n  font-size: 1.2rem;\n}\n.stat-item .stat-value {\n  font-size: 1.8rem;\n  font-weight: 800;\n  margin-bottom: 4px;\n}\n.stat-item .stat-label {\n  font-size: 0.82rem;\n  opacity: 0.85;\n}\n.section-specialties,\n.section-doctors,\n.section-how {\n  padding: 70px 20px;\n}\n.section-specialties {\n  background: #fff;\n}\n.section-doctors {\n  background: var(--bg);\n}\n.section-how {\n  background: #fff;\n}\n.section-header {\n  text-align: center;\n  margin-bottom: 40px;\n}\n.section-header h2 {\n  font-size: 1.9rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 8px;\n}\n.section-header p {\n  color: var(--text-light);\n  font-size: 0.95rem;\n}\n.specialties-grid {\n  display: grid;\n  grid-template-columns: repeat(6, 1fr);\n  gap: 16px;\n  max-width: 1100px;\n  margin: 0 auto;\n}\n.specialty-card {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n  padding: 20px 12px;\n  background: #fff;\n  border: 1.5px solid var(--border);\n  border-radius: var(--radius-lg);\n  text-decoration: none;\n  color: var(--text);\n  font-size: 0.8rem;\n  font-weight: 600;\n  transition: var(--transition);\n  text-align: center;\n}\n.specialty-card .specialty-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: var(--radius);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.3rem;\n  color: var(--text-dark);\n  transition: var(--transition);\n}\n.specialty-card:hover {\n  border-color: var(--primary);\n  transform: translateY(-3px);\n  box-shadow: var(--shadow-md);\n  color: var(--primary-dark);\n}\n.doctors-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n  max-width: 1000px;\n  margin: 0 auto;\n}\n.doctor-card {\n  background: #fff;\n  border-radius: var(--radius-lg);\n  padding: 28px;\n  text-align: center;\n  border: 1.5px solid var(--border);\n  box-shadow: var(--shadow);\n  transition: var(--transition);\n}\n.doctor-card:hover {\n  transform: translateY(-3px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--primary-mid);\n}\n.doctor-card .doctor-avatar {\n  width: 72px;\n  height: 72px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px;\n  font-size: 1.8rem;\n  color: var(--primary-dark);\n}\n.doctor-card .doctor-name {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.doctor-card .doctor-spec {\n  font-size: 0.82rem;\n  color: var(--primary-dark);\n  font-weight: 500;\n  margin-bottom: 10px;\n}\n.doctor-card .doctor-rating {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 2px;\n  margin-bottom: 10px;\n}\n.doctor-card .doctor-rating .star-icon {\n  color: #f39c12;\n  font-size: 0.75rem;\n}\n.doctor-card .doctor-rating .rating-text {\n  font-size: 0.78rem;\n  color: var(--text-muted);\n  margin-left: 4px;\n}\n.doctor-card .doctor-meta {\n  font-size: 0.8rem;\n  color: var(--text-light);\n  display: flex;\n  justify-content: center;\n  gap: 12px;\n}\n.doctor-card .doctor-meta i {\n  color: var(--primary);\n  margin-right: 4px;\n}\n.steps-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 24px;\n  max-width: 900px;\n  margin: 0 auto;\n}\n.step-card {\n  text-align: center;\n  padding: 28px 20px;\n  border-radius: var(--radius-lg);\n  border: 1.5px solid var(--border);\n  background: #fff;\n  position: relative;\n  transition: var(--transition);\n}\n.step-card:hover {\n  border-color: var(--primary-mid);\n  box-shadow: var(--shadow-md);\n}\n.step-card .step-num {\n  position: absolute;\n  top: 16px;\n  right: 20px;\n  font-size: 2rem;\n  font-weight: 800;\n  color: var(--primary-mid);\n  line-height: 1;\n}\n.step-card .step-icon {\n  width: 60px;\n  height: 60px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px;\n  font-size: 1.4rem;\n  color: var(--primary-dark);\n}\n.step-card h3 {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 8px;\n}\n.step-card p {\n  font-size: 0.875rem;\n  color: var(--text-light);\n  line-height: 1.6;\n}\n.section-cta {\n  padding: 60px 20px;\n}\n.cta-box {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary-dark) 0%,\n      #1a8a5c 100%);\n  border-radius: var(--radius-xl);\n  padding: 60px 40px;\n  text-align: center;\n  color: white;\n}\n.cta-box h2 {\n  font-size: 1.8rem;\n  font-weight: 700;\n  margin-bottom: 12px;\n}\n.cta-box p {\n  font-size: 1rem;\n  opacity: 0.9;\n  margin-bottom: 28px;\n}\n.cta-actions {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n  flex-wrap: wrap;\n}\n@media (max-width: 992px) {\n  .hero {\n    flex-direction: column;\n    text-align: center;\n    padding: 60px 20px;\n    gap: 40px;\n  }\n  .hero-trust {\n    justify-content: center;\n  }\n  .hero-actions {\n    justify-content: center;\n  }\n  .hero-image {\n    display: none;\n  }\n  .specialties-grid {\n    grid-template-columns: repeat(3, 1fr);\n  }\n  .doctors-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .steps-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 600px) {\n  .hero-title {\n    font-size: 2rem;\n  }\n  .specialties-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .doctors-grid {\n    grid-template-columns: 1fr;\n  }\n  .steps-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=home.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "src/app/features/home/home.component.ts", lineNumber: 14 });
})();
export {
  HomeComponent
};
//# sourceMappingURL=chunk-IILTBDCQ.js.map
