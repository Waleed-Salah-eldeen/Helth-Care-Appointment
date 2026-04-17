import {
  RouterLink
} from "./chunk-SRPEBT2G.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-4LHLV3GG.js";

// src/app/features/not-found/not-found.component.ts
var _NotFoundComponent = class _NotFoundComponent {
};
_NotFoundComponent.\u0275fac = function NotFoundComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _NotFoundComponent)();
};
_NotFoundComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NotFoundComponent, selectors: [["app-not-found"]], decls: 17, vars: 0, consts: [[1, "not-found-page"], [1, "not-found-content"], [1, "not-found-icon"], [1, "fas", "fa-heartbeat"], [1, "not-found-code"], [1, "not-found-title"], [1, "not-found-msg"], [1, "not-found-actions"], ["routerLink", "/", 1, "btn", "btn-primary", "btn-lg"], [1, "fas", "fa-home"], ["routerLink", "/doctors", 1, "btn", "btn-outline-primary", "btn-lg"], [1, "fas", "fa-user-md"]], template: function NotFoundComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
    \u0275\u0275element(3, "i", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h1", 4);
    \u0275\u0275text(5, "404");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2", 5);
    \u0275\u0275text(7, "Page Not Found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 6);
    \u0275\u0275text(9, "The page you're looking for doesn't exist or you don't have permission to view it.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 7)(11, "a", 8);
    \u0275\u0275element(12, "i", 9);
    \u0275\u0275text(13, " Go Home ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "a", 10);
    \u0275\u0275element(15, "i", 11);
    \u0275\u0275text(16, " Browse Doctors ");
    \u0275\u0275elementEnd()()()();
  }
}, dependencies: [RouterLink], styles: ["\n\n.not-found-page[_ngcontent-%COMP%] {\n  min-height: calc(100vh - 140px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 40px 20px;\n  background: var(--bg);\n}\n.not-found-content[_ngcontent-%COMP%] {\n  text-align: center;\n  max-width: 500px;\n}\n.not-found-icon[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 24px;\n  font-size: 2rem;\n  color: var(--primary);\n  animation: _ngcontent-%COMP%_pulse 2s ease-in-out infinite;\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0%, 100% {\n    transform: scale(1);\n  }\n  50% {\n    transform: scale(1.08);\n  }\n}\n.not-found-code[_ngcontent-%COMP%] {\n  font-size: 6rem;\n  font-weight: 800;\n  color: var(--primary-mid);\n  line-height: 1;\n  margin-bottom: 8px;\n}\n.not-found-title[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 12px;\n}\n.not-found-msg[_ngcontent-%COMP%] {\n  color: var(--text-light);\n  font-size: 1rem;\n  margin-bottom: 32px;\n  line-height: 1.6;\n}\n.not-found-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n  flex-wrap: wrap;\n}\n/*# sourceMappingURL=not-found.component.css.map */"] });
var NotFoundComponent = _NotFoundComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotFoundComponent, [{
    type: Component,
    args: [{ selector: "app-not-found", standalone: true, imports: [RouterLink], template: `
    <div class="not-found-page">
      <div class="not-found-content">
        <div class="not-found-icon"><i class="fas fa-heartbeat"></i></div>
        <h1 class="not-found-code">404</h1>
        <h2 class="not-found-title">Page Not Found</h2>
        <p class="not-found-msg">The page you're looking for doesn't exist or you don't have permission to view it.</p>
        <div class="not-found-actions">
          <a routerLink="/" class="btn btn-primary btn-lg">
            <i class="fas fa-home"></i> Go Home
          </a>
          <a routerLink="/doctors" class="btn btn-outline-primary btn-lg">
            <i class="fas fa-user-md"></i> Browse Doctors
          </a>
        </div>
      </div>
    </div>
  `, styles: ["/* angular:styles/component:css;d3c190a6a5d9554161dc3245ad95ad8ee703d2747b2922098618da8b9d68479b;H:/iti_lecture/Angular/17 - Angular/project/healthcare-app/src/app/features/not-found/not-found.component.ts */\n.not-found-page {\n  min-height: calc(100vh - 140px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 40px 20px;\n  background: var(--bg);\n}\n.not-found-content {\n  text-align: center;\n  max-width: 500px;\n}\n.not-found-icon {\n  width: 80px;\n  height: 80px;\n  background: var(--primary-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 24px;\n  font-size: 2rem;\n  color: var(--primary);\n  animation: pulse 2s ease-in-out infinite;\n}\n@keyframes pulse {\n  0%, 100% {\n    transform: scale(1);\n  }\n  50% {\n    transform: scale(1.08);\n  }\n}\n.not-found-code {\n  font-size: 6rem;\n  font-weight: 800;\n  color: var(--primary-mid);\n  line-height: 1;\n  margin-bottom: 8px;\n}\n.not-found-title {\n  font-size: 1.8rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 12px;\n}\n.not-found-msg {\n  color: var(--text-light);\n  font-size: 1rem;\n  margin-bottom: 32px;\n  line-height: 1.6;\n}\n.not-found-actions {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n  flex-wrap: wrap;\n}\n/*# sourceMappingURL=not-found.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NotFoundComponent, { className: "NotFoundComponent", filePath: "src/app/features/not-found/not-found.component.ts", lineNumber: 58 });
})();
export {
  NotFoundComponent
};
//# sourceMappingURL=chunk-BYCLKAUE.js.map
