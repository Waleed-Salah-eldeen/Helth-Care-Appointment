import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-2YLHNPNP.js";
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
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-4LHLV3GG.js";

// src/app/features/doctor-listing/doctor-list/doctor-list.component.ts
var _c0 = (a0) => ["/doctors", a0];
var _forTrack0 = ($index, $item) => $item.id;
function DoctorListComponent_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const spec_r1 = ctx.$implicit;
    \u0275\u0275property("value", spec_r1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(spec_r1);
  }
}
function DoctorListComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function DoctorListComponent_Conditional_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clearFilters());
    });
    \u0275\u0275element(1, "i", 17);
    \u0275\u0275text(2, " Clear ");
    \u0275\u0275elementEnd();
  }
}
function DoctorListComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner", 15);
  }
}
function DoctorListComponent_Conditional_27_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "div", 20);
    \u0275\u0275element(2, "i", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "No doctors found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Try adjusting your search or filter criteria.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 22);
    \u0275\u0275listener("click", function DoctorListComponent_Conditional_27_Conditional_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.clearFilters());
    });
    \u0275\u0275text(8, "Clear Filters");
    \u0275\u0275elementEnd()();
  }
}
function DoctorListComponent_Conditional_27_Conditional_1_For_2_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 44);
  }
  if (rf & 2) {
    const filled_r5 = ctx.$implicit;
    \u0275\u0275classMap(filled_r5 ? "fas fa-star" : "far fa-star");
  }
}
function DoctorListComponent_Conditional_27_Conditional_1_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const doctor_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(doctor_r6.bio);
  }
}
function DoctorListComponent_Conditional_27_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "div", 24)(2, "div", 25)(3, "div", 26);
    \u0275\u0275element(4, "i", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 27)(6, "h3", 28);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 29);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 30);
    \u0275\u0275repeaterCreate(11, DoctorListComponent_Conditional_27_Conditional_1_For_2_For_12_Template, 1, 2, "i", 31, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(13, "span", 32);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 33);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275conditionalCreate(17, DoctorListComponent_Conditional_27_Conditional_1_For_2_Conditional_17_Template, 2, 1, "p", 34);
    \u0275\u0275elementStart(18, "div", 35)(19, "div", 36);
    \u0275\u0275element(20, "i", 37);
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 36);
    \u0275\u0275element(24, "i", 38);
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 39)(28, "a", 40);
    \u0275\u0275element(29, "i", 41);
    \u0275\u0275text(30, " Book Appointment ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "a", 42);
    \u0275\u0275element(32, "i", 43);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const doctor_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(doctor_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(doctor_r6.specialization);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.getStars(doctor_r6.rating));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(doctor_r6.rating);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", doctor_r6.reviewCount, " reviews)");
    \u0275\u0275advance();
    \u0275\u0275conditional(doctor_r6.bio ? 17 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", doctor_r6.experience, " yrs experience");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", (doctor_r6.availableSlots == null ? null : doctor_r6.availableSlots.length) || 0, " slots available");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(9, _c0, doctor_r6.id));
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(11, _c0, doctor_r6.id));
  }
}
function DoctorListComponent_Conditional_27_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275repeaterCreate(1, DoctorListComponent_Conditional_27_Conditional_1_For_2_Template, 33, 13, "div", 23, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.filtered);
  }
}
function DoctorListComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DoctorListComponent_Conditional_27_Conditional_0_Template, 9, 0, "div", 18)(1, DoctorListComponent_Conditional_27_Conditional_1_Template, 3, 0, "div", 19);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r2.filtered.length === 0 ? 0 : 1);
  }
}
var _DoctorListComponent = class _DoctorListComponent {
  constructor() {
    this.doctorService = inject(DoctorService);
    this.route = inject(ActivatedRoute);
    this.doctors = [];
    this.filtered = [];
    this.loading = true;
    this.searchText = "";
    this.selectedSpec = "";
    this.specializations = ["Cardiology", "Dermatology", "Neurology", "Orthopedics", "Pediatrics", "Ophthalmology", "General Practice", "Psychiatry"];
  }
  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      if (params["specialization"])
        this.selectedSpec = params["specialization"];
    });
    this.loadDoctors();
  }
  loadDoctors() {
    this.loading = true;
    this.doctorService.getAllDoctors().subscribe({
      next: (docs) => {
        this.doctors = docs;
        this.applyFilter();
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }
  applyFilter() {
    let result = [...this.doctors];
    if (this.selectedSpec)
      result = result.filter((d) => d.specialization === this.selectedSpec);
    if (this.searchText.trim()) {
      const q = this.searchText.toLowerCase();
      result = result.filter((d) => d.name.toLowerCase().includes(q) || d.specialization?.toLowerCase().includes(q));
    }
    this.filtered = result;
  }
  clearFilters() {
    this.searchText = "";
    this.selectedSpec = "";
    this.applyFilter();
  }
  getStars(rating) {
    return Array(5).fill(false).map((_, i) => i < Math.round(rating));
  }
};
_DoctorListComponent.\u0275fac = function DoctorListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DoctorListComponent)();
};
_DoctorListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorListComponent, selectors: [["app-doctor-list"]], decls: 28, vars: 7, consts: [[1, "page-wrapper"], [1, "container"], [1, "page-header"], [1, "fas", "fa-user-md", 2, "color", "var(--primary)"], [1, "filters-bar", "card", "card-body", "mb-4"], [1, "filters-row"], [1, "search-bar", 2, "flex", "1"], [1, "fas", "fa-search"], ["type", "text", "placeholder", "Search by name or specialization...", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "filter-select"], [1, "form-control", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value"], [1, "btn", "btn-secondary", "btn-sm"], [1, "results-count"], ["message", "Loading doctors..."], [1, "btn", "btn-secondary", "btn-sm", 3, "click"], [1, "fas", "fa-times"], [1, "empty-state"], [1, "doctors-grid"], [1, "empty-icon"], [1, "fas", "fa-user-md"], [1, "btn", "btn-outline-primary", "mt-4", 3, "click"], [1, "doctor-card", "card"], [1, "doctor-card-body"], [1, "doctor-top"], [1, "doc-avatar"], [1, "doc-info"], [1, "doc-name"], [1, "doc-spec"], [1, "doc-rating"], [1, "star", 3, "class"], [1, "rating-val"], [1, "review-count"], [1, "doc-bio"], [1, "doc-meta"], [1, "meta-item"], [1, "fas", "fa-briefcase"], [1, "fas", "fa-calendar-alt"], [1, "doc-actions"], [1, "btn", "btn-primary", "btn-sm", 2, "flex", "1", "justify-content", "center", 3, "routerLink"], [1, "fas", "fa-calendar-check"], [1, "btn", "btn-outline-primary", "btn-sm", 3, "routerLink"], [1, "fas", "fa-eye"], [1, "star"]], template: function DoctorListComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1");
    \u0275\u0275element(4, "i", 3);
    \u0275\u0275text(5, " Find a Doctor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "Browse our qualified medical professionals and book your appointment");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 4)(9, "div", 5)(10, "div", 6);
    \u0275\u0275element(11, "i", 7);
    \u0275\u0275elementStart(12, "input", 8);
    \u0275\u0275twoWayListener("ngModelChange", function DoctorListComponent_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.searchText, $event) || (ctx.searchText = $event);
      return $event;
    });
    \u0275\u0275listener("ngModelChange", function DoctorListComponent_Template_input_ngModelChange_12_listener() {
      return ctx.applyFilter();
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 9)(14, "select", 10);
    \u0275\u0275twoWayListener("ngModelChange", function DoctorListComponent_Template_select_ngModelChange_14_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.selectedSpec, $event) || (ctx.selectedSpec = $event);
      return $event;
    });
    \u0275\u0275listener("ngModelChange", function DoctorListComponent_Template_select_ngModelChange_14_listener() {
      return ctx.applyFilter();
    });
    \u0275\u0275elementStart(15, "option", 11);
    \u0275\u0275text(16, "All Specializations");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(17, DoctorListComponent_For_18_Template, 2, 2, "option", 12, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(19, DoctorListComponent_Conditional_19_Template, 3, 0, "button", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 14)(21, "span");
    \u0275\u0275text(22, "Showing ");
    \u0275\u0275elementStart(23, "strong");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(26, DoctorListComponent_Conditional_26_Template, 1, 0, "app-loading-spinner", 15);
    \u0275\u0275conditionalCreate(27, DoctorListComponent_Conditional_27_Template, 2, 1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx.searchText);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx.selectedSpec);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx.specializations);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.searchText || ctx.selectedSpec ? 19 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx.filtered.length);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" doctor", ctx.filtered.length !== 1 ? "s" : "");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.loading ? 26 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx.loading ? 27 : -1);
  }
}, dependencies: [CommonModule, RouterLink, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, LoadingSpinnerComponent], styles: ["\n\n.filters-bar[_ngcontent-%COMP%]   .filters-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  flex-wrap: wrap;\n}\n.filters-bar[_ngcontent-%COMP%]   .filter-select[_ngcontent-%COMP%] {\n  min-width: 200px;\n}\n.filters-bar[_ngcontent-%COMP%]   .results-count[_ngcontent-%COMP%] {\n  margin-top: 10px;\n  font-size: 0.85rem;\n  color: var(--text-light);\n}\n.doctors-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));\n  gap: 20px;\n}\n.doctor-card[_ngcontent-%COMP%] {\n  transition: var(--transition);\n}\n.doctor-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  box-shadow: var(--shadow-md);\n}\n.doctor-card-body[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.doctor-top[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 14px;\n}\n.doc-avatar[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  flex-shrink: 0;\n  background: var(--primary-light);\n  border-radius: var(--radius-lg);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.6rem;\n  color: var(--primary-dark);\n}\n.doc-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.doc-info[_ngcontent-%COMP%]   .doc-name[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 2px;\n}\n.doc-info[_ngcontent-%COMP%]   .doc-spec[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 2px 8px;\n  border-radius: 12px;\n  margin-bottom: 6px;\n}\n.doc-info[_ngcontent-%COMP%]   .doc-rating[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n.doc-info[_ngcontent-%COMP%]   .doc-rating[_ngcontent-%COMP%]   .star[_ngcontent-%COMP%] {\n  color: #f39c12;\n  font-size: 0.72rem;\n}\n.doc-info[_ngcontent-%COMP%]   .doc-rating[_ngcontent-%COMP%]   .rating-val[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  margin-left: 4px;\n}\n.doc-info[_ngcontent-%COMP%]   .doc-rating[_ngcontent-%COMP%]   .review-count[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: var(--text-muted);\n}\n.doc-bio[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: var(--text-light);\n  line-height: 1.5;\n  margin-bottom: 14px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.doc-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n.doc-meta[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.8rem;\n  color: var(--text-light);\n}\n.doc-meta[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n  width: 14px;\n}\n.doc-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n@media (max-width: 600px) {\n  .filters-bar[_ngcontent-%COMP%]   .filters-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .filter-select[_ngcontent-%COMP%] {\n    min-width: unset;\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=doctor-list.component.css.map */"] });
var DoctorListComponent = _DoctorListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoctorListComponent, [{
    type: Component,
    args: [{ selector: "app-doctor-list", standalone: true, imports: [CommonModule, RouterLink, FormsModule, LoadingSpinnerComponent], template: `<div class="page-wrapper">
  <div class="container">
    <!-- Header -->
    <div class="page-header">
      <h1><i class="fas fa-user-md" style="color:var(--primary)"></i> Find a Doctor</h1>
      <p>Browse our qualified medical professionals and book your appointment</p>
    </div>

    <!-- Filters -->
    <div class="filters-bar card card-body mb-4">
      <div class="filters-row">
        <div class="search-bar" style="flex:1">
          <i class="fas fa-search"></i>
          <input type="text" class="form-control" [(ngModel)]="searchText"
            (ngModelChange)="applyFilter()" placeholder="Search by name or specialization...">
        </div>
        <div class="filter-select">
          <select class="form-control" [(ngModel)]="selectedSpec" (ngModelChange)="applyFilter()">
            <option value="">All Specializations</option>
            @for (spec of specializations; track spec) {
              <option [value]="spec">{{ spec }}</option>
            }
          </select>
        </div>
        @if (searchText || selectedSpec) {
          <button class="btn btn-secondary btn-sm" (click)="clearFilters()">
            <i class="fas fa-times"></i> Clear
          </button>
        }
      </div>
      <div class="results-count">
        <span>Showing <strong>{{ filtered.length }}</strong> doctor{{ filtered.length !== 1 ? 's' : '' }}</span>
      </div>
    </div>

    <!-- Loading -->
    @if (loading) {
      <app-loading-spinner message="Loading doctors..."></app-loading-spinner>
    }

    <!-- Results -->
    @if (!loading) {
      @if (filtered.length === 0) {
        <div class="empty-state">
          <div class="empty-icon"><i class="fas fa-user-md"></i></div>
          <h3>No doctors found</h3>
          <p>Try adjusting your search or filter criteria.</p>
          <button class="btn btn-outline-primary mt-4" (click)="clearFilters()">Clear Filters</button>
        </div>
      } @else {
        <div class="doctors-grid">
          @for (doctor of filtered; track doctor.id) {
            <div class="doctor-card card">
              <div class="doctor-card-body">
                <div class="doctor-top">
                  <div class="doc-avatar">
                    <i class="fas fa-user-md"></i>
                  </div>
                  <div class="doc-info">
                    <h3 class="doc-name">{{ doctor.name }}</h3>
                    <span class="doc-spec">{{ doctor.specialization }}</span>
                    <div class="doc-rating">
                      @for (filled of getStars(doctor.rating); track $index) {
                        <i [class]="filled ? 'fas fa-star' : 'far fa-star'" class="star"></i>
                      }
                      <span class="rating-val">{{ doctor.rating }}</span>
                      <span class="review-count">({{ doctor.reviewCount }} reviews)</span>
                    </div>
                  </div>
                </div>

                @if (doctor.bio) {
                  <p class="doc-bio">{{ doctor.bio }}</p>
                }

                <div class="doc-meta">
                  <div class="meta-item">
                    <i class="fas fa-briefcase"></i>
                    <span>{{ doctor.experience }} yrs experience</span>
                  </div>
                  <div class="meta-item">
                    <i class="fas fa-calendar-alt"></i>
                    <span>{{ doctor.availableSlots?.length || 0 }} slots available</span>
                  </div>
                </div>

                <div class="doc-actions">
                  <a [routerLink]="['/doctors', doctor.id]" class="btn btn-primary btn-sm" style="flex:1; justify-content:center">
                    <i class="fas fa-calendar-check"></i> Book Appointment
                  </a>
                  <a [routerLink]="['/doctors', doctor.id]" class="btn btn-outline-primary btn-sm">
                    <i class="fas fa-eye"></i>
                  </a>
                </div>
              </div>
            </div>
          }
        </div>
      }
    }
  </div>
</div>
`, styles: ["/* src/app/features/doctor-listing/doctor-list/doctor-list.component.scss */\n.filters-bar .filters-row {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  flex-wrap: wrap;\n}\n.filters-bar .filter-select {\n  min-width: 200px;\n}\n.filters-bar .results-count {\n  margin-top: 10px;\n  font-size: 0.85rem;\n  color: var(--text-light);\n}\n.doctors-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));\n  gap: 20px;\n}\n.doctor-card {\n  transition: var(--transition);\n}\n.doctor-card:hover {\n  transform: translateY(-3px);\n  box-shadow: var(--shadow-md);\n}\n.doctor-card-body {\n  padding: 24px;\n}\n.doctor-top {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 14px;\n}\n.doc-avatar {\n  width: 64px;\n  height: 64px;\n  flex-shrink: 0;\n  background: var(--primary-light);\n  border-radius: var(--radius-lg);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.6rem;\n  color: var(--primary-dark);\n}\n.doc-info {\n  flex: 1;\n}\n.doc-info .doc-name {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 2px;\n}\n.doc-info .doc-spec {\n  display: inline-block;\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 2px 8px;\n  border-radius: 12px;\n  margin-bottom: 6px;\n}\n.doc-info .doc-rating {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n.doc-info .doc-rating .star {\n  color: #f39c12;\n  font-size: 0.72rem;\n}\n.doc-info .doc-rating .rating-val {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: var(--text-dark);\n  margin-left: 4px;\n}\n.doc-info .doc-rating .review-count {\n  font-size: 0.75rem;\n  color: var(--text-muted);\n}\n.doc-bio {\n  font-size: 0.82rem;\n  color: var(--text-light);\n  line-height: 1.5;\n  margin-bottom: 14px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.doc-meta {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n.doc-meta .meta-item {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.8rem;\n  color: var(--text-light);\n}\n.doc-meta .meta-item i {\n  color: var(--primary);\n  width: 14px;\n}\n.doc-actions {\n  display: flex;\n  gap: 8px;\n}\n@media (max-width: 600px) {\n  .filters-bar .filters-row {\n    flex-direction: column;\n  }\n  .filter-select {\n    min-width: unset;\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=doctor-list.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoctorListComponent, { className: "DoctorListComponent", filePath: "src/app/features/doctor-listing/doctor-list/doctor-list.component.ts", lineNumber: 16 });
})();
export {
  DoctorListComponent
};
//# sourceMappingURL=chunk-HBDL4AF5.js.map
