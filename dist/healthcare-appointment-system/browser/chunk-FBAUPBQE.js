import {
  PrescriptionService
} from "./chunk-KOMS7ZGL.js";
import {
  DateFormatPipe
} from "./chunk-YANHIX2V.js";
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
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-4LHLV3GG.js";

// src/app/features/patient/medical-records/medical-records.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.name;
function MedicalRecordsComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner");
  }
}
function MedicalRecordsComponent_Conditional_16_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 10);
    \u0275\u0275element(2, "i", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "No medical records");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Your medical history will appear here after your appointments.");
    \u0275\u0275elementEnd()();
  }
}
function MedicalRecordsComponent_Conditional_16_Conditional_0_Conditional_1_For_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "strong");
    \u0275\u0275text(2, "Notes:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rec_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", rec_r1.notes, " ");
  }
}
function MedicalRecordsComponent_Conditional_16_Conditional_0_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 13)(2, "div", 14)(3, "div", 15);
    \u0275\u0275element(4, "i", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "h3");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 17);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 18);
    \u0275\u0275element(11, "i", 19);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "dateFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(14, MedicalRecordsComponent_Conditional_16_Conditional_0_Conditional_1_For_2_Conditional_14_Template, 4, 1, "div", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const rec_r1 = ctx.$implicit;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(rec_r1.diagnosis);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Dr. ", rec_r1.doctorName, " \u2014 ", rec_r1.doctorSpec);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(13, 5, rec_r1.date, "long"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(rec_r1.notes ? 14 : -1);
  }
}
function MedicalRecordsComponent_Conditional_16_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275repeaterCreate(1, MedicalRecordsComponent_Conditional_16_Conditional_0_Conditional_1_For_2_Template, 15, 8, "div", 12, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.records);
  }
}
function MedicalRecordsComponent_Conditional_16_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, MedicalRecordsComponent_Conditional_16_Conditional_0_Conditional_0_Template, 7, 0, "div", 8)(1, MedicalRecordsComponent_Conditional_16_Conditional_0_Conditional_1_Template, 3, 0, "div", 9);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r1.records.length === 0 ? 0 : 1);
  }
}
function MedicalRecordsComponent_Conditional_16_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 10);
    \u0275\u0275element(2, "i", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "No prescriptions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Your prescriptions will appear here after your doctor visits.");
    \u0275\u0275elementEnd()();
  }
}
function MedicalRecordsComponent_Conditional_16_Conditional_1_Conditional_1_For_2_For_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const med_r3 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(med_r3.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(med_r3.dosage);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(med_r3.frequency);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(med_r3.duration);
  }
}
function MedicalRecordsComponent_Conditional_16_Conditional_1_Conditional_1_For_2_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "strong");
    \u0275\u0275text(2, "Notes:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const presc_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", presc_r4.notes);
  }
}
function MedicalRecordsComponent_Conditional_16_Conditional_1_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 13)(2, "div", 14)(3, "div", 22);
    \u0275\u0275element(4, "i", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "h3");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 17);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 18);
    \u0275\u0275element(11, "i", 19);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "dateFormat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 24)(15, "table")(16, "thead")(17, "tr")(18, "th");
    \u0275\u0275text(19, "Medication");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "th");
    \u0275\u0275text(21, "Dosage");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "th");
    \u0275\u0275text(23, "Frequency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "th");
    \u0275\u0275text(25, "Duration");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "tbody");
    \u0275\u0275repeaterCreate(27, MedicalRecordsComponent_Conditional_16_Conditional_1_Conditional_1_For_2_For_28_Template, 10, 4, "tr", null, _forTrack1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(29, MedicalRecordsComponent_Conditional_16_Conditional_1_Conditional_1_For_2_Conditional_29_Template, 4, 1, "div", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const presc_r4 = ctx.$implicit;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(presc_r4.diagnosis);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Dr. ", presc_r4.doctorName);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(13, 4, presc_r4.createdAt, "long"));
    \u0275\u0275advance(15);
    \u0275\u0275repeater(presc_r4.medications);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(presc_r4.notes ? 29 : -1);
  }
}
function MedicalRecordsComponent_Conditional_16_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275repeaterCreate(1, MedicalRecordsComponent_Conditional_16_Conditional_1_Conditional_1_For_2_Template, 30, 7, "div", 12, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.prescriptions);
  }
}
function MedicalRecordsComponent_Conditional_16_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, MedicalRecordsComponent_Conditional_16_Conditional_1_Conditional_0_Template, 7, 0, "div", 8)(1, MedicalRecordsComponent_Conditional_16_Conditional_1_Conditional_1_Template, 3, 0, "div", 9);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r1.prescriptions.length === 0 ? 0 : 1);
  }
}
function MedicalRecordsComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, MedicalRecordsComponent_Conditional_16_Conditional_0_Template, 2, 1);
    \u0275\u0275conditionalCreate(1, MedicalRecordsComponent_Conditional_16_Conditional_1_Template, 2, 1);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.activeTab === "records" ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeTab === "prescriptions" ? 1 : -1);
  }
}
var _MedicalRecordsComponent = class _MedicalRecordsComponent {
  constructor() {
    this.authService = inject(AuthService);
    this.prescriptionService = inject(PrescriptionService);
    this.doctorService = inject(DoctorService);
    this.user = this.authService.getCurrentUser();
    this.records = [];
    this.prescriptions = [];
    this.loading = true;
    this.activeTab = "records";
  }
  ngOnInit() {
    this.doctorService.getAllDoctors().subscribe((docs) => {
      this.prescriptionService.getPatientMedicalRecords(this.user.id).subscribe((recs) => {
        this.records = recs.map((r) => __spreadProps(__spreadValues({}, r), {
          doctorName: docs.find((d) => d.id === r.doctorId)?.name || "Unknown",
          doctorSpec: docs.find((d) => d.id === r.doctorId)?.specialization || ""
        }));
      });
      this.prescriptionService.getPatientPrescriptions(this.user.id).subscribe((prescs) => {
        this.prescriptions = prescs.map((p) => __spreadProps(__spreadValues({}, p), {
          doctorName: docs.find((d) => d.id === p.doctorId)?.name || "Unknown"
        }));
        this.loading = false;
      });
    });
  }
};
_MedicalRecordsComponent.\u0275fac = function MedicalRecordsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _MedicalRecordsComponent)();
};
_MedicalRecordsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MedicalRecordsComponent, selectors: [["app-medical-records"]], decls: 17, vars: 6, consts: [[1, "page-wrapper"], [1, "container"], [1, "page-header"], [1, "fas", "fa-file-medical", 2, "color", "var(--primary)"], [1, "tabs-bar", "mb-4"], [1, "tab-btn", 3, "click"], [1, "fas", "fa-notes-medical"], [1, "fas", "fa-prescription-bottle-alt"], [1, "empty-state"], [1, "records-list"], [1, "empty-icon"], [1, "fas", "fa-folder-open"], [1, "record-card", "card"], [1, "card-body"], [1, "record-header"], [1, "record-icon"], [1, "fas", "fa-file-medical-alt"], [1, "text-muted", "fs-sm"], [1, "record-date"], [1, "fas", "fa-calendar"], [1, "record-notes"], [1, "fas", "fa-prescription"], [1, "record-icon", 2, "background", "#ede9fe", "color", "#6d28d9"], [1, "fas", "fa-prescription-bottle"], [1, "medications-table"]], template: function MedicalRecordsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1");
    \u0275\u0275element(4, "i", 3);
    \u0275\u0275text(5, " Medical Records");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "View your health history and prescriptions");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 4)(9, "button", 5);
    \u0275\u0275listener("click", function MedicalRecordsComponent_Template_button_click_9_listener() {
      return ctx.activeTab = "records";
    });
    \u0275\u0275element(10, "i", 6);
    \u0275\u0275text(11, " Medical Records ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 5);
    \u0275\u0275listener("click", function MedicalRecordsComponent_Template_button_click_12_listener() {
      return ctx.activeTab = "prescriptions";
    });
    \u0275\u0275element(13, "i", 7);
    \u0275\u0275text(14, " Prescriptions ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(15, MedicalRecordsComponent_Conditional_15_Template, 1, 0, "app-loading-spinner");
    \u0275\u0275conditionalCreate(16, MedicalRecordsComponent_Conditional_16_Template, 2, 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(9);
    \u0275\u0275classProp("active", ctx.activeTab === "records");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx.activeTab === "prescriptions");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx.loading ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx.loading ? 16 : -1);
  }
}, dependencies: [CommonModule, LoadingSpinnerComponent, DateFormatPipe], styles: ["\n\n.tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  border-bottom: 2px solid var(--border);\n  margin-bottom: 24px;\n}\n.tab-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 10px 18px;\n  border: none;\n  background: none;\n  cursor: pointer;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: var(--text-light);\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  transition: var(--transition);\n  font-family: var(--font);\n  border-radius: var(--radius-sm) var(--radius-sm) 0 0;\n}\n.tab-btn[_ngcontent-%COMP%]:hover {\n  color: var(--primary-dark);\n  background: var(--primary-light);\n}\n.tab-btn.active[_ngcontent-%COMP%] {\n  color: var(--primary-dark);\n  border-bottom-color: var(--primary);\n  font-weight: 600;\n}\n.record-card[_ngcontent-%COMP%] {\n  background: var(--white);\n  border: 1.5px solid var(--border);\n  border-radius: var(--radius-lg);\n  padding: 20px;\n  margin-bottom: 16px;\n  transition: var(--transition);\n}\n.record-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--primary-mid);\n  box-shadow: var(--shadow);\n}\n.record-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 12px;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.record-diagnosis[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.record-doctor[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: var(--primary-dark);\n  font-weight: 500;\n  margin-top: 2px;\n}\n.record-notes[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  color: var(--text-light);\n  line-height: 1.6;\n  padding: 10px;\n  background: var(--bg);\n  border-radius: var(--radius);\n}\n.presc-card[_ngcontent-%COMP%] {\n  background: var(--white);\n  border: 1.5px solid var(--border);\n  border-radius: var(--radius-lg);\n  overflow: hidden;\n  margin-bottom: 16px;\n  transition: var(--transition);\n}\n.presc-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--primary-mid);\n  box-shadow: var(--shadow);\n}\n.med-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 10px 12px;\n  border-bottom: 1px solid var(--border-light);\n}\n.med-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.med-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n  margin-top: 3px;\n}\n.med-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.875rem;\n  color: var(--text-dark);\n}\n.med-details[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: var(--text-light);\n  margin-top: 2px;\n}\n/*# sourceMappingURL=medical-records.component.css.map */"] });
var MedicalRecordsComponent = _MedicalRecordsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MedicalRecordsComponent, [{
    type: Component,
    args: [{ selector: "app-medical-records", standalone: true, imports: [CommonModule, DateFormatPipe, LoadingSpinnerComponent], template: `<div class="page-wrapper">
  <div class="container">
    <div class="page-header">
      <h1><i class="fas fa-file-medical" style="color:var(--primary)"></i> Medical Records</h1>
      <p>View your health history and prescriptions</p>
    </div>

    <div class="tabs-bar mb-4">
      <button class="tab-btn" [class.active]="activeTab==='records'" (click)="activeTab='records'">
        <i class="fas fa-notes-medical"></i> Medical Records
      </button>
      <button class="tab-btn" [class.active]="activeTab==='prescriptions'" (click)="activeTab='prescriptions'">
        <i class="fas fa-prescription-bottle-alt"></i> Prescriptions
      </button>
    </div>

    @if (loading) { <app-loading-spinner></app-loading-spinner> }

    @if (!loading) {
      @if (activeTab === 'records') {
        @if (records.length === 0) {
          <div class="empty-state">
            <div class="empty-icon"><i class="fas fa-folder-open"></i></div>
            <h3>No medical records</h3>
            <p>Your medical history will appear here after your appointments.</p>
          </div>
        } @else {
          <div class="records-list">
            @for (rec of records; track rec.id) {
              <div class="record-card card">
                <div class="card-body">
                  <div class="record-header">
                    <div class="record-icon"><i class="fas fa-file-medical-alt"></i></div>
                    <div>
                      <h3>{{ rec.diagnosis }}</h3>
                      <span class="text-muted fs-sm">Dr. {{ rec.doctorName }} \u2014 {{ rec.doctorSpec }}</span>
                    </div>
                    <span class="record-date"><i class="fas fa-calendar"></i> {{ rec.date | dateFormat:'long' }}</span>
                  </div>
                  @if (rec.notes) {
                    <div class="record-notes">
                      <strong>Notes:</strong> {{ rec.notes }}
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        }
      }

      @if (activeTab === 'prescriptions') {
        @if (prescriptions.length === 0) {
          <div class="empty-state">
            <div class="empty-icon"><i class="fas fa-prescription"></i></div>
            <h3>No prescriptions</h3>
            <p>Your prescriptions will appear here after your doctor visits.</p>
          </div>
        } @else {
          <div class="records-list">
            @for (presc of prescriptions; track presc.id) {
              <div class="record-card card">
                <div class="card-body">
                  <div class="record-header">
                    <div class="record-icon" style="background:#ede9fe; color:#6d28d9"><i class="fas fa-prescription-bottle"></i></div>
                    <div>
                      <h3>{{ presc.diagnosis }}</h3>
                      <span class="text-muted fs-sm">Dr. {{ presc.doctorName }}</span>
                    </div>
                    <span class="record-date"><i class="fas fa-calendar"></i> {{ presc.createdAt | dateFormat:'long' }}</span>
                  </div>
                  <div class="medications-table">
                    <table>
                      <thead>
                        <tr><th>Medication</th><th>Dosage</th><th>Frequency</th><th>Duration</th></tr>
                      </thead>
                      <tbody>
                        @for (med of presc.medications; track med.name) {
                          <tr>
                            <td><strong>{{ med.name }}</strong></td>
                            <td>{{ med.dosage }}</td>
                            <td>{{ med.frequency }}</td>
                            <td>{{ med.duration }}</td>
                          </tr>
                        }
                      </tbody>
                    </table>
                  </div>
                  @if (presc.notes) {
                    <div class="record-notes"><strong>Notes:</strong> {{ presc.notes }}</div>
                  }
                </div>
              </div>
            }
          </div>
        }
      }
    }
  </div>
</div>
`, styles: ["/* src/app/features/patient/medical-records/medical-records.component.scss */\n.tabs {\n  display: flex;\n  gap: 4px;\n  border-bottom: 2px solid var(--border);\n  margin-bottom: 24px;\n}\n.tab-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 10px 18px;\n  border: none;\n  background: none;\n  cursor: pointer;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: var(--text-light);\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  transition: var(--transition);\n  font-family: var(--font);\n  border-radius: var(--radius-sm) var(--radius-sm) 0 0;\n}\n.tab-btn:hover {\n  color: var(--primary-dark);\n  background: var(--primary-light);\n}\n.tab-btn.active {\n  color: var(--primary-dark);\n  border-bottom-color: var(--primary);\n  font-weight: 600;\n}\n.record-card {\n  background: var(--white);\n  border: 1.5px solid var(--border);\n  border-radius: var(--radius-lg);\n  padding: 20px;\n  margin-bottom: 16px;\n  transition: var(--transition);\n}\n.record-card:hover {\n  border-color: var(--primary-mid);\n  box-shadow: var(--shadow);\n}\n.record-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 12px;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.record-diagnosis {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.record-doctor {\n  font-size: 0.82rem;\n  color: var(--primary-dark);\n  font-weight: 500;\n  margin-top: 2px;\n}\n.record-notes {\n  font-size: 0.875rem;\n  color: var(--text-light);\n  line-height: 1.6;\n  padding: 10px;\n  background: var(--bg);\n  border-radius: var(--radius);\n}\n.presc-card {\n  background: var(--white);\n  border: 1.5px solid var(--border);\n  border-radius: var(--radius-lg);\n  overflow: hidden;\n  margin-bottom: 16px;\n  transition: var(--transition);\n}\n.presc-card:hover {\n  border-color: var(--primary-mid);\n  box-shadow: var(--shadow);\n}\n.med-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 10px 12px;\n  border-bottom: 1px solid var(--border-light);\n}\n.med-item:last-child {\n  border-bottom: none;\n}\n.med-item i {\n  color: var(--primary);\n  margin-top: 3px;\n}\n.med-name {\n  font-weight: 600;\n  font-size: 0.875rem;\n  color: var(--text-dark);\n}\n.med-details {\n  font-size: 0.78rem;\n  color: var(--text-light);\n  margin-top: 2px;\n}\n/*# sourceMappingURL=medical-records.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MedicalRecordsComponent, { className: "MedicalRecordsComponent", filePath: "src/app/features/patient/medical-records/medical-records.component.ts", lineNumber: 16 });
})();
export {
  MedicalRecordsComponent
};
//# sourceMappingURL=chunk-FBAUPBQE.js.map
