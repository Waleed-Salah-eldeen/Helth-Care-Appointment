import {
  Pipe,
  setClassMetadata,
  ɵɵdefinePipe
} from "./chunk-4LHLV3GG.js";

// src/app/shared/pipes/date-format.pipe.ts
var _DateFormatPipe = class _DateFormatPipe {
  transform(value, format = "short") {
    if (!value)
      return "";
    const date = new Date(value);
    if (isNaN(date.getTime()))
      return value;
    const options = format === "long" ? { year: "numeric", month: "long", day: "numeric" } : format === "time" ? { hour: "2-digit", minute: "2-digit" } : { year: "numeric", month: "short", day: "numeric" };
    return date.toLocaleDateString("en-US", options);
  }
};
_DateFormatPipe.\u0275fac = function DateFormatPipe_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DateFormatPipe)();
};
_DateFormatPipe.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "dateFormat", type: _DateFormatPipe, pure: true });
var DateFormatPipe = _DateFormatPipe;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DateFormatPipe, [{
    type: Pipe,
    args: [{ name: "dateFormat", standalone: true }]
  }], null, null);
})();

export {
  DateFormatPipe
};
//# sourceMappingURL=chunk-YANHIX2V.js.map
