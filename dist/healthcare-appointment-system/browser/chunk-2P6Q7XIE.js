import {
  CommonModule,
  Component,
  EventEmitter,
  Input,
  Output,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-4LHLV3GG.js";

// src/app/shared/components/confirm-dialog/confirm-dialog.component.ts
function ConfirmDialogComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 1);
    \u0275\u0275domListener("click", function ConfirmDialogComponent_Conditional_0_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCancel());
    });
    \u0275\u0275domElementStart(1, "div", 2);
    \u0275\u0275domListener("click", function ConfirmDialogComponent_Conditional_0_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275domElementStart(2, "div", 3);
    \u0275\u0275domElement(3, "i", 4);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "h3", 5);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "p", 6);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "div", 7)(9, "button", 8);
    \u0275\u0275domListener("click", function ConfirmDialogComponent_Conditional_0_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCancel());
    });
    \u0275\u0275text(10, "Cancel");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(11, "button", 9);
    \u0275\u0275domListener("click", function ConfirmDialogComponent_Conditional_0_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onConfirm());
    });
    \u0275\u0275text(12);
    \u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.message);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.confirmText);
  }
}
var _ConfirmDialogComponent = class _ConfirmDialogComponent {
  constructor() {
    this.visible = false;
    this.title = "Confirm Action";
    this.message = "Are you sure you want to proceed?";
    this.confirmText = "Confirm";
    this.confirmed = new EventEmitter();
    this.cancelled = new EventEmitter();
  }
  onConfirm() {
    this.confirmed.emit();
  }
  onCancel() {
    this.cancelled.emit();
  }
};
_ConfirmDialogComponent.\u0275fac = function ConfirmDialogComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ConfirmDialogComponent)();
};
_ConfirmDialogComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConfirmDialogComponent, selectors: [["app-confirm-dialog"]], inputs: { visible: "visible", title: "title", message: "message", confirmText: "confirmText" }, outputs: { confirmed: "confirmed", cancelled: "cancelled" }, decls: 1, vars: 1, consts: [[1, "dialog-backdrop"], [1, "dialog-backdrop", 3, "click"], [1, "dialog-box", 3, "click"], [1, "dialog-icon"], [1, "fas", "fa-exclamation-triangle"], [1, "dialog-title"], [1, "dialog-message"], [1, "dialog-actions"], [1, "btn", "btn-secondary", 3, "click"], [1, "btn", "btn-danger", 3, "click"]], template: function ConfirmDialogComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ConfirmDialogComponent_Conditional_0_Template, 13, 3, "div", 0);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.visible ? 0 : -1);
  }
}, dependencies: [CommonModule], styles: ["\n\n.dialog-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.4);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 2000;\n  padding: 20px;\n}\n.dialog-box[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: var(--radius-lg);\n  padding: 32px;\n  max-width: 400px;\n  width: 100%;\n  text-align: center;\n  box-shadow: var(--shadow-lg);\n  animation: _ngcontent-%COMP%_pop 0.2s ease;\n}\n@keyframes _ngcontent-%COMP%_pop {\n  from {\n    transform: scale(0.9);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.dialog-icon[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  background: #fee2e2;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px;\n  color: var(--danger);\n  font-size: 1.4rem;\n}\n.dialog-title[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 8px;\n}\n.dialog-message[_ngcontent-%COMP%] {\n  color: var(--text-light);\n  font-size: 0.9rem;\n  margin-bottom: 24px;\n}\n.dialog-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n}\n/*# sourceMappingURL=confirm-dialog.component.css.map */"] });
var ConfirmDialogComponent = _ConfirmDialogComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ConfirmDialogComponent, [{
    type: Component,
    args: [{ selector: "app-confirm-dialog", standalone: true, imports: [CommonModule], template: `
    @if (visible) {
      <div class="dialog-backdrop" (click)="onCancel()">
        <div class="dialog-box" (click)="$event.stopPropagation()">
          <div class="dialog-icon">
            <i class="fas fa-exclamation-triangle"></i>
          </div>
          <h3 class="dialog-title">{{ title }}</h3>
          <p class="dialog-message">{{ message }}</p>
          <div class="dialog-actions">
            <button class="btn btn-secondary" (click)="onCancel()">Cancel</button>
            <button class="btn btn-danger" (click)="onConfirm()">{{ confirmText }}</button>
          </div>
        </div>
      </div>
    }
  `, styles: ["/* angular:styles/component:css;137feaadaeafae5222a819f631784c9387ddcb5137884b4e5a090b6403fe3617;H:/iti_lecture/Angular/17 - Angular/project/healthcare-app/src/app/shared/components/confirm-dialog/confirm-dialog.component.ts */\n.dialog-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.4);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 2000;\n  padding: 20px;\n}\n.dialog-box {\n  background: #fff;\n  border-radius: var(--radius-lg);\n  padding: 32px;\n  max-width: 400px;\n  width: 100%;\n  text-align: center;\n  box-shadow: var(--shadow-lg);\n  animation: pop 0.2s ease;\n}\n@keyframes pop {\n  from {\n    transform: scale(0.9);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.dialog-icon {\n  width: 56px;\n  height: 56px;\n  background: #fee2e2;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px;\n  color: var(--danger);\n  font-size: 1.4rem;\n}\n.dialog-title {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 8px;\n}\n.dialog-message {\n  color: var(--text-light);\n  font-size: 0.9rem;\n  margin-bottom: 24px;\n}\n.dialog-actions {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n}\n/*# sourceMappingURL=confirm-dialog.component.css.map */\n"] }]
  }], null, { visible: [{
    type: Input
  }], title: [{
    type: Input
  }], message: [{
    type: Input
  }], confirmText: [{
    type: Input
  }], confirmed: [{
    type: Output
  }], cancelled: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConfirmDialogComponent, { className: "ConfirmDialogComponent", filePath: "src/app/shared/components/confirm-dialog/confirm-dialog.component.ts", lineNumber: 49 });
})();

export {
  ConfirmDialogComponent
};
//# sourceMappingURL=chunk-2P6Q7XIE.js.map
