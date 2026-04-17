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

// src/app/core/services/appointment.service.ts
var _AppointmentService = class _AppointmentService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiUrl = environment.apiUrl;
  }
  getPatientAppointments(patientId) {
    return this.http.get(`${this.apiUrl}/appointments?patientId=${patientId}`);
  }
  getDoctorAppointments(doctorId) {
    return this.http.get(`${this.apiUrl}/appointments?doctorId=${doctorId}`);
  }
  getDoctorAppointmentsByDate(doctorId, date) {
    return this.http.get(`${this.apiUrl}/appointments?doctorId=${doctorId}&date=${date}`);
  }
  getAllAppointments() {
    return this.http.get(`${this.apiUrl}/appointments`);
  }
  getAppointmentById(id) {
    return this.http.get(`${this.apiUrl}/appointments/${id}`);
  }
  bookAppointment(data) {
    return this.http.post(`${this.apiUrl}/appointments`, __spreadProps(__spreadValues({}, data), {
      status: "pending",
      createdAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    }));
  }
  updateAppointment(id, data) {
    return this.http.put(`${this.apiUrl}/appointments/${id}`, data);
  }
  cancelAppointment(id) {
    return this.http.delete(`${this.apiUrl}/appointments/${id}`);
  }
  getAppointmentsByStatus(status) {
    return this.http.get(`${this.apiUrl}/appointments?status=${status}`);
  }
};
_AppointmentService.\u0275fac = function AppointmentService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppointmentService)();
};
_AppointmentService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AppointmentService, factory: _AppointmentService.\u0275fac, providedIn: "root" });
var AppointmentService = _AppointmentService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppointmentService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  AppointmentService
};
//# sourceMappingURL=chunk-MQLUVEH3.js.map
