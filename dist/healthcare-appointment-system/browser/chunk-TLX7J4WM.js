import {
  environment
} from "./chunk-63O4K7RH.js";
import {
  Router
} from "./chunk-SRPEBT2G.js";
import {
  HttpClient,
  Injectable,
  __spreadProps,
  __spreadValues,
  inject,
  map,
  setClassMetadata,
  tap,
  ɵɵdefineInjectable
} from "./chunk-4LHLV3GG.js";

// src/app/core/services/auth.service.ts
var _AuthService = class _AuthService {
  constructor() {
    this.http = inject(HttpClient);
    this.router = inject(Router);
    this.apiUrl = environment.apiUrl;
  }
  login(email, password) {
    return this.http.get(`${this.apiUrl}/users?email=${email}&password=${password}`).pipe(map((users) => users.length > 0 ? users[0] : null), tap((user) => {
      if (user) {
        const fakeToken = btoa(`${user.id}:${user.role}:${Date.now()}`);
        localStorage.setItem("token", fakeToken);
        localStorage.setItem("currentUser", JSON.stringify(user));
      }
    }));
  }
  register(userData) {
    return this.http.post(`${this.apiUrl}/users`, __spreadProps(__spreadValues({}, userData), {
      createdAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    }));
  }
  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");
    this.router.navigate(["/login"]);
  }
  getCurrentUser() {
    const userStr = localStorage.getItem("currentUser");
    return userStr ? JSON.parse(userStr) : null;
  }
  getToken() {
    return localStorage.getItem("token");
  }
  isLoggedIn() {
    return !!this.getToken() && !!this.getCurrentUser();
  }
  getUserRole() {
    const user = this.getCurrentUser();
    return user ? user.role : null;
  }
  updateUser(id, data) {
    return this.http.put(`${this.apiUrl}/users/${id}`, data).pipe(tap((updated) => {
      localStorage.setItem("currentUser", JSON.stringify(updated));
    }));
  }
};
_AuthService.\u0275fac = function AuthService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AuthService)();
};
_AuthService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
var AuthService = _AuthService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  AuthService
};
//# sourceMappingURL=chunk-TLX7J4WM.js.map
