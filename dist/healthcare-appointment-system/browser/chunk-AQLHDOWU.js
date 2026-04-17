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
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-SRPEBT2G.js";
import {
  CommonModule,
  Component,
  SlicePipe,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-4LHLV3GG.js";

// src/app/features/doctor-listing/doctor-detail/doctor-detail.component.ts
function DoctorDetailComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner", 2);
  }
}
function DoctorDetailComponent_Conditional_3_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 30);
  }
  if (rf & 2) {
    const filled_r1 = ctx.$implicit;
    \u0275\u0275classMap(filled_r1 ? "fas fa-star" : "far fa-star");
  }
}
function DoctorDetailComponent_Conditional_3_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function DoctorDetailComponent_Conditional_3_Conditional_25_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleBooking());
    });
    \u0275\u0275element(1, "i", 32);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.showBooking ? "Hide Booking" : "Book Appointment", " ");
  }
}
function DoctorDetailComponent_Conditional_3_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 19);
    \u0275\u0275element(1, "i", 33);
    \u0275\u0275text(2, " Login to Book ");
    \u0275\u0275elementEnd();
  }
}
function DoctorDetailComponent_Conditional_3_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 24)(2, "h3");
    \u0275\u0275element(3, "i", 34);
    \u0275\u0275text(4, " About");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 26)(6, "p", 35);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r2.doctor.bio);
  }
}
function DoctorDetailComponent_Conditional_3_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1, "No availability set yet.");
    \u0275\u0275elementEnd();
  }
}
function DoctorDetailComponent_Conditional_3_For_38_For_5_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1, "Booked");
    \u0275\u0275elementEnd();
  }
}
function DoctorDetailComponent_Conditional_3_For_38_For_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275element(1, "i", 40);
    \u0275\u0275text(2);
    \u0275\u0275conditionalCreate(3, DoctorDetailComponent_Conditional_3_For_38_For_5_Conditional_0_Conditional_3_Template, 2, 0, "span", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const slot_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("booked", slot_r4.isBooked);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", slot_r4.startTime, " \u2013 ", slot_r4.endTime, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(slot_r4.isBooked ? 3 : -1);
  }
}
function DoctorDetailComponent_Conditional_3_For_38_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DoctorDetailComponent_Conditional_3_For_38_For_5_Conditional_0_Template, 4, 5, "span", 38);
  }
  if (rf & 2) {
    const slot_r4 = ctx.$implicit;
    const day_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275conditional(slot_r4.day === day_r5 ? 0 : -1);
  }
}
function DoctorDetailComponent_Conditional_3_For_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "h4", 36);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 37);
    \u0275\u0275repeaterCreate(4, DoctorDetailComponent_Conditional_3_For_38_For_5_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275pipe(6, "slice");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const day_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(day_r5);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pipeBind3(6, 1, ctx_r2.doctor.availableSlots, 0, 100));
  }
}
function DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 45);
    \u0275\u0275element(2, "i", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Appointment Booked!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Your appointment request has been submitted. The doctor will confirm shortly.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 47);
    \u0275\u0275element(8, "i", 48);
    \u0275\u0275text(9, " View My Appointments ");
    \u0275\u0275elementEnd()();
  }
}
function DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275element(1, "i", 60);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.bookingError);
  }
}
function DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275text(1, "Please select a date.");
    \u0275\u0275elementEnd();
  }
}
function DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_For_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 61);
    \u0275\u0275listener("click", function DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_For_12_Template_button_click_0_listener() {
      const day_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.selectDay(day_r8));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r8 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("selected", ctx_r2.selectedDay === day_r8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", day_r8, " ");
  }
}
function DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Conditional_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("No available slots for ", ctx_r2.selectedDay, ".");
  }
}
function DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Conditional_13_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 65);
    \u0275\u0275listener("click", function DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Conditional_13_For_6_Template_button_click_0_listener() {
      const slot_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.selectSlot(slot_r10));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const slot_r10 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275classProp("selected", ctx_r2.bookingForm.value.timeSlot === slot_r10.startTime + " - " + slot_r10.endTime);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", slot_r10.startTime, " \u2013 ", slot_r10.endTime, " ");
  }
}
function DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51)(1, "label", 52);
    \u0275\u0275text(2, "Select Time Slot");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Conditional_13_Conditional_3_Template, 2, 1, "p", 62);
    \u0275\u0275elementStart(4, "div", 63);
    \u0275\u0275repeaterCreate(5, DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Conditional_13_For_6_Template, 2, 4, "button", 64, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.slotsForDay.length === 0 ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.slotsForDay);
  }
}
function DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 66);
    \u0275\u0275text(1, " Booking... ");
  }
}
function DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 67);
    \u0275\u0275text(1, " Confirm Booking ");
  }
}
function DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Conditional_0_Template, 3, 1, "div", 49);
    \u0275\u0275elementStart(1, "form", 50);
    \u0275\u0275listener("ngSubmit", function DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.submitBooking());
    });
    \u0275\u0275elementStart(2, "div", 51)(3, "label", 52);
    \u0275\u0275text(4, "Select Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "input", 53);
    \u0275\u0275conditionalCreate(6, DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Conditional_6_Template, 2, 0, "div", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 51)(8, "label", 52);
    \u0275\u0275text(9, "Select Day (for available slots)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 55);
    \u0275\u0275repeaterCreate(11, DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_For_12_Template, 2, 3, "button", 56, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(13, DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Conditional_13_Template, 7, 1, "div", 51);
    \u0275\u0275elementStart(14, "div", 51)(15, "label", 52);
    \u0275\u0275text(16, "Notes ");
    \u0275\u0275elementStart(17, "span", 57);
    \u0275\u0275text(18, "(optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(19, "textarea", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 59);
    \u0275\u0275conditionalCreate(21, DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Conditional_21_Template, 2, 0)(22, DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Conditional_22_Template, 2, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(ctx_r2.bookingError ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r2.bookingForm);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx_r2.bookingForm.controls["date"].invalid && ctx_r2.bookingForm.controls["date"].touched);
    \u0275\u0275property("min", ctx_r2.today);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.bookingForm.controls["date"].invalid && ctx_r2.bookingForm.controls["date"].touched ? 6 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r2.uniqueDays);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.selectedDay ? 13 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", ctx_r2.bookingLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.bookingLoading ? 21 : 22);
  }
}
function DoctorDetailComponent_Conditional_3_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29)(1, "div", 42)(2, "div", 24)(3, "h3");
    \u0275\u0275element(4, "i", 43);
    \u0275\u0275text(5, " Book Appointment");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 26);
    \u0275\u0275conditionalCreate(7, DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_7_Template, 10, 0, "div", 44)(8, DoctorDetailComponent_Conditional_3_Conditional_39_Conditional_8_Template, 23, 9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r2.bookingSuccess ? 7 : 8);
  }
}
function DoctorDetailComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "div", 5);
    \u0275\u0275element(3, "i", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 7)(5, "h1", 8);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 9);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 10);
    \u0275\u0275repeaterCreate(10, DoctorDetailComponent_Conditional_3_For_11_Template, 1, 2, "i", 11, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 12)(15, "div", 13);
    \u0275\u0275element(16, "i", 14);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 13);
    \u0275\u0275element(19, "i", 15);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 13);
    \u0275\u0275element(22, "i", 16);
    \u0275\u0275text(23, " Verified Doctor");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "div", 17);
    \u0275\u0275conditionalCreate(25, DoctorDetailComponent_Conditional_3_Conditional_25_Template, 3, 1, "button", 18)(26, DoctorDetailComponent_Conditional_3_Conditional_26_Template, 3, 0, "a", 19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 20)(28, "div", 21);
    \u0275\u0275conditionalCreate(29, DoctorDetailComponent_Conditional_3_Conditional_29_Template, 8, 1, "div", 22);
    \u0275\u0275elementStart(30, "div", 23)(31, "div", 24)(32, "h3");
    \u0275\u0275element(33, "i", 25);
    \u0275\u0275text(34, " Available Schedule");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 26);
    \u0275\u0275conditionalCreate(36, DoctorDetailComponent_Conditional_3_Conditional_36_Template, 2, 0, "p", 27);
    \u0275\u0275repeaterCreate(37, DoctorDetailComponent_Conditional_3_For_38_Template, 7, 5, "div", 28, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(39, DoctorDetailComponent_Conditional_3_Conditional_39_Template, 9, 1, "div", 29);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.doctor.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.doctor.specialization);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.getStars(ctx_r2.doctor.rating));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", ctx_r2.doctor.rating, " (", ctx_r2.doctor.reviewCount, " reviews)");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.doctor.experience, " yrs experience");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.uniqueDays.length, " working days");
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.isPatient ? 25 : !ctx_r2.isLoggedIn ? 26 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.doctor.bio ? 29 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r2.uniqueDays.length === 0 ? 36 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.uniqueDays);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.showBooking && ctx_r2.isPatient ? 39 : -1);
  }
}
var _DoctorDetailComponent = class _DoctorDetailComponent {
  constructor() {
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.doctorService = inject(DoctorService);
    this.appointmentService = inject(AppointmentService);
    this.authService = inject(AuthService);
    this.fb = inject(FormBuilder);
    this.doctor = null;
    this.loading = true;
    this.bookingLoading = false;
    this.bookingSuccess = false;
    this.bookingError = "";
    this.showBooking = false;
    this.today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    this.selectedDay = "";
    this.slotsForDay = [];
    this.uniqueDays = [];
    this.bookingForm = this.fb.group({
      date: ["", Validators.required],
      timeSlot: ["", Validators.required],
      notes: [""]
    });
  }
  get isLoggedIn() {
    return this.authService.isLoggedIn();
  }
  get isPatient() {
    return this.authService.getUserRole() === "patient";
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id");
    this.doctorService.getDoctorById(id).subscribe({
      next: (doc) => {
        this.doctor = doc;
        this.uniqueDays = [...new Set((doc.availableSlots || []).map((s) => s.day))];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.router.navigate(["/not-found"]);
      }
    });
  }
  selectDay(day) {
    this.selectedDay = day;
    this.slotsForDay = (this.doctor?.availableSlots || []).filter((s) => s.day === day && !s.isBooked);
    this.bookingForm.patchValue({ timeSlot: "" });
  }
  selectSlot(slot) {
    this.bookingForm.patchValue({ timeSlot: `${slot.startTime} - ${slot.endTime}` });
  }
  getStars(rating) {
    return Array(5).fill(false).map((_, i) => i < Math.round(rating));
  }
  toggleBooking() {
    if (!this.isLoggedIn) {
      this.router.navigate(["/login"]);
      return;
    }
    if (!this.isPatient)
      return;
    this.showBooking = !this.showBooking;
    this.bookingSuccess = false;
    this.bookingError = "";
  }
  submitBooking() {
    if (this.bookingForm.invalid) {
      this.bookingForm.markAllAsTouched();
      return;
    }
    this.bookingLoading = true;
    const user = this.authService.getCurrentUser();
    this.appointmentService.bookAppointment({
      patientId: user.id,
      doctorId: this.doctor.id,
      date: this.bookingForm.value.date,
      timeSlot: this.bookingForm.value.timeSlot,
      notes: this.bookingForm.value.notes || ""
    }).subscribe({
      next: () => {
        this.bookingLoading = false;
        this.bookingSuccess = true;
        this.bookingForm.reset();
        this.selectedDay = "";
        this.slotsForDay = [];
      },
      error: () => {
        this.bookingLoading = false;
        this.bookingError = "Booking failed. Please try again.";
      }
    });
  }
};
_DoctorDetailComponent.\u0275fac = function DoctorDetailComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DoctorDetailComponent)();
};
_DoctorDetailComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorDetailComponent, selectors: [["app-doctor-detail"]], decls: 4, vars: 2, consts: [[1, "page-wrapper"], [1, "container"], ["message", "Loading doctor profile..."], [1, "profile-hero", "card"], [1, "profile-hero-body"], [1, "profile-avatar"], [1, "fas", "fa-user-md"], [1, "profile-info"], [1, "profile-name"], [1, "profile-spec"], [1, "profile-rating"], [1, "star", 3, "class"], [1, "profile-meta"], [1, "meta-chip"], [1, "fas", "fa-briefcase"], [1, "fas", "fa-calendar"], [1, "fas", "fa-check-circle"], [1, "profile-cta"], [1, "btn", "btn-primary", "btn-lg"], ["routerLink", "/login", 1, "btn", "btn-primary", "btn-lg"], [1, "detail-grid"], [1, "left-col"], [1, "card", "mb-4"], [1, "card"], [1, "card-header"], [1, "fas", "fa-clock", 2, "color", "var(--primary)"], [1, "card-body"], [1, "text-muted"], [1, "day-section"], [1, "right-col"], [1, "star"], [1, "btn", "btn-primary", "btn-lg", 3, "click"], [1, "fas", "fa-calendar-plus"], [1, "fas", "fa-sign-in-alt"], [1, "fas", "fa-info-circle", 2, "color", "var(--primary)"], [2, "color", "var(--text-light)", "line-height", "1.7"], [1, "day-title"], [1, "slots-row"], [1, "time-slot", 3, "booked"], [1, "time-slot"], [1, "fas", "fa-clock"], [1, "booked-tag"], [1, "card", "booking-card"], [1, "fas", "fa-calendar-plus", 2, "color", "var(--primary)"], [1, "success-message"], [1, "success-icon"], [1, "fas", "fa-check"], ["routerLink", "/patient/appointments", 1, "btn", "btn-primary", "mt-3"], [1, "fas", "fa-list"], [1, "alert", "alert-danger"], [3, "ngSubmit", "formGroup"], [1, "form-group"], [1, "form-label"], ["type", "date", "formControlName", "date", 1, "form-control", 3, "min"], [1, "invalid-feedback"], [1, "day-buttons"], ["type", "button", 1, "day-btn", 3, "selected"], [1, "text-muted", "fs-xs"], ["formControlName", "notes", "placeholder", "Describe your symptoms or reason for visit...", "rows", "3", 1, "form-control"], ["type", "submit", 1, "btn", "btn-primary", "btn-block", 3, "disabled"], [1, "fas", "fa-exclamation-circle"], ["type", "button", 1, "day-btn", 3, "click"], [1, "text-muted", "fs-sm"], [1, "slot-buttons"], ["type", "button", 1, "slot-btn", 3, "selected"], ["type", "button", 1, "slot-btn", 3, "click"], [1, "fas", "fa-spinner", "fa-spin"], [1, "fas", "fa-calendar-check"]], template: function DoctorDetailComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
    \u0275\u0275conditionalCreate(2, DoctorDetailComponent_Conditional_2_Template, 1, 0, "app-loading-spinner", 2);
    \u0275\u0275conditionalCreate(3, DoctorDetailComponent_Conditional_3_Template, 40, 10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.loading ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx.loading && ctx.doctor ? 3 : -1);
  }
}, dependencies: [CommonModule, RouterLink, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, LoadingSpinnerComponent, SlicePipe], styles: ["\n\n.profile-hero[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.profile-hero-body[_ngcontent-%COMP%] {\n  padding: 32px;\n  display: flex;\n  gap: 24px;\n  align-items: flex-start;\n  flex-wrap: wrap;\n}\n.profile-avatar[_ngcontent-%COMP%] {\n  width: 96px;\n  height: 96px;\n  flex-shrink: 0;\n  background: var(--primary-light);\n  border-radius: var(--radius-xl);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 2.4rem;\n  color: var(--primary-dark);\n  border: 3px solid var(--primary-mid);\n}\n.profile-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.profile-name[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.profile-spec[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  font-size: 0.82rem;\n  font-weight: 600;\n  padding: 3px 12px;\n  border-radius: 20px;\n  margin-bottom: 8px;\n}\n.profile-rating[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  margin-bottom: 12px;\n}\n.profile-rating[_ngcontent-%COMP%]   .star[_ngcontent-%COMP%] {\n  color: #f39c12;\n  font-size: 0.85rem;\n}\n.profile-rating[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: var(--text-light);\n  margin-left: 6px;\n}\n.profile-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.meta-chip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 20px;\n  padding: 4px 12px;\n  font-size: 0.78rem;\n  color: var(--text);\n}\n.meta-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.profile-cta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  margin-left: auto;\n}\n.detail-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 380px;\n  gap: 20px;\n  align-items: start;\n}\n.left-col[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.day-section[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.day-title[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  margin-bottom: 8px;\n}\n.slots-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.time-slot[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  background: var(--primary-light);\n  border: 1px solid var(--primary-mid);\n  color: var(--primary-dark);\n  border-radius: 20px;\n  padding: 4px 12px;\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.time-slot[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n}\n.time-slot.booked[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  border-color: #fecaca;\n  color: #991b1b;\n}\n.booked-tag[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  background: #fecaca;\n  padding: 1px 5px;\n  border-radius: 4px;\n}\n.booking-card[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 90px;\n}\n.day-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.day-btn[_ngcontent-%COMP%] {\n  padding: 7px 14px;\n  border-radius: var(--radius);\n  font-size: 0.82rem;\n  font-weight: 500;\n  border: 1.5px solid var(--border);\n  background: #fff;\n  cursor: pointer;\n  transition: var(--transition);\n}\n.day-btn[_ngcontent-%COMP%]:hover {\n  border-color: var(--primary);\n  color: var(--primary-dark);\n}\n.day-btn.selected[_ngcontent-%COMP%] {\n  border-color: var(--primary);\n  background: var(--primary-light);\n  color: var(--primary-dark);\n}\n.slot-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.slot-btn[_ngcontent-%COMP%] {\n  padding: 7px 14px;\n  border-radius: var(--radius);\n  font-size: 0.78rem;\n  font-weight: 500;\n  border: 1.5px solid var(--border);\n  background: #fff;\n  cursor: pointer;\n  transition: var(--transition);\n}\n.slot-btn[_ngcontent-%COMP%]:hover {\n  border-color: var(--primary);\n}\n.slot-btn.selected[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: #fff;\n  border-color: var(--primary);\n}\n.success-message[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 20px 0;\n}\n.success-message[_ngcontent-%COMP%]   .success-icon[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 60px;\n  background: #d1fae5;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px;\n  font-size: 1.4rem;\n  color: var(--success);\n}\n.success-message[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 8px;\n}\n.success-message[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  color: var(--text-light);\n}\n@media (max-width: 900px) {\n  .detail-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .profile-cta[_ngcontent-%COMP%] {\n    margin-left: 0;\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=doctor-detail.component.css.map */"] });
var DoctorDetailComponent = _DoctorDetailComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoctorDetailComponent, [{
    type: Component,
    args: [{ selector: "app-doctor-detail", standalone: true, imports: [CommonModule, RouterLink, ReactiveFormsModule, LoadingSpinnerComponent], template: `<div class="page-wrapper">
  <div class="container">
    @if (loading) {
      <app-loading-spinner message="Loading doctor profile..."></app-loading-spinner>
    }

    @if (!loading && doctor) {
      <!-- Profile Card -->
      <div class="profile-hero card">
        <div class="profile-hero-body">
          <div class="profile-avatar">
            <i class="fas fa-user-md"></i>
          </div>
          <div class="profile-info">
            <h1 class="profile-name">{{ doctor.name }}</h1>
            <span class="profile-spec">{{ doctor.specialization }}</span>
            <div class="profile-rating">
              @for (filled of getStars(doctor.rating); track $index) {
                <i [class]="filled ? 'fas fa-star' : 'far fa-star'" class="star"></i>
              }
              <span>{{ doctor.rating }} ({{ doctor.reviewCount }} reviews)</span>
            </div>
            <div class="profile-meta">
              <div class="meta-chip"><i class="fas fa-briefcase"></i> {{ doctor.experience }} yrs experience</div>
              <div class="meta-chip"><i class="fas fa-calendar"></i> {{ uniqueDays.length }} working days</div>
              <div class="meta-chip"><i class="fas fa-check-circle"></i> Verified Doctor</div>
            </div>
          </div>
          <div class="profile-cta">
            @if (isPatient) {
              <button class="btn btn-primary btn-lg" (click)="toggleBooking()">
                <i class="fas fa-calendar-plus"></i>
                {{ showBooking ? 'Hide Booking' : 'Book Appointment' }}
              </button>
            } @else if (!isLoggedIn) {
              <a routerLink="/login" class="btn btn-primary btn-lg">
                <i class="fas fa-sign-in-alt"></i> Login to Book
              </a>
            }
          </div>
        </div>
      </div>

      <div class="detail-grid">
        <!-- Left: Bio + Availability -->
        <div class="left-col">
          @if (doctor.bio) {
            <div class="card mb-4">
              <div class="card-header">
                <h3><i class="fas fa-info-circle" style="color:var(--primary)"></i> About</h3>
              </div>
              <div class="card-body">
                <p style="color: var(--text-light); line-height: 1.7;">{{ doctor.bio }}</p>
              </div>
            </div>
          }

          <div class="card">
            <div class="card-header">
              <h3><i class="fas fa-clock" style="color:var(--primary)"></i> Available Schedule</h3>
            </div>
            <div class="card-body">
              @if (uniqueDays.length === 0) {
                <p class="text-muted">No availability set yet.</p>
              }
              @for (day of uniqueDays; track day) {
                <div class="day-section">
                  <h4 class="day-title">{{ day }}</h4>
                  <div class="slots-row">
                    @for (slot of doctor.availableSlots | slice: 0 : 100; track $index) {
                      @if (slot.day === day) {
                        <span class="time-slot" [class.booked]="slot.isBooked">
                          <i class="fas fa-clock"></i>
                          {{ slot.startTime }} \u2013 {{ slot.endTime }}
                          @if (slot.isBooked) { <span class="booked-tag">Booked</span> }
                        </span>
                      }
                    }
                  </div>
                </div>
              }
            </div>
          </div>
        </div>

        <!-- Right: Booking form -->
        @if (showBooking && isPatient) {
          <div class="right-col">
            <div class="card booking-card">
              <div class="card-header">
                <h3><i class="fas fa-calendar-plus" style="color:var(--primary)"></i> Book Appointment</h3>
              </div>
              <div class="card-body">
                @if (bookingSuccess) {
                  <div class="success-message">
                    <div class="success-icon"><i class="fas fa-check"></i></div>
                    <h3>Appointment Booked!</h3>
                    <p>Your appointment request has been submitted. The doctor will confirm shortly.</p>
                    <a routerLink="/patient/appointments" class="btn btn-primary mt-3">
                      <i class="fas fa-list"></i> View My Appointments
                    </a>
                  </div>
                } @else {
                  @if (bookingError) {
                    <div class="alert alert-danger"><i class="fas fa-exclamation-circle"></i> {{ bookingError }}</div>
                  }

                  <form [formGroup]="bookingForm" (ngSubmit)="submitBooking()">
                    <div class="form-group">
                      <label class="form-label">Select Date</label>
                      <input type="date" class="form-control" formControlName="date"
                        [min]="today" [class.is-invalid]="bookingForm.controls['date'].invalid && bookingForm.controls['date'].touched">
                      @if (bookingForm.controls['date'].invalid && bookingForm.controls['date'].touched) {
                        <div class="invalid-feedback">Please select a date.</div>
                      }
                    </div>

                    <div class="form-group">
                      <label class="form-label">Select Day (for available slots)</label>
                      <div class="day-buttons">
                        @for (day of uniqueDays; track day) {
                          <button type="button" class="day-btn" [class.selected]="selectedDay === day" (click)="selectDay(day)">
                            {{ day }}
                          </button>
                        }
                      </div>
                    </div>

                    @if (selectedDay) {
                      <div class="form-group">
                        <label class="form-label">Select Time Slot</label>
                        @if (slotsForDay.length === 0) {
                          <p class="text-muted fs-sm">No available slots for {{ selectedDay }}.</p>
                        }
                        <div class="slot-buttons">
                          @for (slot of slotsForDay; track $index) {
                            <button type="button" class="slot-btn"
                              [class.selected]="bookingForm.value.timeSlot === slot.startTime + ' - ' + slot.endTime"
                              (click)="selectSlot(slot)">
                              {{ slot.startTime }} \u2013 {{ slot.endTime }}
                            </button>
                          }
                        </div>
                      </div>
                    }

                    <div class="form-group">
                      <label class="form-label">Notes <span class="text-muted fs-xs">(optional)</span></label>
                      <textarea class="form-control" formControlName="notes"
                        placeholder="Describe your symptoms or reason for visit..." rows="3"></textarea>
                    </div>

                    <button type="submit" class="btn btn-primary btn-block" [disabled]="bookingLoading">
                      @if (bookingLoading) { <i class="fas fa-spinner fa-spin"></i> Booking... }
                      @else { <i class="fas fa-calendar-check"></i> Confirm Booking }
                    </button>
                  </form>
                }
              </div>
            </div>
          </div>
        }
      </div>
    }
  </div>
</div>
`, styles: ["/* src/app/features/doctor-listing/doctor-detail/doctor-detail.component.scss */\n.profile-hero {\n  margin-bottom: 24px;\n}\n.profile-hero-body {\n  padding: 32px;\n  display: flex;\n  gap: 24px;\n  align-items: flex-start;\n  flex-wrap: wrap;\n}\n.profile-avatar {\n  width: 96px;\n  height: 96px;\n  flex-shrink: 0;\n  background: var(--primary-light);\n  border-radius: var(--radius-xl);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 2.4rem;\n  color: var(--primary-dark);\n  border: 3px solid var(--primary-mid);\n}\n.profile-info {\n  flex: 1;\n}\n.profile-name {\n  font-size: 1.6rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.profile-spec {\n  display: inline-block;\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  font-size: 0.82rem;\n  font-weight: 600;\n  padding: 3px 12px;\n  border-radius: 20px;\n  margin-bottom: 8px;\n}\n.profile-rating {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  margin-bottom: 12px;\n}\n.profile-rating .star {\n  color: #f39c12;\n  font-size: 0.85rem;\n}\n.profile-rating span {\n  font-size: 0.85rem;\n  color: var(--text-light);\n  margin-left: 6px;\n}\n.profile-meta {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.meta-chip {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 20px;\n  padding: 4px 12px;\n  font-size: 0.78rem;\n  color: var(--text);\n}\n.meta-chip i {\n  color: var(--primary);\n}\n.profile-cta {\n  display: flex;\n  align-items: flex-start;\n  margin-left: auto;\n}\n.detail-grid {\n  display: grid;\n  grid-template-columns: 1fr 380px;\n  gap: 20px;\n  align-items: start;\n}\n.left-col {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.day-section {\n  margin-bottom: 16px;\n}\n.day-title {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  margin-bottom: 8px;\n}\n.slots-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.time-slot {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  background: var(--primary-light);\n  border: 1px solid var(--primary-mid);\n  color: var(--primary-dark);\n  border-radius: 20px;\n  padding: 4px 12px;\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.time-slot i {\n  font-size: 0.7rem;\n}\n.time-slot.booked {\n  background: #fee2e2;\n  border-color: #fecaca;\n  color: #991b1b;\n}\n.booked-tag {\n  font-size: 0.68rem;\n  background: #fecaca;\n  padding: 1px 5px;\n  border-radius: 4px;\n}\n.booking-card {\n  position: sticky;\n  top: 90px;\n}\n.day-buttons {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.day-btn {\n  padding: 7px 14px;\n  border-radius: var(--radius);\n  font-size: 0.82rem;\n  font-weight: 500;\n  border: 1.5px solid var(--border);\n  background: #fff;\n  cursor: pointer;\n  transition: var(--transition);\n}\n.day-btn:hover {\n  border-color: var(--primary);\n  color: var(--primary-dark);\n}\n.day-btn.selected {\n  border-color: var(--primary);\n  background: var(--primary-light);\n  color: var(--primary-dark);\n}\n.slot-buttons {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.slot-btn {\n  padding: 7px 14px;\n  border-radius: var(--radius);\n  font-size: 0.78rem;\n  font-weight: 500;\n  border: 1.5px solid var(--border);\n  background: #fff;\n  cursor: pointer;\n  transition: var(--transition);\n}\n.slot-btn:hover {\n  border-color: var(--primary);\n}\n.slot-btn.selected {\n  background: var(--primary);\n  color: #fff;\n  border-color: var(--primary);\n}\n.success-message {\n  text-align: center;\n  padding: 20px 0;\n}\n.success-message .success-icon {\n  width: 60px;\n  height: 60px;\n  background: #d1fae5;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px;\n  font-size: 1.4rem;\n  color: var(--success);\n}\n.success-message h3 {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 8px;\n}\n.success-message p {\n  font-size: 0.875rem;\n  color: var(--text-light);\n}\n@media (max-width: 900px) {\n  .detail-grid {\n    grid-template-columns: 1fr;\n  }\n  .profile-cta {\n    margin-left: 0;\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=doctor-detail.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoctorDetailComponent, { className: "DoctorDetailComponent", filePath: "src/app/features/doctor-listing/doctor-detail/doctor-detail.component.ts", lineNumber: 18 });
})();
export {
  DoctorDetailComponent
};
//# sourceMappingURL=chunk-AQLHDOWU.js.map
