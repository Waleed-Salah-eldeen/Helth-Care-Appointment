import {
  Pipe,
  setClassMetadata,
  ɵɵdefinePipe
} from "./chunk-4LHLV3GG.js";

// src/app/shared/pipes/search.pipe.ts
var _SearchPipe = class _SearchPipe {
  transform(items, searchText, fields) {
    if (!items || !searchText || !fields.length)
      return items;
    const lower = searchText.toLowerCase();
    return items.filter((item) => fields.some((field) => {
      const val = item[field];
      return val && String(val).toLowerCase().includes(lower);
    }));
  }
};
_SearchPipe.\u0275fac = function SearchPipe_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SearchPipe)();
};
_SearchPipe.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "search", type: _SearchPipe, pure: true });
var SearchPipe = _SearchPipe;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SearchPipe, [{
    type: Pipe,
    args: [{ name: "search", standalone: true }]
  }], null, null);
})();

export {
  SearchPipe
};
//# sourceMappingURL=chunk-JUPXDOIS.js.map
