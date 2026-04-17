import {
  Pipe,
  setClassMetadata,
  ɵɵdefinePipe
} from "./chunk-4LHLV3GG.js";

// src/app/shared/pipes/status-badge.pipe.ts
var _StatusBadgePipe = class _StatusBadgePipe {
  transform(status) {
    const map = {
      pending: "badge badge-pending",
      confirmed: "badge badge-confirmed",
      completed: "badge badge-completed",
      cancelled: "badge badge-cancelled"
    };
    return map[status] ?? "badge";
  }
};
_StatusBadgePipe.\u0275fac = function StatusBadgePipe_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _StatusBadgePipe)();
};
_StatusBadgePipe.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "statusBadge", type: _StatusBadgePipe, pure: true });
var StatusBadgePipe = _StatusBadgePipe;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StatusBadgePipe, [{
    type: Pipe,
    args: [{ name: "statusBadge", standalone: true }]
  }], null, null);
})();

export {
  StatusBadgePipe
};
//# sourceMappingURL=chunk-EEB6XHFF.js.map
