import {
  CommonModule,
  Component,
  Input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵnextContext,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-4LHLV3GG.js";

// src/app/shared/components/loading-spinner/loading-spinner.component.ts
function LoadingSpinnerComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 2);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.message);
  }
}
var _LoadingSpinnerComponent = class _LoadingSpinnerComponent {
  constructor() {
    this.message = "";
    this.overlay = false;
  }
};
_LoadingSpinnerComponent.\u0275fac = function LoadingSpinnerComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LoadingSpinnerComponent)();
};
_LoadingSpinnerComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoadingSpinnerComponent, selectors: [["app-loading-spinner"]], inputs: { message: "message", overlay: "overlay" }, decls: 3, vars: 3, consts: [[1, "spinner-wrapper"], [1, "spinner"], [1, "spinner-msg"]], template: function LoadingSpinnerComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 0);
    \u0275\u0275domElement(1, "div", 1);
    \u0275\u0275conditionalCreate(2, LoadingSpinnerComponent_Conditional_2_Template, 2, 1, "p", 2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275classProp("overlay", ctx.overlay);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.message ? 2 : -1);
  }
}, dependencies: [CommonModule], styles: ["\n\n.spinner-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 40px;\n}\n.spinner-wrapper.overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(255, 255, 255, 0.8);\n  z-index: 9999;\n}\n.spinner[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--primary);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n}\n.spinner-msg[_ngcontent-%COMP%] {\n  margin-top: 12px;\n  color: var(--text-light);\n  font-size: 0.875rem;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=loading-spinner.component.css.map */"] });
var LoadingSpinnerComponent = _LoadingSpinnerComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoadingSpinnerComponent, [{
    type: Component,
    args: [{ selector: "app-loading-spinner", standalone: true, imports: [CommonModule], template: `
    <div class="spinner-wrapper" [class.overlay]="overlay">
      <div class="spinner"></div>
      @if (message) {
        <p class="spinner-msg">{{ message }}</p>
      }
    </div>
  `, styles: ["/* angular:styles/component:css;37445995649bd5bf5c19c0b4ca1aaf65eaf9d8acafced166a311ff5b660261b6;H:/iti_lecture/Angular/17 - Angular/project/healthcare-app/src/app/shared/components/loading-spinner/loading-spinner.component.ts */\n.spinner-wrapper {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 40px;\n}\n.spinner-wrapper.overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(255, 255, 255, 0.8);\n  z-index: 9999;\n}\n.spinner {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--primary);\n  border-radius: 50%;\n  animation: spin 0.7s linear infinite;\n}\n.spinner-msg {\n  margin-top: 12px;\n  color: var(--text-light);\n  font-size: 0.875rem;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=loading-spinner.component.css.map */\n"] }]
  }], null, { message: [{
    type: Input
  }], overlay: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoadingSpinnerComponent, { className: "LoadingSpinnerComponent", filePath: "src/app/shared/components/loading-spinner/loading-spinner.component.ts", lineNumber: 38 });
})();

export {
  LoadingSpinnerComponent
};
//# sourceMappingURL=chunk-4XLI6CUB.js.map
