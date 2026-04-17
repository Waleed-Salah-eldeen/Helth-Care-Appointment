import {
  environment
} from "./chunk-63O4K7RH.js";
import {
  HttpClient,
  HttpParams,
  Injectable,
  __spreadProps,
  __spreadValues,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-4LHLV3GG.js";

// src/app/core/services/doctor.service.ts
var _DoctorService = class _DoctorService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiUrl = environment.apiUrl;
  }
  getAllDoctors(filters) {
    let params = new HttpParams().set("role", "doctor");
    if (filters?.specialization) {
      params = params.set("specialization", filters.specialization);
    }
    if (filters?.name) {
      params = params.set("name_like", filters.name);
    }
    return this.http.get(`${this.apiUrl}/users`, { params });
  }
  getDoctorById(id) {
    return this.http.get(`${this.apiUrl}/users/${id}`);
  }
  updateDoctor(id, data) {
    return this.http.put(`${this.apiUrl}/users/${id}`, data);
  }
  deleteDoctor(id) {
    return this.http.delete(`${this.apiUrl}/users/${id}`);
  }
  createDoctor(data) {
    return this.http.post(`${this.apiUrl}/users`, __spreadProps(__spreadValues({}, data), {
      role: "doctor",
      rating: 0,
      reviewCount: 0,
      availableSlots: [],
      createdAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    }));
  }
  getAllPatients() {
    return this.http.get(`${this.apiUrl}/users?role=patient`);
  }
  getPatientById(id) {
    return this.http.get(`${this.apiUrl}/users/${id}`);
  }
};
_DoctorService.\u0275fac = function DoctorService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DoctorService)();
};
_DoctorService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DoctorService, factory: _DoctorService.\u0275fac, providedIn: "root" });
var DoctorService = _DoctorService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoctorService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  DoctorService
};
//# sourceMappingURL=chunk-AJPLAV3C.js.map
