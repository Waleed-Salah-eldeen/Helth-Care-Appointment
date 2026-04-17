import {
  environment
} from "./chunk-63O4K7RH.js";
import {
  HttpClient,
  Injectable,
  __spreadProps,
  __spreadValues,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-4LHLV3GG.js";

// src/app/core/services/prescription.service.ts
var _PrescriptionService = class _PrescriptionService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiUrl = environment.apiUrl;
  }
  getPatientPrescriptions(patientId) {
    return this.http.get(`${this.apiUrl}/prescriptions?patientId=${patientId}`);
  }
  getDoctorPrescriptions(doctorId) {
    return this.http.get(`${this.apiUrl}/prescriptions?doctorId=${doctorId}`);
  }
  getAppointmentPrescription(appointmentId) {
    return this.http.get(`${this.apiUrl}/prescriptions?appointmentId=${appointmentId}`);
  }
  createPrescription(data) {
    return this.http.post(`${this.apiUrl}/prescriptions`, __spreadProps(__spreadValues({}, data), {
      createdAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    }));
  }
  getPatientMedicalRecords(patientId) {
    return this.http.get(`${this.apiUrl}/medicalRecords?patientId=${patientId}`);
  }
  createMedicalRecord(data) {
    return this.http.post(`${this.apiUrl}/medicalRecords`, __spreadProps(__spreadValues({}, data), {
      date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    }));
  }
};
_PrescriptionService.\u0275fac = function PrescriptionService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PrescriptionService)();
};
_PrescriptionService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PrescriptionService, factory: _PrescriptionService.\u0275fac, providedIn: "root" });
var PrescriptionService = _PrescriptionService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PrescriptionService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  PrescriptionService
};
//# sourceMappingURL=chunk-KOMS7ZGL.js.map
