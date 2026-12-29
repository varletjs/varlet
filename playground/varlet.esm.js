import { Comment as k0, Fragment as Be, Teleport as Hr, Transition as bn, TransitionGroup as $0, computed as C, createApp as C0, createBlock as $e, createCommentVNode as X, createElementBlock as k, createElementVNode as L, createSlots as Or, createTextVNode as Fe, createVNode as U, defineComponent as re, getCurrentInstance as St, guardReactiveProps as Vo, h as Fn, inject as Ru, isRef as Xv, isVNode as S0, mergeProps as Ge, nextTick as Ve, normalizeClass as p, normalizeProps as yt, normalizeStyle as Z, onActivated as ft, onBeforeMount as P0, onBeforeUnmount as Pt, onDeactivated as Ot, onMounted as Er, onUnmounted as Xt, onUpdated as zt, openBlock as b, provide as Vu, reactive as Cn, ref as O, renderList as We, renderSlot as F, resolveComponent as Q, resolveDirective as _e, resolveDynamicComponent as Gt, shallowReactive as O0, shallowRef as Gv, toDisplayString as me, unref as Lo, useSlots as z0, vModelText as Zv, vShow as wr, watch as ge, withCtx as le, withDirectives as qe, withKeys as kd, withModifiers as Nn } from "vue";
function Ke(e) {
  return Array.isArray(e);
}
function Un(e) {
  return typeof e == "function";
}
function On(e) {
  return typeof e == "string";
}
function or(e, ...n) {
  return Un(e) ? e(...n) : e;
}
function Za(e) {
  for (var n = 1; n < arguments.length; n++) {
    var r = arguments[n];
    for (var t in r) e[t] = r[t];
  }
  return e;
}
var T0 = {
  read: function(e) {
    return e[0] === '"' && (e = e.slice(1, -1)), e.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
  },
  write: function(e) {
    return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent);
  }
};
function Zl(e, n) {
  function r(a, o, i) {
    if (!(typeof document > "u")) {
      i = Za({}, n, i), typeof i.expires == "number" && (i.expires = new Date(Date.now() + i.expires * 864e5)), i.expires && (i.expires = i.expires.toUTCString()), a = encodeURIComponent(a).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
      var l = "";
      for (var s in i)
        i[s] && (l += "; " + s, i[s] !== !0 && (l += "=" + i[s].split(";")[0]));
      return document.cookie = a + "=" + e.write(o, a) + l;
    }
  }
  function t(a) {
    if (!(typeof document > "u" || arguments.length && !a)) {
      for (var o = document.cookie ? document.cookie.split("; ") : [], i = {}, l = 0; l < o.length; l++) {
        var s = o[l].split("="), u = s.slice(1).join("=");
        try {
          var d = decodeURIComponent(s[0]);
          if (i[d] = e.read(u, d), a === d) break;
        } catch {
        }
      }
      return a ? i[a] : i;
    }
  }
  return Object.create({
    set: r,
    get: t,
    remove: function(a, o) {
      r(a, "", Za({}, o, { expires: -1 }));
    },
    withAttributes: function(a) {
      return Zl(this.converter, Za({}, this.attributes, a));
    },
    withConverter: function(a) {
      return Zl(Za({}, this.converter, a), this.attributes);
    }
  }, {
    attributes: { value: Object.freeze(n) },
    converter: { value: Object.freeze(e) }
  });
}
var kA = Zl(T0, { path: "/" });
function hn(e, n, r) {
  return Math.min(r, Math.max(n, e));
}
function E0(e, n) {
  return hn(e, 0, n.length - 1);
}
function ua(e, n) {
  return Array.from({ length: e }, (r, t) => n(t));
}
function Dr() {
  return typeof window < "u";
}
function Fo() {
  return typeof globalThis < "u" ? globalThis : Dr() ? window : typeof global < "u" ? global : self;
}
var { hasOwnProperty: D0 } = Object.prototype;
function ma(e, n) {
  return D0.call(e, n);
}
function ho() {
  return Dr() && /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}
var B0 = Object.prototype.toString;
function I0(e) {
  return B0.call(e);
}
function En(e) {
  return I0(e).slice(8, -1);
}
function $d(e) {
  return En(e) === "ArrayBuffer";
}
function Ba(e) {
  return typeof e == "boolean";
}
function Cd(e) {
  return En(e) === "DataView";
}
function Jl(e) {
  return En(e) === "Date";
}
function Sd(e) {
  return En(e) === "DOMException";
}
function zr(e) {
  return e == null || e === "" || Ke(e) && !e.length;
}
function Pd(e) {
  return En(e) === "Error";
}
function Od(e) {
  return En(e) === "Map";
}
function Ql(e) {
  return typeof e == "object" && e !== null;
}
function Sn(e) {
  return En(e) === "Object";
}
function zd(e) {
  return En(e) === "RegExp";
}
function Td(e) {
  return En(e) === "Set";
}
function Ed(e) {
  return [
    "Int8Array",
    "Uint8Array",
    "Uint8ClampedArray",
    "Int16Array",
    "Uint16Array",
    "Int32Array",
    "Uint32Array",
    "Float32Array",
    "Float64Array",
    "BigInt64Array",
    "BigUint64Array"
  ].includes(En(e));
}
function M0(e, n, r) {
  const t = /* @__PURE__ */ new WeakMap(), a = /* @__PURE__ */ new WeakMap();
  function o(i, l, s, u) {
    if (r(i, l) === !0 || i === l || i !== i && l !== l) return !0;
    if (!Ql(i) || !Ql(l)) return i === l;
    if (i.constructor !== l.constructor) return !1;
    if (En(i) === "String" && En(l) === "String" || En(i) === "Number" && En(l) === "Number" || En(i) === "Boolean" && En(l) === "Boolean" || En(i) === "BigInt" && En(l) === "BigInt" || En(i) === "Symbol" && En(l) === "Symbol") return i.valueOf() === l.valueOf();
    if (Jl(i) && Jl(l)) return i.getTime() === l.getTime();
    if (zd(i) && zd(l)) return i.source === l.source && i.flags === l.flags;
    if (Pd(i) && Pd(l)) return i.name === l.name && i.message === l.message && i.cause === l.cause;
    if (Sd(i) && Sd(l)) return i.name === l.name && i.message === l.message;
    if (Ed(i) && Ed(l) || Cd(i) && Cd(l)) {
      if (i.byteLength !== l.byteLength) return !1;
      const d = new Uint8Array(i.buffer), c = new Uint8Array(l.buffer);
      return d.every((f, v) => f === c[v]);
    }
    if ($d(i) && $d(l)) {
      if (i.byteLength !== l.byteLength) return !1;
      const d = new Uint8Array(i), c = new Uint8Array(l);
      return d.every((f, v) => f === c[v]);
    }
    if (s.get(i) === l && u.get(l) === i) return !0;
    if (s.set(i, l), u.set(l, i), Od(i) && Od(l) || Td(i) && Td(l)) {
      if (i.size !== l.size) return !1;
      const d = [...i], c = [...l], f = d.every((v, g) => o(v, c[g], s, u));
      return s.delete(i), u.delete(l), f;
    }
    if (Ke(i) && Ke(l)) {
      if (i.length !== l.length) return !1;
      const d = i.every((c, f) => o(c, l[f], s, u));
      return s.delete(i), u.delete(l), d;
    }
    if (Sn(i) && Sn(l)) {
      const d = [...Object.keys(i), ...Object.getOwnPropertySymbols(i)], c = [...Object.keys(l), ...Object.getOwnPropertySymbols(l)];
      if (d.length !== c.length) return !1;
      const f = d.every((v) => o(i[v], l[v], s, u));
      return s.delete(i), u.delete(l), f;
    }
    return !1;
  }
  return o(e, n, t, a);
}
function Dd(e, n) {
  return M0(e, n, () => {
  });
}
function tr(e) {
  return typeof e == "number";
}
function Jv(e) {
  return tr(e) || On(e) && /^[-+]?\d+$/.test(e);
}
function Bt(e) {
  return !!e;
}
function Qv(e) {
  return e === window;
}
function A0() {
  return Dr() && "ontouchstart" in window;
}
function N0(e, n) {
  if (!e) throw new Error(n);
}
function G(e) {
  return e == null ? 0 : On(e) ? (e = parseFloat(e), e = Number.isNaN(e) ? 0 : e, e) : Ba(e) ? Number(e) : e;
}
function Vt(e, n) {
  if (e.length) {
    const r = e.indexOf(n);
    if (r > -1) return e.splice(r, 1);
  }
}
function xl(e) {
  return [...new Set(e)];
}
function R0(e, n, r = "start") {
  let t = r === "start" ? 0 : e.length - 1;
  for (; e.length > 0 && t >= 0 && t <= e.length - 1; ) {
    if (n(e[t], t, e)) return [e[t], t];
    r === "start" ? t++ : t--;
  }
  return [null, -1];
}
function V0(e) {
  return e.filter((n) => n != null);
}
function qr(e) {
  return Ke(e) ? e : [e];
}
function bo(e) {
  const n = Fo();
  n.cancelAnimationFrame ? n.cancelAnimationFrame(e) : n.clearTimeout(e);
}
function L0(...e) {
  return e.map((n) => {
    if (Ke(n)) {
      const [r, t, a = null] = n;
      return r ? t : a;
    }
    return n;
  });
}
function Lu(e) {
  return e = e.replace(/[-_](\w)/g, (n, r) => r.toUpperCase()), e.replace(e.charAt(0), e.charAt(0).toLowerCase());
}
function xv(e) {
  return e.replace(/([A-Z])/g, " $1").replace(/[_\s]+/g, "-").trim().replace(/^-/, "").toLowerCase();
}
function F0(e) {
  const n = Lu(e);
  return n.replace(n.charAt(0), n.charAt(0).toUpperCase());
}
function H0(e) {
  return (n) => {
    const r = `${e}-${n}`, t = (a) => a ? a[0] === "$" ? a.replace("$", e) : a.startsWith("--") ? `${r}${a}` : `${r}__${a}` : r;
    return {
      name: F0(r),
      n: t,
      classes: L0
    };
  };
}
function Lt(e) {
  const n = Fo();
  return n.requestAnimationFrame ? n.requestAnimationFrame(e) : n.setTimeout(e);
}
function Gn() {
  return new Promise((e) => {
    Lt(() => {
      Lt(e);
    });
  });
}
function Ur(e) {
  return window.getComputedStyle(e);
}
function $n(e) {
  if (Qv(e)) {
    const n = e.innerWidth, r = e.innerHeight, t = {
      x: 0,
      y: 0,
      top: 0,
      left: 0,
      right: n,
      bottom: r,
      width: n,
      height: r
    };
    return {
      ...t,
      toJSON: () => t
    };
  }
  return e.getBoundingClientRect();
}
function Fu(e) {
  const n = "scrollLeft" in e ? e.scrollLeft : e.scrollX;
  return Math.max(n, 0);
}
function kt(e) {
  const n = "scrollTop" in e ? e.scrollTop : e.scrollY;
  return Math.max(n, 0);
}
function U0(e) {
  const { top: n, bottom: r, left: t, right: a } = $n(e), { width: o, height: i } = $n(window);
  return t <= o && a >= 0 && n <= i && r >= 0;
}
function Ze(e) {
  e.cancelable !== !1 && e.preventDefault();
}
function Xr() {
  return new Promise((e) => {
    Lt(e);
  });
}
function _v(e) {
  return {
    ...e,
    set(n, r) {
      r != null && (On(r) || (r = JSON.stringify(r)), e.setItem(n, r));
    },
    get(n) {
      const r = e.getItem(n);
      try {
        return JSON.parse(r);
      } catch {
        return r;
      }
    },
    remove(n) {
      e.removeItem(n);
    }
  };
}
var $A = _v(Fo().sessionStorage), CA = _v(Fo().localStorage);
function S(e, ...n) {
  if (Ke(e)) return e.map((r) => r(...n));
  if (e) return e(...n);
}
function Hu(e, n = 200) {
  let r, t = 0;
  return function a(...o) {
    const i = performance.now(), l = i - t;
    t || (t = i), r && clearTimeout(r), l >= n ? (e.apply(this, o), t = i) : r = setTimeout(() => {
      a.apply(this, o);
    }, n - l);
  };
}
function Uu(e) {
  const n = Object.entries(e).reduce((f, [v, g]) => (f[v] = Sn(g) ? g.value : g, f), {}), r = Object.values(e);
  function t(f) {
    const v = c(f);
    return v?.label ? or(v.label) : "";
  }
  function a(f) {
    const v = c(f);
    return v?.description ? or(v.description) : "";
  }
  function o() {
    return r.map((f) => Sn(f) ? f.value : f);
  }
  function i() {
    return r.map((f) => Sn(f) && f.label ? or(f.label) : "");
  }
  function l() {
    return r.map((f) => Sn(f) && f.description ? or(f.description) : "");
  }
  function s(f) {
    const v = {};
    for (const g of Object.keys(f)) v[g] = or(f[g]);
    return v;
  }
  function u(f) {
    const v = c(f);
    return v ? s(v) : {
      value: f,
      label: "",
      description: ""
    };
  }
  function d() {
    return r.map((f) => Sn(f) ? s(f) : {
      value: f,
      label: "",
      description: ""
    });
  }
  function c(f) {
    return r.find((v) => Sn(v) && v.value === f);
  }
  return {
    ...n,
    values: o,
    label: t,
    description: a,
    labels: i,
    descriptions: l,
    option: u,
    options: d
  };
}
function j0(e) {
  const { from: n, to: r, duration: t = 300, frame: a = () => {
  }, timingFunction: o = (y) => y, onStateChange: i = () => {
  } } = e;
  let l = "pending", s = n;
  const u = r - n;
  let d, c, f, v = 0;
  function g() {
    if (l === "running" || l === "finished") return;
    $("running");
    const y = performance.now();
    c = c ?? y, v += f != null ? y - f : 0, f = void 0, T();
    function T() {
      d = Lt(() => {
        const z = hn((performance.now() - c - v) / t, 0, 1);
        if (s = u * o(z) + n, z >= 1) {
          $("finished"), a({
            value: r,
            done: !0
          });
          return;
        }
        a({
          value: s,
          done: !1
        }), T();
      });
    }
  }
  function h() {
    l === "running" && (bo(d), $("paused"), f = performance.now());
  }
  function m() {
    bo(d), $("pending"), s = n, d = void 0, c = void 0, f = void 0, v = 0;
  }
  function w() {
    return l;
  }
  function $(y) {
    l = y, i(y);
  }
  return {
    start: g,
    pause: h,
    reset: m,
    getState: w
  };
}
function Y0(e) {
  return new Promise((n) => {
    const r = new FileReader();
    r.onload = () => {
      n(r.result);
    }, r.readAsDataURL(e);
  });
}
function W0(e, n, r) {
  return n = hn(n ?? 0, -292, 292), n ? +`${r(`${e}e${n}`)}e${-n}` : r(e);
}
function _l(e, n = 0) {
  return W0(e, n, Math.floor);
}
function ar(e, n, r) {
  return N0(e, `Varlet [${n}]: ${r}`);
}
function K0(e, n) {
  console.warn(`Varlet [${e}]: ${n}`);
}
function Nt(e, n) {
  console.error(`Varlet [${e}]: ${n}`);
}
var q0 = (e) => e ? /^(http)|(\.*\/)/.test(e) : !1;
function zn(e) {
  let n = !1;
  Er(() => {
    e(), Ve(() => {
      n = !0;
    });
  }), ft(() => {
    n && e();
  });
}
function xe(e, n, r, t = {}) {
  if (!Dr()) return;
  const { passive: a = !1, capture: o = !1 } = t;
  let i = !1, l = !1;
  const s = (v) => Un(v) ? v() : Lo(v), u = (v) => {
    if (i || l) return;
    const g = s(v);
    g && (g.addEventListener(n, r, {
      passive: a,
      capture: o
    }), i = !0);
  }, d = (v) => {
    if (!i || l) return;
    const g = s(v);
    g && (g.removeEventListener(n, r, { capture: o }), i = !1);
  };
  let c;
  Xv(e) && (c = ge(() => e.value, (v, g) => {
    d(g), u(v);
  }));
  const f = () => {
    c?.(), d(e), l = !0;
  };
  return zn(() => {
    u(e);
  }), Pt(() => {
    d(e);
  }), Ot(() => {
    d(e);
  }), f;
}
function ep(e, n, r) {
  if (!Dr()) return;
  xe(document, n, (a) => {
    const o = Un(e) ? e() : Lo(e);
    o && !o.contains(a.target) && r(a);
  });
}
function Zt(e) {
  let n = !1;
  Ot(() => {
    n = !0, e();
  }), Xt(() => {
    n || e();
  });
}
function ju(e) {
  return e in St().provides;
}
function Dn(e) {
  if (!ju(e)) return {
    index: null,
    parentProvider: null,
    bindParent: null
  };
  const { childInstances: n, collect: r, clear: t, ...a } = Ru(e), o = St();
  return {
    index: C(() => n.indexOf(o)),
    parentProvider: a,
    bindParent: (s) => {
      Er(() => {
        Ve().then(() => {
          r(o, s);
        });
      }), Pt(() => {
        Ve().then(() => {
          t(o, s);
        });
      });
    }
  };
}
function X0(e) {
  const n = [], r = (t) => {
    if (t?.component) {
      r(t?.component.subTree);
      return;
    }
    Ke(t?.children) && t.children.forEach((a) => {
      S0(a) && (n.push(a), r(a));
    });
  };
  return r(e), n;
}
function Bn(e) {
  const n = St(), r = Cn([]), t = [], a = C(() => r.length), o = () => {
    const u = X0(n.subTree), d = r.map((f, v) => ({
      instance: f,
      provider: t[v]
    })), c = (f) => {
      const v = u.indexOf(f.vnode);
      return v === -1 ? Number.MAX_SAFE_INTEGER : v;
    };
    d.sort((f, v) => c(f.instance) - c(v.instance)), r.splice(0, r.length, ...d.map(({ instance: f }) => f)), t.splice(0, t.length, ...d.map(({ provider: f }) => f));
  }, i = (u, d) => {
    r.push(u), t.push(d), o();
  }, l = (u, d) => {
    Vt(r, u), Vt(t, d);
  }, s = (u) => {
    Vu(e, {
      childInstances: r,
      collect: i,
      clear: l,
      ...u
    });
  };
  return zt(o), {
    length: a,
    childInstances: r,
    childProviders: t,
    bindChildren: s
  };
}
function kr(e) {
  xe(() => window, "resize", e, { passive: !0 }), xe(() => window, "orientationchange", e, { passive: !0 });
}
function G0(e, n) {
  const r = O(!1);
  return ge(e, (t) => {
    n === t && (r.value = !0);
  }, { immediate: !0 }), r;
}
function Z0(e, n) {
  if (e > n) return "horizontal";
  if (n > e) return "vertical";
}
function Jt() {
  const e = O(0), n = O(0), r = O(0), t = O(0), a = O(0), o = O(0), i = O(0), l = O(0), s = O(0), u = O(0), d = O(), c = O(!1), f = O(!1), v = O(0), g = O(0);
  let h = null;
  const m = () => {
    e.value = 0, n.value = 0, r.value = 0, t.value = 0, a.value = 0, o.value = 0, i.value = 0, l.value = 0, s.value = 0, u.value = 0, d.value = void 0, c.value = !1, f.value = !1, v.value = 0, g.value = 0;
  };
  return {
    startX: e,
    startY: n,
    deltaX: r,
    deltaY: t,
    offsetX: a,
    offsetY: o,
    prevX: i,
    prevY: l,
    moveX: s,
    moveY: u,
    direction: d,
    touching: c,
    dragging: f,
    startTime: v,
    distance: g,
    resetTouch: m,
    startTouch: (P) => {
      m();
      const { clientX: R, clientY: H } = P.touches[0];
      e.value = R, n.value = H, i.value = R, l.value = H, c.value = !0, v.value = performance.now(), f.value = !1, h && window.cancelAnimationFrame(h);
    },
    moveTouch: (P) => {
      const { clientX: R, clientY: H } = P.touches[0];
      f.value = !0, r.value = R - e.value, t.value = H - n.value, a.value = Math.abs(r.value), o.value = Math.abs(t.value), g.value = Math.sqrt(a.value ** 2 + o.value ** 2), s.value = R - i.value, u.value = H - l.value, d.value || (d.value = Z0(a.value, o.value)), i.value = R, l.value = H;
    },
    endTouch: () => {
      c.value = !1, h = window.requestAnimationFrame(() => {
        f.value = !1;
      });
    },
    isReachTop: (P) => kt(P) === 0 && t.value > 0,
    isReachBottom: (P, R = 1) => {
      const { scrollHeight: H, clientHeight: I, scrollTop: N } = P, E = Math.abs(H - N - I);
      return t.value < 0 && E <= R;
    }
  };
}
function np() {
  const e = St(), n = xv(e.type.name), r = O(void 0);
  return Er(() => {
    r.value = `${n}-${e.uid}`;
  }), r;
}
function J0(e = {}) {
  const { initialWidth: n = 0, initialHeight: r = 0 } = e, t = O(n), a = O(r), o = () => {
    Dr() && (t.value = window.innerWidth, a.value = window.innerHeight);
  };
  return zn(o), kr(o), {
    width: t,
    height: a
  };
}
function wn(e, n, r = {}) {
  const { passive: t = !0, eventName: a, defaultValue: o, emit: i } = r, l = a ?? `onUpdate:${n.toString()}`, s = () => e[n] ?? o;
  if (!t) return C({
    get() {
      return s();
    },
    set(c) {
      i ? i(l, c) : S(e[l], c);
    }
  });
  const u = O(s());
  let d = !0;
  return ge(() => e[n], () => {
    d = !1, u.value = s(), Ve(() => {
      d = !0;
    });
  }), ge(() => u.value, (c) => {
    d && (i ? i(l, c) : S(e[l], c));
  }), u;
}
function Q0(e) {
  const n = O(a(e.from)), r = O("pending");
  let t = s();
  function a(u) {
    return Un(u) ? u() : u;
  }
  function o() {
    t.reset(), n.value = a(e.from), r.value = "pending", t = s();
  }
  function i() {
    t.start();
  }
  function l() {
    t.pause();
  }
  function s() {
    return j0({
      from: a(e.from),
      to: a(e.to),
      duration: e.duration ? a(e.duration) : 300,
      timingFunction: e.timingFunction,
      onStateChange(u) {
        r.value = u;
      },
      frame({ value: u, done: d }) {
        n.value = u, d && e.onFinished?.(n.value);
      }
    });
  }
  return {
    value: n,
    state: r,
    start: i,
    pause: l,
    reset: o
  };
}
function Yu(e, n) {
  if (!Dr() || typeof ResizeObserver > "u") return;
  let r, t, a = !1;
  const o = (d) => Un(d) ? d() : Lo(d), i = (d) => {
    if (a) return;
    const c = o(d);
    !c || c === t || (l(), r = new ResizeObserver(n), r.observe(c), t = c);
  }, l = () => {
    r?.disconnect(), r = void 0, t = void 0;
  };
  let s;
  Xv(e) && (s = ge(() => e.value, () => i(e)));
  const u = () => {
    s?.(), l(), a = !0;
  };
  return zn(() => i(e)), Pt(l), Ot(l), u;
}
var x0 = Object.defineProperty, _0 = Object.defineProperties, ey = Object.getOwnPropertyDescriptors, Bd = Object.getOwnPropertySymbols, ny = Object.prototype.hasOwnProperty, ry = Object.prototype.propertyIsEnumerable, Id = (e, n, r) => n in e ? x0(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, es = (e, n) => {
  for (var r in n || (n = {})) ny.call(n, r) && Id(e, r, n[r]);
  if (Bd)
    for (var r of Bd(n)) ry.call(n, r) && Id(e, r, n[r]);
  return e;
}, ty = (e, n) => _0(e, ey(n)), Md = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
});
function He(e, n) {
  return Ke(n) ? n.reduce((r, t) => (r[t] = e[t], r), {}) : e[n];
}
function se(e, n) {
  const r = n ?? e;
  return r.install = function(t) {
    const { name: a } = e;
    a && t.component(a, e);
  }, r;
}
function fe(e, n) {
  e.setPropsDefaults = function(r) {
    Object.entries(r).forEach(([t, a]) => {
      const o = n[t];
      if (o != null) {
        if (Sn(o)) {
          n[t] = ty(es({}, o), { default: a });
          return;
        }
        n[t] = {
          type: o,
          default: a
        };
      }
    });
  };
}
function ay(e) {
  const n = C0(e), r = document.createElement("div");
  return document.body.appendChild(r), {
    instance: n.mount(r),
    unmount() {
      n.unmount(), r.parentNode && document.body.removeChild(r);
    }
  };
}
function Qt(e, n = {}, r = {}) {
  const { unmount: t } = ay({ setup() {
    return () => Fn(e, es(es({}, n), r));
  } });
  return { unmountInstance: t };
}
function Ho(e) {
  const n = [];
  return e.forEach((r) => {
    if (r.type !== k0) {
      if (r.type === Be && Ke(r.children)) {
        n.push(...Ho(r.children));
        return;
      }
      n.push(r);
    }
  }), n;
}
function Ad(e) {
  return Sn(e) && Un(e.safeParseAsync);
}
function oy(e) {
  return Sn(e) && ma(e, "success");
}
function xn() {
  const e = O(""), n = (a, o, i) => Md(null, null, function* () {
    const l = qr(a).filter((u) => Ad(u) || Un(u)), s = yield Promise.all(l.map((u) => Ad(u) ? u.safeParseAsync(o) : u(o, i)));
    return r(), !s.some((u) => {
      if (oy(u)) {
        if (u.success === !1)
          return e.value = u.error.issues[0].message, !0;
      } else if (u !== !0)
        return e.value = String(u), !0;
      return !1;
    });
  }), r = () => {
    e.value = "";
  };
  return {
    errorMessage: e,
    validate: n,
    resetValidation: r,
    validateWithTrigger: (a, o, i, l, s) => Md(null, null, function* () {
      a.includes(o) && (yield n(i, l, s)) && (e.value = "");
    })
  };
}
function iy(e) {
  xe(() => window, "hashchange", e), xe(() => window, "popstate", e);
}
function Tt() {
  const e = O(!1);
  return ft(() => {
    e.value = !1;
  }), Ot(() => {
    e.value = !0;
  }), { disabled: e };
}
var te = H0("var");
function V(e) {
  return {
    type: [Function, Array],
    default: e
  };
}
function Tn(e, n) {
  return e === !1 ? null : (e === !0 && n && (e = n), `var-elevation--${e}`);
}
var ir = re({
  props: {
    is: { type: [
      String,
      Number,
      Boolean,
      Object,
      Array
    ] },
    tag: {
      type: String,
      default: "span"
    }
  },
  setup(e) {
    return () => On(e.is) ? Fn(e.tag, e.is) : e.is;
  }
}), rp = {
  dialogTitle: "تنبيه",
  dialogConfirmButtonText: "تأكيد",
  dialogCancelButtonText: "إلغاء",
  actionSheetTitle: "حدد أحد الخيارات",
  listLoadingText: "جارٍ التحميل",
  listFinishedText: "لا مزيد",
  listErrorText: "تعذّر التحميل",
  pickerTitle: "اختر",
  pickerConfirmButtonText: "تأكيد",
  pickerCancelButtonText: "إلغاء",
  datePickerMonthDict: {
    "01": {
      name: "يناير",
      abbr: "يناير"
    },
    "02": {
      name: "فبراير",
      abbr: "فبراير"
    },
    "03": {
      name: "مارس",
      abbr: "مارس"
    },
    "04": {
      name: "أبريل",
      abbr: "أبريل"
    },
    "05": {
      name: "مايو",
      abbr: "مايو"
    },
    "06": {
      name: "يونيو",
      abbr: "يونيو"
    },
    "07": {
      name: "يوليو",
      abbr: "يوليو"
    },
    "08": {
      name: "أغسطس",
      abbr: "أغسطس"
    },
    "09": {
      name: "سبتمبر",
      abbr: "سبتمبر"
    },
    10: {
      name: "أكتوبر",
      abbr: "أكتوبر"
    },
    11: {
      name: "نوفمبر",
      abbr: "نوفمبر"
    },
    12: {
      name: "ديسمبر",
      abbr: "ديسمبر"
    }
  },
  datePickerWeekDict: {
    0: {
      name: "الأحد",
      abbr: "ح"
    },
    1: {
      name: "الاثنين",
      abbr: "ن"
    },
    2: {
      name: "الثلاثاء",
      abbr: "ث"
    },
    3: {
      name: "الأربعاء",
      abbr: "ر"
    },
    4: {
      name: "الخميس",
      abbr: "خ"
    },
    5: {
      name: "الجمعة",
      abbr: "ج"
    },
    6: {
      name: "السبت",
      abbr: "س"
    }
  },
  datePickerSelected: " محدد",
  datePickerHint: "حدد التاريخ",
  datePickerYearHint: "حدد السنة",
  datePickerMonthHint: "حدد الشهر",
  datePickerFormatTitle: ({ weekName: e, monthName: n, day: r }) => `${e}, ${n} ${G(r)}`,
  paginationItem: "",
  paginationPage: "صفحة",
  paginationJump: "انتقال إلى",
  timePickerHint: "حدد الوقت",
  selectEmptyText: "لا توجد بيانات",
  dataTableEmptyText: "لا توجد بيانات"
}, tp = {
  dialogTitle: "Hint",
  dialogConfirmButtonText: "Confirm",
  dialogCancelButtonText: "Cancel",
  actionSheetTitle: "Select One",
  listLoadingText: "Loading",
  listFinishedText: "No more",
  listErrorText: "Load fail",
  pickerTitle: "Pick it",
  pickerConfirmButtonText: "Confirm",
  pickerCancelButtonText: "Cancel",
  datePickerMonthDict: {
    "01": {
      name: "January",
      abbr: "JAN"
    },
    "02": {
      name: "February",
      abbr: "FEB"
    },
    "03": {
      name: "March",
      abbr: "MAR"
    },
    "04": {
      name: "April",
      abbr: "APR"
    },
    "05": {
      name: "May",
      abbr: "MAY"
    },
    "06": {
      name: "June",
      abbr: "JUN"
    },
    "07": {
      name: "July",
      abbr: "JUL"
    },
    "08": {
      name: "August",
      abbr: "AUG"
    },
    "09": {
      name: "September",
      abbr: "SEP"
    },
    10: {
      name: "October",
      abbr: "OCT"
    },
    11: {
      name: "November",
      abbr: "NOV"
    },
    12: {
      name: "December",
      abbr: "DEC"
    }
  },
  datePickerWeekDict: {
    0: {
      name: "Sunday",
      abbr: "S"
    },
    1: {
      name: "Monday",
      abbr: "M"
    },
    2: {
      name: "Tuesday",
      abbr: "T"
    },
    3: {
      name: "Wednesday",
      abbr: "W"
    },
    4: {
      name: "Thursday",
      abbr: "T"
    },
    5: {
      name: "Friday",
      abbr: "F"
    },
    6: {
      name: "Saturday",
      abbr: "S"
    }
  },
  datePickerSelected: " selected",
  datePickerHint: "SELECT DATE",
  datePickerYearHint: "SELECT YEAR",
  datePickerMonthHint: "SELECT MONTH",
  paginationItem: "",
  paginationPage: "page",
  paginationJump: "Go to",
  timePickerHint: "SELECT TIME",
  selectEmptyText: "No Data",
  dataTableEmptyText: "No Data"
}, ap = {
  dialogTitle: "اشاره",
  dialogConfirmButtonText: "تایید",
  dialogCancelButtonText: "لغو",
  actionSheetTitle: "انتخاب یک مورد",
  listLoadingText: "در حال بارگزاری",
  listFinishedText: "مورد دیگری وجود ندارد",
  listErrorText: "بارگزاری ناموفق",
  pickerTitle: "انتخاب کنید",
  pickerConfirmButtonText: "تایید",
  pickerCancelButtonText: "لغو",
  datePickerMonthDict: {
    "01": {
      name: "ژانویه",
      abbr: "JAN"
    },
    "02": {
      name: "فوریه",
      abbr: "FEB"
    },
    "03": {
      name: "مارس",
      abbr: "MAR"
    },
    "04": {
      name: "آوریل",
      abbr: "APR"
    },
    "05": {
      name: "مه",
      abbr: "MAY"
    },
    "06": {
      name: "ژوئن",
      abbr: "JUN"
    },
    "07": {
      name: "جولای",
      abbr: "JUL"
    },
    "08": {
      name: "آگوست",
      abbr: "AUG"
    },
    "09": {
      name: "سپتامبر",
      abbr: "SEP"
    },
    10: {
      name: "اوکتبر",
      abbr: "OCT"
    },
    11: {
      name: "نوامبر",
      abbr: "NOV"
    },
    12: {
      name: "دسامبر",
      abbr: "DEC"
    }
  },
  datePickerWeekDict: {
    0: {
      name: "یکشنبه",
      abbr: "S"
    },
    1: {
      name: "دوشنبه",
      abbr: "M"
    },
    2: {
      name: "سه‌شنبه",
      abbr: "T"
    },
    3: {
      name: "چهارشنبه",
      abbr: "W"
    },
    4: {
      name: "پنجشنبه",
      abbr: "T"
    },
    5: {
      name: "جمعه",
      abbr: "F"
    },
    6: {
      name: "شنبه",
      abbr: "S"
    }
  },
  datePickerSelected: " انتخاب شده",
  datePickerHint: "انتخاب تاریخ",
  datePickerYearHint: "انتخاب سال",
  datePickerMonthHint: "انتخاب ماه",
  paginationItem: "",
  paginationPage: "صفحه",
  paginationJump: "برو به",
  timePickerHint: "انتخاب زمان",
  selectEmptyText: "داده‌ای وجود ندارد",
  dataTableEmptyText: "داده‌ای وجود ندارد"
}, op = {
  dialogTitle: "確認",
  dialogConfirmButtonText: "確認",
  dialogCancelButtonText: "キャンセル",
  actionSheetTitle: "いずれかを選択",
  listLoadingText: "読み込み中",
  listFinishedText: "以上です",
  listErrorText: "読み込み失敗",
  pickerTitle: "選択してください",
  pickerConfirmButtonText: "確認",
  pickerCancelButtonText: "キャンセル",
  datePickerMonthDict: {
    "01": {
      name: "1月",
      abbr: "1月"
    },
    "02": {
      name: "2月",
      abbr: "2月"
    },
    "03": {
      name: "3月",
      abbr: "3月"
    },
    "04": {
      name: "4月",
      abbr: "4月"
    },
    "05": {
      name: "5月",
      abbr: "5月"
    },
    "06": {
      name: "6月",
      abbr: "6月"
    },
    "07": {
      name: "7月",
      abbr: "7月"
    },
    "08": {
      name: "8月",
      abbr: "8月"
    },
    "09": {
      name: "9月",
      abbr: "9月"
    },
    10: {
      name: "10月",
      abbr: "10月"
    },
    11: {
      name: "11月",
      abbr: "11月"
    },
    12: {
      name: "12月",
      abbr: "12月"
    }
  },
  datePickerWeekDict: {
    0: {
      name: "日曜日",
      abbr: "日"
    },
    1: {
      name: "月曜日",
      abbr: "月"
    },
    2: {
      name: "火曜日",
      abbr: "火"
    },
    3: {
      name: "水曜日",
      abbr: "水"
    },
    4: {
      name: "木曜日",
      abbr: "木"
    },
    5: {
      name: "金曜日",
      abbr: "金"
    },
    6: {
      name: "土曜日",
      abbr: "土"
    }
  },
  datePickerSelected: "件選択済み",
  datePickerHint: "日付を選択",
  datePickerYearHint: "年を選択",
  datePickerMonthHint: "月を選択",
  paginationItem: "件",
  paginationPage: "ページ",
  paginationJump: "ジャンプ",
  timePickerHint: "時間を選択",
  selectEmptyText: "データがありません",
  dataTableEmptyText: "データがありません"
}, Wu = {
  dialogTitle: "提示",
  dialogConfirmButtonText: "确认",
  dialogCancelButtonText: "取消",
  actionSheetTitle: "请选择",
  listLoadingText: "加载中",
  listFinishedText: "没有更多了",
  listErrorText: "加载失败",
  pickerTitle: "请选择",
  pickerConfirmButtonText: "确认",
  pickerCancelButtonText: "取消",
  datePickerMonthDict: {
    "01": {
      name: "一月",
      abbr: "一月"
    },
    "02": {
      name: "二月",
      abbr: "二月"
    },
    "03": {
      name: "三月",
      abbr: "三月"
    },
    "04": {
      name: "四月",
      abbr: "四月"
    },
    "05": {
      name: "五月",
      abbr: "五月"
    },
    "06": {
      name: "六月",
      abbr: "六月"
    },
    "07": {
      name: "七月",
      abbr: "七月"
    },
    "08": {
      name: "八月",
      abbr: "八月"
    },
    "09": {
      name: "九月",
      abbr: "九月"
    },
    10: {
      name: "十月",
      abbr: "十月"
    },
    11: {
      name: "十一月",
      abbr: "十一月"
    },
    12: {
      name: "十二月",
      abbr: "十二月"
    }
  },
  datePickerWeekDict: {
    0: {
      name: "星期日",
      abbr: "日"
    },
    1: {
      name: "星期一",
      abbr: "一"
    },
    2: {
      name: "星期二",
      abbr: "二"
    },
    3: {
      name: "星期三",
      abbr: "三"
    },
    4: {
      name: "星期四",
      abbr: "四"
    },
    5: {
      name: "星期五",
      abbr: "五"
    },
    6: {
      name: "星期六",
      abbr: "六"
    }
  },
  datePickerSelected: "个被选择",
  datePickerHint: "选择日期",
  datePickerYearHint: "选择年份",
  datePickerMonthHint: "选择月份",
  paginationItem: "条",
  paginationPage: "页",
  paginationJump: "前往",
  timePickerHint: "选择时间",
  selectEmptyText: "暂无数据",
  dataTableEmptyText: "暂无数据"
}, Ku = {
  dialogTitle: "提示",
  dialogConfirmButtonText: "確認",
  dialogCancelButtonText: "取消",
  actionSheetTitle: "請選擇",
  listLoadingText: "載入中",
  listFinishedText: "沒有更多了",
  listErrorText: "載入失敗",
  pickerTitle: "請選擇",
  pickerConfirmButtonText: "確認",
  pickerCancelButtonText: "取消",
  datePickerMonthDict: {
    "01": {
      name: "一月",
      abbr: "一月"
    },
    "02": {
      name: "二月",
      abbr: "二月"
    },
    "03": {
      name: "三月",
      abbr: "三月"
    },
    "04": {
      name: "四月",
      abbr: "四月"
    },
    "05": {
      name: "五月",
      abbr: "五月"
    },
    "06": {
      name: "六月",
      abbr: "六月"
    },
    "07": {
      name: "七月",
      abbr: "七月"
    },
    "08": {
      name: "八月",
      abbr: "八月"
    },
    "09": {
      name: "九月",
      abbr: "九月"
    },
    10: {
      name: "十月",
      abbr: "十月"
    },
    11: {
      name: "十一月",
      abbr: "十一月"
    },
    12: {
      name: "十二月",
      abbr: "十二月"
    }
  },
  datePickerWeekDict: {
    0: {
      name: "星期日",
      abbr: "日"
    },
    1: {
      name: "星期一",
      abbr: "一"
    },
    2: {
      name: "星期二",
      abbr: "二"
    },
    3: {
      name: "星期三",
      abbr: "三"
    },
    4: {
      name: "星期四",
      abbr: "四"
    },
    5: {
      name: "星期五",
      abbr: "五"
    },
    6: {
      name: "星期六",
      abbr: "六"
    }
  },
  datePickerSelected: "個被選擇",
  datePickerHint: "選擇日期",
  datePickerYearHint: "選擇年份",
  datePickerMonthHint: "選擇月份",
  paginationItem: "條",
  paginationPage: "頁",
  paginationJump: "前往",
  timePickerHint: "選擇時間",
  selectEmptyText: "暫無數據",
  dataTableEmptyText: "暫無數據"
}, ip = Ku, ly = Object.defineProperty, Nd = Object.getOwnPropertySymbols, sy = Object.prototype.hasOwnProperty, uy = Object.prototype.propertyIsEnumerable, Rd = (e, n, r) => n in e ? ly(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, Vd = (e, n) => {
  for (var r in n || (n = {})) sy.call(n, r) && Rd(e, r, n[r]);
  if (Nd)
    for (var r of Nd(n)) uy.call(n, r) && Rd(e, r, n[r]);
  return e;
};
function qu() {
  const e = O({}), n = O({}), r = (i, l) => {
    l.lang = i, e.value[i] = l;
  }, t = (i) => {
    if (!e.value[i])
      return console.warn(`The ${i} does not exist. You can mount a language message using the add method`), {};
    n.value = e.value[i];
  };
  return {
    messages: e,
    currentMessage: n,
    add: r,
    use: t,
    merge: (i, l) => {
      if (!e.value[i]) {
        console.warn(`The ${i} does not exist. You can mount a language message using the add method`);
        return;
      }
      e.value[i] = Vd(Vd({}, e.value[i]), l), t(i);
    },
    t: (i) => {
      if (ma(n.value, i)) return n.value[i];
    }
  };
}
var { messages: lp, currentMessage: sp, add: Xu, use: Gu, merge: up, t: mn } = qu();
Xu("zh-CN", Wu);
Gu("zh-CN");
var SA = {
  zhCN: Wu,
  enUS: tp,
  zhTW: Ku,
  zhHK: ip,
  faIR: ap,
  jaJP: op,
  arEG: rp,
  messages: lp,
  currentMessage: sp,
  add: Xu,
  use: Gu,
  merge: up,
  t: mn,
  useLocale: qu
}, ns = {
  zhCN: Wu,
  enUS: tp,
  zhTW: Ku,
  zhHK: ip,
  faIR: ap,
  jaJP: op,
  arEG: rp,
  messages: lp,
  currentMessage: sp,
  add: Xu,
  use: Gu,
  merge: up,
  t: mn,
  useLocale: qu
}, rs = /* @__PURE__ */ Symbol("LOCALE_PROVIDER_KEY");
function dy(e) {
  Vu(rs, e);
}
function $r() {
  return ju(rs) ? Ru(rs) : { t: null };
}
var dp = {
  locks: {},
  zIndex: 2e3,
  enableRipple: !0
}, PA = Cn(dp), vr = Cn(dp), { n: Ld } = te("");
function cp() {
  Object.keys(vr.locks).length <= 0 ? document.body.classList.remove(Ld("$--lock")) : document.body.classList.add(Ld("$--lock"));
}
function Ja(e) {
  vr.locks[e] = 1, cp();
}
function Qa(e) {
  delete vr.locks[e], cp();
}
function Ia(e, n) {
  const { uid: r } = St();
  n && ge(n, (t) => {
    t === !1 ? Qa(r) : t === !0 && e() === !0 && Ja(r);
  }), ge(e, (t) => {
    n && n() === !1 || (t === !0 ? Ja(r) : Qa(r));
  }), P0(() => {
    n && n() === !1 || e() === !0 && Ja(r);
  }), Xt(() => {
    n && n() === !1 || e() === !0 && Qa(r);
  }), ft(() => {
    n && n() === !1 || e() === !0 && Ja(r);
  }), Ot(() => {
    n && n() === !1 || e() === !0 && Qa(r);
  });
}
var Qr = [];
function Zu(e, n) {
  const { uid: r } = St();
  ge(e, (i) => {
    i && !o(r) ? a() : setTimeout(() => {
      Vt(Qr, o(r));
    });
  }), zn(() => {
    e() && a();
  }), Zt(() => {
    Vt(Qr, o(r));
  });
  function t() {
    return Qr.length === 0 ? !0 : (Qr.sort((i, l) => i.zIndex.value - l.zIndex.value), Qr[Qr.length - 1].uid === r);
  }
  function a() {
    o(r) || Qr.push({
      uid: r,
      zIndex: n
    });
  }
  function o(i) {
    return Qr.find((l) => l.uid === i);
  }
  return { onStackTop: t };
}
function Ma(e, n) {
  const r = O(vr.zIndex);
  return ge(e, (t) => {
    t && (vr.zIndex += n, r.value = vr.zIndex);
  }, { immediate: !0 }), { zIndex: r };
}
var xt = {
  show: Boolean,
  position: {
    type: String,
    default: "center"
  },
  transition: String,
  overlay: {
    type: Boolean,
    default: !0
  },
  overlayClass: String,
  overlayStyle: Object,
  lockScroll: {
    type: Boolean,
    default: !0
  },
  closeOnClickOverlay: {
    type: Boolean,
    default: !0
  },
  closeOnKeyEscape: {
    type: Boolean,
    default: !0
  },
  defaultStyle: {
    type: Boolean,
    default: !0
  },
  zIndex: Number,
  safeArea: Boolean,
  safeAreaTop: Boolean,
  teleport: {
    type: [
      String,
      Object,
      Boolean
    ],
    default: "body"
  },
  onOpen: V(),
  onOpened: V(),
  onClose: V(),
  onClosed: V(),
  onKeyEscape: V(),
  onClickOverlay: V(),
  "onUpdate:show": V(),
  onRouteChange: V()
}, fp = /* @__PURE__ */ Symbol("POPUP_BIND_POPUP_ITEM_KEY");
function vp() {
  const { bindParent: e, parentProvider: n, index: r } = Dn(fp);
  return {
    index: r,
    popup: n,
    bindPopup: e
  };
}
function cy() {
  const { bindChildren: e, childProviders: n, length: r } = Bn(fp);
  return {
    length: r,
    popupItems: n,
    bindPopupItems: e
  };
}
var fy = Object.defineProperty, Fd = Object.getOwnPropertySymbols, vy = Object.prototype.hasOwnProperty, py = Object.prototype.propertyIsEnumerable, Hd = (e, n, r) => n in e ? fy(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, my = (e, n) => {
  for (var r in n || (n = {})) vy.call(n, r) && Hd(e, r, n[r]);
  if (Fd)
    for (var r of Fd(n)) py.call(n, r) && Hd(e, r, n[r]);
  return e;
}, { name: gy, n: gr, classes: Rl } = te("popup"), Uo = re({
  name: gy,
  inheritAttrs: !1,
  props: xt,
  setup(e, { slots: n, attrs: r }) {
    const t = G0(() => e.show, !0), { zIndex: a } = Ma(() => e.show, 3), o = C(() => {
      var g;
      return (g = e.zIndex) != null ? g : a.value;
    }), { onStackTop: i } = Zu(() => e.show, o), { disabled: l } = Tt(), { bindPopupItems: s } = cy();
    Ia(() => e.show, () => e.lockScroll), ge(() => e.show, (g) => {
      S(g ? e.onOpen : e.onClose);
    }), s({ show: C(() => e.show) }), xe(() => window, "keydown", v), iy(() => S(e.onRouteChange));
    function u() {
      const { closeOnClickOverlay: g, onClickOverlay: h } = e;
      S(h), g && S(e["onUpdate:show"], !1);
    }
    function d() {
      const { overlayClass: g = "", overlayStyle: h } = e;
      return U("div", {
        class: Rl(gr("overlay"), g),
        style: my({ zIndex: o.value - 1 }, h),
        onClick: u
      }, null);
    }
    function c() {
      return qe(U("div", Ge({
        class: Rl(gr("content"), gr(`--${e.position}`), [e.defaultStyle, gr("--content-background-color")], [e.defaultStyle, gr("$-elevation--3")], [e.safeArea, gr("--safe-area")], [e.safeAreaTop, gr("--safe-area-top")]),
        style: { zIndex: o.value },
        role: "dialog",
        "aria-modal": "true"
      }, r), [t.value && S(n.default)]), [[wr, e.show]]);
    }
    function f() {
      return U(bn, {
        name: gr("$-fade"),
        onAfterEnter: e.onOpened,
        onAfterLeave: e.onClosed
      }, { default: () => [qe(U("div", {
        class: Rl(gr("$--box"), gr(), [!e.overlay, gr("--pointer-events-none")]),
        style: { zIndex: o.value - 2 }
      }, [e.overlay && d(), U(bn, { name: e.transition || gr(`$-pop-${e.position}`) }, { default: () => [c()] })]), [[wr, e.show]])] });
    }
    function v(g) {
      !i() || g.key !== "Escape" || !e.show || (S(e.onKeyEscape), e.closeOnKeyEscape && (Ze(g), S(e["onUpdate:show"], !1)));
    }
    return () => {
      const { teleport: g } = e;
      return g ? U(Hr, {
        to: g,
        disabled: l.value
      }, { default: () => [f()] }) : f();
    };
  }
});
se(Uo);
fe(Uo, xt);
var OA = Uo, st = Uo, hy = Object.defineProperty, by = Object.defineProperties, yy = Object.getOwnPropertyDescriptors, Ud = Object.getOwnPropertySymbols, wy = Object.prototype.hasOwnProperty, ky = Object.prototype.propertyIsEnumerable, jd = (e, n, r) => n in e ? hy(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, pp = (e, n) => {
  for (var r in n || (n = {})) wy.call(n, r) && jd(e, r, n[r]);
  if (Ud)
    for (var r of Ud(n)) ky.call(n, r) && jd(e, r, n[r]);
  return e;
}, $y = (e, n) => by(e, yy(n)), { n: mp } = te("ripple"), Yd = 250;
function Cy(e) {
  const { zIndex: n, position: r } = Ur(e);
  e.style.overflow = "hidden", e.style.overflowX = "hidden", e.style.overflowY = "hidden", r === "static" && (e.style.position = "relative"), n === "auto" && (e.style.zIndex = "1");
}
function Wd(e) {
  return "touches" in e;
}
function Sy(e, n) {
  const { top: r, left: t } = $n(e), { clientWidth: a, clientHeight: o } = e, i = Math.sqrt(a ** 2 + o ** 2) / 2, l = i * 2, s = Wd(n) ? n.touches[0].clientX - t : a / 2, u = Wd(n) ? n.touches[0].clientY - r : o / 2, d = (a - i * 2) / 2, c = (o - i * 2) / 2;
  return {
    x: s - i,
    y: u - i,
    centerX: d,
    centerY: c,
    size: l
  };
}
function Ju(e) {
  const n = this._ripple;
  if (n.removeRipple(), n.disabled || n.tasker || !vr.enableRipple) return;
  const r = () => {
    n.tasker = null;
    const { x: t, y: a, centerX: o, centerY: i, size: l } = Sy(this, e), s = document.createElement("div");
    s.classList.add(mp()), s.style.opacity = "0", s.style.transform = `translate(${t}px, ${a}px) scale3d(.3, .3, .3)`, s.style.width = `${l}px`, s.style.height = `${l}px`, n.color && (s.style.backgroundColor = n.color), s.dataset.createdAt = String(performance.now()), Cy(this), this.appendChild(s), window.setTimeout(() => {
      s.style.transform = `translate(${o}px, ${i}px) scale3d(1, 1, 1)`, s.style.opacity = ".25";
    }, 20);
  };
  n.tasker = window.setTimeout(r, 30);
}
function yo() {
  const e = this._ripple, n = () => {
    const r = this.querySelectorAll(`.${mp()}`);
    if (!r.length) return;
    const t = r[r.length - 1], a = Yd - performance.now() + Number(t.dataset.createdAt);
    window.setTimeout(() => {
      t.style.opacity = "0", window.setTimeout(() => {
        var o;
        return (o = t.parentNode) == null ? void 0 : o.removeChild(t);
      }, Yd);
    }, a);
  };
  e.tasker ? window.setTimeout(n, 30) : n();
}
function gp() {
  if (!A0() || !vr.enableRipple) return;
  const e = this._ripple;
  e.tasker && window.clearTimeout(e.tasker), e.tasker = null;
}
var wo = !1;
function Py(e) {
  wo || !(e.key === " " || e.key === "Enter") || (Ju.call(this, e), wo = !0);
}
function Kd() {
  wo && (yo.call(this), wo = !1);
}
function Oy(e, n) {
  var r;
  e._ripple = $y(pp({ tasker: null }, (r = n.value) != null ? r : {}), { removeRipple: yo.bind(e) }), e.addEventListener("touchstart", Ju, { passive: !0 }), e.addEventListener("touchmove", gp, { passive: !0 }), e.addEventListener("dragstart", yo, { passive: !0 }), e.addEventListener("keydown", Py), e.addEventListener("keyup", Kd), e.addEventListener("blur", Kd), document.addEventListener("touchend", e._ripple.removeRipple, { passive: !0 }), document.addEventListener("touchcancel", e._ripple.removeRipple, { passive: !0 }), document.addEventListener("dragend", e._ripple.removeRipple, { passive: !0 });
}
function zy(e) {
  e.removeEventListener("touchstart", Ju), e.removeEventListener("touchmove", gp), e.removeEventListener("dragstart", yo), !(!e._ripple || !e._ripple.removeRipple) && (document.removeEventListener("touchend", e._ripple.removeRipple), document.removeEventListener("touchcancel", e._ripple.removeRipple), document.removeEventListener("dragend", e._ripple.removeRipple));
}
function Ty(e, n) {
  var r, t, a, o, i, l;
  const s = {
    color: (r = n.value) == null ? void 0 : r.color,
    disabled: (t = n.value) == null ? void 0 : t.disabled
  };
  (s.color !== ((a = e._ripple) == null ? void 0 : a.color) || s.disabled !== ((o = e._ripple) == null ? void 0 : o.disabled)) && (e._ripple = pp({
    tasker: s.disabled ? null : (i = e._ripple) == null ? void 0 : i.tasker,
    removeRipple: (l = e._ripple) == null ? void 0 : l.removeRipple
  }, s));
}
var hp = {
  mounted: Oy,
  unmounted: zy,
  updated: Ty,
  install(e) {
    e.directive("ripple", this);
  }
}, zA = hp, pn = hp;
function bp(e) {
  return e ? !!(e === "desktop" && ho() || e === "mobile" && !ho()) : !1;
}
function Ey(e) {
  const n = e.getAttribute("style");
  return n ? n.split(";").filter(Boolean).reduce((r, t) => {
    const [a, o] = t.split(":").map((i) => i.trim());
    return r[Lu(a)] = o, r;
  }, {}) : {};
}
function Dy(e) {
  const { value: n } = e._hover, r = Ey(e);
  Object.keys(n).forEach((t) => {
    const a = Lu(t);
    n[a] != null && r[a] && (e._hover.rawStyle[a] = r[a]);
  });
}
function Qu(e, n) {
  Object.keys(n).forEach((r) => {
    const t = n[r];
    t != null && (e.style[r] = t);
  });
}
function By(e) {
  Object.keys(e._hover.value).forEach((n) => {
    e._hover.value[n] != null && (e.style[n] = "");
  });
}
function yp(e) {
  e?._hover != null && (By(e), Qu(e, e._hover.rawStyle));
}
function wp() {
  const { value: e } = this._hover;
  if (this._hover.hovering = !0, Un(e)) {
    e(this._hover.hovering);
    return;
  }
  Qu(this, e);
}
function kp() {
  if (this._hover.hovering = !1, Un(this._hover.value)) {
    this._hover.value(this._hover.hovering);
    return;
  }
  yp(this);
}
function $p(e, n) {
  var r, t;
  const { arg: a, value: o } = n;
  bp(a) || (e._hover = {
    value: o,
    hovering: (t = (r = e._hover) == null ? void 0 : r.hovering) != null ? t : !1,
    rawStyle: {}
  }, Dy(e), e.addEventListener("mouseenter", wp), e.addEventListener("mouseleave", kp));
}
function Cp(e, n) {
  bp(n.arg) || (yp(e), e.removeEventListener("mouseenter", wp), e.removeEventListener("mouseleave", kp));
}
function Iy(e, n) {
  e._hover && Cp(e, n);
}
function My(e, n) {
  return !Un(n.value) && e._hover.hovering;
}
function Ay(e, n) {
  $p(e, n), My(e, n) && Qu(e, n.value);
}
var Sp = {
  mounted: $p,
  unmounted: Cp,
  beforeUpdate: Iy,
  updated: Ay,
  install(e) {
    e.directive("hover", this);
  }
}, TA = Sp, Wn = Sp, Pp = {
  hovering: Boolean,
  focusing: Boolean,
  color: String
}, { name: Ny, n: Ry, classes: Vy } = te("hover-overlay");
function Ly(e, n) {
  return b(), k("div", {
    class: p(e.classes(e.n(), [e.hovering, e.n("--hovering")], [e.focusing && !e.inMobile(), e.n("--focusing")])),
    style: Z({ color: e.color })
  }, null, 6);
}
var Op = re({
  name: Ny,
  props: Pp,
  setup: () => ({
    n: Ry,
    classes: Vy,
    inMobile: ho
  })
});
Op.render = Ly;
var jo = Op;
se(jo);
fe(jo, Pp);
function sr() {
  const e = O(!1);
  return {
    hovering: e,
    handleHovering: (r) => {
      e.value = r;
    }
  };
}
var EA = jo, Zn = jo;
function Fy(e) {
  const { left: n } = $n(e);
  return n + (document.body.scrollLeft || document.documentElement.scrollLeft);
}
function qd(e) {
  const { top: n } = $n(e);
  return n + (document.body.scrollTop || document.documentElement.scrollTop);
}
function Vl(e) {
  const { transform: n } = Ur(e);
  return +n.slice(n.lastIndexOf(",") + 2, n.length - 1);
}
function ut(e) {
  let n = e;
  for (; n && !(!n.parentNode || (n = n.parentNode, n === document.body || n === document.documentElement)); ) {
    const r = /(scroll|auto)/, { overflowY: t, overflow: a } = Ur(n);
    if (r.test(t) || r.test(a)) return n;
  }
  return window;
}
function Hy(e) {
  const n = [];
  let r = e;
  for (; !Qv(r); )
    r = ut(r), n.push(r);
  return n;
}
function zp(e, n) {
  if (On(e)) {
    const r = document.querySelector(e);
    return ar(!!r, n, "target element cannot found"), r;
  }
  return ar(Ql(e), n, 'type of prop "target" should be an element object'), e;
}
function Uy() {
  const { width: e, height: n } = $n(window);
  return {
    vw: e,
    vh: n,
    vMin: Math.min(e, n),
    vMax: Math.max(e, n)
  };
}
var jy = (e) => On(e) && e.endsWith("rem"), Yy = (e) => On(e) && e.endsWith("px") || tr(e), Wy = (e) => On(e) && e.endsWith("vw"), Ky = (e) => On(e) && e.endsWith("vh"), qy = (e) => On(e) && e.endsWith("vmin"), Xy = (e) => On(e) && e.endsWith("vmax"), vn = (e) => {
  if (Jv(e)) return Number(e);
  if (Yy(e)) return +e.replace("px", "");
  if (!Dr()) return 0;
  const { vw: n, vh: r, vMin: t, vMax: a } = Uy();
  if (Wy(e)) return +e.replace("vw", "") * n / 100;
  if (Ky(e)) return +e.replace("vh", "") * r / 100;
  if (qy(e)) return +e.replace("vmin", "") * t / 100;
  if (Xy(e)) return +e.replace("vmax", "") * a / 100;
  if (jy(e)) {
    const o = +e.replace("rem", ""), i = Ur(document.documentElement).fontSize;
    return o * parseFloat(i);
  }
  return On(e) ? G(e) : 0;
}, Te = (e) => {
  if (e != null)
    return Jv(e) ? `${e}px` : String(e);
}, nr = (e, n = 1) => {
  if (e == null) return;
  const r = Te(e), t = r.match(/(vh|%|r?em|px|vw|vmin|vmax)$/)[0];
  return `${parseFloat(r) * n}${t}`;
};
function ga(e, { top: n = 0, left: r = 0, duration: t = 300, animation: a }) {
  const o = Date.now(), i = kt(e), l = Fu(e);
  return new Promise((s) => {
    const u = () => {
      const d = (Date.now() - o) / t;
      if (d < 1) {
        const c = i + (n - i) * a(d), f = l + (r - l) * a(d);
        e.scrollTo(f, c), requestAnimationFrame(u);
      } else
        e.scrollTo(r, n), s();
    };
    requestAnimationFrame(u);
  });
}
function Tp(e) {
  return Object.entries(e ?? {}).reduce((n, [r, t]) => {
    const a = r.startsWith("--") ? r : `--${xv(r)}`;
    return n[a] = t, n;
  }, {});
}
function ko(e) {
  return e === "start" || e === "end" ? `flex-${e}` : e;
}
function Gy(e) {
  let n = e;
  for (; n && n !== document.documentElement; ) {
    if (Ur(n).display === "none") return !0;
    n = n.parentNode;
  }
  return !1;
}
function Ep(e, n) {
  !e || !n || (e.scrollTop = n.offsetTop - e.clientHeight / 2 + n.offsetHeight / 2);
}
var Xd = [
  "button",
  "input",
  "select",
  "textarea",
  "[tabindex]",
  "[href]"
].map((e) => `${e}:not([disabled])`).join(", ");
function xu(e, n, r, t) {
  const a = Array.from(n.querySelectorAll(Xd)).filter((s) => !Gy(s));
  if (!a.length) return;
  const o = [e, ...Array.from(e.querySelectorAll(Xd))].findIndex((s) => s === document.activeElement) !== -1, i = Array.from(a).findIndex((s) => s === document.activeElement);
  if (r === "ArrowDown") {
    if (o && i === -1 || i === a.length - 1) {
      l(a[0]);
      return;
    }
    if (i !== -1 && i < a.length - 1) {
      l(a[i + 1]);
      return;
    }
  }
  if (r === "ArrowUp") {
    if (o && i === -1 || i === 0) {
      l(a[a.length - 1]);
      return;
    }
    i > 0 && l(a[i - 1]);
  }
  function l(s) {
    t && !t(document.activeElement, s, o) || s.focus();
  }
}
var gn = {
  name: String,
  size: [Number, String],
  color: String,
  namespace: {
    type: String,
    default: "var-icon"
  },
  transition: {
    type: [Number, String],
    default: 0
  },
  animationClass: String,
  onClick: V()
}, Zy = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: Jy, n: Qy, classes: xy } = te("icon");
function _y(e, n) {
  return b(), $e(Gt(e.isURL(e.name) ? "img" : "i"), {
    class: p(e.classes(e.n(), [e.namespace !== e.n(), e.namespace], `${e.namespace}--set`, [
      e.isURL(e.name),
      e.n("image"),
      `${e.namespace}-${e.nextName}`
    ], [e.animateInProgress, e.animationClass == null ? e.n("--shrinking") : e.animationClass])),
    style: Z({
      color: e.color,
      "transition-duration": `${e.toNumber(e.transition)}ms`,
      width: e.isURL(e.name) ? e.toSizeUnit(e.size) : null,
      height: e.isURL(e.name) ? e.toSizeUnit(e.size) : null,
      fontSize: e.toSizeUnit(e.size)
    }),
    src: e.isURL(e.name) ? e.nextName : null,
    onClick: e.onClick
  }, null, 8, [
    "class",
    "style",
    "src",
    "onClick"
  ]);
}
var Dp = re({
  name: Jy,
  props: gn,
  setup(e) {
    const n = O(""), r = O(!1);
    ge(() => e.name, t, { immediate: !0 });
    function t(a, o) {
      return Zy(this, null, function* () {
        const { transition: i } = e;
        if (o == null || G(i) === 0) {
          n.value = a;
          return;
        }
        r.value = !0, yield Ve(), setTimeout(() => {
          o != null && (n.value = a), r.value = !1;
        }, G(i));
      });
    }
    return {
      nextName: n,
      animateInProgress: r,
      n: Qy,
      classes: xy,
      isURL: q0,
      toNumber: G,
      toSizeUnit: Te
    };
  }
});
Dp.render = _y;
var Yo = Dp;
se(Yo);
fe(Yo, gn);
var DA = Yo, Je = Yo, { name: e1, n: n1, classes: r1 } = te("action-sheet");
function t1(e, n) {
  const r = Q("var-icon"), t = Q("maybe-v-node"), a = Q("var-hover-overlay"), o = _e("ripple"), i = _e("hover");
  return qe((b(), k("div", {
    class: p(e.classes(e.n("action-item"), e.className, [e.disabled, e.n("--disabled")])),
    style: Z({ color: e.color })
  }, [
    e.isString(e.icon) ? (b(), $e(r, {
      key: 0,
      class: p(e.n("action-icon")),
      namespace: e.namespace,
      name: e.icon,
      size: e.iconSize
    }, null, 8, [
      "class",
      "namespace",
      "name",
      "size"
    ])) : e.icon ? (b(), k("span", {
      key: 1,
      class: p(e.n("action-icon"))
    }, [U(t, { is: e.renderIcon() }, null, 8, ["is"])], 2)) : X("v-if", !0),
    L("div", { class: p(e.n("action-name")) }, me(e.name), 3),
    U(a, { hovering: e.disabled ? !1 : e.hovering }, null, 8, ["hovering"])
  ], 6)), [[o, { disabled: e.disabled }], [
    i,
    e.handleHovering,
    "desktop"
  ]]);
}
var Bp = re({
  name: e1,
  components: {
    MaybeVNode: ir,
    VarHoverOverlay: Zn,
    VarIcon: Je
  },
  directives: {
    Ripple: pn,
    Hover: Wn
  },
  props: {
    name: String,
    className: String,
    disabled: Boolean,
    color: String,
    namespace: String,
    iconSize: [String, Number],
    icon: [
      String,
      Object,
      Function
    ]
  },
  setup(e) {
    const { hovering: n, handleHovering: r } = sr();
    function t() {
      return or(e.icon);
    }
    return {
      hovering: n,
      isString: On,
      n: n1,
      classes: r1,
      handleHovering: r,
      renderIcon: t
    };
  }
});
Bp.render = t1;
var a1 = Bp, o1 = Object.defineProperty, Gd = Object.getOwnPropertySymbols, i1 = Object.prototype.hasOwnProperty, l1 = Object.prototype.propertyIsEnumerable, Zd = (e, n, r) => n in e ? o1(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, s1 = (e, n) => {
  for (var r in n || (n = {})) i1.call(n, r) && Zd(e, r, n[r]);
  if (Gd)
    for (var r of Gd(n)) l1.call(n, r) && Zd(e, r, n[r]);
  return e;
}, Ip = s1({
  show: Boolean,
  title: String,
  actions: {
    type: Array,
    default: () => []
  },
  closeOnClickAction: {
    type: Boolean,
    default: !0
  },
  onSelect: V(),
  "onUpdate:show": V()
}, He(xt, [
  "overlay",
  "overlayClass",
  "overlayStyle",
  "lockScroll",
  "closeOnClickOverlay",
  "closeOnKeyEscape",
  "safeArea",
  "teleport",
  "onOpen",
  "onClose",
  "onOpened",
  "onClosed",
  "onClickOverlay",
  "onRouteChange",
  "onKeyEscape"
])), { name: u1, n: d1, classes: c1 } = te("action-sheet");
function f1(e, n) {
  const r = Q("var-action-item"), t = Q("var-popup");
  return b(), $e(t, {
    show: e.show,
    "onUpdate:show": n[0] || (n[0] = (a) => e.show = a),
    position: "bottom",
    class: p(e.n("popup-radius")),
    overlay: e.overlay,
    "overlay-class": e.overlayClass,
    "overlay-style": e.overlayStyle,
    "lock-scroll": e.lockScroll,
    "close-on-click-overlay": e.closeOnClickOverlay,
    "close-on-key-escape": e.closeOnKeyEscape,
    teleport: e.teleport,
    "safe-area": e.safeArea,
    onOpen: e.onOpen,
    onClose: e.onClose,
    onClosed: e.onClosed,
    onOpened: e.onOpened,
    onRouteChange: e.onRouteChange,
    onKeyEscape: e.onKeyEscape
  }, {
    default: le(() => [L("div", Ge({ class: e.classes(e.n(), e.n("$--box")) }, e.$attrs), [F(e.$slots, "title", {}, () => {
      var a;
      return [L("div", { class: p(e.n("title")) }, me((a = e.title) != null ? a : (e.pt ? e.pt : e.t)("actionSheetTitle")), 3)];
    }), F(e.$slots, "actions", {}, () => [(b(!0), k(Be, null, We(e.actions, (a) => (b(), $e(r, {
      key: a.name,
      name: a.name,
      namespace: a.namespace,
      icon: a.icon,
      "icon-size": a.iconSize,
      "class-name": a.className,
      color: a.color,
      onClick: (o) => e.handleSelect(a)
    }, null, 8, [
      "name",
      "namespace",
      "icon",
      "icon-size",
      "class-name",
      "color",
      "onClick"
    ]))), 128))])], 16)]),
    _: 3
  }, 8, [
    "show",
    "class",
    "overlay",
    "overlay-class",
    "overlay-style",
    "lock-scroll",
    "close-on-click-overlay",
    "close-on-key-escape",
    "teleport",
    "safe-area",
    "onOpen",
    "onClose",
    "onClosed",
    "onOpened",
    "onRouteChange",
    "onKeyEscape"
  ]);
}
var Mp = re({
  name: u1,
  directives: { Ripple: pn },
  components: {
    VarPopup: st,
    VarActionItem: a1
  },
  inheritAttrs: !1,
  props: Ip,
  setup(e) {
    const n = wn(e, "show"), { t: r } = $r();
    function t(a) {
      if (a.disabled) return;
      const { closeOnClickAction: o, onSelect: i } = e;
      S(i, a), o && (n.value = !1);
    }
    return {
      show: n,
      pt: r,
      t: mn,
      n: d1,
      classes: c1,
      handleSelect: t
    };
  }
});
Mp.render = f1;
var Aa = Mp, v1 = Object.defineProperty, Jd = Object.getOwnPropertySymbols, p1 = Object.prototype.hasOwnProperty, m1 = Object.prototype.propertyIsEnumerable, Qd = (e, n, r) => n in e ? v1(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, xd = (e, n) => {
  for (var r in n || (n = {})) p1.call(n, r) && Qd(e, r, n[r]);
  if (Jd)
    for (var r of Jd(n)) m1.call(n, r) && Qd(e, r, n[r]);
  return e;
}, et, _u = {};
function g1(e = {}) {
  return xd(xd({}, _u), e);
}
function vt(e) {
  return Dr() ? new Promise((n) => {
    vt.close();
    const r = O0(g1(e));
    r.teleport = "body", et = r;
    const { unmountInstance: t } = Qt(Aa, r, {
      onSelect: (a) => {
        S(r.onSelect, a), n(a);
      },
      onClose: () => {
        S(r.onClose), n("close");
      },
      onClosed: () => {
        S(r.onClosed), t(), et === r && (et = null);
      },
      onRouteChange: () => {
        t(), et === r && (et = null);
      },
      "onUpdate:show": (a) => {
        r.show = a;
      }
    });
    r.show = !0;
  }) : Promise.resolve();
}
vt.setDefaultOptions = function(e) {
  _u = e;
};
vt.resetDefaultOptions = function() {
  _u = {};
};
vt.close = function() {
  if (et != null) {
    const e = et;
    et = null, Ve().then(() => {
      e.show = !1;
    });
  }
};
vt.Component = Aa;
se(Aa);
se(Aa, vt);
fe(vt, Ip);
var BA = Aa, ts = vt, Ap = {
  type: {
    type: String,
    default: "info"
  },
  variant: {
    type: String,
    default: "standard"
  },
  color: String,
  title: String,
  message: String,
  closeable: Boolean,
  elevation: {
    type: [
      Boolean,
      String,
      Number
    ],
    default: !1
  },
  onClose: V()
}, { name: h1, n: b1, classes: y1 } = te("alert"), w1 = {
  success: "checkbox-marked-circle",
  warning: "warning",
  info: "information",
  danger: "error"
};
function k1(e, n) {
  const r = Q("var-icon");
  return b(), k("div", {
    class: p(e.classes(e.n(), e.n("$--box"), e.n(`--${e.variant}`), e.n(`--${e.type}`), e.formatElevation(e.elevation, 2))),
    style: Z({ "background-color": e.color }),
    role: "alert"
  }, [
    e.isInternalType || e.$slots.icon ? (b(), k("div", {
      key: 0,
      class: p(e.n("icon"))
    }, [F(e.$slots, "icon", {}, () => [e.isInternalType ? (b(), $e(r, {
      key: 0,
      name: e.iconTypeMap[e.type]
    }, null, 8, ["name"])) : X("v-if", !0)])], 2)) : X("v-if", !0),
    F(e.$slots, "content", {}, () => [L("div", { class: p(e.n("content")) }, [e.title || e.$slots.title ? (b(), k("div", {
      key: 0,
      class: p(e.n("title"))
    }, [F(e.$slots, "title", {}, () => [Fe(me(e.title), 1)])], 2)) : X("v-if", !0), e.message || e.$slots.default ? (b(), k("div", {
      key: 1,
      class: p(e.n("message"))
    }, [F(e.$slots, "default", {}, () => [Fe(me(e.message), 1)])], 2)) : X("v-if", !0)], 2)]),
    e.closeable ? (b(), k("div", {
      key: 1,
      class: p(e.n("close-icon")),
      onClick: n[0] || (n[0] = (...t) => e.handleClose && e.handleClose(...t))
    }, [F(e.$slots, "close-icon", {}, () => [U(r, { name: "close-circle" })])], 2)) : X("v-if", !0)
  ], 6);
}
var Np = re({
  name: h1,
  components: { VarIcon: Je },
  props: Ap,
  setup(e) {
    const n = C(() => [
      "info",
      "success",
      "danger",
      "warning"
    ].includes(e.type));
    function r(t) {
      S(e.onClose, t);
    }
    return {
      n: b1,
      classes: y1,
      iconTypeMap: w1,
      isInternalType: n,
      formatElevation: Tn,
      handleClose: r
    };
  }
});
Np.render = k1;
var Wo = Np;
se(Wo);
fe(Wo, Ap);
var IA = Wo, as = Wo, Rp = {
  type: {
    type: String,
    default: "primary"
  },
  size: {
    type: String,
    default: "normal"
  },
  color: String,
  textColor: String,
  title: String,
  titlePosition: {
    type: String,
    default: "left"
  },
  elevation: {
    type: [
      Boolean,
      String,
      Number
    ],
    default: !0
  },
  round: Boolean,
  image: String,
  imageLinearGradient: String,
  safeAreaTop: Boolean,
  border: Boolean,
  zIndex: {
    type: [Number, String],
    default: 1
  },
  fixed: Boolean,
  placeholder: Boolean
}, { name: $1, n: C1, classes: S1 } = te("app-bar");
function P1(e, n) {
  return b(), k(Be, null, [L("div", Ge({
    ref: "appBar",
    class: e.classes(e.n(), e.n("$--box"), [e.safeAreaTop, e.n("--safe-area-top")], [e.type === "surface", e.n("--surface")], [e.size === "large", e.n("--large")], [e.round, e.n("--round")], [e.fixed, e.n("--fixed")], [e.border, e.n("--border")], e.formatElevation(e.elevation, 3)),
    style: e.rootStyles
  }, e.$attrs), [L("div", { class: p(e.n("toolbar")) }, [
    L("div", { class: p(e.n("left")) }, [F(e.$slots, "left"), e.titlePosition === "left" ? (b(), k("div", {
      key: 0,
      class: p(e.n("title")),
      style: Z({ paddingLeft: e.paddingLeft })
    }, [F(e.$slots, "default", {}, () => [Fe(me(e.title), 1)])], 6)) : X("v-if", !0)], 2),
    e.titlePosition === "center" ? (b(), k("div", {
      key: 0,
      class: p(e.n("title"))
    }, [F(e.$slots, "default", {}, () => [Fe(me(e.title), 1)])], 2)) : X("v-if", !0),
    L("div", { class: p(e.n("right")) }, [e.titlePosition === "right" ? (b(), k("div", {
      key: 0,
      class: p(e.n("title")),
      style: Z({ paddingRight: e.paddingRight })
    }, [F(e.$slots, "default", {}, () => [Fe(me(e.title), 1)])], 6)) : X("v-if", !0), F(e.$slots, "right")], 2)
  ], 2), F(e.$slots, "content")], 16), e.fixed && e.placeholder ? (b(), k("div", {
    key: 0,
    class: p(e.n("placeholder")),
    style: Z({ height: e.placeholderHeight })
  }, null, 6)) : X("v-if", !0)], 64);
}
var Vp = re({
  name: $1,
  props: Rp,
  setup(e, { slots: n }) {
    const r = O(null), t = O(), a = O(), o = O(), i = C(() => {
      const { image: u, color: d, textColor: c, imageLinearGradient: f, zIndex: v } = e;
      return u != null ? {
        "background-image": `${f ? `linear-gradient(${f}), ` : ""}url(${u})`,
        "background-position": "center center",
        "background-size": "cover",
        "z-index": v
      } : {
        background: d,
        color: c,
        "z-index": v
      };
    });
    kr(s), zn(() => {
      l(), s();
    }), zt(l);
    function l() {
      t.value = n.left ? 0 : void 0, a.value = n.right ? 0 : void 0;
    }
    function s() {
      if (!e.fixed || !e.placeholder) return;
      const { height: u } = $n(r.value);
      o.value = Te(u);
    }
    return {
      rootStyles: i,
      paddingLeft: t,
      paddingRight: a,
      n: C1,
      classes: S1,
      formatElevation: Tn,
      appBar: r,
      placeholderHeight: o
    };
  }
});
Vp.render = P1;
var Ko = Vp;
se(Ko);
fe(Ko, Rp);
var MA = Ko, os = Ko, Lp = {
  errorMessage: {
    type: String,
    default: ""
  },
  extraMessage: {
    type: String,
    default: ""
  }
}, { name: O1, n: z1 } = te("form-details"), T1 = { key: 0 }, E1 = { key: 0 };
function D1(e, n) {
  return b(), $e(bn, { name: e.n() }, {
    default: le(() => [e.errorMessage || e.extraMessage || e.$slots["extra-message"] ? (b(), k("div", {
      key: 0,
      class: p(e.n())
    }, [L("div", { class: p(e.n("error-message")) }, [U(bn, { name: e.n("message") }, {
      default: le(() => [e.errorMessage ? (b(), k("div", T1, me(e.errorMessage), 1)) : X("v-if", !0)]),
      _: 1
    }, 8, ["name"])], 2), L("div", { class: p(e.n("extra-message")) }, [U(bn, { name: e.n("message") }, {
      default: le(() => [F(e.$slots, "extra-message", {}, () => [e.extraMessage ? (b(), k("div", E1, me(e.extraMessage), 1)) : X("v-if", !0)])]),
      _: 3
    }, 8, ["name"])], 2)], 2)) : X("v-if", !0)]),
    _: 3
  }, 8, ["name"]);
}
var Fp = re({
  name: O1,
  props: Lp,
  setup: () => ({ n: z1 })
});
Fp.render = D1;
var qo = Fp;
se(qo);
fe(qo, Lp);
var AA = qo, Hn = qo, B1 = Object.defineProperty, I1 = Object.defineProperties, M1 = Object.getOwnPropertyDescriptors, _d = Object.getOwnPropertySymbols, A1 = Object.prototype.hasOwnProperty, N1 = Object.prototype.propertyIsEnumerable, ec = (e, n, r) => n in e ? B1(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, R1 = (e, n) => {
  for (var r in n || (n = {})) A1.call(n, r) && ec(e, r, n[r]);
  if (_d)
    for (var r of _d(n)) N1.call(n, r) && ec(e, r, n[r]);
  return e;
}, V1 = (e, n) => I1(e, M1(n)), Hp = /* @__PURE__ */ Symbol("FORM_BIND_FORM_ITEM_KEY");
function Kn() {
  const { parentProvider: e, index: n, bindParent: r } = Dn(Hp), t = St();
  return {
    index: n,
    form: e,
    bindForm: r ? (a) => {
      r(V1(R1({}, a), { instance: t }));
    } : null
  };
}
function L1() {
  const { childProviders: e, length: n, bindChildren: r } = Bn(Hp);
  return {
    length: n,
    formItems: e,
    bindFormItems: r
  };
}
var Up = /* @__PURE__ */ Symbol("SWIPE_BIND_SWIPE_ITEM_KEY"), jp = /* @__PURE__ */ Symbol("SWIPE_RESIZE_DISPATCHER_BIND_SWIPE_RESIZE_LISTENER_KEY");
function F1() {
  const { childProviders: e, length: n, bindChildren: r } = Bn(Up);
  return {
    length: n,
    swipeItems: e,
    bindSwipeItems: r
  };
}
function H1() {
  const { childProviders: e, bindChildren: n } = Bn(jp);
  return {
    swipeResizeListeners: e,
    bindSwipeResizeListeners: n
  };
}
function U1() {
  const { parentProvider: e, bindParent: n } = Dn(jp);
  return {
    swipeResizeDispatcher: e,
    bindSwipeResizeDispatcher: n
  };
}
var Na = {
  value: {
    type: null,
    required: !0
  },
  id: {
    type: String,
    default: ""
  },
  isFocusing: Boolean,
  size: {
    type: String,
    default: "normal"
  },
  variant: {
    type: String,
    default: "standard"
  },
  placeholder: String,
  line: {
    type: Boolean,
    default: !0
  },
  hint: {
    type: Boolean,
    default: !0
  },
  hintCenter: {
    type: Boolean,
    default: !0
  },
  textarea: Boolean,
  textColor: String,
  focusColor: String,
  blurColor: String,
  isError: Boolean,
  formDisabled: Boolean,
  formReadonly: Boolean,
  disabled: Boolean,
  readonly: Boolean,
  clearable: Boolean,
  cursor: String,
  composing: Boolean,
  onClick: V(),
  onClear: V()
}, nc = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: j1, n: Ll, classes: Y1 } = te("field-decorator"), W1 = ["for"];
function K1(e, n) {
  const r = Q("var-icon");
  return b(), k("div", {
    class: p(e.classes(e.n(), e.n("$--box"), e.n(`--${e.variant}`), [e.size === "small", e.n("--small")], [e.disabled, e.n("--disabled")])),
    onClick: n[0] || (n[0] = (...t) => e.handleClick && e.handleClick(...t))
  }, [L("div", {
    class: p(e.classes(e.n("controller"), [e.isFocusing, e.n("--focus")], [e.isError, e.n("--error")], [e.formDisabled || e.disabled, e.n("--disabled")], [!e.line, e.n("--bottom-border-radius")])),
    style: Z({
      color: e.color,
      cursor: e.cursor,
      overflow: e.isFloating ? "visible" : "hidden",
      "--field-decorator-middle-offset-left": e.middleOffsetLeft,
      "--field-decorator-middle-offset-width": e.middleOffsetWidth,
      "--field-decorator-middle-offset-height": e.middleOffsetHeight
    })
  }, [
    L("div", { class: p(e.classes(e.n("icon"), [!e.hint, e.n("--icon-non-hint")])) }, [F(e.$slots, "prepend-icon")], 2),
    L("div", {
      ref: "middleEl",
      class: p(e.classes(e.n("middle"), [!e.hint, e.n("--middle-non-hint")]))
    }, [F(e.$slots, "default")], 2),
    e.placeholder && e.hint ? (b(), k("label", {
      key: 0,
      class: p(e.classes(e.n("placeholder"), e.n("$--ellipsis"), [e.isFocusing, e.n("--focus")], [e.hintCenter, e.n("--hint-center")], [e.formDisabled || e.disabled, e.n("--disabled")], [e.isError, e.n("--error")], [e.transitionDisabled, e.n("--transition-disabled")], e.computePlaceholderState())),
      style: Z({ color: e.color }),
      for: e.id
    }, [L("span", null, me(e.placeholder), 1)], 14, W1)) : X("v-if", !0),
    L("div", { class: p(e.classes(e.n("icon"), [!e.hint, e.n("--icon-non-hint")])) }, [e.clearable && !e.isEmpty(e.value) && !e.readonly && !e.formReadonly ? F(e.$slots, "clear-icon", {
      key: 0,
      clear: e.handleClear
    }, () => [U(r, {
      class: p(e.n("clear-icon")),
      "var-field-decorator-cover": "",
      name: "close-circle",
      onClick: e.handleClear
    }, null, 8, ["class", "onClick"])]) : X("v-if", !0), F(e.$slots, "append-icon")], 2)
  ], 6), e.line ? (b(), k(Be, { key: 0 }, [e.variant === "outlined" ? (b(), k("fieldset", {
    key: 0,
    class: p(e.classes(e.n("line"), [e.isFocusing, e.n("--line-focus")], [e.isError, e.n("--line-error")], [e.formDisabled || e.disabled, e.n("--line-disabled")])),
    style: Z({ borderColor: e.color })
  }, [L("legend", {
    class: p(e.classes(e.n("line-legend"), [e.isFloating, e.n("line-legend--hint")])),
    style: Z({ width: e.legendWidth })
  }, [e.placeholder && e.hint ? (b(), $e(Hr, {
    key: 0,
    to: "body"
  }, [L("span", {
    ref: "placeholderTextEl",
    class: p(e.classes(e.n("placeholder-text"), e.n("$--ellipsis"), [e.size === "small", e.n("placeholder-text--small")]))
  }, me(e.placeholder), 3)])) : X("v-if", !0)], 6)], 6)) : (b(), k("div", {
    key: 1,
    class: p(e.classes(e.n("line"), [e.formDisabled || e.disabled, e.n("--line-disabled")], [e.isError, e.n("--line-error")])),
    style: Z({ background: e.isError ? void 0 : e.blurColor })
  }, [L("div", {
    class: p(e.classes(e.n("dot"), [e.isFocusing, e.n("--line-focus")], [e.formDisabled || e.disabled, e.n("--line-disabled")], [e.isError, e.n("--line-error")])),
    style: Z({ background: e.isError ? void 0 : e.focusColor })
  }, null, 6)], 6))], 64)) : X("v-if", !0)], 2);
}
var Yp = re({
  name: j1,
  components: { VarIcon: Je },
  props: Na,
  setup(e) {
    const n = O(null), r = O(null), t = O(""), a = O("0px"), o = O("0px"), i = O("0px"), l = O(!0), s = C(() => e.hint && (!zr(e.value) || e.isFocusing)), { popup: u, bindPopup: d } = vp(), { bindSwipeResizeDispatcher: c } = U1();
    let f = 0;
    const v = C(() => e.isError ? void 0 : e.isFocusing ? e.focusColor : e.blurColor);
    kr(() => w(!0)), Yu(r, () => w(!0)), zn(() => {
      w(), Ve().then(() => {
        l.value = !1;
      });
    }), zt(w), S(d, null), S(c, { onResize() {
      Ve().then(() => w(!0));
    } }), u && ge(() => u.show.value, ($) => nc(null, null, function* () {
      $ && (yield Gn(), w(!0));
    }));
    function g() {
      const { hint: $, value: y, composing: T } = e;
      if (!$ && (!zr(y) || T)) return Ll("--placeholder-hidden");
      if (s.value) return Ll("--placeholder-hint");
    }
    function h($) {
      S(e.onClear, $);
    }
    function m($) {
      S(e.onClick, $);
    }
    function w($ = !1) {
      return nc(this, null, function* () {
        if (!r.value) return;
        $ && (f++, l.value = !0);
        const y = f;
        if (a.value = `${r.value.offsetLeft}px`, o.value = `${r.value.offsetWidth}px`, i.value = `${r.value.offsetHeight}px`, e.variant === "outlined" && n.value) {
          const T = Ur(n.value), z = `var(--field-decorator-outlined-${e.size}-placeholder-space)`;
          t.value = `calc(${T.width} * 0.75 + ${z} * 2)`;
        }
        $ && (yield Ve(), yield Xr(), y === f && (l.value = !1));
      });
    }
    return {
      placeholderTextEl: n,
      middleEl: r,
      middleOffsetLeft: a,
      middleOffsetWidth: o,
      middleOffsetHeight: i,
      color: v,
      legendWidth: t,
      isFloating: s,
      transitionDisabled: l,
      resize: w,
      computePlaceholderState: g,
      n: Ll,
      classes: Y1,
      isEmpty: zr,
      handleClear: h,
      handleClick: m
    };
  }
});
Yp.render = K1;
var Xo = Yp;
se(Xo);
fe(Xo, Na);
var NA = Xo, ha = Xo, q1 = Object.defineProperty, X1 = Object.defineProperties, G1 = Object.getOwnPropertyDescriptors, rc = Object.getOwnPropertySymbols, Z1 = Object.prototype.hasOwnProperty, J1 = Object.prototype.propertyIsEnumerable, tc = (e, n, r) => n in e ? q1(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, Q1 = (e, n) => {
  for (var r in n || (n = {})) Z1.call(n, r) && tc(e, r, n[r]);
  if (rc)
    for (var r of rc(n)) J1.call(n, r) && tc(e, r, n[r]);
  return e;
}, x1 = (e, n) => X1(e, G1(n)), Go = x1(Q1({
  modelValue: String,
  modelModifiers: {
    type: Object,
    default: () => ({})
  },
  type: {
    type: String,
    default: "text"
  },
  textarea: Boolean,
  ariaLabel: String,
  rows: {
    type: [String, Number],
    default: 8
  },
  maxlength: [String, Number],
  readonly: Boolean,
  resize: Boolean,
  autofocus: Boolean,
  validateTrigger: {
    type: Array,
    default: () => ["onInput", "onClear"]
  },
  rules: [
    Array,
    Function,
    Object
  ],
  enterkeyhint: String,
  preventAutoFill: {
    type: Boolean,
    default: !0
  },
  inputmode: String,
  tabindex: String,
  onFocus: V(),
  onBlur: V(),
  onInput: V(),
  onChange: V(),
  onClear: V(),
  "onUpdate:modelValue": V()
}, He(Na, [
  "size",
  "variant",
  "placeholder",
  "line",
  "hint",
  "textColor",
  "focusColor",
  "blurColor",
  "disabled",
  "clearable",
  "onClick"
])), {
  autocomplete: String,
  isForceFocusingEffect: {
    type: Boolean,
    default: void 0
  },
  isForceErrorEffect: {
    type: Boolean,
    default: void 0
  },
  isShowFormDetails: {
    type: Boolean,
    default: !0
  }
}), { name: _1, n: ew, classes: nw } = te("input"), rw = [
  "aria-label",
  "placeholder",
  "enterkeyhint"
], tw = [
  "id",
  "aria-label",
  "autocomplete",
  "disabled",
  "readonly",
  "type",
  "value",
  "placeholder",
  "maxlength",
  "rows",
  "enterkeyhint",
  "inputmode",
  "tabindex"
], aw = [
  "id",
  "aria-label",
  "autocomplete",
  "disabled",
  "readonly",
  "type",
  "value",
  "placeholder",
  "maxlength",
  "enterkeyhint",
  "tabindex",
  "inputmode"
];
function ow(e, n) {
  const r = Q("var-field-decorator"), t = Q("var-form-details");
  return b(), k("div", {
    class: p(e.classes(e.n(), e.n("$--box"))),
    onMousedown: n[12] || (n[12] = (...a) => e.handleMousedown && e.handleMousedown(...a))
  }, [U(r, yt(Vo({
    value: e.modelValue,
    id: e.id,
    size: e.size,
    variant: e.variant,
    placeholder: e.placeholder,
    ariaLabel: e.ariaLabel,
    line: e.line,
    hint: e.hint,
    textColor: e.textColor,
    focusColor: e.focusColor,
    blurColor: e.blurColor,
    isFocusing: e.isForceFocusingEffect != null ? e.isForceFocusingEffect : e.isFocusing,
    isError: e.isForceErrorEffect != null ? e.isForceErrorEffect : !!e.errorMessage,
    formDisabled: e.formDisabled,
    formReadonly: e.formReadonly,
    disabled: e.disabled,
    readonly: e.readonly,
    clearable: e.clearable,
    cursor: e.cursor,
    composing: e.isComposing,
    hintCenter: !e.textarea,
    onClick: e.handleClick,
    onClear: e.handleClear
  })), Or({
    "clear-icon": le(({ clear: a }) => [F(e.$slots, "clear-icon", { clear: a })]),
    "append-icon": le(() => [F(e.$slots, "append-icon")]),
    default: le(() => [e.normalizedType === "password" && e.preventAutoFill ? (b(), k("input", {
      key: 0,
      tabindex: "-1",
      "aria-label": e.ariaLabel,
      class: p(e.n("autocomplete")),
      placeholder: e.hint ? void 0 : e.placeholder,
      style: Z({ "--input-placeholder-color": e.placeholderColor }),
      enterkeyhint: e.enterkeyhint
    }, null, 14, rw)) : X("v-if", !0), e.textarea ? (b(), k("textarea", {
      key: 1,
      id: e.id,
      ref: "el",
      "aria-label": e.ariaLabel,
      class: p(e.classes(e.n("input"), e.n("--textarea"), [e.formDisabled || e.disabled, e.n("--disabled")], [e.errorMessage, e.n("--error")], [e.errorMessage, e.n("--caret-error")])),
      autocomplete: e.autocomplete ? e.autocomplete : "new-password",
      disabled: e.formDisabled || e.disabled,
      readonly: e.formReadonly || e.readonly,
      type: e.normalizedType,
      value: e.modelValue,
      placeholder: e.hint ? void 0 : e.placeholder,
      maxlength: e.maxlength,
      rows: e.rows,
      enterkeyhint: e.enterkeyhint,
      inputmode: e.inputmode != null ? e.inputmode : e.type === "number" ? "decimal" : void 0,
      tabindex: e.tabindex,
      style: Z({
        color: e.errorMessage ? void 0 : e.textColor,
        caretColor: e.errorMessage ? void 0 : e.focusColor,
        resize: e.resize ? "vertical" : "none",
        "--input-placeholder-color": e.placeholderColor
      }),
      onFocus: n[0] || (n[0] = (...a) => e.handleFocus && e.handleFocus(...a)),
      onBlur: n[1] || (n[1] = (...a) => e.handleBlur && e.handleBlur(...a)),
      onInput: n[2] || (n[2] = (...a) => e.handleInput && e.handleInput(...a)),
      onChange: n[3] || (n[3] = (...a) => e.handleChange && e.handleChange(...a)),
      onCompositionstart: n[4] || (n[4] = (...a) => e.handleCompositionStart && e.handleCompositionStart(...a)),
      onCompositionend: n[5] || (n[5] = (...a) => e.handleCompositionEnd && e.handleCompositionEnd(...a))
    }, null, 46, tw)) : (b(), k("input", {
      key: 2,
      id: e.id,
      ref: "el",
      "aria-label": e.ariaLabel,
      class: p(e.classes(e.n("input"), [e.formDisabled || e.disabled, e.n("--disabled")], [e.errorMessage, e.n("--error")], [e.errorMessage, e.n("--caret-error")])),
      autocomplete: e.autocomplete ? e.autocomplete : "new-password",
      disabled: e.formDisabled || e.disabled,
      readonly: e.formReadonly || e.readonly,
      type: e.normalizedType,
      value: e.modelValue,
      placeholder: e.hint ? void 0 : e.placeholder,
      maxlength: e.maxlength,
      enterkeyhint: e.enterkeyhint,
      tabindex: e.tabindex,
      inputmode: e.inputmode != null ? e.inputmode : e.type === "number" ? "decimal" : void 0,
      style: Z({
        color: e.errorMessage ? void 0 : e.textColor,
        caretColor: e.errorMessage ? void 0 : e.focusColor,
        "--input-placeholder-color": e.placeholderColor
      }),
      onFocus: n[6] || (n[6] = (...a) => e.handleFocus && e.handleFocus(...a)),
      onBlur: n[7] || (n[7] = (...a) => e.handleBlur && e.handleBlur(...a)),
      onInput: n[8] || (n[8] = (...a) => e.handleInput && e.handleInput(...a)),
      onChange: n[9] || (n[9] = (...a) => e.handleChange && e.handleChange(...a)),
      onCompositionstart: n[10] || (n[10] = (...a) => e.handleCompositionStart && e.handleCompositionStart(...a)),
      onCompositionend: n[11] || (n[11] = (...a) => e.handleCompositionEnd && e.handleCompositionEnd(...a))
    }, null, 46, aw))]),
    _: 2
  }, [e.$slots["prepend-icon"] ? {
    name: "prepend-icon",
    fn: le(() => [F(e.$slots, "prepend-icon")]),
    key: "0"
  } : void 0]), 1040), e.isShowFormDetails ? (b(), $e(t, {
    key: 0,
    "error-message": e.errorMessage,
    "extra-message": e.maxlengthText
  }, Or({ _: 2 }, [e.$slots["extra-message"] ? {
    name: "extra-message",
    fn: le(() => [F(e.$slots, "extra-message")]),
    key: "0"
  } : void 0]), 1032, ["error-message", "extra-message"])) : X("v-if", !0)], 34);
}
var Wp = re({
  name: _1,
  components: {
    VarFormDetails: Hn,
    VarFieldDecorator: ha
  },
  props: Go,
  setup(e) {
    const n = np(), r = O(null), t = O(!1), a = O(!1), { bindForm: o, form: i } = Kn(), { errorMessage: l, validateWithTrigger: s, validate: u, resetValidation: d } = xn(), c = C(() => e.disabled || e.readonly ? "" : "text"), f = C(() => e.type === "number" ? "text" : e.type), v = C(() => {
      const { maxlength: q, modelValue: ce } = e;
      return q ? zr(ce) ? `0 / ${q}` : `${String(ce).length}/${q}` : "";
    }), g = C(() => {
      const { hint: q, blurColor: ce, focusColor: he } = e;
      if (!q)
        return l.value ? "var(--field-decorator-error-color)" : t.value ? he || "var(--field-decorator-focus-color)" : ce || "var(--field-decorator-placeholder-color, var(--field-decorator-blur-color))";
    });
    S(o, {
      reset: A,
      validate: M,
      resetValidation: d
    }), zn(() => {
      e.autofocus && B();
    });
    function h(q) {
      Ve(() => {
        const { validateTrigger: ce, rules: he, modelValue: de } = e;
        s(ce, q, he, de);
      });
    }
    function m(q) {
      t.value = !0, S(e.onFocus, q), h("onFocus");
    }
    function w(q) {
      t.value = !1, S(e.onBlur, q), h("onBlur");
    }
    function $(q) {
      const ce = q.target;
      let { value: he } = ce;
      e.type === "number" && (he = I(he));
      const de = E(he);
      return de === e.modelValue && (ce.value = de), de;
    }
    function y() {
      a.value = !0;
    }
    function T(q) {
      a.value && (a.value = !1, q.target.dispatchEvent(new Event("input")));
    }
    function z(q) {
      if (a.value) return;
      const ce = $(q);
      S(e["onUpdate:modelValue"], ce), S(e.onInput, ce, q), h("onInput");
    }
    function P(q) {
      const ce = N($(q));
      e.modelModifiers.trim && S(e["onUpdate:modelValue"], ce), S(e.onChange, ce, q), h("onChange");
    }
    function R() {
      const { disabled: q, readonly: ce, clearable: he, onClear: de } = e;
      i?.disabled.value || i?.readonly.value || q || ce || !he || (S(e["onUpdate:modelValue"], ""), S(de, ""), h("onClear"));
    }
    function H(q) {
      const { disabled: ce, onClick: he } = e;
      i?.disabled.value || ce || (S(he, q), h("onClick"));
    }
    function I(q) {
      const ce = q.indexOf("-"), he = q.indexOf(".");
      return ce > -1 && (q = ce === 0 ? "-" + q.replace(/-/g, "") : q.replace(/-/g, "")), he > -1 && (q = q.slice(0, he + 1) + q.slice(he).replace(/\./g, "")), q.replace(/[^-0-9.]/g, "");
    }
    function N(q) {
      return e.modelModifiers.trim ? q.trim() : q;
    }
    function E(q) {
      return e.maxlength ? q.slice(0, G(e.maxlength)) : q;
    }
    function D(q) {
      const { disabled: ce } = e;
      i?.disabled.value || ce || q.target === r.value || (B(), Ze(q));
    }
    function A() {
      S(e["onUpdate:modelValue"], ""), d();
    }
    function M() {
      return u(e.rules, e.modelValue);
    }
    function B() {
      var q;
      (q = r.value) == null || q.focus();
    }
    function j() {
      r.value.blur();
    }
    function Y() {
      r.value.select();
    }
    return {
      el: r,
      id: n,
      isFocusing: t,
      isComposing: a,
      errorMessage: l,
      placeholderColor: g,
      normalizedType: f,
      cursor: c,
      maxlengthText: v,
      formDisabled: i?.disabled,
      formReadonly: i?.readonly,
      n: ew,
      classes: nw,
      isEmpty: zr,
      handleFocus: m,
      handleBlur: w,
      handleInput: z,
      handleChange: P,
      handleClear: R,
      handleClick: H,
      handleCompositionStart: y,
      handleCompositionEnd: T,
      handleMousedown: D,
      validate: M,
      resetValidation: d,
      reset: A,
      focus: B,
      blur: j,
      select: Y
    };
  }
});
Wp.render = ow;
var Ra = Wp;
se(Ra);
fe(Ra, Go);
var RA = Ra, Ft = Ra, Kp = {
  modelValue: {
    type: [
      String,
      Number,
      Boolean,
      Object,
      Array
    ],
    default: !1
  },
  checkedValue: {
    type: [
      String,
      Number,
      Boolean,
      Object,
      Array
    ],
    default: !0
  },
  uncheckedValue: {
    type: [
      String,
      Number,
      Boolean,
      Object,
      Array
    ],
    default: !1
  },
  checkedColor: String,
  uncheckedColor: String,
  disabled: Boolean,
  readonly: Boolean,
  indeterminate: Boolean,
  tabindex: String,
  iconSize: [String, Number],
  ripple: {
    type: Boolean,
    default: !0
  },
  validateTrigger: {
    type: Array,
    default: () => ["onChange"]
  },
  rules: [
    Array,
    Function,
    Object
  ],
  onClick: V(),
  onChange: V(),
  "onUpdate:modelValue": V(),
  "onUpdate:indeterminate": V()
}, qp = /* @__PURE__ */ Symbol("CHECKBOX_GROUP_BIND_CHECKBOX_KEY");
function iw() {
  const { bindChildren: e, childProviders: n, length: r } = Bn(qp);
  return {
    length: r,
    checkboxes: n,
    bindCheckboxes: e
  };
}
function lw() {
  const { bindParent: e, parentProvider: n, index: r } = Dn(qp);
  return {
    index: r,
    checkboxGroup: n,
    bindCheckboxGroup: e
  };
}
var ac = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: sw, n: uw, classes: dw } = te("checkbox"), cw = [
  "aria-checked",
  "aria-disabled",
  "tabindex"
];
function fw(e, n) {
  const r = Q("var-icon"), t = Q("var-hover-overlay"), a = Q("var-form-details"), o = _e("hover"), i = _e("ripple");
  return b(), k("div", { class: p(e.n("wrap")) }, [L("div", {
    ref: "checkbox",
    role: "checkbox",
    "aria-checked": e.isIndeterminate ? "mixed" : e.checked,
    "aria-disabled": e.formDisabled || e.disabled,
    class: p(e.n()),
    tabindex: e.tabindex == null ? e.disabled || e.formDisabled ? void 0 : "0" : e.tabindex,
    onFocus: n[1] || (n[1] = (l) => e.isFocusing = !0),
    onBlur: n[2] || (n[2] = (l) => e.isFocusing = !1),
    onClick: n[3] || (n[3] = (...l) => e.handleClick && e.handleClick(...l))
  }, [qe((b(), k("div", {
    class: p(e.classes(e.n("action"), [
      e.checked || e.isIndeterminate,
      e.n("--checked"),
      e.n("--unchecked")
    ], [e.errorMessage || e.checkboxGroupErrorMessage, e.n("--error")], [e.formDisabled || e.disabled, e.n("--disabled")])),
    style: Z({ color: e.checked || e.isIndeterminate ? e.checkedColor : e.uncheckedColor })
  }, [
    e.isIndeterminate ? (b(), k("span", {
      key: 0,
      class: p(e.n("icon")),
      style: Z({ fontSize: e.toSizeUnit(e.iconSize) })
    }, [F(e.$slots, "indeterminate-icon", {}, () => [U(r, { name: "minus-box" })])], 6)) : X("v-if", !0),
    e.checked && !e.isIndeterminate ? (b(), k("span", {
      key: 1,
      class: p(e.n("icon")),
      style: Z({ fontSize: e.toSizeUnit(e.iconSize) })
    }, [F(e.$slots, "checked-icon", {}, () => [U(r, { name: "checkbox-marked" })])], 6)) : X("v-if", !0),
    !e.checked && !e.isIndeterminate ? (b(), k("span", {
      key: 2,
      class: p(e.n("icon")),
      style: Z({ fontSize: e.toSizeUnit(e.iconSize) })
    }, [F(e.$slots, "unchecked-icon", {}, () => [U(r, { name: "checkbox-blank-outline" })])], 6)) : X("v-if", !0),
    U(t, {
      hovering: !e.disabled && !e.formDisabled && e.hovering,
      focusing: !e.disabled && !e.formDisabled && e.isFocusing
    }, null, 8, ["hovering", "focusing"])
  ], 6)), [[
    o,
    e.handleHovering,
    "desktop"
  ], [i, { disabled: e.formReadonly || e.readonly || e.formDisabled || e.disabled || !e.ripple }]]), e.$slots.default ? (b(), k("div", {
    key: 0,
    class: p(e.classes(e.n("text"), [e.errorMessage || e.checkboxGroupErrorMessage, e.n("--error")], [e.formDisabled || e.disabled, e.n("--disabled")])),
    onClick: n[0] || (n[0] = (...l) => e.handleTextClick && e.handleTextClick(...l))
  }, [F(e.$slots, "default", { checked: e.checked })], 2)) : X("v-if", !0)], 42, cw), U(a, { "error-message": e.errorMessage }, null, 8, ["error-message"])], 2);
}
var Xp = re({
  name: sw,
  directives: {
    Ripple: pn,
    Hover: Wn
  },
  components: {
    VarIcon: Je,
    VarFormDetails: Hn,
    VarHoverOverlay: Zn
  },
  props: Kp,
  setup(e) {
    const n = O(null), r = O(!1), t = wn(e, "modelValue"), a = wn(e, "indeterminate"), o = C(() => t.value === e.checkedValue), i = C(() => e.checkedValue), { checkboxGroup: l, bindCheckboxGroup: s } = lw(), { hovering: u, handleHovering: d } = sr(), { form: c, bindForm: f } = Kn(), { errorMessage: v, validateWithTrigger: g, validate: h, resetValidation: m } = xn(), w = {
      checkedValue: i,
      checked: o,
      sync: P,
      validate: E,
      resetValidation: m,
      reset: R
    };
    S(s, w), S(f, w), xe(() => window, "keydown", I), xe(() => window, "keyup", N);
    function $(D) {
      Ve(() => {
        const { validateTrigger: A, rules: M, modelValue: B } = e;
        g(A, D, M, B);
      });
    }
    function y(D) {
      return ac(this, null, function* () {
        const { checkedValue: A, onChange: M } = e;
        t.value = D, D === A ? l?.onChecked(A) : l?.onUnchecked(A), yield Ve(), S(M, D, a.value), $("onChange");
      });
    }
    function T(D) {
      return ac(this, null, function* () {
        const { disabled: A, readonly: M, checkedValue: B, uncheckedValue: j, onClick: Y } = e;
        if (c?.disabled.value || A || (S(Y, D), c?.readonly.value || M)) return;
        if (a.value === !0) {
          a.value = !1, yield Ve(), S(e.onChange, t.value, a.value), $("onChange");
          return;
        }
        const q = l ? l.checkedCount.value >= Number(l.max.value) : !1;
        !o.value && q || y(o.value ? j : B);
      });
    }
    function z() {
      n.value.focus();
    }
    function P(D) {
      const { checkedValue: A, uncheckedValue: M } = e;
      t.value = D.includes(A) ? A : M;
    }
    function R() {
      t.value = e.uncheckedValue, m();
    }
    function H(D) {
      const { checkedValue: A, uncheckedValue: M } = e;
      [A, M].includes(D) || (D = o.value ? M : A), y(D);
    }
    function I(D) {
      if (!r.value) return;
      const { key: A } = D;
      (A === "Enter" || A === " ") && Ze(D), A === "Enter" && n.value.click();
    }
    function N(D) {
      r.value && D.key === " " && (Ze(D), n.value.click());
    }
    function E() {
      return h(e.rules, e.modelValue);
    }
    return {
      checkbox: n,
      isFocusing: r,
      isIndeterminate: a,
      checked: o,
      errorMessage: v,
      checkboxGroupErrorMessage: l?.errorMessage,
      formDisabled: c?.disabled,
      formReadonly: c?.readonly,
      hovering: u,
      n: uw,
      classes: dw,
      handleHovering: d,
      handleClick: T,
      handleTextClick: z,
      toSizeUnit: Te,
      toggle: H,
      reset: R,
      validate: E,
      resetValidation: m
    };
  }
});
Xp.render = fw;
var Zo = Xp;
se(Zo);
fe(Zo, Kp);
var VA = Zo, dt = Zo, Gp = {
  label: {},
  value: {},
  disabled: Boolean,
  ripple: {
    type: Boolean,
    default: !0
  },
  option: Object,
  childrenTrigger: Boolean,
  highlight: Boolean,
  onKeyArrowX: V()
}, Zp = /* @__PURE__ */ Symbol("MENU_SELECT_BIND_MENU_OPTION_KEY");
function vw() {
  const { length: e, childProviders: n, bindChildren: r } = Bn(Zp);
  return {
    length: e,
    menuOptions: n,
    bindMenuOptions: r
  };
}
function pw() {
  const { index: e, parentProvider: n, bindParent: r } = Dn(Zp);
  return ar(!!r, "MenuOption", "<var-menu-option/> must in <var-menu-select/>"), {
    index: e,
    menuSelect: n,
    bindMenuSelect: r
  };
}
var mw = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: gw, n: hw, classes: bw } = te("menu-option"), yw = ["tabindex"];
function ww(e, n) {
  const r = Q("var-checkbox"), t = Q("maybe-v-node"), a = Q("var-icon"), o = Q("var-hover-overlay"), i = _e("ripple"), l = _e("hover");
  return qe((b(), k("div", {
    ref: "root",
    class: p(e.classes(e.n(), e.n("$--box"), e.n(`--${e.size}`), [e.optionSelected, e.n("--selected-color")], [e.interactionDisabled, e.n("--disabled")], [e.childrenTrigger, e.n("--children-trigger")])),
    tabindex: e.interactionDisabled ? void 0 : "-1",
    onClick: n[3] || (n[3] = (...s) => e.handleClick && e.handleClick(...s)),
    onFocus: n[4] || (n[4] = (s) => e.isFocusing = !0),
    onBlur: n[5] || (n[5] = (s) => e.isFocusing = !1)
  }, [
    L("div", { class: p(e.classes(e.n("cover"), [e.optionSelected, e.n("--selected-background")])) }, null, 2),
    e.multiple ? (b(), $e(r, {
      key: 0,
      ref: "checkbox",
      modelValue: e.optionSelected,
      "onUpdate:modelValue": n[0] || (n[0] = (s) => e.optionSelected = s),
      indeterminate: e.optionIndeterminate,
      "onUpdate:indeterminate": n[1] || (n[1] = (s) => e.optionIndeterminate = s),
      disabled: e.interactionDisabled,
      onClick: n[2] || (n[2] = Nn(() => {
      }, ["stop"])),
      onChange: e.handleSelect
    }, null, 8, [
      "modelValue",
      "indeterminate",
      "disabled",
      "onChange"
    ])) : X("v-if", !0),
    F(e.$slots, "default", {}, () => [L("div", { class: p(e.classes(e.n("text"))) }, [U(t, {
      is: e.labelVNode,
      class: p(e.n("$--ellipsis"))
    }, null, 8, ["is", "class"])], 2)]),
    e.childrenTrigger ? (b(), k("div", {
      key: 1,
      class: p(e.n("arrow"))
    }, [U(a, {
      "var-menu-option-cover": "",
      class: p(e.n("arrow-icon")),
      name: "chevron-right"
    }, null, 8, ["class"])], 2)) : X("v-if", !0),
    U(o, {
      hovering: (e.hovering || e.highlight) && !e.interactionDisabled,
      focusing: e.isFocusing && !e.interactionDisabled
    }, null, 8, ["hovering", "focusing"])
  ], 42, yw)), [[i, { disabled: e.interactionDisabled || !e.ripple }], [
    l,
    e.handleHovering,
    "desktop"
  ]]);
}
var Jp = re({
  name: gw,
  directives: {
    Ripple: pn,
    Hover: Wn
  },
  components: {
    VarCheckbox: dt,
    VarHoverOverlay: Zn,
    VarIcon: Je,
    MaybeVNode: ir
  },
  props: Gp,
  setup(e) {
    const n = O(), r = O(), t = O(!1), a = O(!1), o = O(!1), i = C(() => a.value), l = C(() => o.value), s = C(() => e.value), u = C(() => e.disabled), d = C(() => e.ripple), { menuSelect: c, bindMenuSelect: f } = pw(), { size: v, multiple: g, onSelect: h, computeLabel: m } = c, w = C(() => c.disabled.value || u.value), { hovering: $, handleHovering: y } = sr(), T = C(() => {
      var E;
      return Un(e.label) ? e.label((E = e.option) != null ? E : {
        label: e.label,
        value: e.value,
        disabled: e.disabled,
        ripple: e.ripple
      }, a.value) : e.label;
    }), z = {
      label: T,
      value: s,
      selected: i,
      disabled: u,
      ripple: d,
      indeterminate: l,
      sync: N
    };
    ge([() => e.label, () => e.value], m), f(z), xe(() => window, "keydown", R), xe(() => window, "keyup", H);
    function P() {
      if (!w.value && !(!g.value && e.childrenTrigger)) {
        if (g.value && o.value) {
          o.value = !1, a.value = !1, h(z);
          return;
        }
        g.value && !o.value && (a.value = !a.value), h(z);
      }
    }
    function R(E) {
      var D;
      !t.value && !((D = r.value) != null && D.isFocusing) || ((E.key === "ArrowRight" || E.key === "ArrowLeft") && (Ze(E), S(e.onKeyArrowX, E.key)), t.value && ((E.key === " " || E.key === "Enter") && Ze(E), E.key === "Enter" && n.value.click()));
    }
    function H(E) {
      t.value && E.key === " " && (Ze(E), n.value.click());
    }
    function I() {
      return mw(this, null, function* () {
        yield Ve(), h(z);
      });
    }
    function N(E, D) {
      a.value = E, Ba(D) && (o.value = D);
    }
    return {
      root: n,
      checkbox: r,
      optionSelected: a,
      optionIndeterminate: o,
      interactionDisabled: w,
      size: v,
      multiple: g,
      hovering: $,
      isFocusing: t,
      labelVNode: T,
      n: hw,
      classes: bw,
      handleHovering: y,
      handleClick: P,
      handleSelect: I
    };
  }
});
Jp.render = ww;
var Va = Jp;
se(Va);
fe(Va, Gp);
var LA = Va, Ht = Va, ed = {
  radius: {
    type: String,
    default: "normal"
  },
  show: Boolean,
  disabled: Boolean,
  trigger: {
    type: String,
    default: "click"
  },
  reference: [String, Object],
  placement: {
    type: String,
    default: "cover-top-start"
  },
  strategy: {
    type: String,
    default: "absolute"
  },
  offsetX: {
    type: [Number, String],
    default: 0
  },
  offsetY: {
    type: [Number, String],
    default: 0
  },
  teleport: {
    type: [
      String,
      Object,
      Boolean
    ],
    default: "body"
  },
  sameWidth: Boolean,
  elevation: {
    type: [
      Boolean,
      String,
      Number
    ],
    default: !0
  },
  defaultStyle: {
    type: Boolean,
    default: !0
  },
  popoverClass: String,
  closeOnClickReference: Boolean,
  closeOnKeyEscape: {
    type: Boolean,
    default: !0
  },
  onOpen: V(),
  onOpened: V(),
  onClose: V(),
  onClosed: V(),
  onClickOutside: V(),
  "onUpdate:show": V(),
  cascadeOptimization: Boolean
};
var ba = "bottom", Jo = "right", Qo = "left", kw = "auto", xo = [
  "top",
  ba,
  Jo,
  Qo
], _o = "start";
var $w = "clippingParents", Cw = "viewport", oc = "popper", Sw = "reference", ic = /* @__PURE__ */ xo.reduce(function(e, n) {
  return e.concat([n + "-" + _o, n + "-end"]);
}, []), Qp = /* @__PURE__ */ [].concat(xo, [kw]).reduce(function(e, n) {
  return e.concat([
    n,
    n + "-" + _o,
    n + "-end"
  ]);
}, []), Pw = "beforeRead", Ow = "read", zw = "afterRead", Tw = "beforeMain", Ew = "main", Dw = "afterMain", Bw = "beforeWrite", Iw = "write", Mw = "afterWrite", Aw = [
  Pw,
  Ow,
  zw,
  Tw,
  Ew,
  Dw,
  Bw,
  Iw,
  Mw
];
function pr(e) {
  if (e == null) return window;
  if (e.toString() !== "[object Window]") {
    var n = e.ownerDocument;
    return n && n.defaultView || window;
  }
  return e;
}
function Vr(e) {
  return e ? (e.nodeName || "").toLowerCase() : null;
}
function Gr(e) {
  return pr(e).getComputedStyle(e);
}
function $t(e) {
  return e instanceof pr(e).Element || e instanceof Element;
}
function br(e) {
  return e instanceof pr(e).HTMLElement || e instanceof HTMLElement;
}
function nd(e) {
  return typeof ShadowRoot > "u" ? !1 : e instanceof pr(e).ShadowRoot || e instanceof ShadowRoot;
}
function Nw(e) {
  return [
    "table",
    "td",
    "th"
  ].indexOf(Vr(e)) >= 0;
}
function pt(e) {
  return (($t(e) ? e.ownerDocument : e.document) || window.document).documentElement;
}
function ei(e) {
  return Vr(e) === "html" ? e : e.assignedSlot || e.parentNode || (nd(e) ? e.host : null) || pt(e);
}
function is() {
  var e = navigator.userAgentData;
  return e != null && e.brands && Array.isArray(e.brands) ? e.brands.map(function(n) {
    return n.brand + "/" + n.version;
  }).join(" ") : navigator.userAgent;
}
function lc(e) {
  return !br(e) || Gr(e).position === "fixed" ? null : e.offsetParent;
}
function Rw(e) {
  var n = /firefox/i.test(is());
  if (/Trident/i.test(is()) && br(e) && Gr(e).position === "fixed")
    return null;
  var r = ei(e);
  for (nd(r) && (r = r.host); br(r) && ["html", "body"].indexOf(Vr(r)) < 0; ) {
    var t = Gr(r);
    if (t.transform !== "none" || t.perspective !== "none" || t.contain === "paint" || ["transform", "perspective"].indexOf(t.willChange) !== -1 || n && t.willChange === "filter" || n && t.filter && t.filter !== "none") return r;
    r = r.parentNode;
  }
  return null;
}
function rd(e) {
  for (var n = pr(e), r = lc(e); r && Nw(r) && Gr(r).position === "static"; ) r = lc(r);
  return r && (Vr(r) === "html" || Vr(r) === "body" && Gr(r).position === "static") ? n : r || Rw(e) || n;
}
function it(e) {
  return e.split("-")[0];
}
function ya(e) {
  return e.split("-")[1];
}
var da = Math.max, sc = Math.min, Ut = Math.round, Vw = {
  top: "auto",
  right: "auto",
  bottom: "auto",
  left: "auto"
};
function Lw(e, n) {
  var r = e.x, t = e.y, a = n.devicePixelRatio || 1;
  return {
    x: Ut(r * a) / a || 0,
    y: Ut(t * a) / a || 0
  };
}
function uc(e) {
  var n, r = e.popper, t = e.popperRect, a = e.placement, o = e.variation, i = e.offsets, l = e.position, s = e.gpuAcceleration, u = e.adaptive, d = e.roundOffsets, c = e.isFixed, f = i.x, v = f === void 0 ? 0 : f, g = i.y, h = g === void 0 ? 0 : g, m = typeof d == "function" ? d({
    x: v,
    y: h
  }) : {
    x: v,
    y: h
  };
  v = m.x, h = m.y;
  var w = i.hasOwnProperty("x"), $ = i.hasOwnProperty("y"), y = Qo, T = "top", z = window;
  if (u) {
    var P = rd(r), R = "clientHeight", H = "clientWidth";
    if (P === pr(r) && (P = pt(r), Gr(P).position !== "static" && l === "absolute" && (R = "scrollHeight", H = "scrollWidth")), P = P, a === "top" || (a === "left" || a === "right") && o === "end") {
      T = ba;
      var I = c && P === z && z.visualViewport ? z.visualViewport.height : P[R];
      h -= I - t.height, h *= s ? 1 : -1;
    }
    if (a === "left" || (a === "top" || a === "bottom") && o === "end") {
      y = Jo;
      var N = c && P === z && z.visualViewport ? z.visualViewport.width : P[H];
      v -= N - t.width, v *= s ? 1 : -1;
    }
  }
  var E = Object.assign({ position: l }, u && Vw), D = d === !0 ? Lw({
    x: v,
    y: h
  }, pr(r)) : {
    x: v,
    y: h
  };
  if (v = D.x, h = D.y, s) {
    var A;
    return Object.assign({}, E, (A = {}, A[T] = $ ? "0" : "", A[y] = w ? "0" : "", A.transform = (z.devicePixelRatio || 1) <= 1 ? "translate(" + v + "px, " + h + "px)" : "translate3d(" + v + "px, " + h + "px, 0)", A));
  }
  return Object.assign({}, E, (n = {}, n[T] = $ ? h + "px" : "", n[y] = w ? v + "px" : "", n.transform = "", n));
}
function Fw(e) {
  var n = e.state, r = e.options, t = r.gpuAcceleration, a = t === void 0 ? !0 : t, o = r.adaptive, i = o === void 0 ? !0 : o, l = r.roundOffsets, s = l === void 0 ? !0 : l, u = {
    placement: it(n.placement),
    variation: ya(n.placement),
    popper: n.elements.popper,
    popperRect: n.rects.popper,
    gpuAcceleration: a,
    isFixed: n.options.strategy === "fixed"
  };
  n.modifiersData.popperOffsets != null && (n.styles.popper = Object.assign({}, n.styles.popper, uc(Object.assign({}, u, {
    offsets: n.modifiersData.popperOffsets,
    position: n.options.strategy,
    adaptive: i,
    roundOffsets: s
  })))), n.modifiersData.arrow != null && (n.styles.arrow = Object.assign({}, n.styles.arrow, uc(Object.assign({}, u, {
    offsets: n.modifiersData.arrow,
    position: "absolute",
    adaptive: !1,
    roundOffsets: s
  })))), n.attributes.popper = Object.assign({}, n.attributes.popper, { "data-popper-placement": n.placement });
}
var xp = {
  name: "computeStyles",
  enabled: !0,
  phase: "beforeWrite",
  fn: Fw,
  data: {}
}, Hw = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function co(e) {
  return e.replace(/left|right|bottom|top/g, function(n) {
    return Hw[n];
  });
}
var Uw = {
  start: "end",
  end: "start"
};
function dc(e) {
  return e.replace(/start|end/g, function(n) {
    return Uw[n];
  });
}
function _p() {
  return !/^((?!chrome|android).)*safari/i.test(is());
}
function jt(e, n, r) {
  n === void 0 && (n = !1), r === void 0 && (r = !1);
  var t = e.getBoundingClientRect(), a = 1, o = 1;
  n && br(e) && (a = e.offsetWidth > 0 && Ut(t.width) / e.offsetWidth || 1, o = e.offsetHeight > 0 && Ut(t.height) / e.offsetHeight || 1);
  var i = ($t(e) ? pr(e) : window).visualViewport, l = !_p() && r, s = (t.left + (l && i ? i.offsetLeft : 0)) / a, u = (t.top + (l && i ? i.offsetTop : 0)) / o, d = t.width / a, c = t.height / o;
  return {
    width: d,
    height: c,
    top: u,
    right: s + d,
    bottom: u + c,
    left: s,
    x: s,
    y: u
  };
}
function td(e) {
  var n = pr(e);
  return {
    scrollLeft: n.pageXOffset,
    scrollTop: n.pageYOffset
  };
}
function ad(e) {
  return jt(pt(e)).left + td(e).scrollLeft;
}
function jw(e, n) {
  var r = pr(e), t = pt(e), a = r.visualViewport, o = t.clientWidth, i = t.clientHeight, l = 0, s = 0;
  if (a) {
    o = a.width, i = a.height;
    var u = _p();
    (u || !u && n === "fixed") && (l = a.offsetLeft, s = a.offsetTop);
  }
  return {
    width: o,
    height: i,
    x: l + ad(e),
    y: s
  };
}
function Yw(e) {
  var n, r = pt(e), t = td(e), a = (n = e.ownerDocument) == null ? void 0 : n.body, o = da(r.scrollWidth, r.clientWidth, a ? a.scrollWidth : 0, a ? a.clientWidth : 0), i = da(r.scrollHeight, r.clientHeight, a ? a.scrollHeight : 0, a ? a.clientHeight : 0), l = -t.scrollLeft + ad(e), s = -t.scrollTop;
  return Gr(a || r).direction === "rtl" && (l += da(r.clientWidth, a ? a.clientWidth : 0) - o), {
    width: o,
    height: i,
    x: l,
    y: s
  };
}
function od(e) {
  var n = Gr(e), r = n.overflow, t = n.overflowX, a = n.overflowY;
  return /auto|scroll|overlay|hidden/.test(r + a + t);
}
function em(e) {
  return [
    "html",
    "body",
    "#document"
  ].indexOf(Vr(e)) >= 0 ? e.ownerDocument.body : br(e) && od(e) ? e : em(ei(e));
}
function ca(e, n) {
  var r;
  n === void 0 && (n = []);
  var t = em(e), a = t === ((r = e.ownerDocument) == null ? void 0 : r.body), o = pr(t), i = a ? [o].concat(o.visualViewport || [], od(t) ? t : []) : t, l = n.concat(i);
  return a ? l : l.concat(ca(ei(i)));
}
function Ww(e, n) {
  var r = n.getRootNode && n.getRootNode();
  if (e.contains(n)) return !0;
  if (r && nd(r)) {
    var t = n;
    do {
      if (t && e.isSameNode(t)) return !0;
      t = t.parentNode || t.host;
    } while (t);
  }
  return !1;
}
function ls(e) {
  return Object.assign({}, e, {
    left: e.x,
    top: e.y,
    right: e.x + e.width,
    bottom: e.y + e.height
  });
}
function Kw(e, n) {
  var r = jt(e, !1, n === "fixed");
  return r.top = r.top + e.clientTop, r.left = r.left + e.clientLeft, r.bottom = r.top + e.clientHeight, r.right = r.left + e.clientWidth, r.width = e.clientWidth, r.height = e.clientHeight, r.x = r.left, r.y = r.top, r;
}
function cc(e, n, r) {
  return n === "viewport" ? ls(jw(e, r)) : $t(n) ? Kw(n, r) : ls(Yw(pt(e)));
}
function qw(e) {
  var n = ca(ei(e)), r = ["absolute", "fixed"].indexOf(Gr(e).position) >= 0 && br(e) ? rd(e) : e;
  return $t(r) ? n.filter(function(t) {
    return $t(t) && Ww(t, r) && Vr(t) !== "body";
  }) : [];
}
function Xw(e, n, r, t) {
  var a = n === "clippingParents" ? qw(e) : [].concat(n), o = [].concat(a, [r]), i = o[0], l = o.reduce(function(s, u) {
    var d = cc(e, u, t);
    return s.top = da(d.top, s.top), s.right = sc(d.right, s.right), s.bottom = sc(d.bottom, s.bottom), s.left = da(d.left, s.left), s;
  }, cc(e, i, t));
  return l.width = l.right - l.left, l.height = l.bottom - l.top, l.x = l.left, l.y = l.top, l;
}
function Gw(e) {
  return ["top", "bottom"].indexOf(e) >= 0 ? "x" : "y";
}
function nm(e) {
  var n = e.reference, r = e.element, t = e.placement, a = t ? it(t) : null, o = t ? ya(t) : null, i = n.x + n.width / 2 - r.width / 2, l = n.y + n.height / 2 - r.height / 2, s;
  switch (a) {
    case "top":
      s = {
        x: i,
        y: n.y - r.height
      };
      break;
    case ba:
      s = {
        x: i,
        y: n.y + n.height
      };
      break;
    case Jo:
      s = {
        x: n.x + n.width,
        y: l
      };
      break;
    case Qo:
      s = {
        x: n.x - r.width,
        y: l
      };
      break;
    default:
      s = {
        x: n.x,
        y: n.y
      };
  }
  var u = a ? Gw(a) : null;
  if (u != null) {
    var d = u === "y" ? "height" : "width";
    switch (o) {
      case _o:
        s[u] = s[u] - (n[d] / 2 - r[d] / 2);
        break;
      case "end":
        s[u] = s[u] + (n[d] / 2 - r[d] / 2);
    }
  }
  return s;
}
function Zw() {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  };
}
function Jw(e) {
  return Object.assign({}, Zw(), e);
}
function Qw(e, n) {
  return n.reduce(function(r, t) {
    return r[t] = e, r;
  }, {});
}
function rm(e, n) {
  n === void 0 && (n = {});
  var r = n, t = r.placement, a = t === void 0 ? e.placement : t, o = r.strategy, i = o === void 0 ? e.strategy : o, l = r.boundary, s = l === void 0 ? $w : l, u = r.rootBoundary, d = u === void 0 ? Cw : u, c = r.elementContext, f = c === void 0 ? oc : c, v = r.altBoundary, g = v === void 0 ? !1 : v, h = r.padding, m = h === void 0 ? 0 : h, w = Jw(typeof m != "number" ? m : Qw(m, xo)), $ = f === "popper" ? Sw : oc, y = e.rects.popper, T = e.elements[g ? $ : f], z = Xw($t(T) ? T : T.contextElement || pt(e.elements.popper), s, d, i), P = jt(e.elements.reference), R = nm({
    reference: P,
    element: y,
    strategy: "absolute",
    placement: a
  }), H = ls(Object.assign({}, y, R)), I = f === "popper" ? H : P, N = {
    top: z.top - I.top + w.top,
    bottom: I.bottom - z.bottom + w.bottom,
    left: z.left - I.left + w.left,
    right: I.right - z.right + w.right
  }, E = e.modifiersData.offset;
  if (f === "popper" && E) {
    var D = E[a];
    Object.keys(N).forEach(function(A) {
      var M = ["right", "bottom"].indexOf(A) >= 0 ? 1 : -1, B = ["top", "bottom"].indexOf(A) >= 0 ? "y" : "x";
      N[A] += D[B] * M;
    });
  }
  return N;
}
function xw(e, n) {
  n === void 0 && (n = {});
  var r = n, t = r.placement, a = r.boundary, o = r.rootBoundary, i = r.padding, l = r.flipVariations, s = r.allowedAutoPlacements, u = s === void 0 ? Qp : s, d = ya(t), c = d ? l ? ic : ic.filter(function(g) {
    return ya(g) === d;
  }) : xo, f = c.filter(function(g) {
    return u.indexOf(g) >= 0;
  });
  f.length === 0 && (f = c);
  var v = f.reduce(function(g, h) {
    return g[h] = rm(e, {
      placement: h,
      boundary: a,
      rootBoundary: o,
      padding: i
    })[it(h)], g;
  }, {});
  return Object.keys(v).sort(function(g, h) {
    return v[g] - v[h];
  });
}
function _w(e) {
  if (it(e) === "auto") return [];
  var n = co(e);
  return [
    dc(e),
    n,
    dc(n)
  ];
}
function ek(e) {
  var n = e.state, r = e.options, t = e.name;
  if (!n.modifiersData[t]._skip) {
    for (var a = r.mainAxis, o = a === void 0 ? !0 : a, i = r.altAxis, l = i === void 0 ? !0 : i, s = r.fallbackPlacements, u = r.padding, d = r.boundary, c = r.rootBoundary, f = r.altBoundary, v = r.flipVariations, g = v === void 0 ? !0 : v, h = r.allowedAutoPlacements, m = n.options.placement, w = it(m) === m, $ = s || (w || !g ? [co(m)] : _w(m)), y = [m].concat($).reduce(function(J, ne) {
      return J.concat(it(ne) === "auto" ? xw(n, {
        placement: ne,
        boundary: d,
        rootBoundary: c,
        padding: u,
        flipVariations: g,
        allowedAutoPlacements: h
      }) : ne);
    }, []), T = n.rects.reference, z = n.rects.popper, P = /* @__PURE__ */ new Map(), R = !0, H = y[0], I = 0; I < y.length; I++) {
      var N = y[I], E = it(N), D = ya(N) === _o, A = ["top", ba].indexOf(E) >= 0, M = A ? "width" : "height", B = rm(n, {
        placement: N,
        boundary: d,
        rootBoundary: c,
        altBoundary: f,
        padding: u
      }), j = A ? D ? Jo : Qo : D ? ba : "top";
      T[M] > z[M] && (j = co(j));
      var Y = co(j), q = [];
      if (o && q.push(B[E] <= 0), l && q.push(B[j] <= 0, B[Y] <= 0), q.every(function(J) {
        return J;
      })) {
        H = N, R = !1;
        break;
      }
      P.set(N, q);
    }
    if (R)
      for (var ce = g ? 3 : 1, he = function(ne) {
        var pe = y.find(function(ze) {
          var W = P.get(ze);
          if (W) return W.slice(0, ne).every(function(ae) {
            return ae;
          });
        });
        if (pe)
          return H = pe, "break";
      }, de = ce; de > 0 && he(de) !== "break"; de--) ;
    n.placement !== H && (n.modifiersData[t]._skip = !0, n.placement = H, n.reset = !0);
  }
}
var nk = {
  name: "flip",
  enabled: !0,
  phase: "main",
  fn: ek,
  requiresIfExists: ["offset"],
  data: { _skip: !1 }
};
function rk(e, n, r) {
  var t = it(e), a = ["left", "top"].indexOf(t) >= 0 ? -1 : 1, o = typeof r == "function" ? r(Object.assign({}, n, { placement: e })) : r, i = o[0], l = o[1];
  return i = i || 0, l = (l || 0) * a, ["left", "right"].indexOf(t) >= 0 ? {
    x: l,
    y: i
  } : {
    x: i,
    y: l
  };
}
function tk(e) {
  var n = e.state, r = e.options, t = e.name, a = r.offset, o = a === void 0 ? [0, 0] : a, i = Qp.reduce(function(d, c) {
    return d[c] = rk(c, n.rects, o), d;
  }, {}), l = i[n.placement], s = l.x, u = l.y;
  n.modifiersData.popperOffsets != null && (n.modifiersData.popperOffsets.x += s, n.modifiersData.popperOffsets.y += u), n.modifiersData[t] = i;
}
var ak = {
  name: "offset",
  enabled: !0,
  phase: "main",
  requires: ["popperOffsets"],
  fn: tk
};
function ok(e) {
  return {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  };
}
function ik(e) {
  return e === pr(e) || !br(e) ? td(e) : ok(e);
}
function lk(e) {
  var n = e.getBoundingClientRect(), r = Ut(n.width) / e.offsetWidth || 1, t = Ut(n.height) / e.offsetHeight || 1;
  return r !== 1 || t !== 1;
}
function sk(e, n, r) {
  r === void 0 && (r = !1);
  var t = br(n), a = br(n) && lk(n), o = pt(n), i = jt(e, a, r), l = {
    scrollLeft: 0,
    scrollTop: 0
  }, s = {
    x: 0,
    y: 0
  };
  return (t || !t && !r) && ((Vr(n) !== "body" || od(o)) && (l = ik(n)), br(n) ? (s = jt(n, !0), s.x += n.clientLeft, s.y += n.clientTop) : o && (s.x = ad(o))), {
    x: i.left + l.scrollLeft - s.x,
    y: i.top + l.scrollTop - s.y,
    width: i.width,
    height: i.height
  };
}
function uk(e) {
  var n = jt(e), r = e.offsetWidth, t = e.offsetHeight;
  return Math.abs(n.width - r) <= 1 && (r = n.width), Math.abs(n.height - t) <= 1 && (t = n.height), {
    x: e.offsetLeft,
    y: e.offsetTop,
    width: r,
    height: t
  };
}
function dk(e) {
  var n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), t = [];
  e.forEach(function(o) {
    n.set(o.name, o);
  });
  function a(o) {
    r.add(o.name), [].concat(o.requires || [], o.requiresIfExists || []).forEach(function(i) {
      if (!r.has(i)) {
        var l = n.get(i);
        l && a(l);
      }
    }), t.push(o);
  }
  return e.forEach(function(o) {
    r.has(o.name) || a(o);
  }), t;
}
function ck(e) {
  var n = dk(e);
  return Aw.reduce(function(r, t) {
    return r.concat(n.filter(function(a) {
      return a.phase === t;
    }));
  }, []);
}
function fk(e) {
  var n;
  return function() {
    return n || (n = new Promise(function(r) {
      Promise.resolve().then(function() {
        n = void 0, r(e());
      });
    })), n;
  };
}
function vk(e) {
  var n = e.reduce(function(r, t) {
    var a = r[t.name];
    return r[t.name] = a ? Object.assign({}, a, t, {
      options: Object.assign({}, a.options, t.options),
      data: Object.assign({}, a.data, t.data)
    }) : t, r;
  }, {});
  return Object.keys(n).map(function(r) {
    return n[r];
  });
}
var fc = {
  placement: "bottom",
  modifiers: [],
  strategy: "absolute"
};
function vc() {
  for (var e = arguments.length, n = new Array(e), r = 0; r < e; r++) n[r] = arguments[r];
  return !n.some(function(t) {
    return !(t && typeof t.getBoundingClientRect == "function");
  });
}
function pk(e) {
  e === void 0 && (e = {});
  var n = e, r = n.defaultModifiers, t = r === void 0 ? [] : r, a = n.defaultOptions, o = a === void 0 ? fc : a;
  return function(l, s, u) {
    u === void 0 && (u = o);
    var d = {
      placement: "bottom",
      orderedModifiers: [],
      options: Object.assign({}, fc, o),
      modifiersData: {},
      elements: {
        reference: l,
        popper: s
      },
      attributes: {},
      styles: {}
    }, c = [], f = !1, v = {
      state: d,
      setOptions: function(w) {
        var $ = typeof w == "function" ? w(d.options) : w;
        h(), d.options = Object.assign({}, o, d.options, $), d.scrollParents = {
          reference: $t(l) ? ca(l) : l.contextElement ? ca(l.contextElement) : [],
          popper: ca(s)
        };
        var y = ck(vk([].concat(t, d.options.modifiers)));
        return d.orderedModifiers = y.filter(function(T) {
          return T.enabled;
        }), g(), v.update();
      },
      forceUpdate: function() {
        if (!f) {
          var w = d.elements, $ = w.reference, y = w.popper;
          if (vc($, y)) {
            d.rects = {
              reference: sk($, rd(y), d.options.strategy === "fixed"),
              popper: uk(y)
            }, d.reset = !1, d.placement = d.options.placement, d.orderedModifiers.forEach(function(N) {
              return d.modifiersData[N.name] = Object.assign({}, N.data);
            });
            for (var T = 0; T < d.orderedModifiers.length; T++) {
              if (d.reset === !0) {
                d.reset = !1, T = -1;
                continue;
              }
              var z = d.orderedModifiers[T], P = z.fn, R = z.options, H = R === void 0 ? {} : R, I = z.name;
              typeof P == "function" && (d = P({
                state: d,
                options: H,
                name: I,
                instance: v
              }) || d);
            }
          }
        }
      },
      update: fk(function() {
        return new Promise(function(m) {
          v.forceUpdate(), m(d);
        });
      }),
      destroy: function() {
        h(), f = !0;
      }
    };
    if (!vc(l, s)) return v;
    v.setOptions(u).then(function(m) {
      !f && u.onFirstUpdate && u.onFirstUpdate(m);
    });
    function g() {
      d.orderedModifiers.forEach(function(m) {
        var w = m.name, $ = m.options, y = $ === void 0 ? {} : $, T = m.effect;
        if (typeof T == "function") {
          var z = T({
            state: d,
            name: w,
            instance: v,
            options: y
          });
          c.push(z || function() {
          });
        }
      });
    }
    function h() {
      c.forEach(function(m) {
        return m();
      }), c = [];
    }
    return v;
  };
}
var xa = { passive: !0 };
function mk(e) {
  var n = e.state, r = e.instance, t = e.options, a = t.scroll, o = a === void 0 ? !0 : a, i = t.resize, l = i === void 0 ? !0 : i, s = pr(n.elements.popper), u = [].concat(n.scrollParents.reference, n.scrollParents.popper);
  return o && u.forEach(function(d) {
    d.addEventListener("scroll", r.update, xa);
  }), l && s.addEventListener("resize", r.update, xa), function() {
    o && u.forEach(function(d) {
      d.removeEventListener("scroll", r.update, xa);
    }), l && s.removeEventListener("resize", r.update, xa);
  };
}
var gk = {
  name: "eventListeners",
  enabled: !0,
  phase: "write",
  fn: function() {
  },
  effect: mk,
  data: {}
};
function hk(e) {
  var n = e.state, r = e.name;
  n.modifiersData[r] = nm({
    reference: n.rects.reference,
    element: n.rects.popper,
    strategy: "absolute",
    placement: n.placement
  });
}
var bk = {
  name: "popperOffsets",
  enabled: !0,
  phase: "read",
  fn: hk,
  data: {}
};
function yk(e) {
  var n = e.state;
  Object.keys(n.elements).forEach(function(r) {
    var t = n.styles[r] || {}, a = n.attributes[r] || {}, o = n.elements[r];
    !br(o) || !Vr(o) || (Object.assign(o.style, t), Object.keys(a).forEach(function(i) {
      var l = a[i];
      l === !1 ? o.removeAttribute(i) : o.setAttribute(i, l === !0 ? "" : l);
    }));
  });
}
function wk(e) {
  var n = e.state, r = {
    popper: {
      position: n.options.strategy,
      left: "0",
      top: "0",
      margin: "0"
    },
    arrow: { position: "absolute" },
    reference: {}
  };
  return Object.assign(n.elements.popper.style, r.popper), n.styles = r, n.elements.arrow && Object.assign(n.elements.arrow.style, r.arrow), function() {
    Object.keys(n.elements).forEach(function(t) {
      var a = n.elements[t], o = n.attributes[t] || {}, i = Object.keys(n.styles.hasOwnProperty(t) ? n.styles[t] : r[t]).reduce(function(l, s) {
        return l[s] = "", l;
      }, {});
      !br(a) || !Vr(a) || (Object.assign(a.style, i), Object.keys(o).forEach(function(l) {
        a.removeAttribute(l);
      }));
    });
  };
}
var kk = {
  name: "applyStyles",
  enabled: !0,
  phase: "write",
  fn: yk,
  effect: wk,
  requires: ["computeStyles"]
}, $k = [
  gk,
  bk,
  xp,
  kk
], Ck = /* @__PURE__ */ pk({ defaultModifiers: $k }), Sk = Object.defineProperty, Pk = Object.defineProperties, Ok = Object.getOwnPropertyDescriptors, pc = Object.getOwnPropertySymbols, zk = Object.prototype.hasOwnProperty, Tk = Object.prototype.propertyIsEnumerable, mc = (e, n, r) => n in e ? Sk(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, Fl = (e, n) => {
  for (var r in n || (n = {})) zk.call(n, r) && mc(e, r, n[r]);
  if (pc)
    for (var r of pc(n)) Tk.call(n, r) && mc(e, r, n[r]);
  return e;
}, Hl = (e, n) => Pk(e, Ok(n)), gc = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
});
function tm(e) {
  const n = O(null), r = O(null), t = O({
    width: 0,
    height: 0
  }), a = wn(e, "show", {
    passive: !0,
    defaultValue: !1,
    emit(Y, q) {
      S(q ? e.onOpen : e.onClose);
    }
  }), { zIndex: o } = Ma(() => a.value, 1);
  Zu(() => a.value, o);
  let i = null, l, s = !1, u = !1, d = 0, c = !0;
  xe(() => window, "keydown", A), ge(() => [
    e.offsetX,
    e.offsetY,
    e.placement,
    e.strategy
  ], M), ge(() => e.disabled, j), ge(() => a.value, (Y) => {
    Y && M();
  }), kr(M), Er(f), Xt(v);
  function f() {
    const Y = N();
    i = Ck(Y, r.value, I()), Y.addEventListener("mouseenter", m), Y.addEventListener("mouseleave", w), Y.addEventListener("click", T), document.addEventListener("click", z);
  }
  function v() {
    const Y = N();
    Y && (Y.removeEventListener("mouseenter", m), Y.removeEventListener("mouseleave", w), Y.removeEventListener("click", T)), i.destroy(), document.removeEventListener("click", z);
  }
  function g() {
    const Y = N();
    if (!Y) return;
    const { width: q, height: ce } = Ur(Y);
    t.value = {
      width: vn(q),
      height: vn(ce)
    };
  }
  function h() {
    switch (e.placement) {
      case "top":
      case "cover-bottom":
        return "bottom";
      case "top-start":
      case "right-end":
      case "cover-bottom-start":
        return "bottom left";
      case "top-end":
      case "left-end":
      case "cover-bottom-end":
        return "bottom right";
      case "bottom":
      case "cover-top":
        return "top";
      case "bottom-start":
      case "right-start":
      case "cover-top-start":
        return "top left";
      case "bottom-end":
      case "left-start":
      case "cover-top-end":
        return "top right";
      case "left":
      case "cover-right":
        return "right";
      case "right":
      case "cover-left":
        return "left";
    }
  }
  function m() {
    e.trigger === "hover" && (u = !0, d++, B());
  }
  function w() {
    return gc(this, null, function* () {
      if (e.trigger !== "hover") return;
      u = !1;
      const Y = ++d;
      yield Gn(), !(Y !== d || u || s) && j();
    });
  }
  function $() {
    e.trigger === "hover" && (s = !0, d++, e.cascadeOptimization && (c = !1));
  }
  function y() {
    return gc(this, null, function* () {
      if (e.trigger !== "hover") return;
      s = !1;
      const Y = ++d;
      yield Gn(), !(Y !== d || u || s) && j();
    });
  }
  function T() {
    if (e.trigger === "click") {
      if (e.closeOnClickReference && a.value) {
        j();
        return;
      }
      B();
    }
  }
  function z(Y) {
    const q = N();
    if (q && !q.contains(Y.target)) {
      if (e.trigger !== "click") return;
      P(), S(e.onClickOutside, Y);
    }
  }
  function P() {
    j();
  }
  function R() {
    M(), S(e.onClosed);
  }
  function H() {
    const { offsetX: Y, offsetY: q, placement: ce } = e;
    g();
    const he = {
      x: vn(Y),
      y: vn(q)
    };
    switch (ce) {
      case "cover-top":
        return {
          placement: "bottom",
          skidding: he.x,
          distance: he.y - t.value.height
        };
      case "cover-top-start":
        return {
          placement: "bottom-start",
          skidding: he.x,
          distance: he.y - t.value.height
        };
      case "cover-top-end":
        return {
          placement: "bottom-end",
          skidding: he.x,
          distance: he.y - t.value.height
        };
      case "cover-bottom":
        return {
          placement: "top",
          skidding: he.x,
          distance: -he.y - t.value.height
        };
      case "cover-bottom-start":
        return {
          placement: "top-start",
          skidding: he.x,
          distance: -he.y - t.value.height
        };
      case "cover-bottom-end":
        return {
          placement: "top-end",
          skidding: he.x,
          distance: -he.y - t.value.height
        };
      case "cover-left":
        return {
          placement: "right",
          skidding: he.y,
          distance: he.x - t.value.width
        };
      case "cover-right":
        return {
          placement: "left",
          skidding: he.y,
          distance: -he.x - t.value.width
        };
      case "left":
      case "left-start":
      case "left-end":
        return {
          placement: ce,
          skidding: he.y,
          distance: -he.x
        };
      case "top":
      case "top-start":
      case "top-end":
        return {
          placement: ce,
          skidding: he.x,
          distance: -he.y
        };
      case "bottom":
      case "bottom-start":
      case "bottom-end":
        return {
          placement: ce,
          skidding: he.x,
          distance: he.y
        };
      case "right":
      case "right-start":
      case "right-end":
        return {
          placement: ce,
          skidding: he.y,
          distance: he.x
        };
    }
  }
  function I() {
    const { placement: Y, skidding: q, distance: ce } = H();
    return {
      placement: Y,
      modifiers: [
        Hl(Fl({}, nk), { enabled: a.value }),
        Hl(Fl({}, ak), { options: { offset: [q, ce] } }),
        Hl(Fl({}, xp), {
          options: {
            adaptive: !1,
            gpuAcceleration: !1
          },
          enabled: a.value
        }),
        {
          name: "applyTransformOrigin",
          enabled: a.value,
          phase: "beforeWrite",
          fn({ state: he }) {
            he.styles.popper.transformOrigin = h();
          }
        }
      ],
      strategy: e.strategy
    };
  }
  function N() {
    var Y, q;
    const ce = (Y = l ?? e.reference) != null ? Y : n.value;
    return On(ce) ? (q = n.value) == null ? void 0 : q.querySelector(ce) : ce;
  }
  function E(Y) {
    c = Y;
  }
  function D(Y) {
    v(), l = Y, f();
  }
  function A(Y) {
    const { closeOnKeyEscape: q = !1 } = e;
    Y.key === "Escape" && q && a.value && (Ze(Y), j());
  }
  function M() {
    i.setOptions(I());
  }
  function B() {
    e.disabled || (a.value = !0, S(e["onUpdate:show"], !0));
  }
  function j() {
    c && (a.value = !1, S(e["onUpdate:show"], !1));
  }
  return {
    show: a,
    popover: r,
    zIndex: o,
    host: n,
    referenceSize: t,
    handlePopoverClose: P,
    handlePopoverMouseenter: $,
    handlePopoverMouseleave: y,
    handleClosed: R,
    setReference: D,
    setAllowClose: E,
    resize: M,
    open: B,
    close: j
  };
}
var { name: Ek, n: Dk, classes: Bk } = te("menu");
function Ik(e, n) {
  return b(), k("div", {
    ref: "host",
    class: p(e.classes(e.n(), e.n("$--box")))
  }, [F(e.$slots, "default"), (b(), $e(Hr, {
    to: e.teleport === !1 ? void 0 : e.teleport,
    disabled: e.teleportDisabled || e.teleport === !1
  }, [U(bn, {
    name: e.n(),
    onAfterEnter: e.onOpened,
    onAfterLeave: e.handleClosed,
    persisted: ""
  }, {
    default: le(() => [qe(L("div", {
      ref: "popover",
      style: Z({
        zIndex: e.zIndex,
        width: e.sameWidth ? e.toSizeUnit(Math.ceil(e.referenceSize.width)) : void 0
      }),
      class: p(e.classes(e.n("menu"), e.n("$--box"), e.n("$--scrollbar"), [e.radius !== "normal", e.n(`--radius-${e.radius}`)], e.popoverClass, [e.defaultStyle, e.n("--menu-background-color")], [e.defaultStyle, e.formatElevation(e.elevation, 3)])),
      onClick: n[0] || (n[0] = Nn(() => {
      }, ["stop"])),
      onMouseenter: n[1] || (n[1] = (...r) => e.handlePopoverMouseenter && e.handlePopoverMouseenter(...r)),
      onMouseleave: n[2] || (n[2] = (...r) => e.handlePopoverMouseleave && e.handlePopoverMouseleave(...r))
    }, [F(e.$slots, "menu")], 38), [[wr, e.show]])]),
    _: 3
  }, 8, [
    "name",
    "onAfterEnter",
    "onAfterLeave"
  ])], 8, ["to", "disabled"]))], 2);
}
var am = re({
  name: Ek,
  props: ed,
  setup(e) {
    const { disabled: n } = Tt(), { popover: r, host: t, referenceSize: a, show: o, zIndex: i, handlePopoverMouseenter: l, handlePopoverMouseleave: s, handlePopoverClose: u, handleClosed: d, setAllowClose: c, open: f, close: v, resize: g, setReference: h } = tm(e);
    function m() {
      c(!0);
    }
    return {
      popover: r,
      host: t,
      referenceSize: a,
      show: o,
      zIndex: i,
      teleportDisabled: n,
      allowClose: m,
      formatElevation: Tn,
      toSizeUnit: Te,
      n: Dk,
      classes: Bk,
      handlePopoverMouseenter: l,
      handlePopoverMouseleave: s,
      handlePopoverClose: u,
      handleClosed: d,
      resize: g,
      open: f,
      close: v,
      setReference: h
    };
  }
});
am.render = Ik;
var La = am;
se(La);
fe(La, ed);
var FA = La, Yt = La;
function om(e) {
  const { multiple: n, modelValue: r, optionProviders: t, optionProvidersLength: a, optionIsIndeterminate: o } = e, i = O(""), l = O([]);
  ge(r, f, { deep: !0 }), ge(a, f);
  function s() {
    const v = n(), g = r();
    v && (l.value = g.map(u)), !v && !zr(g) && (i.value = u(g)), !v && zr(g) && (i.value = "");
  }
  function u(v) {
    var g;
    const h = t();
    let m = h.find(({ value: w }) => w.value === v);
    return m || (m = h.find(({ label: w }) => w.value === v)), (g = m?.label.value) != null ? g : "";
  }
  function d({ value: v, label: g }) {
    var h;
    return (h = v.value) != null ? h : g.value;
  }
  function c(v) {
    const g = n(), h = t();
    return g ? h.filter(({ selected: m }) => m.value).map(d) : d(v);
  }
  function f() {
    const v = n(), g = r(), h = t();
    v ? h.forEach((m) => m.sync(g.includes(d(m)), o ? o(m) : void 0)) : h.forEach((m) => m.sync(g === d(m))), s();
  }
  return {
    label: i,
    labels: l,
    getOptionProviderKey: d,
    computeLabel: s,
    getSelectedValue: c
  };
}
var Mk = Object.defineProperty, Ak = Object.defineProperties, Nk = Object.getOwnPropertyDescriptors, hc = Object.getOwnPropertySymbols, Rk = Object.prototype.hasOwnProperty, Vk = Object.prototype.propertyIsEnumerable, bc = (e, n, r) => n in e ? Mk(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, Lk = (e, n) => {
  for (var r in n || (n = {})) Rk.call(n, r) && bc(e, r, n[r]);
  if (hc)
    for (var r of hc(n)) Vk.call(n, r) && bc(e, r, n[r]);
  return e;
}, Fk = (e, n) => Ak(e, Nk(n)), $o = Fk(Lk({
  modelValue: {
    type: [
      String,
      Number,
      Boolean,
      Array
    ],
    default: void 0
  },
  options: {
    type: Array,
    default: () => []
  },
  labelKey: {
    type: String,
    default: "label"
  },
  valueKey: {
    type: String,
    default: "value"
  },
  childrenKey: {
    type: String,
    default: "children"
  },
  size: {
    type: String,
    default: "normal"
  },
  multiple: Boolean,
  scrollable: Boolean,
  closeOnSelect: {
    type: Boolean,
    default: !0
  },
  "onUpdate:modelValue": V(),
  onSelect: V()
}, He(ed, [
  "show",
  "disabled",
  "trigger",
  "reference",
  "placement",
  "strategy",
  "offsetX",
  "offsetY",
  "teleport",
  "sameWidth",
  "radius",
  "elevation",
  "popoverClass",
  "closeOnClickReference",
  "onOpen",
  "onOpened",
  "onClose",
  "onClosed",
  "onClickOutside",
  "onUpdate:show"
])), { onKeyEscape: V() }), Hk = Object.defineProperty, yc = Object.getOwnPropertySymbols, Uk = Object.prototype.hasOwnProperty, jk = Object.prototype.propertyIsEnumerable, wc = (e, n, r) => n in e ? Hk(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, Yk = (e, n) => {
  for (var r in n || (n = {})) Uk.call(n, r) && wc(e, r, n[r]);
  if (yc)
    for (var r of yc(n)) jk.call(n, r) && wc(e, r, n[r]);
  return e;
}, Wk = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: Kk, n: qk } = te("menu-children");
function Xk(e, n) {
  const r = Q("var-menu-option"), t = Q("var-menu-children"), a = Q("var-menu");
  return b(), $e(a, {
    ref: "menu",
    show: e.show,
    "onUpdate:show": n[1] || (n[1] = (o) => e.show = o),
    trigger: "hover",
    placement: "right-start",
    "cascade-optimization": "",
    "var-menu-children-cover": "",
    class: p([e.n(), e.radius !== "normal" ? e.n(`--menu-radius-${e.radius}`) : void 0]),
    disabled: e.disabled,
    radius: e.radius,
    teleport: !1,
    "close-on-click-reference": !1
  }, Or({
    default: le(() => [U(r, {
      ref: "trigger",
      "children-trigger": "",
      label: e.option[e.labelKey],
      value: e.option[e.valueKey],
      option: e.option,
      ripple: e.option.ripple,
      disabled: e.option.disabled,
      highlight: e.highlightOptions.some((o) => o.value === e.option.value),
      onKeyArrowX: e.handleArrowRight,
      onMouseenter: e.handleMouseenter
    }, null, 8, [
      "label",
      "value",
      "option",
      "ripple",
      "disabled",
      "highlight",
      "onKeyArrowX",
      "onMouseenter"
    ])]),
    _: 2
  }, [e.options.length ? {
    name: "menu",
    fn: le(() => [L("div", Ge({ ref: "menuOptions" }, e.radius !== "normal" ? { class: e.n(`--radius-${e.radius}`) } : {}), [(b(!0), k(Be, null, We(e.options, (o) => (b(), k(Be, { key: o[e.valueKey] }, [o[e.childrenKey] ? (b(), $e(t, {
      key: 0,
      ref_for: !0,
      ref: "menuChildren",
      "parent-show": e.show,
      option: o,
      options: o[e.childrenKey],
      "highlight-options": e.highlightOptions,
      disabled: o.disabled,
      radius: e.radius,
      onKeyArrowX: e.handleArrowLeft,
      onKeyArrowRightOpen: (i) => e.allowChildrenClose(o),
      onMouseenter: (i) => e.allowChildrenClose(o)
    }, null, 8, [
      "parent-show",
      "option",
      "options",
      "highlight-options",
      "disabled",
      "radius",
      "onKeyArrowX",
      "onKeyArrowRightOpen",
      "onMouseenter"
    ])) : (b(), $e(r, {
      key: 1,
      label: o[e.labelKey],
      value: o[e.valueKey],
      option: o,
      ripple: o.ripple,
      disabled: o.disabled,
      onKeyArrowX: e.handleArrowLeft,
      onMouseenter: n[0] || (n[0] = (i) => e.allowChildrenClose())
    }, null, 8, [
      "label",
      "value",
      "option",
      "ripple",
      "disabled",
      "onKeyArrowX"
    ]))], 64))), 128))], 16)]),
    key: "0"
  } : void 0]), 1032, [
    "show",
    "class",
    "disabled",
    "radius"
  ]);
}
var im = re({
  name: Kk,
  components: {
    VarMenu: La,
    VarMenuOption: Va
  },
  props: Yk({
    parentShow: Boolean,
    disabled: Boolean,
    option: {
      type: Object,
      required: !0
    },
    highlightOptions: He($o, "options"),
    onKeyArrowX: V(),
    onKeyArrowRightOpen: V(),
    onMouseenter: V()
  }, He($o, [
    "options",
    "valueKey",
    "labelKey",
    "childrenKey",
    "radius"
  ])),
  setup(e) {
    const n = O(!1), r = O(), t = O(), a = O(), o = O();
    ge(() => e.parentShow, (f) => {
      f || (n.value = !1);
    }, { immediate: !0 });
    function i(f) {
      return Wk(this, null, function* () {
        var v;
        S(e.onKeyArrowX, f), f === "ArrowRight" && (S(e.onKeyArrowRightOpen), (v = r.value) == null || v.open(), yield Xr(), xu(r.value.$el, a.value, "ArrowDown"));
      });
    }
    function l(f) {
      var v;
      f === "ArrowLeft" && (u(), s(), (v = t.value) == null || v.$el.focus());
    }
    function s() {
      var f;
      (f = r.value) == null || f.close();
    }
    function u() {
      var f;
      (f = r.value) == null || f.allowClose();
    }
    function d(f) {
      var v;
      (v = o.value) == null || v.forEach((g) => {
        if (g.allowClose(), f == null) {
          g.close();
          return;
        }
        g.option.value !== f.value && g.close();
      });
    }
    function c() {
      S(e.onMouseenter);
    }
    return {
      show: n,
      menu: r,
      trigger: t,
      menuOptions: a,
      menuChildren: o,
      n: qk,
      close: s,
      handleArrowLeft: l,
      handleArrowRight: i,
      handleMouseenter: c,
      allowClose: u,
      allowChildrenClose: d
    };
  }
});
im.render = Xk;
var Gk = im, Zk = Object.defineProperty, Jk = Object.defineProperties, Qk = Object.getOwnPropertyDescriptors, kc = Object.getOwnPropertySymbols, xk = Object.prototype.hasOwnProperty, _k = Object.prototype.propertyIsEnumerable, $c = (e, n, r) => n in e ? Zk(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, e$ = (e, n) => {
  for (var r in n || (n = {})) xk.call(n, r) && $c(e, r, n[r]);
  if (kc)
    for (var r of kc(n)) _k.call(n, r) && $c(e, r, n[r]);
  return e;
}, n$ = (e, n) => Jk(e, Qk(n)), { name: r$, n: t$, classes: a$ } = te("menu-select");
function o$(e, n) {
  const r = Q("var-menu-children"), t = Q("var-menu-option"), a = Q("var-menu");
  return b(), $e(a, {
    ref: "menu",
    show: e.show,
    "onUpdate:show": n[1] || (n[1] = (o) => e.show = o),
    tabindex: "-1",
    class: p(e.n()),
    disabled: e.disabled,
    trigger: e.trigger,
    reference: e.reference,
    placement: e.placement,
    strategy: e.strategy,
    "offset-x": e.offsetX,
    "offset-y": e.offsetY,
    teleport: e.teleport,
    "same-width": e.sameWidth,
    radius: e.radius,
    elevation: e.elevation,
    "default-style": !1,
    "popover-class": e.popoverClass,
    "close-on-click-reference": e.closeOnClickReference,
    "close-on-key-escape": !1,
    onOpen: e.onOpen,
    onOpened: e.onOpened,
    onClose: e.onClose,
    onClosed: e.onClosed,
    onClickOutside: e.onClickOutside
  }, {
    menu: le(() => [L("div", {
      ref: "menuOptionsRef",
      class: p(e.classes(e.n("menu"), e.n("$--scrollbar"), e.formatElevation(e.elevation, 3), [e.scrollable, e.n("--scrollable")], [e.radius !== "normal", e.n(`--radius-${e.radius}`)]))
    }, [(b(!0), k(Be, null, We(e.options, (o) => (b(), k(Be, { key: o[e.valueKey] }, [o[e.childrenKey] ? (b(), $e(r, {
      key: 0,
      ref_for: !0,
      ref: "menuChildren",
      "parent-show": e.show,
      option: o,
      options: o[e.childrenKey],
      "highlight-options": e.highlightOptions,
      disabled: o.disabled,
      radius: e.radius,
      onKeyArrowRightOpen: (i) => e.allowChildrenClose(o),
      onMouseenter: (i) => e.allowChildrenClose(o)
    }, null, 8, [
      "parent-show",
      "option",
      "options",
      "highlight-options",
      "disabled",
      "radius",
      "onKeyArrowRightOpen",
      "onMouseenter"
    ])) : (b(), $e(t, {
      key: 1,
      label: o[e.labelKey],
      value: o[e.valueKey],
      option: o,
      ripple: o.ripple,
      disabled: o.disabled,
      onMouseenter: n[0] || (n[0] = (i) => e.allowChildrenClose())
    }, null, 8, [
      "label",
      "value",
      "option",
      "ripple",
      "disabled"
    ]))], 64))), 128)), F(e.$slots, "options")], 2)]),
    default: le(() => [F(e.$slots, "default")]),
    _: 3
  }, 8, [
    "show",
    "class",
    "disabled",
    "trigger",
    "reference",
    "placement",
    "strategy",
    "offset-x",
    "offset-y",
    "teleport",
    "same-width",
    "radius",
    "elevation",
    "popover-class",
    "close-on-click-reference",
    "onOpen",
    "onOpened",
    "onClose",
    "onClosed",
    "onClickOutside"
  ]);
}
var lm = re({
  name: r$,
  components: {
    VarMenu: Yt,
    VarMenuOption: Ht,
    VarMenuChildren: Gk
  },
  props: $o,
  setup(e) {
    const n = wn(e, "show"), r = O(), t = O(), a = O(), o = C(() => $(e.options)), { menuOptions: i, length: l, bindMenuOptions: s } = vw(), { computeLabel: u, getSelectedValue: d, getOptionProviderKey: c } = om({
      modelValue: () => e.modelValue,
      multiple: () => e.multiple,
      optionProviders: () => i,
      optionProvidersLength: () => l.value,
      optionIsIndeterminate(D) {
        var A;
        const M = g(D.value.value);
        if (!M) return !1;
        const B = ((A = M._children) != null ? A : []).filter((Y) => !Y.disabled), j = B.filter((Y) => e.modelValue.includes(Y.value));
        return j.length > 0 && j.length < B.length;
      }
    }), f = C(() => {
      const { multiple: D, modelValue: A } = e;
      if (D) return [];
      const M = o.value.find((Y) => Y.value === A), B = [];
      let j = M?._parent;
      for (; j; )
        B.push(j), j = j._parent;
      return B;
    });
    s({
      disabled: C(() => e.disabled),
      size: C(() => e.size),
      multiple: C(() => e.multiple),
      computeLabel: u,
      onSelect: y
    }), ge(n, (D) => {
      D && Ve(v);
    }), xe(() => window, "keydown", z);
    function v() {
      const D = t.value;
      Ep(D, D?.querySelector(".var-menu-option--selected-color"));
    }
    function g(D) {
      return o.value.find((A) => A.value === D);
    }
    function h(D) {
      return i.find((A) => A.value.value === D);
    }
    function m(D) {
      return D[e.childrenKey];
    }
    function w(D) {
      const A = [];
      M(D);
      function M(B) {
        B.forEach((j) => {
          A.push(j);
          const Y = m(j);
          Y && M(Y);
        });
      }
      return A;
    }
    function $(D) {
      function A(M, B) {
        return M.map((j) => {
          j = n$(e$({}, j), { _rawOption: j }), B && (j._parent = B);
          const Y = m(j);
          if (Y) {
            const q = A(Y, j);
            j[e.childrenKey] = q, j._children = w(q);
          }
          return j;
        });
      }
      return w(A(D));
    }
    function y(D) {
      var A, M;
      if (e.disabled) return;
      const { multiple: B, closeOnSelect: j } = e, { value: Y, label: q, selected: ce, disabled: he, ripple: de } = D, J = g(Y.value);
      if (J) {
        const ze = ((A = J._children) != null ? A : []).filter((W) => !W.disabled).map((W) => W.value);
        B && ce.value && (i.forEach((W) => {
          ze.includes(W.value.value) && W.sync(!0, !1);
        }), T(J)), B && !ce.value && (i.forEach((W) => {
          ze.includes(W.value.value) && W.sync(!1, !1);
        }), T(J));
      }
      const ne = d(D), pe = (M = J?._rawOption) != null ? M : {
        value: Y.value,
        label: q.value,
        disabled: he.value,
        ripple: de.value
      };
      S(e.onSelect, c(D), pe), S(e["onUpdate:modelValue"], ne), !B && j && (r.value.$el.focus(), I());
    }
    function T(D) {
      let A = D._parent;
      for (; A; ) {
        const M = h(A.value), B = m(A).filter((q) => !q.disabled), j = B.every((q) => !h(q.value).selected.value), Y = B.every((q) => h(q.value).selected.value);
        j ? M.sync(!1, !1) : Y ? M.sync(!0, !1) : M.sync(!1, !0), A = A._parent;
      }
    }
    function z(D) {
      if (e.disabled || !n.value) return;
      const { key: A } = D;
      if ([
        "Escape",
        "ArrowDown",
        "ArrowUp"
      ].includes(A) && Ze(D), A === "Escape") {
        r.value.$el.focus(), I(), S(e.onKeyEscape);
        return;
      }
      (A === "ArrowDown" || A === "ArrowUp") && xu(r.value.$el, t.value, A, (M, B, j) => j ? !0 : P(M) === P(B));
    }
    function P(D) {
      var A, M;
      if (D.classList.contains("var-menu-option--children-trigger")) return (A = D.parentNode) == null ? void 0 : A.parentNode;
      if (D.classList.contains("var-checkbox")) {
        const B = (M = D.parentNode) == null ? void 0 : M.parentNode;
        if (B) return P(B);
      }
      return D.parentNode;
    }
    function R(D) {
      var A;
      (A = a.value) == null || A.forEach((M) => {
        if (M.allowClose(), D == null) {
          M.close();
          return;
        }
        M.option.value !== D.value && M.close();
      });
    }
    function H() {
      var D;
      (D = r.value) == null || D.open();
    }
    function I() {
      var D;
      (D = r.value) == null || D.close();
    }
    function N() {
      var D;
      (D = r.value) == null || D.resize();
    }
    function E(D) {
      var A;
      (A = r.value) == null || A.setReference(D);
    }
    return {
      show: n,
      menu: r,
      menuOptionsRef: t,
      menuChildren: a,
      highlightOptions: f,
      n: t$,
      classes: a$,
      allowChildrenClose: R,
      formatElevation: Tn,
      open: H,
      close: I,
      resize: N,
      setReference: E
    };
  }
});
lm.render = o$;
var ni = lm;
se(ni);
fe(ni, $o);
var HA = ni, Wt = ni, i$ = Object.defineProperty, Cc = Object.getOwnPropertySymbols, l$ = Object.prototype.hasOwnProperty, s$ = Object.prototype.propertyIsEnumerable, Sc = (e, n, r) => n in e ? i$(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, u$ = (e, n) => {
  for (var r in n || (n = {})) l$.call(n, r) && Sc(e, r, n[r]);
  if (Cc)
    for (var r of Cc(n)) s$.call(n, r) && Sc(e, r, n[r]);
  return e;
}, sm = u$({
  modelValue: String,
  options: {
    type: Array,
    default: () => []
  },
  labelKey: {
    type: String,
    default: "label"
  },
  valueKey: {
    type: String,
    default: "value"
  },
  menuRadius: {
    type: String,
    default: "normal"
  },
  maxlength: [String, Number],
  readonly: Boolean,
  disabled: Boolean,
  validateTrigger: {
    type: Array,
    default: () => [
      "onInput",
      "onClear",
      "onChange"
    ]
  },
  getShow: Function,
  rules: [
    Array,
    Function,
    Object
  ],
  onFocus: V(),
  onBlur: V(),
  onInput: V(),
  onChange: V(),
  onClear: V(),
  onClick: V(),
  "onUpdate:modelValue": V()
}, He(Go, [
  "size",
  "variant",
  "placeholder",
  "enterkeyhint",
  "tabindex",
  "line",
  "hint",
  "textColor",
  "focusColor",
  "blurColor",
  "clearable"
])), Pc = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: d$, n: c$ } = te("auto-complete"), f$ = ["tabindex"];
function v$(e, n) {
  const r = Q("var-input"), t = Q("var-menu-option"), a = Q("var-menu-select"), o = Q("var-form-details");
  return b(), k("div", {
    ref: "root",
    class: p(e.n()),
    tabindex: e.tabindex == null ? e.disabled || e.formDisabled ? void 0 : "0" : e.tabindex,
    onFocusin: n[2] || (n[2] = (...i) => e.focus && e.focus(...i)),
    onClick: n[3] || (n[3] = (...i) => e.handleClick && e.handleClick(...i))
  }, [U(a, {
    show: e.isShowMenuSelect,
    "onUpdate:show": n[1] || (n[1] = (i) => e.isShowMenuSelect = i),
    "same-width": "",
    "auto-complete-cover": "",
    scrollable: "",
    trigger: "manual",
    placement: "bottom",
    radius: e.menuRadius,
    disabled: e.disabled || e.formDisabled || e.readonly || e.formReadonly,
    class: p(e.n("menu-select")),
    "popover-class": e.variant === "standard" ? e.n("--standard-menu-margin") : e.variant === "filled" ? e.n("--filled-menu-margin") : "",
    "onUpdate:modelValue": e.handleAutoComplete,
    onKeyEscape: e.handleKeyEscape
  }, {
    options: le(() => [L("div", { class: p(e.n("options")) }, [(b(!0), k(Be, null, We(e.viewOptions, (i) => (b(), $e(t, {
      key: i[e.valueKey],
      label: i[e.labelKey],
      value: i[e.valueKey],
      option: i,
      disabled: i.disabled
    }, null, 8, [
      "label",
      "value",
      "option",
      "disabled"
    ]))), 128))], 2)]),
    default: le(() => [U(r, Ge({ ref: "input" }, {
      maxlength: e.maxlength,
      enterkeyhint: e.enterkeyhint,
      placeholder: e.placeholder,
      size: e.size,
      variant: e.variant,
      line: e.line,
      hint: e.hint,
      textColor: e.textColor,
      focusColor: e.focusColor,
      blurColor: e.blurColor,
      readonly: e.readonly,
      disabled: e.disabled,
      clearable: e.clearable
    }, {
      modelValue: e.value,
      "onUpdate:modelValue": n[0] || (n[0] = (i) => e.value = i),
      autocomplete: "off",
      "is-force-focusing-effect": e.isFocusing,
      "is-force-error-effect": !!e.errorMessage,
      "is-show-form-details": !1,
      tabindex: e.tabindex,
      onInput: e.handleInput,
      onBlur: e.handleBlur,
      onClear: e.handleClear,
      onChange: e.handleChange
    }), Or({ _: 2 }, [
      e.$slots["prepend-icon"] ? {
        name: "prepend-icon",
        fn: le(() => [F(e.$slots, "prepend-icon")]),
        key: "0"
      } : void 0,
      e.$slots["append-icon"] ? {
        name: "append-icon",
        fn: le(() => [F(e.$slots, "append-icon")]),
        key: "1"
      } : void 0,
      e.$slots["clear-icon"] ? {
        name: "clear-icon",
        fn: le(({ clear: i }) => [F(e.$slots, "clear-icon", { clear: i })]),
        key: "2"
      } : void 0,
      e.$slots["extra-message"] ? {
        name: "extra-message",
        fn: le(() => [F(e.$slots, "extra-message")]),
        key: "3"
      } : void 0
    ]), 1040, [
      "modelValue",
      "is-force-focusing-effect",
      "is-force-error-effect",
      "tabindex",
      "onInput",
      "onBlur",
      "onClear",
      "onChange"
    ])]),
    _: 3
  }, 8, [
    "show",
    "radius",
    "disabled",
    "class",
    "popover-class",
    "onUpdate:modelValue",
    "onKeyEscape"
  ]), U(o, {
    "error-message": e.errorMessage,
    "extra-message": e.maxlengthText
  }, null, 8, ["error-message", "extra-message"])], 42, f$);
}
var um = re({
  name: d$,
  components: {
    VarInput: Ft,
    VarMenuSelect: Wt,
    VarMenuOption: Ht,
    VarFormDetails: Hn
  },
  props: sm,
  setup(e) {
    const n = O(), r = O(), t = O(!1), a = wn(e, "modelValue"), o = O([]), i = O(!1), l = C(() => {
      const { maxlength: B } = e;
      return B ? zr(a.value) ? `0 / ${B}` : `${String(a.value).length}/${B}` : "";
    }), { errorMessage: s, validateWithTrigger: u, validate: d, resetValidation: c } = xn(), { bindForm: f, form: v } = Kn();
    let g = !1;
    const h = {
      reset: m,
      resetValidation: c,
      validate: w
    };
    ep(() => n.value, "click", () => {
      if (g) {
        g = !1;
        return;
      }
      y();
    }), ge(() => [e.options, t.value], R), S(f, h), xe(() => window, "keydown", P);
    function m() {
      S(e["onUpdate:modelValue"], ""), c();
    }
    function w() {
      return d(e.rules, e.modelValue);
    }
    function $() {
      t.value || e.disabled || v?.disabled.value || (t.value = !0, r.value.focus(), S(e.onFocus), z("onFocus"));
    }
    function y() {
      t.value && (t.value = !1, i.value = !1, r.value.blur(), S(e.onBlur), z("onBlur"));
    }
    function T() {
      i.value || y();
    }
    function z(B) {
      Ve(() => {
        const { validateTrigger: j, rules: Y, modelValue: q } = e;
        u(j, B, Y, q);
      });
    }
    function P(B) {
      return Pc(this, null, function* () {
        var j;
        if (v?.disabled.value || v?.readonly.value || e.disabled || e.readonly || !t.value || !i.value) return;
        const { key: Y } = B;
        if (Y === "Tab") {
          Ze(B), n.value.focus(), i.value = !1;
          return;
        }
        if (![
          "ArrowUp",
          "ArrowDown",
          "Enter"
        ].includes(Y)) {
          r.value.focus();
          return;
        }
        Y === "Enter" && (yield Xr(), (j = r.value) == null || j.focus());
      });
    }
    function R() {
      t.value && (i.value = M(a.value)), i.value && (o.value = e.options);
    }
    function H(B, j) {
      R(), S(e.onInput, B, j), z("onInput");
    }
    function I() {
      g = !0, R(), S(e.onClear, a.value), z("onClear");
    }
    function N(B) {
      e.disabled || v?.disabled.value || (S(e.onClick, B), z("onClick"));
    }
    function E(B) {
      S(e.onChange, B), z("onChange");
    }
    function D(B) {
      return Pc(this, null, function* () {
        var j;
        e.maxlength != null && (B = B.slice(0, G(e.maxlength))), B !== a.value && (a.value = B, S(e.onChange, B), z("onChange")), yield Xr(), (j = r.value) == null || j.focus();
      });
    }
    function A() {
      r.value.focus();
    }
    function M(B) {
      return e.disabled || e.readonly || v?.disabled.value || v?.readonly.value ? !1 : e.options.length > 0 && (e.getShow != null ? e.getShow(B) : B.length > 0);
    }
    return {
      root: n,
      input: r,
      value: a,
      isShowMenuSelect: i,
      viewOptions: o,
      isFocusing: t,
      formDisabled: v?.disabled,
      formReadonly: v?.readonly,
      errorMessage: s,
      maxlengthText: l,
      n: c$,
      handleInput: H,
      handleClear: I,
      handleClick: N,
      handleChange: E,
      handleBlur: T,
      handleKeyEscape: A,
      handleAutoComplete: D,
      reset: m,
      validate: w,
      resetValidation: c,
      blur: y,
      focus: $
    };
  }
});
um.render = v$;
var ri = um;
se(ri);
fe(ri, sm);
var UA = ri, ss = ri;
var dm = 3600, cm = dm * 24, p$ = cm * 7, Fa = 1e3, Oc = 60 * Fa, m$ = dm * Fa, g$ = cm * Fa, h$ = p$ * Fa, fm = "millisecond", fo = "second", vo = "minute", po = "hour";
var zc = "week", nt = "month", b$ = "quarter", oa = "year", ia = "date";
var y$ = "Invalid Date", w$ = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, k$ = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, $$ = {
  name: "en",
  weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
  months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
  ordinal: function(n) {
    var r = [
      "th",
      "st",
      "nd",
      "rd"
    ], t = n % 100;
    return "[" + n + (r[(t - 20) % 10] || r[t] || r[0]) + "]";
  }
}, us = function(n, r, t) {
  var a = String(n);
  return !a || a.length >= r ? n : "" + Array(r + 1 - a.length).join(t) + n;
}, C$ = function(n) {
  var r = -n.utcOffset(), t = Math.abs(r), a = Math.floor(t / 60), o = t % 60;
  return (r <= 0 ? "+" : "-") + us(a, 2, "0") + ":" + us(o, 2, "0");
}, S$ = function e(n, r) {
  if (n.date() < r.date()) return -e(r, n);
  var t = (r.year() - n.year()) * 12 + (r.month() - n.month()), a = n.clone().add(t, nt), o = r - a < 0, i = n.clone().add(t + (o ? -1 : 1), nt);
  return +(-(t + (r - a) / (o ? a - i : i - a)) || 0);
}, P$ = function(n) {
  return n < 0 ? Math.ceil(n) || 0 : Math.floor(n);
}, O$ = function(n) {
  return {
    M: "month",
    y: "year",
    w: "week",
    d: "day",
    D: "date",
    h: "hour",
    m: "minute",
    s: "second",
    ms: "millisecond",
    Q: "quarter"
  }[n] || String(n || "").toLowerCase().replace(/s$/, "");
}, z$ = function(n) {
  return n === void 0;
}, T$ = {
  s: us,
  z: C$,
  m: S$,
  a: P$,
  p: O$,
  u: z$
}, fa = "en", wt = {};
wt[fa] = $$;
var vm = "$isDayjsObject", id = function(n) {
  return n instanceof ti || !!(n && n[vm]);
}, Co = function e(n, r, t) {
  var a;
  if (!n) return fa;
  if (typeof n == "string") {
    var o = n.toLowerCase();
    wt[o] && (a = o), r && (wt[o] = r, a = o);
    var i = n.split("-");
    if (!a && i.length > 1) return e(i[0]);
  } else {
    var l = n.name;
    wt[l] = n, a = l;
  }
  return !t && a && (fa = a), a || !t && fa;
}, on = function(n, r) {
  if (id(n)) return n.clone();
  var t = typeof r == "object" ? r : {};
  return t.date = n, t.args = arguments, new ti(t);
}, E$ = function(n, r) {
  return on(n, {
    locale: r.$L,
    utc: r.$u,
    x: r.$x,
    $offset: r.$offset
  });
}, cn = T$;
cn.l = Co;
cn.i = id;
cn.w = E$;
var D$ = function(n) {
  var r = n.date, t = n.utc;
  if (r === null) return /* @__PURE__ */ new Date(NaN);
  if (cn.u(r)) return /* @__PURE__ */ new Date();
  if (r instanceof Date) return new Date(r);
  if (typeof r == "string" && !/Z$/i.test(r)) {
    var a = r.match(w$);
    if (a) {
      var o = a[2] - 1 || 0, i = (a[7] || "0").substring(0, 3);
      return t ? new Date(Date.UTC(a[1], o, a[3] || 1, a[4] || 0, a[5] || 0, a[6] || 0, i)) : new Date(a[1], o, a[3] || 1, a[4] || 0, a[5] || 0, a[6] || 0, i);
    }
  }
  return new Date(r);
}, ti = /* @__PURE__ */ (function() {
  function e(r) {
    this.$L = Co(r.locale, null, !0), this.parse(r), this.$x = this.$x || r.x || {}, this[vm] = !0;
  }
  var n = e.prototype;
  return n.parse = function(t) {
    this.$d = D$(t), this.init();
  }, n.init = function() {
    var t = this.$d;
    this.$y = t.getFullYear(), this.$M = t.getMonth(), this.$D = t.getDate(), this.$W = t.getDay(), this.$H = t.getHours(), this.$m = t.getMinutes(), this.$s = t.getSeconds(), this.$ms = t.getMilliseconds();
  }, n.$utils = function() {
    return cn;
  }, n.isValid = function() {
    return this.$d.toString() !== y$;
  }, n.isSame = function(t, a) {
    var o = on(t);
    return this.startOf(a) <= o && o <= this.endOf(a);
  }, n.isAfter = function(t, a) {
    return on(t) < this.startOf(a);
  }, n.isBefore = function(t, a) {
    return this.endOf(a) < on(t);
  }, n.$g = function(t, a, o) {
    return cn.u(t) ? this[a] : this.set(o, t);
  }, n.unix = function() {
    return Math.floor(this.valueOf() / 1e3);
  }, n.valueOf = function() {
    return this.$d.getTime();
  }, n.startOf = function(t, a) {
    var o = this, i = cn.u(a) ? !0 : a, l = cn.p(t), s = function(w, $) {
      var y = cn.w(o.$u ? Date.UTC(o.$y, $, w) : new Date(o.$y, $, w), o);
      return i ? y : y.endOf("day");
    }, u = function(w, $) {
      return cn.w(o.toDate()[w].apply(o.toDate("s"), (i ? [
        0,
        0,
        0,
        0
      ] : [
        23,
        59,
        59,
        999
      ]).slice($)), o);
    }, d = this.$W, c = this.$M, f = this.$D, v = "set" + (this.$u ? "UTC" : "");
    switch (l) {
      case oa:
        return i ? s(1, 0) : s(31, 11);
      case nt:
        return i ? s(1, c) : s(0, c + 1);
      case zc:
        var g = this.$locale().weekStart || 0, h = (d < g ? d + 7 : d) - g;
        return s(i ? f - h : f + (6 - h), c);
      case "day":
      case ia:
        return u(v + "Hours", 0);
      case po:
        return u(v + "Minutes", 1);
      case vo:
        return u(v + "Seconds", 2);
      case fo:
        return u(v + "Milliseconds", 3);
      default:
        return this.clone();
    }
  }, n.endOf = function(t) {
    return this.startOf(t, !1);
  }, n.$set = function(t, a) {
    var o, i = cn.p(t), l = "set" + (this.$u ? "UTC" : ""), s = (o = {}, o.day = l + "Date", o[ia] = l + "Date", o[nt] = l + "Month", o[oa] = l + "FullYear", o[po] = l + "Hours", o[vo] = l + "Minutes", o[fo] = l + "Seconds", o[fm] = l + "Milliseconds", o)[i], u = i === "day" ? this.$D + (a - this.$W) : a;
    if (i === "month" || i === "year") {
      var d = this.clone().set(ia, 1);
      d.$d[s](u), d.init(), this.$d = d.set(ia, Math.min(this.$D, d.daysInMonth())).$d;
    } else s && this.$d[s](u);
    return this.init(), this;
  }, n.set = function(t, a) {
    return this.clone().$set(t, a);
  }, n.get = function(t) {
    return this[cn.p(t)]();
  }, n.add = function(t, a) {
    var o = this, i;
    t = Number(t);
    var l = cn.p(a), s = function(f) {
      var v = on(o);
      return cn.w(v.date(v.date() + Math.round(f * t)), o);
    };
    if (l === "month") return this.set(nt, this.$M + t);
    if (l === "year") return this.set(oa, this.$y + t);
    if (l === "day") return s(1);
    if (l === "week") return s(7);
    var u = (i = {}, i.minute = 6e4, i.hour = 36e5, i.second = 1e3, i)[l] || 1, d = this.$d.getTime() + t * u;
    return cn.w(d, this);
  }, n.subtract = function(t, a) {
    return this.add(t * -1, a);
  }, n.format = function(t) {
    var a = this, o = this.$locale();
    if (!this.isValid()) return o.invalidDate || "Invalid Date";
    var i = t || "YYYY-MM-DDTHH:mm:ssZ", l = cn.z(this), s = this.$H, u = this.$m, d = this.$M, c = o.weekdays, f = o.months, v = o.meridiem, g = function(y, T, z, P) {
      return y && (y[T] || y(a, i)) || z[T].slice(0, P);
    }, h = function(y) {
      return cn.s(s % 12 || 12, y, "0");
    }, m = v || function($, y, T) {
      var z = $ < 12 ? "AM" : "PM";
      return T ? z.toLowerCase() : z;
    }, w = function(y) {
      switch (y) {
        case "YY":
          return String(a.$y).slice(-2);
        case "YYYY":
          return cn.s(a.$y, 4, "0");
        case "M":
          return d + 1;
        case "MM":
          return cn.s(d + 1, 2, "0");
        case "MMM":
          return g(o.monthsShort, d, f, 3);
        case "MMMM":
          return g(f, d);
        case "D":
          return a.$D;
        case "DD":
          return cn.s(a.$D, 2, "0");
        case "d":
          return String(a.$W);
        case "dd":
          return g(o.weekdaysMin, a.$W, c, 2);
        case "ddd":
          return g(o.weekdaysShort, a.$W, c, 3);
        case "dddd":
          return c[a.$W];
        case "H":
          return String(s);
        case "HH":
          return cn.s(s, 2, "0");
        case "h":
          return h(1);
        case "hh":
          return h(2);
        case "a":
          return m(s, u, !0);
        case "A":
          return m(s, u, !1);
        case "m":
          return String(u);
        case "mm":
          return cn.s(u, 2, "0");
        case "s":
          return String(a.$s);
        case "ss":
          return cn.s(a.$s, 2, "0");
        case "SSS":
          return cn.s(a.$ms, 3, "0");
        case "Z":
          return l;
      }
      return null;
    };
    return i.replace(k$, function($, y) {
      return y || w($) || l.replace(":", "");
    });
  }, n.utcOffset = function() {
    return -Math.round(this.$d.getTimezoneOffset() / 15) * 15;
  }, n.diff = function(t, a, o) {
    var i = this, l = cn.p(a), s = on(t), u = (s.utcOffset() - this.utcOffset()) * Oc, d = this - s, c = function() {
      return cn.m(i, s);
    }, f;
    switch (l) {
      case oa:
        f = c() / 12;
        break;
      case nt:
        f = c();
        break;
      case b$:
        f = c() / 3;
        break;
      case zc:
        f = (d - u) / h$;
        break;
      case "day":
        f = (d - u) / g$;
        break;
      case po:
        f = d / m$;
        break;
      case vo:
        f = d / Oc;
        break;
      case fo:
        f = d / Fa;
        break;
      default:
        f = d;
    }
    return o ? f : cn.a(f);
  }, n.daysInMonth = function() {
    return this.endOf(nt).$D;
  }, n.$locale = function() {
    return wt[this.$L];
  }, n.locale = function(t, a) {
    if (!t) return this.$L;
    var o = this.clone(), i = Co(t, a, !0);
    return i && (o.$L = i), o;
  }, n.clone = function() {
    return cn.w(this.$d, this);
  }, n.toDate = function() {
    return new Date(this.valueOf());
  }, n.toJSON = function() {
    return this.isValid() ? this.toISOString() : null;
  }, n.toISOString = function() {
    return this.$d.toISOString();
  }, n.toString = function() {
    return this.$d.toUTCString();
  }, e;
})(), pm = ti.prototype;
on.prototype = pm;
[
  ["$ms", fm],
  ["$s", fo],
  ["$m", vo],
  ["$H", po],
  ["$W", "day"],
  ["$M", nt],
  ["$y", oa],
  ["$D", ia]
].forEach(function(e) {
  pm[e[1]] = function(n) {
    return this.$g(n, e[0], e[1]);
  };
});
on.extend = function(e, n) {
  return e.$i || (e(n, ti, on), e.$i = !0), on;
};
on.locale = Co;
on.isDayjs = id;
on.unix = function(e) {
  return on(e * 1e3);
};
on.en = wt[fa];
on.Ls = wt;
on.p = {};
var B$ = function(n) {
  return n.replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g, function(r, t, a) {
    return t || a.slice(1);
  });
}, I$ = {
  LTS: "h:mm:ss A",
  LT: "h:mm A",
  L: "MM/DD/YYYY",
  LL: "MMMM D, YYYY",
  LLL: "MMMM D, YYYY h:mm A",
  LLLL: "dddd, MMMM D, YYYY h:mm A"
}, M$ = function(n, r) {
  return n.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g, function(t, a, o) {
    var i = o && o.toUpperCase();
    return a || r[o] || I$[o] || B$(r[i]);
  });
}, A$ = /(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g, Tc = /\d/, ra = /\d\d/, N$ = /\d{3}/, R$ = /\d{4}/, Pr = /\d\d?/, V$ = /[+-]?\d+/, L$ = /[+-]\d\d:?(\d\d)?|Z/, ta = /\d*[^-_:/,()\s\d]+/, lt = {}, mm = function(n) {
  return n = +n, n + (n > 68 ? 1900 : 2e3);
};
function F$(e) {
  if (!e || e === "Z") return 0;
  var n = e.match(/([+-]|\d\d)/g), r = +(n[1] * 60) + (+n[2] || 0);
  return r === 0 ? 0 : n[0] === "+" ? -r : r;
}
var qn = function(n) {
  return function(r) {
    this[n] = +r;
  };
}, Ec = [L$, function(e) {
  var n = this.zone || (this.zone = {});
  n.offset = F$(e);
}], Ul = function(n) {
  var r = lt[n];
  return r && (r.indexOf ? r : r.s.concat(r.f));
}, Dc = function(n, r) {
  var t, a = lt.meridiem;
  if (!a) t = n === (r ? "pm" : "PM");
  else for (var o = 1; o <= 24; o += 1) if (n.indexOf(a(o, 0, r)) > -1) {
    t = o > 12;
    break;
  }
  return t;
}, H$ = {
  A: [ta, function(e) {
    this.afternoon = Dc(e, !1);
  }],
  a: [ta, function(e) {
    this.afternoon = Dc(e, !0);
  }],
  Q: [Tc, function(e) {
    this.month = (e - 1) * 3 + 1;
  }],
  S: [Tc, function(e) {
    this.milliseconds = +e * 100;
  }],
  SS: [ra, function(e) {
    this.milliseconds = +e * 10;
  }],
  SSS: [N$, function(e) {
    this.milliseconds = +e;
  }],
  s: [Pr, qn("seconds")],
  ss: [Pr, qn("seconds")],
  m: [Pr, qn("minutes")],
  mm: [Pr, qn("minutes")],
  H: [Pr, qn("hours")],
  h: [Pr, qn("hours")],
  HH: [Pr, qn("hours")],
  hh: [Pr, qn("hours")],
  D: [Pr, qn("day")],
  DD: [ra, qn("day")],
  Do: [ta, function(e) {
    var n = lt.ordinal, r = e.match(/\d+/);
    if (this.day = r[0], !!n)
      for (var t = 1; t <= 31; t += 1) n(t).replace(/\[|\]/g, "") === e && (this.day = t);
  }],
  w: [Pr, qn("week")],
  ww: [ra, qn("week")],
  M: [Pr, qn("month")],
  MM: [ra, qn("month")],
  MMM: [ta, function(e) {
    var n = Ul("months"), r = (Ul("monthsShort") || n.map(function(t) {
      return t.slice(0, 3);
    })).indexOf(e) + 1;
    if (r < 1) throw new Error();
    this.month = r % 12 || r;
  }],
  MMMM: [ta, function(e) {
    var n = Ul("months").indexOf(e) + 1;
    if (n < 1) throw new Error();
    this.month = n % 12 || n;
  }],
  Y: [V$, qn("year")],
  YY: [ra, function(e) {
    this.year = mm(e);
  }],
  YYYY: [R$, qn("year")],
  Z: Ec,
  ZZ: Ec
};
function U$(e) {
  var n = e.afternoon;
  if (n !== void 0) {
    var r = e.hours;
    n ? r < 12 && (e.hours += 12) : r === 12 && (e.hours = 0), delete e.afternoon;
  }
}
function j$(e) {
  e = M$(e, lt && lt.formats);
  for (var n = e.match(A$), r = n.length, t = 0; t < r; t += 1) {
    var a = n[t], o = H$[a], i = o && o[0], l = o && o[1];
    l ? n[t] = {
      regex: i,
      parser: l
    } : n[t] = a.replace(/^\[|\]$/g, "");
  }
  return function(s) {
    for (var u = {}, d = 0, c = 0; d < r; d += 1) {
      var f = n[d];
      if (typeof f == "string") c += f.length;
      else {
        var v = f.regex, g = f.parser, h = s.slice(c), m = v.exec(h)[0];
        g.call(u, m), s = s.replace(m, "");
      }
    }
    return U$(u), u;
  };
}
var Y$ = function(n, r, t, a) {
  try {
    if (["x", "X"].indexOf(r) > -1) return /* @__PURE__ */ new Date((r === "X" ? 1e3 : 1) * n);
    var o = j$(r)(n), i = o.year, l = o.month, s = o.day, u = o.hours, d = o.minutes, c = o.seconds, f = o.milliseconds, v = o.zone, g = o.week, h = /* @__PURE__ */ new Date(), m = s || (!i && !l ? h.getDate() : 1), w = i || h.getFullYear(), $ = 0;
    i && !l || ($ = l > 0 ? l - 1 : h.getMonth());
    var y = u || 0, T = d || 0, z = c || 0, P = f || 0;
    if (v) return new Date(Date.UTC(w, $, m, y, T, z, P + v.offset * 60 * 1e3));
    if (t) return new Date(Date.UTC(w, $, m, y, T, z, P));
    var R = new Date(w, $, m, y, T, z, P);
    return g && (R = a(R).week(g).toDate()), R;
  } catch {
    return /* @__PURE__ */ new Date("");
  }
}, W$ = (function(e, n, r) {
  r.p.customParseFormat = !0, e && e.parseTwoDigitYear && (mm = e.parseTwoDigitYear);
  var t = n.prototype, a = t.parse;
  t.parse = function(o) {
    var i = o.date, l = o.utc, s = o.args;
    this.$u = l;
    var u = s[1];
    if (typeof u == "string") {
      var d = s[2] === !0, c = s[3] === !0, f = d || c, v = s[2];
      c && (v = s[2]), lt = this.$locale(), !d && v && (lt = r.Ls[v]), this.$d = Y$(i, u, l, r), this.init(), v && v !== !0 && (this.$L = this.locale(v).$L), f && i != this.format(u) && (this.$d = /* @__PURE__ */ new Date("")), lt = {};
    } else if (u instanceof Array)
      for (var g = u.length, h = 1; h <= g; h += 1) {
        s[1] = u[h - 1];
        var m = r.apply(this, s);
        if (m.isValid()) {
          this.$d = m.$d, this.$L = m.$L, this.init();
          break;
        }
        h === g && (this.$d = /* @__PURE__ */ new Date(""));
      }
    else a.call(this, o);
  };
}), K$ = (function(e, n) {
  n.prototype.isSameOrAfter = function(r, t) {
    return this.isSame(r, t) || this.isAfter(r, t);
  };
}), q$ = (function(e, n) {
  n.prototype.isSameOrBefore = function(r, t) {
    return this.isSame(r, t) || this.isBefore(r, t);
  };
}), Bc = (e) => On(e) ? e.startsWith("data:image") || /\.(png|jpg|gif|jpeg|svg|webp|ico)$/i.test(e) : !1, Ic = (e) => On(e) ? e.startsWith("data:video") || /\.(mp4|webm|ogg)$/.test(e) : !1, X$ = (e) => {
  const n = [];
  return {
    cache: n,
    has(r) {
      return this.cache.includes(r);
    },
    add(r) {
      this.has(r) || (this.cache.length === e && n.shift(), this.cache.push(r));
    },
    remove(r) {
      this.has(r) && Vt(this.cache, r);
    },
    clear() {
      this.cache.length = 0;
    }
  };
}, Mc = !1, Ha = () => (Mc || (on.extend(W$), on.extend(K$), on.extend(q$), Mc = !0), on), ds = (e) => e, Ac = (e) => e ** 3, gm = (e) => e < 0.5 ? Ac(e * 2) / 2 : 1 - Ac((1 - e) * 2) / 2, Zr = (e, n, r = "") => {
  if (e === void 0 && (e = ""), e.length >= n) return e;
  const t = n - e.length, a = Math.floor(t / r.length);
  return r.repeat(a) + r.slice(0, t % r.length) + e;
}, G$ = Object.defineProperty, Nc = Object.getOwnPropertySymbols, Z$ = Object.prototype.hasOwnProperty, J$ = Object.prototype.propertyIsEnumerable, Rc = (e, n, r) => n in e ? G$(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, Q$ = (e, n) => {
  for (var r in n || (n = {})) Z$.call(n, r) && Rc(e, r, n[r]);
  if (Nc)
    for (var r of Nc(n)) J$.call(n, r) && Rc(e, r, n[r]);
  return e;
}, ai = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), x$ = "background-image", _$ = "lazy-loading", eC = "lazy-error", Vc = "lazy-attempt", nC = [
  "scroll",
  "wheel",
  "mousewheel",
  "resize",
  "animationend",
  "transitionend",
  "touchmove"
], cs = "data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==", Kt = [], So = [], hm = X$(100), Mn = {
  loading: cs,
  error: cs,
  attempt: 3,
  throttleWait: 300,
  events: nC
}, ld = Hu(Ua, Mn.throttleWait);
function oi(e, n) {
  e._lazy.arg === x$ ? e.style.backgroundImage = `url(${n})` : e.setAttribute("src", n);
}
function rC(e) {
  e._lazy.loading && oi(e, e._lazy.loading), Ua();
}
function tC(e) {
  e._lazy.error && oi(e, e._lazy.error), e._lazy.state = "error", ud(e), Ua();
}
function bm(e, n) {
  oi(e, n), e._lazy.state = "success", ud(e), Ua();
}
function aC(e) {
  var n;
  So.includes(e) || (So.push(e), (n = Mn.events) == null || n.forEach((r) => {
    e.addEventListener(r, ld, { passive: !0 });
  }));
}
function oC() {
  So.forEach((e) => {
    var n;
    (n = Mn.events) == null || n.forEach((r) => {
      e.removeEventListener(r, ld);
    });
  }), So.length = 0;
}
function iC(e, n) {
  var r, t;
  const a = {
    loading: (r = e.getAttribute(_$)) != null ? r : Mn.loading,
    error: (t = e.getAttribute(eC)) != null ? t : Mn.error,
    attempt: e.getAttribute(Vc) ? Number(e.getAttribute(Vc)) : Mn.attempt
  };
  e._lazy = Q$({
    src: n.value,
    arg: n.arg,
    currentAttempt: 0,
    state: "pending",
    attemptLock: !1
  }, a), oi(e, cs), S(Mn.filter, e._lazy);
}
function lC(e, n) {
  const r = new Image();
  r.src = n, e._lazy.preloadImage = r, r.addEventListener("load", () => {
    e._lazy.attemptLock = !1, hm.add(n), bm(e, n);
  }), r.addEventListener("error", () => {
    e._lazy.attemptLock = !1, e._lazy.currentAttempt >= e._lazy.attempt ? tC(e) : ym(e);
  });
}
function ym(e) {
  if (e._lazy.attemptLock) return;
  e._lazy.attemptLock = !0, e._lazy.currentAttempt++;
  const { src: n } = e._lazy;
  if (hm.has(n)) {
    bm(e, n), e._lazy.attemptLock = !1;
    return;
  }
  rC(e), lC(e, n);
}
function sd(e) {
  return ai(this, null, function* () {
    yield Gn(), U0(e) && ym(e);
  });
}
function Ua() {
  Kt.forEach((e) => sd(e));
}
function sC(e) {
  return ai(this, null, function* () {
    !Kt.includes(e) && Kt.push(e), Hy(e).forEach(aC), yield sd(e);
  });
}
function ud(e) {
  Vt(Kt, e), Kt.length === 0 && oC();
}
function uC(e, n) {
  const { src: r, arg: t } = e._lazy;
  return r !== n.value || t !== n.arg;
}
function wm(e, n) {
  return ai(this, null, function* () {
    iC(e, n), yield sC(e);
  });
}
function dC(e, n) {
  return ai(this, null, function* () {
    if (!uC(e, n)) {
      Kt.includes(e) && (yield sd(e));
      return;
    }
    yield wm(e, n);
  });
}
function cC(e = {}) {
  const { events: n, loading: r, error: t, attempt: a, throttleWait: o, filter: i } = e;
  Mn.events = n ?? Mn.events, Mn.loading = r ?? Mn.loading, Mn.error = t ?? Mn.error, Mn.attempt = a ?? Mn.attempt, Mn.throttleWait = o ?? Mn.throttleWait, Mn.filter = i;
}
var km = {
  mounted: wm,
  unmounted: ud,
  updated: dC,
  install(e, n) {
    cC(n), ld = Hu(Ua, Mn.throttleWait), e.directive("lazy", this);
  }
}, jA = km, wa = km, $m = {
  round: {
    type: Boolean,
    default: !0
  },
  size: {
    type: [String, Number],
    default: "normal"
  },
  alt: String,
  color: String,
  src: String,
  fit: {
    type: String,
    default: "cover"
  },
  bordered: Boolean,
  borderColor: String,
  loading: String,
  error: String,
  lazy: Boolean,
  hoverable: Boolean,
  onClick: V(),
  onLoad: V(),
  onError: V()
}, fC = (e) => [
  "mini",
  "small",
  "normal",
  "large"
].includes(e), { name: vC, n: pC, classes: mC } = te("avatar"), gC = [
  "src",
  "alt",
  "lazy-loading",
  "lazy-error"
], hC = ["src", "alt"];
function bC(e, n) {
  const r = _e("lazy");
  return b(), k("div", {
    ref: "avatarElement",
    class: p(e.classes(e.n(), e.n("$--box"), [e.isInternalSize(e.size), e.n(`--${e.size}`)], [e.round, e.n("--round")], [e.bordered, e.n("--bordered")], [e.hoverable, e.n("--hoverable")])),
    style: Z({
      width: e.isInternalSize(e.size) ? void 0 : e.toSizeUnit(e.size),
      height: e.isInternalSize(e.size) ? void 0 : e.toSizeUnit(e.size),
      borderColor: e.borderColor,
      backgroundColor: e.color
    }),
    onClick: n[3] || (n[3] = (...t) => e.handleClick && e.handleClick(...t))
  }, [e.src ? (b(), k(Be, { key: 0 }, [e.lazy ? qe((b(), k("img", {
    key: 0,
    role: "img",
    class: p(e.n("image")),
    src: e.src,
    alt: e.alt,
    style: Z({ objectFit: e.fit }),
    "lazy-loading": e.loading,
    "lazy-error": e.error,
    onLoad: n[0] || (n[0] = (...t) => e.handleLoad && e.handleLoad(...t))
  }, null, 46, gC)), [[r, e.src]]) : (b(), k("img", {
    key: 1,
    role: "img",
    class: p(e.n("image")),
    src: e.src,
    alt: e.alt,
    style: Z({ objectFit: e.fit }),
    onLoad: n[1] || (n[1] = (...t) => e.handleLoad && e.handleLoad(...t)),
    onError: n[2] || (n[2] = (...t) => e.handleError && e.handleError(...t))
  }, null, 46, hC))], 64)) : (b(), k("div", {
    key: 1,
    ref: "textElement",
    class: p(e.n("text")),
    style: Z({ transform: `scale(${e.scale})` })
  }, [F(e.$slots, "default")], 6))], 6);
}
var Cm = re({
  name: vC,
  directives: { Lazy: wa },
  props: $m,
  setup(e) {
    const n = O(null), r = O(null), t = O(1);
    zn(a), zt(a);
    function a() {
      if (!n.value || !r.value) {
        t.value = 1;
        return;
      }
      const s = n.value.offsetWidth, u = r.value.offsetWidth;
      s > u ? t.value = 1 : t.value = s / u;
    }
    function o(s) {
      const u = s.currentTarget, { lazy: d, onLoad: c, onError: f } = e;
      d ? (u._lazy.state === "success" && S(c, s), u._lazy.state === "error" && S(f, s)) : S(c, s);
    }
    function i(s) {
      S(e.onError, s);
    }
    function l(s) {
      S(e.onClick, s);
    }
    return {
      avatarElement: n,
      textElement: r,
      scale: t,
      n: pC,
      classes: mC,
      isInternalSize: fC,
      toSizeUnit: Te,
      handleLoad: o,
      handleError: i,
      handleClick: l
    };
  }
});
Cm.render = bC;
var ii = Cm;
se(ii);
fe(ii, $m);
var YA = ii, fs = ii, Sm = {
  offset: [Number, String],
  vertical: Boolean
}, { name: yC, n: wC, classes: kC } = te("avatar-group");
function $C(e, n) {
  return b(), k("div", {
    class: p(e.classes(e.n(), [
      e.vertical,
      e.n("--column"),
      e.n("--row")
    ])),
    style: Z(e.rootStyles)
  }, [F(e.$slots, "default")], 6);
}
var Pm = re({
  name: yC,
  props: Sm,
  setup(e) {
    return {
      rootStyles: C(() => e.offset == null ? {} : { "--avatar-group-offset": Te(e.offset) }),
      n: wC,
      classes: kC
    };
  }
});
Pm.render = $C;
var li = Pm;
se(li);
fe(li, Sm);
var WA = li, vs = li, Yr = {
  type: {
    type: String,
    default: "circle"
  },
  radius: [String, Number],
  size: {
    type: String,
    default: "normal"
  },
  color: String,
  description: String,
  loading: Boolean
}, { name: CC, n: SC, classes: PC } = te("loading");
function OC(e, n) {
  return b(), k("div", { class: p(e.n()) }, [e.$slots.default ? (b(), k("div", {
    key: 0,
    class: p(e.classes(e.n("content"), [e.loading, e.n("content--active")]))
  }, [F(e.$slots, "default"), e.loading ? (b(), k("div", {
    key: 0,
    class: p(e.n("content-mask"))
  }, null, 2)) : X("v-if", !0)], 2)) : X("v-if", !0), e.isShow ? (b(), k("div", {
    key: 1,
    class: p(e.classes(e.n("$--box"), e.n("body"), [e.$slots.default, e.n("inside")]))
  }, [
    e.type === "circle" ? (b(), k("div", {
      key: 0,
      class: p(e.n("circle"))
    }, [L("span", {
      class: p(e.classes(e.n("circle-block"), e.n(`circle-block--${e.size}`))),
      style: Z({
        width: e.multiplySizeUnit(e.radius, 2),
        height: e.multiplySizeUnit(e.radius, 2),
        color: e.color
      })
    }, [...n[0] || (n[0] = [L("svg", { viewBox: "25 25 50 50" }, [L("circle", {
      cx: "50",
      cy: "50",
      r: "20",
      fill: "none"
    })], -1)])], 6)], 2)) : X("v-if", !0),
    (b(!0), k(Be, null, We(e.loadingTypeDict, (r, t) => (b(), k(Be, { key: t }, [e.type === t ? (b(), k("div", {
      key: 0,
      class: p(e.classes(e.n(t), e.n(`${t}--${e.size}`)))
    }, [(b(!0), k(Be, null, We(r, (a) => (b(), k("div", {
      key: a + t,
      style: Z({ backgroundColor: e.color }),
      class: p(e.classes(e.n(`${t}-item`), e.n(`${t}-item--${e.size}`)))
    }, null, 6))), 128))], 2)) : X("v-if", !0)], 64))), 128)),
    e.$slots.description || e.description ? (b(), k("div", {
      key: 1,
      class: p(e.classes(e.n("description"), e.n(`description--${e.size}`))),
      style: Z({ color: e.color })
    }, [F(e.$slots, "description", {}, () => [Fe(me(e.description), 1)])], 6)) : X("v-if", !0)
  ], 2)) : X("v-if", !0)], 2);
}
var Om = re({
  name: CC,
  props: Yr,
  setup(e, { slots: n }) {
    return {
      loadingTypeDict: {
        wave: 5,
        cube: 4,
        rect: 8,
        disappear: 3
      },
      isShow: C(() => S(n.default) ? e.loading : !0),
      n: SC,
      classes: PC,
      multiplySizeUnit: nr
    };
  }
});
Om.render = OC;
var si = Om;
se(si);
fe(si, Yr);
var KA = si, Ct = si, zC = Object.defineProperty, TC = Object.defineProperties, EC = Object.getOwnPropertyDescriptors, Lc = Object.getOwnPropertySymbols, DC = Object.prototype.hasOwnProperty, BC = Object.prototype.propertyIsEnumerable, Fc = (e, n, r) => n in e ? zC(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, Hc = (e, n) => {
  for (var r in n || (n = {})) DC.call(n, r) && Fc(e, r, n[r]);
  if (Lc)
    for (var r of Lc(n)) BC.call(n, r) && Fc(e, r, n[r]);
  return e;
}, Uc = (e, n) => TC(e, EC(n)), zm = {
  type: String,
  nativeType: {
    type: String,
    default: "button"
  },
  size: String,
  loading: Boolean,
  round: Boolean,
  fab: Boolean,
  block: Boolean,
  text: Boolean,
  outline: Boolean,
  disabled: Boolean,
  autoLoading: Boolean,
  tonal: Boolean,
  iconContainer: Boolean,
  ripple: {
    type: Boolean,
    default: !0
  },
  focusable: {
    type: Boolean,
    default: !0
  },
  color: String,
  textColor: String,
  elevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !0
  },
  loadingRadius: [Number, String],
  loadingType: He(Yr, "type"),
  loadingSize: Uc(Hc({}, He(Yr, "size")), { default: void 0 }),
  loadingColor: Uc(Hc({}, He(Yr, "color")), { default: "currentColor" }),
  onClick: V(),
  onTouchstart: V()
}, Tm = /* @__PURE__ */ Symbol("BUTTON_GROUP_BIND_BUTTON_KEY");
function IC() {
  const { bindChildren: e, childProviders: n, length: r } = Bn(Tm);
  return {
    length: r,
    buttons: n,
    bindButtons: e
  };
}
function MC() {
  const { bindParent: e, parentProvider: n, index: r } = Dn(Tm);
  return {
    index: r,
    buttonGroup: n,
    bindButtonGroup: e
  };
}
var { name: AC, n: NC, classes: RC } = te("button"), VC = [
  "tabindex",
  "type",
  "disabled"
];
function LC(e, n) {
  const r = Q("var-loading"), t = Q("var-hover-overlay"), a = _e("ripple"), o = _e("hover");
  return qe((b(), k("button", {
    class: p(e.classes(e.n(), e.n("$--box"), e.n(`--${e.states.size}`), [
      e.block,
      `${e.n("$--flex")} ${e.n("--block")}`,
      e.n("$--inline-flex")
    ], [!e.states.text, e.states.elevation], [!e.states.iconContainer && !e.states.text, e.n(`--${e.states.type}`)], [e.states.text, `${e.n("--text")} ${e.n(`--text-${e.states.type}`)}`], [e.states.iconContainer, e.n(`--icon-container-${e.states.type}`)], [e.states.filledDefault, e.n("--filled-default")], [e.states.elevationDisabled, e.n("--elevation-disabled")], [e.round, e.n("--round")], [e.fab, e.n("--fab")], [e.states.outline, e.n("--outline")], [e.loading || e.pending, e.n("--loading")], [e.disabled, e.n("--disabled")], [e.states.text && e.disabled, e.n("--text-disabled")])),
    tabindex: e.focusable ? void 0 : "-1",
    style: Z({
      color: e.states.textColor,
      background: e.states.color
    }),
    type: e.nativeType,
    disabled: e.disabled || e.loading || e.pending,
    onClick: n[0] || (n[0] = (...i) => e.handleClick && e.handleClick(...i)),
    onTouchstart: n[1] || (n[1] = (...i) => e.handleTouchstart && e.handleTouchstart(...i)),
    onFocus: n[2] || (n[2] = (...i) => e.handleFocus && e.handleFocus(...i)),
    onBlur: n[3] || (n[3] = (i) => e.isFocusing = !1)
  }, [
    e.loading || e.pending ? (b(), $e(r, {
      key: 0,
      class: p(e.n("loading")),
      "var-button-cover": "",
      color: e.loadingColor,
      type: e.loadingType,
      size: e.loadingSize || e.states.size,
      radius: e.loadingRadius
    }, null, 8, [
      "class",
      "color",
      "type",
      "size",
      "radius"
    ])) : X("v-if", !0),
    L("div", { class: p(e.classes(e.n("content"), [e.loading || e.pending, e.n("--hidden")])) }, [F(e.$slots, "default")], 2),
    U(t, {
      hovering: e.disabled || e.loading || e.pending ? !1 : e.hovering,
      focusing: e.disabled || e.loading || e.pending ? !1 : e.isFocusing
    }, null, 8, ["hovering", "focusing"])
  ], 46, VC)), [[a, { disabled: e.disabled || !e.ripple || e.loading || e.pending }], [
    o,
    e.handleHovering,
    "desktop"
  ]]);
}
var Em = re({
  name: AC,
  components: {
    VarLoading: Ct,
    VarHoverOverlay: Zn
  },
  directives: {
    Ripple: pn,
    Hover: Wn
  },
  props: zm,
  setup(e) {
    const n = O(!1), r = O(!1), { buttonGroup: t } = MC(), { hovering: a, handleHovering: o } = sr(), i = C(() => {
      var c, f, v, g, h, m, w;
      if (!t) return {
        elevation: e.tonal ? "" : Tn(e.elevation, 2),
        type: (c = e.type) != null ? c : "default",
        size: (f = e.size) != null ? f : "normal",
        color: e.color,
        text: e.text,
        textColor: e.textColor,
        outline: e.outline,
        iconContainer: e.tonal || e.iconContainer,
        elevationDisabled: e.tonal || e.elevation === !1 || G(e.elevation) === 0,
        filledDefault: (e.type == null || e.type === "default") && (e.elevation === !1 || G(e.elevation) === 0) && !e.text && !e.outline && !e.tonal && !e.iconContainer
      };
      const { type: $, size: y, color: T, textColor: z, mode: P, elevation: R } = t;
      return {
        elevation: "",
        type: (v = e.type) != null ? v : $.value,
        size: (g = e.size) != null ? g : y.value,
        color: (h = e.color) != null ? h : T.value,
        textColor: (m = e.textColor) != null ? m : z.value,
        text: P.value === "text" || P.value === "outline",
        outline: P.value === "outline",
        iconContainer: P.value === "tonal" || P.value === "icon-container",
        elevationDisabled: P.value === "tonal",
        filledDefault: P.value === "normal" && ((w = e.type) != null ? w : $.value) === "default" && (R.value === !1 || G(R.value) === 0)
      };
    });
    function l(c) {
      e.autoLoading && (r.value = !0, Promise.all(qr(c)).then(() => {
        r.value = !1;
      }).catch(() => {
        r.value = !1;
      }));
    }
    function s(c) {
      const { loading: f, disabled: v, onClick: g } = e;
      !g || f || v || r.value || l(S(g, c));
    }
    function u(c) {
      const { loading: f, disabled: v, onTouchstart: g } = e;
      !g || f || v || r.value || l(S(g, c));
    }
    function d() {
      e.focusable && (n.value = !0);
    }
    return {
      pending: r,
      states: i,
      hovering: a,
      isFocusing: n,
      n: NC,
      classes: RC,
      handleHovering: o,
      handleClick: s,
      handleTouchstart: u,
      handleFocus: d
    };
  }
});
Em.render = LC;
var ui = Em;
se(ui);
fe(ui, zm);
var qA = ui, Jn = ui, Dm = {
  visibilityHeight: {
    type: [Number, String],
    default: 200
  },
  duration: {
    type: Number,
    default: 300
  },
  right: [Number, String],
  elevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !0
  },
  bottom: [Number, String],
  size: [Number, String],
  target: [String, Object],
  onClick: V()
}, { name: FC, n: HC, classes: UC } = te("back-top");
function jC(e, n) {
  const r = Q("var-icon"), t = Q("var-button");
  return b(), $e(Hr, {
    to: "body",
    disabled: e.disabled
  }, [L("div", Ge({
    ref: "backTopEl",
    class: e.classes(e.n(), [e.show, e.n("--active")]),
    style: {
      right: e.toSizeUnit(e.right),
      bottom: e.toSizeUnit(e.bottom),
      "--back-top-button-size": e.toSizeUnit(e.size)
    }
  }, e.$attrs, { onClick: n[0] || (n[0] = Nn((...a) => e.handleClick && e.handleClick(...a), ["stop"])) }), [F(e.$slots, "default", {}, () => [U(t, {
    elevation: e.elevation,
    type: "primary",
    "var-back-top-cover": ""
  }, {
    default: le(() => [U(r, { name: "chevron-up" })]),
    _: 1
  }, 8, ["elevation"])])], 16)], 8, ["disabled"]);
}
var Bm = re({
  name: FC,
  components: {
    VarButton: Jn,
    VarIcon: Je
  },
  inheritAttrs: !1,
  props: Dm,
  setup(e) {
    const n = O(!1), r = O(null), t = O(!0);
    let a;
    const o = Hu(() => {
      i();
    }, 200);
    Er(() => {
      s(), u(), i(), t.value = !1;
    }), ft(u), Zt(d);
    function i() {
      n.value = kt(a) >= vn(e.visibilityHeight);
    }
    function l(c) {
      S(e.onClick, c);
      const f = Fu(a);
      ga(a, {
        left: f,
        duration: e.duration,
        animation: gm
      });
    }
    function s() {
      a = e.target ? zp(e.target, "BackTop") : ut(r.value);
    }
    function u() {
      a.addEventListener("scroll", o);
    }
    function d() {
      a && a.removeEventListener("scroll", o);
    }
    return {
      disabled: t,
      show: n,
      backTopEl: r,
      toSizeUnit: Te,
      n: HC,
      classes: UC,
      handleClick: l
    };
  }
});
Bm.render = jC;
var di = Bm;
se(di);
fe(di, Dm);
var XA = di, ps = di, Im = {
  type: {
    type: String,
    default: "default"
  },
  position: {
    type: String,
    default: "right-top"
  },
  hidden: Boolean,
  value: {
    type: [String, Number],
    default: 0
  },
  maxValue: [String, Number],
  dot: Boolean,
  icon: He(gn, "name"),
  namespace: He(gn, "namespace"),
  color: String,
  offsetX: {
    type: [String, Number],
    default: 0
  },
  offsetY: {
    type: [String, Number],
    default: 0
  }
}, YC = Object.defineProperty, jc = Object.getOwnPropertySymbols, WC = Object.prototype.hasOwnProperty, KC = Object.prototype.propertyIsEnumerable, Yc = (e, n, r) => n in e ? YC(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, qC = (e, n) => {
  for (var r in n || (n = {})) WC.call(n, r) && Yc(e, r, n[r]);
  if (jc)
    for (var r of jc(n)) KC.call(n, r) && Yc(e, r, n[r]);
  return e;
}, { name: XC, n: GC, classes: ZC } = te("badge"), JC = { key: 0 };
function QC(e, n) {
  const r = Q("var-icon");
  return b(), k("div", { class: p(e.classes(e.n(), e.n("$--box"))) }, [F(e.$slots, "default"), U(bn, {
    name: e.n("$-badge-fade"),
    persisted: ""
  }, {
    default: le(() => [qe(L("span", Ge({
      class: e.classes(e.n("content"), e.n(`--${e.type}`), [
        e.$slots.default,
        e.n(`--${e.position}`),
        e.n("--offset")
      ], [e.dot, e.n("--dot")], [e.icon || e.$slots.icon, e.n("--icon")]),
      style: qC({ background: e.color }, e.offsetStyle)
    }, e.$attrs), [e.$slots.icon || e.icon ? (b(), k("span", {
      key: 0,
      class: p(e.n("icon"))
    }, [F(e.$slots, "icon", {}, () => [U(r, {
      name: e.icon,
      namespace: e.namespace
    }, null, 8, ["name", "namespace"])])], 2)) : X("v-if", !0), F(e.$slots, "value", {}, () => [!e.$slots.icon && !e.icon && !e.dot ? (b(), k("span", JC, me(e.value), 1)) : X("v-if", !0)])], 16), [[wr, !e.hidden]])]),
    _: 3
  }, 8, ["name"])], 2);
}
var Mm = re({
  name: XC,
  components: { VarIcon: Je },
  inheritAttrs: !1,
  props: Im,
  setup(e) {
    return {
      value: C(() => {
        const { value: n, maxValue: r } = e;
        return n != null && r != null && G(n) > G(r) ? `${r}+` : n;
      }),
      offsetStyle: C(() => ({
        "--badge-offset-y": Te(e.offsetY),
        "--badge-offset-x": Te(e.offsetX)
      })),
      n: GC,
      classes: ZC
    };
  }
});
Mm.render = QC;
var ci = Mm;
se(ci);
fe(ci, Im);
var GA = ci, ka = ci, Am = {
  active: {
    type: [Number, String],
    default: 0
  },
  zIndex: {
    type: [Number, String],
    default: 1
  },
  animated: {
    type: Boolean,
    default: !0
  },
  fixed: Boolean,
  border: Boolean,
  bordered: Boolean,
  variant: Boolean,
  safeArea: Boolean,
  activeColor: String,
  inactiveColor: String,
  placeholder: Boolean,
  fabProps: Object,
  onChange: V(),
  onBeforeChange: V(),
  onFabClick: V(),
  "onUpdate:active": V()
}, Nm = /* @__PURE__ */ Symbol("BOTTOM_NAVIGATION_BIND_BOTTOM_NAVIGATION_ITEM_KEY");
function xC() {
  const { childProviders: e, length: n, bindChildren: r } = Bn(Nm);
  return {
    length: n,
    bottomNavigationItems: e,
    bindBottomNavigationItem: r
  };
}
var _C = Object.defineProperty, Wc = Object.getOwnPropertySymbols, eS = Object.prototype.hasOwnProperty, nS = Object.prototype.propertyIsEnumerable, Kc = (e, n, r) => n in e ? _C(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, qc = (e, n) => {
  for (var r in n || (n = {})) eS.call(n, r) && Kc(e, r, n[r]);
  if (Wc)
    for (var r of Wc(n)) nS.call(n, r) && Kc(e, r, n[r]);
  return e;
}, { name: rS, n: tS, classes: aS } = te("bottom-navigation"), { n: fi } = te("bottom-navigation-item"), Xc = fi("--right-half-space"), Gc = fi("--left-half-space"), Zc = fi("--right-space"), oS = { type: "primary" };
function iS(e, n) {
  const r = Q("var-button");
  return b(), k(Be, null, [L("div", Ge({
    ref: "bottomNavigationDom",
    class: e.classes(e.n(), e.n("$--box"), [e.fixed, e.n("--fixed")], [e.bordered || e.border, e.n("--border")], [e.safeArea, e.n("--safe-area")], [e.variant, e.n("--variant")]),
    style: `z-index:${e.zIndex}`
  }, e.$attrs), [F(e.$slots, "default"), e.$slots.fab ? (b(), $e(r, Ge({
    key: 0,
    class: e.classes(e.n("fab"), [
      e.length % 2,
      e.n("--fab-right"),
      e.n("--fab-center")
    ]),
    "var-bottom-navigation__fab": ""
  }, e.fabProps, { onClick: e.handleFabClick }), {
    default: le(() => [F(e.$slots, "fab")]),
    _: 3
  }, 16, ["class", "onClick"])) : X("v-if", !0)], 16), e.fixed && e.placeholder ? (b(), k("div", {
    key: 0,
    class: p(e.n("placeholder")),
    style: Z({ height: e.placeholderHeight })
  }, null, 6)) : X("v-if", !0)], 64);
}
var Rm = re({
  name: rS,
  components: { VarButton: Jn },
  props: Am,
  setup(e, { slots: n }) {
    const r = O(null), t = C(() => e.animated), a = C(() => e.active), o = C(() => e.activeColor), i = C(() => e.inactiveColor), l = C(() => e.variant), s = O(), u = O({}), { length: d, bottomNavigationItems: c, bindBottomNavigationItem: f } = xC();
    f({
      animated: t,
      active: a,
      activeColor: o,
      inactiveColor: i,
      variant: l,
      onToggle: w
    }), ge(() => d.value, v), ge(() => e.fabProps, (N) => {
      u.value = qc(qc({}, oS), N);
    }, {
      immediate: !0,
      deep: !0
    }), kr(I), zn(() => {
      I(), n.fab && z(d.value);
    }), zt(() => {
      T(), n.fab && z(d.value);
    });
    function v() {
      d.value === 0 || g() || h() || m();
    }
    function g() {
      return c.find(({ name: N }) => a.value === N.value);
    }
    function h() {
      return c.find(({ index: N }) => a.value === N.value);
    }
    function m() {
      tr(a.value) && (a.value < 0 ? S(e["onUpdate:active"], 0) : a.value > d.value - 1 && S(e["onUpdate:active"], d.value - 1));
    }
    function w(N) {
      a.value !== N && (e.onBeforeChange ? $(N) : y(N));
    }
    function $(N) {
      const E = qr(S(e.onBeforeChange, N));
      Promise.all(E).then((D) => {
        D.every(Boolean) && y(N);
      });
    }
    function y(N) {
      S(e["onUpdate:active"], N), S(e.onChange, N);
    }
    function T() {
      R().forEach((N) => {
        N.classList.remove(Xc, Gc, Zc);
      });
    }
    function z(N) {
      const E = R(), D = E.length, A = N % 2 === 0;
      E.forEach((M, B) => {
        P(A, M, B, D);
      });
    }
    function P(N, E, D, A) {
      const M = D === A - 1;
      if (!N && M) {
        E.classList.add(Zc);
        return;
      }
      const B = D === A / 2 - 1, j = D === A / 2;
      B ? E.classList.add(Xc) : j && E.classList.add(Gc);
    }
    function R() {
      return Array.from(r.value.querySelectorAll(`.${fi()}`));
    }
    function H() {
      S(e.onFabClick);
    }
    function I() {
      if (!e.fixed || !e.placeholder) return;
      const { height: N } = $n(r.value);
      s.value = Te(N);
    }
    return {
      length: d,
      bottomNavigationDom: r,
      fabProps: u,
      placeholderHeight: s,
      n: tS,
      classes: aS,
      handleFabClick: H
    };
  }
});
Rm.render = iS;
var vi = Rm;
se(vi);
fe(vi, Am);
var ZA = vi, ms = vi, Vm = {
  name: String,
  label: String,
  icon: He(gn, "name"),
  namespace: He(gn, "namespace"),
  badge: {
    type: [Boolean, Object],
    default: !1
  },
  onClick: V()
};
function lS() {
  const { parentProvider: e, index: n, bindParent: r } = Dn(Nm);
  return ar(!!r, "BottomNavigationItem", "<var-bottom-navigation-item/> must in <var-bottom-navigation/>"), {
    index: n,
    bottomNavigation: e,
    bindBottomNavigation: r
  };
}
var { name: sS, n: uS, classes: dS } = te("bottom-navigation-item"), cS = {
  type: "danger",
  dot: !0
};
function fS(e, n) {
  const r = Q("var-icon"), t = Q("var-badge"), a = _e("ripple");
  return qe((b(), k("button", {
    class: p(e.classes(e.n(), e.n("$--box"), [e.variant, e.n("--variant-padding")], [e.isActive && !e.variant, e.n("--active")], [e.animated, e.n("--animated")])),
    style: Z({ color: e.isActive ? e.activeColor : e.inactiveColor }),
    onClick: n[0] || (n[0] = (...o) => e.handleClick && e.handleClick(...o))
  }, [L("div", { class: p(e.classes(e.n("icon-container"), [e.variant, e.n("--variant-icon-container")], [e.isActive && e.variant, e.n("--variant-active")])) }, [e.badge ? (b(), $e(t, Ge({ key: 0 }, e.badgeProps, {
    class: e.n("badge"),
    "var-bottom-navigation-item-cover": ""
  }), {
    default: le(() => [L("span", { class: p(e.n("icon")) }, [F(e.$slots, "icon", { active: e.isActive }, () => [e.icon ? (b(), $e(r, {
      key: 0,
      name: e.icon,
      namespace: e.namespace
    }, null, 8, ["name", "namespace"])) : X("v-if", !0)])], 2)]),
    _: 3
  }, 16, ["class"])) : e.$slots.icon || e.icon ? (b(), k("span", {
    key: 1,
    class: p(e.n("icon"))
  }, [F(e.$slots, "icon", { active: e.isActive }, () => [e.icon ? (b(), $e(r, {
    key: 0,
    name: e.icon,
    namespace: e.namespace
  }, null, 8, ["name", "namespace"])) : X("v-if", !0)])], 2)) : X("v-if", !0)], 2), L("span", { class: p(e.n("label")) }, [F(e.$slots, "default", {}, () => [Fe(me(e.label), 1)])], 2)], 6)), [[a]]);
}
var Lm = re({
  name: sS,
  components: {
    VarBadge: ka,
    VarIcon: Je
  },
  directives: { Ripple: pn },
  props: Vm,
  setup(e) {
    const { index: n, bottomNavigation: r, bindBottomNavigation: t } = lS(), a = C(() => e.name), o = C(() => [a.value, n.value].includes(s.value)), i = C(() => e.badge === !0 ? cS : e.badge), { animated: l, active: s, activeColor: u, inactiveColor: d, variant: c } = r;
    t({
      name: a,
      index: n
    });
    function f() {
      var v;
      const g = (v = a.value) != null ? v : n.value;
      S(e.onClick, g), S(r.onToggle, g);
    }
    return {
      animated: l,
      activeColor: u,
      inactiveColor: d,
      badgeProps: i,
      isActive: o,
      variant: c,
      n: uS,
      classes: dS,
      handleClick: f
    };
  }
});
Lm.render = fS;
var pi = Lm;
se(pi);
fe(pi, Vm);
var JA = pi, gs = pi, Fm = {
  separator: String,
  onClick: V()
}, Hm = /* @__PURE__ */ Symbol("BREADCRUMBS_BIND_BREADCRUMB_KEY");
function vS() {
  const { childProviders: e, bindChildren: n, length: r } = Bn(Hm);
  return {
    length: r,
    breadcrumbList: e,
    bindBreadcrumbList: n
  };
}
function pS() {
  const { parentProvider: e, bindParent: n, index: r } = Dn(Hm);
  return ar(!!n, "Breadcrumb", "<var-breadcrumb/> must in <var-breadcrumbs/>"), {
    index: r,
    breadcrumb: e,
    bindBreadcrumb: n
  };
}
var { name: mS, n: gS, classes: hS } = te("breadcrumb");
function bS(e, n) {
  return b(), k("div", { class: p(e.n()) }, [L("div", {
    class: p(e.classes(e.n("content"), [!e.isLast, e.n("--active")])),
    onClick: n[0] || (n[0] = (...r) => e.handleClick && e.handleClick(...r))
  }, [F(e.$slots, "default")], 2), e.isLast ? X("v-if", !0) : F(e.$slots, "separator", { key: 0 }, () => {
    var r;
    return [L("div", {
      class: p(e.n("separator")),
      "aria-hidden": "true"
    }, me((r = e.separator) != null ? r : e.parentSeparator), 3)];
  })], 2);
}
var Um = re({
  name: mS,
  props: Fm,
  setup(e) {
    const { index: n, breadcrumb: r, bindBreadcrumb: t } = pS(), a = C(() => n.value === r.length.value - 1), o = C(() => r.separator.value);
    t(null);
    function i(l) {
      a.value || S(e.onClick, l);
    }
    return {
      n: gS,
      classes: hS,
      isLast: a,
      parentSeparator: o,
      handleClick: i
    };
  }
});
Um.render = bS;
var mi = Um;
se(mi);
fe(mi, Fm);
var QA = mi, hs = mi, jm = { separator: {
  type: String,
  default: "/"
} }, { name: yS, n: wS } = te("breadcrumbs");
function kS(e, n) {
  return b(), k("div", {
    class: p(e.n()),
    role: "navigation",
    "aria-label": "Breadcrumbs"
  }, [F(e.$slots, "default")], 2);
}
var Ym = re({
  name: yS,
  props: jm,
  setup(e) {
    const n = C(() => e.separator), { bindBreadcrumbList: r, length: t } = vS();
    return r({
      length: t,
      separator: n
    }), { n: wS };
  }
});
Ym.render = kS;
var gi = Ym;
se(gi);
fe(gi, jm);
var xA = gi, bs = gi, Wm = {
  type: {
    type: String,
    default: "default"
  },
  size: {
    type: String,
    default: "normal"
  },
  color: String,
  textColor: String,
  mode: {
    type: String,
    default: "normal"
  },
  elevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !0
  },
  vertical: Boolean
}, { name: $S, n: CS, classes: SS } = te("button-group");
function PS(e, n) {
  return b(), k("div", { class: p(e.classes(e.n(), e.n("$--box"), [e.mode, `${e.n(`--mode-${e.mode}`)}`], [
    e.vertical,
    e.n("--vertical"),
    e.n("--horizontal")
  ], [e.mode === "normal", e.formatElevation(e.elevation, 2)])) }, [F(e.$slots, "default")], 2);
}
var Km = re({
  name: $S,
  props: Wm,
  setup(e) {
    const { bindButtons: n } = IC();
    return n({
      elevation: C(() => e.elevation),
      type: C(() => e.type),
      size: C(() => e.size),
      color: C(() => e.color),
      textColor: C(() => e.textColor),
      mode: C(() => e.mode)
    }), {
      n: CS,
      classes: SS,
      formatElevation: Tn
    };
  }
});
Km.render = PS;
var hi = Km;
se(hi);
fe(hi, Wm);
var _A = hi, ys = hi, qm = {
  src: String,
  fit: {
    type: String,
    default: "cover"
  },
  imageHeight: [String, Number],
  imageWidth: [String, Number],
  variant: {
    type: String,
    default: "standard"
  },
  layout: {
    type: String,
    default: "column"
  },
  surface: String,
  hoverable: {
    type: [Boolean, Object],
    default: !1
  },
  floating: Boolean,
  floatingDuration: {
    type: Number,
    default: 250
  },
  alt: String,
  title: String,
  subtitle: String,
  description: String,
  elevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !0
  },
  ripple: {
    type: [Boolean, Object],
    default: !1
  },
  onClick: V(),
  "onUpdate:floating": V(),
  outline: Boolean
}, OS = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: zS, n: TS, classes: ES } = te("card"), DS = 500, BS = ["src", "alt"];
function IS(e, n) {
  const r = Q("var-hover-overlay"), t = Q("var-icon"), a = Q("var-button"), o = _e("ripple"), i = _e("hover");
  return qe((b(), k("div", {
    ref: "card",
    class: p(e.classes(e.n(), [e.isRow, e.n("--layout-row")], [e.variant === "outlined" || e.outline, e.n("--outline")], [e.variant === "filled", e.n("--filled")], [e.surfaceLow, e.n("--surface-low")], [!e.normalizedHoverable.disabled, e.n("--cursor")], [e.variant === "standard" || e.outline, e.formatElevation(e.elevation, 1)])),
    style: Z({ zIndex: e.floated ? e.zIndex : void 0 }),
    onClick: n[0] || (n[0] = (...l) => e.handleClick && e.handleClick(...l))
  }, [L("div", {
    ref: "cardFloater",
    class: p(e.n("floater")),
    style: Z({
      width: e.floaterWidth,
      height: e.floaterHeight,
      top: e.floaterTop,
      left: e.floaterLeft,
      overflow: e.floaterOverflow,
      position: e.floaterPosition,
      zIndex: e.floated ? e.zIndex : void 0,
      background: e.outline && !e.floated ? "transparent" : void 0,
      transition: e.floated ? `background-color ${e.floatingDuration}ms, color ${e.floatingDuration}ms, width ${e.floatingDuration}ms, height ${e.floatingDuration}ms, top ${e.floatingDuration}ms, left ${e.floatingDuration}ms` : void 0
    })
  }, [
    F(e.$slots, "image", {}, () => [e.src ? (b(), k("img", {
      key: 0,
      class: p(e.n("image")),
      style: Z({
        objectFit: e.fit,
        height: e.toSizeUnit(e.imageHeight),
        width: e.toSizeUnit(e.imageWidth)
      }),
      src: e.src,
      alt: e.alt
    }, null, 14, BS)) : X("v-if", !0)]),
    L("div", { class: p(e.n("container")) }, [
      F(e.$slots, "title", { slotClass: e.n("title") }, () => [e.title ? (b(), k("div", {
        key: 0,
        class: p(e.n("title"))
      }, me(e.title), 3)) : X("v-if", !0)]),
      F(e.$slots, "subtitle", { slotClass: e.n("subtitle") }, () => [e.subtitle ? (b(), k("div", {
        key: 0,
        class: p(e.n("subtitle"))
      }, me(e.subtitle), 3)) : X("v-if", !0)]),
      e.$slots.default ? (b(), k("div", {
        key: 0,
        class: p(e.n("content"))
      }, [F(e.$slots, "default")], 2)) : X("v-if", !0),
      F(e.$slots, "description", { slotClass: e.n("description") }, () => [e.description ? (b(), k("div", {
        key: 0,
        class: p(e.n("description"))
      }, me(e.description), 3)) : X("v-if", !0)]),
      e.$slots.extra ? (b(), k("div", {
        key: 1,
        class: p(e.n("footer"))
      }, [F(e.$slots, "extra")], 2)) : X("v-if", !0),
      e.$slots["floating-content"] && !e.isRow ? (b(), k("div", {
        key: 2,
        class: p(e.n("floating-content")),
        style: Z({
          height: e.contentHeight,
          opacity: e.opacity,
          transition: `opacity ${e.floatingDuration * 2}ms`
        })
      }, [F(e.$slots, "floating-content")], 6)) : X("v-if", !0)
    ], 2),
    U(r, {
      hovering: !e.normalizedHoverable.disabled && !e.floated ? e.hovering : !1,
      color: e.normalizedHoverable.color
    }, null, 8, ["hovering", "color"]),
    e.showFloatingButtons ? (b(), k("div", {
      key: 0,
      class: p(e.classes(e.n("floating-buttons"), e.n("$--box"))),
      style: Z({
        zIndex: e.zIndex,
        opacity: e.opacity,
        transition: `opacity ${e.floatingDuration * 2}ms`
      })
    }, [F(e.$slots, "close-button", {}, () => [U(a, {
      "var-card-cover": "",
      class: p(e.classes(e.n("close-button"), e.n("$-elevation--6"))),
      onClick: Nn(e.close, ["stop"])
    }, {
      default: le(() => [U(t, {
        "var-card-cover": "",
        name: "window-close",
        class: p(e.n("close-button-icon"))
      }, null, 8, ["class"])]),
      _: 1
    }, 8, ["class", "onClick"])])], 6)) : X("v-if", !0)
  ], 6), L("div", {
    class: p(e.n("holder")),
    style: Z({
      width: e.holderWidth,
      height: e.holderHeight
    })
  }, null, 6)], 6)), [[o, {
    disabled: e.normalizedRipple.disabled || e.floater,
    color: e.normalizedRipple.color
  }], [
    i,
    e.handleHovering,
    "desktop"
  ]]);
}
var Xm = re({
  name: zS,
  directives: {
    Ripple: pn,
    Hover: Wn
  },
  components: {
    VarIcon: Je,
    VarButton: Jn,
    VarHoverOverlay: Zn
  },
  props: qm,
  setup(e) {
    const n = O(null), r = O(null), t = O("auto"), a = O("auto"), o = O("100%"), i = O("100%"), l = O("auto"), s = O("auto"), u = O(void 0), d = O("hidden"), c = O("0px"), f = O("0"), v = C(() => e.layout === "row"), g = C(() => e.surface === "low" && e.variant !== "filled"), { hovering: h, handleHovering: m } = sr(), w = O(!1), $ = O(!1), { zIndex: y } = Ma(() => e.floating, 1), T = C(() => D(e.ripple)), z = C(() => A(e.hoverable));
    let P = "auto", R = "auto", H = null;
    const I = O(null);
    let N = !1;
    Ia(() => e.floating, () => !v.value), ge(() => e.floating, (Y) => {
      v.value || Ve(() => {
        Y ? (N = !0, E()) : N && M();
      });
    }, { immediate: !0 });
    function E() {
      clearTimeout(I.value), clearTimeout(H), I.value = null, I.value = setTimeout(() => OS(null, null, function* () {
        const { width: Y, height: q, left: ce, top: he } = $n(n.value);
        t.value = Te(Y), a.value = Te(q), o.value = t.value, i.value = a.value, l.value = Te(he), s.value = Te(ce), u.value = "fixed", P = l.value, R = s.value, w.value = !0, yield Gn(), l.value = "0", s.value = "0", o.value = "100vw", i.value = "100vh", c.value = "auto", f.value = "1", d.value = "auto", $.value = !0;
      }), T.value.disabled ? 0 : DS);
    }
    function D(Y) {
      return Sn(Y) ? {
        disabled: !!Y.disabled,
        color: Y.color
      } : {
        disabled: !Y,
        color: void 0
      };
    }
    function A(Y) {
      return Sn(Y) ? {
        disabled: !!Y.disabled,
        color: Y.color
      } : {
        disabled: !Y,
        color: void 0
      };
    }
    function M() {
      clearTimeout(H), clearTimeout(I.value), I.value = null, o.value = t.value, i.value = a.value, l.value = P, s.value = R, c.value = "0px", f.value = "0", w.value = !1, H = setTimeout(() => {
        t.value = "auto", a.value = "auto", o.value = "100%", i.value = "100%", l.value = "auto", s.value = "auto", P = "auto", R = "auto", d.value = "hidden", u.value = void 0, $.value = !1;
      }, e.floatingDuration);
    }
    function B() {
      S(e["onUpdate:floating"], !1);
    }
    function j(Y) {
      S(e.onClick, Y);
    }
    return {
      card: n,
      cardFloater: r,
      holderWidth: t,
      holderHeight: a,
      floater: I,
      floaterWidth: o,
      floaterHeight: i,
      floaterTop: l,
      floaterLeft: s,
      floaterPosition: u,
      floaterOverflow: d,
      contentHeight: c,
      opacity: f,
      zIndex: y,
      isRow: v,
      surfaceLow: g,
      normalizedRipple: T,
      normalizedHoverable: z,
      hovering: h,
      handleHovering: m,
      showFloatingButtons: w,
      floated: $,
      n: TS,
      classes: ES,
      toSizeUnit: Te,
      close: B,
      formatElevation: Tn,
      handleClick: j
    };
  }
});
Xm.render = IS;
var bi = Xm;
se(bi);
fe(bi, qm);
var eN = bi, ws = bi, Gm = {
  title: String,
  icon: He(gn, "name"),
  namespace: He(gn, "namespace"),
  description: String,
  border: Boolean,
  borderOffset: [Number, String],
  iconClass: String,
  titleClass: String,
  descriptionClass: String,
  extraClass: String,
  ripple: Boolean,
  onClick: V()
}, { name: MS, n: AS, classes: NS } = te("cell");
function RS(e, n) {
  const r = Q("var-icon"), t = _e("ripple");
  return qe((b(), k("div", {
    class: p(e.classes(e.n(), [e.border, e.n("--border")], [e.onClick, e.n("--cursor")])),
    style: Z(e.borderOffsetStyles),
    onClick: n[0] || (n[0] = (...a) => e.handleClick && e.handleClick(...a))
  }, [
    F(e.$slots, "icon", {}, () => [e.icon ? (b(), k("div", {
      key: 0,
      class: p(e.classes(e.n("icon"), e.iconClass))
    }, [U(r, {
      name: e.icon,
      namespace: e.namespace
    }, null, 8, ["name", "namespace"])], 2)) : X("v-if", !0)]),
    L("div", { class: p(e.n("content")) }, [F(e.$slots, "default", {}, () => [e.title ? (b(), k("div", {
      key: 0,
      class: p(e.classes(e.n("title"), e.titleClass))
    }, me(e.title), 3)) : X("v-if", !0)]), F(e.$slots, "description", {}, () => [e.description ? (b(), k("div", {
      key: 0,
      class: p(e.classes(e.n("description"), e.descriptionClass))
    }, me(e.description), 3)) : X("v-if", !0)])], 2),
    e.$slots.extra ? (b(), k("div", {
      key: 0,
      class: p(e.classes(e.n("extra"), e.extraClass))
    }, [F(e.$slots, "extra")], 2)) : X("v-if", !0)
  ], 6)), [[t, { disabled: !e.ripple }]]);
}
var Zm = re({
  name: MS,
  components: { VarIcon: Je },
  directives: { Ripple: pn },
  props: Gm,
  setup(e) {
    const n = C(() => e.borderOffset == null ? {} : {
      "--cell-border-left": Te(e.borderOffset),
      "--cell-border-right": Te(e.borderOffset)
    });
    function r(t) {
      S(e.onClick, t);
    }
    return {
      borderOffsetStyles: n,
      n: AS,
      classes: NS,
      toSizeUnit: Te,
      handleClick: r
    };
  }
});
Zm.render = RS;
var yi = Zm;
se(yi);
fe(yi, Gm);
var nN = yi, ks = yi, Jm = {
  modelValue: {
    type: Array,
    default: () => []
  },
  max: [String, Number],
  options: {
    type: Array,
    default: () => []
  },
  labelKey: {
    type: String,
    default: "label"
  },
  valueKey: {
    type: String,
    default: "value"
  },
  direction: {
    type: String,
    default: "horizontal"
  },
  validateTrigger: {
    type: Array,
    default: () => ["onChange"]
  },
  rules: [
    Array,
    Function,
    Object
  ],
  onChange: V(),
  "onUpdate:modelValue": V()
}, { name: VS, n: LS, classes: FS } = te("checkbox-group");
function HS(e, n) {
  const r = Q("maybe-v-node"), t = Q("var-checkbox"), a = Q("var-form-details");
  return b(), k("div", { class: p(e.n("wrap")) }, [L("div", { class: p(e.classes(e.n(), e.n(`--${e.direction}`))) }, [e.options.length ? (b(!0), k(Be, { key: 0 }, We(e.options, (o) => (b(), $e(t, {
    key: o[e.valueKey],
    "checked-value": o[e.valueKey],
    disabled: o.disabled
  }, {
    default: le(({ checked: i }) => [U(r, { is: e.isFunction(o[e.labelKey]) ? o[e.labelKey](o, i) : o[e.labelKey] }, null, 8, ["is"])]),
    _: 2
  }, 1032, ["checked-value", "disabled"]))), 128)) : X("v-if", !0), F(e.$slots, "default")], 2), U(a, { "error-message": e.errorMessage }, null, 8, ["error-message"])], 2);
}
var Qm = re({
  name: VS,
  components: {
    VarFormDetails: Hn,
    VarCheckbox: dt,
    MaybeVNode: ir
  },
  props: Jm,
  setup(e) {
    const n = C(() => e.max), r = C(() => e.modelValue.length), { length: t, checkboxes: a, bindCheckboxes: o } = iw(), { bindForm: i } = Kn(), { errorMessage: l, validateWithTrigger: s, validate: u, resetValidation: d } = xn(), c = {
      max: n,
      checkedCount: r,
      onChecked: g,
      onUnchecked: h,
      validate: T,
      resetValidation: d,
      reset: y,
      errorMessage: C(() => l.value)
    };
    ge(() => e.modelValue, m, { deep: !0 }), ge(() => t.value, m), o(c), S(i, c);
    function f(z) {
      Ve(() => {
        const { validateTrigger: P, rules: R, modelValue: H } = e;
        s(P, z, R, H);
      });
    }
    function v(z) {
      S(e["onUpdate:modelValue"], z), S(e.onChange, z), f("onChange");
    }
    function g(z) {
      const { modelValue: P } = e;
      P.includes(z) || v([...P, z]);
    }
    function h(z) {
      const { modelValue: P } = e;
      P.includes(z) && v(P.filter((R) => R !== z));
    }
    function m() {
      a.forEach(({ sync: z }) => z(e.modelValue));
    }
    function w() {
      const z = a.map(({ checkedValue: R }) => R.value), P = xl(z);
      return S(e["onUpdate:modelValue"], P), P;
    }
    function $() {
      const z = a.filter(({ checked: R }) => !R.value).map(({ checkedValue: R }) => R.value), P = xl(z);
      return S(e["onUpdate:modelValue"], P), P;
    }
    function y() {
      S(e["onUpdate:modelValue"], []), d();
    }
    function T() {
      return u(e.rules, e.modelValue);
    }
    return {
      errorMessage: l,
      n: LS,
      classes: FS,
      checkAll: w,
      inverseAll: $,
      reset: y,
      validate: T,
      resetValidation: d,
      isFunction: Un
    };
  }
});
Qm.render = HS;
var wi = Qm;
se(wi);
fe(wi, Jm);
var rN = wi, $s = wi, xm = {
  type: {
    type: String,
    default: "default"
  },
  size: {
    type: String,
    default: "normal"
  },
  color: String,
  textColor: String,
  icon: He(gn, "name"),
  iconName: He(gn, "name"),
  namespace: He(gn, "namespace"),
  plain: Boolean,
  round: {
    type: Boolean,
    default: !0
  },
  elevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !1
  },
  block: Boolean,
  closeable: Boolean,
  onClose: V()
}, { name: US, n: xr, classes: jS } = te("chip");
function YS(e, n) {
  const r = Q("var-icon");
  return b(), $e(bn, { name: e.n("$-fade") }, {
    default: le(() => [L("span", Ge({
      class: e.classes(e.n(), e.n("$--box"), e.formatElevation(e.elevation, 1), ...e.contentClass),
      style: e.chipStyle
    }, e.$attrs), [
      F(e.$slots, "left"),
      L("span", { class: p(e.n(`text-${e.size}`)) }, [F(e.$slots, "default")], 2),
      F(e.$slots, "right"),
      e.closeable ? (b(), k("span", {
        key: 0,
        class: p(e.n("--close")),
        onClick: n[0] || (n[0] = (...t) => e.handleClose && e.handleClose(...t))
      }, [F(e.$slots, "icon", {}, () => [U(r, {
        name: e.closeIconName,
        namespace: e.namespace
      }, null, 8, ["name", "namespace"])])], 2)) : X("v-if", !0)
    ], 16)]),
    _: 3
  }, 8, ["name"]);
}
var _m = re({
  name: US,
  components: { VarIcon: Je },
  inheritAttrs: !1,
  props: xm,
  setup(e) {
    const n = C(() => {
      const { plain: o, textColor: i, color: l } = e;
      return o ? {
        color: i || l,
        borderColor: l
      } : {
        color: i,
        background: l
      };
    }), r = C(() => {
      const { size: o, block: i, type: l, plain: s, round: u } = e, d = xr(i ? "$--flex" : "$--inline-flex"), c = s ? `${xr("plain")} ${xr(`plain-${l}`)}` : xr(`--${l}`), f = u ? xr("--round") : null;
      return [
        xr(`--${o}`),
        d,
        c,
        f
      ];
    }), t = C(() => {
      var o, i;
      return (i = (o = e.icon) != null ? o : e.iconName) != null ? i : "close-circle";
    });
    function a(o) {
      S(e.onClose, o);
    }
    return {
      chipStyle: n,
      contentClass: r,
      closeIconName: t,
      n: xr,
      classes: jS,
      formatElevation: Tn,
      handleClose: a
    };
  }
});
_m.render = YS;
var ki = _m;
se(ki);
fe(ki, xm);
var tN = ki, Po = ki, Cs = /* @__PURE__ */ Symbol("HIGHLIGHTER_PROVIDER_KEY");
function WS(e) {
  Vu(Cs, e);
}
function KS() {
  return ju(Cs) ? Ru(Cs) : {
    highlighter: null,
    theme: null
  };
}
var eg = {
  code: {
    type: String,
    default: ""
  },
  language: String,
  theme: String,
  wordWrap: Boolean,
  trim: {
    type: Boolean,
    default: !0
  }
}, qS = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: XS, n: GS, classes: ZS } = te("code"), JS = ["innerHTML"];
function QS(e, n) {
  return b(), k("div", {
    class: p(e.classes(e.n(), [e.wordWrap, e.n("--word-wrap")])),
    innerHTML: e.highlightedCode
  }, null, 10, JS);
}
var ng = re({
  name: XS,
  props: eg,
  setup(e) {
    const { highlighter: n, theme: r } = KS(), t = O(""), a = C(() => {
      var o;
      return (o = e.theme) != null ? o : r?.value;
    });
    return n && ge(() => [
      n.value,
      e.code,
      e.language,
      a.value,
      e.trim
    ], (o) => qS(null, [o], function* ([i, l, s = "", u = "", d]) {
      i && (t.value = yield i.codeToHtml(d ? l.trim() : l, {
        lang: s,
        theme: u
      }));
    }), { immediate: !0 }), {
      n: GS,
      classes: ZS,
      highlightedCode: t
    };
  }
});
ng.render = QS;
var $i = ng;
se($i);
fe($i, eg);
var aN = $i, Ss = $i, rg = {
  span: {
    type: [String, Number],
    default: 24
  },
  offset: {
    type: [String, Number],
    default: 0
  },
  direction: {
    type: String,
    default: "row"
  },
  justify: String,
  align: String,
  xs: [
    Object,
    Number,
    String
  ],
  sm: [
    Object,
    Number,
    String
  ],
  md: [
    Object,
    Number,
    String
  ],
  lg: [
    Object,
    Number,
    String
  ],
  xl: [
    Object,
    Number,
    String
  ],
  onClick: V()
}, tg = /* @__PURE__ */ Symbol("ROW_BIND_COL_KEY");
function xS() {
  const { length: e, childProviders: n, bindChildren: r } = Bn(tg);
  return {
    length: e,
    cols: n,
    bindCols: r
  };
}
function _S() {
  const { index: e, bindParent: n, parentProvider: r } = Dn(tg);
  return {
    index: e,
    row: r,
    bindRow: n
  };
}
var { name: e2, n: _a, classes: n2 } = te("col");
function r2(e, n) {
  return b(), k("div", {
    class: p(e.classes(e.n(), e.n("$--box"), [e.span >= 0, e.n(`--span-${e.span}`)], [e.offset, e.n(`--offset-${e.offset}`)], ...e.getSize("xs", e.xs), ...e.getSize("sm", e.sm), ...e.getSize("md", e.md), ...e.getSize("lg", e.lg), ...e.getSize("xl", e.xl))),
    style: Z({
      flexDirection: e.direction,
      justifyContent: e.padStartFlex(e.justify),
      alignItems: e.padStartFlex(e.align),
      paddingLeft: e.toSizeUnit(e.padding.left),
      paddingRight: e.toSizeUnit(e.padding.right),
      paddingTop: e.toSizeUnit(e.padding.top),
      paddingBottom: e.toSizeUnit(e.padding.bottom)
    }),
    onClick: n[0] || (n[0] = (...r) => e.handleClick && e.handleClick(...r))
  }, [F(e.$slots, "default")], 6);
}
var ag = re({
  name: e2,
  props: rg,
  setup(e) {
    const n = C(() => G(e.span)), r = C(() => G(e.offset)), t = C(() => {
      var s;
      const [u = 0, d = 0] = (s = a?.average.value) != null ? s : [];
      return {
        left: d,
        right: d,
        top: u,
        bottom: u
      };
    }), { row: a, bindRow: o } = _S();
    S(o, null);
    function i(s, u) {
      const d = [];
      if (u == null) return d;
      if (Sn(u)) {
        const { offset: c, span: f } = u;
        return Number(f) >= 0 && d.push(_a(`--span-${s}-${f}`)), c && d.push(_a(`--offset-${s}-${c}`)), d;
      }
      return Number(u) >= 0 && d.push(_a(`--span-${s}-${u}`)), d;
    }
    function l(s) {
      S(e.onClick, s);
    }
    return {
      span: n,
      offset: r,
      padding: t,
      n: _a,
      classes: n2,
      toNumber: G,
      toSizeUnit: Te,
      getSize: i,
      handleClick: l,
      padStartFlex: ko
    };
  }
});
ag.render = r2;
var Ci = ag;
se(Ci);
fe(Ci, rg);
var oN = Ci, Ps = Ci, og = {
  modelValue: [
    Array,
    String,
    Number
  ],
  accordion: Boolean,
  offset: {
    type: Boolean,
    default: !0
  },
  divider: {
    type: Boolean,
    default: !0
  },
  elevation: {
    type: [
      Boolean,
      String,
      Number
    ],
    default: !0
  },
  onChange: V(),
  "onUpdate:modelValue": V()
}, ig = /* @__PURE__ */ Symbol("COLLAPSE_BIND_COLLAPSE_ITEM_KEY");
function t2() {
  const { childProviders: e, length: n, bindChildren: r } = Bn(ig);
  return {
    length: n,
    collapseItems: e,
    bindCollapseItems: r
  };
}
var { name: a2, n: o2 } = te("collapse");
function i2(e, n) {
  return b(), k("div", { class: p(e.n()) }, [F(e.$slots, "default")], 2);
}
var lg = re({
  name: a2,
  props: og,
  setup(e) {
    const n = C(() => e.offset), r = C(() => e.divider), t = C(() => e.elevation), a = C(() => e.accordion), o = C(() => qr(e.modelValue)), { length: i, collapseItems: l, bindCollapseItems: s } = t2(), u = {
      offset: n,
      divider: r,
      elevation: t,
      accordion: a,
      updateItem: d
    };
    ge(() => i.value, () => Ve().then(v)), ge(() => e.modelValue, () => Ve().then(v)), s(u);
    function d(h, m) {
      if (e.accordion) {
        c(m ? h : void 0);
        return;
      }
      c(m ? [...o.value, h] : o.value.filter((w) => w !== h));
    }
    function c(h) {
      S(e["onUpdate:modelValue"], h), S(e.onChange, h);
    }
    function f() {
      if (e.accordion) {
        const [w] = o.value;
        if (w == null) return;
        const $ = l.find(({ name: y }) => w === y.value);
        return $ ?? l.find(({ index: y, name: T }) => T.value == null && w === y.value);
      }
      const h = l.filter(({ name: w }) => w.value != null && o.value.includes(w.value)), m = l.filter(({ index: w, name: $ }) => $.value == null && o.value.includes(w.value));
      return [...h, ...m];
    }
    function v() {
      const h = V0(qr(f()));
      l.forEach((m) => {
        m.init(h.includes(m));
      });
    }
    return {
      divider: r,
      n: o2,
      toggleAll: (h) => {
        e.accordion || c(l.filter((m) => {
          var w;
          const $ = (w = m.name.value) != null ? w : m.index.value, y = o.value.includes($);
          return h.skipDisabled && m.disabled.value ? y : h.expand === "inverse" ? !y : h.expand;
        }).map((m) => {
          var w;
          return (w = m.name.value) != null ? w : m.index.value;
        }));
      }
    };
  }
});
lg.render = i2;
var Si = lg;
se(Si);
fe(Si, og);
var iN = Si, Os = Si, Jc = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
});
function sg(e) {
  const { contentEl: n, showContent: r, expand: t } = e;
  let a = !0, o = 0, i = 0;
  ge(t, (f) => {
    const v = ++o;
    Ve(() => {
      f ? s(v) : u(v);
    });
  }, { immediate: !0 });
  function l(f) {
    return f === o;
  }
  function s(f) {
    return Jc(this, null, function* () {
      if (!n.value || (n.value.style.height = "", r.value = !0, yield Xr(), !n.value || !l(f))) return;
      const { offsetHeight: v } = n.value;
      n.value.style.height = "0px", yield Xr(), !(!n.value || !l(f)) && (n.value.style.height = v + "px", a && (yield Gn(), a && l(f) && d()));
    });
  }
  const u = (f) => Jc(null, null, function* () {
    if (!n.value) return;
    const { offsetHeight: v } = n.value;
    n.value.style.height = v + "px", yield Xr(), !(!n.value || !l(f)) && (n.value.style.height = "0px");
  }), d = (f) => {
    n.value && (f && (f.target !== n.value || f.propertyName !== "height") || f && i !== o || (t.value || (r.value = !1), n.value.style.height = ""));
  };
  return {
    handleTransitionEnd: d,
    handleTransitionStart: (f) => {
      f && (f.target !== n.value || f.propertyName !== "height") || (i = o, a = !1);
    }
  };
}
var ug = {
  name: [String, Number],
  title: String,
  icon: {
    type: String,
    default: "chevron-down"
  },
  disabled: Boolean
};
function l2() {
  const { parentProvider: e, index: n, bindParent: r } = Dn(ig);
  return ar(!!r, "Collapse", "<var-collapse-item/> must in <var-collapse>"), {
    index: n,
    collapse: e,
    bindCollapse: r
  };
}
var { name: s2, n: u2, classes: d2 } = te("collapse-item"), c2 = [
  "aria-expanded",
  "aria-disabled",
  "role"
];
function f2(e, n) {
  const r = Q("var-icon");
  return b(), k("div", {
    class: p(e.classes(e.n(), [e.offset && e.isShow, e.n("--active")], [e.disabled, e.n("--disable")])),
    style: Z(`--collapse-divider-top: ${e.divider ? "var(--collapse-border-top)" : "none"}`)
  }, [
    L("div", { class: p(e.classes(e.n("shadow"), e.formatElevation(e.elevation, 2))) }, null, 2),
    L("div", {
      class: p(e.classes(e.n("header"), [!e.disabled, e.n("header--cursor-pointer")])),
      "aria-expanded": e.isShow,
      "aria-disabled": e.disabled,
      role: e.accordion ? "tab" : "button",
      onClick: n[0] || (n[0] = (...t) => e.toggle && e.toggle(...t))
    }, [e.$slots.title || e.title ? (b(), k("div", {
      key: 0,
      class: p(e.n("header-title"))
    }, [F(e.$slots, "title", {}, () => [Fe(me(e.title), 1)])], 2)) : X("v-if", !0), L("div", { class: p(e.n("header-icon")) }, [F(e.$slots, "icon", {}, () => [U(r, {
      name: e.icon,
      transition: 250,
      class: p(e.classes(e.n("header-icon"), [e.isShow && e.icon === "chevron-down", e.n("header-open")], [e.disabled, e.n("header--disable")]))
    }, null, 8, ["name", "class"])])], 2)], 10, c2),
    qe(L("div", {
      ref: "contentEl",
      class: p(e.n("content")),
      onTransitionend: n[1] || (n[1] = (...t) => e.handleTransitionEnd && e.handleTransitionEnd(...t)),
      onTransitionstart: n[2] || (n[2] = (...t) => e.handleTransitionStart && e.handleTransitionStart(...t))
    }, [L("div", { class: p(e.n("content-wrap")) }, [F(e.$slots, "default")], 2)], 34), [[wr, e.showContent]])
  ], 6);
}
var dg = re({
  name: s2,
  components: { VarIcon: Je },
  props: ug,
  setup(e) {
    const n = O(!1), r = O(!1), t = O(null), a = C(() => e.name), o = C(() => e.disabled), { index: i, collapse: l, bindCollapse: s } = l2(), { offset: u, divider: d, elevation: c, accordion: f, updateItem: v } = l;
    s({
      index: i,
      name: a,
      disabled: o,
      init: m
    });
    const { handleTransitionEnd: g, handleTransitionStart: h } = sg({
      contentEl: t,
      showContent: r,
      expand: n
    });
    function m($) {
      n.value = $;
    }
    function w() {
      var $;
      e.disabled || v(($ = e.name) != null ? $ : i.value, !n.value);
    }
    return {
      isShow: n,
      showContent: r,
      offset: u,
      divider: d,
      elevation: c,
      contentEl: t,
      accordion: f,
      n: u2,
      classes: d2,
      toggle: w,
      formatElevation: Tn,
      handleTransitionEnd: g,
      handleTransitionStart: h
    };
  }
});
dg.render = f2;
var Pi = dg;
se(Pi);
fe(Pi, ug);
var lN = Pi, zs = Pi, cg = { expand: Boolean }, { name: v2, n: p2 } = te("collapse-transition");
function m2(e, n) {
  return qe((b(), k("div", {
    ref: "contentEl",
    class: p(e.n("content")),
    onTransitionend: n[0] || (n[0] = (...r) => e.handleTransitionEnd && e.handleTransitionEnd(...r)),
    onTransitionstart: n[1] || (n[1] = (...r) => e.handleTransitionStart && e.handleTransitionStart(...r))
  }, [F(e.$slots, "default")], 34)), [[wr, e.showContent]]);
}
var fg = re({
  name: v2,
  props: cg,
  setup(e) {
    const n = O(!1), r = O(null), t = C(() => e.expand), { handleTransitionEnd: a, handleTransitionStart: o } = sg({
      contentEl: r,
      showContent: n,
      expand: t
    });
    return {
      showContent: n,
      contentEl: r,
      n: p2,
      handleTransitionEnd: a,
      handleTransitionStart: o
    };
  }
});
fg.render = m2;
var Oi = fg;
se(Oi);
fe(Oi, cg);
var sN = Oi, Oo = Oi, vg = {
  from: {
    type: [String, Number],
    default: 0
  },
  to: {
    type: [String, Number],
    default: 0
  },
  duration: {
    type: [String, Number],
    default: 2e3
  },
  precision: {
    type: [String, Number],
    default: 0
  },
  autoStart: {
    type: Boolean,
    default: !0
  },
  timingFunction: { type: Function },
  onEnd: V()
}, { name: g2, n: h2 } = te("count-to");
function b2(e, n) {
  return b(), k("div", { class: p(e.n()) }, [F(e.$slots, "default", { value: e.value }, () => [Fe(me(e.value), 1)])], 2);
}
var pg = re({
  name: g2,
  props: vg,
  setup(e) {
    const { value: n, reset: r, start: t, pause: a } = Q0({
      from: () => G(e.from),
      to: () => G(e.to),
      duration: () => G(e.duration),
      timingFunction: e.timingFunction,
      onFinished() {
        S(e.onEnd);
      }
    }), o = C(() => _l(n.value, G(e.precision)));
    ge(() => [
      e.from,
      e.to,
      e.duration
    ], i), Er(i);
    function i() {
      r(), e.autoStart && t();
    }
    return {
      value: o,
      n: h2,
      start: t,
      pause: a,
      reset: i,
      toNumber: G,
      floor: _l
    };
  }
});
pg.render = b2;
var zi = pg;
se(zi);
fe(zi, vg);
var uN = zi, Ts = zi, mg = {
  time: {
    type: [String, Number],
    default: 0
  },
  format: {
    type: String,
    default: "HH : mm : ss"
  },
  autoStart: {
    type: Boolean,
    default: !0
  },
  onEnd: V(),
  onChange: V()
}, { name: y2, n: w2 } = te("countdown"), Es = 1e3, Ds = 60 * Es, Bs = 60 * Ds, Qc = 24 * Bs;
function k2(e, n) {
  return b(), k("div", { class: p(e.n()) }, [F(e.$slots, "default", yt(Vo(e.timeData)), () => [Fe(me(e.showTime), 1)])], 2);
}
var gg = re({
  name: y2,
  props: mg,
  setup(e) {
    const n = O(""), r = O({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 0
    });
    let t = 0, a = !1, o = 0, i = 0, l;
    ge(() => e.time, () => {
      v(), e.autoStart && c();
    }), Er(() => {
      d(), e.autoStart && c();
    }), ft(() => {
      l != null && (a = l, a === !0 && c(!0));
    }), Ot(() => {
      l = a, f();
    }), Xt(f);
    function s(g, h) {
      const m = Object.values(h), w = [
        "DD",
        "HH",
        "mm",
        "ss"
      ], $ = [
        24,
        60,
        60,
        1e3
      ];
      if (w.forEach((y, T) => {
        g.includes(y) ? g = g.replace(y, Zr(`${m[T]}`, 2, "0")) : m[T + 1] += m[T] * $[T];
      }), g.includes("S")) {
        const y = Zr(`${m[m.length - 1]}`, 3, "0");
        g.includes("SSS") ? g = g.replace("SSS", y) : g.includes("SS") ? g = g.replace("SS", y.slice(0, 2)) : g = g.replace("S", y.slice(0, 1));
      }
      return g;
    }
    function u(g) {
      const h = {
        days: Math.floor(g / Qc),
        hours: Math.floor(g % Qc / Bs),
        minutes: Math.floor(g % Bs / Ds),
        seconds: Math.floor(g % Ds / Es),
        milliseconds: Math.floor(g % Es)
      };
      r.value = h, S(e.onChange, r.value), n.value = s(e.format, h);
    }
    function d() {
      const { time: g, onEnd: h } = e, m = performance.now();
      if (t || (t = m + G(g)), i = t - m, i < 0 && (i = 0), u(i), i === 0) {
        S(h);
        return;
      }
      a && (o = Lt(d));
    }
    function c(g = !1) {
      a && !g || (a = !0, t = performance.now() + (i || G(e.time)), d());
    }
    function f() {
      a = !1, bo(o);
    }
    function v() {
      t = 0, a = !1, bo(o), d();
    }
    return {
      showTime: n,
      timeData: r,
      n: w2,
      start: c,
      pause: f,
      reset: v
    };
  }
});
gg.render = k2;
var Ti = gg;
se(Ti);
fe(Ti, mg);
var dN = Ti, Is = Ti, At = 9e15, mt = 1e9, Ms = "0123456789abcdef", zo = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", To = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", As = {
  precision: 20,
  rounding: 4,
  modulo: 1,
  toExpNeg: -7,
  toExpPos: 21,
  minE: -At,
  maxE: At,
  crypto: !1
}, hg, Wr, Ue = !0, Ei = "[DecimalError] ", ct = Ei + "Invalid argument: ", bg = Ei + "Precision limit exceeded", yg = Ei + "crypto unavailable", wg = "[object Decimal]", Qn = Math.floor, An = Math.pow, $2 = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, C2 = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, S2 = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, kg = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, Tr = 1e7, Me = 7, P2 = 9007199254740991, O2 = zo.length - 1, Ns = To.length - 1, oe = { toStringTag: wg };
oe.absoluteValue = oe.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), Ie(e);
};
oe.ceil = function() {
  return Ie(new this.constructor(this), this.e + 1, 2);
};
oe.clampedTo = oe.clamp = function(e, n) {
  var r, t = this, a = t.constructor;
  if (e = new a(e), n = new a(n), !e.s || !n.s) return new a(NaN);
  if (e.gt(n)) throw Error(ct + n);
  return r = t.cmp(e), r < 0 ? e : t.cmp(n) > 0 ? n : new a(t);
};
oe.comparedTo = oe.cmp = function(e) {
  var n, r, t, a, o = this, i = o.d, l = (e = new o.constructor(e)).d, s = o.s, u = e.s;
  if (!i || !l) return !s || !u ? NaN : s !== u ? s : i === l ? 0 : !i ^ s < 0 ? 1 : -1;
  if (!i[0] || !l[0]) return i[0] ? s : l[0] ? -u : 0;
  if (s !== u) return s;
  if (o.e !== e.e) return o.e > e.e ^ s < 0 ? 1 : -1;
  for (t = i.length, a = l.length, n = 0, r = t < a ? t : a; n < r; ++n) if (i[n] !== l[n]) return i[n] > l[n] ^ s < 0 ? 1 : -1;
  return t === a ? 0 : t > a ^ s < 0 ? 1 : -1;
};
oe.cosine = oe.cos = function() {
  var e, n, r = this, t = r.constructor;
  return r.d ? r.d[0] ? (e = t.precision, n = t.rounding, t.precision = e + Math.max(r.e, r.sd()) + Me, t.rounding = 1, r = z2(t, Og(t, r)), t.precision = e, t.rounding = n, Ie(Wr == 2 || Wr == 3 ? r.neg() : r, e, n, !0)) : new t(1) : new t(NaN);
};
oe.cubeRoot = oe.cbrt = function() {
  var e, n, r, t, a, o, i, l, s, u, d = this, c = d.constructor;
  if (!d.isFinite() || d.isZero()) return new c(d);
  for (Ue = !1, o = d.s * An(d.s * d, 1 / 3), !o || Math.abs(o) == 1 / 0 ? (r = Yn(d.d), e = d.e, (o = (e - r.length + 1) % 3) && (r += o == 1 || o == -2 ? "0" : "00"), o = An(r, 1 / 3), e = Qn((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), o == 1 / 0 ? r = "5e" + e : (r = o.toExponential(), r = r.slice(0, r.indexOf("e") + 1) + e), t = new c(r), t.s = d.s) : t = new c(o.toString()), i = (e = c.precision) + 3; ; )
    if (l = t, s = l.times(l).times(l), u = s.plus(d), t = fn(u.plus(d).times(l), u.plus(s), i + 2, 1), Yn(l.d).slice(0, i) === (r = Yn(t.d)).slice(0, i))
      if (r = r.slice(i - 3, i + 1), r == "9999" || !a && r == "4999") {
        if (!a && (Ie(l, e + 1, 0), l.times(l).times(l).eq(d))) {
          t = l;
          break;
        }
        i += 4, a = 1;
      } else {
        (!+r || !+r.slice(1) && r.charAt(0) == "5") && (Ie(t, e + 1, 1), n = !t.times(t).times(t).eq(d));
        break;
      }
  return Ue = !0, Ie(t, e, c.rounding, n);
};
oe.decimalPlaces = oe.dp = function() {
  var e, n = this.d, r = NaN;
  if (n) {
    if (e = n.length - 1, r = (e - Qn(this.e / Me)) * Me, e = n[e], e) for (; e % 10 == 0; e /= 10) r--;
    r < 0 && (r = 0);
  }
  return r;
};
oe.dividedBy = oe.div = function(e) {
  return fn(this, new this.constructor(e));
};
oe.dividedToIntegerBy = oe.divToInt = function(e) {
  var n = this, r = n.constructor;
  return Ie(fn(n, new r(e), 0, 1, 1), r.precision, r.rounding);
};
oe.equals = oe.eq = function(e) {
  return this.cmp(e) === 0;
};
oe.floor = function() {
  return Ie(new this.constructor(this), this.e + 1, 3);
};
oe.greaterThan = oe.gt = function(e) {
  return this.cmp(e) > 0;
};
oe.greaterThanOrEqualTo = oe.gte = function(e) {
  var n = this.cmp(e);
  return n == 1 || n === 0;
};
oe.hyperbolicCosine = oe.cosh = function() {
  var e, n, r, t, a, o = this, i = o.constructor, l = new i(1);
  if (!o.isFinite()) return new i(o.s ? 1 / 0 : NaN);
  if (o.isZero()) return l;
  r = i.precision, t = i.rounding, i.precision = r + Math.max(o.e, o.sd()) + 4, i.rounding = 1, a = o.d.length, a < 32 ? (e = Math.ceil(a / 3), n = (1 / Bi(4, e)).toString()) : (e = 16, n = "2.3283064365386962890625e-10"), o = qt(i, 1, o.times(n), new i(1), !0);
  for (var s, u = e, d = new i(8); u--; )
    s = o.times(o), o = l.minus(s.times(d.minus(s.times(d))));
  return Ie(o, i.precision = r, i.rounding = t, !0);
};
oe.hyperbolicSine = oe.sinh = function() {
  var e, n, r, t, a = this, o = a.constructor;
  if (!a.isFinite() || a.isZero()) return new o(a);
  if (n = o.precision, r = o.rounding, o.precision = n + Math.max(a.e, a.sd()) + 4, o.rounding = 1, t = a.d.length, t < 3) a = qt(o, 2, a, a, !0);
  else {
    e = 1.4 * Math.sqrt(t), e = e > 16 ? 16 : e | 0, a = a.times(1 / Bi(5, e)), a = qt(o, 2, a, a, !0);
    for (var i, l = new o(5), s = new o(16), u = new o(20); e--; )
      i = a.times(a), a = a.times(l.plus(i.times(s.times(i).plus(u))));
  }
  return o.precision = n, o.rounding = r, Ie(a, n, r, !0);
};
oe.hyperbolicTangent = oe.tanh = function() {
  var e, n, r = this, t = r.constructor;
  return r.isFinite() ? r.isZero() ? new t(r) : (e = t.precision, n = t.rounding, t.precision = e + 7, t.rounding = 1, fn(r.sinh(), r.cosh(), t.precision = e, t.rounding = n)) : new t(r.s);
};
oe.inverseCosine = oe.acos = function() {
  var e = this, n = e.constructor, r = e.abs().cmp(1), t = n.precision, a = n.rounding;
  return r !== -1 ? r === 0 ? e.isNeg() ? Rr(n, t, a) : new n(0) : new n(NaN) : e.isZero() ? Rr(n, t + 4, a).times(0.5) : (n.precision = t + 6, n.rounding = 1, e = new n(1).minus(e).div(e.plus(1)).sqrt().atan(), n.precision = t, n.rounding = a, e.times(2));
};
oe.inverseHyperbolicCosine = oe.acosh = function() {
  var e, n, r = this, t = r.constructor;
  return r.lte(1) ? new t(r.eq(1) ? 0 : NaN) : r.isFinite() ? (e = t.precision, n = t.rounding, t.precision = e + Math.max(Math.abs(r.e), r.sd()) + 4, t.rounding = 1, Ue = !1, r = r.times(r).minus(1).sqrt().plus(r), Ue = !0, t.precision = e, t.rounding = n, r.ln()) : new t(r);
};
oe.inverseHyperbolicSine = oe.asinh = function() {
  var e, n, r = this, t = r.constructor;
  return !r.isFinite() || r.isZero() ? new t(r) : (e = t.precision, n = t.rounding, t.precision = e + 2 * Math.max(Math.abs(r.e), r.sd()) + 6, t.rounding = 1, Ue = !1, r = r.times(r).plus(1).sqrt().plus(r), Ue = !0, t.precision = e, t.rounding = n, r.ln());
};
oe.inverseHyperbolicTangent = oe.atanh = function() {
  var e, n, r, t, a = this, o = a.constructor;
  return a.isFinite() ? a.e >= 0 ? new o(a.abs().eq(1) ? a.s / 0 : a.isZero() ? a : NaN) : (e = o.precision, n = o.rounding, t = a.sd(), Math.max(t, e) < 2 * -a.e - 1 ? Ie(new o(a), e, n, !0) : (o.precision = r = t - a.e, a = fn(a.plus(1), new o(1).minus(a), r + e, 1), o.precision = e + 4, o.rounding = 1, a = a.ln(), o.precision = e, o.rounding = n, a.times(0.5))) : new o(NaN);
};
oe.inverseSine = oe.asin = function() {
  var e, n, r, t, a = this, o = a.constructor;
  return a.isZero() ? new o(a) : (n = a.abs().cmp(1), r = o.precision, t = o.rounding, n !== -1 ? n === 0 ? (e = Rr(o, r + 4, t).times(0.5), e.s = a.s, e) : new o(NaN) : (o.precision = r + 6, o.rounding = 1, a = a.div(new o(1).minus(a.times(a)).sqrt().plus(1)).atan(), o.precision = r, o.rounding = t, a.times(2)));
};
oe.inverseTangent = oe.atan = function() {
  var e, n, r, t, a, o, i, l, s, u = this, d = u.constructor, c = d.precision, f = d.rounding;
  if (u.isFinite()) {
    if (u.isZero()) return new d(u);
    if (u.abs().eq(1) && c + 4 <= Ns)
      return i = Rr(d, c + 4, f).times(0.25), i.s = u.s, i;
  } else {
    if (!u.s) return new d(NaN);
    if (c + 4 <= Ns)
      return i = Rr(d, c + 4, f).times(0.5), i.s = u.s, i;
  }
  for (d.precision = l = c + 10, d.rounding = 1, r = Math.min(28, l / Me + 2 | 0), e = r; e; --e) u = u.div(u.times(u).plus(1).sqrt().plus(1));
  for (Ue = !1, n = Math.ceil(l / Me), t = 1, s = u.times(u), i = new d(u), a = u; e !== -1; )
    if (a = a.times(s), o = i.minus(a.div(t += 2)), a = a.times(s), i = o.plus(a.div(t += 2)), i.d[n] !== void 0) for (e = n; i.d[e] === o.d[e] && e--; ) ;
  return r && (i = i.times(2 << r - 1)), Ue = !0, Ie(i, d.precision = c, d.rounding = f, !0);
};
oe.isFinite = function() {
  return !!this.d;
};
oe.isInteger = oe.isInt = function() {
  return !!this.d && Qn(this.e / Me) > this.d.length - 2;
};
oe.isNaN = function() {
  return !this.s;
};
oe.isNegative = oe.isNeg = function() {
  return this.s < 0;
};
oe.isPositive = oe.isPos = function() {
  return this.s > 0;
};
oe.isZero = function() {
  return !!this.d && this.d[0] === 0;
};
oe.lessThan = oe.lt = function(e) {
  return this.cmp(e) < 0;
};
oe.lessThanOrEqualTo = oe.lte = function(e) {
  return this.cmp(e) < 1;
};
oe.logarithm = oe.log = function(e) {
  var n, r, t, a, o, i, l, s, u = this, d = u.constructor, c = d.precision, f = d.rounding, v = 5;
  if (e == null)
    e = new d(10), n = !0;
  else {
    if (e = new d(e), r = e.d, e.s < 0 || !r || !r[0] || e.eq(1)) return new d(NaN);
    n = e.eq(10);
  }
  if (r = u.d, u.s < 0 || !r || !r[0] || u.eq(1)) return new d(r && !r[0] ? -1 / 0 : u.s != 1 ? NaN : r ? 0 : 1 / 0);
  if (n)
    if (r.length > 1) o = !0;
    else {
      for (a = r[0]; a % 10 === 0; ) a /= 10;
      o = a !== 1;
    }
  if (Ue = !1, l = c + v, i = at(u, l), t = n ? Eo(d, l + 10) : at(e, l), s = fn(i, t, l, 1), $a(s.d, a = c, f)) do
    if (l += 10, i = at(u, l), t = n ? Eo(d, l + 10) : at(e, l), s = fn(i, t, l, 1), !o) {
      +Yn(s.d).slice(a + 1, a + 15) + 1 == 1e14 && (s = Ie(s, c + 1, 0));
      break;
    }
  while ($a(s.d, a += 10, f));
  return Ue = !0, Ie(s, c, f);
};
oe.minus = oe.sub = function(e) {
  var n, r, t, a, o, i, l, s, u, d, c, f, v = this, g = v.constructor;
  if (e = new g(e), !v.d || !e.d)
    return !v.s || !e.s ? e = new g(NaN) : v.d ? e.s = -e.s : e = new g(e.d || v.s !== e.s ? v : NaN), e;
  if (v.s != e.s)
    return e.s = -e.s, v.plus(e);
  if (u = v.d, f = e.d, l = g.precision, s = g.rounding, !u[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (u[0]) e = new g(v);
    else return new g(s === 3 ? -0 : 0);
    return Ue ? Ie(e, l, s) : e;
  }
  if (r = Qn(e.e / Me), d = Qn(v.e / Me), u = u.slice(), o = d - r, o) {
    for (c = o < 0, c ? (n = u, o = -o, i = f.length) : (n = f, r = d, i = u.length), t = Math.max(Math.ceil(l / Me), i) + 2, o > t && (o = t, n.length = 1), n.reverse(), t = o; t--; ) n.push(0);
    n.reverse();
  } else {
    for (t = u.length, i = f.length, c = t < i, c && (i = t), t = 0; t < i; t++) if (u[t] != f[t]) {
      c = u[t] < f[t];
      break;
    }
    o = 0;
  }
  for (c && (n = u, u = f, f = n, e.s = -e.s), i = u.length, t = f.length - i; t > 0; --t) u[i++] = 0;
  for (t = f.length; t > o; ) {
    if (u[--t] < f[t]) {
      for (a = t; a && u[--a] === 0; ) u[a] = Tr - 1;
      --u[a], u[t] += Tr;
    }
    u[t] -= f[t];
  }
  for (; u[--i] === 0; ) u.pop();
  for (; u[0] === 0; u.shift()) --r;
  return u[0] ? (e.d = u, e.e = Di(u, r), Ue ? Ie(e, l, s) : e) : new g(s === 3 ? -0 : 0);
};
oe.modulo = oe.mod = function(e) {
  var n, r = this, t = r.constructor;
  return e = new t(e), !r.d || !e.s || e.d && !e.d[0] ? new t(NaN) : !e.d || r.d && !r.d[0] ? Ie(new t(r), t.precision, t.rounding) : (Ue = !1, t.modulo == 9 ? (n = fn(r, e.abs(), 0, 3, 1), n.s *= e.s) : n = fn(r, e, 0, t.modulo, 1), n = n.times(e), Ue = !0, r.minus(n));
};
oe.naturalExponential = oe.exp = function() {
  return Rs(this);
};
oe.naturalLogarithm = oe.ln = function() {
  return at(this);
};
oe.negated = oe.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, Ie(e);
};
oe.plus = oe.add = function(e) {
  var n, r, t, a, o, i, l, s, u, d, c = this, f = c.constructor;
  if (e = new f(e), !c.d || !e.d)
    return !c.s || !e.s ? e = new f(NaN) : c.d || (e = new f(e.d || c.s === e.s ? c : NaN)), e;
  if (c.s != e.s)
    return e.s = -e.s, c.minus(e);
  if (u = c.d, d = e.d, l = f.precision, s = f.rounding, !u[0] || !d[0])
    return d[0] || (e = new f(c)), Ue ? Ie(e, l, s) : e;
  if (o = Qn(c.e / Me), t = Qn(e.e / Me), u = u.slice(), a = o - t, a) {
    for (a < 0 ? (r = u, a = -a, i = d.length) : (r = d, t = o, i = u.length), o = Math.ceil(l / Me), i = o > i ? o + 1 : i + 1, a > i && (a = i, r.length = 1), r.reverse(); a--; ) r.push(0);
    r.reverse();
  }
  for (i = u.length, a = d.length, i - a < 0 && (a = i, r = d, d = u, u = r), n = 0; a; )
    n = (u[--a] = u[a] + d[a] + n) / Tr | 0, u[a] %= Tr;
  for (n && (u.unshift(n), ++t), i = u.length; u[--i] == 0; ) u.pop();
  return e.d = u, e.e = Di(u, t), Ue ? Ie(e, l, s) : e;
};
oe.precision = oe.sd = function(e) {
  var n, r = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(ct + e);
  return r.d ? (n = $g(r.d), e && r.e + 1 > n && (n = r.e + 1)) : n = NaN, n;
};
oe.round = function() {
  var e = this, n = e.constructor;
  return Ie(new n(e), e.e + 1, n.rounding);
};
oe.sine = oe.sin = function() {
  var e, n, r = this, t = r.constructor;
  return r.isFinite() ? r.isZero() ? new t(r) : (e = t.precision, n = t.rounding, t.precision = e + Math.max(r.e, r.sd()) + Me, t.rounding = 1, r = E2(t, Og(t, r)), t.precision = e, t.rounding = n, Ie(Wr > 2 ? r.neg() : r, e, n, !0)) : new t(NaN);
};
oe.squareRoot = oe.sqrt = function() {
  var e, n, r, t, a, o, i = this, l = i.d, s = i.e, u = i.s, d = i.constructor;
  if (u !== 1 || !l || !l[0]) return new d(!u || u < 0 && (!l || l[0]) ? NaN : l ? i : 1 / 0);
  for (Ue = !1, u = Math.sqrt(+i), u == 0 || u == 1 / 0 ? (n = Yn(l), (n.length + s) % 2 == 0 && (n += "0"), u = Math.sqrt(n), s = Qn((s + 1) / 2) - (s < 0 || s % 2), u == 1 / 0 ? n = "5e" + s : (n = u.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + s), t = new d(n)) : t = new d(u.toString()), r = (s = d.precision) + 3; ; )
    if (o = t, t = o.plus(fn(i, o, r + 2, 1)).times(0.5), Yn(o.d).slice(0, r) === (n = Yn(t.d)).slice(0, r))
      if (n = n.slice(r - 3, r + 1), n == "9999" || !a && n == "4999") {
        if (!a && (Ie(o, s + 1, 0), o.times(o).eq(i))) {
          t = o;
          break;
        }
        r += 4, a = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (Ie(t, s + 1, 1), e = !t.times(t).eq(i));
        break;
      }
  return Ue = !0, Ie(t, s, d.rounding, e);
};
oe.tangent = oe.tan = function() {
  var e, n, r = this, t = r.constructor;
  return r.isFinite() ? r.isZero() ? new t(r) : (e = t.precision, n = t.rounding, t.precision = e + 10, t.rounding = 1, r = r.sin(), r.s = 1, r = fn(r, new t(1).minus(r.times(r)).sqrt(), e + 10, 0), t.precision = e, t.rounding = n, Ie(Wr == 2 || Wr == 4 ? r.neg() : r, e, n, !0)) : new t(NaN);
};
oe.times = oe.mul = function(e) {
  var n, r, t, a, o, i, l, s, u, d = this, c = d.constructor, f = d.d, v = (e = new c(e)).d;
  if (e.s *= d.s, !f || !f[0] || !v || !v[0]) return new c(!e.s || f && !f[0] && !v || v && !v[0] && !f ? NaN : !f || !v ? e.s / 0 : e.s * 0);
  for (r = Qn(d.e / Me) + Qn(e.e / Me), s = f.length, u = v.length, s < u && (o = f, f = v, v = o, i = s, s = u, u = i), o = [], i = s + u, t = i; t--; ) o.push(0);
  for (t = u; --t >= 0; ) {
    for (n = 0, a = s + t; a > t; )
      l = o[a] + v[t] * f[a - t - 1] + n, o[a--] = l % Tr | 0, n = l / Tr | 0;
    o[a] = (o[a] + n) % Tr | 0;
  }
  for (; !o[--i]; ) o.pop();
  return n ? ++r : o.shift(), e.d = o, e.e = Di(o, r), Ue ? Ie(e, c.precision, c.rounding) : e;
};
oe.toBinary = function(e, n) {
  return dd(this, 2, e, n);
};
oe.toDecimalPlaces = oe.toDP = function(e, n) {
  var r = this, t = r.constructor;
  return r = new t(r), e === void 0 ? r : (ur(e, 0, mt), n === void 0 ? n = t.rounding : ur(n, 0, 8), Ie(r, e + r.e + 1, n));
};
oe.toExponential = function(e, n) {
  var r, t = this, a = t.constructor;
  return e === void 0 ? r = Lr(t, !0) : (ur(e, 0, mt), n === void 0 ? n = a.rounding : ur(n, 0, 8), t = Ie(new a(t), e + 1, n), r = Lr(t, !0, e + 1)), t.isNeg() && !t.isZero() ? "-" + r : r;
};
oe.toFixed = function(e, n) {
  var r, t, a = this, o = a.constructor;
  return e === void 0 ? r = Lr(a) : (ur(e, 0, mt), n === void 0 ? n = o.rounding : ur(n, 0, 8), t = Ie(new o(a), e + a.e + 1, n), r = Lr(t, !1, e + t.e + 1)), a.isNeg() && !a.isZero() ? "-" + r : r;
};
oe.toFraction = function(e) {
  var n, r, t, a, o, i, l, s, u, d, c, f, v = this, g = v.d, h = v.constructor;
  if (!g) return new h(v);
  if (u = r = new h(1), t = s = new h(0), n = new h(t), o = n.e = $g(g) - v.e - 1, i = o % Me, n.d[0] = An(10, i < 0 ? Me + i : i), e == null) e = o > 0 ? n : u;
  else {
    if (l = new h(e), !l.isInt() || l.lt(u)) throw Error(ct + l);
    e = l.gt(n) ? o > 0 ? n : u : l;
  }
  for (Ue = !1, l = new h(Yn(g)), d = h.precision, h.precision = o = g.length * Me * 2; c = fn(l, n, 0, 1, 1), a = r.plus(c.times(t)), a.cmp(e) != 1; )
    r = t, t = a, a = u, u = s.plus(c.times(a)), s = a, a = n, n = l.minus(c.times(a)), l = a;
  return a = fn(e.minus(r), t, 0, 1, 1), s = s.plus(a.times(u)), r = r.plus(a.times(t)), s.s = u.s = v.s, f = fn(u, t, o, 1).minus(v).abs().cmp(fn(s, r, o, 1).minus(v).abs()) < 1 ? [u, t] : [s, r], h.precision = d, Ue = !0, f;
};
oe.toHexadecimal = oe.toHex = function(e, n) {
  return dd(this, 16, e, n);
};
oe.toNearest = function(e, n) {
  var r = this, t = r.constructor;
  if (r = new t(r), e == null) {
    if (!r.d) return r;
    e = new t(1), n = t.rounding;
  } else {
    if (e = new t(e), n === void 0 ? n = t.rounding : ur(n, 0, 8), !r.d) return e.s ? r : e;
    if (!e.d)
      return e.s && (e.s = r.s), e;
  }
  return e.d[0] ? (Ue = !1, r = fn(r, e, 0, n, 1).times(e), Ue = !0, Ie(r)) : (e.s = r.s, r = e), r;
};
oe.toNumber = function() {
  return +this;
};
oe.toOctal = function(e, n) {
  return dd(this, 8, e, n);
};
oe.toPower = oe.pow = function(e) {
  var n, r, t, a, o, i, l = this, s = l.constructor, u = +(e = new s(e));
  if (!l.d || !e.d || !l.d[0] || !e.d[0]) return new s(An(+l, u));
  if (l = new s(l), l.eq(1)) return l;
  if (t = s.precision, o = s.rounding, e.eq(1)) return Ie(l, t, o);
  if (n = Qn(e.e / Me), n >= e.d.length - 1 && (r = u < 0 ? -u : u) <= P2)
    return a = Cg(s, l, r, t), e.s < 0 ? new s(1).div(a) : Ie(a, t, o);
  if (i = l.s, i < 0) {
    if (n < e.d.length - 1) return new s(NaN);
    if ((e.d[n] & 1) == 0 && (i = 1), l.e == 0 && l.d[0] == 1 && l.d.length == 1)
      return l.s = i, l;
  }
  return r = An(+l, u), n = r == 0 || !isFinite(r) ? Qn(u * (Math.log("0." + Yn(l.d)) / Math.LN10 + l.e + 1)) : new s(r + "").e, n > s.maxE + 1 || n < s.minE - 1 ? new s(n > 0 ? i / 0 : 0) : (Ue = !1, s.rounding = l.s = 1, r = Math.min(12, (n + "").length), a = Rs(e.times(at(l, t + r)), t), a.d && (a = Ie(a, t + 5, 1), $a(a.d, t, o) && (n = t + 10, a = Ie(Rs(e.times(at(l, n + r)), n), n + 5, 1), +Yn(a.d).slice(t + 1, t + 15) + 1 == 1e14 && (a = Ie(a, t + 1, 0)))), a.s = i, Ue = !0, s.rounding = o, Ie(a, t, o));
};
oe.toPrecision = function(e, n) {
  var r, t = this, a = t.constructor;
  return e === void 0 ? r = Lr(t, t.e <= a.toExpNeg || t.e >= a.toExpPos) : (ur(e, 1, mt), n === void 0 ? n = a.rounding : ur(n, 0, 8), t = Ie(new a(t), e, n), r = Lr(t, e <= t.e || t.e <= a.toExpNeg, e)), t.isNeg() && !t.isZero() ? "-" + r : r;
};
oe.toSignificantDigits = oe.toSD = function(e, n) {
  var r = this, t = r.constructor;
  return e === void 0 ? (e = t.precision, n = t.rounding) : (ur(e, 1, mt), n === void 0 ? n = t.rounding : ur(n, 0, 8)), Ie(new t(r), e, n);
};
oe.toString = function() {
  var e = this, n = e.constructor, r = Lr(e, e.e <= n.toExpNeg || e.e >= n.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + r : r;
};
oe.truncated = oe.trunc = function() {
  return Ie(new this.constructor(this), this.e + 1, 1);
};
oe.valueOf = oe.toJSON = function() {
  var e = this, n = e.constructor, r = Lr(e, e.e <= n.toExpNeg || e.e >= n.toExpPos);
  return e.isNeg() ? "-" + r : r;
};
function Yn(e) {
  var n, r, t, a = e.length - 1, o = "", i = e[0];
  if (a > 0) {
    for (o += i, n = 1; n < a; n++)
      t = e[n] + "", r = Me - t.length, r && (o += _r(r)), o += t;
    i = e[n], t = i + "", r = Me - t.length, r && (o += _r(r));
  } else if (i === 0) return "0";
  for (; i % 10 === 0; ) i /= 10;
  return o + i;
}
function ur(e, n, r) {
  if (e !== ~~e || e < n || e > r) throw Error(ct + e);
}
function $a(e, n, r, t) {
  for (var a, o = e[0], i, l; o >= 10; o /= 10) --n;
  return --n < 0 ? (n += Me, a = 0) : (a = Math.ceil((n + 1) / Me), n %= Me), o = An(10, Me - n), l = e[a] % o | 0, t == null ? n < 3 ? (n == 0 ? l = l / 100 | 0 : n == 1 && (l = l / 10 | 0), i = r < 4 && l == 99999 || r > 3 && l == 49999 || l == 5e4 || l == 0) : i = (r < 4 && l + 1 == o || r > 3 && l + 1 == o / 2) && (e[a + 1] / o / 100 | 0) == An(10, n - 2) - 1 || (l == o / 2 || l == 0) && (e[a + 1] / o / 100 | 0) == 0 : n < 4 ? (n == 0 ? l = l / 1e3 | 0 : n == 1 ? l = l / 100 | 0 : n == 2 && (l = l / 10 | 0), i = (t || r < 4) && l == 9999 || !t && r > 3 && l == 4999) : i = ((t || r < 4) && l + 1 == o || !t && r > 3 && l + 1 == o / 2) && (e[a + 1] / o / 1e3 | 0) == An(10, n - 3) - 1, i;
}
function mo(e, n, r) {
  for (var t, a = [0], o, i = 0, l = e.length; i < l; ) {
    for (o = a.length; o--; ) a[o] *= n;
    for (a[0] += Ms.indexOf(e.charAt(i++)), t = 0; t < a.length; t++) a[t] > r - 1 && (a[t + 1] === void 0 && (a[t + 1] = 0), a[t + 1] += a[t] / r | 0, a[t] %= r);
  }
  return a.reverse();
}
function z2(e, n) {
  var r, t, a;
  if (n.isZero()) return n;
  t = n.d.length, t < 32 ? (r = Math.ceil(t / 3), a = (1 / Bi(4, r)).toString()) : (r = 16, a = "2.3283064365386962890625e-10"), e.precision += r, n = qt(e, 1, n.times(a), new e(1));
  for (var o = r; o--; ) {
    var i = n.times(n);
    n = i.times(i).minus(i).times(8).plus(1);
  }
  return e.precision -= r, n;
}
var fn = /* @__PURE__ */ (function() {
  function e(t, a, o) {
    var i, l = 0, s = t.length;
    for (t = t.slice(); s--; )
      i = t[s] * a + l, t[s] = i % o | 0, l = i / o | 0;
    return l && t.unshift(l), t;
  }
  function n(t, a, o, i) {
    var l, s;
    if (o != i) s = o > i ? 1 : -1;
    else for (l = s = 0; l < o; l++) if (t[l] != a[l]) {
      s = t[l] > a[l] ? 1 : -1;
      break;
    }
    return s;
  }
  function r(t, a, o, i) {
    for (var l = 0; o--; )
      t[o] -= l, l = t[o] < a[o] ? 1 : 0, t[o] = l * i + t[o] - a[o];
    for (; !t[0] && t.length > 1; ) t.shift();
  }
  return function(t, a, o, i, l, s) {
    var u, d, c, f, v, g, h, m, w, $, y, T, z, P, R, H, I, N, E, D, A = t.constructor, M = t.s == a.s ? 1 : -1, B = t.d, j = a.d;
    if (!B || !B[0] || !j || !j[0]) return new A(!t.s || !a.s || (B ? j && B[0] == j[0] : !j) ? NaN : B && B[0] == 0 || !j ? M * 0 : M / 0);
    for (s ? (v = 1, d = t.e - a.e) : (s = Tr, v = Me, d = Qn(t.e / v) - Qn(a.e / v)), E = j.length, I = B.length, w = new A(M), $ = w.d = [], c = 0; j[c] == (B[c] || 0); c++) ;
    if (j[c] > (B[c] || 0) && d--, o == null ? (P = o = A.precision, i = A.rounding) : l ? P = o + (t.e - a.e) + 1 : P = o, P < 0)
      $.push(1), g = !0;
    else {
      if (P = P / v + 2 | 0, c = 0, E == 1) {
        for (f = 0, j = j[0], P++; (c < I || f) && P--; c++)
          R = f * s + (B[c] || 0), $[c] = R / j | 0, f = R % j | 0;
        g = f || c < I;
      } else {
        for (f = s / (j[0] + 1) | 0, f > 1 && (j = e(j, f, s), B = e(B, f, s), E = j.length, I = B.length), H = E, y = B.slice(0, E), T = y.length; T < E; ) y[T++] = 0;
        D = j.slice(), D.unshift(0), N = j[0], j[1] >= s / 2 && ++N;
        do
          f = 0, u = n(j, y, E, T), u < 0 ? (z = y[0], E != T && (z = z * s + (y[1] || 0)), f = z / N | 0, f > 1 ? (f >= s && (f = s - 1), h = e(j, f, s), m = h.length, T = y.length, u = n(h, y, m, T), u == 1 && (f--, r(h, E < m ? D : j, m, s))) : (f == 0 && (u = f = 1), h = j.slice()), m = h.length, m < T && h.unshift(0), r(y, h, T, s), u == -1 && (T = y.length, u = n(j, y, E, T), u < 1 && (f++, r(y, E < T ? D : j, T, s))), T = y.length) : u === 0 && (f++, y = [0]), $[c++] = f, u && y[0] ? y[T++] = B[H] || 0 : (y = [B[H]], T = 1);
        while ((H++ < I || y[0] !== void 0) && P--);
        g = y[0] !== void 0;
      }
      $[0] || $.shift();
    }
    if (v == 1)
      w.e = d, hg = g;
    else {
      for (c = 1, f = $[0]; f >= 10; f /= 10) c++;
      w.e = c + d * v - 1, Ie(w, l ? o + w.e + 1 : o, i, g);
    }
    return w;
  };
})();
function Ie(e, n, r, t) {
  var a, o, i, l, s, u, d, c, f, v = e.constructor;
  e: if (n != null) {
    if (c = e.d, !c) return e;
    for (a = 1, l = c[0]; l >= 10; l /= 10) a++;
    if (o = n - a, o < 0)
      o += Me, i = n, d = c[f = 0], s = d / An(10, a - i - 1) % 10 | 0;
    else if (f = Math.ceil((o + 1) / Me), l = c.length, f >= l)
      if (t) {
        for (; l++ <= f; ) c.push(0);
        d = s = 0, a = 1, o %= Me, i = o - Me + 1;
      } else break e;
    else {
      for (d = l = c[f], a = 1; l >= 10; l /= 10) a++;
      o %= Me, i = o - Me + a, s = i < 0 ? 0 : d / An(10, a - i - 1) % 10 | 0;
    }
    if (t = t || n < 0 || c[f + 1] !== void 0 || (i < 0 ? d : d % An(10, a - i - 1)), u = r < 4 ? (s || t) && (r == 0 || r == (e.s < 0 ? 3 : 2)) : s > 5 || s == 5 && (r == 4 || t || r == 6 && (o > 0 ? i > 0 ? d / An(10, a - i) : 0 : c[f - 1]) % 10 & 1 || r == (e.s < 0 ? 8 : 7)), n < 1 || !c[0])
      return c.length = 0, u ? (n -= e.e + 1, c[0] = An(10, (Me - n % Me) % Me), e.e = -n || 0) : c[0] = e.e = 0, e;
    if (o == 0 ? (c.length = f, l = 1, f--) : (c.length = f + 1, l = An(10, Me - o), c[f] = i > 0 ? (d / An(10, a - i) % An(10, i) | 0) * l : 0), u) for (; ; ) if (f == 0) {
      for (o = 1, i = c[0]; i >= 10; i /= 10) o++;
      for (i = c[0] += l, l = 1; i >= 10; i /= 10) l++;
      o != l && (e.e++, c[0] == Tr && (c[0] = 1));
      break;
    } else {
      if (c[f] += l, c[f] != Tr) break;
      c[f--] = 0, l = 1;
    }
    for (o = c.length; c[--o] === 0; ) c.pop();
  }
  return Ue && (e.e > v.maxE ? (e.d = null, e.e = NaN) : e.e < v.minE && (e.e = 0, e.d = [0])), e;
}
function Lr(e, n, r) {
  if (!e.isFinite()) return Pg(e);
  var t, a = e.e, o = Yn(e.d), i = o.length;
  return n ? (r && (t = r - i) > 0 ? o = o.charAt(0) + "." + o.slice(1) + _r(t) : i > 1 && (o = o.charAt(0) + "." + o.slice(1)), o = o + (e.e < 0 ? "e" : "e+") + e.e) : a < 0 ? (o = "0." + _r(-a - 1) + o, r && (t = r - i) > 0 && (o += _r(t))) : a >= i ? (o += _r(a + 1 - i), r && (t = r - a - 1) > 0 && (o = o + "." + _r(t))) : ((t = a + 1) < i && (o = o.slice(0, t) + "." + o.slice(t)), r && (t = r - i) > 0 && (a + 1 === i && (o += "."), o += _r(t))), o;
}
function Di(e, n) {
  var r = e[0];
  for (n *= Me; r >= 10; r /= 10) n++;
  return n;
}
function Eo(e, n, r) {
  if (n > O2)
    throw Ue = !0, r && (e.precision = r), Error(bg);
  return Ie(new e(zo), n, 1, !0);
}
function Rr(e, n, r) {
  if (n > Ns) throw Error(bg);
  return Ie(new e(To), n, r, !0);
}
function $g(e) {
  var n = e.length - 1, r = n * Me + 1;
  if (n = e[n], n) {
    for (; n % 10 == 0; n /= 10) r--;
    for (n = e[0]; n >= 10; n /= 10) r++;
  }
  return r;
}
function _r(e) {
  for (var n = ""; e--; ) n += "0";
  return n;
}
function Cg(e, n, r, t) {
  var a, o = new e(1), i = Math.ceil(t / Me + 4);
  for (Ue = !1; ; ) {
    if (r % 2 && (o = o.times(n), _c(o.d, i) && (a = !0)), r = Qn(r / 2), r === 0) {
      r = o.d.length - 1, a && o.d[r] === 0 && ++o.d[r];
      break;
    }
    n = n.times(n), _c(n.d, i);
  }
  return Ue = !0, o;
}
function xc(e) {
  return e.d[e.d.length - 1] & 1;
}
function Sg(e, n, r) {
  for (var t, a, o = new e(n[0]), i = 0; ++i < n.length; ) {
    if (a = new e(n[i]), !a.s) {
      o = a;
      break;
    }
    t = o.cmp(a), (t === r || t === 0 && o.s === r) && (o = a);
  }
  return o;
}
function Rs(e, n) {
  var r, t, a, o, i, l, s, u = 0, d = 0, c = 0, f = e.constructor, v = f.rounding, g = f.precision;
  if (!e.d || !e.d[0] || e.e > 17) return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (n == null ? (Ue = !1, s = g) : s = n, l = new f(0.03125); e.e > -2; )
    e = e.times(l), c += 5;
  for (t = Math.log(An(2, c)) / Math.LN10 * 2 + 5 | 0, s += t, r = o = i = new f(1), f.precision = s; ; ) {
    if (o = Ie(o.times(e), s, 1), r = r.times(++d), l = i.plus(fn(o, r, s, 1)), Yn(l.d).slice(0, s) === Yn(i.d).slice(0, s)) {
      for (a = c; a--; ) i = Ie(i.times(i), s, 1);
      if (n == null)
        if (u < 3 && $a(i.d, s - t, v, u))
          f.precision = s += 10, r = o = l = new f(1), d = 0, u++;
        else return Ie(i, f.precision = g, v, Ue = !0);
      else
        return f.precision = g, i;
    }
    i = l;
  }
}
function at(e, n) {
  var r, t, a, o, i, l, s, u, d, c, f, v = 1, g = 10, h = e, m = h.d, w = h.constructor, $ = w.rounding, y = w.precision;
  if (h.s < 0 || !m || !m[0] || !h.e && m[0] == 1 && m.length == 1) return new w(m && !m[0] ? -1 / 0 : h.s != 1 ? NaN : m ? 0 : h);
  if (n == null ? (Ue = !1, d = y) : d = n, w.precision = d += g, r = Yn(m), t = r.charAt(0), Math.abs(o = h.e) < 15e14) {
    for (; t < 7 && t != 1 || t == 1 && r.charAt(1) > 3; )
      h = h.times(e), r = Yn(h.d), t = r.charAt(0), v++;
    o = h.e, t > 1 ? (h = new w("0." + r), o++) : h = new w(t + "." + r.slice(1));
  } else
    return u = Eo(w, d + 2, y).times(o + ""), h = at(new w(t + "." + r.slice(1)), d - g).plus(u), w.precision = y, n == null ? Ie(h, y, $, Ue = !0) : h;
  for (c = h, s = i = h = fn(h.minus(1), h.plus(1), d, 1), f = Ie(h.times(h), d, 1), a = 3; ; ) {
    if (i = Ie(i.times(f), d, 1), u = s.plus(fn(i, new w(a), d, 1)), Yn(u.d).slice(0, d) === Yn(s.d).slice(0, d))
      if (s = s.times(2), o !== 0 && (s = s.plus(Eo(w, d + 2, y).times(o + ""))), s = fn(s, new w(v), d, 1), n == null)
        if ($a(s.d, d - g, $, l))
          w.precision = d += g, u = i = h = fn(c.minus(1), c.plus(1), d, 1), f = Ie(h.times(h), d, 1), a = l = 1;
        else return Ie(s, w.precision = y, $, Ue = !0);
      else
        return w.precision = y, s;
    s = u, a += 2;
  }
}
function Pg(e) {
  return String(e.s * e.s / 0);
}
function go(e, n) {
  var r, t, a;
  for ((r = n.indexOf(".")) > -1 && (n = n.replace(".", "")), (t = n.search(/e/i)) > 0 ? (r < 0 && (r = t), r += +n.slice(t + 1), n = n.substring(0, t)) : r < 0 && (r = n.length), t = 0; n.charCodeAt(t) === 48; t++) ;
  for (a = n.length; n.charCodeAt(a - 1) === 48; --a) ;
  if (n = n.slice(t, a), n) {
    if (a -= t, e.e = r = r - t - 1, e.d = [], t = (r + 1) % Me, r < 0 && (t += Me), t < a) {
      for (t && e.d.push(+n.slice(0, t)), a -= Me; t < a; ) e.d.push(+n.slice(t, t += Me));
      n = n.slice(t), t = Me - n.length;
    } else t -= a;
    for (; t--; ) n += "0";
    e.d.push(+n), Ue && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function T2(e, n) {
  var r, t, a, o, i, l, s, u, d;
  if (n.indexOf("_") > -1) {
    if (n = n.replace(/(\d)_(?=\d)/g, "$1"), kg.test(n)) return go(e, n);
  } else if (n === "Infinity" || n === "NaN")
    return +n || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (C2.test(n))
    r = 16, n = n.toLowerCase();
  else if ($2.test(n)) r = 2;
  else if (S2.test(n)) r = 8;
  else throw Error(ct + n);
  for (o = n.search(/p/i), o > 0 ? (s = +n.slice(o + 1), n = n.substring(2, o)) : n = n.slice(2), o = n.indexOf("."), i = o >= 0, t = e.constructor, i && (n = n.replace(".", ""), l = n.length, o = l - o, a = Cg(t, new t(r), o, o * 2)), u = mo(n, r, Tr), d = u.length - 1, o = d; u[o] === 0; --o) u.pop();
  return o < 0 ? new t(e.s * 0) : (e.e = Di(u, d), e.d = u, Ue = !1, i && (e = fn(e, a, l * 4)), s && (e = e.times(Math.abs(s) < 54 ? An(2, s) : ot.pow(2, s))), Ue = !0, e);
}
function E2(e, n) {
  var r, t = n.d.length;
  if (t < 3) return n.isZero() ? n : qt(e, 2, n, n);
  r = 1.4 * Math.sqrt(t), r = r > 16 ? 16 : r | 0, n = n.times(1 / Bi(5, r)), n = qt(e, 2, n, n);
  for (var a, o = new e(5), i = new e(16), l = new e(20); r--; )
    a = n.times(n), n = n.times(o.plus(a.times(i.times(a).minus(l))));
  return n;
}
function qt(e, n, r, t, a) {
  var o, i, l, s, u = 1, d = e.precision, c = Math.ceil(d / Me);
  for (Ue = !1, s = r.times(r), l = new e(t); ; ) {
    if (i = fn(l.times(s), new e(n++ * n++), d, 1), l = a ? t.plus(i) : t.minus(i), t = fn(i.times(s), new e(n++ * n++), d, 1), i = l.plus(t), i.d[c] !== void 0) {
      for (o = c; i.d[o] === l.d[o] && o--; ) ;
      if (o == -1) break;
    }
    o = l, l = t, t = i, i = o, u++;
  }
  return Ue = !0, i.d.length = c + 1, i;
}
function Bi(e, n) {
  for (var r = e; --n; ) r *= e;
  return r;
}
function Og(e, n) {
  var r, t = n.s < 0, a = Rr(e, e.precision, 1), o = a.times(0.5);
  if (n = n.abs(), n.lte(o))
    return Wr = t ? 4 : 1, n;
  if (r = n.divToInt(a), r.isZero()) Wr = t ? 3 : 2;
  else {
    if (n = n.minus(r.times(a)), n.lte(o))
      return Wr = xc(r) ? t ? 2 : 3 : t ? 4 : 1, n;
    Wr = xc(r) ? t ? 1 : 4 : t ? 3 : 2;
  }
  return n.minus(a).abs();
}
function dd(e, n, r, t) {
  var a, o, i, l, s, u, d, c, f, v = e.constructor, g = r !== void 0;
  if (g ? (ur(r, 1, mt), t === void 0 ? t = v.rounding : ur(t, 0, 8)) : (r = v.precision, t = v.rounding), !e.isFinite()) d = Pg(e);
  else {
    for (d = Lr(e), i = d.indexOf("."), g ? (a = 2, n == 16 ? r = r * 4 - 3 : n == 8 && (r = r * 3 - 2)) : a = n, i >= 0 && (d = d.replace(".", ""), f = new v(1), f.e = d.length - i, f.d = mo(Lr(f), 10, a), f.e = f.d.length), c = mo(d, 10, a), o = s = c.length; c[--s] == 0; ) c.pop();
    if (!c[0]) d = g ? "0p+0" : "0";
    else {
      if (i < 0 ? o-- : (e = new v(e), e.d = c, e.e = o, e = fn(e, f, r, t, 0, a), c = e.d, o = e.e, u = hg), i = c[r], l = a / 2, u = u || c[r + 1] !== void 0, u = t < 4 ? (i !== void 0 || u) && (t === 0 || t === (e.s < 0 ? 3 : 2)) : i > l || i === l && (t === 4 || u || t === 6 && c[r - 1] & 1 || t === (e.s < 0 ? 8 : 7)), c.length = r, u) for (; ++c[--r] > a - 1; )
        c[r] = 0, r || (++o, c.unshift(1));
      for (s = c.length; !c[s - 1]; --s) ;
      for (i = 0, d = ""; i < s; i++) d += Ms.charAt(c[i]);
      if (g) {
        if (s > 1)
          if (n == 16 || n == 8) {
            for (i = n == 16 ? 4 : 3, --s; s % i; s++) d += "0";
            for (c = mo(d, a, n), s = c.length; !c[s - 1]; --s) ;
            for (i = 1, d = "1."; i < s; i++) d += Ms.charAt(c[i]);
          } else d = d.charAt(0) + "." + d.slice(1);
        d = d + (o < 0 ? "p" : "p+") + o;
      } else if (o < 0) {
        for (; ++o; ) d = "0" + d;
        d = "0." + d;
      } else if (++o > s) for (o -= s; o--; ) d += "0";
      else o < s && (d = d.slice(0, o) + "." + d.slice(o));
    }
    d = (n == 16 ? "0x" : n == 2 ? "0b" : n == 8 ? "0o" : "") + d;
  }
  return e.s < 0 ? "-" + d : d;
}
function _c(e, n) {
  if (e.length > n)
    return e.length = n, !0;
}
function D2(e) {
  return new this(e).abs();
}
function B2(e) {
  return new this(e).acos();
}
function I2(e) {
  return new this(e).acosh();
}
function M2(e, n) {
  return new this(e).plus(n);
}
function A2(e) {
  return new this(e).asin();
}
function N2(e) {
  return new this(e).asinh();
}
function R2(e) {
  return new this(e).atan();
}
function V2(e) {
  return new this(e).atanh();
}
function L2(e, n) {
  e = new this(e), n = new this(n);
  var r, t = this.precision, a = this.rounding, o = t + 4;
  return !e.s || !n.s ? r = new this(NaN) : !e.d && !n.d ? (r = Rr(this, o, 1).times(n.s > 0 ? 0.25 : 0.75), r.s = e.s) : !n.d || e.isZero() ? (r = n.s < 0 ? Rr(this, t, a) : new this(0), r.s = e.s) : !e.d || n.isZero() ? (r = Rr(this, o, 1).times(0.5), r.s = e.s) : n.s < 0 ? (this.precision = o, this.rounding = 1, r = this.atan(fn(e, n, o, 1)), n = Rr(this, o, 1), this.precision = t, this.rounding = a, r = e.s < 0 ? r.minus(n) : r.plus(n)) : r = this.atan(fn(e, n, o, 1)), r;
}
function F2(e) {
  return new this(e).cbrt();
}
function H2(e) {
  return Ie(e = new this(e), e.e + 1, 2);
}
function U2(e, n, r) {
  return new this(e).clamp(n, r);
}
function j2(e) {
  if (!e || typeof e != "object") throw Error(Ei + "Object expected");
  var n, r, t, a = e.defaults === !0, o = [
    "precision",
    1,
    mt,
    "rounding",
    0,
    8,
    "toExpNeg",
    -At,
    0,
    "toExpPos",
    0,
    At,
    "maxE",
    0,
    At,
    "minE",
    -At,
    0,
    "modulo",
    0,
    9
  ];
  for (n = 0; n < o.length; n += 3)
    if (r = o[n], a && (this[r] = As[r]), (t = e[r]) !== void 0)
      if (Qn(t) === t && t >= o[n + 1] && t <= o[n + 2]) this[r] = t;
      else throw Error(ct + r + ": " + t);
  if (r = "crypto", a && (this[r] = As[r]), (t = e[r]) !== void 0)
    if (t === !0 || t === !1 || t === 0 || t === 1)
      if (t)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes)) this[r] = !0;
        else throw Error(yg);
      else this[r] = !1;
    else throw Error(ct + r + ": " + t);
  return this;
}
function Y2(e) {
  return new this(e).cos();
}
function W2(e) {
  return new this(e).cosh();
}
function zg(e) {
  var n, r, t;
  function a(o) {
    var i, l, s, u = this;
    if (!(u instanceof a)) return new a(o);
    if (u.constructor = a, ef(o)) {
      u.s = o.s, Ue ? !o.d || o.e > a.maxE ? (u.e = NaN, u.d = null) : o.e < a.minE ? (u.e = 0, u.d = [0]) : (u.e = o.e, u.d = o.d.slice()) : (u.e = o.e, u.d = o.d ? o.d.slice() : o.d);
      return;
    }
    if (s = typeof o, s === "number") {
      if (o === 0) {
        u.s = 1 / o < 0 ? -1 : 1, u.e = 0, u.d = [0];
        return;
      }
      if (o < 0 ? (o = -o, u.s = -1) : u.s = 1, o === ~~o && o < 1e7) {
        for (i = 0, l = o; l >= 10; l /= 10) i++;
        Ue ? i > a.maxE ? (u.e = NaN, u.d = null) : i < a.minE ? (u.e = 0, u.d = [0]) : (u.e = i, u.d = [o]) : (u.e = i, u.d = [o]);
        return;
      }
      if (o * 0 !== 0) {
        o || (u.s = NaN), u.e = NaN, u.d = null;
        return;
      }
      return go(u, o.toString());
    }
    if (s === "string")
      return (l = o.charCodeAt(0)) === 45 ? (o = o.slice(1), u.s = -1) : (l === 43 && (o = o.slice(1)), u.s = 1), kg.test(o) ? go(u, o) : T2(u, o);
    if (s === "bigint")
      return o < 0 ? (o = -o, u.s = -1) : u.s = 1, go(u, o.toString());
    throw Error(ct + o);
  }
  if (a.prototype = oe, a.ROUND_UP = 0, a.ROUND_DOWN = 1, a.ROUND_CEIL = 2, a.ROUND_FLOOR = 3, a.ROUND_HALF_UP = 4, a.ROUND_HALF_DOWN = 5, a.ROUND_HALF_EVEN = 6, a.ROUND_HALF_CEIL = 7, a.ROUND_HALF_FLOOR = 8, a.EUCLID = 9, a.config = a.set = j2, a.clone = zg, a.isDecimal = ef, a.abs = D2, a.acos = B2, a.acosh = I2, a.add = M2, a.asin = A2, a.asinh = N2, a.atan = R2, a.atanh = V2, a.atan2 = L2, a.cbrt = F2, a.ceil = H2, a.clamp = U2, a.cos = Y2, a.cosh = W2, a.div = K2, a.exp = q2, a.floor = X2, a.hypot = G2, a.ln = Z2, a.log = J2, a.log10 = x2, a.log2 = Q2, a.max = _2, a.min = eP, a.mod = nP, a.mul = rP, a.pow = tP, a.random = aP, a.round = oP, a.sign = iP, a.sin = lP, a.sinh = sP, a.sqrt = uP, a.sub = dP, a.sum = cP, a.tan = fP, a.tanh = vP, a.trunc = pP, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (t = [
      "precision",
      "rounding",
      "toExpNeg",
      "toExpPos",
      "maxE",
      "minE",
      "modulo",
      "crypto"
    ], n = 0; n < t.length; ) e.hasOwnProperty(r = t[n++]) || (e[r] = this[r]);
  return a.config(e), a;
}
function K2(e, n) {
  return new this(e).div(n);
}
function q2(e) {
  return new this(e).exp();
}
function X2(e) {
  return Ie(e = new this(e), e.e + 1, 3);
}
function G2() {
  var e, n, r = new this(0);
  for (Ue = !1, e = 0; e < arguments.length; )
    if (n = new this(arguments[e++]), n.d)
      r.d && (r = r.plus(n.times(n)));
    else {
      if (n.s)
        return Ue = !0, new this(1 / 0);
      r = n;
    }
  return Ue = !0, r.sqrt();
}
function ef(e) {
  return e instanceof ot || e && e.toStringTag === wg || !1;
}
function Z2(e) {
  return new this(e).ln();
}
function J2(e, n) {
  return new this(e).log(n);
}
function Q2(e) {
  return new this(e).log(2);
}
function x2(e) {
  return new this(e).log(10);
}
function _2() {
  return Sg(this, arguments, -1);
}
function eP() {
  return Sg(this, arguments, 1);
}
function nP(e, n) {
  return new this(e).mod(n);
}
function rP(e, n) {
  return new this(e).mul(n);
}
function tP(e, n) {
  return new this(e).pow(n);
}
function aP(e) {
  var n, r, t, a, o = 0, i = new this(1), l = [];
  if (e === void 0 ? e = this.precision : ur(e, 1, mt), t = Math.ceil(e / Me), this.crypto) if (crypto.getRandomValues)
    for (n = crypto.getRandomValues(new Uint32Array(t)); o < t; )
      a = n[o], a >= 429e7 ? n[o] = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0] : l[o++] = a % 1e7;
  else if (crypto.randomBytes) {
    for (n = crypto.randomBytes(t *= 4); o < t; )
      a = n[o] + (n[o + 1] << 8) + (n[o + 2] << 16) + ((n[o + 3] & 127) << 24), a >= 214e7 ? crypto.randomBytes(4).copy(n, o) : (l.push(a % 1e7), o += 4);
    o = t / 4;
  } else throw Error(yg);
  else for (; o < t; ) l[o++] = Math.random() * 1e7 | 0;
  for (t = l[--o], e %= Me, t && e && (a = An(10, Me - e), l[o] = (t / a | 0) * a); l[o] === 0; o--) l.pop();
  if (o < 0)
    r = 0, l = [0];
  else {
    for (r = -1; l[0] === 0; r -= Me) l.shift();
    for (t = 1, a = l[0]; a >= 10; a /= 10) t++;
    t < Me && (r -= Me - t);
  }
  return i.e = r, i.d = l, i;
}
function oP(e) {
  return Ie(e = new this(e), e.e + 1, this.rounding);
}
function iP(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function lP(e) {
  return new this(e).sin();
}
function sP(e) {
  return new this(e).sinh();
}
function uP(e) {
  return new this(e).sqrt();
}
function dP(e, n) {
  return new this(e).sub(n);
}
function cP() {
  var e = 0, n = arguments, r = new this(n[e]);
  for (Ue = !1; r.s && ++e < n.length; ) r = r.plus(n[e]);
  return Ue = !0, Ie(r, this.precision, this.rounding);
}
function fP(e) {
  return new this(e).tan();
}
function vP(e) {
  return new this(e).tanh();
}
function pP(e) {
  return Ie(e = new this(e), e.e + 1, 1);
}
oe[/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")] = oe.toString;
oe[Symbol.toStringTag] = "Decimal";
var ot = oe.constructor = zg(As);
zo = new ot(zo);
To = new ot(To);
var Tg = {
  modelValue: {
    type: Number,
    default: 0
  },
  min: [String, Number],
  max: [String, Number],
  step: {
    type: [String, Number],
    default: 1
  },
  color: String,
  inputWidth: [String, Number],
  inputTextSize: [String, Number],
  buttonSize: [String, Number],
  elevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !0
  },
  decimalLength: [String, Number],
  disabled: Boolean,
  readonly: Boolean,
  disableIncrement: Boolean,
  disableDecrement: Boolean,
  disableInput: Boolean,
  lazyChange: Boolean,
  incrementButton: {
    type: Boolean,
    default: !0
  },
  decrementButton: {
    type: Boolean,
    default: !0
  },
  press: {
    type: Boolean,
    default: !0
  },
  ripple: {
    type: Boolean,
    default: !0
  },
  validateTrigger: {
    type: Array,
    default: () => [
      "onInputChange",
      "onLazyChange",
      "onIncrement",
      "onDecrement"
    ]
  },
  rules: [
    Array,
    Function,
    Object
  ],
  onBeforeChange: V(),
  onChange: V(),
  onIncrement: V(),
  onDecrement: V(),
  "onUpdate:modelValue": V()
}, nf = 100, rf = 600, { name: mP, n: gP, classes: hP } = te("counter"), bP = [
  "inputmode",
  "readonly",
  "disabled"
];
function yP(e, n) {
  const r = Q("var-icon"), t = Q("var-button"), a = Q("var-form-details");
  return b(), k("div", { class: p(e.classes(e.n(), e.n("$--box"))) }, [L("div", Ge({
    class: e.classes(e.n("controller"), e.formatElevation(e.elevation, 2), [e.disabled || e.formDisabled, e.n("--disabled")], [e.errorMessage, e.n("--error")]),
    style: { background: e.color }
  }, e.$attrs), [
    U(t, {
      class: p(e.classes(e.n("decrement-button"), [!e.decrementButton, e.n("--hidden")], [e.disabled || e.formDisabled, e.n("--not-allowed")])),
      style: Z({
        width: e.toSizeUnit(e.buttonSize),
        height: e.toSizeUnit(e.buttonSize)
      }),
      round: "",
      "var-counter-cover": "",
      ripple: e.ripple && e.decrementButton && !e.disabled && !e.formDisabled && !e.readonly && !e.formReadonly && !e.disableDecrement && !e.isMin,
      onClick: e.decrement,
      onTouchstart: e.pressDecrement,
      onTouchend: e.releaseDecrement,
      onTouchcancel: e.releaseDecrement
    }, {
      default: le(() => [U(r, { name: "minus" })]),
      _: 1
    }, 8, [
      "class",
      "style",
      "ripple",
      "onClick",
      "onTouchstart",
      "onTouchend",
      "onTouchcancel"
    ]),
    qe(L("input", {
      "onUpdate:modelValue": n[0] || (n[0] = (o) => e.inputValue = o),
      class: p(e.classes(e.n("input"), [e.disabled || e.formDisabled, e.n("--not-allowed")])),
      style: Z({
        width: e.toSizeUnit(e.inputWidth),
        fontSize: e.toSizeUnit(e.inputTextSize)
      }),
      inputmode: e.toNumber(e.decimalLength) === 0 ? "numeric" : "decimal",
      readonly: e.readonly || e.formReadonly,
      disabled: e.disabled || e.formDisabled || e.disableInput,
      onChange: n[1] || (n[1] = (...o) => e.handleChange && e.handleChange(...o))
    }, null, 46, bP), [[Zv, e.inputValue]]),
    U(t, {
      class: p(e.classes(e.n("increment-button"), [!e.incrementButton, e.n("--hidden")], [e.disabled || e.formDisabled, e.n("--not-allowed")])),
      style: Z({
        width: e.toSizeUnit(e.buttonSize),
        height: e.toSizeUnit(e.buttonSize)
      }),
      round: "",
      "var-counter-cover": "",
      ripple: e.ripple && e.incrementButton && !e.disabled && !e.formDisabled && !e.readonly && !e.formReadonly && !e.disableIncrement && !e.isMax,
      onClick: e.increment,
      onTouchstart: e.pressIncrement,
      onTouchend: e.releaseIncrement,
      onTouchcancel: e.releaseIncrement
    }, {
      default: le(() => [U(r, { name: "plus" })]),
      _: 1
    }, 8, [
      "class",
      "style",
      "ripple",
      "onClick",
      "onTouchstart",
      "onTouchend",
      "onTouchcancel"
    ])
  ], 16), U(a, { "error-message": e.errorMessage }, null, 8, ["error-message"])], 2);
}
var Eg = re({
  name: mP,
  components: {
    VarButton: Jn,
    VarIcon: Je,
    VarFormDetails: Hn
  },
  directives: { Ripple: pn },
  inheritAttrs: !1,
  props: Tg,
  setup(e) {
    const n = O(""), { bindForm: r, form: t } = Kn(), { errorMessage: a, validateWithTrigger: o, validate: i, resetValidation: l } = xn(), { readonly: s, disabled: u } = t ?? {}, d = C(() => {
      const { max: B, modelValue: j } = e;
      return B != null && G(j) >= G(B);
    }), c = C(() => {
      const { min: B, modelValue: j } = e;
      return B != null && G(j) <= G(B);
    });
    let f, v, g, h;
    S(r, {
      reset: $,
      validate: m,
      resetValidation: l
    }), ge(() => e.modelValue, (B) => {
      A(y(String(B))), S(e.onChange, G(B));
    }), A(y(String(e.modelValue)));
    function m() {
      return i(e.rules, e.modelValue);
    }
    function w(B) {
      Ve(() => {
        const { validateTrigger: j, rules: Y, modelValue: q } = e;
        o(j, B, Y, q);
      });
    }
    function $() {
      const { min: B } = e;
      S(e["onUpdate:modelValue"], B != null ? G(B) : 0), l();
    }
    function y(B) {
      const { decimalLength: j, max: Y, min: q } = e;
      let ce = G(B);
      return Y != null && ce > G(Y) && (ce = G(Y)), q != null && ce < G(q) && (ce = G(q)), B = String(ce), j != null && (B = ce.toFixed(G(j))), B;
    }
    function T(B) {
      const { lazyChange: j, onBeforeChange: Y } = e, { value: q } = B.target, ce = y(q);
      j ? S(Y, G(ce), M) : A(ce), w("onInputChange");
    }
    function z() {
      const { disabled: B, readonly: j, disableDecrement: Y, decrementButton: q, lazyChange: ce, step: he, modelValue: de, onDecrement: J, onBeforeChange: ne } = e;
      if (u?.value || s?.value || B || j || Y || !q || c.value) return;
      const pe = y(new ot(G(de)).minus(new ot(G(he))).toString()), ze = G(pe);
      S(J, ze), ce ? S(ne, ze, M) : (A(pe), w("onDecrement"));
    }
    function P() {
      const { disabled: B, readonly: j, disableIncrement: Y, incrementButton: q, lazyChange: ce, step: he, modelValue: de, onIncrement: J, onBeforeChange: ne } = e;
      if (u?.value || s?.value || B || j || Y || !q || d.value) return;
      const pe = y(new ot(G(de)).plus(new ot(G(he))).toString()), ze = G(pe);
      S(J, ze), ce ? S(ne, ze, M) : (A(pe), w("onIncrement"));
    }
    function R() {
      const { press: B, lazyChange: j } = e;
      !B || j || (h = window.setTimeout(() => {
        D();
      }, rf));
    }
    function H() {
      const { press: B, lazyChange: j } = e;
      !B || j || (g = window.setTimeout(() => {
        E();
      }, rf));
    }
    function I() {
      v && clearTimeout(v), h && clearTimeout(h);
    }
    function N() {
      f && clearTimeout(f), g && clearTimeout(g);
    }
    function E() {
      f = window.setTimeout(() => {
        P(), E();
      }, nf);
    }
    function D() {
      v = window.setTimeout(() => {
        z(), D();
      }, nf);
    }
    function A(B) {
      n.value = B;
      const j = G(B);
      S(e["onUpdate:modelValue"], j);
    }
    function M(B) {
      A(y(String(B))), w("onLazyChange");
    }
    return {
      inputValue: n,
      errorMessage: a,
      formDisabled: u,
      formReadonly: s,
      isMax: d,
      isMin: c,
      n: gP,
      classes: hP,
      formatElevation: Tn,
      validate: m,
      reset: $,
      resetValidation: l,
      handleChange: T,
      decrement: z,
      increment: P,
      pressDecrement: R,
      pressIncrement: H,
      releaseDecrement: I,
      releaseIncrement: N,
      toSizeUnit: Te,
      toNumber: G
    };
  }
});
Eg.render = yP;
var Ii = Eg;
se(Ii);
fe(Ii, Tg);
var cN = Ii, Vs = Ii, Dg = {
  current: [Number, String],
  size: {
    type: [Number, String],
    default: 10
  },
  total: {
    type: [Number, String],
    default: 0
  },
  elevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !0
  },
  maxPagerCount: {
    type: Number,
    default: 3
  },
  disabled: Boolean,
  simple: {
    type: Boolean,
    default: !0
  },
  showSizeChanger: {
    type: Boolean,
    default: !0
  },
  showQuickJumper: Boolean,
  sizeOption: {
    type: Array,
    default: () => [
      10,
      20,
      50,
      100
    ]
  },
  showTotal: Function,
  onChange: V(),
  "onUpdate:current": V(),
  "onUpdate:size": V()
}, { name: wP, n: kP, classes: $P } = te("pagination"), CP = ["item-mode", "onClick"];
function SP(e, n) {
  const r = Q("var-icon"), t = Q("var-input"), a = Q("var-menu-option"), o = Q("var-menu-select"), i = _e("ripple");
  return b(), k("ul", { class: p(e.n()) }, [
    qe((b(), k("li", {
      class: p(e.classes(e.n("item"), e.n("prev"), [e.current <= 1 || e.disabled, e.n("item--disabled")], [
        e.simple,
        e.n("item--simple"),
        e.formatElevation(e.elevation, 2)
      ])),
      onClick: n[0] || (n[0] = (l) => e.clickItem("prev"))
    }, [F(e.$slots, "prev", {}, () => [U(r, { name: "chevron-left" })])], 2)), [[i, { disabled: e.current <= 1 || e.disabled }]]),
    e.simple ? (b(), k("li", {
      key: 0,
      class: p(e.classes(e.n("simple"), [e.disabled, e.n("item--disabled")]))
    }, [U(t, {
      modelValue: e.simpleCurrentValue,
      "onUpdate:modelValue": n[1] || (n[1] = (l) => e.simpleCurrentValue = l),
      "var-pagination-cover": "",
      variant: "standard",
      hint: !1,
      disabled: e.disabled,
      onBlur: n[2] || (n[2] = (l) => e.setPage("simple", e.simpleCurrentValue, l)),
      onKeydown: n[3] || (n[3] = kd((l) => e.setPage("simple", e.simpleCurrentValue, l), ["enter"]))
    }, null, 8, ["modelValue", "disabled"]), L("span", null, [Fe(" / " + me(e.pageCount) + " ", 1), L("div", { class: p(e.n("simple-line")) }, null, 2)])], 2)) : (b(!0), k(Be, { key: 1 }, We(e.pageList, (l, s) => qe((b(), k("li", {
      key: s,
      "item-mode": e.getMode(l, s),
      class: p(e.classes(e.n("item"), e.formatElevation(e.elevation, 2), [l === e.current && !e.disabled, e.n("item--active")], [e.isHideEllipsis(l, s), e.n("item--hide")], [e.disabled, e.n("item--disabled")], [l === e.current && e.disabled, e.n("item--disabled--active")])),
      onClick: (u) => e.clickItem(l, s)
    }, [Fe(me(l), 1)], 10, CP)), [[i, { disabled: e.disabled }]])), 128)),
    qe((b(), k("li", {
      class: p(e.classes(e.n("item"), e.n("next"), [e.current >= e.pageCount || e.disabled, e.n("item--disabled")], [
        e.simple,
        e.n("item--simple"),
        e.formatElevation(e.elevation, 2)
      ])),
      onClick: n[4] || (n[4] = (l) => e.clickItem("next"))
    }, [F(e.$slots, "next", {}, () => [U(r, { name: "chevron-right" })])], 2)), [[i, { disabled: e.current >= e.pageCount || e.disabled }]]),
    e.showSizeChanger ? (b(), $e(o, {
      key: 2,
      modelValue: e.size,
      "onUpdate:modelValue": n[5] || (n[5] = (l) => e.size = l),
      placement: "cover-top",
      disabled: e.disabled
    }, {
      options: le(() => [(b(!0), k(Be, null, We(e.sizeOption, (l, s) => (b(), $e(a, {
        key: s,
        value: l,
        onClick: e.clickSize
      }, {
        default: le(() => [Fe(me(l) + me((e.pt ? e.pt : e.t)("paginationItem")) + " / " + me((e.pt ? e.pt : e.t)("paginationPage")), 1)]),
        _: 2
      }, 1032, ["value", "onClick"]))), 128))]),
      default: le(() => [L("li", { class: p(e.classes(e.n("size"), [e.disabled, e.n("item--disabled")])) }, [L("div", { class: p(e.classes(e.n("size--open"), [e.current <= 1 || e.disabled, e.n("size--open--disabled")])) }, [L("span", null, me(e.size) + me((e.pt ? e.pt : e.t)("paginationItem")) + " / " + me((e.pt ? e.pt : e.t)("paginationPage")), 1), U(r, {
        class: p(e.n("size--open-icon")),
        "var-pagination-cover": "",
        name: "menu-down"
      }, null, 8, ["class"])], 2)], 2)]),
      _: 1
    }, 8, ["modelValue", "disabled"])) : X("v-if", !0),
    e.showQuickJumper && !e.simple ? (b(), k("li", {
      key: 3,
      class: p(e.classes(e.n("quickly"), [e.disabled, e.n("item--disabled")]))
    }, [Fe(me((e.pt ? e.pt : e.t)("paginationJump")) + " ", 1), U(t, {
      modelValue: e.quickJumperValue,
      "onUpdate:modelValue": n[6] || (n[6] = (l) => e.quickJumperValue = l),
      disabled: e.disabled,
      hint: !1,
      variant: "standard",
      "var-pagination-cover": "",
      onBlur: n[7] || (n[7] = (l) => e.setPage("quick", e.quickJumperValue, l)),
      onKeydown: n[8] || (n[8] = kd((l) => e.setPage("quick", e.quickJumperValue, l), ["enter"]))
    }, null, 8, ["modelValue", "disabled"])], 2)) : X("v-if", !0),
    e.totalText ? (b(), k("li", {
      key: 4,
      class: p(e.classes(e.n("total"), [e.disabled, e.n("item--disabled")]))
    }, me(e.totalText), 3)) : X("v-if", !0)
  ], 2);
}
var Bg = re({
  name: wP,
  components: {
    VarMenuSelect: Wt,
    VarMenuOption: Ht,
    VarIcon: Je,
    VarInput: Ft
  },
  directives: { Ripple: pn },
  props: Dg,
  setup(e) {
    const n = O(""), r = O("1"), t = O(!1), a = O(!1), o = O(G(e.current) || 1), i = O(G(e.size) || 10), l = O([]), s = C(() => Math.ceil(e.maxPagerCount / 2)), u = C(() => Math.ceil(G(e.total) / G(i.value))), d = C(() => [i.value * (o.value - 1) + 1, Math.min(i.value * o.value, G(e.total))]), c = C(() => e.showTotal ? e.showTotal(G(e.total), d.value) : ""), { t: f } = $r();
    ge([() => e.current, () => e.size], ([y, T]) => {
      o.value = G(y) || 1, i.value = G(T || 10);
    }), ge([
      o,
      i,
      u
    ], ([y, T, z], [P, R]) => {
      let H = [];
      const { maxPagerCount: I, total: N, onChange: E } = e, D = Math.ceil(G(N) / G(R)), A = z - (I - s.value) - 1;
      if (r.value = `${y}`, z - 2 > I) {
        if (P === void 0 || z !== D) for (let M = 2; M < I + 2; M++) H.push(M);
        if (y <= I && y < A) {
          H = [];
          for (let M = 1; M < I + 1; M++) H.push(M + 1);
          t.value = !0, a.value = !1;
        }
        if (y > I && y < A) {
          H = [];
          for (let M = 1; M < I + 1; M++) H.push(y + M - s.value);
          t.value = y === 2 && I === 1, a.value = !1;
        }
        if (y >= A) {
          H = [];
          for (let M = 1; M < I + 1; M++) H.push(z - (I - M) - 1);
          t.value = !1, a.value = !0;
        }
        H = [
          1,
          "...",
          ...H,
          "...",
          z
        ];
      } else for (let M = 1; M <= z; M++) H.push(M);
      l.value = H, P != null && z > 0 && S(E, y, T), S(e["onUpdate:current"], y), S(e["onUpdate:size"], T);
    }, { immediate: !0 });
    function v(y, T) {
      return tr(y) ? !1 : T === 1 ? t.value : a.value;
    }
    function g(y, T) {
      return tr(y) ? "basic" : T === 1 ? "head" : "tail";
    }
    function h(y, T) {
      if (!(y === o.value || e.disabled)) {
        if (y === "...") {
          o.value = T === 1 ? Math.max(o.value - e.maxPagerCount, 1) : Math.min(o.value + e.maxPagerCount, u.value);
          return;
        }
        if (y === "prev") {
          o.value = w(o.value - 1);
          return;
        }
        if (y === "next") {
          o.value = w(o.value + 1);
          return;
        }
        tr(y) && (o.value = y);
      }
    }
    function m() {
      const y = w(o.value);
      r.value = String(y), o.value = y;
    }
    function w(y) {
      return y > u.value ? u.value : y < 1 ? 1 : y;
    }
    function $(y, T, z) {
      z.target.blur();
      const P = w(G(T));
      r.value = String(P), o.value = P, y === "quick" && (n.value = "");
    }
    return {
      current: o,
      size: i,
      pageCount: u,
      pageList: l,
      quickJumperValue: n,
      simpleCurrentValue: r,
      totalText: c,
      pt: f,
      t: mn,
      n: kP,
      classes: $P,
      getMode: g,
      isHideEllipsis: v,
      clickItem: h,
      clickSize: m,
      setPage: $,
      toNumber: G,
      formatElevation: Tn
    };
  }
});
Bg.render = SP;
var Mi = Bg;
se(Mi);
fe(Mi, Dg);
var fN = Mi, Do = Mi, Ig = {
  modelValue: {
    type: [
      String,
      Number,
      Boolean,
      Object,
      Array
    ],
    default: !1
  },
  checkedValue: {
    type: [
      String,
      Number,
      Boolean,
      Object,
      Array
    ],
    default: !0
  },
  uncheckedValue: {
    type: [
      String,
      Number,
      Boolean,
      Object,
      Array
    ],
    default: !1
  },
  disabled: Boolean,
  readonly: Boolean,
  checkedColor: String,
  uncheckedColor: String,
  tabindex: String,
  iconSize: [String, Number],
  ripple: {
    type: Boolean,
    default: !0
  },
  validateTrigger: {
    type: Array,
    default: () => ["onChange"]
  },
  rules: [
    Array,
    Function,
    Object
  ],
  onClick: V(),
  onChange: V(),
  "onUpdate:modelValue": V()
}, Mg = /* @__PURE__ */ Symbol("RADIO_GROUP_BIND_RADIO_KEY");
function PP() {
  const { bindChildren: e, childProviders: n, length: r } = Bn(Mg);
  return {
    length: r,
    radios: n,
    bindRadios: e
  };
}
function OP() {
  const { bindParent: e, parentProvider: n, index: r } = Dn(Mg);
  return {
    index: r,
    radioGroup: n,
    bindRadioGroup: e
  };
}
var zP = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: TP, n: EP, classes: DP } = te("radio"), BP = [
  "aria-checked",
  "aria-disabled",
  "tabindex"
];
function IP(e, n) {
  const r = Q("var-icon"), t = Q("var-hover-overlay"), a = Q("var-form-details"), o = _e("ripple"), i = _e("hover");
  return b(), k("div", { class: p(e.n("wrap")) }, [L("div", Ge({
    ref: "radio",
    role: "radio",
    class: e.n(),
    "aria-checked": e.checked,
    "aria-disabled": e.formDisabled || e.disabled
  }, e.$attrs, {
    tabindex: e.tabIndex,
    onClick: n[1] || (n[1] = (...l) => e.handleClick && e.handleClick(...l)),
    onFocus: n[2] || (n[2] = (l) => e.isFocusing = !0),
    onBlur: n[3] || (n[3] = (l) => e.isFocusing = !1)
  }), [qe((b(), k("div", {
    class: p(e.classes(e.n("action"), [
      e.checked,
      e.n("--checked"),
      e.n("--unchecked")
    ], [e.errorMessage || e.radioGroupErrorMessage, e.n("--error")], [e.formDisabled || e.disabled, e.n("--disabled")])),
    style: Z({ color: e.checked ? e.checkedColor : e.uncheckedColor })
  }, [e.checked ? (b(), k("span", {
    key: 0,
    class: p(e.n("icon")),
    style: Z({ fontSize: e.toSizeUnit(e.iconSize) })
  }, [F(e.$slots, "checked-icon", {}, () => [U(r, { name: "radio-marked" })])], 6)) : (b(), k("span", {
    key: 1,
    class: p(e.n("icon")),
    style: Z({ fontSize: e.toSizeUnit(e.iconSize) })
  }, [F(e.$slots, "unchecked-icon", {}, () => [U(r, { name: "radio-blank" })])], 6)), U(t, {
    hovering: !e.disabled && !e.formDisabled && e.hovering,
    focusing: !e.disabled && !e.formDisabled && e.isFocusing
  }, null, 8, ["hovering", "focusing"])], 6)), [[o, { disabled: e.formReadonly || e.readonly || e.formDisabled || e.disabled || !e.ripple }], [
    i,
    e.handleHovering,
    "desktop"
  ]]), e.$slots.default ? (b(), k("div", {
    key: 0,
    class: p(e.classes(e.n("text"), [e.errorMessage || e.radioGroupErrorMessage, e.n("--error")], [e.formDisabled || e.disabled, e.n("--disabled")])),
    onClick: n[0] || (n[0] = (...l) => e.handleTextClick && e.handleTextClick(...l))
  }, [F(e.$slots, "default", { checked: e.checked })], 2)) : X("v-if", !0)], 16, BP), U(a, { "error-message": e.errorMessage }, null, 8, ["error-message"])], 2);
}
var Ag = re({
  name: TP,
  directives: {
    Ripple: pn,
    Hover: Wn
  },
  components: {
    VarIcon: Je,
    VarFormDetails: Hn,
    VarHoverOverlay: Zn
  },
  inheritAttrs: !1,
  props: Ig,
  setup(e) {
    const n = O(), r = O(!1), t = wn(e, "modelValue"), a = C(() => t.value === e.checkedValue), { radioGroup: o, bindRadioGroup: i } = OP(), { hovering: l, handleHovering: s } = sr(), { form: u, bindForm: d } = Kn(), c = C(() => {
      const E = u?.disabled.value || e.disabled, D = a.value, A = o?.hasChecked.value;
      if (e.tabindex != null) return e.tabindex;
      if (!E)
        return o && A && !D ? "-1" : "0";
    }), { errorMessage: f, validateWithTrigger: v, validate: g, resetValidation: h } = xn(), m = {
      sync: R,
      validate: I,
      resetValidation: h,
      reset: H,
      isFocusing: C(() => r.value),
      move() {
        n.value.focus(), n.value.click();
      },
      moveable() {
        return !u?.disabled.value && !e.disabled && !u?.readonly.value && !e.readonly;
      }
    };
    S(i, m), S(d, m), xe(() => window, "keydown", w), xe(() => window, "keyup", $);
    function w(E) {
      if (!r.value) return;
      const { key: D } = E;
      (D === "Enter" || D === " ") && Ze(E), D === "Enter" && n.value.click();
    }
    function $(E) {
      r.value && E.key === " " && (Ze(E), n.value.click());
    }
    function y(E) {
      Ve(() => {
        const { validateTrigger: D, rules: A, modelValue: M } = e;
        v(D, E, A, M);
      });
    }
    function T(E) {
      return zP(this, null, function* () {
        const { checkedValue: D, onChange: A } = e;
        o && t.value === D || (t.value = E, o?.onToggle(D), yield Ve(), S(A, E), y("onChange"));
      });
    }
    function z(E) {
      const { disabled: D, readonly: A, uncheckedValue: M, checkedValue: B, onClick: j } = e;
      u?.disabled.value || D || (S(j, E), !(u?.readonly.value || A) && T(a.value ? M : B));
    }
    function P() {
      n.value.focus();
    }
    function R(E) {
      const { checkedValue: D, uncheckedValue: A } = e, M = E === D;
      return t.value = M ? D : A, M;
    }
    function H() {
      t.value = e.uncheckedValue, h();
    }
    function I() {
      return g(e.rules, e.modelValue);
    }
    function N(E) {
      const { uncheckedValue: D, checkedValue: A } = e;
      [D, A].includes(E) || (E = a.value ? D : A), T(E);
    }
    return {
      radio: n,
      isFocusing: r,
      checked: a,
      errorMessage: f,
      radioGroupErrorMessage: o?.errorMessage,
      formDisabled: u?.disabled,
      formReadonly: u?.readonly,
      hovering: l,
      tabIndex: c,
      handleHovering: s,
      n: EP,
      classes: DP,
      handleClick: z,
      handleTextClick: P,
      toSizeUnit: Te,
      toggle: N,
      reset: H,
      validate: I,
      resetValidation: h
    };
  }
});
Ag.render = IP;
var Ai = Ag;
se(Ai);
fe(Ai, Ig);
var vN = Ai, Ca = Ai, { n: MP, classes: AP } = te("data-table"), NP = ["colspan", "rowspan"], RP = ["disabled"];
function VP(e, n) {
  const r = Q("var-checkbox"), t = Q("var-radio"), a = Q("var-icon"), o = Q("maybe-v-node");
  return b(), k("td", Ge({
    class: e.classes(e.n("cell"), e.n("body-cell"), [e.isSelectionColumn(e.cell.column), e.n("selection-cell")], [e.isExpandColumn(e.cell.column), e.n("expand-cell")], [e.cell.column.fixed, e.n("fixed-cell")], [e.shouldRenderLeftFixedShadow(e.cell.columnIndex), e.n("fixed-cell--shadow-right")], [e.shouldRenderRightFixedShadow(e.cell.columnIndex), e.n("fixed-cell--shadow-left")]),
    style: e.style
  }, e.getCellProps(e.bodyRow, e.cell.column), {
    colspan: e.cell.colSpan,
    rowspan: e.cell.rowSpan
  }), [e.isSelectionColumn(e.cell.column) && e.isMultipleSelectionColumn(e.cell.column) ? (b(), $e(r, {
    key: 0,
    "var-data-table-cover": "",
    "model-value": e.isRowKeySelected(e.bodyRow.key),
    indeterminate: e.isRowKeyIndeterminate(e.bodyRow.key),
    disabled: !e.isSelectionColumnSelectable(e.cell.column) || !e.isRowSelectable(e.bodyRow.row, e.bodyRow.rowIndex, e.cell.column),
    tabindex: "-1",
    "onUpdate:modelValue": n[0] || (n[0] = (i) => e.toggleRowSelection(e.bodyRow, i))
  }, null, 8, [
    "model-value",
    "indeterminate",
    "disabled"
  ])) : e.isSelectionColumn(e.cell.column) ? (b(), $e(t, {
    key: 1,
    "var-data-table-cover": "",
    "model-value": e.isRowKeySelected(e.bodyRow.key),
    disabled: !e.isSelectionColumnSelectable(e.cell.column) || !e.isRowSelectable(e.bodyRow.row, e.bodyRow.rowIndex, e.cell.column),
    tabindex: "-1",
    "onUpdate:modelValue": n[1] || (n[1] = (i) => e.toggleRowSelection(e.bodyRow, i))
  }, null, 8, ["model-value", "disabled"])) : e.isExpandColumn(e.cell.column) ? (b(), k("button", {
    key: 2,
    type: "button",
    tabindex: "-1",
    class: p(e.classes(e.n("expand-trigger"), [e.bodyRow.expanded, e.n("expand-trigger--expanded")])),
    disabled: !e.isRowExpandable(e.bodyRow, e.cell.column),
    onClick: n[2] || (n[2] = (i) => e.toggleRowExpanded(e.bodyRow))
  }, [U(a, {
    "var-data-table-cover": "",
    name: e.bodyRow.expanded ? "chevron-down" : "chevron-right"
  }, null, 8, ["name"])], 10, RP)) : e.tree && e.cell.treeLevel != null ? (b(), k("div", {
    key: 3,
    class: p(e.n("tree-cell")),
    style: Z(e.treeStyle)
  }, [e.cell.treeExpandable ? (b(), k("button", {
    key: 0,
    type: "button",
    tabindex: "-1",
    class: p(e.classes(e.n("tree-trigger"), [e.cell.treeExpanded, e.n("tree-trigger--expanded")])),
    onClick: n[3] || (n[3] = (i) => e.toggleTreeRowExpanded(e.bodyRow))
  }, [U(a, {
    "var-data-table-cover": "",
    name: e.cell.treeExpanded ? "chevron-down" : "chevron-right"
  }, null, 8, ["name"])], 2)) : (b(), k("span", {
    key: 1,
    class: p(e.n("tree-indent"))
  }, null, 2)), U(o, {
    is: e.renderCell(e.bodyRow, e.cell.column),
    tag: "div"
  }, null, 8, ["is"])], 6)) : (b(), $e(o, {
    key: 4,
    is: e.renderCell(e.bodyRow, e.cell.column),
    tag: "div"
  }, null, 8, ["is"]))], 16, NP);
}
var Ng = re({
  name: "DataTableBodyCell",
  components: {
    MaybeVNode: ir,
    VarCheckbox: dt,
    VarIcon: Je,
    VarRadio: Ca
  },
  props: {
    bodyRow: {
      type: Object,
      required: !0
    },
    cell: {
      type: Object,
      required: !0
    },
    style: {
      type: Object,
      required: !0
    },
    tree: {
      type: Boolean,
      required: !0
    },
    isSelectionColumn: {
      type: Function,
      required: !0
    },
    isExpandColumn: {
      type: Function,
      required: !0
    },
    isMultipleSelectionColumn: {
      type: Function,
      required: !0
    },
    isSelectionColumnSelectable: {
      type: Function,
      required: !0
    },
    isRowSelectable: {
      type: Function,
      required: !0
    },
    isRowKeySelected: {
      type: Function,
      required: !0
    },
    isRowKeyIndeterminate: {
      type: Function,
      required: !0
    },
    isRowExpandable: {
      type: Function,
      required: !0
    },
    shouldRenderLeftFixedShadow: {
      type: Function,
      required: !0
    },
    shouldRenderRightFixedShadow: {
      type: Function,
      required: !0
    },
    toggleRowSelection: {
      type: Function,
      required: !0
    },
    toggleRowExpanded: {
      type: Function,
      required: !0
    },
    toggleTreeRowExpanded: {
      type: Function,
      required: !0
    },
    renderCell: {
      type: Function,
      required: !0
    },
    getCellProps: {
      type: Function,
      required: !0
    }
  },
  setup(e) {
    const n = C(() => {
      var r;
      return { paddingInlineStart: `${((r = e.cell.treeLevel) != null ? r : 0) * 20}px` };
    });
    return {
      n: MP,
      classes: AP,
      treeStyle: n
    };
  }
});
Ng.render = VP;
var LP = Ng, { n: FP, classes: HP } = te("data-table"), UP = ["colspan", "rowspan"];
function jP(e, n) {
  const r = Q("var-checkbox"), t = Q("maybe-v-node"), a = Q("var-icon");
  return b(), k("th", {
    class: p(e.classes(e.n("cell"), e.n("header-cell"), [e.isSelectionColumn(e.headerCell.column), e.n("selection-cell")], [e.isExpandColumn(e.headerCell.column), e.n("expand-cell")], [e.headerCell.fixed, e.n("fixed-cell")], [e.shouldRenderLeftFixedShadow(e.headerCell.endLeafColumnIndex), e.n("fixed-cell--shadow-right")], [e.shouldRenderRightFixedShadow(e.headerCell.startLeafColumnIndex), e.n("fixed-cell--shadow-left")])),
    style: Z(e.style),
    colspan: e.headerCell.colSpan,
    rowspan: e.headerCell.rowSpan
  }, [e.isSelectionColumn(e.headerCell.column) && e.isMultipleSelectionColumn(e.headerCell.column) ? (b(), $e(r, {
    key: 0,
    "var-data-table-cover": "",
    "model-value": e.allCurrentRowsSelected,
    indeterminate: e.someCurrentRowsSelected,
    disabled: !e.isSelectionColumnSelectable(e.headerCell.column) || !e.hasSelectableRows,
    tabindex: "-1",
    "onUpdate:modelValue": e.toggleCurrentSelectableRows
  }, null, 8, [
    "model-value",
    "indeterminate",
    "disabled",
    "onUpdate:modelValue"
  ])) : e.isColumnSortable(e.headerCell.column) ? (b(), k("button", {
    key: 1,
    type: "button",
    class: p(e.classes(e.n("sort-trigger"), e.n(`sort-trigger--align-${e.headerAlign}`), [e.columnSorterOrder, e.n("sort-trigger--active")])),
    style: Z(e.sortTriggerStyle),
    onClick: n[0] || (n[0] = (o) => e.toggleColumnSorter(e.headerCell.column.key))
  }, [L("span", { class: p(e.n("sort-trigger-text")) }, [U(t, { is: e.renderHeaderTitle() }, null, 8, ["is"])], 2), L("span", {
    class: p(e.n("sort-trigger-icon")),
    "aria-hidden": "true"
  }, [U(a, {
    name: "chevron-up",
    size: 18,
    "var-data-table-cover": "",
    class: p(e.classes(e.n("sort-trigger-icon-up"), [e.columnSorterOrder === "asc", e.n("sort-trigger-icon--active")]))
  }, null, 8, ["class"]), U(a, {
    name: "chevron-down",
    size: 18,
    "var-data-table-cover": "",
    class: p(e.classes(e.n("sort-trigger-icon-down"), [e.columnSorterOrder === "desc", e.n("sort-trigger-icon--active")]))
  }, null, 8, ["class"])], 2)], 6)) : (b(), $e(t, {
    key: 2,
    is: e.renderHeaderTitle()
  }, null, 8, ["is"])), e.isColumnResizable(e.headerCell.column) && e.headerCell.colSpan == null && !e.isLastHeaderColumn(e.headerCell.startLeafColumnIndex) ? (b(), k("button", {
    key: 3,
    type: "button",
    tabindex: "-1",
    class: p(e.n("resize-trigger")),
    onClick: n[1] || (n[1] = Nn(() => {
    }, ["stop"])),
    onMousedown: n[2] || (n[2] = (o) => e.startColumnResize(o, e.headerCell))
  }, null, 34)) : X("v-if", !0)], 14, UP);
}
var Rg = re({
  name: "DataTableHeaderCell",
  components: {
    MaybeVNode: ir,
    VarCheckbox: dt,
    VarIcon: Je
  },
  props: {
    headerCell: {
      type: Object,
      required: !0
    },
    style: {
      type: Object,
      required: !0
    },
    allCurrentRowsSelected: {
      type: Boolean,
      required: !0
    },
    someCurrentRowsSelected: {
      type: Boolean,
      required: !0
    },
    hasSelectableRows: {
      type: Boolean,
      required: !0
    },
    isSelectionColumn: {
      type: Function,
      required: !0
    },
    isExpandColumn: {
      type: Function,
      required: !0
    },
    isMultipleSelectionColumn: {
      type: Function,
      required: !0
    },
    isSelectionColumnSelectable: {
      type: Function,
      required: !0
    },
    isColumnSortable: {
      type: Function,
      required: !0
    },
    getColumnSorterOrder: {
      type: Function,
      required: !0
    },
    toggleColumnSorter: {
      type: Function,
      required: !0
    },
    isColumnResizable: {
      type: Function,
      required: !0
    },
    isLastHeaderColumn: {
      type: Function,
      required: !0
    },
    shouldRenderLeftFixedShadow: {
      type: Function,
      required: !0
    },
    shouldRenderRightFixedShadow: {
      type: Function,
      required: !0
    },
    toggleCurrentSelectableRows: {
      type: Function,
      required: !0
    },
    startColumnResize: {
      type: Function,
      required: !0
    }
  },
  setup(e) {
    const n = C(() => {
      if (e.isColumnSortable(e.headerCell.column))
        return e.getColumnSorterOrder(e.headerCell.column.key);
    }), r = C(() => {
      var o, i;
      return (i = (o = e.headerCell.column.titleAlign) != null ? o : e.headerCell.column.align) != null ? i : "left";
    }), t = C(() => e.headerCell.colSpan != null && e.headerCell.colSpan > 1 ? {} : {
      position: "absolute",
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    });
    function a() {
      const { column: o } = e.headerCell;
      return e.isSelectionColumn(o) || e.isExpandColumn(o) ? "" : or(o.title);
    }
    return {
      n: FP,
      classes: HP,
      columnSorterOrder: n,
      renderHeaderTitle: a,
      headerAlign: r,
      sortTriggerStyle: t
    };
  }
});
Rg.render = jP;
var YP = Rg, Vg = {
  data: {
    type: Array,
    default: () => []
  },
  columns: {
    type: Array,
    default: () => []
  },
  rowKey: {
    type: [
      String,
      Number,
      Function
    ],
    default: "id"
  },
  rowProps: { type: [Object, Function] },
  rowClass: { type: [
    String,
    Array,
    Object,
    Function
  ] },
  summary: { type: Function },
  loading: Boolean,
  pagination: {
    type: [Boolean, Object],
    default: !0
  },
  remote: Boolean,
  page: {
    type: Number,
    default: 1
  },
  pageSize: {
    type: Number,
    default: 10
  },
  total: Number,
  maxHeight: [Number, String],
  scrollX: [Number, String],
  sorters: {
    type: Array,
    default: () => []
  },
  sortMode: {
    type: String,
    default: "single"
  },
  tree: Boolean,
  surface: String,
  cascade: {
    type: Boolean,
    default: !0
  },
  childrenKey: {
    type: String,
    default: "children"
  },
  plain: Boolean,
  checkedRowKeys: {
    type: Array,
    default: () => []
  },
  expandedRowKeys: {
    type: Array,
    default: () => []
  },
  expandedTreeRowKeys: {
    type: Array,
    default: () => []
  },
  elevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !0
  },
  cellBordered: Boolean,
  bordered: Boolean,
  tableLayout: {
    type: String,
    default: "auto"
  },
  size: {
    type: String,
    default: "normal"
  },
  "onUpdate:checkedRowKeys": V(),
  "onUpdate:expandedRowKeys": V(),
  "onUpdate:expandedTreeRowKeys": V(),
  "onUpdate:page": V(),
  "onUpdate:pageSize": V(),
  "onUpdate:sorters": V()
};
function Lg(e, n) {
  const r = ua(e, () => Array(n).fill(!1));
  return {
    rawMatrix: r,
    isCovered: (t, a) => r[t][a],
    cover: (t, a, o, i) => {
      ua(o, (l) => {
        ua(i, (s) => {
          l === 0 && s === 0 || (r[t + l][a + s] = !0);
        });
      });
    }
  };
}
function Sa(e, n, r) {
  const t = e == null ? 1 : _l(or(e, r));
  return t <= 0 ? 0 : hn(t, 1, n);
}
var WP = Object.defineProperty, KP = Object.defineProperties, qP = Object.getOwnPropertyDescriptors, tf = Object.getOwnPropertySymbols, XP = Object.prototype.hasOwnProperty, GP = Object.prototype.propertyIsEnumerable, af = (e, n, r) => n in e ? WP(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, ZP = (e, n) => {
  for (var r in n || (n = {})) XP.call(n, r) && af(e, r, n[r]);
  if (tf)
    for (var r of tf(n)) GP.call(n, r) && af(e, r, n[r]);
  return e;
}, JP = (e, n) => KP(e, qP(n));
function QP({ columns: e, sourceRows: n, tree: r, collapsedTreeRowKeys: t, expandedRowKeySet: a, firstTreeColumnIndex: o, getRowKey: i, getTreeChildren: l }) {
  const s = C(() => r() ? v(n(), !0) : f(n())), u = C(() => r() ? v(n(), !1) : s.value), d = C(() => {
    const g = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map();
    for (const w of s.value)
      g.set(w.key, w), h.set(w.row, w), w.parentKey != null && m.set(w.key, w.parentKey);
    return {
      rowByKey: g,
      rowByObject: h,
      parentKeyByChild: m
    };
  }), c = C(() => {
    const g = e(), h = u.value.length, m = g.length, w = Lg(h, m);
    return u.value.map(($, y) => {
      const T = [];
      return g.forEach((z, P) => {
        var R, H;
        if (w.isCovered(y, P)) return;
        const I = {
          row: $.row,
          rowIndex: $.rowIndex,
          column: z
        }, N = m - P, E = h - y, D = Sa(z.colSpan, N, I), A = Sa(z.rowSpan, E, I);
        if (D === 0 || A === 0) return;
        w.cover(y, P, A, D);
        const M = P === o.value;
        T.push({
          key: `${(H = (R = z.key) != null ? R : z.type) != null ? H : P}-${y}-${P}`,
          columnIndex: P,
          column: z,
          treeLevel: M ? $.level : void 0,
          treeExpandable: M ? $.expandable : void 0,
          treeExpanded: M ? $.treeExpanded : void 0,
          colSpan: D > 1 ? D : void 0,
          rowSpan: A > 1 ? A : void 0
        });
      }), JP(ZP({}, $), {
        expanded: a.value.has($.key),
        cells: T
      });
    });
  });
  function f(g) {
    return g.map((h, m) => ({
      key: i(h, m),
      row: h,
      rowIndex: m,
      level: 0,
      expandable: !1,
      treeExpanded: !0
    }));
  }
  function v(g, h) {
    const m = [];
    let w = 0;
    function $(y, T, z, P) {
      for (const R of y) {
        const H = w;
        w += 1;
        const I = i(R, H), N = l(R), E = r() && N.length > 0, D = !E || !t.value.has(I);
        (h || P) && m.push({
          key: I,
          row: R,
          rowIndex: H,
          level: T,
          parentKey: z,
          expandable: E,
          treeExpanded: D
        }), $(N, T + 1, I, P && D);
      }
    }
    return $(g, 0, void 0, !0), m;
  }
  return {
    allFlatRows: s,
    visibleFlatRows: u,
    treeRowMeta: d,
    bodyRows: c
  };
}
function xP({ columns: e, resolvedColumnWidths: n }) {
  const r = C(() => d("left")), t = C(() => d("right")), a = C(() => l("left")), o = C(() => l("right"));
  function i(c, f) {
    var v, g;
    return c === "left" ? {
      left: `${(v = a.value[f]) != null ? v : 0}px`,
      position: "sticky",
      zIndex: 2
    } : c === "right" ? {
      right: `${(g = o.value[f]) != null ? g : 0}px`,
      position: "sticky",
      zIndex: 2
    } : {};
  }
  function l(c) {
    const f = e(), v = n(), g = Array(f.length).fill(void 0);
    let h = 0;
    if (c === "left") {
      for (let m = 0; m < f.length; m += 1)
        f[m].fixed === "left" && (g[m] = h, h += v[m]);
      return g;
    }
    for (let m = f.length - 1; m >= 0; m -= 1)
      f[m].fixed === "right" && (g[m] = h, h += v[m]);
    return g;
  }
  function s(c) {
    return r.value === c;
  }
  function u(c) {
    return t.value === c;
  }
  function d(c) {
    const f = e();
    if (c === "left") {
      for (let v = f.length - 1; v >= 0; v -= 1) if (f[v].fixed === "left") return v;
      return -1;
    }
    for (let v = 0; v < f.length; v += 1) if (f[v].fixed === "right") return v;
    return -1;
  }
  return {
    getFixedStyle: i,
    isFirstRightFixedColumn: u,
    isLastLeftFixedColumn: s,
    leftFixedOffsets: a,
    rightFixedOffsets: o
  };
}
var _P = Object.defineProperty, e4 = Object.defineProperties, n4 = Object.getOwnPropertyDescriptors, of = Object.getOwnPropertySymbols, r4 = Object.prototype.hasOwnProperty, t4 = Object.prototype.propertyIsEnumerable, lf = (e, n, r) => n in e ? _P(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, a4 = (e, n) => {
  for (var r in n || (n = {})) r4.call(n, r) && lf(e, r, n[r]);
  if (of)
    for (var r of of(n)) t4.call(n, r) && lf(e, r, n[r]);
  return e;
}, o4 = (e, n) => e4(e, n4(n)), i4 = 52;
function l4({ columns: e, isSelectionColumn: n, isExpandColumn: r }) {
  const t = O({});
  let a;
  const o = C(() => e().map((w, $) => {
    var y;
    return (y = f(w, $)) != null ? y : 0;
  })), i = C(() => e().some((w, $) => f(w, $) != null)), l = C(() => o.value.reduce((w, $) => w + $, 0));
  ge(e, () => {
    const w = new Set(e().map((y, T) => v(y, T))), $ = {};
    Object.entries(t.value).forEach(([y, T]) => {
      w.has(y) && ($[y] = T);
    }), t.value = $;
  }, { immediate: !0 }), Pt(() => {
    a?.();
  });
  function s(w) {
    return w.resizable === !0;
  }
  function u(w, $) {
    const y = {}, T = c(w, $);
    if (T != null)
      return y.width = Te(T), y.minWidth = Te(T), y.maxWidth = Te(T), y;
    const z = f(w, $);
    z != null && (y.width = Te(z));
    const P = g(w);
    P != null ? y.minWidth = Te(P) : z != null && (y.minWidth = Te(z));
    const R = h(w);
    return R != null && (y.maxWidth = Te(R)), y;
  }
  function d(w, $) {
    var y;
    if (!s($.column)) return;
    w.preventDefault(), w.stopPropagation();
    const T = (y = w.currentTarget) == null ? void 0 : y.closest("th");
    if (!T) return;
    a?.();
    const z = w.clientX, P = T.getBoundingClientRect().width, R = v($.column, $.startLeafColumnIndex);
    document.addEventListener("mousemove", H), document.addEventListener("mouseup", I), a = N;
    function H(E) {
      const D = m($.column, P + E.clientX - z);
      t.value = o4(a4({}, t.value), { [R]: D });
    }
    function I() {
      N();
    }
    function N() {
      document.removeEventListener("mousemove", H), document.removeEventListener("mouseup", I), a = void 0;
    }
  }
  function c(w, $) {
    return t.value[v(w, $)];
  }
  function f(w, $) {
    var y;
    const T = c(w, $);
    if (T != null) return T;
    const z = (y = w.width) != null ? y : n(w) || r(w) ? i4 : void 0;
    if (z != null) return m(w, vn(z));
    const P = g(w);
    if (P != null) return P;
  }
  function v(w, $) {
    var y, T;
    return `${(T = (y = w.key) != null ? y : w.type) != null ? T : "column"}-${$}`;
  }
  function g(w) {
    if (w.minWidth == null) return;
    const $ = vn(w.minWidth), y = h(w);
    return y == null ? $ : Math.min($, y);
  }
  function h(w) {
    if (w.maxWidth != null)
      return vn(w.maxWidth);
  }
  function m(w, $) {
    var y, T;
    const z = (y = g(w)) != null ? y : 0, P = (T = h(w)) != null ? T : Number.POSITIVE_INFINITY;
    return hn($, z, P);
  }
  return {
    hasResolvedColumnWidth: i,
    resolvedColumnWidths: o,
    totalResolvedColumnWidth: l,
    getColStyle: u,
    isColumnResizable: s,
    startColumnResize: d
  };
}
function s4(e = []) {
  const n = O(), r = O(0), t = O(0);
  ge(e, a, {
    immediate: !0,
    flush: "post"
  }), Yu(n, a), kr(a);
  function a() {
    Ve(o);
  }
  function o() {
    n.value && i(n.value);
  }
  function i(s) {
    r.value = s.scrollLeft, t.value = Math.max(s.scrollWidth - s.clientWidth, 0);
  }
  function l(s) {
    i(s.currentTarget);
  }
  return {
    container: n,
    scrollLeft: r,
    maxScrollDistance: t,
    handleContainerScroll: l,
    syncContainerScroll: o
  };
}
function u4({ columns: e, expandedRowKeys: n, isExpandColumn: r }) {
  const t = C(() => new Set(n.value)), a = C(() => e().find(r));
  function o(s, u) {
    return u?.expandable ? u.expandable({
      row: s.row,
      rowIndex: s.rowIndex
    }) : !0;
  }
  function i(s) {
    const u = a.value;
    if (!u || !o(s, u)) return;
    const d = new Set(n.value);
    d.has(s.key) ? d.delete(s.key) : d.add(s.key), n.value = [...d];
  }
  function l(s) {
    const u = a.value;
    if (u)
      return u.renderExpand({
        row: s.row,
        rowIndex: s.rowIndex
      });
  }
  return {
    expandedRowKeySet: t,
    isRowExpandable: o,
    toggleRowExpanded: i,
    renderExpandedRow: l
  };
}
function d4({ columns: e, sourceRows: n, summary: r }) {
  return { footRows: C(() => {
    const t = r();
    if (!t) return [];
    const a = t({ data: n() }), o = qr(a), i = e(), l = Lg(o.length, i.length);
    return o.map((s, u) => i.flatMap((d, c) => {
      var f, v;
      if (l.isCovered(u, c)) return [];
      const g = (v = (f = d.key) != null ? f : d.type) != null ? v : String(c), h = s[g], m = i.length - c, w = o.length - u, $ = Sa(h?.colSpan, m), y = Sa(h?.rowSpan, w);
      return $ === 0 || y === 0 ? [] : (l.cover(u, c, y, $), [{
        key: `${u}-${g}`,
        columnIndex: c,
        column: d,
        value: h?.value,
        colSpan: $ > 1 ? $ : void 0,
        rowSpan: y > 1 ? y : void 0
      }]);
    }));
  }) };
}
function c4({ columns: e }) {
  const n = C(() => a(e())), r = C(() => {
    const s = e(), u = [], d = i(s);
    let c = 0;
    f(s, 0);
    function f(h, m) {
      u[m] || (u[m] = []);
      const w = u[m], $ = c, y = $ + a(h).length - 1;
      let T = $, z = 0;
      return h.forEach((P, R) => {
        if (t(P)) {
          z += v(w, P, m, R);
          return;
        }
        const H = g(w, P, m, y, T);
        H > 1 && (T = c - 1 + H), z += H;
      }), z;
    }
    function v(h, m, w, $) {
      const y = c, T = f(m.children, w + 1), z = c - 1;
      return T === 0 ? 0 : (h.push({
        key: o(m, w, $),
        column: m,
        colSpan: T,
        startLeafColumnIndex: y,
        endLeafColumnIndex: z,
        fixed: l(n.value.slice(y, z + 1))
      }), T);
    }
    function g(h, m, w, $, y) {
      if (c < y)
        return c += 1, 0;
      const T = c, z = $ - T + 1, P = Sa(m.titleColSpan, z);
      return c += 1, P === 0 ? 0 : (h.push({
        key: o(m, w, T),
        column: m,
        colSpan: P > 1 ? P : void 0,
        rowSpan: d - w > 1 ? d - w : void 0,
        startLeafColumnIndex: T,
        endLeafColumnIndex: T + P - 1,
        fixed: l(n.value.slice(T, T + P))
      }), P);
    }
    return u;
  });
  function t(s) {
    return "children" in s && Ke(s.children) && s.children.length > 0;
  }
  function a(s) {
    return s.flatMap((u) => t(u) ? a(u.children) : [u]);
  }
  function o(s, u, d) {
    var c, f;
    return `${(f = (c = s.key) != null ? c : s.type) != null ? f : "group"}-header-${u}-${d}`;
  }
  function i(s) {
    return s.length ? Math.max(...s.map((u) => t(u) ? 1 + i(u.children) : 1)) : 0;
  }
  function l(s) {
    if (s.length) {
      if (s.every((u) => u.fixed === "left")) return "left";
      if (s.every((u) => u.fixed === "right")) return "right";
    }
  }
  return {
    normalizedColumns: n,
    headerRows: r,
    isGroupColumn: t
  };
}
var f4 = Object.defineProperty, v4 = Object.defineProperties, p4 = Object.getOwnPropertyDescriptors, sf = Object.getOwnPropertySymbols, m4 = Object.prototype.hasOwnProperty, g4 = Object.prototype.propertyIsEnumerable, uf = (e, n, r) => n in e ? f4(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, jl = (e, n) => {
  for (var r in n || (n = {})) m4.call(n, r) && uf(e, r, n[r]);
  if (sf)
    for (var r of sf(n)) g4.call(n, r) && uf(e, r, n[r]);
  return e;
}, df = (e, n) => v4(e, p4(n)), cf = {
  simple: !1,
  elevation: !0,
  disabled: !1,
  showSizeChanger: !1,
  showQuickJumper: !1,
  maxPagerCount: 5,
  sizeOption: [
    10,
    20,
    50,
    100
  ],
  showTotal: void 0
};
function h4({ pagination: e, remote: n, loading: r, plain: t, page: a, pageSize: o, total: i, data: l, onUpdatePage: s }) {
  const u = C(() => {
    var h;
    const m = e();
    return Ba(m) ? df(jl({}, cf), {
      elevation: t() ? 1 : !0,
      disabled: r()
    }) : df(jl(jl({}, cf), m), {
      elevation: (h = m.elevation) != null ? h : t() ? 1 : !0,
      disabled: r() || m.disabled === !0
    });
  }), d = C(() => {
    var h;
    return e() === !1 ? l().length : n() ? (h = i()) != null ? h : 0 : l().length;
  }), c = C(() => e() !== !1 && d.value > 0), f = C(() => c.value ? hn(Math.ceil(d.value / o()), 1, Number.MAX_SAFE_INTEGER) : 1), v = C(() => c.value ? hn(a(), 1, f.value) : 1), g = C(() => {
    if (!c.value || n()) return l();
    const h = (v.value - 1) * o();
    return l().slice(h, h + o());
  });
  return ge([
    e,
    n,
    i,
    a,
    v
  ], ([h, m, w, $, y]) => {
    h === !1 || m && w == null || $ === y || S(s?.(), y);
  }, { immediate: !0 }), {
    paginationProps: u,
    paginationTotal: d,
    showPagination: c,
    normalizedPage: v,
    pagedData: g
  };
}
var b4 = Object.defineProperty, y4 = Object.defineProperties, w4 = Object.getOwnPropertyDescriptors, ff = Object.getOwnPropertySymbols, k4 = Object.prototype.hasOwnProperty, $4 = Object.prototype.propertyIsEnumerable, vf = (e, n, r) => n in e ? b4(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, pf = (e, n) => {
  for (var r in n || (n = {})) k4.call(n, r) && vf(e, r, n[r]);
  if (ff)
    for (var r of ff(n)) $4.call(n, r) && vf(e, r, n[r]);
  return e;
}, mf = (e, n) => y4(e, w4(n));
function C4({ columns: e, tree: n, cascade: r, pagedData: t, allFlatRows: a, treeRowMeta: o, checkedRowKeys: i, isSelectionColumn: l, getTreeChildren: s }) {
  const u = C(() => e().find(l)), d = C(() => n() && r() && !!u.value && m(u.value)), c = C(() => new Set(i.value)), f = C(() => {
    const E = /* @__PURE__ */ new Map(), D = u.value;
    if (!D) return E;
    for (const M of t()) A(M);
    function A(M) {
      const B = o().rowByObject.get(M);
      if (!B) return {
        checked: !1,
        indeterminate: !1,
        selectable: !1
      };
      const j = s(M).map(A), Y = $(M, B.rowIndex, D), q = c.value.has(B.key);
      if (!d.value || j.length === 0) {
        const ne = {
          checked: q,
          indeterminate: !1
        };
        return E.set(B.key, ne), mf(pf({}, ne), { selectable: Y });
      }
      const ce = j.filter((ne) => ne.selectable), he = ce.length > 0 ? ce.every((ne) => ne.checked) : q, de = ce.some((ne) => ne.checked || ne.indeterminate), J = {
        checked: Y ? he : !1,
        indeterminate: ce.length > 0 && !he && de
      };
      return E.set(B.key, J), mf(pf({}, J), { selectable: Y || ce.length > 0 });
    }
    return E;
  }), v = C(() => {
    const E = u.value;
    return E ? a().filter((D) => $(D.row, D.rowIndex, E)) : [];
  }), g = C(() => v.value.length > 0 && v.value.every((E) => T(E.key))), h = C(() => v.value.some((E) => T(E.key) || z(E.key)) && !g.value);
  function m(E) {
    return E.multiple !== !1;
  }
  function w(E) {
    return E.selectable !== !1;
  }
  function $(E, D, A) {
    return !A || A.selectable == null || A.selectable === !0 ? !0 : A.selectable === !1 ? !1 : A.selectable({
      row: E,
      rowIndex: D
    });
  }
  function y(E) {
    i.value = E;
  }
  function T(E) {
    var D, A;
    return (A = (D = f.value.get(E)) == null ? void 0 : D.checked) != null ? A : c.value.has(E);
  }
  function z(E) {
    var D, A;
    return (A = (D = f.value.get(E)) == null ? void 0 : D.indeterminate) != null ? A : !1;
  }
  function P(E, D) {
    const A = u.value;
    if (!A || !w(A) || !$(E.row, E.rowIndex, A)) return;
    if (!m(A)) {
      y(D ? [E.key] : i.value.filter((B) => B !== E.key));
      return;
    }
    const M = new Set(i.value);
    if (d.value) {
      for (const B of H(E.row)) D ? M.add(B) : M.delete(B);
      N(M, E.key);
    } else D ? M.add(E.key) : M.delete(E.key);
    y([...M]);
  }
  function R(E) {
    const D = u.value;
    if (!D || !w(D) || !m(D)) return;
    const A = new Set(i.value);
    for (const M of v.value) E ? A.add(M.key) : A.delete(M.key);
    y([...A]);
  }
  function H(E) {
    const D = u.value, A = [];
    if (!D) return A;
    function M(B) {
      const j = o().rowByObject.get(B);
      if (j) {
        $(B, j.rowIndex, D) && A.push(j.key);
        for (const Y of s(B)) M(Y);
      }
    }
    return M(E), A;
  }
  function I(E, D) {
    const A = u.value, M = o().rowByObject.get(E);
    if (!A || !M) return !1;
    const B = $(E, M.rowIndex, A), j = s(E);
    return j.length ? B && j.every((Y) => I(Y, D)) : B ? D.has(M.key) : !0;
  }
  function N(E, D) {
    let A = o().parentKeyByChild.get(D);
    for (; A != null; ) {
      const M = o().rowByKey.get(A);
      if (!M) break;
      I(M.row, E) ? E.add(A) : E.delete(A), A = o().parentKeyByChild.get(A);
    }
  }
  return {
    currentSelectableRows: v,
    allCurrentRowsSelected: g,
    someCurrentRowsSelected: h,
    isMultipleSelectionColumn: m,
    isSelectionColumnSelectable: w,
    isRowSelectable: $,
    isRowKeySelected: T,
    isRowKeyIndeterminate: z,
    toggleRowSelection: P,
    toggleCurrentSelectableRows: R
  };
}
var S4 = Object.defineProperty, P4 = Object.defineProperties, O4 = Object.getOwnPropertyDescriptors, gf = Object.getOwnPropertySymbols, z4 = Object.prototype.hasOwnProperty, T4 = Object.prototype.propertyIsEnumerable, hf = (e, n, r) => n in e ? S4(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, E4 = (e, n) => {
  for (var r in n || (n = {})) z4.call(n, r) && hf(e, r, n[r]);
  if (gf)
    for (var r of gf(n)) T4.call(n, r) && hf(e, r, n[r]);
  return e;
}, D4 = (e, n) => P4(e, O4(n));
function B4({ sorters: e, sortMode: n, onUpdateSorters: r }) {
  const t = C(() => e());
  function a(l) {
    var s;
    return l.type == null && !((s = l.children) != null && s.length) && l.sorter === !0;
  }
  function o(l) {
    var s;
    return (s = t.value.find((u) => u.key === l)) == null ? void 0 : s.order;
  }
  function i(l) {
    const s = o(l);
    if (n() === "single") {
      S(r(), s == null ? [{
        key: l,
        order: "asc"
      }] : s === "asc" ? [{
        key: l,
        order: "desc"
      }] : []);
      return;
    }
    if (s == null) {
      S(r(), [...t.value, {
        key: l,
        order: "asc"
      }]);
      return;
    }
    if (s === "asc") {
      S(r(), t.value.map((u) => u.key !== l ? u : D4(E4({}, u), { order: "desc" })));
      return;
    }
    S(r(), t.value.filter((u) => u.key !== l));
  }
  return {
    activeSorters: t,
    isColumnSortable: a,
    getColumnSorterOrder: o,
    toggleColumnSorter: i
  };
}
function I4({ tree: e, data: n, expandedTreeRowKeys: r, getRowKey: t, getTreeChildren: a }) {
  const o = C(() => new Set(r.value)), i = C(() => {
    if (!e()) return /* @__PURE__ */ new Set();
    const d = u(n()), c = /* @__PURE__ */ new Set();
    for (const f of d) o.value.has(f) || c.add(f);
    return c;
  });
  ge([n, e], () => {
    s();
  }, { immediate: !0 });
  function l(d) {
    if (!e() || !d.expandable) return;
    const c = new Set(r.value);
    c.has(d.key) ? c.delete(d.key) : c.add(d.key), r.value = [...c];
  }
  function s() {
    if (!e()) {
      r.value = [];
      return;
    }
    const d = u(n());
    r.value = r.value.filter((c) => d.has(c));
  }
  function u(d) {
    const c = /* @__PURE__ */ new Set();
    let f = 0;
    function v(g) {
      for (const h of g) {
        const m = f;
        f += 1;
        const w = a(h);
        w.length > 0 && c.add(t(h, m)), v(w);
      }
    }
    return v(d), c;
  }
  return {
    collapsedTreeRowKeys: i,
    expandedTreeRowKeySet: o,
    toggleTreeRowExpanded: l
  };
}
var M4 = Object.defineProperty, A4 = Object.defineProperties, N4 = Object.getOwnPropertyDescriptors, bf = Object.getOwnPropertySymbols, R4 = Object.prototype.hasOwnProperty, V4 = Object.prototype.propertyIsEnumerable, yf = (e, n, r) => n in e ? M4(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, wf = (e, n) => {
  for (var r in n || (n = {})) R4.call(n, r) && yf(e, r, n[r]);
  if (bf)
    for (var r of bf(n)) V4.call(n, r) && yf(e, r, n[r]);
  return e;
}, kf = (e, n) => A4(e, N4(n)), { name: L4, n: F4, classes: H4 } = te("data-table"), U4 = { key: 0 }, j4 = ["colspan"], Y4 = { key: 1 }, W4 = ["colspan", "rowspan"];
function K4(e, n) {
  const r = Q("data-table-header-cell"), t = Q("data-table-body-cell"), a = Q("maybe-v-node"), o = Q("var-pagination"), i = Q("var-loading");
  return b(), k("div", { class: p(e.classes(e.n(), [!e.plain, e.formatElevation(e.elevation, 1)], e.n("$--box"), [e.surface === "low", e.n("--surface-low")], [e.bordered, e.n("--bordered")], [e.cellBordered, e.n("--cell-bordered")], [e.plain, e.n("--plain")], [e.showPagination, e.n("--with-footer")], e.n(`--${e.size}`))) }, [U(i, { loading: e.loading }, Or({
    default: le(() => [L("div", {
      ref: "container",
      class: p(e.classes(e.n("container"), e.n("$--scrollbar"))),
      style: Z(e.containerStyle),
      onScroll: n[0] || (n[0] = (...l) => e.handleContainerScroll && e.handleContainerScroll(...l))
    }, [e.columns.length ? (b(), k("table", {
      key: 0,
      class: p(e.n("table")),
      style: Z(e.tableStyle)
    }, [
      L("colgroup", null, [(b(!0), k(Be, null, We(e.columns, (l, s) => {
        var u, d;
        return b(), k("col", {
          key: (d = (u = l.key) != null ? u : l.type) != null ? d : s,
          style: Z(e.getColStyle(l, s))
        }, null, 4);
      }), 128))]),
      L("thead", null, [(b(!0), k(Be, null, We(e.headerRows, (l, s) => (b(), k("tr", {
        key: s,
        class: p(e.n("header-row"))
      }, [(b(!0), k(Be, null, We(l, (u) => (b(), $e(r, {
        key: u.key,
        "header-cell": u,
        style: Z(e.getHeaderCellStyle(u)),
        "all-current-rows-selected": e.allCurrentRowsSelected,
        "some-current-rows-selected": e.someCurrentRowsSelected,
        "has-selectable-rows": !!e.currentSelectableRows.length,
        "is-selection-column": e.isSelectionColumn,
        "is-expand-column": e.isExpandColumn,
        "is-multiple-selection-column": e.isMultipleSelectionColumn,
        "is-selection-column-selectable": e.isSelectionColumnSelectable,
        "is-column-sortable": e.isColumnSortable,
        "get-column-sorter-order": e.getColumnSorterOrder,
        "is-column-resizable": e.isColumnResizable,
        "is-last-header-column": e.isLastHeaderColumn,
        "should-render-left-fixed-shadow": e.shouldRenderLeftFixedShadow,
        "should-render-right-fixed-shadow": e.shouldRenderRightFixedShadow,
        "toggle-column-sorter": e.toggleColumnSorter,
        "toggle-current-selectable-rows": e.toggleCurrentSelectableRows,
        "start-column-resize": e.startColumnResize
      }, null, 8, [
        "header-cell",
        "style",
        "all-current-rows-selected",
        "some-current-rows-selected",
        "has-selectable-rows",
        "is-selection-column",
        "is-expand-column",
        "is-multiple-selection-column",
        "is-selection-column-selectable",
        "is-column-sortable",
        "get-column-sorter-order",
        "is-column-resizable",
        "is-last-header-column",
        "should-render-left-fixed-shadow",
        "should-render-right-fixed-shadow",
        "toggle-column-sorter",
        "toggle-current-selectable-rows",
        "start-column-resize"
      ]))), 128))], 2))), 128))]),
      e.bodyRows.length ? (b(), k("tbody", U4, [(b(!0), k(Be, null, We(e.bodyRows, (l) => (b(), k(Be, { key: l.key }, [L("tr", Ge({ class: e.classes(e.n("row"), e.getRowClass(l)) }, { ref_for: !0 }, e.getRowProps(l)), [(b(!0), k(Be, null, We(l.cells, (s) => (b(), $e(t, {
        key: s.key,
        "body-row": l,
        cell: s,
        style: Z(e.getBodyCellStyle(s)),
        tree: e.tree,
        "is-selection-column": e.isSelectionColumn,
        "is-expand-column": e.isExpandColumn,
        "is-multiple-selection-column": e.isMultipleSelectionColumn,
        "is-selection-column-selectable": e.isSelectionColumnSelectable,
        "is-row-selectable": e.isRowSelectable,
        "is-row-key-selected": e.isRowKeySelected,
        "is-row-key-indeterminate": e.isRowKeyIndeterminate,
        "is-row-expandable": e.isRowExpandable,
        "should-render-left-fixed-shadow": e.shouldRenderLeftFixedShadow,
        "should-render-right-fixed-shadow": e.shouldRenderRightFixedShadow,
        "toggle-row-selection": e.toggleRowSelection,
        "toggle-row-expanded": e.toggleRowExpanded,
        "toggle-tree-row-expanded": e.toggleTreeRowExpanded,
        "render-cell": e.renderCell,
        "get-cell-props": e.getCellProps
      }, null, 8, [
        "body-row",
        "cell",
        "style",
        "tree",
        "is-selection-column",
        "is-expand-column",
        "is-multiple-selection-column",
        "is-selection-column-selectable",
        "is-row-selectable",
        "is-row-key-selected",
        "is-row-key-indeterminate",
        "is-row-expandable",
        "should-render-left-fixed-shadow",
        "should-render-right-fixed-shadow",
        "toggle-row-selection",
        "toggle-row-expanded",
        "toggle-tree-row-expanded",
        "render-cell",
        "get-cell-props"
      ]))), 128))], 16), l.expanded ? (b(), k("tr", {
        key: 0,
        class: p(e.n("expanded-row"))
      }, [L("td", {
        class: p(e.classes(e.n("cell"), e.n("body-cell"), e.n("expanded-cell"))),
        colspan: e.columns.length
      }, [L("div", { class: p(e.n("expanded-content")) }, [U(a, {
        is: e.renderExpandedRow(l),
        tag: "div"
      }, null, 8, ["is"])], 2)], 10, j4)], 2)) : X("v-if", !0)], 64))), 128))])) : X("v-if", !0),
      e.footRows.length ? (b(), k("tfoot", Y4, [(b(!0), k(Be, null, We(e.footRows, (l, s) => (b(), k("tr", {
        key: s,
        class: p(e.n("summary-row"))
      }, [(b(!0), k(Be, null, We(l, (u) => (b(), k("td", {
        key: u.key,
        class: p(e.classes(e.n("cell"), e.n("summary-cell"), [u.column.fixed, e.n("fixed-cell")], [e.shouldRenderLeftFixedShadow(u.columnIndex), e.n("fixed-cell--shadow-right")], [e.shouldRenderRightFixedShadow(u.columnIndex), e.n("fixed-cell--shadow-left")])),
        style: Z(e.getBodyCellStyle(u)),
        colspan: u.colSpan,
        rowspan: u.rowSpan
      }, [U(a, {
        is: u.value,
        tag: "div"
      }, null, 8, ["is"])], 14, W4))), 128))], 2))), 128))])) : X("v-if", !0)
    ], 6)) : X("v-if", !0), e.bodyRows.length ? X("v-if", !0) : (b(), k("div", {
      key: 1,
      class: p(e.n("empty"))
    }, [F(e.$slots, "empty", {}, () => [Fe(me((e.pt ? e.pt : e.t)("dataTableEmptyText")), 1)])], 2))], 38), e.showPagination ? (b(), k("div", {
      key: 0,
      class: p(e.n("footer"))
    }, [F(e.$slots, "footer-prefix"), U(o, {
      "var-data-table-cover": "",
      current: e.normalizedPage,
      size: e.pageSize,
      total: e.paginationTotal,
      simple: e.paginationProps.simple,
      elevation: e.paginationProps.elevation,
      disabled: e.paginationProps.disabled,
      "show-size-changer": e.paginationProps.showSizeChanger,
      "show-quick-jumper": e.paginationProps.showQuickJumper,
      "max-pager-count": e.paginationProps.maxPagerCount,
      "size-option": e.paginationProps.sizeOption,
      "show-total": e.paginationProps.showTotal,
      onChange: e.handlePaginationChange
    }, null, 8, [
      "current",
      "size",
      "total",
      "simple",
      "elevation",
      "disabled",
      "show-size-changer",
      "show-quick-jumper",
      "max-pager-count",
      "size-option",
      "show-total",
      "onChange"
    ])], 2)) : X("v-if", !0)]),
    _: 2
  }, [e.$slots["loading-description"] ? {
    name: "description",
    fn: le(() => [F(e.$slots, "loading-description")]),
    key: "0"
  } : void 0]), 1032, ["loading"])], 2);
}
var Fg = re({
  name: L4,
  components: {
    DataTableBodyCell: LP,
    DataTableHeaderCell: YP,
    VarLoading: Ct,
    VarPagination: Do,
    MaybeVNode: ir
  },
  props: Vg,
  setup(e) {
    const { t: n } = $r(), r = wn(e, "checkedRowKeys"), t = wn(e, "expandedRowKeys"), a = wn(e, "expandedTreeRowKeys"), o = wn(e, "page"), i = wn(e, "pageSize"), { collapsedTreeRowKeys: l, toggleTreeRowExpanded: s } = I4({
      tree: () => e.tree,
      data: () => e.data,
      expandedTreeRowKeys: a,
      getRowKey: x,
      getTreeChildren: ue
    }), { normalizedColumns: u, headerRows: d } = c4({ columns: () => e.columns }), { hasResolvedColumnWidth: c, resolvedColumnWidths: f, totalResolvedColumnWidth: v, getColStyle: g, isColumnResizable: h, startColumnResize: m } = l4({
      columns: () => u.value,
      isSelectionColumn: be,
      isExpandColumn: Ae
    }), w = C(() => {
      const ie = {};
      return e.maxHeight != null && (ie.maxHeight = Te(e.maxHeight), ie.overflow = "auto"), ie.overflowX = "auto", ie;
    }), $ = C(() => {
      const ie = {
        width: "100%",
        tableLayout: c.value ? "fixed" : e.tableLayout
      };
      return e.scrollX != null && (ie.minWidth = Te(e.scrollX)), ie;
    }), { getFixedStyle: y, isFirstRightFixedColumn: T, isLastLeftFixedColumn: z } = xP({
      columns: () => u.value,
      resolvedColumnWidths: () => f.value
    }), { getColumnSorterOrder: P, isColumnSortable: R, toggleColumnSorter: H } = B4({
      sorters: () => e.sorters,
      sortMode: () => e.sortMode,
      onUpdateSorters: () => e["onUpdate:sorters"]
    }), { paginationProps: I, paginationTotal: N, showPagination: E, normalizedPage: D, pagedData: A } = h4({
      pagination: () => e.pagination,
      remote: () => e.remote,
      loading: () => e.loading,
      plain: () => e.plain,
      page: () => o.value,
      pageSize: () => i.value,
      total: () => e.total,
      data: () => e.data,
      onUpdatePage: () => (ie) => {
        o.value = ie;
      }
    }), M = C(() => u.value.findIndex((ie) => !be(ie) && !Ae(ie))), { expandedRowKeySet: B, isRowExpandable: j, toggleRowExpanded: Y, renderExpandedRow: q } = u4({
      columns: () => u.value,
      expandedRowKeys: t,
      isExpandColumn: Ae
    }), { allFlatRows: ce, treeRowMeta: he, bodyRows: de } = QP({
      collapsedTreeRowKeys: l,
      expandedRowKeySet: B,
      firstTreeColumnIndex: M,
      getRowKey: x,
      getTreeChildren: ue,
      columns: () => u.value,
      sourceRows: () => A.value,
      tree: () => e.tree
    }), { footRows: J } = d4({
      columns: () => u.value,
      sourceRows: () => A.value,
      summary: () => e.summary
    }), { container: ne, scrollLeft: pe, maxScrollDistance: ze, handleContainerScroll: W } = s4([
      u,
      de,
      J,
      v,
      () => e.scrollX
    ]), { currentSelectableRows: ae, allCurrentRowsSelected: Ee, someCurrentRowsSelected: je, isMultipleSelectionColumn: nn, isSelectionColumnSelectable: Xe, isRowSelectable: en, isRowKeySelected: tn, isRowKeyIndeterminate: ke, toggleRowSelection: _, toggleCurrentSelectableRows: ve } = C4({
      checkedRowKeys: r,
      isSelectionColumn: be,
      getTreeChildren: ue,
      columns: () => u.value,
      tree: () => e.tree,
      cascade: () => e.cascade,
      pagedData: () => A.value,
      allFlatRows: () => ce.value,
      treeRowMeta: () => he.value
    });
    function x(ie, Ce) {
      var Ye;
      return Un(e.rowKey) ? e.rowKey({
        row: ie,
        rowIndex: Ce
      }) : (Ye = ie[e.rowKey]) != null ? Ye : Ce;
    }
    function ue(ie) {
      const Ce = ie[e.childrenKey];
      return Ke(Ce) ? Ce : [];
    }
    function be(ie) {
      return ie.type === "selection";
    }
    function Ae(ie) {
      return ie.type === "expand";
    }
    function sn(ie, Ce) {
      if (!(be(Ce) || Ae(Ce)))
        return Ce.render ? Ce.render({
          row: ie.row,
          rowIndex: ie.rowIndex
        }) : ie.row[Ce.key];
    }
    function ln(ie) {
      if (e.rowProps)
        return or(e.rowProps, {
          row: ie.row,
          rowIndex: ie.rowIndex
        });
    }
    function In(ie) {
      if (e.rowClass)
        return or(e.rowClass, {
          row: ie.row,
          rowIndex: ie.rowIndex
        });
    }
    function Cr(ie, Ce) {
      if (Ce.cellProps)
        return or(Ce.cellProps, {
          row: ie.row,
          rowIndex: ie.rowIndex
        });
    }
    function mr(ie) {
      return ie ?? "left";
    }
    function dr(ie) {
      return ie === u.value.length - 1;
    }
    function _n(ie) {
      return pe.value > 1 && z(ie);
    }
    function Re(ie) {
      return pe.value < ze.value - 1 && T(ie);
    }
    function un(ie) {
      var Ce;
      return kf(wf({ textAlign: mr((Ce = ie.column.titleAlign) != null ? Ce : ie.column.align) }, y(ie.fixed, ie.startLeafColumnIndex)), { zIndex: ie.fixed ? 3 : 2 });
    }
    function ee(ie) {
      return kf(wf({ textAlign: mr(ie.column.align) }, y(ie.column.fixed, ie.columnIndex)), { zIndex: ie.column.fixed ? 1 : void 0 });
    }
    function we(ie, Ce) {
      o.value = ie, i.value = Ce;
    }
    return {
      pt: n,
      t: mn,
      container: ne,
      expandedRowKeys: t,
      containerStyle: w,
      paginationProps: I,
      paginationTotal: N,
      showPagination: E,
      normalizedPage: D,
      pageSize: i,
      tableStyle: $,
      columns: u,
      currentSelectableRows: ae,
      allCurrentRowsSelected: Ee,
      someCurrentRowsSelected: je,
      headerRows: d,
      bodyRows: de,
      footRows: J,
      isColumnResizable: h,
      getRowProps: ln,
      getRowClass: In,
      getCellProps: Cr,
      isSelectionColumn: be,
      isExpandColumn: Ae,
      isColumnSortable: R,
      isMultipleSelectionColumn: nn,
      isSelectionColumnSelectable: Xe,
      getColumnSorterOrder: P,
      isRowExpandable: j,
      isRowKeyIndeterminate: ke,
      isRowKeySelected: tn,
      isRowSelectable: en,
      shouldRenderLeftFixedShadow: _n,
      shouldRenderRightFixedShadow: Re,
      toggleColumnSorter: H,
      toggleCurrentSelectableRows: ve,
      toggleRowExpanded: Y,
      toggleTreeRowExpanded: s,
      toggleRowSelection: _,
      renderCell: sn,
      renderExpandedRow: q,
      getColStyle: g,
      getHeaderCellStyle: un,
      getBodyCellStyle: ee,
      handlePaginationChange: we,
      handleContainerScroll: W,
      isLastHeaderColumn: dr,
      startColumnResize: m,
      n: F4,
      classes: H4,
      formatElevation: Tn,
      toSizeUnit: Te
    };
  }
});
Fg.render = K4;
var Ni = Fg;
se(Ni);
fe(Ni, Vg);
var pN = Ni, Ls = Ni, Le = Uu({
  Year: "year",
  Month: "month",
  Date: "date"
}), Qe = Uu({
  Year: Le.Year,
  Month: Le.Month,
  Day: "day"
}), la = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12"
], sa = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6"
], Ln = {
  Year: "YYYY",
  Month: "YYYY-MM",
  Day: "YYYY-MM-DD"
}, Kr = Uu({
  Prev: "prev",
  Next: "next"
}), q4 = Object.defineProperty, $f = Object.getOwnPropertySymbols, X4 = Object.prototype.hasOwnProperty, G4 = Object.prototype.propertyIsEnumerable, Cf = (e, n, r) => n in e ? q4(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, Z4 = (e, n) => {
  for (var r in n || (n = {})) X4.call(n, r) && Cf(e, r, n[r]);
  if ($f)
    for (var r of $f(n)) G4.call(n, r) && Cf(e, r, n[r]);
  return e;
}, er = Ha(), eo = {
  Prev: -1,
  Current: 0,
  Next: 1
}, { n: no } = te("day-picker"), { n: Sf } = te("date-picker");
function J4(e, n) {
  const r = Q("var-button");
  return b(), k("div", { class: p(e.n()) }, [L("div", { class: p(e.n("content")) }, [U(bn, { name: `${e.nDate()}${e.reverse ? "-reverse" : ""}-translatex` }, {
    default: le(() => [(b(), k("div", { key: e.panelKey }, [L("ul", { class: p(e.n("head")) }, [(b(!0), k(Be, null, We(e.sortWeekList, (t) => (b(), k("li", { key: t }, me(e.getDayAbbr(t)), 1))), 128))], 2), L("ul", { class: p(e.n("body")) }, [(b(!0), k(Be, null, We(e.days, (t, a) => (b(), k("li", { key: a }, [U(r, Ge({
      type: "primary",
      "var-day-picker-cover": "",
      round: "",
      elevation: e.panelProps.buttonElevation
    }, { ref_for: !0 }, Z4({}, e.buttonProps(t)), { onClick: (o) => e.selectDay(t) }), {
      default: le(() => [Fe(me(t.day), 1)]),
      _: 2
    }, 1040, ["elevation", "onClick"])]))), 128))], 2)]))]),
    _: 1
  }, 8, ["name"])], 2)], 2);
}
var Hg = re({
  name: "DayPickerPanel",
  components: { VarButton: Jn },
  props: {
    selection: {
      type: Object,
      required: !0
    },
    preview: {
      type: Object,
      required: !0
    },
    current: {
      type: String,
      required: !0
    },
    panelProps: {
      type: Object,
      required: !0
    }
  },
  emits: ["choose-day"],
  setup(e, { emit: n }) {
    const [, , r] = e.current.split("-"), t = O([]), a = O(!1), o = O(0), { t: i } = $r(), l = C(() => e.selection.selectedYear === e.preview.previewYear && e.selection.selectedMonth === e.preview.previewMonth), s = C(() => {
      const P = sa.findIndex((R) => R === e.panelProps.firstDayOfWeek);
      return P === -1 || P === 0 ? [...sa] : [...sa.slice(P), ...sa.slice(0, P)];
    });
    function u(P) {
      var R, H;
      return (H = (R = (i || mn)("datePickerWeekDict")) == null ? void 0 : R[P].abbr) != null ? H : "";
    }
    function d(P, R) {
      return {
        dateValue: P.format(Ln.Day),
        day: P.date(),
        monthOffset: R
      };
    }
    function c() {
      const { preview: { previewMonth: P, previewYear: R } } = e, H = er(`${R}-${P}-01`), I = H.endOf(Qe.Month), N = H.daysInMonth(), E = Math.max(0, s.value.findIndex((M) => M === `${H.day()}`)), D = 42 - E - N, A = [];
      for (let M = E; M > 0; M--) A.push(d(H.subtract(M, Qe.Day), eo.Prev));
      for (let M = 1; M <= N; M++) A.push(d(H.date(M), eo.Current));
      for (let M = 1; M <= D; M++) A.push(d(I.add(M, Qe.Day), eo.Next));
      t.value = A;
    }
    function f(P) {
      const { min: R, max: H } = e.panelProps, I = H ? er(P).isSameOrBefore(er(H), Qe.Day) : !0, N = R ? er(P).isSameOrAfter(er(R), Qe.Day) : !0;
      return I && N;
    }
    function v() {
      const { selectedYear: P, selectedMonth: R, selectedDay: H } = e.selection;
      return P && R && H ? `${P}-${R}-${H}` : void 0;
    }
    function g(P) {
      const R = v();
      return R ? er(P).isSame(er(R), Qe.Day) : !1;
    }
    function h(P) {
      const { selection: { selectedDays: R, selectedRangeDays: H }, panelProps: { range: I } } = e;
      if (!I) return R.includes(P);
      if (!H.length) return !1;
      if (H.length === 1) return er(P).isSame(er(H[0]), Qe.Day);
      const N = er(P).isSameOrBefore(er(H[1]), Qe.Day), E = er(P).isSameOrAfter(er(H[0]), Qe.Day);
      return N && E;
    }
    function m(P) {
      const { allowedDates: R } = e.panelProps;
      return !f(P) || (R ? !R(P) : !1);
    }
    function w(P, R, H) {
      const { multiple: I, range: N, showCurrent: E } = e.panelProps;
      return E && er(P).isSame(er(e.current), Qe.Day) ? (N || I || l.value) && H ? !0 : N || I ? !R : l.value ? e.selection.selectedDay !== r : !0 : !1;
    }
    function $(P) {
      const { panelProps: { color: R, multiple: H, range: I } } = e, { dateValue: N, monthOffset: E } = P, D = E === eo.Current, A = g(N), M = I || H ? h(N) : A, B = m(N), j = B || (I || H ? !M : !A), Y = w(N, M, B), q = !B && !Y && !M;
      return {
        text: j,
        outline: Y,
        textColor: !B && Y ? R ?? "" : "",
        [`${Sf()}-color-cover`]: q,
        class: [no("button"), {
          [no("button--usable")]: D,
          [no("button--adjacent")]: !D
        }],
        disabled: B
      };
    }
    function y(P) {
      a.value = P === Kr.Prev, o.value += P === Kr.Prev ? -1 : 1;
    }
    function T(P) {
      a.value = P === Kr.Prev, o.value += P === Kr.Prev ? -1 : 1;
    }
    function z(P) {
      n("choose-day", P.day, P.monthOffset);
    }
    return zn(() => {
      c();
    }), ge(() => e.preview, () => {
      c();
    }), {
      n: no,
      nDate: Sf,
      days: t,
      reverse: a,
      panelKey: o,
      sortWeekList: s,
      shiftPreview: y,
      shiftYearPreview: T,
      getDayAbbr: u,
      selectDay: z,
      buttonProps: $
    };
  }
});
Hg.render = J4;
var Q4 = Hg, x4 = Object.defineProperty, Pf = Object.getOwnPropertySymbols, _4 = Object.prototype.hasOwnProperty, e3 = Object.prototype.propertyIsEnumerable, Of = (e, n, r) => n in e ? x4(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, n3 = (e, n) => {
  for (var r in n || (n = {})) _4.call(n, r) && Of(e, r, n[r]);
  if (Pf)
    for (var r of Pf(n)) e3.call(n, r) && Of(e, r, n[r]);
  return e;
}, Ir = Ha(), { n: zf } = te("month-picker"), { n: Tf } = te("date-picker");
function r3(e, n) {
  const r = Q("var-button");
  return b(), k("div", { class: p(e.n()) }, [L("div", { class: p(e.n("content")) }, [U(bn, { name: `${e.nDate()}${e.reverse ? "-reverse" : ""}-translatex` }, {
    default: le(() => [(b(), k("ul", { key: e.panelKey }, [(b(!0), k(Be, null, We(e.MonthList, (t) => (b(), k("li", { key: t }, [U(r, Ge({
      type: "primary",
      "var-month-picker-cover": "",
      elevation: e.panelProps.buttonElevation
    }, { ref_for: !0 }, n3({}, e.buttonProps(t)), { onClick: (a) => e.selectMonth(t) }), {
      default: le(() => [Fe(me(e.getMonthAbbr(t)), 1)]),
      _: 2
    }, 1040, ["elevation", "onClick"])]))), 128))]))]),
    _: 1
  }, 8, ["name"])], 2)], 2);
}
var Ug = re({
  name: "MonthPickerPanel",
  components: { VarButton: Jn },
  props: {
    preview: {
      type: Object,
      required: !0
    },
    selection: {
      type: Object,
      required: !0
    },
    panelProps: {
      type: Object,
      required: !0
    }
  },
  emits: ["choose-month"],
  setup(e, { emit: n }) {
    const r = O(!1), t = O(0), { t: a } = $r();
    function o(c) {
      var f, v;
      return (v = (f = (a || mn)("datePickerMonthDict")) == null ? void 0 : f[c].abbr) != null ? v : "";
    }
    function i(c) {
      const { preview: { previewYear: f }, panelProps: { min: v, max: g } } = e, h = `${f}-${c}`, m = g ? Ir(h).isSameOrBefore(Ir(g), Qe.Month) : !0, w = v ? Ir(h).isSameOrAfter(Ir(v), Qe.Month) : !0;
      return m && w;
    }
    function l(c, f) {
      const { preview: { previewYear: v }, selection: { selectedMonth: g, selectedYear: h, selectedMonths: m, selectedRangeMonths: w }, panelProps: { multiple: $, range: y } } = e;
      if (y) {
        if (!w.length) return !1;
        if (w.length === 1) return Ir(c).isSame(Ir(w[0]), Qe.Month);
        const T = Ir(c).isSameOrBefore(Ir(w[1]), Qe.Month), z = Ir(c).isSameOrAfter(Ir(w[0]), Qe.Month);
        return T && z;
      }
      return $ ? m.includes(c) : h === v && g === f;
    }
    function s(c) {
      const { preview: { previewYear: f }, panelProps: { allowedDates: v, color: g, type: h } } = e, m = `${f}-${c}`, w = l(m, c), $ = !i(c) || (h === Le.Month && v ? !v(m) : !1);
      return {
        outline: !1,
        text: $ || !w,
        color: w && !$ ? g : "",
        textColor: "",
        [`${Tf()}-color-cover`]: !w && !$,
        class: zf("button"),
        disabled: $
      };
    }
    function u(c) {
      n("choose-month", c);
    }
    function d(c) {
      r.value = c === Kr.Prev, t.value += c === Kr.Prev ? -1 : 1;
    }
    return {
      n: zf,
      nDate: Tf,
      MonthList: la,
      reverse: r,
      panelKey: t,
      shiftPreview: d,
      buttonProps: s,
      getMonthAbbr: o,
      selectMonth: u
    };
  }
});
Ug.render = r3;
var t3 = Ug, { n: a3 } = te("date-picker-header");
function o3(e, n) {
  const r = Q("var-icon"), t = Q("var-button");
  return b(), k("div", { class: p([e.n(), e.n(`--${e.type}`)]) }, [e.type === e.DatePickerUnits.Day ? (b(), k(Be, { key: 0 }, [L("div", { class: p(e.n("nav")) }, [
    U(t, {
      class: p(e.n("arrow")),
      "var-date-picker-header-cover": "",
      round: "",
      text: "",
      onClick: n[0] || (n[0] = (a) => e.$emit("shift-year-preview", e.ShiftDirections.Prev))
    }, {
      default: le(() => [U(r, { name: "chevron-left" })]),
      _: 1
    }, 8, ["class"]),
    U(t, {
      class: p([e.n("text-button"), e.n("year")]),
      "var-date-picker-header-cover": "",
      text: "",
      onClick: n[1] || (n[1] = (a) => e.$emit("open-year-panel"))
    }, {
      default: le(() => [L("span", { class: p(e.n("year-value")) }, [Fe(me(e.date.previewYear) + " ", 1), U(r, {
        class: p(e.n("text-button-icon")),
        name: "chevron-down"
      }, null, 8, ["class"])], 2)]),
      _: 1
    }, 8, ["class"]),
    U(t, {
      class: p(e.n("arrow")),
      "var-date-picker-header-cover": "",
      round: "",
      text: "",
      onClick: n[2] || (n[2] = (a) => e.$emit("shift-year-preview", e.ShiftDirections.Next))
    }, {
      default: le(() => [U(r, { name: "chevron-right" })]),
      _: 1
    }, 8, ["class"])
  ], 2), L("div", { class: p([e.n("nav"), e.n("nav--month")]) }, [
    U(t, {
      class: p(e.n("arrow")),
      "var-date-picker-header-cover": "",
      round: "",
      text: "",
      onClick: n[3] || (n[3] = (a) => e.$emit("shift-preview", e.ShiftDirections.Prev))
    }, {
      default: le(() => [U(r, { name: "chevron-left" })]),
      _: 1
    }, 8, ["class"]),
    U(t, {
      class: p([e.n("text-button"), e.n("month")]),
      "var-date-picker-header-cover": "",
      text: "",
      onClick: n[4] || (n[4] = (a) => e.$emit("open-month-panel"))
    }, {
      default: le(() => [Fe(me(e.getMonthName()) + " ", 1), U(r, {
        class: p(e.n("text-button-icon")),
        name: "chevron-down"
      }, null, 8, ["class"])]),
      _: 1
    }, 8, ["class"]),
    U(t, {
      class: p(e.n("arrow")),
      "var-date-picker-header-cover": "",
      round: "",
      text: "",
      onClick: n[5] || (n[5] = (a) => e.$emit("shift-preview", e.ShiftDirections.Next))
    }, {
      default: le(() => [U(r, { name: "chevron-right" })]),
      _: 1
    }, 8, ["class"])
  ], 2)], 64)) : e.type === e.DatePickerTypes.Month && !e.showPanelToggle ? (b(), k("div", {
    key: 1,
    class: p(e.n("nav"))
  }, [
    U(t, {
      class: p(e.n("arrow")),
      "var-date-picker-header-cover": "",
      round: "",
      text: "",
      onClick: n[6] || (n[6] = (a) => e.$emit("shift-preview", e.ShiftDirections.Prev))
    }, {
      default: le(() => [U(r, { name: "chevron-left" })]),
      _: 1
    }, 8, ["class"]),
    U(t, {
      class: p([e.n("text-button"), e.n("year")]),
      "var-date-picker-header-cover": "",
      text: "",
      onClick: n[7] || (n[7] = (a) => e.$emit("open-year-panel"))
    }, {
      default: le(() => [L("span", { class: p(e.n("year-value")) }, [Fe(me(e.date.previewYear) + " ", 1), U(r, {
        class: p(e.n("text-button-icon")),
        name: "chevron-down"
      }, null, 8, ["class"])], 2)]),
      _: 1
    }, 8, ["class"]),
    U(t, {
      class: p(e.n("arrow")),
      "var-date-picker-header-cover": "",
      round: "",
      text: "",
      onClick: n[8] || (n[8] = (a) => e.$emit("shift-preview", e.ShiftDirections.Next))
    }, {
      default: le(() => [U(r, { name: "chevron-right" })]),
      _: 1
    }, 8, ["class"])
  ], 2)) : (b(), k("div", {
    key: 2,
    class: p([e.n("nav"), e.n(`nav--${e.type}`)])
  }, [
    U(t, {
      class: p(e.n("arrow")),
      "var-date-picker-header-cover": "",
      round: "",
      text: "",
      onClick: n[9] || (n[9] = (a) => e.$emit("shift-preview", e.ShiftDirections.Prev))
    }, {
      default: le(() => [U(r, { name: "chevron-left" })]),
      _: 1
    }, 8, ["class"]),
    e.showPanelToggle ? (b(), $e(t, {
      key: 0,
      class: p([e.n("text-button"), e.n("panel-label")]),
      "var-date-picker-header-cover": "",
      text: "",
      onClick: n[10] || (n[10] = (a) => e.$emit("open-date-panel"))
    }, {
      default: le(() => [Fe(me(e.getPanelLabel()) + " ", 1), U(r, {
        class: p(e.n("text-button-icon")),
        name: "chevron-up"
      }, null, 8, ["class"])]),
      _: 1
    }, 8, ["class"])) : (b(), k("div", {
      key: 1,
      class: p([e.n("text-button"), e.n("panel-label")]),
      "var-date-picker-header-cover": ""
    }, me(e.getPanelLabel()), 3)),
    U(t, {
      class: p(e.n("arrow")),
      "var-date-picker-header-cover": "",
      round: "",
      text: "",
      onClick: n[11] || (n[11] = (a) => e.$emit("shift-preview", e.ShiftDirections.Next))
    }, {
      default: le(() => [U(r, { name: "chevron-right" })]),
      _: 1
    }, 8, ["class"])
  ], 2))], 2);
}
var jg = re({
  name: "PanelHeader",
  components: {
    VarButton: Jn,
    VarIcon: Je
  },
  props: {
    date: {
      type: Object,
      required: !0
    },
    type: {
      type: String,
      default: Le.Date
    },
    showPanelToggle: Boolean
  },
  emits: [
    "open-date-panel",
    "open-year-panel",
    "open-month-panel",
    "shift-year-preview",
    "shift-preview"
  ],
  setup(e) {
    const { t: n } = $r();
    function r() {
      var a, o, i;
      const l = (a = (n || mn)("datePickerMonthDict")) == null ? void 0 : a[e.date.previewMonth];
      return (n || mn)("lang") === "zh-CN" ? (o = l?.name) != null ? o : "" : (i = l?.abbr) != null ? i : "";
    }
    function t() {
      return e.type === Le.Month && e.showPanelToggle ? r() : e.date.previewYear;
    }
    return {
      n: a3,
      DatePickerTypes: Le,
      DatePickerUnits: Qe,
      ShiftDirections: Kr,
      getMonthName: r,
      getPanelLabel: t
    };
  }
});
jg.render = o3;
var i3 = jg, Yg = {
  modelValue: [String, Array],
  type: {
    type: String,
    default: Le.Date
  },
  hint: String,
  fallbackViewDate: String,
  allowedDates: Function,
  color: String,
  titleColor: String,
  elevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !1
  },
  buttonElevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !0
  },
  firstDayOfWeek: {
    type: [String, Number],
    default: 0
  },
  min: String,
  max: String,
  showCurrent: {
    type: Boolean,
    default: !0
  },
  showTitle: {
    type: Boolean,
    default: !0
  },
  readonly: Boolean,
  multiple: Boolean,
  range: Boolean,
  onPreview: V(),
  onChange: V(),
  "onUpdate:modelValue": V()
}, l3 = Object.defineProperty, Ef = Object.getOwnPropertySymbols, s3 = Object.prototype.hasOwnProperty, u3 = Object.prototype.propertyIsEnumerable, Df = (e, n, r) => n in e ? l3(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, d3 = (e, n) => {
  for (var r in n || (n = {})) s3.call(n, r) && Df(e, r, n[r]);
  if (Ef)
    for (var r of Ef(n)) u3.call(n, r) && Df(e, r, n[r]);
  return e;
}, Mr = Ha(), { n: Bf } = te("year-picker"), { n: Yl } = te("date-picker");
function c3(e, n) {
  const r = Q("var-button");
  return b(), k("div", null, [U(bn, { name: `${e.nDate()}${e.reverse ? "-reverse" : ""}-translatex` }, {
    default: le(() => [(b(), k("ul", {
      ref: "panel",
      key: e.panelKey,
      class: p(e.n())
    }, [(b(!0), k(Be, null, We(e.yearList, (t) => (b(), k("li", { key: t }, [U(r, Ge({
      type: "primary",
      "var-year-picker-cover": "",
      elevation: e.panelProps.buttonElevation
    }, { ref_for: !0 }, d3({}, e.buttonProps(`${t}`)), { onClick: (a) => e.selectYear(t) }), {
      default: le(() => [Fe(me(t), 1)]),
      _: 2
    }, 1040, ["elevation", "onClick"])]))), 128))], 2))]),
    _: 1
  }, 8, ["name"])]);
}
var Wg = re({
  name: "YearPickerPanel",
  components: { VarButton: Jn },
  props: {
    preview: { type: String },
    selection: {
      type: Object,
      required: !0
    },
    panelProps: {
      type: Object,
      required: !0
    }
  },
  emits: ["choose-year"],
  setup(e, { emit: n }) {
    const r = O(), t = O(!1), a = O(0), o = O(0), i = C(() => {
      if (!e.preview) return [];
      const v = Math.floor(G(e.preview) / 100 + o.value) * 100;
      return ua(100, (g) => Math.max(0, v) + g);
    });
    function l(v) {
      const { panelProps: { min: g, max: h } } = e, m = h ? Mr(v).isSameOrBefore(Mr(h), Qe.Year) : !0, w = g ? Mr(v).isSameOrAfter(Mr(g), Qe.Year) : !0;
      return m && w;
    }
    function s(v) {
      const { selection: { selectedYear: g, selectedYears: h, selectedRangeYears: m }, panelProps: { multiple: w, range: $ } } = e;
      if ($) {
        if (!m.length) return !1;
        if (m.length === 1) return Mr(v).isSame(Mr(m[0]), Qe.Year);
        const y = Mr(v).isSameOrBefore(Mr(m[1]), Qe.Year), T = Mr(v).isSameOrAfter(Mr(m[0]), Qe.Year);
        return y && T;
      }
      return w ? h.includes(v) : g === v;
    }
    function u(v) {
      const { panelProps: { allowedDates: g, color: h, type: m } } = e, w = s(v), $ = !l(v) || (m === Le.Year && g ? !g(v) : !1);
      return {
        outline: !1,
        text: $ || !w,
        color: w && !$ ? h : "",
        textColor: "",
        [`${Yl()}-color-cover`]: !w && !$,
        class: Bf("button"),
        disabled: $
      };
    }
    function d(v) {
      n("choose-year", v);
    }
    function c() {
      const v = r.value.querySelector(".var-button--primary"), g = r.value.closest(`.${Yl("body")}`);
      if (!v || !g) return;
      const h = g.getBoundingClientRect(), m = v.getBoundingClientRect();
      g.scrollTop += m.top - h.top - (g.clientHeight - m.height) / 2;
    }
    function f(v) {
      const g = v === Kr.Prev;
      g && i.value[0] <= 0 || (t.value = g, a.value += g ? -1 : 1, o.value += g ? -1 : 1);
    }
    return zn(c), ge(() => e.preview, () => {
      o.value = 0;
    }), {
      n: Bf,
      buttonProps: u,
      panel: r,
      yearList: i,
      reverse: t,
      panelKey: a,
      nDate: Yl,
      selectYear: d,
      shiftPreview: f
    };
  }
});
Wg.render = c3;
var f3 = Wg, { name: v3, n: p3, classes: m3 } = te("date-picker"), kn = Ha();
function g3(e, n) {
  const r = Q("panel-header"), t = Q("year-picker-panel"), a = Q("month-picker-panel"), o = Q("day-picker-panel");
  return b(), k("div", {
    class: p(e.classes(e.n(), e.formatElevation(e.elevation, 2), [!e.showTitle, e.n("--no-title")])),
    onPointerdownCapture: n[4] || (n[4] = Nn(() => {
    }, ["prevent"]))
  }, [
    e.showTitle ? (b(), k("div", {
      key: 0,
      class: p(e.n("title")),
      style: Z({ background: e.titleColor || e.color })
    }, [L("div", { class: p(e.n("title-select")) }, [L("div", { class: p(e.n("title-hint")) }, me(e.titleHint), 3)], 2), L("div", {
      class: p(e.classes(e.n("title-date"), [!e.showYearPanel || e.type === e.DatePickerTypes.Year, e.n("title-date--active")], [e.range, e.n("title-date--range")])),
      onClick: n[0] || (n[0] = (i) => e.switchPanel(e.DatePickerTypes.Date))
    }, [U(bn, { name: e.multiple ? "" : `${e.n()}${e.reverse ? "-reverse" : ""}-translatey` }, {
      default: le(() => [e.type === e.DatePickerTypes.Year ? (b(), k("div", { key: `${e.selectionState.selectedYear}` }, [e.range ? F(e.$slots, "range", {
        key: 0,
        choose: e.selectionState.selectedRangeYears
      }, () => [Fe(me(e.yearTitle), 1)]) : e.multiple ? F(e.$slots, "multiple", {
        key: 1,
        choose: e.selectionState.selectedYears
      }, () => [Fe(me(e.yearTitle), 1)]) : F(e.$slots, "year", {
        key: 2,
        year: e.selectionState.selectedYear
      }, () => [Fe(me(e.yearTitle), 1)])])) : e.type === e.DatePickerTypes.Month ? (b(), k("div", { key: `${e.selectionState.selectedYear}${e.selectionState.selectedMonth}` }, [e.range ? F(e.$slots, "range", {
        key: 0,
        choose: e.selectionState.selectedRangeMonths
      }, () => [Fe(me(e.monthTitle), 1)]) : e.multiple ? F(e.$slots, "multiple", {
        key: 1,
        choose: e.selectionState.selectedMonths
      }, () => [Fe(me(e.monthTitle), 1)]) : F(e.$slots, "month", {
        key: 2,
        month: e.selectionState.selectedMonth,
        year: e.selectionState.selectedYear
      }, () => [Fe(me(e.monthTitle), 1)])])) : (b(), k("div", { key: `${e.selectionState.selectedYear}${e.selectionState.selectedMonth}${e.selectionState.selectedDay}` }, [e.range ? F(e.$slots, "range", {
        key: 0,
        choose: e.formattedRangeDays
      }, () => [Fe(me(e.dateTitle), 1)]) : e.multiple ? F(e.$slots, "multiple", {
        key: 1,
        choose: e.selectionState.selectedDays
      }, () => [Fe(me(e.dateTitle), 1)]) : F(e.$slots, "date", yt(Ge({ key: 2 }, e.dateSlotProps)), () => [Fe(me(e.dateTitle), 1)])]))]),
      _: 3
    }, 8, ["name"])], 2)], 6)) : X("v-if", !0),
    L("div", { class: p(e.n("body")) }, [e.panelType ? (b(), $e(r, {
      key: 0,
      type: e.headerType,
      date: e.headerPreview,
      "show-panel-toggle": e.type === e.DatePickerTypes.Date && e.panelType !== e.DatePickerTypes.Date,
      onOpenDatePanel: n[1] || (n[1] = (i) => e.switchPanel(e.DatePickerTypes.Date)),
      onOpenYearPanel: n[2] || (n[2] = (i) => e.switchPanel(e.DatePickerTypes.Year)),
      onOpenMonthPanel: n[3] || (n[3] = (i) => e.switchPanel(e.DatePickerTypes.Month)),
      onShiftYearPreview: e.shiftDatePanelYearPreview,
      onShiftPreview: e.shiftCurrentPanelPreview
    }, null, 8, [
      "type",
      "date",
      "show-panel-toggle",
      "onShiftYearPreview",
      "onShiftPreview"
    ])) : X("v-if", !0), L("div", { class: p(e.n("panel")) }, [U(bn, { name: `${e.n()}-panel-fade` }, {
      default: le(() => [e.panelType === e.DatePickerTypes.Year ? (b(), $e(t, {
        key: 0,
        ref: "yearPanelEl",
        "panel-props": e.panelProps,
        selection: e.selectionState,
        preview: e.previewYear,
        onChooseYear: e.selectYearFromPanel
      }, null, 8, [
        "panel-props",
        "selection",
        "preview",
        "onChooseYear"
      ])) : e.panelType === e.DatePickerTypes.Month ? (b(), $e(a, {
        key: 1,
        ref: "monthPanelEl",
        selection: e.selectionState,
        preview: e.previewState,
        "panel-props": e.panelProps,
        onChooseMonth: e.selectMonthFromPanel
      }, null, 8, [
        "selection",
        "preview",
        "panel-props",
        "onChooseMonth"
      ])) : e.panelType === e.DatePickerTypes.Date ? (b(), $e(o, {
        key: 2,
        ref: "dayPanelEl",
        current: e.currentDate,
        selection: e.selectionState,
        preview: e.previewState,
        "panel-props": e.panelProps,
        onChooseDay: e.selectDayFromPanel
      }, null, 8, [
        "current",
        "selection",
        "preview",
        "panel-props",
        "onChooseDay"
      ])) : X("v-if", !0)]),
      _: 1
    }, 8, ["name"])], 2)], 2),
    e.$slots.actions ? (b(), k("div", {
      key: 1,
      class: p(e.n("actions"))
    }, [F(e.$slots, "actions")], 2)) : X("v-if", !0)
  ], 34);
}
var Kg = re({
  name: v3,
  components: {
    MonthPickerPanel: t3,
    YearPickerPanel: f3,
    DayPickerPanel: Q4,
    PanelHeader: i3
  },
  props: Yg,
  setup(e) {
    const { t: n } = $r(), r = kn().format(Ln.Day), [t, a] = r.split("-"), o = la.find((ee) => ee === a), i = O(!1), l = O(!1), s = O(!0), u = C(() => e.range && !s.value), d = O(o), c = O(t), f = O(!1), v = O(null), g = O(null), h = O(null), m = Cn({
      selectedMonth: void 0,
      selectedYear: void 0,
      selectedDay: void 0,
      selectedYears: [],
      selectedMonths: [],
      selectedDays: [],
      selectedRangeYears: [],
      selectedRangeMonths: [],
      selectedRangeDays: []
    }), w = C(() => ({
      allowedDates: e.allowedDates,
      type: e.type,
      color: e.color,
      firstDayOfWeek: e.firstDayOfWeek,
      min: e.min,
      max: e.max,
      showCurrent: e.showCurrent,
      multiple: e.multiple,
      range: e.range,
      buttonElevation: e.buttonElevation
    })), $ = C(() => ({
      previewMonth: d.value,
      previewYear: c.value
    })), y = C(() => {
      if (e.type === Le.Year || i.value) return Le.Year;
      if (e.type === Le.Month || l.value) return Le.Month;
      if (e.type === Le.Date) return Le.Date;
    }), T = C(() => y.value === Le.Date ? Qe.Day : y.value), z = C(() => y.value === Le.Year ? { previewYear: c.value } : $.value), P = C(() => {
      var ee;
      return (ee = e.hint) != null ? ee : Y();
    }), R = C(() => {
      var ee;
      const { multiple: we, range: ie } = e;
      return ie ? m.selectedRangeYears.length ? m.selectedRangeYears.join(" ~ ") : "" : we ? `${m.selectedYears.length}${(n || mn)("datePickerSelected")}` : (ee = m.selectedYear) != null ? ee : "";
    }), H = C(() => {
      var ee, we;
      const { multiple: ie, range: Ce } = e;
      if (Ce) return m.selectedRangeMonths.length ? m.selectedRangeMonths.join(" ~ ") : "";
      let Ye = "";
      return m.selectedMonth && (Ye = (we = (ee = (n || mn)("datePickerMonthDict")) == null ? void 0 : ee[m.selectedMonth].name) != null ? we : ""), ie ? `${m.selectedMonths.length}${(n || mn)("datePickerSelected")}` : Ye;
    }), I = C(() => {
      var ee, we, ie, Ce;
      const { multiple: Ye, range: dn } = e;
      if (dn) {
        const Et = m.selectedRangeDays.map((Xa) => kn(Xa).format(Ln.Day));
        return Et.length ? Et.join(" ~ ") : "";
      }
      if (Ye) return `${m.selectedDays.length}${(n || mn)("datePickerSelected")}`;
      if (!m.selectedYear || !m.selectedMonth || !m.selectedDay) return "";
      const Rn = kn(`${m.selectedYear}-${m.selectedMonth}-${m.selectedDay}`).day(), jn = sa.find((Et) => Et === `${Rn}`), jr = (we = (ee = (n || mn)("datePickerWeekDict")) == null ? void 0 : ee[jn].name) != null ? we : "", Ka = (Ce = (ie = (n || mn)("datePickerMonthDict")) == null ? void 0 : ie[m.selectedMonth].name) != null ? Ce : "", qa = (n || mn)("datePickerFormatTitle");
      if (Un(qa)) return qa({
        year: m.selectedYear,
        month: m.selectedMonth,
        day: m.selectedDay,
        week: jn,
        monthName: Ka,
        weekName: jr
      });
      const Nl = Zr(m.selectedDay, 2, "0");
      return (n || mn)("lang") === "zh-CN" ? `${m.selectedMonth}-${Nl} ${jr.slice(0, 3)}` : `${jr.slice(0, 3)}, ${Ka.slice(0, 3)} ${G(m.selectedDay)}`;
    }), N = C(() => {
      var ee, we;
      const ie = kn(`${m.selectedYear}-${m.selectedMonth}-${m.selectedDay}`).day(), Ce = m.selectedDay ? Zr(m.selectedDay, 2, "0") : "";
      return {
        week: `${ie}`,
        year: (ee = m.selectedYear) != null ? ee : "",
        month: (we = m.selectedMonth) != null ? we : "",
        date: Ce
      };
    }), E = C(() => m.selectedRangeDays.map((ee) => kn(ee).format(Ln.Day))), D = C(() => m.selectedYear === c.value), A = C(() => m.selectedMonth === d.value);
    let M = !1;
    ge(() => e.modelValue, () => {
      const ee = !M;
      M = !1, B(ee);
    }, { immediate: !0 });
    function B(ee = !0) {
      if (!ue()) return;
      const { modelValue: we, type: ie } = e;
      if (e.range) {
        if (!Ke(we)) return;
        s.value = we.length !== 1, Cr(we, ie, ee);
        return;
      }
      if (e.multiple) {
        if (!Ke(we)) return;
        mr(we, ie, ee);
        return;
      }
      dr(we, ee);
    }
    function j(ee) {
      if (ee === Le.Year) {
        i.value = !0, l.value = !1;
        return;
      }
      if (ee === Le.Month) {
        i.value = !1, l.value = !0;
        return;
      }
      i.value = !1, l.value = !1;
    }
    function Y() {
      return e.type === Le.Year ? (n || mn)("datePickerYearHint") : e.type === Le.Month ? (n || mn)("datePickerMonthHint") : (n || mn)("datePickerHint");
    }
    function q() {
      return y.value === Le.Year ? v : y.value === Le.Month ? g : h;
    }
    function ce(ee) {
      q().value.shiftPreview(ee), y.value === Le.Date ? x(Qe.Month, ee) : y.value === Le.Month && x(Qe.Year, ee);
    }
    function he(ee) {
      h.value.shiftYearPreview(ee), x(Qe.Year, ee);
    }
    function de(ee) {
      return ee === Le.Year ? Ln.Year : ee === Le.Month ? Ln.Month : Ln.Day;
    }
    function J(ee) {
      return ee === Le.Year ? m.selectedRangeYears : ee === Le.Month ? m.selectedRangeMonths : m.selectedRangeDays;
    }
    function ne(ee, we) {
      if (ee === Le.Year) {
        m.selectedRangeYears = we;
        return;
      }
      if (ee === Le.Month) {
        m.selectedRangeMonths = we;
        return;
      }
      m.selectedRangeDays = we;
    }
    function pe(ee) {
      return ee === Le.Year ? m.selectedYears : ee === Le.Month ? m.selectedMonths : m.selectedDays;
    }
    function ze(ee, we) {
      if (ee === Le.Year) {
        m.selectedYears = we;
        return;
      }
      if (ee === Le.Month) {
        m.selectedMonths = we;
        return;
      }
      m.selectedDays = we;
    }
    function W(ee) {
      S(e["onUpdate:modelValue"], ee), S(e.onChange, ee);
    }
    function ae() {
      return e.type === Le.Date && m.selectedDay ? G(m.selectedDay) : void 0;
    }
    function Ee() {
      S(e.onPreview, G(c.value), G(d.value), ae());
    }
    function je(ee, we) {
      const ie = J(we), Ce = s.value ? [ee, ee] : [ie[0], ee];
      if (ne(we, Ce), s.value = !s.value, !s.value) return;
      const Ye = kn(Ce[0]).isAfter(Ce[1]) ? [Ce[1], Ce[0]] : [...Ce];
      In(), W(Ye);
    }
    function nn(ee, we) {
      const ie = pe(we), Ce = we === Le.Year ? Ln.Year : we === Le.Month ? Ln.Month : Ln.Day, Ye = ie.map((jn) => kn(jn).format(Ce)), dn = Ye.findIndex((jn) => jn === ee), Rn = dn !== -1;
      Rn && Ye.splice(dn, 1), Rn || Ye.push(ee), In(), W(Ye);
    }
    function Xe(ee, we) {
      if (e.range) {
        je(ee, we);
        return;
      }
      if (e.multiple) {
        nn(ee, we);
        return;
      }
      In(), W(ee);
    }
    function en(ee, we, ie = !0) {
      const { min: Ce, max: Ye, allowedDates: dn } = e, Rn = Ye ? kn(ee).isSameOrBefore(kn(Ye), we) : !0, jn = Ce ? kn(ee).isSameOrAfter(kn(Ce), we) : !0, jr = ie && dn ? dn(ee) : !0;
      return Rn && jn && jr;
    }
    function tn(ee, we) {
      return !m.selectedYear || !m.selectedMonth ? !1 : D.value ? ee === Qe.Year ? we < G(m.selectedYear) : ee === Qe.Month ? we < m.selectedMonth : A.value ? we < G(m.selectedDay) : m.selectedMonth > d.value : m.selectedYear > c.value;
    }
    function ke(ee, we = 0) {
      const { readonly: ie } = e;
      if (ie) return;
      const Ce = kn(`${c.value}-${d.value}-01`).add(we, Qe.Month), Ye = Ce.date(ee).format(Ln.Day);
      en(Ye, Qe.Day) && (f.value = we !== 0 ? we < 0 : tn(Qe.Day, ee), we !== 0 && (c.value = Ce.format(Ln.Year), d.value = Ce.format(Ln.Month).split("-")[1], Ee()), Xe(Ye, Le.Date));
    }
    function _(ee) {
      const { type: we, readonly: ie } = e, Ce = `${c.value}-${ee}`;
      if (!(ie || !en(Ce, Qe.Month, we === Le.Month))) {
        if (f.value = tn(Qe.Month, ee), we === Le.Month) {
          Xe(Ce, Le.Month), l.value = !1;
          return;
        }
        d.value = ee, Ee(), l.value = !1;
      }
    }
    function ve(ee) {
      const { type: we, readonly: ie } = e, Ce = `${ee}`;
      if (!(ie || !en(Ce, Qe.Year, we === Le.Year))) {
        if (f.value = tn(Qe.Year, ee), we === Le.Year) {
          Xe(Ce, Le.Year), i.value = !1;
          return;
        }
        c.value = `${ee}`, Ee(), i.value = !1;
      }
    }
    function x(ee, we) {
      const ie = we === Kr.Prev ? -1 : 1;
      if (ee === Qe.Year) {
        c.value = `${G(c.value) + ie}`, Ee();
        return;
      }
      let Ce = G(d.value) + ie;
      Ce < 1 && (c.value = `${G(c.value) - 1}`, Ce = 12), Ce > 12 && (c.value = `${G(c.value) + 1}`, Ce = 1), d.value = la.find((Ye) => G(Ye) === Ce), Ee();
    }
    function ue() {
      return (e.multiple || e.range) && !Ke(e.modelValue) ? (Nt("DatePicker", 'type of prop "modelValue" should be an Array'), !1) : !e.multiple && !e.range && Ke(e.modelValue) ? (Nt("DatePicker", 'type of prop "modelValue" should be a String'), !1) : !0;
    }
    function be(ee) {
      return Ke(ee) ? !1 : ee === "Invalid Date" ? (Nt("DatePicker", '"modelValue" is an Invalid Date'), !0) : !1;
    }
    function Ae() {
      return e.fallbackViewDate && kn(e.fallbackViewDate).format(Ln.Day) !== "Invalid Date" ? e.fallbackViewDate : kn().format(Ln.Day);
    }
    function sn(ee) {
      return ee && !be(kn(ee).format(Ln.Day)) ? ee : Ae();
    }
    function ln(ee, we) {
      const ie = de(we);
      return ee.find((Ce) => !be(kn(Ce).format(ie)));
    }
    function In() {
      M = e.type === Le.Date || e.range || e.multiple;
    }
    function Cr(ee, we, ie = !0) {
      var Ce;
      const Ye = de(we), dn = ee.map((Rn) => kn(Rn).format(Ye)).filter((Rn) => !be(Rn)).slice(0, 2);
      ne(we, dn), dn.length === 2 && kn(dn[0]).isAfter(dn[1]) && ne(we, [dn[1], dn[0]]), ie && _n((Ce = ln(ee, we)) != null ? Ce : Ae());
    }
    function mr(ee, we, ie = !0) {
      var Ce;
      const Ye = de(we);
      ze(we, xl(ee.map((dn) => kn(dn).format(Ye))).filter((dn) => dn !== "Invalid Date")), ie && _n((Ce = ln(ee, we)) != null ? Ce : Ae());
    }
    function dr(ee, we = !0) {
      if (!ee) {
        m.selectedMonth = void 0, m.selectedYear = void 0, m.selectedDay = void 0, we && _n(Ae());
        return;
      }
      const ie = kn(ee).format(Ln.Day);
      if (be(ie)) return;
      const [Ce, Ye, dn] = ie.split("-"), Rn = la.find((jn) => jn === Ye);
      m.selectedMonth = Rn, m.selectedYear = Ce, m.selectedDay = dn, we && _n(ie);
    }
    function _n(ee) {
      const we = kn(ee || Ae()).format(Ln.Day);
      if (be(we)) return;
      const [ie, Ce] = we.split("-"), Ye = la.find((dn) => dn === Ce);
      d.value = Ye, c.value = ie;
    }
    function Re() {
      var ee;
      if (i.value = !1, l.value = !1, !e.range && !e.multiple) {
        _n(sn(e.modelValue));
        return;
      }
      _n(Ke(e.modelValue) && (ee = ln(e.modelValue, e.type)) != null ? ee : Ae());
    }
    function un() {
      i.value = !1, l.value = !1, M = !1, B(!0);
    }
    return {
      yearPanelEl: v,
      monthPanelEl: g,
      dayPanelEl: h,
      reverse: f,
      currentDate: r,
      previewYear: c,
      showYearPanel: i,
      showMonthPanel: l,
      monthTitle: H,
      dateTitle: I,
      yearTitle: R,
      titleHint: P,
      panelType: y,
      headerType: T,
      headerPreview: z,
      selectionState: m,
      previewState: $,
      panelProps: w,
      dateSlotProps: N,
      formattedRangeDays: E,
      n: p3,
      classes: m3,
      switchPanel: j,
      shiftCurrentPanelPreview: ce,
      shiftDatePanelYearPreview: he,
      selectDayFromPanel: ke,
      selectMonthFromPanel: _,
      selectYearFromPanel: ve,
      shiftPreview: x,
      resetPreview: Re,
      syncModelValue: un,
      rangeSelecting: u,
      formatElevation: Tn,
      DatePickerTypes: Le
    };
  }
});
Kg.render = g3;
var Ri = Kg;
se(Ri);
fe(Ri, Yg);
var mN = Ri, Bo = Ri, h3 = Object.defineProperty, If = Object.getOwnPropertySymbols, b3 = Object.prototype.hasOwnProperty, y3 = Object.prototype.propertyIsEnumerable, Mf = (e, n, r) => n in e ? h3(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, w3 = (e, n) => {
  for (var r in n || (n = {})) b3.call(n, r) && Mf(e, r, n[r]);
  if (If)
    for (var r of If(n)) y3.call(n, r) && Mf(e, r, n[r]);
  return e;
}, qg = w3({
  modelValue: [
    String,
    Number,
    Date,
    Array
  ],
  type: {
    type: String,
    default: "date"
  },
  format: String,
  valueFormat: { type: String },
  useSeconds: {
    type: Boolean,
    default: !0
  },
  multiple: Boolean,
  range: Boolean,
  separator: {
    type: String,
    default: ", "
  },
  rangeSeparator: {
    type: String,
    default: " ~ "
  },
  allowedDates: Function,
  allowedTimes: Function,
  min: String,
  max: String,
  firstDayOfWeek: {
    type: [String, Number],
    default: 0
  },
  readonly: Boolean,
  disabled: Boolean,
  clearable: Boolean,
  validateTrigger: {
    type: Array,
    default: () => [
      "onInput",
      "onClear",
      "onChange"
    ]
  },
  onFocus: V(),
  onBlur: V(),
  onChange: V(),
  onClear: V(),
  "onUpdate:modelValue": V()
}, He(Go, [
  "size",
  "variant",
  "placeholder",
  "line",
  "hint",
  "textColor",
  "focusColor",
  "blurColor",
  "rules",
  "tabindex"
])), { name: k3, n: Af, classes: $3 } = te("date-input-time-select"), C3 = ["aria-disabled", "onClick"];
function S3(e, n) {
  const r = Q("var-menu-select");
  return b(), k("div", {
    ref: "root",
    class: p(e.n())
  }, [(b(!0), k(Be, null, We(e.segments, (t, a) => (b(), k(Be, { key: t.key }, [a > 0 ? (b(), k("span", {
    key: 0,
    class: p(e.n("separator"))
  }, ":", 2)) : X("v-if", !0), U(r, {
    show: e.openKey === t.key,
    "model-value": t.value,
    options: t.options,
    trigger: "manual",
    placement: "bottom",
    "offset-y": 4,
    scrollable: "",
    "close-on-select": !1,
    "popover-class": e.n("popover"),
    disabled: e.disabled || e.readonly,
    "onUpdate:show": (o) => e.handleUpdateShow(t.key, o),
    "onUpdate:modelValue": (o) => e.selectOption(t.key, o)
  }, {
    default: le(() => [L("button", {
      type: "button",
      class: p(e.classes(e.n("box"), [e.openKey === t.key, e.n("box--active")], [e.disabled || e.readonly, e.n("box--disabled")])),
      "aria-disabled": e.disabled || e.readonly,
      onMousedown: n[0] || (n[0] = Nn(() => {
      }, ["prevent"])),
      onClick: (o) => e.toggle(t.key)
    }, me(t.label), 43, C3)]),
    _: 2
  }, 1032, [
    "show",
    "model-value",
    "options",
    "popover-class",
    "disabled",
    "onUpdate:show",
    "onUpdate:modelValue"
  ])], 64))), 128))], 2);
}
var Xg = re({
  name: k3,
  components: { VarMenuSelect: Wt },
  props: {
    hour: {
      type: Number,
      default: 0
    },
    minute: {
      type: Number,
      default: 0
    },
    second: {
      type: Number,
      default: 0
    },
    useSeconds: {
      type: Boolean,
      default: !0
    },
    readonly: Boolean,
    disabled: Boolean,
    isHourAllowed: Function,
    isMinuteAllowed: Function,
    isSecondAllowed: Function
  },
  emits: ["change"],
  setup(e, { emit: n }) {
    const r = O(null), t = O(null), a = C(() => {
      const f = [o("hour", e.hour, 24, e.isHourAllowed), o("minute", e.minute, 60, e.isMinuteAllowed)];
      return e.useSeconds && f.push(o("second", e.second, 60, e.isSecondAllowed)), f;
    });
    Er(() => {
      document.addEventListener("mousedown", d, !0), document.addEventListener("pointerdown", c, !0);
    }), Pt(() => {
      document.removeEventListener("mousedown", d, !0), document.removeEventListener("pointerdown", c, !0);
    });
    function o(f, v, g, h) {
      return {
        key: f,
        value: v,
        label: Zr(`${v}`, 2, "0"),
        options: ua(g, (m) => ({
          label: Zr(`${m}`, 2, "0"),
          value: m,
          disabled: h ? !h(m) : !1
        }))
      };
    }
    function i(f) {
      e.disabled || e.readonly || (t.value = t.value === f ? null : f);
    }
    function l(f, v) {
      !v && t.value === f && (t.value = null);
    }
    function s(f, v) {
      const g = {
        hour: e.hour,
        minute: e.minute,
        second: e.second
      };
      g[f] = v, t.value = null, n("change", g, f);
    }
    function u(f) {
      return f ? Array.from(document.querySelectorAll(`.${Af("popover")}`)).some((v) => v.contains(f)) : !1;
    }
    function d(f) {
      t.value != null && u(f.target) && f.preventDefault();
    }
    function c(f) {
      var v;
      if (t.value == null) return;
      const g = f.target;
      g && ((v = r.value) != null && v.contains(g)) || u(g) || (t.value = null);
    }
    return {
      n: Af,
      classes: $3,
      root: r,
      openKey: t,
      segments: a,
      toggle: i,
      handleUpdateShow: l,
      selectOption: s
    };
  }
});
Xg.render = S3;
var P3 = Xg, Ar = {
  Year: "YYYY",
  Month: "YYYY-MM",
  Date: "YYYY-MM-DD",
  Datetime: "YYYY-MM-DD HH:mm:ss",
  DatetimeMinute: "YYYY-MM-DD HH:mm"
}, Nr = Ha(), { name: O3, n: ro, classes: z3 } = te("date-input");
function T3(e, n) {
  const r = Q("var-icon"), t = Q("var-input"), a = Q("time-select"), o = Q("var-date-picker"), i = Q("var-menu"), l = Q("var-form-details");
  return b(), k("div", { class: p(e.classes(e.n(), e.n("$--box"))) }, [U(i, {
    show: e.showMenu,
    "onUpdate:show": n[5] || (n[5] = (s) => e.showMenu = s),
    "var-date-input-cover": "",
    trigger: "manual",
    placement: "bottom-start",
    disabled: e.disabled || e.readonly || e.formDisabled || e.formReadonly,
    "popover-class": e.menuPopoverClass
  }, {
    menu: le(() => [L("div", { onPointerdown: n[4] || (n[4] = Nn(() => {
    }, ["prevent"])) }, [U(o, {
      ref: "picker",
      class: p(e.n("picker")),
      "model-value": e.pickerValue,
      type: e.pickerType,
      multiple: e.isMultiple,
      range: e.range,
      "allowed-dates": e.allowedDates,
      min: e.pickerMin,
      max: e.pickerMax,
      "first-day-of-week": e.firstDayOfWeek,
      "show-title": !1,
      elevation: !1,
      onChange: e.handlePickerChange
    }, Or({ _: 2 }, [e.isDatetime ? {
      name: "actions",
      fn: le(() => [L("div", { class: p(e.n("datetime")) }, [e.range ? (b(), k("div", {
        key: 0,
        class: p(e.classes(e.n("datetime-row"), e.n("datetime-row--range")))
      }, [
        U(a, {
          hour: e.rangeTimes[0].hour,
          minute: e.rangeTimes[0].minute,
          second: e.rangeTimes[0].second,
          "use-seconds": e.useSeconds,
          readonly: e.readonly || e.formReadonly,
          disabled: e.disabled || e.formDisabled || e.isRangeTimeSelectDisabled,
          "is-hour-allowed": e.startAllowFns.isHourAllowed,
          "is-minute-allowed": e.startAllowFns.isMinuteAllowed,
          "is-second-allowed": e.startAllowFns.isSecondAllowed,
          onChange: n[2] || (n[2] = (s, u) => e.handleRangeTimeChange(0, s, u))
        }, null, 8, [
          "hour",
          "minute",
          "second",
          "use-seconds",
          "readonly",
          "disabled",
          "is-hour-allowed",
          "is-minute-allowed",
          "is-second-allowed"
        ]),
        U(r, {
          class: p(e.n("datetime-arrow")),
          name: "arrow-right"
        }, null, 8, ["class"]),
        U(a, {
          hour: e.rangeTimes[1].hour,
          minute: e.rangeTimes[1].minute,
          second: e.rangeTimes[1].second,
          "use-seconds": e.useSeconds,
          readonly: e.readonly || e.formReadonly,
          disabled: e.disabled || e.formDisabled || e.isRangeTimeSelectDisabled,
          "is-hour-allowed": e.endAllowFns.isHourAllowed,
          "is-minute-allowed": e.endAllowFns.isMinuteAllowed,
          "is-second-allowed": e.endAllowFns.isSecondAllowed,
          onChange: n[3] || (n[3] = (s, u) => e.handleRangeTimeChange(1, s, u))
        }, null, 8, [
          "hour",
          "minute",
          "second",
          "use-seconds",
          "readonly",
          "disabled",
          "is-hour-allowed",
          "is-minute-allowed",
          "is-second-allowed"
        ])
      ], 2)) : (b(), k("div", {
        key: 1,
        class: p(e.n("datetime-row"))
      }, [U(a, {
        hour: e.singleTime.hour,
        minute: e.singleTime.minute,
        second: e.singleTime.second,
        "use-seconds": e.useSeconds,
        readonly: e.readonly || e.formReadonly,
        disabled: e.disabled || e.formDisabled,
        "is-hour-allowed": e.singleAllowFns.isHourAllowed,
        "is-minute-allowed": e.singleAllowFns.isMinuteAllowed,
        "is-second-allowed": e.singleAllowFns.isSecondAllowed,
        onChange: e.handleTimeChange
      }, null, 8, [
        "hour",
        "minute",
        "second",
        "use-seconds",
        "readonly",
        "disabled",
        "is-hour-allowed",
        "is-minute-allowed",
        "is-second-allowed",
        "onChange"
      ])], 2))], 2)]),
      key: "0"
    } : void 0]), 1032, [
      "class",
      "model-value",
      "type",
      "multiple",
      "range",
      "allowed-dates",
      "min",
      "max",
      "first-day-of-week",
      "onChange"
    ])], 32)]),
    default: le(() => [U(t, {
      ref: "inputEl",
      "model-value": e.displayValue,
      size: e.size,
      variant: e.variant,
      placeholder: e.placeholder,
      line: e.line,
      hint: e.hint,
      "text-color": e.textColor,
      "focus-color": e.focusColor,
      "blur-color": e.blurColor,
      tabindex: e.tabindex,
      disabled: e.disabled || e.formDisabled,
      readonly: e.readonly || e.formReadonly,
      clearable: e.clearable,
      "is-force-focusing-effect": e.isFocusing,
      "is-force-error-effect": !!e.errorMessage,
      "is-show-form-details": !1,
      onFocus: e.handleFocus,
      onBlur: e.handleBlur,
      onClick: e.handleClick,
      onKeydown: e.handleKeydown,
      onClear: e.handleClear,
      onChange: e.handleChange,
      "onUpdate:modelValue": e.handleInput
    }, Or({
      "clear-icon": le(({ clear: s }) => [L("span", {
        class: p(e.n("clear-icon-container")),
        onMousedown: n[0] || (n[0] = Nn(() => {
        }, ["stop"])),
        onClick: n[1] || (n[1] = Nn(() => {
        }, ["stop"]))
      }, [F(e.$slots, "clear-icon", { clear: s }, () => [U(r, {
        class: p(e.n("clear-icon")),
        name: "close-circle",
        onClick: s
      }, null, 8, ["class", "onClick"])])], 34)]),
      "append-icon": le(() => [F(e.$slots, "append-icon", {}, () => [L("span", { class: p(e.n("calendar-icon-container")) }, [U(r, {
        class: p(e.n("calendar-icon")),
        name: "calendar-month-outline"
      }, null, 8, ["class"])], 2)])]),
      _: 2
    }, [e.$slots["prepend-icon"] ? {
      name: "prepend-icon",
      fn: le(() => [F(e.$slots, "prepend-icon")]),
      key: "0"
    } : void 0, e.$slots["extra-message"] ? {
      name: "extra-message",
      fn: le(() => [F(e.$slots, "extra-message")]),
      key: "1"
    } : void 0]), 1032, [
      "model-value",
      "size",
      "variant",
      "placeholder",
      "line",
      "hint",
      "text-color",
      "focus-color",
      "blur-color",
      "tabindex",
      "disabled",
      "readonly",
      "clearable",
      "is-force-focusing-effect",
      "is-force-error-effect",
      "onFocus",
      "onBlur",
      "onClick",
      "onKeydown",
      "onClear",
      "onChange",
      "onUpdate:modelValue"
    ])]),
    _: 3
  }, 8, [
    "show",
    "disabled",
    "popover-class"
  ]), U(l, { "error-message": e.errorMessage }, Or({ _: 2 }, [e.$slots["extra-message"] ? {
    name: "extra-message",
    fn: le(() => [F(e.$slots, "extra-message")]),
    key: "0"
  } : void 0]), 1032, ["error-message"])], 2);
}
var Gg = re({
  name: O3,
  components: {
    VarIcon: Je,
    VarInput: Ft,
    VarMenu: Yt,
    VarFormDetails: Hn,
    VarDatePicker: Bo,
    TimeSelect: P3
  },
  props: qg,
  setup(e) {
    const n = O(null), r = O(null), t = O(""), a = O(), o = O(!1), i = O(!1), { bindForm: l, form: s } = Kn(), { errorMessage: u, validateWithTrigger: d, validate: c, resetValidation: f } = xn(), v = C(() => {
      var K;
      return (K = s?.disabled.value) != null ? K : !1;
    }), g = C(() => {
      var K;
      return (K = s?.readonly.value) != null ? K : !1;
    }), h = C(() => e.disabled || v.value), m = C(() => e.readonly || g.value), w = C(() => e.type === "datetime"), $ = C(() => e.multiple && !w.value), y = C(() => $.value || e.range), T = C(() => w.value ? "date" : e.type), z = C(() => ce(e.min)), P = C(() => ce(e.max)), R = C(() => {
      var K;
      return !!((K = r.value) != null && K.rangeSelecting);
    }), H = C(() => w.value && e.range && (R.value || be().length < 2)), I = C(() => e.min ? Nr(e.min) : void 0), N = C(() => e.max ? Nr(e.max) : void 0), E = C(() => he(be()[0])), D = C(() => {
      const K = be();
      return [he(K[0]), he(K[1])];
    }), A = C(() => {
      const K = e.variant === "standard" ? ro("--standard-menu-margin") : e.variant === "filled" ? ro("--filled-menu-margin") : "";
      return [ro("--menu"), K].filter(Bt).join(" ");
    }), M = C(() => {
      const K = e.range ? e.rangeSeparator : e.separator;
      return t.value.split(K).map((ye) => ye.trim()).filter(Bt);
    }), B = {
      reset: yd,
      validate: Xa,
      resetValidation: f
    };
    ge(() => [
      e.modelValue,
      e.format,
      e.valueFormat,
      e.type,
      e.useSeconds,
      e.multiple,
      e.range,
      e.separator,
      e.rangeSeparator
    ], () => sn(), { immediate: !0 }), S(l, B);
    function j(K = e.type) {
      return K === "year" ? Ar.Year : K === "month" ? Ar.Month : K === "datetime" ? e.useSeconds ? Ar.Datetime : Ar.DatetimeMinute : Ar.Date;
    }
    function Y() {
      return w.value ? Ar.Date : j();
    }
    function q() {
      return e.format || j();
    }
    function ce(K) {
      return !K || !w.value ? K : Nr(K).format(Ar.Date);
    }
    function he(K) {
      var ye, Ne, De;
      return {
        hour: (ye = K?.hour()) != null ? ye : 0,
        minute: (Ne = K?.minute()) != null ? Ne : 0,
        second: (De = K?.second()) != null ? De : 0
      };
    }
    function de(K) {
      const ye = I.value, Ne = N.value;
      return ye && K.isBefore(ye) ? ye : Ne && K.isAfter(Ne) ? Ne : K;
    }
    function J(K, ye, Ne) {
      function De() {
        var an, Vn;
        const Br = ((an = K()) != null ? an : Nr()).format(Ar.Date);
        return (Vn = e.allowedTimes) == null ? void 0 : Vn.call(e, Br, Ne);
      }
      function rn(an, Vn) {
        var Br;
        const Jr = ye(), Dt = ((Br = K()) != null ? Br : Nr()).hour(an === "hour" ? Vn : Jr.hour).minute(an === "minute" ? Vn : Jr.minute).second(an === "second" ? Vn : Jr.second), Ga = I.value, na = N.value;
        if (Ga && Dt.endOf(an).isBefore(Ga) || na && Dt.startOf(an).isAfter(na)) return !1;
        const Sr = De();
        return an === "hour" ? Sr?.hours ? Sr.hours(Vn) : !0 : an === "minute" ? Sr?.minutes ? Sr.minutes(Vn, Jr.hour) : !0 : Sr?.seconds ? Sr.seconds(Vn, Jr.minute, Jr.hour) : !0;
      }
      return {
        isHourAllowed: (an) => rn("hour", an),
        isMinuteAllowed: (an) => rn("minute", an),
        isSecondAllowed: (an) => rn("second", an)
      };
    }
    const ne = J(() => be()[0], () => E.value), pe = J(() => be()[0], () => D.value[0], "start"), ze = J(() => be()[1], () => D.value[1], "end");
    function W(K, ye) {
      return de(K.hour(ye.hour).minute(ye.minute).second(ye.second).millisecond(0));
    }
    function ae(K, ye, Ne) {
      return Ne ? [K] : [K, ...Array.from({ length: ye }, (De, rn) => rn).filter((De) => De !== K)];
    }
    function Ee(K, ye) {
      const Ne = I.value, De = N.value, rn = K.hour(), an = K.minute(), Vn = K.second();
      return (!Ne || !K.isBefore(Ne)) && (!De || !K.isAfter(De)) && (!ye.hours || ye.hours(rn)) && (!ye.minutes || ye.minutes(an, rn)) && (!e.useSeconds || !ye.seconds || ye.seconds(Vn, an, rn)) && (!e.allowedDates || e.allowedDates(K.format(Y())));
    }
    function je(K, ye, Ne, De) {
      var rn, an;
      const Vn = K.format(Ar.Date), Br = (an = (rn = e.allowedTimes) == null ? void 0 : rn.call(e, Vn, Ne)) != null ? an : {}, Jr = ae(ye.hour, 24, De === "hour" || De === "minute" || De === "second");
      for (const Dt of Jr) {
        if (Br.hours && !Br.hours(Dt)) continue;
        const Ga = ae(ye.minute, 60, De === "minute" || De === "second");
        for (const na of Ga) {
          if (Br.minutes && !Br.minutes(na, Dt)) continue;
          const Sr = e.useSeconds ? ae(ye.second, 60, De === "second") : [0];
          for (const w0 of Sr) {
            const wd = K.hour(Dt).minute(na).second(w0).millisecond(0);
            if (Ee(wd, Br)) return wd;
          }
        }
      }
    }
    function nn(K) {
      return e.range ? [...K].sort((ye, Ne) => ye.valueOf() - Ne.valueOf()) : K;
    }
    function Xe(K) {
      const ye = nn(K);
      if (e.range)
        return !ve(ye[0], "start") || !ve(ye[1], "end") ? !1 : (a.value = ye.map((De) => De.format(Y())), t.value = ye.map((De) => De.format(q())).join(e.rangeSeparator), ln(ye.map(ue)), !0);
      const [Ne] = ye;
      return ve(Ne) ? (a.value = Ne.format(Y()), t.value = Ne.format(q()), ln(ue(Ne)), !0) : !1;
    }
    function en(K, ye) {
      if (h.value || m.value) return;
      const [Ne] = be(), De = Ne ?? Nr(), rn = ye ? je(De, K, void 0, ye) : W(De, K);
      rn && Xe([rn]);
    }
    function tn(K, ye, Ne) {
      if (h.value || m.value) return;
      const De = be();
      if (De.length < 2) return;
      const rn = [...De], an = K === 0 ? "start" : "end", Vn = Ne ? je(De[K], ye, an, Ne) : W(De[K], ye);
      Vn && (rn[K] = Vn, Xe(rn));
    }
    function ke(K, ye) {
      const Ne = Nr(K, ye, !0);
      return Ne.isValid() ? Ne : void 0;
    }
    function _(K, ye) {
      var Ne;
      if (!w.value || !e.allowedTimes) return !0;
      const De = (Ne = e.allowedTimes(K.format(Ar.Date), ye)) != null ? Ne : {}, rn = K.hour(), an = K.minute(), Vn = K.second();
      return (!De.hours || De.hours(rn)) && (!De.minutes || De.minutes(an, rn)) && (!e.useSeconds || !De.seconds || De.seconds(Vn, an, rn));
    }
    function ve(K, ye) {
      const Ne = I.value, De = N.value, rn = e.type === "year" ? "year" : e.type === "month" ? "month" : e.type === "date" ? "day" : void 0;
      return !(Ne && (rn ? K.isBefore(Ne, rn) : K.isBefore(Ne)) || De && (rn ? K.isAfter(De, rn) : K.isAfter(De)) || e.allowedDates && !e.allowedDates(K.format(Y())) || !_(K, ye));
    }
    function x(K) {
      var ye;
      if (!(K == null || K === "")) {
        if (Jl(K) || tr(K)) {
          const Ne = Nr(K);
          return Ne.isValid() ? Ne : void 0;
        }
        return ke(K, (ye = e.valueFormat) != null ? ye : q());
      }
    }
    function ue(K) {
      return e.valueFormat === "timestamp" ? K.valueOf() : e.valueFormat === "date" ? K.toDate() : e.valueFormat ? K.format(e.valueFormat) : K.format(q());
    }
    function be() {
      if (y.value) return (Ke(e.modelValue) ? e.modelValue : []).map(x).filter(Bt);
      const K = Ke(e.modelValue) ? void 0 : x(e.modelValue);
      return K ? [K] : [];
    }
    function Ae(K) {
      t.value = K.map((ye) => ye.format(q())).join(e.range ? e.rangeSeparator : e.separator);
    }
    function sn() {
      const K = be();
      if (y.value) a.value = K.map((ye) => ye.format(Y()));
      else {
        const [ye] = K;
        a.value = ye ? ye.format(Y()) : void 0;
      }
      i.value || Ae(K);
    }
    function ln(K) {
      Dd(K, e.modelValue) || (S(e["onUpdate:modelValue"], K), S(e.onChange, K), In("onChange"));
    }
    function In(K) {
      Ve(() => {
        const { validateTrigger: ye, rules: Ne, modelValue: De } = e;
        d(ye, K, Ne, De);
      });
    }
    function Cr(K) {
      i.value = !0, S(e.onFocus, K), In("onFocus");
    }
    function mr(K) {
      i.value = !1, o.value = !1, S(e.onBlur, K), In("onBlur");
    }
    function dr() {
      h.value || m.value || (o.value = !0, Ve(() => {
        var K;
        return (K = r.value) == null ? void 0 : K.syncModelValue();
      }), In("onClick"));
    }
    function _n(K) {
      h.value || m.value || K.key !== "Enter" || (Ze(K), o.value = !0, Ve(() => {
        var ye;
        return (ye = r.value) == null ? void 0 : ye.syncModelValue();
      }));
    }
    function Re(K) {
      const ye = ke(K, q());
      !ye || !ve(ye) || (a.value = ye.format(Y()), ln(ue(ye)));
    }
    function un() {
      if (e.range ? M.value.length !== 2 : !M.value.length) return;
      const K = M.value.map((De) => ke(De, q()));
      if (K.some((De) => !De)) return;
      const ye = K.filter(Bt);
      if (e.range && ye[0].isAfter(ye[1]) || ye.some((De, rn) => !ve(De, e.range ? rn === 0 ? "start" : "end" : void 0))) return;
      const Ne = ye.map(ue);
      a.value = ye.map((De) => De.format(Y())), ln(Ne);
    }
    function ee(K) {
      if (!(h.value || m.value) && K !== t.value) {
        if (t.value = K, K === "") {
          jr(), ln(jn()), In("onInput");
          return;
        }
        y.value ? un() : Re(K), In("onInput");
      }
    }
    function we() {
      h.value || m.value || Ae(be());
    }
    function ie(K) {
      if (K.length < 2) return;
      const ye = D.value, Ne = K.map((De, rn) => {
        var an;
        return je(De, (an = ye[rn]) != null ? an : he(), rn === 0 ? "start" : "end");
      });
      Ne.every(Bt) && Xe(Ne.filter(Bt)) || sn();
    }
    function Ce(K) {
      const ye = K.map((De) => Nr(De, Y(), !0)).filter((De) => De.isValid());
      if (w.value && e.range) {
        ie(ye);
        return;
      }
      const Ne = ye.map(ue);
      t.value = ye.map((De) => De.format(q())).join(e.range ? e.rangeSeparator : e.separator), ln(Ne);
    }
    function Ye(K) {
      const ye = je(K, E.value);
      ye && Xe([ye]) || sn();
    }
    function dn(K) {
      const ye = Nr(K, Y(), !0);
      if (ye.isValid()) {
        if (w.value) {
          Ye(ye);
          return;
        }
        t.value = ye.format(q()), ln(ue(ye)), y.value || (o.value = !1);
      }
    }
    function Rn(K) {
      if (!(h.value || m.value)) {
        if (a.value = K, Ke(K)) {
          Ce(K);
          return;
        }
        dn(K);
      }
    }
    function jn() {
      return y.value ? [] : void 0;
    }
    function jr() {
      t.value = "", a.value = y.value ? [] : void 0;
    }
    function Ka() {
      if (h.value || m.value || !e.clearable) return;
      jr(), o.value = !1;
      const K = jn();
      S(e["onUpdate:modelValue"], K), S(e.onClear, ""), S(e.onChange, K), In("onChange"), In("onClear");
    }
    function qa() {
      var K;
      (K = n.value) == null || K.focus();
    }
    function Nl() {
      var K;
      (K = n.value) == null || K.blur();
    }
    function Et() {
      var K;
      (K = n.value) == null || K.select();
    }
    function Xa() {
      return c(e.rules, e.modelValue);
    }
    function yd() {
      const K = jn();
      jr(), o.value = !1, !Dd(e.modelValue, K) && S(e["onUpdate:modelValue"], K), f();
    }
    return {
      inputEl: n,
      picker: r,
      displayValue: t,
      pickerValue: a,
      showMenu: o,
      isFocusing: i,
      rangeSelecting: R,
      isRangeTimeSelectDisabled: H,
      formDisabled: v,
      formReadonly: g,
      errorMessage: u,
      menuPopoverClass: A,
      isDatetime: w,
      isMultiple: $,
      pickerType: T,
      pickerMin: z,
      pickerMax: P,
      singleTime: E,
      rangeTimes: D,
      singleAllowFns: ne,
      startAllowFns: pe,
      endAllowFns: ze,
      n: ro,
      classes: z3,
      handleTimeChange: en,
      handleRangeTimeChange: tn,
      handleFocus: Cr,
      handleBlur: mr,
      handleClick: dr,
      handleKeydown: _n,
      handleInput: ee,
      handleChange: we,
      handlePickerChange: Rn,
      handleClear: Ka,
      focus: qa,
      blur: Nl,
      select: Et,
      validate: Xa,
      resetValidation: f,
      reset: yd
    };
  }
});
Gg.render = T3;
var Vi = Gg;
se(Vi);
fe(Vi, qg);
var gN = Vi, Fs = Vi, E3 = Object.defineProperty, Nf = Object.getOwnPropertySymbols, D3 = Object.prototype.hasOwnProperty, B3 = Object.prototype.propertyIsEnumerable, Rf = (e, n, r) => n in e ? E3(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, I3 = (e, n) => {
  for (var r in n || (n = {})) D3.call(n, r) && Rf(e, r, n[r]);
  if (Nf)
    for (var r of Nf(n)) B3.call(n, r) && Rf(e, r, n[r]);
  return e;
}, Zg = I3({
  show: Boolean,
  width: [Number, String],
  title: String,
  message: String,
  messageAlign: {
    type: String,
    default: "left"
  },
  confirmButton: {
    type: Boolean,
    default: !0
  },
  cancelButton: {
    type: Boolean,
    default: !0
  },
  confirmButtonText: String,
  cancelButtonText: String,
  confirmButtonTextColor: String,
  cancelButtonTextColor: String,
  confirmButtonColor: String,
  cancelButtonColor: String,
  confirmButtonProps: Object,
  cancelButtonProps: Object,
  confirmButtonLoading: Boolean,
  cancelButtonLoading: Boolean,
  confirmButtonDisabled: Boolean,
  cancelButtonDisabled: Boolean,
  dialogClass: String,
  dialogStyle: Object,
  onBeforeClose: V(),
  onConfirm: V(),
  onCancel: V(),
  "onUpdate:show": V()
}, He(xt, [
  "overlay",
  "overlayClass",
  "overlayStyle",
  "lockScroll",
  "closeOnClickOverlay",
  "closeOnKeyEscape",
  "teleport",
  "onOpen",
  "onClose",
  "onOpened",
  "onClosed",
  "onClickOverlay",
  "onKeyEscape",
  "onRouteChange"
])), M3 = Object.defineProperty, A3 = Object.defineProperties, N3 = Object.getOwnPropertyDescriptors, Vf = Object.getOwnPropertySymbols, R3 = Object.prototype.hasOwnProperty, V3 = Object.prototype.propertyIsEnumerable, Lf = (e, n, r) => n in e ? M3(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, Hs = (e, n) => {
  for (var r in n || (n = {})) R3.call(n, r) && Lf(e, r, n[r]);
  if (Vf)
    for (var r of Vf(n)) V3.call(n, r) && Lf(e, r, n[r]);
  return e;
}, Ff = (e, n) => A3(e, N3(n)), { name: L3, n: F3, classes: H3 } = te("dialog");
function U3(e, n) {
  const r = Q("var-button"), t = Q("var-popup");
  return b(), $e(t, {
    class: p(e.n("popup")),
    "var-dialog-cover": "",
    show: e.popupShow,
    overlay: e.overlay,
    "overlay-class": e.overlayClass,
    "overlay-style": e.overlayStyle,
    "lock-scroll": e.lockScroll,
    "close-on-click-overlay": e.popupCloseOnClickOverlay,
    "close-on-key-escape": !1,
    teleport: e.teleport,
    onOpen: e.onOpen,
    onClose: e.onClose,
    onClosed: e.onClosed,
    onOpened: e.onOpened,
    onKeyEscape: e.handleKeyEscape,
    onRouteChange: e.onRouteChange,
    onClickOverlay: e.handleClickOverlay
  }, {
    default: le(() => [L("div", Ge({
      class: e.classes(e.n("$--box"), e.n(), e.dialogClass),
      style: Hs({ width: e.toSizeUnit(e.width) }, e.dialogStyle)
    }, e.$attrs), [
      L("div", { class: p(e.n("title")) }, [F(e.$slots, "title", {}, () => {
        var a;
        return [Fe(me((a = e.title) != null ? a : (e.pt ? e.pt : e.t)("dialogTitle")), 1)];
      })], 2),
      L("div", {
        class: p(e.n("message")),
        style: Z({ textAlign: e.messageAlign })
      }, [F(e.$slots, "default", {}, () => [Fe(me(e.message), 1)])], 6),
      F(e.$slots, "actions", {
        slotClass: e.n("actions"),
        cancel: e.cancel,
        confirm: e.confirm
      }, () => [L("div", { class: p(e.n("actions")) }, [e.cancelButton ? (b(), $e(r, Ge({ key: 0 }, e.cancelButtonNormalizedProps, {
        class: e.classes(e.n("button"), e.n("cancel-button"), [e.cancelButtonProps != null, e.n("--with-button-props")]),
        "var-dialog-cover": "",
        onClick: e.cancel
      }), {
        default: le(() => {
          var a;
          return [Fe(me((a = e.cancelButtonText) != null ? a : (e.pt ? e.pt : e.t)("dialogCancelButtonText")), 1)];
        }),
        _: 1
      }, 16, ["class", "onClick"])) : X("v-if", !0), e.confirmButton ? (b(), $e(r, Ge({ key: 1 }, e.confirmButtonNormalizedProps, {
        class: e.classes(e.n("button"), e.n("confirm-button"), [e.confirmButtonProps != null, e.n("--with-button-props")]),
        "var-dialog-cover": "",
        onClick: e.confirm
      }), {
        default: le(() => {
          var a;
          return [Fe(me((a = e.confirmButtonText) != null ? a : (e.pt ? e.pt : e.t)("dialogConfirmButtonText")), 1)];
        }),
        _: 1
      }, 16, ["class", "onClick"])) : X("v-if", !0)], 2)])
    ], 16)]),
    _: 3
  }, 8, [
    "class",
    "show",
    "overlay",
    "overlay-class",
    "overlay-style",
    "lock-scroll",
    "close-on-click-overlay",
    "teleport",
    "onOpen",
    "onClose",
    "onClosed",
    "onOpened",
    "onKeyEscape",
    "onRouteChange",
    "onClickOverlay"
  ]);
}
var Jg = re({
  name: L3,
  components: {
    VarPopup: st,
    VarButton: Jn
  },
  inheritAttrs: !1,
  props: Zg,
  setup(e) {
    const { t: n } = $r(), r = O(!1), t = O(!1), a = wn(e, "confirmButtonLoading"), o = wn(e, "cancelButtonLoading"), i = wn(e, "confirmButtonDisabled"), l = wn(e, "cancelButtonDisabled"), s = C(() => {
      var m, w, $, y, T, z;
      return Ff(Hs({ text: !0 }, e.confirmButtonProps), {
        textColor: (w = e.confirmButtonTextColor) != null ? w : (m = e.confirmButtonProps) == null ? void 0 : m.textColor,
        color: (y = e.confirmButtonColor) != null ? y : ($ = e.confirmButtonProps) == null ? void 0 : $.color,
        loading: a.value || ((T = e.confirmButtonProps) == null ? void 0 : T.loading),
        disabled: i.value || ((z = e.confirmButtonProps) == null ? void 0 : z.disabled)
      });
    }), u = C(() => {
      var m, w, $, y, T, z;
      return Ff(Hs({ text: !0 }, e.cancelButtonProps), {
        textColor: (w = e.cancelButtonTextColor) != null ? w : (m = e.cancelButtonProps) == null ? void 0 : m.textColor,
        color: (y = e.cancelButtonColor) != null ? y : ($ = e.cancelButtonProps) == null ? void 0 : $.color,
        loading: o.value || ((T = e.cancelButtonProps) == null ? void 0 : T.loading),
        disabled: l.value || ((z = e.cancelButtonProps) == null ? void 0 : z.disabled)
      });
    }), d = {
      confirmButtonLoading: a,
      cancelButtonLoading: o,
      confirmButtonDisabled: i,
      cancelButtonDisabled: l
    };
    ge(() => e.show, (m) => {
      r.value = m;
    }, { immediate: !0 }), ge(() => e.closeOnClickOverlay, (m) => {
      if (e.onBeforeClose != null) {
        t.value = !1;
        return;
      }
      t.value = m;
    }, { immediate: !0 });
    function c() {
      return S(e["onUpdate:show"], !1);
    }
    function f() {
      const { closeOnClickOverlay: m, onClickOverlay: w, onBeforeClose: $ } = e;
      if (S(w), !!m) {
        if ($ != null) {
          S($, "close", c, d);
          return;
        }
        S(e["onUpdate:show"], !1);
      }
    }
    function v() {
      const { onBeforeClose: m, onConfirm: w } = e;
      if (S(w), m != null) {
        S(m, "confirm", c, d);
        return;
      }
      S(e["onUpdate:show"], !1);
    }
    function g() {
      const { onBeforeClose: m, onCancel: w } = e;
      if (S(w), m != null) {
        S(m, "cancel", c, d);
        return;
      }
      S(e["onUpdate:show"], !1);
    }
    function h() {
      S(e.onKeyEscape), e.closeOnKeyEscape && g();
    }
    return {
      popupShow: r,
      popupCloseOnClickOverlay: t,
      confirmButtonLoading: a,
      cancelButtonLoading: o,
      confirmButtonDisabled: i,
      cancelButtonDisabled: l,
      confirmButtonNormalizedProps: s,
      cancelButtonNormalizedProps: u,
      pt: n,
      t: mn,
      n: F3,
      classes: H3,
      handleClickOverlay: f,
      confirm: v,
      cancel: g,
      toSizeUnit: Te,
      handleKeyEscape: h
    };
  }
});
Jg.render = U3;
var ja = Jg, j3 = Object.defineProperty, Y3 = Object.defineProperties, W3 = Object.getOwnPropertyDescriptors, Hf = Object.getOwnPropertySymbols, K3 = Object.prototype.hasOwnProperty, q3 = Object.prototype.propertyIsEnumerable, Uf = (e, n, r) => n in e ? j3(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, Wl = (e, n) => {
  for (var r in n || (n = {})) K3.call(n, r) && Uf(e, r, n[r]);
  if (Hf)
    for (var r of Hf(n)) q3.call(n, r) && Uf(e, r, n[r]);
  return e;
}, X3 = (e, n) => Y3(e, W3(n)), rt, Io = {};
function G3(e = {}) {
  return On(e) ? X3(Wl({}, Io), { message: e }) : Wl(Wl({}, Io), e);
}
function gt(e) {
  return Dr() ? new Promise((n) => {
    gt.close();
    const r = G3(e), t = Cn(r);
    t.teleport = "body", rt = t;
    const { unmountInstance: a } = Qt(ja, t, {
      onConfirm: () => {
        S(t.onConfirm), n("confirm");
      },
      onCancel: () => {
        S(t.onCancel), n("cancel");
      },
      onClose: () => {
        S(t.onClose), n("close");
      },
      onClosed: () => {
        S(t.onClosed), a(), rt === t && (rt = null);
      },
      onRouteChange: () => {
        a(), rt === t && (rt = null);
      },
      "onUpdate:show": (o) => {
        t.show = o;
      }
    });
    t.show = !0;
  }) : Promise.resolve();
}
gt.setDefaultOptions = function(e) {
  Io = e;
};
gt.resetDefaultOptions = function() {
  Io = {};
};
gt.close = function() {
  if (rt != null) {
    const e = rt;
    rt = null, Ve().then(() => {
      e.show = !1;
    });
  }
};
gt.Component = ja;
se(ja);
se(ja, gt);
fe(gt, Zg);
var hN = ja, Us = gt, Qg = {
  inset: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !1
  },
  vertical: Boolean,
  description: String,
  margin: String,
  dashed: Boolean,
  hairline: Boolean
}, { name: Z3, n: J3, classes: Q3 } = te("divider");
function x3(e, n) {
  return b(), k("div", {
    class: p(e.classes(e.n(), e.n("$--box"), [e.vertical, e.n("--vertical")], [e.withText, e.n("--with-text")], [e.withPresetInset, e.n("--inset")], [e.dashed, e.n("--dashed")], [e.hairline, e.n("--hairline")])),
    style: Z(e.style),
    role: "separator"
  }, [e.vertical ? X("v-if", !0) : F(e.$slots, "default", { key: 0 }, () => [e.description ? (b(), k("span", {
    key: 0,
    class: p(e.n("text"))
  }, me(e.description), 3)) : X("v-if", !0)])], 6);
}
var xg = re({
  name: Z3,
  props: Qg,
  setup(e, { slots: n }) {
    const r = O(!1), t = C(() => {
      const { vertical: i, inset: l } = e;
      return !i && l === !0;
    }), a = C(() => {
      const { inset: i, vertical: l, margin: s } = e;
      if (Ba(i) || l) return { margin: s };
      const u = G(i), d = Math.abs(u) + (i + "").replace(u + "", "");
      return {
        margin: s,
        width: `calc(100% - ${Te(d)})`,
        left: u > 0 ? Te(d) : Te(0)
      };
    });
    zn(o), zt(o);
    function o() {
      const { description: i, vertical: l } = e;
      r.value = (n.default || i != null) && !l;
    }
    return {
      n: J3,
      classes: Q3,
      withText: r,
      style: a,
      withPresetInset: t
    };
  }
});
xg.render = x3;
var Li = xg;
se(Li);
fe(Li, Qg);
var bN = Li, js = Li, _g = {
  direction: {
    type: String,
    default: "xy"
  },
  attraction: String,
  disabled: Boolean,
  boundary: {
    type: Object,
    default: () => ({
      top: 0,
      bottom: 0,
      left: 0,
      right: 0
    })
  },
  zIndex: {
    type: [Number, String],
    default: 90
  },
  teleport: {
    type: [
      String,
      Object,
      Boolean
    ],
    default: "body"
  },
  onClick: V()
}, _3 = Object.defineProperty, eO = Object.defineProperties, nO = Object.getOwnPropertyDescriptors, jf = Object.getOwnPropertySymbols, rO = Object.prototype.hasOwnProperty, tO = Object.prototype.propertyIsEnumerable, Yf = (e, n, r) => n in e ? _3(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, Wf = (e, n) => {
  for (var r in n || (n = {})) rO.call(n, r) && Yf(e, r, n[r]);
  if (jf)
    for (var r of jf(n)) tO.call(n, r) && Yf(e, r, n[r]);
  return e;
}, Kf = (e, n) => eO(e, nO(n)), { name: aO, n: oO, classes: iO } = te("drag");
function lO(e, n) {
  return b(), $e(Hr, {
    to: e.teleport === !1 ? void 0 : e.teleport,
    disabled: e.teleportDisabled || e.teleport === !1
  }, [L("div", Ge({
    ref: "drag",
    class: e.classes(e.n(), e.n("$--box"), [e.enableTransition, e.n("--transition")]),
    style: { "z-index": e.zIndex }
  }, e.getAttrs(), {
    onTouchstart: n[0] || (n[0] = (...r) => e.handleTouchstart && e.handleTouchstart(...r)),
    onTouchmove: n[1] || (n[1] = (...r) => e.handleTouchmove && e.handleTouchmove(...r)),
    onTouchend: n[2] || (n[2] = (...r) => e.handleTouchend && e.handleTouchend(...r)),
    onTouchcancel: n[3] || (n[3] = (...r) => e.handleTouchend && e.handleTouchend(...r)),
    onClick: n[4] || (n[4] = (...r) => e.handleClick && e.handleClick(...r))
  }), [F(e.$slots, "default")], 16)], 8, ["to", "disabled"]);
}
var eh = re({
  name: aO,
  inheritAttrs: !1,
  props: _g,
  setup(e, { attrs: n }) {
    const r = O(null), t = O(0), a = O(0), o = O(!1), i = O(!1), { touching: l, dragging: s, moveX: u, moveY: d, startTouch: c, moveTouch: f, endTouch: v, resetTouch: g } = Jt(), { disabled: h } = Tt(), m = Cn({
      top: 0,
      bottom: 0,
      left: 0,
      right: 0
    });
    ge(() => e.boundary, N), kr(D), zn(() => {
      N(), D();
    });
    function w(M) {
      e.disabled || (c(M), z());
    }
    function $(M) {
      !l.value || e.disabled || (f(M), Ze(M), i.value = !1, o.value = !0, e.direction.includes("x") && (t.value += u.value), e.direction.includes("y") && (a.value += d.value), I());
    }
    function y() {
      e.disabled || (v(), i.value = !0, H());
    }
    function T(M) {
      s.value || S(e.onClick, M);
    }
    function z() {
      const { left: M, top: B } = P();
      t.value = M, a.value = B;
    }
    function P() {
      const M = $n(r.value), B = $n(window), j = M.top - B.top, Y = B.bottom - M.bottom, q = M.left - B.left, ce = B.right - M.right, { width: he, height: de } = M, { width: J, height: ne } = B;
      return {
        top: j,
        bottom: Y,
        left: q,
        right: ce,
        width: he,
        height: de,
        halfWidth: he / 2,
        halfHeight: de / 2,
        windowWidth: J,
        windowHeight: ne
      };
    }
    function R() {
      const M = P(), B = m.left, j = M.windowWidth - m.right - M.width, Y = m.top, q = M.windowHeight - m.bottom - M.height;
      return {
        minX: B,
        minY: Y,
        maxX: B < j ? j : B,
        maxY: Y < q ? q : Y
      };
    }
    function H() {
      if (e.attraction == null) return;
      const { halfWidth: M, halfHeight: B, top: j, bottom: Y, left: q, right: ce } = P(), { minX: he, minY: de, maxX: J, maxY: ne } = R(), pe = q + M - m.left, ze = ce + M - m.right, W = j + B - m.top, ae = Y + B - m.bottom, Ee = pe <= ze, je = W <= ae;
      e.attraction.includes("x") && (t.value = Ee ? he : J), e.attraction.includes("y") && (a.value = je ? de : ne);
    }
    function I() {
      const { minX: M, minY: B, maxX: j, maxY: Y } = R();
      t.value = hn(t.value, M, j), a.value = hn(a.value, B, Y);
    }
    function N() {
      const { top: M = 0, bottom: B = 0, left: j = 0, right: Y = 0 } = e.boundary;
      m.top = vn(M), m.bottom = vn(B), m.left = vn(j), m.right = vn(Y);
    }
    function E() {
      var M;
      const B = (M = n.style) != null ? M : {};
      return Kf(Wf({}, n), { style: Kf(Wf({}, B), {
        top: o.value ? 0 : B.top,
        left: o.value ? 0 : B.left,
        right: o.value ? "auto" : B.right,
        bottom: o.value ? "auto" : B.bottom,
        transform: o.value ? `translate(${t.value}px, ${a.value}px)` : B.transform
      }) });
    }
    function D() {
      o.value && (z(), I());
    }
    function A() {
      g(), i.value = !1, o.value = !1, t.value = 0, a.value = 0;
    }
    return {
      drag: r,
      x: t,
      y: a,
      enableTransition: i,
      dragging: s,
      teleportDisabled: h,
      n: oO,
      classes: iO,
      getAttrs: E,
      handleTouchstart: w,
      handleTouchmove: $,
      handleTouchend: y,
      handleClick: T,
      resize: D,
      reset: A
    };
  }
});
eh.render = lO;
var Fi = eh;
se(Fi);
fe(Fi, _g);
var yN = Fi, Mo = Fi, nh = {
  type: {
    type: String,
    default: "default"
  },
  color: String,
  textColor: String,
  content: String,
  show: Boolean,
  disabled: Boolean,
  trigger: {
    type: String,
    default: "hover"
  },
  reference: [String, Object],
  placement: {
    type: String,
    default: "bottom"
  },
  strategy: {
    type: String,
    default: "absolute"
  },
  offsetX: {
    type: [Number, String],
    default: 0
  },
  offsetY: {
    type: [Number, String],
    default: 0
  },
  teleport: {
    type: [
      String,
      Object,
      Boolean
    ],
    default: "body"
  },
  sameWidth: Boolean,
  closeOnClickReference: Boolean,
  closeOnKeyEscape: {
    type: Boolean,
    default: !0
  },
  onOpen: V(),
  onOpened: V(),
  onClose: V(),
  onClosed: V(),
  onClickOutside: V(),
  "onUpdate:show": V()
}, { name: sO, n: uO, classes: dO } = te("tooltip");
function cO(e, n) {
  return b(), k("div", {
    ref: "host",
    class: p(e.classes(e.n(), e.n("$--box")))
  }, [F(e.$slots, "default"), (b(), $e(Hr, {
    to: e.teleport === !1 ? void 0 : e.teleport,
    disabled: e.teleportDisabled || e.teleport === !1
  }, [U(bn, {
    name: e.n(),
    onAfterEnter: e.onOpened,
    onAfterLeave: e.handleClosed,
    persisted: ""
  }, {
    default: le(() => [qe(L("div", {
      ref: "popover",
      class: p(e.classes(e.n("tooltip"), e.n("$--box"))),
      style: Z({ zIndex: e.zIndex }),
      onClick: n[0] || (n[0] = Nn(() => {
      }, ["stop"])),
      onMouseenter: n[1] || (n[1] = (...r) => e.handlePopoverMouseenter && e.handlePopoverMouseenter(...r)),
      onMouseleave: n[2] || (n[2] = (...r) => e.handlePopoverMouseleave && e.handlePopoverMouseleave(...r))
    }, [L("div", {
      style: Z({
        background: e.color,
        color: e.textColor,
        width: e.sameWidth ? e.toSizeUnit(Math.ceil(e.referenceSize.width)) : void 0
      }),
      class: p(e.classes(e.n("content-container"), e.n(`--${e.type}`))),
      role: "tooltip"
    }, [F(e.$slots, "content", {}, () => [Fe(me(e.content), 1)])], 6)], 38), [[wr, e.show]])]),
    _: 3
  }, 8, [
    "name",
    "onAfterEnter",
    "onAfterLeave"
  ])], 8, ["to", "disabled"]))], 2);
}
var rh = re({
  name: sO,
  props: nh,
  setup(e) {
    const { disabled: n } = Tt(), { popover: r, host: t, referenceSize: a, show: o, zIndex: i, handlePopoverMouseenter: l, handlePopoverMouseleave: s, handlePopoverClose: u, handleClosed: d, open: c, close: f, resize: v, setReference: g } = tm(e);
    return {
      popover: r,
      host: t,
      referenceSize: a,
      show: o,
      zIndex: i,
      teleportDisabled: n,
      toSizeUnit: Te,
      n: uO,
      classes: dO,
      handlePopoverClose: u,
      handlePopoverMouseenter: l,
      handlePopoverMouseleave: s,
      handleClosed: d,
      resize: v,
      open: c,
      close: f,
      setReference: g
    };
  }
});
rh.render = cO;
var Hi = rh;
se(Hi);
fe(Hi, nh);
var wN = Hi, Ao = Hi, th = {
  expand: Boolean,
  expandTrigger: String,
  expandableOnOverflow: Boolean,
  lineClamp: [Number, String],
  tooltipOnOverflow: Boolean,
  tooltip: {
    type: [Object, Boolean],
    default: !0
  },
  "onUpdate:expand": V()
}, fO = Object.defineProperty, qf = Object.getOwnPropertySymbols, vO = Object.prototype.hasOwnProperty, pO = Object.prototype.propertyIsEnumerable, Xf = (e, n, r) => n in e ? fO(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, mO = (e, n) => {
  for (var r in n || (n = {})) vO.call(n, r) && Xf(e, r, n[r]);
  if (qf)
    for (var r of qf(n)) pO.call(n, r) && Xf(e, r, n[r]);
  return e;
}, { name: gO, n: hO, classes: bO } = te("ellipsis"), yO = { key: 0 };
function wO(e, n) {
  const r = Q("var-tooltip");
  return b(), $e(r, Ge({
    ref: "rootRef",
    class: e.classes(e.n(), [
      e.lineClamp,
      e.n("--clamp"),
      e.n("--line")
    ], [e.clickable, e.n("--cursor")], [e.expanding, e.n("--expand")]),
    "var-ellipsis-cover": "",
    style: e.rootStyles
  }, e.tooltipProps, { onClick: e.handleClick }), {
    content: le(() => [F(e.$slots, "tooltip-content", {}, () => {
      var t;
      return [(t = e.tooltipProps) != null && t.content ? (b(), k("span", yO, me(e.tooltipProps.content), 1)) : F(e.$slots, "default", { key: 1 })];
    })]),
    default: le(() => [L("span", null, [F(e.$slots, "default")])]),
    _: 3
  }, 16, [
    "class",
    "style",
    "onClick"
  ]);
}
var ah = re({
  name: gO,
  components: { VarTooltip: Ao },
  props: th,
  setup(e) {
    const n = O(null), r = O(!1), t = wn(e, "expand");
    let a;
    const o = C(() => !!e.expandTrigger && (!e.expandableOnOverflow || r.value || t.value)), i = C(() => e.lineClamp ? { "-webkit-line-clamp": e.lineClamp } : {}), l = C(() => e.tooltip === !1 || e.tooltipOnOverflow && !r.value ? { disabled: !0 } : e.tooltip === !0 ? { sameWidth: !0 } : mO({ sameWidth: !0 }, e.tooltip));
    function s() {
      var f;
      return n.value ? (f = n.value.$el) != null ? f : n.value : null;
    }
    function u() {
      const f = s();
      if (!f) return;
      const v = e.lineClamp ? f.scrollHeight > f.clientHeight : f.scrollWidth > f.clientWidth;
      v !== r.value && (r.value = v);
    }
    function d() {
      o.value && (t.value = !t.value);
    }
    function c(f) {
      var v;
      const g = (v = f[0]) == null ? void 0 : v.contentRect.width;
      g !== void 0 && g !== a && a !== void 0 && e.expandableOnOverflow && t.value && (t.value = !1), a = g, u();
    }
    return Yu(s, c), ge(() => e.lineClamp, u), zn(u), zt(u), {
      rootRef: n,
      truncated: r,
      clickable: o,
      tooltipProps: l,
      expanding: t,
      rootStyles: i,
      n: hO,
      classes: bO,
      handleClick: d,
      handleResize: c
    };
  }
});
ah.render = wO;
var Ui = ah;
se(Ui);
fe(Ui, th);
var kN = Ui, Ys = Ui, oh = {
  active: Boolean,
  show: {
    type: Boolean,
    default: !0
  },
  drag: {
    type: [Object, Boolean],
    default: !1
  },
  type: {
    type: String,
    default: "primary"
  },
  position: {
    type: String,
    default: "right-bottom"
  },
  direction: {
    type: String,
    default: "top"
  },
  trigger: {
    type: String,
    default: "click"
  },
  disabled: Boolean,
  color: String,
  inactiveIcon: {
    type: String,
    default: "plus"
  },
  activeIcon: {
    type: String,
    default: "window-close"
  },
  inactiveIconSize: He(gn, "size"),
  activeIconSize: He(gn, "size"),
  inactiveIconNamespace: He(gn, "namespace"),
  activeIconNamespace: He(gn, "namespace"),
  fixed: {
    type: Boolean,
    default: !0
  },
  zIndex: {
    type: [Number, String],
    default: 90
  },
  top: [Number, String],
  bottom: [Number, String],
  left: [Number, String],
  right: [Number, String],
  elevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !0
  },
  safeArea: Boolean,
  teleport: {
    type: [
      String,
      Object,
      Boolean
    ],
    default: "body"
  },
  onClick: V(),
  onOpen: V(),
  onOpened: V(),
  onClose: V(),
  onClosed: V(),
  "onUpdate:active": V()
}, { name: kO, classes: Kl, n: cr } = te("fab"), ji = re({
  name: kO,
  inheritAttrs: !1,
  props: oh,
  setup(e, { slots: n, attrs: r }) {
    const t = wn(e, "active"), a = O(null), o = O(null);
    ge(() => e.trigger, () => {
      t.value = !1;
    }), ge(() => e.disabled, () => {
      t.value = !1;
    }), ge(() => [
      e.position,
      e.fixed,
      e.top,
      e.bottom,
      e.left,
      e.right
    ], () => {
      var d;
      (d = o.value) == null || d.reset();
    }), ep(a, "click", s);
    function i(d, c, f) {
      if (d.stopPropagation(), !(e.trigger !== "click" || e.disabled)) {
        if (f === 0) {
          S(e.onClick, t.value, d);
          return;
        }
        t.value = c, S(e.onClick, t.value, d), S(t.value ? e.onOpen : e.onClose);
      }
    }
    function l(d, c) {
      e.trigger !== "hover" || e.disabled || c === 0 || (t.value = d, S(t.value ? e.onOpen : e.onClose));
    }
    function s() {
      e.trigger !== "click" || e.disabled || t.value !== !1 && (t.value = !1, S(e.onClose));
    }
    function u() {
      return n.trigger ? e.show ? n.trigger({ active: t.value }) : null : qe(U(Jn, {
        "var-fab-cover": !0,
        class: cr("trigger"),
        type: e.type,
        color: e.color,
        disabled: e.disabled,
        elevation: e.elevation,
        iconContainer: !0
      }, { default: () => [U(Je, {
        "var-fab-cover": !0,
        class: Kl([
          t.value,
          cr("trigger-active-icon"),
          cr("trigger-inactive-icon")
        ]),
        name: t.value ? e.activeIcon : e.inactiveIcon,
        size: t.value ? e.activeIconSize : e.inactiveIconSize,
        namespace: t.value ? e.activeIconNamespace : e.inactiveIconNamespace,
        transition: 200,
        animationClass: cr("--trigger-icon-animation")
      }, null)] }), [[wr, e.show]]);
    }
    return () => {
      var d;
      const c = Ho((d = S(n.default)) != null ? d : []), f = Ba(e.drag) ? {} : e.drag;
      return U(Mo, Ge({
        ref: o,
        class: Kl(cr(`--position-${e.position}`), [!e.fixed, cr("--absolute")]),
        style: {
          top: Te(e.top),
          bottom: Te(e.bottom),
          left: Te(e.left),
          right: Te(e.right)
        },
        zIndex: e.zIndex,
        teleport: e.teleport,
        disabled: e.disabled || !e.drag || !e.fixed,
        direction: f.direction,
        attraction: f.attraction,
        boundary: f.boundary,
        onClick: (v) => i(v, !t.value, c.length)
      }, r), { default: () => [U("div", {
        class: Kl(cr(), cr(`--direction-${e.direction}`), [e.safeArea, cr("--safe-area")]),
        ref: a,
        onMouseleave: () => l(!1, c.length),
        onMouseenter: () => l(!0, c.length)
      }, [U(bn, { name: cr("--active-transition") }, { default: () => [u()] }), U(bn, {
        name: cr(`--actions-transition-${e.direction}`),
        onAfterEnter: e.onOpened,
        onAfterLeave: e.onClosed
      }, { default: () => [qe(U("div", {
        class: cr("actions"),
        onClick: (v) => v.stopPropagation()
      }, [c.map((v) => {
        var g;
        return U("div", {
          class: cr("action"),
          key: (g = v.key) != null ? g : void 0
        }, [v]);
      })]), [[wr, e.show && t.value && c.length]])] })])] });
    };
  }
});
se(ji);
fe(ji, oh);
var $N = ji, Ws = ji, ih = {
  anchor: Number,
  anchors: Array,
  contentDraggable: {
    type: Boolean,
    default: !0
  },
  duration: {
    type: [Number, String],
    default: 300
  },
  elevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !0
  },
  teleport: {
    type: [
      String,
      Object,
      Boolean
    ],
    default: "body"
  },
  safeArea: Boolean,
  "onUpdate:anchor": V(),
  onAnchorChange: V()
}, { name: $O, n: CO, classes: SO } = te("floating-panel"), Gf = 100, Zf = 0.2;
function PO(e, n) {
  return b(), $e(Hr, {
    to: e.teleport === !1 ? void 0 : e.teleport,
    disabled: e.teleportDisabled || e.teleport === !1
  }, [L("div", {
    class: p(e.classes(e.n(), [e.safeArea, e.n("--safe-area")], e.formatElevation(e.elevation, 3))),
    style: Z({
      height: `${e.toSizeUnit(e.maxAnchor)}`,
      transform: `translateY(calc(100% - ${e.toSizeUnit(e.visibleHeight)}))`,
      transition: e.touching ? "none" : `transform ${e.toNumber(e.duration)}ms var(--floating-panel-transition-timing-function), background-color 0.25s`
    }),
    onTouchstart: n[0] || (n[0] = (...r) => e.handleTouchstart && e.handleTouchstart(...r)),
    onTouchmove: n[1] || (n[1] = (...r) => e.handleTouchmove && e.handleTouchmove(...r)),
    onTouchend: n[2] || (n[2] = (...r) => e.handleTouchend && e.handleTouchend(...r)),
    onTouchcancel: n[3] || (n[3] = (...r) => e.handleTouchend && e.handleTouchend(...r))
  }, [F(e.$slots, "header", {}, () => [L("div", { class: p(e.n("header")) }, [L("div", { class: p(e.n("header-toolbar")) }, null, 2)], 2)]), L("div", {
    ref: "contentRef",
    class: p(e.n("content"))
  }, [F(e.$slots, "default")], 2)], 38)], 8, ["to", "disabled"]);
}
var lh = re({
  name: $O,
  props: ih,
  setup(e) {
    const n = O(0), r = O(null), { height: t } = J0(), a = C(() => t.value * 0.6), o = wn(e, "anchor", { defaultValue: Gf }), i = C(() => {
      const I = [Gf, a.value], { anchors: N } = e;
      return zr(N) ? I : N;
    }), l = C(() => Math.min(...i.value)), s = C(() => Math.max(...i.value)), { disabled: u } = Tt(), { deltaY: d, touching: c, startTouch: f, moveTouch: v, endTouch: g, isReachTop: h, isReachBottom: m } = Jt();
    let w;
    Ia(() => c.value), ge(() => o.value, $, { immediate: !0 }), ge(() => i.value, () => {
      $(o.value);
    }, { immediate: !0 });
    function $(I) {
      P(I ?? l.value);
    }
    function y(I) {
      f(I), w = n.value;
    }
    function T(I) {
      var N;
      v(I);
      const E = I.target, D = r.value === E || ((N = r.value) == null ? void 0 : N.contains(E));
      if (!(D && !e.contentDraggable)) {
        if (D && e.contentDraggable && n.value >= s.value && !h(r.value)) {
          m(r.value) && Ze(I);
          return;
        }
        P(R(w - d.value)), Ze(I);
      }
    }
    function z() {
      g();
      const I = o.value;
      P(n.value), o.value = n.value, o.value !== I && S(e.onAnchorChange, n.value);
    }
    function P(I) {
      n.value = c.value ? I : H(I);
    }
    function R(I) {
      if (I > s.value) {
        const N = I - s.value;
        return s.value + N * Zf;
      }
      if (I < l.value) {
        const N = l.value - I;
        return l.value - N * Zf;
      }
      return I;
    }
    function H(I) {
      if (i.value.includes(I)) return I;
      let N = 1 / 0, E = 0;
      return i.value.forEach((D) => {
        const A = Math.abs(D - I);
        A < N && (N = A, E = D);
      }), E;
    }
    return {
      contentRef: r,
      teleportDisabled: u,
      touching: c,
      minAnchor: l,
      maxAnchor: s,
      visibleHeight: n,
      n: CO,
      classes: SO,
      toSizeUnit: Te,
      toNumber: G,
      formatElevation: Tn,
      handleTouchstart: y,
      handleTouchmove: T,
      handleTouchend: z
    };
  }
});
lh.render = PO;
var Yi = lh;
se(Yi);
fe(Yi, ih);
var CN = Yi, Ks = Yi, sh = {
  disabled: Boolean,
  readonly: Boolean,
  scrollToError: String,
  scrollToErrorOffsetY: {
    type: [String, Number],
    default: 0
  },
  onSubmit: V(),
  onReset: V()
}, Jf = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: OO, n: zO } = te("form");
function TO(e, n) {
  return b(), k("form", {
    class: p(e.n()),
    onSubmit: n[0] || (n[0] = (...r) => e.handleSubmit && e.handleSubmit(...r)),
    onReset: n[1] || (n[1] = (...r) => e.handleReset && e.handleReset(...r))
  }, [F(e.$slots, "default")], 34);
}
var uh = re({
  name: OO,
  props: sh,
  setup(e) {
    const n = C(() => e.disabled), r = C(() => e.readonly), { formItems: t, bindFormItems: a } = L1();
    a({
      disabled: n,
      readonly: r
    });
    function o(c) {
      setTimeout(() => {
        const f = ut(c), v = f === window ? 0 : qd(f), g = qd(c) - v - vn(e.scrollToErrorOffsetY);
        ga(f, {
          top: g,
          animation: ds
        });
      }, 300);
    }
    function i(c) {
      return Jf(this, null, function* () {
        Ze(c);
        const f = yield s();
        S(e.onSubmit, f);
      });
    }
    function l(c) {
      Ze(c), u(), S(e.onReset);
    }
    function s() {
      return Jf(this, null, function* () {
        var c;
        const f = yield Promise.all(t.map(({ validate: v }) => v()));
        if (e.scrollToError) {
          const [, v] = R0(f, (h) => h === !1, e.scrollToError), g = v > -1;
          return g && o((c = t[v].instance.proxy) == null ? void 0 : c.$el), !g;
        }
        return f.every((v) => v === !0);
      });
    }
    function u() {
      return t.forEach(({ reset: c }) => c());
    }
    function d() {
      return t.forEach(({ resetValidation: c }) => c());
    }
    return {
      n: zO,
      handleSubmit: i,
      handleReset: l,
      validate: s,
      reset: u,
      resetValidation: d
    };
  }
});
uh.render = TO;
var _t = uh;
_t.useValidation = xn;
_t.useForm = Kn;
se(_t);
fe(_t, sh);
var SN = _t, qs = _t, dh = {
  highlighter: Object,
  theme: String,
  tag: {
    type: String,
    default: "div"
  }
}, { name: EO, n: DO } = te("highlighter-provider"), Wi = re({
  name: EO,
  props: dh,
  setup(e, { slots: n }) {
    const r = C(() => e.highlighter), t = C(() => e.theme);
    return WS({
      highlighter: r,
      theme: t
    }), () => Fn(e.tag, { class: DO() }, S(n.default));
  }
});
se(Wi);
fe(Wi, dh);
var PN = Wi, Xs = Wi, ch = {
  src: String,
  fit: {
    type: String,
    default: "fill"
  },
  position: {
    type: String,
    default: "50% 50%"
  },
  alt: String,
  title: String,
  referrerpolicy: String,
  width: [String, Number],
  height: [String, Number],
  radius: {
    type: [String, Number],
    default: 0
  },
  loading: String,
  error: String,
  lazy: Boolean,
  ripple: Boolean,
  block: {
    type: Boolean,
    default: !0
  },
  onClick: V(),
  onLoad: V(),
  onError: V()
}, { name: BO, n: IO, classes: MO } = te("image"), AO = [
  "alt",
  "title",
  "referrerpolicy",
  "lazy-loading",
  "lazy-error"
], NO = [
  "alt",
  "title",
  "referrerpolicy",
  "src"
];
function RO(e, n) {
  var r;
  const t = _e("lazy"), a = _e("ripple");
  return qe((b(), k("div", {
    class: p(e.classes(e.n(), e.n("$--box"), [!e.block, e.n("$--inline-block")])),
    style: Z({
      width: e.toSizeUnit(e.width),
      height: e.toSizeUnit(e.height),
      borderRadius: e.toSizeUnit(e.radius)
    })
  }, [
    e.lazy && !e.showErrorSlot ? qe((b(), k("img", {
      key: 0,
      role: "img",
      class: p(e.n("image")),
      alt: e.alt,
      title: e.title,
      referrerpolicy: e.referrerpolicy,
      "lazy-loading": e.loading,
      "lazy-error": e.error,
      style: Z({
        objectFit: e.fit,
        objectPosition: e.position
      }),
      onLoad: n[0] || (n[0] = (...o) => e.handleLoad && e.handleLoad(...o)),
      onClick: n[1] || (n[1] = (...o) => e.handleClick && e.handleClick(...o))
    }, null, 46, AO)), [[t, (r = e.src) != null ? r : ""]]) : X("v-if", !0),
    !e.lazy && !e.showErrorSlot ? (b(), k("img", {
      key: 1,
      role: "img",
      class: p(e.n("image")),
      alt: e.alt,
      title: e.title,
      referrerpolicy: e.referrerpolicy,
      style: Z({
        objectFit: e.fit,
        objectPosition: e.position
      }),
      src: e.src,
      onLoad: n[2] || (n[2] = (...o) => e.handleLoad && e.handleLoad(...o)),
      onError: n[3] || (n[3] = (...o) => e.handleError && e.handleError(...o)),
      onClick: n[4] || (n[4] = (...o) => e.handleClick && e.handleClick(...o))
    }, null, 46, NO)) : X("v-if", !0),
    e.showErrorSlot ? F(e.$slots, "error", { key: 2 }) : X("v-if", !0)
  ], 6)), [[a, { disabled: !e.ripple }]]);
}
var fh = re({
  name: BO,
  directives: {
    Lazy: wa,
    Ripple: pn
  },
  props: ch,
  setup(e, { slots: n }) {
    const r = O(!1);
    ge(() => e.src, () => {
      r.value = !1;
    });
    function t(i) {
      r.value = !!n.error, S(e.onError, i);
    }
    function a(i) {
      const l = i.currentTarget;
      if (e.lazy) {
        if (l._lazy.state === "success") {
          S(e.onLoad, i);
          return;
        }
        l._lazy.state === "error" && t(i);
      } else S(e.onLoad, i);
    }
    function o(i) {
      S(e.onClick, i);
    }
    return {
      showErrorSlot: r,
      n: IO,
      classes: MO,
      toSizeUnit: Te,
      handleLoad: a,
      handleError: t,
      handleClick: o
    };
  }
});
fh.render = RO;
var Ki = fh;
se(Ki);
fe(Ki, ch);
var ON = Ki, Gs = Ki, cd = {
  loop: {
    type: Boolean,
    default: !0
  },
  autoplay: [String, Number],
  duration: {
    type: [String, Number],
    default: 300
  },
  initialIndex: {
    type: [String, Number],
    default: 0
  },
  navigation: {
    type: [Boolean, String],
    default: !1
  },
  indicator: {
    type: Boolean,
    default: !0
  },
  indicatorColor: String,
  vertical: Boolean,
  touchable: {
    type: Boolean,
    default: !0
  },
  onChange: V()
}, It = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), VO = 250, LO = 20, { name: FO, n: Qf, classes: HO } = te("swipe"), UO = ["onClick"];
function jO(e, n) {
  const r = Q("var-icon"), t = Q("var-button"), a = _e("hover");
  return qe((b(), k("div", {
    ref: "swipeEl",
    class: p(e.n())
  }, [
    L("div", {
      class: p(e.classes(e.n("track"), [e.vertical, e.n("--vertical")])),
      style: Z({
        width: e.vertical ? void 0 : e.toSizeUnit(e.trackSize),
        height: e.vertical ? e.toSizeUnit(e.trackSize) : void 0,
        transform: `translate${e.vertical ? "Y" : "X"}(${e.toSizeUnit(e.trackTranslate)})`,
        transitionDuration: e.lockDuration ? "0ms" : `${e.toNumber(e.duration)}ms`
      }),
      onTouchstart: n[0] || (n[0] = (...o) => e.handleTouchstart && e.handleTouchstart(...o)),
      onTouchmove: n[1] || (n[1] = (...o) => e.handleTouchmove && e.handleTouchmove(...o)),
      onTouchend: n[2] || (n[2] = (...o) => e.handleTouchend && e.handleTouchend(...o))
    }, [F(e.$slots, "default")], 38),
    e.navigation ? F(e.$slots, "prev", yt(Ge({ key: 0 }, {
      index: e.index,
      length: e.length,
      prev: e.prev,
      next: e.next,
      to: e.to,
      hovering: e.hovering
    })), () => [U(bn, { name: e.getNavigationAnimation("prev") }, {
      default: le(() => [e.navigation === !0 || e.hovering ? (b(), k("div", {
        key: 0,
        class: p(e.classes(e.n("navigation"), e.n("navigation-prev"), [e.vertical, e.n("--navigation-vertical-prev")]))
      }, [U(t, {
        "var-swipe-cover": "",
        disabled: !e.loop && e.index === 0,
        class: p(e.n("navigation-prev-button")),
        onClick: n[3] || (n[3] = (o) => e.prev())
      }, {
        default: le(() => [U(r, {
          "var-swipe-cover": "",
          class: p(e.n("navigation-prev-button-icon")),
          name: e.vertical ? "chevron-up" : "chevron-left"
        }, null, 8, ["class", "name"])]),
        _: 1
      }, 8, ["disabled", "class"])], 2)) : X("v-if", !0)]),
      _: 1
    }, 8, ["name"])]) : X("v-if", !0),
    e.navigation ? F(e.$slots, "next", yt(Ge({ key: 1 }, {
      index: e.index,
      length: e.length,
      hovering: e.hovering,
      prev: e.prev,
      next: e.next,
      to: e.to
    })), () => [U(bn, { name: e.getNavigationAnimation("next") }, {
      default: le(() => [e.navigation === !0 || e.hovering ? (b(), k("div", {
        key: 0,
        class: p(e.classes(e.n("navigation"), e.n("navigation-next"), [e.vertical, e.n("--navigation-vertical-next")]))
      }, [U(t, {
        "var-swipe-cover": "",
        class: p(e.n("navigation-next-button")),
        disabled: !e.loop && e.index === e.length - 1,
        onClick: n[4] || (n[4] = (o) => e.next())
      }, {
        default: le(() => [U(r, {
          "var-swipe-cover": "",
          class: p(e.n("navigation-next-button-icon")),
          name: e.vertical ? "chevron-down" : "chevron-right"
        }, null, 8, ["class", "name"])]),
        _: 1
      }, 8, ["class", "disabled"])], 2)) : X("v-if", !0)]),
      _: 1
    }, 8, ["name"])]) : X("v-if", !0),
    F(e.$slots, "indicator", yt(Vo({
      index: e.index,
      length: e.length,
      hovering: e.hovering,
      prev: e.prev,
      next: e.next,
      to: e.to
    })), () => [e.indicator && e.length ? (b(), k("div", {
      key: 0,
      class: p(e.classes(e.n("indicators"), [e.vertical, e.n("--indicators-vertical")]))
    }, [(b(!0), k(Be, null, We(e.length, (o, i) => (b(), k("div", {
      key: o,
      class: p(e.classes(e.n("indicator"), [e.index === i, e.n("--indicator-active")], [e.vertical, e.n("--indicator-vertical")])),
      style: Z({ background: e.indicatorColor }),
      onClick: (l) => e.to(i)
    }, null, 14, UO))), 128))], 2)) : X("v-if", !0)])
  ], 2)), [[a, e.handleHovering]]);
}
var vh = re({
  name: FO,
  directives: { Hover: Wn },
  components: {
    VarButton: Jn,
    VarIcon: Je
  },
  props: cd,
  setup(e) {
    const n = O(null), r = O(0), t = C(() => e.vertical), a = O(0), o = O(0), i = O(!1), l = O(0), s = O(!1), { swipeItems: u, bindSwipeItems: d, length: c } = F1(), { swipeResizeListeners: f, bindSwipeResizeListeners: v } = H1(), { popup: g, bindPopup: h } = vp(), { deltaX: m, deltaY: w, moveX: $, moveY: y, offsetX: T, offsetY: z, touching: P, direction: R, startTime: H, startTouch: I, moveTouch: N, endTouch: E } = Jt(), D = C(() => R.value === (e.vertical ? "vertical" : "horizontal"));
    let A = !1, M = -1;
    d({
      size: r,
      currentIndex: l,
      vertical: t
    }), xe(() => window, "keydown", je), S(h, null), S(v, null), ge(() => c.value, () => It(null, null, function* () {
      yield Gn(), de(), nn();
    })), g && ge(() => g.show.value, (ke) => It(null, null, function* () {
      ke ? (yield Gn(), nn()) : ne();
    })), ft(nn), Zt(ne), kr(nn);
    function B(ke) {
      return u.find(({ index: _ }) => _.value === ke);
    }
    function j() {
      e.loop && (o.value >= 0 && B(c.value - 1).setTranslate(-a.value), o.value <= -(a.value - r.value) && B(0).setTranslate(a.value), o.value > -(a.value - r.value) && o.value < 0 && (B(c.value - 1).setTranslate(0), B(0).setTranslate(0)));
    }
    function Y(ke) {
      const _ = tr(ke) ? ke : Math.floor((o.value - r.value / 2) / -r.value), { loop: ve } = e;
      return _ <= -1 ? ve ? -1 : 0 : _ >= c.value ? ve ? c.value : c.value - 1 : _;
    }
    function q(ke) {
      const { loop: _ } = e;
      return ke === -1 ? _ ? c.value - 1 : 0 : ke === c.value ? _ ? 0 : c.value - 1 : ke;
    }
    function ce(ke) {
      return e.loop ? ke < 0 ? c.value + ke : ke >= c.value ? ke - c.value : ke : hn(ke, 0, c.value - 1);
    }
    function he() {
      return It(this, null, function* () {
        const ke = o.value >= r.value, _ = o.value <= -a.value, ve = 0, x = -(a.value - r.value);
        i.value = !0, (ke || _) && (i.value = !0, o.value = _ ? ve : x, B(0).setTranslate(0), B(c.value - 1).setTranslate(0)), yield Gn(), i.value = !1;
      });
    }
    function de() {
      A || (l.value = ce(G(e.initialIndex)), A = !0);
    }
    function J() {
      const { autoplay: ke } = e;
      !ke || c.value <= 1 || (ne(), M = window.setTimeout(() => {
        Xe(), J();
      }, G(ke)));
    }
    function ne() {
      M && clearTimeout(M);
    }
    function pe(ke) {
      return It(this, null, function* () {
        c.value <= 1 || !e.touchable || (I(ke), ne(), yield he(), i.value = !0);
      });
    }
    function ze(ke) {
      const { touchable: _, vertical: ve } = e;
      !P.value || !_ || (N(ke), D.value && (Ze(ke), o.value += ve ? y.value : $.value, j()));
    }
    function W() {
      if (!P.value || (E(), !D.value)) return;
      const { vertical: ke, onChange: _ } = e, ve = ke ? w.value < 0 : m.value < 0, x = ke ? z.value : T.value, ue = performance.now() - H.value <= VO && x >= LO ? Y(ve ? l.value + 1 : l.value - 1) : Y();
      i.value = !1, o.value = ue * -r.value;
      const be = l.value;
      l.value = q(ue), J(), be !== l.value && S(_, l.value);
    }
    function ae(ke) {
      e.navigation === "hover" && (s.value = ke);
    }
    function Ee(ke) {
      return e.navigation !== "hover" ? "" : Qf(`--navigation${e.vertical ? "-vertical" : ""}-${ke}-animation`);
    }
    function je(ke) {
      if (!u.length || u.findIndex(({ isFocusing: ve }) => ve.value) === -1) return;
      const { key: _ } = ke;
      Ze(ke), _ === "ArrowLeft" && en(), _ === "ArrowRight" && Xe();
    }
    function nn() {
      n.value && (i.value = !0, r.value = e.vertical ? n.value.offsetHeight : n.value.offsetWidth, a.value = r.value * c.value, o.value = l.value * -r.value, u.forEach((ke) => {
        ke.setTranslate(0);
      }), J(), setTimeout(() => {
        i.value = !1;
      }), f.forEach(({ onResize: ke }) => {
        ke();
      }));
    }
    function Xe(ke) {
      return It(this, null, function* () {
        if (c.value <= 1) return;
        de();
        const { loop: _, onChange: ve } = e, x = l.value;
        if (l.value = ce(x + 1), ke?.event !== !1 && S(ve, l.value), yield he(), x === c.value - 1 && _) {
          B(0).setTranslate(a.value), o.value = c.value * -r.value;
          return;
        }
        x !== c.value - 1 && (o.value = l.value * -r.value);
      });
    }
    function en(ke) {
      return It(this, null, function* () {
        if (c.value <= 1) return;
        de();
        const { loop: _, onChange: ve } = e, x = l.value;
        if (l.value = ce(x - 1), ke?.event !== !1 && S(ve, l.value), yield he(), x === 0 && _) {
          B(c.value - 1).setTranslate(-a.value), o.value = r.value;
          return;
        }
        x !== 0 && (o.value = l.value * -r.value);
      });
    }
    function tn(ke, _) {
      if (c.value <= 1 || ke === l.value) return;
      ke = ke < 0 ? 0 : ke, ke = ke >= c.value ? c.value : ke;
      const ve = ke > l.value ? Xe : en, x = Math.abs(ke - l.value);
      Array.from({ length: x }).forEach((ue, be) => {
        ve({ event: be === x - 1 ? _?.event : !1 });
      });
    }
    return {
      length: c,
      index: l,
      swipeEl: n,
      trackSize: a,
      trackTranslate: o,
      lockDuration: i,
      hovering: s,
      n: Qf,
      toSizeUnit: Te,
      classes: HO,
      handleTouchstart: pe,
      handleTouchmove: ze,
      handleTouchend: W,
      next: Xe,
      prev: en,
      to: tn,
      resize: nn,
      toNumber: G,
      handleHovering: ae,
      getNavigationAnimation: Ee
    };
  }
});
vh.render = jO;
var qi = vh;
se(qi);
fe(qi, cd);
var zN = qi, Pa = qi;
function YO() {
  const { bindParent: e, index: n, parentProvider: r } = Dn(Up);
  return ar(!!e, "SwipeItem", "<var-swipe-item/> must in <var-swipe/>"), {
    index: n,
    swipe: r,
    bindSwipe: e
  };
}
var { name: WO, n: KO } = te("swipe-item"), qO = ["aria-hidden"];
function XO(e, n) {
  return b(), k("div", {
    class: p(e.n()),
    style: Z({
      width: e.vertical ? void 0 : e.toSizeUnit(e.size),
      height: e.vertical ? e.toSizeUnit(e.size) : void 0,
      transform: `translate${e.vertical ? "Y" : "X"}(${e.toSizeUnit(e.translate)})`
    }),
    tabindex: "-1",
    "aria-hidden": e.currentIndex !== e.index,
    onFocus: n[0] || (n[0] = (r) => e.isFocusing = !0),
    onBlur: n[1] || (n[1] = (r) => e.isFocusing = !1)
  }, [F(e.$slots, "default")], 46, qO);
}
var ph = re({
  name: WO,
  setup() {
    const e = O(0), n = O(!1), { swipe: r, bindSwipe: t, index: a } = YO(), { size: o, currentIndex: i, vertical: l } = r;
    t({
      index: a,
      isFocusing: C(() => n.value),
      setTranslate: s
    });
    function s(u) {
      e.value = u;
    }
    return {
      isFocusing: n,
      size: o,
      index: a,
      currentIndex: i,
      vertical: l,
      translate: e,
      n: KO,
      toSizeUnit: Te
    };
  }
});
ph.render = XO;
var fd = ph;
se(fd);
var TN = fd, Oa = fd, GO = Object.defineProperty, xf = Object.getOwnPropertySymbols, ZO = Object.prototype.hasOwnProperty, JO = Object.prototype.propertyIsEnumerable, _f = (e, n, r) => n in e ? GO(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, ev = (e, n) => {
  for (var r in n || (n = {})) ZO.call(n, r) && _f(e, r, n[r]);
  if (xf)
    for (var r of xf(n)) JO.call(n, r) && _f(e, r, n[r]);
  return e;
}, mh = ev(ev({
  show: Boolean,
  imagePreventDefault: Boolean,
  images: {
    type: Array,
    default: () => []
  },
  initialIndex: {
    type: [String, Number],
    default: 0
  },
  zoom: {
    type: [String, Number],
    default: 2
  },
  closeable: Boolean,
  "onUpdate:show": V(),
  onLongPress: V()
}, He(cd, [
  "loop",
  "indicator",
  "onChange"
])), He(xt, [
  "lockScroll",
  "teleport",
  "closeOnKeyEscape",
  "onOpen",
  "onClose",
  "onOpened",
  "onClosed",
  "onKeyEscape",
  "onRouteChange"
])), { name: QO, n: nv, classes: xO } = te("image-preview"), ql = 12, rv = 200, _O = 350, tv = 200, ez = 500, to = 1, nz = ["onTouchstart"], rz = ["src", "alt"];
function tz(e, n) {
  const r = Q("var-swipe-item"), t = Q("var-swipe"), a = Q("var-icon"), o = Q("var-button"), i = Q("var-popup");
  return b(), $e(i, {
    show: e.show,
    "onUpdate:show": n[3] || (n[3] = (l) => e.show = l),
    "var-image-preview-cover": "",
    class: p(e.n("popup")),
    transition: e.n("$-fade"),
    overlay: !1,
    "close-on-click-overlay": !1,
    "close-on-key-escape": e.closeOnKeyEscape,
    "lock-scroll": e.lockScroll,
    teleport: e.teleport,
    onOpen: e.onOpen,
    onClose: e.onClose,
    onClosed: e.onClosed,
    onOpened: e.onOpened,
    onKeyEscape: e.onKeyEscape,
    onRouteChange: e.onRouteChange
  }, {
    default: le(() => [
      U(t, Ge({
        ref: "swipeRef",
        class: e.n("swipe"),
        "var-image-preview-cover": "",
        touchable: e.canSwipe,
        indicator: e.indicator && e.images.length > 1,
        "initial-index": e.toNumber(e.initialIndex),
        loop: e.loop
      }, e.$attrs, { onChange: e.onChange }), {
        default: le(() => [(b(!0), k(Be, null, We(e.images, (l, s) => (b(), $e(r, {
          key: l,
          class: p(e.n("swipe-item")),
          "var-image-preview-cover": ""
        }, {
          default: le(() => [L("div", {
            class: p(e.n("zoom-container")),
            style: Z({
              transform: `scale(${e.scale}) translate(${e.translateX}px, ${e.translateY}px)`,
              transitionTimingFunction: e.transitionTimingFunction,
              transitionDuration: e.transitionDuration
            }),
            onTouchstart: (u) => e.handleTouchstart(u, s),
            onTouchmove: n[0] || (n[0] = (...u) => e.handleTouchmove && e.handleTouchmove(...u)),
            onTouchend: n[1] || (n[1] = (...u) => e.handleTouchend && e.handleTouchend(...u)),
            onTouchcancel: n[2] || (n[2] = (...u) => e.handleTouchcancel && e.handleTouchcancel(...u))
          }, [L("img", {
            role: "img",
            class: p(e.classes(e.n("image"), [e.isPreventDefault, e.n("--prevent")])),
            src: l,
            alt: l
          }, null, 10, rz)], 46, nz)]),
          _: 2
        }, 1032, ["class"]))), 128))]),
        indicator: le(({ index: l, length: s }) => [F(e.$slots, "indicator", {
          index: l,
          length: s
        }, () => [e.indicator && e.images.length > 1 ? (b(), k("div", {
          key: 0,
          class: p(e.n("indicators"))
        }, me(l + 1) + " / " + me(s), 3)) : X("v-if", !0)])]),
        _: 3
      }, 16, [
        "class",
        "touchable",
        "indicator",
        "initial-index",
        "loop",
        "onChange"
      ]),
      F(e.$slots, "close-icon", {}, () => [e.closeable ? (b(), $e(o, {
        key: 0,
        class: p(e.n("close-icon")),
        text: "",
        round: "",
        "var-image-preview-cover": "",
        onClick: e.close
      }, {
        default: le(() => [U(a, {
          class: p(e.n("close-icon-image")),
          name: "window-close"
        }, null, 8, ["class"])]),
        _: 1
      }, 8, ["class", "onClick"])) : X("v-if", !0)]),
      e.$slots.extra ? (b(), k("div", {
        key: 0,
        class: p(e.n("extra"))
      }, [F(e.$slots, "extra")], 2)) : X("v-if", !0)
    ]),
    _: 3
  }, 8, [
    "show",
    "class",
    "transition",
    "close-on-key-escape",
    "lock-scroll",
    "teleport",
    "onOpen",
    "onClose",
    "onClosed",
    "onOpened",
    "onKeyEscape",
    "onRouteChange"
  ]);
}
var gh = re({
  name: QO,
  components: {
    VarButton: Jn,
    VarSwipe: Pa,
    VarSwipeItem: Oa,
    VarPopup: st,
    VarIcon: Je
  },
  inheritAttrs: !1,
  props: mh,
  setup(e) {
    const n = wn(e, "show"), r = O(1), t = O(0), a = O(0), o = O(), i = O(), l = O(!0), s = O(null), { moveX: u, moveY: d, distance: c, startTime: f, startTouch: v, moveTouch: g, endTouch: h } = Jt(), m = C(() => {
      const { imagePreventDefault: J, show: ne } = e;
      return ne && J;
    });
    let w = null, $ = null, y = !1;
    const T = {
      start: null,
      prev: null
    };
    xe(() => document, "contextmenu", Y);
    function z(J) {
      r.value = G(J), l.value = !1, T.prev = null, window.setTimeout(() => {
        o.value = "linear", i.value = "0s";
      }, tv);
    }
    function P() {
      r.value = 1, t.value = 0, a.value = 0, l.value = !0, T.prev = null, o.value = void 0, i.value = void 0;
    }
    function R(J) {
      return T.prev ? c.value <= ql && performance.now() - f.value <= rv && T.prev === J : !1;
    }
    function H(J) {
      return !J || !T.start || !T.prev ? !1 : c.value <= ql && performance.now() - f.value < _O && (J === T.start || J.parentNode === T.start);
    }
    function I() {
      h(), window.clearTimeout($), y = !1, T.start = null;
    }
    function N(J) {
      if (h(), window.clearTimeout($), y) {
        y = !1;
        return;
      }
      const ne = H(J.target);
      w = window.setTimeout(() => {
        ne && j(), T.start = null;
      }, rv);
    }
    function E(J, ne) {
      window.clearTimeout(w), window.clearTimeout($);
      const pe = J.currentTarget;
      if (T.start = pe, $ = window.setTimeout(() => {
        y = !0, S(e.onLongPress, ne);
      }, ez), R(pe)) {
        r.value > to ? P() : z(e.zoom);
        return;
      }
      v(J), T.prev = pe;
    }
    function D(J) {
      const { offsetWidth: ne, offsetHeight: pe } = J, { naturalWidth: ze, naturalHeight: W } = J.querySelector(`.${nv("image")}`);
      return {
        width: ne,
        height: pe,
        imageRadio: W / ze,
        rootRadio: pe / ne,
        zoom: G(e.zoom)
      };
    }
    function A(J) {
      const { zoom: ne, imageRadio: pe, rootRadio: ze, width: W, height: ae } = D(J);
      if (!pe) return 0;
      const Ee = pe > ze ? ae / pe : W;
      return Math.max(0, (ne * Ee - W) / 2) / ne;
    }
    function M(J) {
      const { zoom: ne, imageRadio: pe, rootRadio: ze, width: W, height: ae } = D(J);
      if (!pe) return 0;
      const Ee = pe > ze ? ae : W * pe;
      return Math.max(0, (ne * Ee - ae) / 2) / ne;
    }
    function B(J) {
      if (!T.prev) return;
      g(J);
      const ne = J.currentTarget;
      if (c.value > ql && window.clearTimeout($), r.value > to) {
        const pe = A(ne), ze = M(ne);
        t.value = hn(t.value + u.value, -pe, pe), a.value = hn(a.value + d.value, -ze, ze);
      }
      T.prev = ne;
    }
    function j() {
      if (r.value > to) {
        P(), setTimeout(() => S(e["onUpdate:show"], !1), tv);
        return;
      }
      S(e["onUpdate:show"], !1);
    }
    function Y(J) {
      m.value && Ze(J);
    }
    function q(J) {
      var ne;
      (ne = s.value) == null || ne.prev(J);
    }
    function ce(J) {
      var ne;
      (ne = s.value) == null || ne.next(J);
    }
    function he(J, ne) {
      var pe;
      (pe = s.value) == null || pe.to(J, ne);
    }
    function de(J) {
      J <= to ? P() : z(J);
    }
    return {
      swipeRef: s,
      isPreventDefault: m,
      show: n,
      scale: r,
      translateX: t,
      translateY: a,
      canSwipe: l,
      transitionTimingFunction: o,
      transitionDuration: i,
      n: nv,
      classes: xO,
      toNumber: G,
      handleTouchstart: E,
      handleTouchmove: B,
      handleTouchend: N,
      handleTouchcancel: I,
      close: j,
      prev: q,
      next: ce,
      to: he,
      zoom: de
    };
  }
});
gh.render = tz;
var Ya = gh, az = Object.defineProperty, oz = Object.defineProperties, iz = Object.getOwnPropertyDescriptors, av = Object.getOwnPropertySymbols, lz = Object.prototype.hasOwnProperty, sz = Object.prototype.propertyIsEnumerable, ov = (e, n, r) => n in e ? az(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, ao = (e, n) => {
  for (var r in n || (n = {})) lz.call(n, r) && ov(e, r, n[r]);
  if (av)
    for (var r of av(n)) sz.call(n, r) && ov(e, r, n[r]);
  return e;
}, iv = (e, n) => oz(e, iz(n)), tt, va = {};
function uz(e = {}) {
  return On(e) ? iv(ao({}, va), { images: [e] }) : Ke(e) ? iv(ao({}, va), { images: e }) : ao(ao({}, va), e);
}
function ht(e) {
  if (!Dr()) return;
  ht.close();
  const n = uz(e), r = Cn(n);
  r.teleport = "body", tt = r;
  const { unmountInstance: t } = Qt(Ya, r, {
    onClose: () => S(r.onClose),
    onClosed: () => {
      S(r.onClosed), t(), tt === r && (tt = null);
    },
    onRouteChange: () => {
      t(), tt === r && (tt = null);
    },
    "onUpdate:show": (a) => {
      r.show = a;
    }
  });
  r.show = !0;
}
ht.close = () => {
  if (tt != null) {
    const e = tt;
    tt = null, Ve().then(() => {
      e.show = !1;
    });
  }
};
ht.setDefaultOptions = (e) => {
  va = e;
};
ht.resetDefaultOptions = () => {
  va = {};
};
ht.Component = Ya;
se(Ya);
se(Ya, ht);
fe(ht, mh);
var EN = Ya, za = ht, pa = {
  offsetTop: {
    type: [String, Number],
    default: 0
  },
  zIndex: {
    type: [String, Number],
    default: 10
  },
  cssMode: Boolean,
  disabled: Boolean,
  onScroll: V()
}, lv = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: dz, n: cz, classes: fz } = te("sticky");
function vz(e, n) {
  return b(), k("div", {
    ref: "stickyEl",
    class: p(e.classes(e.n(), [e.enableCSSMode, e.n("--css-mode")])),
    style: Z({
      zIndex: e.toNumber(e.zIndex),
      top: e.enableCSSMode ? `${e.offsetTop}px` : void 0,
      width: e.enableFixedMode ? e.fixedWidth : void 0,
      height: e.enableFixedMode ? e.fixedHeight : void 0
    })
  }, [L("div", {
    ref: "wrapperEl",
    class: p(e.n("wrapper")),
    style: Z({
      zIndex: e.toNumber(e.zIndex),
      position: e.enableFixedMode ? "fixed" : void 0,
      width: e.enableFixedMode ? e.fixedWrapperWidth : void 0,
      height: e.enableFixedMode ? e.fixedWrapperHeight : void 0,
      left: e.enableFixedMode ? e.fixedLeft : void 0,
      top: e.enableFixedMode ? e.fixedTop : void 0
    })
  }, [F(e.$slots, "default")], 6)], 6);
}
var hh = re({
  name: dz,
  props: pa,
  setup(e) {
    const n = O(null), r = O(null), t = O(!1), a = O("0px"), o = O("0px"), i = O("auto"), l = O("auto"), s = O("auto"), u = O("auto"), d = C(() => !e.disabled && e.cssMode), c = C(() => !e.disabled && !e.cssMode && t.value), f = C(() => vn(e.offsetTop));
    let v;
    ge(() => e.disabled, $), zn(() => lv(null, null, function* () {
      yield Gn(), h(), m();
    })), Zt(w), kr($), xe(() => window, "scroll", m);
    function g() {
      const { cssMode: y, disabled: T } = e;
      if (T) return;
      let z = 0;
      if (v && v !== window) {
        const { top: E } = $n(v);
        z = E;
      }
      const P = r.value, R = n.value, { top: H, left: I } = $n(R), N = H - z;
      return N <= f.value ? (y || (i.value = `${R.offsetWidth}px`, l.value = `${R.offsetHeight}px`, a.value = `${z + f.value}px`, o.value = `${I}px`, s.value = `${P.offsetWidth}px`, u.value = `${P.offsetHeight}px`, t.value = !0), {
        offsetTop: f.value,
        isFixed: !0
      }) : (t.value = !1, {
        offsetTop: N,
        isFixed: !1
      });
    }
    function h() {
      v = ut(n.value), v !== window && v.addEventListener("scroll", m);
    }
    function m() {
      const y = g();
      y && S(e.onScroll, y.offsetTop, y.isFixed);
    }
    function w() {
      !v || v === window || v.removeEventListener("scroll", m);
    }
    function $() {
      return lv(this, null, function* () {
        t.value = !1, yield Xr(), g();
      });
    }
    return {
      stickyEl: n,
      wrapperEl: r,
      isFixed: t,
      offsetTop: f,
      fixedTop: a,
      fixedLeft: o,
      fixedWidth: i,
      fixedHeight: l,
      fixedWrapperWidth: s,
      fixedWrapperHeight: u,
      enableCSSMode: d,
      enableFixedMode: c,
      n: cz,
      classes: fz,
      resize: $,
      toNumber: G
    };
  }
});
hh.render = vz;
var Xi = hh;
se(Xi);
fe(Xi, pa);
var DN = Xi, Ta = Xi, bh = { index: [Number, String] }, yh = /* @__PURE__ */ Symbol("INDEX_BAR_BIND_INDEX_ANCHOR_KEY");
function pz() {
  const { bindChildren: e, length: n, childProviders: r } = Bn(yh);
  return {
    length: n,
    indexAnchors: r,
    bindIndexAnchors: e
  };
}
function mz() {
  const { parentProvider: e, index: n, bindParent: r } = Dn(yh);
  return ar(!!r, "IndexAnchor", 'You should use this component in "IndexBar"'), {
    index: n,
    indexBar: e,
    bindIndexBar: r
  };
}
var { name: gz, n: hz, classes: bz } = te("index-anchor");
function yz(e, n) {
  return b(), $e(Gt(e.sticky ? e.n("$-sticky") : e.Transition), {
    ref: "anchorEl",
    "offset-top": e.sticky ? e.stickyOffsetTop : null,
    "z-index": e.sticky ? e.zIndex : null,
    disabled: e.disabled && !e.cssMode,
    "css-mode": e.cssMode
  }, {
    default: le(() => [L("div", Ge({ class: e.n() }, e.$attrs), [F(e.$slots, "default", {}, () => [Fe(me(e.name), 1)])], 16)]),
    _: 3
  }, 8, [
    "offset-top",
    "z-index",
    "disabled",
    "css-mode"
  ]);
}
var wh = re({
  name: gz,
  components: { VarSticky: Ta },
  inheritAttrs: !1,
  props: bh,
  setup(e) {
    const n = O(!1), r = C(() => e.index), t = O(null), { index: a, indexBar: o, bindIndexBar: i } = mz(), { active: l, sticky: s, cssMode: u, stickyOffsetTop: d, zIndex: c } = o;
    i({
      index: a,
      name: r,
      setDisabled: v,
      getOffsetTop: f
    });
    function f() {
      return t.value ? t.value.$el ? t.value.$el.offsetTop : t.value.offsetTop : 0;
    }
    function v(g) {
      n.value = g;
    }
    return {
      n: hz,
      classes: bz,
      name: r,
      anchorEl: t,
      active: l,
      sticky: s,
      zIndex: c,
      disabled: n,
      cssMode: u,
      stickyOffsetTop: d,
      Transition: bn
    };
  }
});
wh.render = yz;
var Gi = wh;
se(Gi);
fe(Gi, bh);
var BN = Gi, Zs = Gi, kh = {
  sticky: {
    type: Boolean,
    default: !0
  },
  stickyOffsetTop: {
    type: [String, Number],
    default: 0
  },
  stickyCssMode: Boolean,
  hideList: Boolean,
  zIndex: {
    type: [Number, String],
    default: 1
  },
  highlightColor: String,
  duration: {
    type: [Number, String],
    default: 0
  },
  onClick: V(),
  onChange: V()
}, sv = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: wz, n: kz, classes: $z } = te("index-bar"), Cz = ["onClick"];
function Sz(e, n) {
  return b(), k("div", {
    ref: "barEl",
    class: p(e.n())
  }, [F(e.$slots, "default"), L("ul", {
    class: p(e.n("anchor-list")),
    style: Z({
      zIndex: e.toNumber(e.zIndex) + 2,
      display: e.hideList ? "none" : "block"
    })
  }, [(b(!0), k(Be, null, We(e.anchorNameList, (r) => (b(), k("li", {
    key: r,
    class: p(e.classes(e.n("anchor-item"), [e.active === r, e.n("anchor-item--active")])),
    style: Z({ color: e.active === r && e.highlightColor ? e.highlightColor : void 0 }),
    onClick: (t) => e.anchorClick({
      anchorName: r,
      manualCall: !0
    })
  }, [F(e.$slots, "anchor-name", { anchorName: r }, () => [Fe(me(r), 1)])], 14, Cz))), 128))], 6)], 2);
}
var $h = re({
  name: wz,
  props: kh,
  setup(e) {
    const n = O(""), r = O(null), t = O([]), a = O(), o = C(() => e.sticky), i = C(() => e.stickyCssMode), l = C(() => vn(e.stickyOffsetTop)), s = C(() => e.zIndex), { length: u, indexAnchors: d, bindIndexAnchors: c } = pz();
    let f = null, v = !1;
    const g = {
      active: a,
      sticky: o,
      cssMode: i,
      stickyOffsetTop: l,
      zIndex: s
    };
    ge(() => u.value, () => sv(null, null, function* () {
      yield Gn(), t.value = d.filter(({ name: P }) => P.value != null).map(({ name: P }) => P.value);
    })), zn(y), Pt(T), Ot(() => {
      v = !0, T();
    }), ft(() => {
      !v || a.value === void 0 || ($({
        anchorName: a.value,
        options: { event: !1 }
      }), v = !1);
    }), c(g);
    function h(P, R) {
      const H = Sn(P) ? P.name.value : P;
      H === a.value || H === void 0 || (a.value = H, R?.event !== !1 && S(e.onChange, H));
    }
    function m() {
      const { top: P } = $n(f), { top: R } = $n(r.value);
      return kt(f) - P + R;
    }
    function w() {
      const P = kt(f), R = f === window ? document.body.scrollHeight : f.scrollHeight, H = m();
      d.forEach((I, N) => {
        const E = I.getOffsetTop(), D = P - E + l.value - H, A = N === d.length - 1 ? R : d[N + 1].getOffsetTop() - I.getOffsetTop();
        I.setDisabled(!0), D >= 0 && D < A && n.value === "" && (I.setDisabled(!1), h(I));
      });
    }
    function $(P) {
      return sv(this, arguments, function* ({ anchorName: R, manualCall: H = !1, options: I }) {
        if (H && S(e.onClick, R), R === a.value && !v) return;
        const N = d.find(({ name: M }) => R === M.value);
        if (!N) return;
        const E = m(), D = N.getOffsetTop() - l.value + E, A = Fu(f);
        n.value = R, h(R, I), yield ga(f, {
          left: A,
          top: D,
          animation: gm,
          duration: G(e.duration)
        }), yield Gn(), n.value = "";
      });
    }
    function y() {
      f = ut(r.value), f.addEventListener("scroll", w);
    }
    function T() {
      f && f.removeEventListener("scroll", w);
    }
    function z(P, R) {
      Lt(() => $({
        anchorName: P,
        options: R
      }));
    }
    return {
      barEl: r,
      active: a,
      zIndex: s,
      anchorNameList: t,
      n: kz,
      classes: $z,
      toNumber: G,
      scrollTo: z,
      anchorClick: $
    };
  }
});
$h.render = Sz;
var Zi = $h;
se(Zi);
fe(Zi, kh);
var IN = Zi, Js = Zi, Ch = {
  type: {
    type: String,
    default: "default"
  },
  href: String,
  target: String,
  rel: String,
  to: [String, Object],
  replace: Boolean,
  underline: {
    type: String,
    default: "always"
  },
  disabled: Boolean,
  textSize: [String, Number],
  textColor: String,
  onClick: V()
}, { name: Pz, n: Oz, classes: zz } = te("link");
function Tz(e, n) {
  return b(), $e(Gt(e.tag), Ge(e.linkProps, {
    class: e.classes(e.n(), e.n("$--box"), e.n("$--inline-flex"), e.n(`--${e.type}`), [e.underline !== "none", e.n(`--underline-${e.underline}`)], [e.disabled, e.n("--disabled")], [e.isFocusing && !e.inMobile(), e.n("--focusing")]),
    style: {
      color: e.textColor,
      fontSize: e.toSizeUnit(e.textSize)
    },
    onClick: e.handleClick,
    onFocus: n[0] || (n[0] = (r) => e.isFocusing = !0),
    onBlur: n[1] || (n[1] = (r) => e.isFocusing = !1)
  }), {
    default: le(() => [F(e.$slots, "default")]),
    _: 3
  }, 16, [
    "class",
    "style",
    "onClick"
  ]);
}
var Sh = re({
  name: Pz,
  props: Ch,
  setup(e) {
    const n = O(!1), r = C(() => {
      const { disabled: o, href: i, to: l } = e;
      return o ? "span" : i ? "a" : l ? "router-link" : "a";
    }), t = C(() => {
      const { disabled: o, href: i, target: l, to: s, replace: u, rel: d } = e;
      return o ? {} : i ? {
        href: i,
        target: l,
        rel: d
      } : s ? {
        to: s,
        target: l,
        replace: u
      } : {};
    });
    function a(o) {
      e.disabled || S(e.onClick, o);
    }
    return {
      tag: r,
      linkProps: t,
      isFocusing: n,
      inMobile: ho,
      n: Oz,
      classes: zz,
      handleClick: a,
      toSizeUnit: Te
    };
  }
});
Sh.render = Tz;
var Ji = Sh;
se(Ji);
fe(Ji, Ch);
var MN = Ji, Qs = Ji, Ph = {
  loading: Boolean,
  immediateCheck: {
    type: Boolean,
    default: !0
  },
  finished: Boolean,
  error: Boolean,
  offset: {
    type: [String, Number],
    default: 0
  },
  loadingText: String,
  finishedText: String,
  errorText: String,
  onLoad: V(),
  "onUpdate:loading": V(),
  "onUpdate:error": V()
}, Oh = /* @__PURE__ */ Symbol("TABS_ITEMS_BIND_TAB_ITEM_KEY");
function Ez() {
  const { bindChildren: e, childProviders: n, length: r } = Bn(Oh);
  return {
    length: r,
    tabItemList: n,
    bindTabItem: e
  };
}
var zh = /* @__PURE__ */ Symbol("TAB_ITEM_BIND_LIST_KEY");
function Dz() {
  const { parentProvider: e, bindParent: n, index: r } = Dn(Oh);
  return ar(!!n, "TabItem", "<var-tab-item/> must in <var-tabs-items/>"), {
    index: r,
    tabsItems: e,
    bindTabsItems: n
  };
}
function Bz() {
  const { childProviders: e, bindChildren: n, length: r } = Bn(zh);
  return {
    length: r,
    lists: e,
    bindLists: n
  };
}
function Iz() {
  const { parentProvider: e, bindParent: n, index: r } = Dn(zh);
  return {
    index: r,
    tabItem: e,
    bindTabItem: n
  };
}
var Mz = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: Az, n: Nz, classes: Rz } = te("list");
function Vz(e, n) {
  const r = Q("var-loading"), t = _e("ripple");
  return b(), k("div", {
    ref: "listEl",
    class: p(e.classes(e.n(), e.n("$--box")))
  }, [
    F(e.$slots, "default"),
    e.loading ? F(e.$slots, "loading", { key: 0 }, () => {
      var a;
      return [L("div", { class: p(e.n("loading")) }, [L("div", { class: p(e.n("loading-text")) }, me((a = e.loadingText) != null ? a : (e.pt ? e.pt : e.t)("listLoadingText")), 3), U(r, {
        size: "mini",
        radius: 10
      })], 2)];
    }) : X("v-if", !0),
    e.finished ? F(e.$slots, "finished", { key: 1 }, () => {
      var a;
      return [L("div", { class: p(e.n("finished")) }, me((a = e.finishedText) != null ? a : (e.pt ? e.pt : e.t)("listFinishedText")), 3)];
    }) : X("v-if", !0),
    e.error ? F(e.$slots, "error", { key: 2 }, () => {
      var a;
      return [qe((b(), k("div", {
        class: p(e.n("error")),
        onClick: n[0] || (n[0] = (...o) => e.load && e.load(...o))
      }, [Fe(me((a = e.errorText) != null ? a : (e.pt ? e.pt : e.t)("listErrorText")), 1)], 2)), [[t]])];
    }) : X("v-if", !0),
    L("div", {
      ref: "detectorEl",
      class: p(e.n("detector"))
    }, null, 2)
  ], 2);
}
var Th = re({
  name: Az,
  directives: { Ripple: pn },
  components: { VarLoading: Ct },
  props: Ph,
  setup(e) {
    const n = O(null), r = O(null), { tabItem: t, bindTabItem: a } = Iz(), { t: o } = $r();
    let i;
    S(a, {}), t && ge(() => t.current.value, d), ge(() => [
      e.loading,
      e.error,
      e.finished
    ], d), zn(() => {
      i = ut(n.value), i.addEventListener("scroll", d), e.immediateCheck && d();
    }), Zt(u);
    function l() {
      S(e["onUpdate:error"], !1), S(e["onUpdate:loading"], !0), S(e.onLoad);
    }
    function s() {
      const { bottom: c } = $n(i), { bottom: f } = $n(r.value);
      return Math.floor(f) - vn(e.offset) <= c;
    }
    function u() {
      i && i.removeEventListener("scroll", d);
    }
    function d() {
      return Mz(this, null, function* () {
        yield Ve(), !(e.loading || e.finished || e.error || t?.current.value === !1 || !s()) && l();
      });
    }
    return {
      listEl: n,
      detectorEl: r,
      pt: o,
      t: mn,
      isNumber: tr,
      load: l,
      check: d,
      n: Nz,
      classes: Rz
    };
  }
});
Th.render = Vz;
var Qi = Th;
se(Qi);
fe(Qi, Ph);
var AN = Qi, xs = Qi, Lz = {
  value: {
    type: Number,
    default: 0
  },
  opacity: {
    type: Number,
    default: 0
  },
  error: Boolean,
  color: String,
  errorColor: String,
  height: [Number, String],
  top: [Number, String],
  transitionDuration: Number
}, { name: Fz, classes: Hz, n: uv } = te("loading-bar"), Uz = re({
  name: Fz,
  props: Lz,
  setup(e) {
    return () => U("div", {
      class: Hz(uv(), [e.error, uv("--error")]),
      style: {
        zIndex: vr.zIndex + 10,
        width: `${e.value}%`,
        opacity: e.opacity,
        height: Te(e.height),
        backgroundColor: e.error ? e.errorColor : e.color,
        top: Te(e.top),
        transitionDuration: e.transitionDuration == null ? void 0 : `${e.transitionDuration}ms`
      }
    }, null);
  }
}), Eh = 200, Dh, Bh, Ih, Mh, xi, dv, Ah = {}, Pn = Cn({
  value: 0,
  opacity: 0,
  error: !1
});
function jz(e) {
  Object.assign(Pn, e), Ah = e;
}
var Yz = () => {
  Object.keys(Ah).forEach((e) => {
    Pn[e] !== void 0 && (Pn[e] = void 0);
  });
}, Nh = () => {
  dv || (dv = !0, Qt(Uz, Pn));
}, vd = () => {
  Dh = window.setTimeout(() => {
    Pn.transitionDuration = void 0, !(Pn.value >= 95) && (Pn.value += Pn.value < 70 ? Math.round(5 * Math.random()) : Math.random(), vd());
  }, 200);
}, pd = () => {
  window.clearTimeout(Dh), window.clearTimeout(xi), window.clearTimeout(Ih), window.clearTimeout(Bh), window.clearTimeout(Mh);
}, Rh = () => {
  pd(), Pn.value = 100, xi = window.setTimeout(() => {
    Pn.opacity = 0, Mh = window.setTimeout(() => {
      Pn.error = !1;
    }, 250);
  }, 300);
}, Wz = () => {
  pd(), Pn.error = !1, Pn.value = 0, Pn.transitionDuration = 0, Nh(), xi = window.setTimeout(() => {
    Pn.opacity = 1;
  }, Eh), vd();
}, Kz = () => {
  var e;
  Ih = window.setTimeout(Rh, (e = Pn.finishDelay) != null ? e : 0);
}, qz = () => {
  pd(), Pn.error = !0, Pn.value === 100 && (Pn.value = 0, Pn.transitionDuration = 0), Nh(), xi = window.setTimeout(() => {
    Pn.opacity = 1;
  }, Eh), vd(), Bh = window.setTimeout(Rh, 300);
}, Vh = {
  start: Wz,
  finish: Kz,
  error: qz,
  setDefaultOptions: jz,
  resetDefaultOptions: Yz
}, NN = Vh, _s = Vh, Lh = {
  tag: {
    type: String,
    default: "div"
  },
  locale: {
    type: String,
    default: "zh-CN"
  },
  messages: { type: Object }
}, Xz = Object.defineProperty, Gz = Object.defineProperties, Zz = Object.getOwnPropertyDescriptors, cv = Object.getOwnPropertySymbols, Jz = Object.prototype.hasOwnProperty, Qz = Object.prototype.propertyIsEnumerable, fv = (e, n, r) => n in e ? Xz(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, xz = (e, n) => {
  for (var r in n || (n = {})) Jz.call(n, r) && fv(e, r, n[r]);
  if (cv)
    for (var r of cv(n)) Qz.call(n, r) && fv(e, r, n[r]);
  return e;
}, _z = (e, n) => Gz(e, Zz(n)), { name: e6, n: n6 } = te("locale-provider"), _i = re({
  name: e6,
  props: Lh,
  setup(e, { slots: n }) {
    const r = C(() => {
      var a;
      return Object.entries((a = e.messages) != null ? a : {}).reduce((o, [i, l]) => (o[i] = _z(xz({}, l), { lang: i }), o), {});
    });
    dy({ t });
    function t(a) {
      if (ma(r.value, e.locale) && ma(r.value[e.locale], a)) return r.value[e.locale][a];
    }
    return () => Fn(e.tag, { class: n6() }, S(n.default));
  }
});
se(_i);
fe(_i, Lh);
var RN = _i, eu = _i, Fh = {
  label: {},
  value: {},
  disabled: Boolean,
  ripple: {
    type: Boolean,
    default: !0
  },
  option: Object
}, Hh = /* @__PURE__ */ Symbol("SELECT_BIND_OPTION_KEY");
function r6() {
  const { length: e, childProviders: n, bindChildren: r } = Bn(Hh);
  return {
    length: e,
    options: n,
    bindOptions: r
  };
}
function t6() {
  const { index: e, parentProvider: n, bindParent: r } = Dn(Hh);
  return ar(!!r, "Option", "<var-option/> must in <var-select/>"), {
    index: e,
    select: n,
    bindSelect: r
  };
}
var { name: a6, n: o6, classes: i6 } = te("option"), l6 = ["tabindex"];
function s6(e, n) {
  const r = Q("var-checkbox"), t = Q("maybe-v-node"), a = Q("var-hover-overlay"), o = _e("ripple"), i = _e("hover");
  return qe((b(), k("div", {
    ref: "root",
    class: p(e.classes(e.n(), e.n("$--box"), [e.optionSelected, e.n("--selected-color")], [e.disabled, e.n("--disabled")])),
    style: Z({ color: e.optionSelected ? e.focusColor : void 0 }),
    tabindex: e.disabled ? void 0 : "-1",
    onFocus: n[2] || (n[2] = (l) => e.isFocusing = !0),
    onBlur: n[3] || (n[3] = (l) => e.isFocusing = !1),
    onClick: n[4] || (n[4] = (...l) => e.handleClick && e.handleClick(...l))
  }, [
    L("div", {
      class: p(e.classes(e.n("cover"), [e.optionSelected, e.n("--selected-background")])),
      style: Z({ background: e.optionSelected ? e.focusColor : void 0 })
    }, null, 6),
    e.multiple ? (b(), $e(r, {
      key: 0,
      ref: "checkbox",
      modelValue: e.optionSelected,
      "onUpdate:modelValue": n[0] || (n[0] = (l) => e.optionSelected = l),
      "checked-color": e.focusColor,
      disabled: e.disabled,
      onClick: n[1] || (n[1] = Nn(() => {
      }, ["stop"])),
      onChange: e.handleSelect
    }, null, 8, [
      "modelValue",
      "checked-color",
      "disabled",
      "onChange"
    ])) : X("v-if", !0),
    F(e.$slots, "default", { selected: e.optionSelected }, () => [L("div", { class: p(e.classes(e.n("text"), e.n("$--ellipsis"))) }, [U(t, { is: e.labelVNode }, null, 8, ["is"])], 2)]),
    U(a, {
      hovering: e.hovering && !e.disabled,
      focusing: e.isFocusing && !e.disabled
    }, null, 8, ["hovering", "focusing"])
  ], 46, l6)), [
    [wr, e.visible],
    [o, { disabled: e.disabled || !e.ripple }],
    [
      i,
      e.handleHovering,
      "desktop"
    ]
  ]);
}
var Uh = re({
  name: a6,
  directives: {
    Ripple: pn,
    Hover: Wn
  },
  components: {
    VarCheckbox: dt,
    VarHoverOverlay: Zn,
    MaybeVNode: ir
  },
  props: Fh,
  setup(e) {
    const n = O(), r = O(!1), t = O(!1), a = C(() => {
      var B;
      return (B = e.option) != null ? B : {
        label: e.label,
        value: e.value,
        disabled: e.disabled
      };
    }), o = C(() => t.value), i = C(() => e.value), l = C(() => e.disabled), s = C(() => e.ripple), { select: u, bindSelect: d } = t6(), { pattern: c, showMenu: f, filterable: v, multiple: g, focusColor: h, onSelect: m, computeLabel: w, filter: $ } = u, { hovering: y, handleHovering: T } = sr(), z = C(() => {
      var B;
      return Un(e.label) ? e.label((B = e.option) != null ? B : {
        label: e.label,
        value: e.value,
        disabled: e.disabled
      }, t.value) : e.label;
    }), P = O(!0), R = C(() => !v.value || !c.value ? !0 : $(c.value, a.value)), H = C(() => f.value ? R.value : P.value), I = {
      label: z,
      value: i,
      disabled: l,
      ripple: s,
      selected: o,
      sync: M
    };
    ge([() => e.label, () => e.value], w), ge(() => [f.value, R.value], () => {
      f.value && (P.value = R.value);
    }, { immediate: !0 }), d(I), xe(() => window, "keydown", E), xe(() => window, "keyup", D);
    function N() {
      e.disabled || A();
    }
    function E(B) {
      r.value && ((B.key === " " || B.key === "Enter") && Ze(B), B.key === "Enter" && n.value.click());
    }
    function D(B) {
      r.value && B.key === " " && (Ze(B), n.value.click());
    }
    function A() {
      g.value && (t.value = !t.value), m(I);
    }
    function M(B) {
      t.value = B;
    }
    return {
      root: n,
      optionSelected: t,
      visible: H,
      multiple: g,
      focusColor: h,
      hovering: y,
      isFocusing: r,
      labelVNode: z,
      n: o6,
      classes: i6,
      handleHovering: T,
      handleClick: N,
      handleSelect: A
    };
  }
});
Uh.render = s6;
var el = Uh;
se(el);
fe(el, Fh);
var VN = el, No = el, u6 = Object.defineProperty, d6 = Object.defineProperties, c6 = Object.getOwnPropertyDescriptors, vv = Object.getOwnPropertySymbols, f6 = Object.prototype.hasOwnProperty, v6 = Object.prototype.propertyIsEnumerable, pv = (e, n, r) => n in e ? u6(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, p6 = (e, n) => {
  for (var r in n || (n = {})) f6.call(n, r) && pv(e, r, n[r]);
  if (vv)
    for (var r of vv(n)) v6.call(n, r) && pv(e, r, n[r]);
  return e;
}, m6 = (e, n) => d6(e, c6(n)), jh = m6(p6({
  modelValue: {
    type: String,
    default: ""
  },
  length: {
    type: [String, Number],
    default: 6
  },
  type: {
    type: String,
    default: "digit"
  },
  mask: Boolean,
  maskSymbol: {
    type: String,
    default: "•"
  },
  cellHeight: {
    type: [String, Number],
    default: 48
  },
  cellMaxWidth: {
    type: [String, Number],
    default: 48
  },
  disabled: Boolean,
  readonly: Boolean,
  autofocus: Boolean,
  gutter: {
    type: [String, Number],
    default: 8
  },
  align: {
    type: String,
    default: "center"
  },
  validateTrigger: {
    type: Array,
    default: () => ["onInput", "onComplete"]
  },
  rules: [
    Array,
    Function,
    Object
  ],
  allowPaste: {
    type: Boolean,
    default: !0
  },
  pasteTransform: Function,
  onInput: V(),
  onClick: V(),
  onPaste: V(),
  onComplete: V(),
  "onUpdate:modelValue": V()
}, He(Na, [
  "textColor",
  "focusColor",
  "blurColor"
])), { variant: {
  type: String,
  default: "outlined"
} }), g6 = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: h6, n: Xl, classes: b6 } = te("otp-input"), y6 = ["data-index"];
function w6(e, n) {
  const r = Q("var-input"), t = Q("var-form-details");
  return b(), k("div", {
    ref: "rootEl",
    class: p(e.classes(e.n(), e.n("$--box"), e.n(`--align-${e.align}`))),
    style: Z({
      "--otp-input-gutter": e.gutterStyle,
      "--otp-input-cell-height": e.cellHeightStyle,
      "--otp-input-cell-max-width": e.cellMaxWidthStyle
    }),
    onClick: n[1] || (n[1] = (...a) => e.handleClick && e.handleClick(...a)),
    onKeydown: n[2] || (n[2] = (...a) => e.handleKeydown && e.handleKeydown(...a)),
    onPaste: n[3] || (n[3] = (...a) => e.handlePaste && e.handlePaste(...a))
  }, [L("div", { class: p(e.n("cells")) }, [(b(!0), k(Be, null, We(e.cellIndexes, (a, o) => (b(), k(Be, { key: o }, [L("div", {
    class: p(e.n("cell")),
    "data-index": o
  }, [U(r, {
    ref_for: !0,
    ref: (i) => e.setInputRef(i, o),
    "model-value": e.getDisplayChar(o),
    type: e.nativeInputType,
    autocomplete: "one-time-code",
    placeholder: "",
    hint: !1,
    variant: e.variant,
    "text-color": e.textColor,
    "focus-color": e.focusColor,
    "blur-color": e.blurColor,
    disabled: e.formDisabled || e.disabled,
    readonly: e.formReadonly || e.readonly,
    inputmode: e.resolvedInputmode,
    "is-force-focusing-effect": e.activeIndex === o,
    "is-force-error-effect": !!e.errorMessage,
    "is-show-form-details": !1,
    onFocus: () => e.handleFocus(o),
    onBlur: n[0] || (n[0] = (i) => e.handleBlur(i)),
    onInput: (i) => e.handleCellInput(o, i)
  }, null, 8, [
    "model-value",
    "type",
    "variant",
    "text-color",
    "focus-color",
    "blur-color",
    "disabled",
    "readonly",
    "inputmode",
    "is-force-focusing-effect",
    "is-force-error-effect",
    "onFocus",
    "onInput"
  ])], 10, y6), e.shouldRenderSeparator(o) ? (b(), k("div", {
    key: 0,
    class: p(e.n("separator"))
  }, [F(e.$slots, "separator", { index: o })], 2)) : X("v-if", !0)], 64))), 128))], 2), U(t, {
    class: p(e.n("details")),
    "var-otp-input-cover": "",
    "error-message": e.errorMessage
  }, null, 8, ["class", "error-message"])], 38);
}
var Yh = re({
  name: h6,
  components: {
    VarFormDetails: Hn,
    VarInput: Ra
  },
  props: jh,
  setup(e) {
    const n = z0(), r = O(null), t = O([]), a = O(-1), { errorMessage: o, validateWithTrigger: i, validate: l, resetValidation: s } = xn(), { bindForm: u, form: d } = Kn(), c = C(() => G(e.length)), f = C(() => {
      var _;
      return (_ = H(e.maskSymbol)[0]) != null ? _ : "•";
    }), v = C(() => I(e.modelValue)), g = C(() => Array.from({ length: c.value })), h = C(() => Te(e.gutter)), m = C(() => Te(e.cellHeight)), w = C(() => Te(e.cellMaxWidth)), $ = C(() => e.type === "digit" ? "numeric" : void 0), y = C(() => e.type === "digit" ? "tel" : "text"), T = C(() => {
      var _;
      return (_ = d?.disabled.value) != null ? _ : !1;
    }), z = C(() => {
      var _;
      return (_ = d?.readonly.value) != null ? _ : !1;
    });
    let P = null, R = !1;
    u?.({
      validate: de,
      resetValidation: s,
      reset: J
    }), zn(() => {
      e.autofocus && ce();
    });
    function H(_) {
      return Array.from(_);
    }
    function I(_) {
      return N(_).slice(0, c.value);
    }
    function N(_) {
      switch (e.type) {
        case "digit":
          return _.replace(/\D+/g, "");
        case "alphanumeric":
          return H(_).filter((ve) => /[A-Za-z0-9]/.test(ve)).join("");
        default:
          return _;
      }
    }
    function E() {
      return H(v.value);
    }
    function D(_) {
      var ve;
      const x = (ve = E()[_]) != null ? ve : "";
      return x ? e.mask ? f.value : x : "";
    }
    function A(_, ve) {
      t.value[ve] = _ && "$" in _ ? _ : null;
    }
    function M(_) {
      if (_ >= c.value - 1 || !n.separator) return !1;
      const ve = n.separator({ index: _ });
      return Ho(ve).length > 0;
    }
    function B(_, ve = v.value) {
      Ve(() => {
        i(e.validateTrigger, _, e.rules, ve);
      });
    }
    function j(_) {
      H(_).length === c.value && (S(e.onComplete, _), B("onComplete", _));
    }
    function Y(_, ve) {
      if (_ === v.value) {
        ne(ve);
        return;
      }
      S(e["onUpdate:modelValue"], _), S(e.onInput, _), B("onInput", _), j(_);
    }
    function q(_) {
      return g6(this, null, function* () {
        var ve, x, ue, be, Ae;
        const sn = hn(_, 0, c.value - 1);
        (x = (ve = t.value[sn]) == null ? void 0 : ve.focus) == null || x.call(ve), yield Xr(), document.activeElement === ((ue = t.value[sn]) == null ? void 0 : ue.el) && ((Ae = (be = t.value[sn]) == null ? void 0 : be.select) == null || Ae.call(be));
      });
    }
    function ce(_) {
      q(_ ?? Math.min(E().length, c.value - 1));
    }
    function he() {
      t.value.forEach((_) => {
        var ve;
        (ve = _?.blur) == null || ve.call(_);
      });
    }
    function de() {
      return l(e.rules, v.value);
    }
    function J() {
      v.value !== "" && S(e["onUpdate:modelValue"], ""), s();
    }
    function ne(_) {
      var ve;
      const x = (ve = t.value[_]) == null ? void 0 : ve.el;
      x && (x.value = D(_));
    }
    function pe() {
      g.value.forEach((_, ve) => {
        ne(ve);
      });
    }
    function ze(_) {
      P = _, !R && (R = !0, Ve(() => {
        R = !1, P != null && (a.value = P, q(P), P = null);
      }));
    }
    function W(_, ve) {
      const x = E(), ue = hn(_, 0, x.length), be = [...x], Ae = ve.slice(0, c.value - ue);
      Ae.forEach((sn, ln) => {
        be[ue + ln] = sn;
      }), Y(be.join("").slice(0, c.value), ue), ze(hn(ue + Ae.length, 0, c.value - 1));
    }
    function ae(_, ve = hn(_, 0, c.value - 1)) {
      const x = E();
      x.splice(_, 1), Y(x.join(""), _), ze(ve);
    }
    function Ee(_) {
      const ve = E();
      if (!ve[_]) {
        if (_ <= 0) {
          pe();
          return;
        }
        ae(_ - 1, _ - 1);
        return;
      }
      ae(_, _ !== ve.length - 1 && _ > 0 ? _ - 1 : hn(_, 0, c.value - 1));
    }
    function je(_) {
      if (e.disabled || T.value) return;
      const ve = _.target, x = ve?.closest(`.${Xl("cell")}`), ue = x?.dataset.index;
      S(e.onClick, _), B("onClick"), ue != null && q(Number(ue));
    }
    function nn(_) {
      a.value = _, q(_);
    }
    function Xe(_) {
      var ve;
      const x = _.relatedTarget;
      (!x || !((ve = r.value) != null && ve.contains(x))) && (a.value = -1);
    }
    function en(_, ve) {
      const x = H(N(ve)), ue = E(), be = _ > ue.length;
      if (x.length === 0) {
        if (be) {
          ze(ue.length), ne(_);
          return;
        }
        ve === "" ? ae(_) : (ne(_), ze(_));
        return;
      }
      if (be) {
        W(ue.length, x);
        return;
      }
      W(_, x);
    }
    function tn(_) {
      var ve, x;
      if (!e.allowPaste || T.value || z.value || e.disabled || e.readonly) {
        _.preventDefault();
        return;
      }
      const ue = (x = (ve = _.clipboardData) == null ? void 0 : ve.getData("text")) != null ? x : "";
      if (!ue) return;
      _.preventDefault();
      const be = N(e.pasteTransform ? e.pasteTransform(ue) : ue);
      if (S(e.onPaste, be, _), B("onPaste", be), !be) {
        pe();
        return;
      }
      W(0, H(be));
    }
    function ke(_) {
      if (T.value || z.value || e.disabled || e.readonly) return;
      const ve = _.target, x = ve?.closest(`.${Xl("cell")}`), ue = x?.dataset.index;
      if (ue == null) return;
      const be = Number(ue);
      if (_.key === "Backspace" && E().length > 0) {
        _.preventDefault(), Ee(be);
        return;
      }
      if (_.key === "ArrowLeft" && be > 0) {
        _.preventDefault(), q(be - 1);
        return;
      }
      if (_.key === "ArrowRight" && be < c.value - 1) {
        _.preventDefault(), q(be + 1);
        return;
      }
    }
    return {
      rootEl: r,
      activeIndex: a,
      errorMessage: o,
      formDisabled: T,
      formReadonly: z,
      cellIndexes: g,
      gutterStyle: h,
      cellHeightStyle: m,
      cellMaxWidthStyle: w,
      resolvedInputmode: $,
      nativeInputType: y,
      align: e.align,
      n: Xl,
      classes: b6,
      setInputRef: A,
      getDisplayChar: D,
      shouldRenderSeparator: M,
      handleClick: je,
      handleFocus: nn,
      handleBlur: Xe,
      handleCellInput: en,
      handleKeydown: ke,
      handlePaste: tn,
      focus: ce,
      blur: he,
      reset: J,
      validate: de,
      resetValidation: s
    };
  }
});
Yh.render = w6;
var nl = Yh;
se(nl);
fe(nl, jh);
var LN = nl, nu = nl, Wh = {
  show: Boolean,
  lockScroll: {
    type: Boolean,
    default: !0
  },
  teleport: [
    String,
    Object,
    Boolean
  ],
  closeOnKeyEscape: {
    type: Boolean,
    default: !0
  },
  onClick: V(),
  onKeyEscape: V(),
  "onUpdate:show": V()
}, { name: k6, n: oo } = te("overlay"), rl = re({
  name: k6,
  inheritAttrs: !1,
  props: Wh,
  setup(e, { slots: n, attrs: r }) {
    const { zIndex: t } = Ma(() => e.show, 3), { onStackTop: a } = Zu(() => e.show, t), { disabled: o } = Tt();
    Ia(() => e.show, () => e.lockScroll), xe(() => window, "keydown", i);
    function i(d) {
      !a() || d.key !== "Escape" || !e.show || (S(e.onKeyEscape), e.closeOnKeyEscape && (Ze(d), S(e["onUpdate:show"], !1)));
    }
    function l() {
      S(e.onClick), S(e["onUpdate:show"], !1);
    }
    function s() {
      return U("div", Ge({
        class: oo(),
        style: { zIndex: t.value - 2 }
      }, r), [U("div", {
        class: oo("overlay"),
        style: { zIndex: t.value - 1 },
        onClick: l
      }, null), U("div", {
        class: oo("content"),
        style: { zIndex: t.value }
      }, [S(n.default)])]);
    }
    function u() {
      return U(bn, { name: oo("--fade") }, { default: () => [e.show && s()] });
    }
    return () => {
      const { teleport: d } = e;
      return d ? U(Hr, {
        to: d,
        disabled: o.value
      }, { default: () => [u()] }) : u();
    };
  }
});
se(rl);
fe(rl, Wh);
var FN = rl, ru = rl, Kh = {
  elevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !1
  },
  ripple: {
    type: [Boolean, Object],
    default: !1
  },
  radius: [Number, String],
  width: [Number, String],
  height: [Number, String],
  round: Boolean,
  inline: Boolean,
  variant: {
    type: String,
    default: "standard"
  },
  surface: String,
  hoverable: {
    type: [Boolean, Object],
    default: !1
  },
  active: {
    type: [Boolean, Object],
    default: !1
  },
  disabled: Boolean,
  onClick: V()
}, { name: $6, n: C6, classes: S6 } = te("paper");
function P6(e, n) {
  const r = Q("var-hover-overlay"), t = _e("ripple"), a = _e("hover");
  return qe((b(), k("div", {
    class: p(e.classes(e.n(), e.n("$--box"), [e.variant === "standard", e.formatElevation(e.elevation, 2)], [!e.disabled && (e.onClick || !e.normalizedHoverable.disabled), e.n("--cursor")], [e.disabled, e.n("--disabled")], [!e.disabled && e.normalizedActive.enabled, e.n("--active")], [e.round, e.n("--round")], [e.surfaceLow, e.n("--surface-low")], [e.variant === "outlined", e.n("--outlined")], [e.variant === "filled", e.n("--filled")], [e.inline, e.n("$--inline-flex")])),
    style: Z({
      width: e.toSizeUnit(e.width),
      height: e.toSizeUnit(e.height),
      "border-radius": e.toSizeUnit(e.radius),
      "--paper-active-color": e.normalizedActive.color
    }),
    onClick: n[0] || (n[0] = (...o) => e.handleClick && e.handleClick(...o))
  }, [
    F(e.$slots, "default"),
    U(r, {
      class: p(e.n("active-overlay")),
      hovering: !e.disabled && e.normalizedActive.enabled
    }, null, 8, ["class", "hovering"]),
    U(r, {
      hovering: !e.disabled && !e.normalizedHoverable.disabled ? e.hovering : !1,
      color: e.normalizedHoverable.color
    }, null, 8, ["hovering", "color"])
  ], 6)), [[t, {
    disabled: e.disabled || e.normalizedRipple.disabled,
    color: e.normalizedRipple.color
  }], [
    a,
    e.handleHovering,
    "desktop"
  ]]);
}
var qh = re({
  name: $6,
  directives: {
    Ripple: pn,
    Hover: Wn
  },
  components: { VarHoverOverlay: Zn },
  props: Kh,
  setup(e) {
    const n = C(() => e.surface === "low" && e.variant !== "filled"), { hovering: r, handleHovering: t } = sr(), a = C(() => l(e.ripple)), o = C(() => s(e.hoverable)), i = C(() => u(e.active));
    function l(c) {
      return Sn(c) ? {
        disabled: !!c.disabled,
        color: c.color
      } : {
        disabled: !c,
        color: void 0
      };
    }
    function s(c) {
      return Sn(c) ? {
        disabled: !!c.disabled,
        color: c.color
      } : {
        disabled: !c,
        color: void 0
      };
    }
    function u(c) {
      return Sn(c) ? {
        enabled: !0,
        color: c.color
      } : {
        enabled: c,
        color: void 0
      };
    }
    function d(c) {
      e.disabled || S(e.onClick, c);
    }
    return {
      n: C6,
      classes: S6,
      formatElevation: Tn,
      surfaceLow: n,
      normalizedRipple: a,
      normalizedHoverable: o,
      normalizedActive: i,
      hovering: r,
      handleHovering: t,
      toSizeUnit: Te,
      handleClick: d
    };
  }
});
qh.render = P6;
var tl = qh;
se(tl);
fe(tl, Kh);
var HN = tl, tu = tl, O6 = Object.defineProperty, mv = Object.getOwnPropertySymbols, z6 = Object.prototype.hasOwnProperty, T6 = Object.prototype.propertyIsEnumerable, gv = (e, n, r) => n in e ? O6(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, E6 = (e, n) => {
  for (var r in n || (n = {})) z6.call(n, r) && gv(e, r, n[r]);
  if (mv)
    for (var r of mv(n)) T6.call(n, r) && gv(e, r, n[r]);
  return e;
}, Xh = E6({
  modelValue: {
    type: Array,
    default: () => []
  },
  columns: {
    type: Array,
    default: () => []
  },
  title: String,
  textKey: {
    type: String,
    default: "text"
  },
  valueKey: {
    type: String,
    default: "value"
  },
  childrenKey: {
    type: String,
    default: "children"
  },
  toolbar: {
    type: Boolean,
    default: !0
  },
  cascade: Boolean,
  optionHeight: {
    type: [Number, String],
    default: 44
  },
  optionCount: {
    type: [Number, String],
    default: 6
  },
  columnsCount: [String, Number],
  confirmButtonText: String,
  cancelButtonText: String,
  confirmButtonTextColor: String,
  cancelButtonTextColor: String,
  dynamic: Boolean,
  onChange: V(),
  onConfirm: V(),
  onCancel: V(),
  "onUpdate:modelValue": V()
}, He(xt, [
  "show",
  "onUpdate:show",
  "closeOnClickOverlay",
  "closeOnKeyEscape",
  "teleport",
  "safeArea",
  "onOpen",
  "onClose",
  "onOpened",
  "onClosed",
  "onClickOverlay",
  "onRouteChange",
  "onKeyEscape"
])), { name: D6, n: B6, classes: I6 } = te("picker"), hv = 300, M6 = 15, bv = 200, A6 = 1e3, yv = 0, N6 = [
  "onTouchstartPassive",
  "onTouchmove",
  "onTouchend"
], R6 = ["onTransitionend"], V6 = ["onClick"];
function L6(e, n) {
  const r = Q("var-button");
  return b(), $e(Gt(e.dynamic ? e.n("$-popup") : e.Transition), Ge(e.dynamic ? {
    onOpen: e.onOpen,
    onOpened: e.onOpened,
    onClose: e.onClose,
    onClosed: e.onClosed,
    onClickOverlay: e.onClickOverlay,
    onRouteChange: e.onRouteChange,
    onKeyEscape: e.onKeyEscape,
    closeOnClickOverlay: e.closeOnClickOverlay,
    closeOnKeyEscape: e.closeOnKeyEscape,
    teleport: e.teleport,
    show: e.show,
    safeArea: e.safeArea,
    "onUpdate:show": e.handlePopupUpdateShow,
    position: "bottom",
    class: e.n("popup")
  } : null, { "var-picker-cover": "" }), {
    default: le(() => [L("div", Ge({ class: e.n() }, e.$attrs), [e.toolbar ? (b(), k("div", {
      key: 0,
      class: p(e.n("toolbar"))
    }, [
      F(e.$slots, "cancel", {}, () => [U(r, {
        class: p(e.n("cancel-button")),
        "var-picker-cover": "",
        text: "",
        "text-color": e.cancelButtonTextColor,
        onClick: e.cancel
      }, {
        default: le(() => {
          var t;
          return [Fe(me((t = e.cancelButtonText) != null ? t : (e.pt ? e.pt : e.t)("pickerCancelButtonText")), 1)];
        }),
        _: 1
      }, 8, [
        "class",
        "text-color",
        "onClick"
      ])]),
      F(e.$slots, "title", {}, () => {
        var t;
        return [L("div", { class: p(e.n("title")) }, me((t = e.title) != null ? t : (e.pt ? e.pt : e.t)("pickerTitle")), 3)];
      }),
      F(e.$slots, "confirm", {}, () => [U(r, {
        class: p(e.n("confirm-button")),
        text: "",
        "var-picker-cover": "",
        "text-color": e.confirmButtonTextColor,
        onClick: e.confirm
      }, {
        default: le(() => {
          var t;
          return [Fe(me((t = e.confirmButtonText) != null ? t : (e.pt ? e.pt : e.t)("pickerConfirmButtonText")), 1)];
        }),
        _: 1
      }, 8, [
        "class",
        "text-color",
        "onClick"
      ])])
    ], 2)) : X("v-if", !0), L("div", {
      class: p(e.n("columns")),
      style: Z({ height: `${e.columnHeight}px` })
    }, [
      (b(!0), k(Be, null, We(e.scrollColumns, (t) => (b(), k("div", {
        key: t.id,
        class: p(e.n("column")),
        onTouchstartPassive: (a) => e.handleTouchstart(a, t),
        onTouchmove: Nn((a) => e.handleTouchmove(a, t), ["prevent"]),
        onTouchend: (a) => e.handleTouchend(t)
      }, [L("div", {
        ref_for: !0,
        ref: (a) => e.setScrollEl(a, t),
        class: p(e.n("scroller")),
        style: Z({
          transform: `translateY(${t.translate}px)`,
          transitionDuration: `${t.duration}ms`,
          transitionProperty: t.duration ? "transform" : "none"
        }),
        onTransitionend: (a) => e.handleTransitionend(t)
      }, [(b(!0), k(Be, null, We(t.column, (a, o) => (b(), k("div", {
        key: e.getValue(a),
        class: p(e.classes(e.n("option"), a.className)),
        style: Z({ height: `${e.optionHeight}px` }),
        onClick: (i) => e.handleClick(t, o)
      }, [L("div", { class: p(e.classes(e.n("text"), a.textClassName)) }, me(a[e.getOptionKey("text")]), 3)], 14, V6))), 128))], 46, R6)], 42, N6))), 128)),
      L("div", {
        class: p(e.n("picked")),
        style: Z({
          top: `${e.center}px`,
          height: `${e.optionHeight}px`
        })
      }, null, 6),
      L("div", {
        class: p(e.n("mask")),
        style: Z({ backgroundSize: `100% ${(e.columnHeight - e.optionHeight) / 2}px` })
      }, null, 6)
    ], 6)], 16)]),
    _: 3
  }, 16);
}
var Gh = re({
  name: D6,
  components: {
    VarButton: Jn,
    VarPopup: st
  },
  inheritAttrs: !1,
  props: Xh,
  setup(e) {
    const n = wn(e, "modelValue"), r = O([]), t = C(() => G(e.columnsCount)), a = C(() => vn(e.optionHeight)), o = C(() => vn(e.optionCount)), i = C(() => o.value * a.value / 2 - a.value / 2), l = C(() => o.value * a.value), { prevY: s, moveY: u, dragging: d, startTouch: c, moveTouch: f, endTouch: v } = Jt(), { t: g } = $r();
    let h = [];
    R(), ge(() => e.columns, R, { deep: !0 }), ge(() => n.value, R);
    function m(W) {
      return {
        text: e.textKey,
        value: e.valueKey,
        children: e.childrenKey
      }[W];
    }
    function w(W) {
      var ae;
      return (ae = W[m("value")]) != null ? ae : W[m("text")];
    }
    function $(W) {
      h = [...W];
    }
    function y(W) {
      return (e.columnsCount != null ? W.slice(0, t.value) : W).map((ae, Ee) => {
        const je = {
          id: yv++,
          prevY: 0,
          momentumPrevY: 0,
          touching: !1,
          translate: i.value,
          index: 0,
          duration: 0,
          momentumTime: 0,
          column: ae,
          scrollEl: null,
          scrolling: !1
        }, nn = n.value[Ee], Xe = je.column.findIndex((en) => nn === w(en));
        return je.index = Xe === -1 ? 0 : Xe, M(je), je;
      });
    }
    function T(W) {
      const ae = [];
      return z(ae, W), ae;
    }
    function z(W, ae, Ee = !0, je = 1) {
      var nn;
      if (ae.length && (e.columnsCount == null || je <= t.value)) {
        const Xe = {
          id: yv++,
          prevY: 0,
          momentumPrevY: 0,
          touching: !1,
          translate: i.value,
          index: 0,
          duration: 0,
          momentumTime: 0,
          column: ae,
          scrollEl: null,
          scrolling: !1
        };
        if (W.push(Xe), Ee) {
          const en = n.value[W.length - 1], tn = ae.findIndex((ke) => en === w(ke));
          Xe.index = tn === -1 ? 0 : tn;
        }
        M(Xe), z(W, (nn = Xe.column[Xe.index][m("children")]) != null ? nn : [], Ee, je + 1);
      }
    }
    function P(W) {
      var ae;
      r.value.splice(r.value.indexOf(W) + 1), z(r.value, (ae = W.column[W.index][m("children")]) != null ? ae : [], !1, r.value.length + 1);
    }
    function R() {
      r.value = e.cascade ? T(e.columns) : y(e.columns);
      const { indexes: W } = A();
      $(W);
    }
    function H(W, ae) {
      ae.scrollEl = W;
    }
    function I(W) {
      S(e["onUpdate:show"], W);
    }
    function N(W) {
      const ae = i.value - W.column.length * a.value, Ee = a.value + i.value;
      W.translate = hn(W.translate, ae, Ee);
    }
    function E(W, ae) {
      const Ee = Math.round((i.value - ae) / a.value);
      return E0(Ee, W.column);
    }
    function D(W) {
      return W.translate = i.value - W.index * a.value, W.translate;
    }
    function A() {
      const W = [], ae = [], Ee = [];
      return r.value.forEach(({ column: je, index: nn }) => {
        const Xe = je[nn];
        W.push(w(Xe)), ae.push(nn), Ee.push(Xe);
      }), {
        values: W,
        indexes: ae,
        options: Ee
      };
    }
    function M(W, ae = 0) {
      D(W), W.duration = ae;
    }
    function B(W, ae, Ee) {
      W.translate += Math.abs(ae / Ee) / 3e-3 * (ae < 0 ? -1 : 1);
    }
    function j(W, ae) {
      d.value || (W.index = ae, M(W, bv));
    }
    function Y(W, ae) {
      ae.touching = !0, ae.translate = Vl(ae.scrollEl), c(W);
    }
    function q(W, ae) {
      if (!ae.touching) return;
      f(W), ae.scrolling = !1, ae.duration = 0, ae.prevY = s.value, ae.translate += u.value, N(ae);
      const Ee = performance.now();
      Ee - ae.momentumTime > hv && (ae.momentumTime = Ee, ae.momentumPrevY = ae.translate);
    }
    function ce(W) {
      v(), W.touching = !1, W.prevY = 0;
      const ae = W.translate - W.momentumPrevY, Ee = performance.now() - W.momentumTime, je = Math.abs(ae) >= M6 && Ee <= hv, nn = W.translate;
      je && B(W, ae, Ee), W.index = E(W, W.translate), M(W, je ? A6 : bv), W.scrolling = W.translate !== nn, W.scrolling || J(W);
    }
    function he(W) {
      W.scrolling = !1, J(W);
    }
    function de() {
      const { indexes: W } = A();
      return W.every((ae, Ee) => ae === h[Ee]);
    }
    function J(W) {
      const { onChange: ae, cascade: Ee } = e;
      if (de()) return;
      Ee && P(W);
      const je = r.value.some((ke) => ke.scrolling), nn = r.value.some((ke) => ke.touching);
      if (je || nn) return;
      const { values: Xe, indexes: en, options: tn } = A();
      $(en), S(ae, Xe, en, tn), n.value = Xe;
    }
    function ne() {
      if (e.cascade) {
        const W = r.value.find((ae) => ae.scrolling);
        W && (W.index = E(W, Vl(W.scrollEl)), W.scrolling = !1, M(W), P(W));
      } else r.value.forEach((W) => {
        W.index = E(W, Vl(W.scrollEl)), M(W);
      });
    }
    function pe() {
      ne();
      const { values: W, indexes: ae, options: Ee } = A();
      $(ae), S(e.onConfirm, W, ae, Ee);
    }
    function ze() {
      ne();
      const { values: W, indexes: ae, options: Ee } = A();
      $(ae), S(e.onCancel, W, ae, Ee);
    }
    return {
      optionHeight: a,
      optionCount: o,
      scrollColumns: r,
      columnHeight: l,
      center: i,
      Transition: bn,
      pt: g,
      t: mn,
      n: B6,
      classes: I6,
      setScrollEl: H,
      getOptionKey: m,
      getValue: w,
      handlePopupUpdateShow: I,
      handleTouchstart: Y,
      handleTouchmove: q,
      handleTouchend: ce,
      handleTransitionend: he,
      confirm: pe,
      cancel: ze,
      handleClick: j
    };
  }
});
Gh.render = L6;
var Wa = Gh, Rt;
function ea(e) {
  return new Promise((n) => {
    ea.close();
    const r = Ke(e) ? { columns: e } : e, t = Cn(r);
    t.dynamic = !0, t.teleport = "body", Rt = t;
    function a() {
      Rt === t && (Rt = null);
    }
    const { unmountInstance: o } = Qt(Wa, t, {
      onConfirm: (i, l, s) => {
        S(t.onConfirm, i, l, s), n({
          state: "confirm",
          values: i,
          indexes: l,
          options: s
        }), t.show = !1, a();
      },
      onCancel: (i, l, s) => {
        S(t.onCancel, i, l, s), n({
          state: "cancel",
          values: i,
          indexes: l,
          options: s
        }), t.show = !1, a();
      },
      onClose: () => {
        S(t.onClose), n({ state: "close" }), a();
      },
      onClosed: () => {
        S(t.onClosed), o(), a();
      },
      onRouteChange: () => {
        o(), a();
      },
      "onUpdate:show": (i) => {
        t.show = i;
      }
    });
    t.show = !0;
  });
}
ea.close = function() {
  if (Rt == null) return;
  const e = Rt;
  Rt = null, Ve().then(() => {
    e.show = !1;
  });
};
ea.Component = Wa;
se(Wa);
se(Wa, ea);
fe(ea, Xh);
var UN = Wa, au = ea, Zh = {
  mode: {
    type: String,
    default: "linear"
  },
  lineWidth: {
    type: [Number, String],
    default: 4
  },
  color: [String, Object],
  trackColor: String,
  value: {
    type: [Number, String],
    default: 0
  },
  label: Boolean,
  labelClass: String,
  size: {
    type: [Number, String],
    default: 40
  },
  rotate: {
    type: Number,
    default: 0
  },
  track: {
    type: Boolean,
    default: !0
  },
  indeterminate: Boolean,
  type: {
    type: String,
    default: "primary"
  }
}, Mt = 100, io = 0, bt = 20, wv = 2 * Math.PI * bt, { name: F6, n: H6, classes: U6 } = te("progress"), j6 = ["aria-valuenow"], Y6 = ["viewBox"], W6 = { key: 0 }, K6 = ["id"], q6 = ["offset", "stop-color"], X6 = [
  "d",
  "stroke-width",
  "stroke-dasharray"
], G6 = [
  "d",
  "stroke-width",
  "stroke-dasharray",
  "stroke-dashoffset"
];
function Z6(e, n) {
  return b(), k("div", {
    class: p(e.n()),
    role: "progressbar",
    "aria-valuemin": "0",
    "aria-valuemax": "100",
    "aria-valuenow": e.indeterminate ? void 0 : e.mode === "linear" ? e.linearProps.value : e.circleProps.value
  }, [e.mode === "linear" ? (b(), k("div", {
    key: 0,
    class: p(e.n("linear"))
  }, [L("div", {
    class: p(e.classes(e.n("linear-block"), [e.track, e.n("linear-background")])),
    style: Z({
      height: e.toSizeUnit(e.lineWidth),
      background: e.trackColor
    })
  }, [e.indeterminate ? (b(), k("div", {
    key: 0,
    class: p(e.n("linear-indeterminate"))
  }, [L("div", {
    class: p(e.classes(e.n(`linear--${e.type}`))),
    style: Z({ background: e.progressColor })
  }, null, 6), L("div", {
    class: p(e.classes(e.n(`linear--${e.type}`))),
    style: Z({ background: e.progressColor })
  }, null, 6)], 2)) : (b(), k("div", {
    key: 1,
    class: p(e.classes(e.n("linear-certain"), e.n(`linear--${e.type}`))),
    style: Z({
      background: e.progressColor,
      width: e.linearProps.width
    })
  }, null, 6))], 6), e.label ? (b(), k("div", {
    key: 0,
    class: p(e.classes(e.n("linear-label"), [e.labelClass, e.labelClass]))
  }, [F(e.$slots, "default", {}, () => [Fe(me(e.linearProps.roundValue), 1)])], 2)) : X("v-if", !0)], 2)) : X("v-if", !0), e.mode === "circle" ? (b(), k("div", {
    key: 1,
    class: p(e.classes(e.n("circle"), [e.indeterminate, e.n("circle-indeterminate")])),
    style: Z({
      width: e.toSizeUnit(e.size),
      height: e.toSizeUnit(e.size)
    })
  }, [(b(), k("svg", {
    class: p(e.n("circle-svg")),
    viewBox: e.circleProps.viewBox
  }, [
    e.isPlainObject(e.color) ? (b(), k("defs", W6, [L("linearGradient", {
      id: e.id,
      x1: "100%",
      y1: "0%",
      x2: "0%",
      y2: "0%"
    }, [(b(!0), k(Be, null, We(e.linearGradientProgress, (r, t) => (b(), k("stop", {
      key: t,
      offset: r,
      "stop-color": e.color[r]
    }, null, 8, q6))), 128))], 8, K6)])) : X("v-if", !0),
    e.track ? (b(), k("path", {
      key: 1,
      class: p(e.n("circle-background")),
      d: e.circleProps.path,
      fill: "transparent",
      "stroke-width": e.circleProps.strokeWidth,
      "stroke-dasharray": e.CIRCUMFERENCE,
      style: Z({ stroke: e.trackColor })
    }, null, 14, X6)) : X("v-if", !0),
    L("path", {
      class: p(e.classes(e.n("circle-certain"), e.n(`circle--${e.type}`), [e.indeterminate, e.n("circle-overlay")])),
      d: e.circleProps.path,
      fill: "transparent",
      "stroke-width": e.circleProps.strokeWidth,
      "stroke-dasharray": e.CIRCUMFERENCE,
      "stroke-dashoffset": e.circleProps.strokeOffset,
      style: Z({
        stroke: e.progressColor,
        transform: `rotateZ(${e.rotate}deg)`,
        transformOrigin: "50% 50%"
      })
    }, null, 14, G6)
  ], 10, Y6)), e.label ? (b(), k("div", {
    key: 0,
    class: p(e.classes(e.n("circle-label"), e.labelClass))
  }, [F(e.$slots, "default", {}, () => [Fe(me(e.circleProps.roundValue), 1)])], 2)) : X("v-if", !0)], 6)) : X("v-if", !0)], 10, j6);
}
var Jh = re({
  name: F6,
  props: Zh,
  setup(e) {
    const n = np(), r = C(() => {
      const i = G(e.value), l = hn(i, io, Mt), s = hn(Math.round(i), io, Mt);
      return {
        width: `${l}%`,
        roundValue: `${s}%`,
        value: l
      };
    }), t = C(() => {
      const { size: i, lineWidth: l, value: s } = e, u = bt / (1 - vn(l) / vn(i)) * 2, d = `0 0 ${u} ${u}`, c = hn(Math.round(G(s)), io, Mt), f = `${(Mt - c) / Mt * wv}`, v = vn(l) / vn(i) * u, g = `M ${u / 2} ${u / 2} m 0 -20 a ${bt} ${bt} 
        0 1 1 0 40 a ${bt} ${bt} 0 1 1 0 -40`;
      return {
        strokeWidth: v,
        viewBox: d,
        strokeOffset: f,
        roundValue: `${c}%`,
        path: g,
        value: hn(G(s), io, Mt)
      };
    }), a = C(() => Sn(e.color) ? `url(#${n.value})` : e.color), o = C(() => Object.keys(e.color).sort((i, l) => parseFloat(i) - parseFloat(l)));
    return {
      id: n,
      linearProps: r,
      CIRCUMFERENCE: wv,
      RADIUS: bt,
      circleProps: t,
      progressColor: a,
      linearGradientProgress: o,
      n: H6,
      classes: U6,
      toSizeUnit: Te,
      isPlainObject: Sn
    };
  }
});
Jh.render = Z6;
var al = Jh;
se(al);
fe(al, Zh);
var jN = al, ou = al, Qh = {
  modelValue: Boolean,
  disabled: Boolean,
  animationDuration: {
    type: [Number, String],
    default: 300
  },
  successDuration: {
    type: [Number, String],
    default: 2e3
  },
  bgColor: String,
  successBgColor: String,
  color: String,
  successColor: String,
  target: [String, Object],
  onRefresh: V(),
  "onUpdate:modelValue": V()
}, J6 = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: Q6, n: kv, classes: x6 } = te("pull-refresh"), $v = 150;
function _6(e, n) {
  const r = Q("var-icon");
  return b(), k("div", {
    ref: "freshNode",
    class: p(e.n()),
    onTouchstart: n[0] || (n[0] = (...t) => e.handleTouchstart && e.handleTouchstart(...t)),
    onTouchend: n[1] || (n[1] = (...t) => e.handleTouchend && e.handleTouchend(...t)),
    onTouchcancel: n[2] || (n[2] = (...t) => e.handleTouchend && e.handleTouchend(...t))
  }, [L("div", {
    ref: "controlNode",
    class: p(e.classes(e.n("control"), e.n("$-elevation--2"), [e.isSuccess, e.n("control-success")])),
    style: Z(e.controlStyle)
  }, [U(r, {
    name: e.iconName,
    transition: e.ICON_TRANSITION,
    class: p(e.classes(e.n("icon"), [e.refreshStatus === "loading", e.n("animation")])),
    "var-pull-refresh-cover": ""
  }, null, 8, [
    "name",
    "transition",
    "class"
  ])], 6), F(e.$slots, "default")], 34);
}
var xh = re({
  name: Q6,
  components: { VarIcon: Je },
  props: Qh,
  setup(e) {
    const n = O(0), r = O(null), t = O(null), a = O(0), o = O("-125%"), i = O("arrow-down"), l = O("default"), s = O(!1), u = C(() => Math.abs(2 * n.value)), d = C(() => l.value === "success"), c = C(() => l.value !== "loading" && l.value !== "success" && !e.disabled), f = C(() => ({
      transform: `translate3d(0px, ${On(o.value) ? o.value : `${o.value}px`}, 0px) translate(-50%, 0)`,
      transition: s.value ? `transform ${e.animationDuration}ms` : void 0,
      background: d.value ? e.successBgColor : e.bgColor,
      color: d.value ? e.successColor : e.color
    })), { startTouch: v, moveTouch: g, endTouch: h, isReachTop: m } = Jt();
    let w, $;
    ge(() => e.modelValue, (N) => {
      N === !1 && (s.value = !0, l.value = "success", i.value = "checkbox-marked-circle", setTimeout(() => {
        o.value = n.value, I();
      }, G(e.successDuration)));
    }), zn(H), xe(r, "touchmove", P);
    function y(N) {
      if (i.value !== N)
        return i.value = N, new Promise((E) => {
          window.setTimeout(E, $v);
        });
    }
    function T(N) {
      ("classList" in w ? w : document.body).classList[N](`${kv()}--lock`);
    }
    function z(N) {
      if (v(N), n.value === 0) {
        const { width: E } = $n(t.value);
        n.value = -(E + E * 0.25);
      }
      $ = ut(N.target);
    }
    function P(N) {
      if (g(N), !c.value || !$ || $ !== w && kt($) > 0 || kt(w) > 0) return;
      m(w) && Ze(N), l.value !== "pulling" && (l.value = "pulling", a.value = N.touches[0].clientY), m(w) && tr(o.value) && o.value > n.value && T("add");
      const E = (N.touches[0].clientY - a.value) / 2 + n.value;
      o.value = E >= u.value ? u.value : E, y(o.value >= u.value * 0.2 ? "refresh" : "arrow-down");
    }
    function R() {
      return J6(this, null, function* () {
        h(), c.value && (s.value = !0, G(o.value) >= u.value * 0.2 ? (yield y("refresh"), l.value = "loading", o.value = u.value * 0.3, S(e["onUpdate:modelValue"], !0), Ve(() => {
          S(e.onRefresh);
        }), T("remove")) : (l.value = "loosing", i.value = "arrow-down", o.value = n.value, setTimeout(() => {
          s.value = !1, T("remove");
        }, G(e.animationDuration))), $ = null);
      });
    }
    function H() {
      w = e.target ? zp(e.target, "PullRefresh") : ut(r.value);
    }
    function I() {
      setTimeout(() => {
        l.value = "default", i.value = "arrow-down", s.value = !1;
      }, G(e.animationDuration));
    }
    return {
      ICON_TRANSITION: $v,
      refreshStatus: l,
      freshNode: r,
      controlNode: t,
      iconName: i,
      controlStyle: f,
      isSuccess: d,
      n: kv,
      classes: x6,
      handleTouchstart: z,
      handleTouchmove: P,
      handleTouchend: R
    };
  }
});
xh.render = _6;
var ol = xh;
se(ol);
fe(ol, Qh);
var YN = ol, iu = ol, _h = {
  modelValue: {
    type: [
      String,
      Number,
      Boolean,
      Object,
      Array
    ],
    default: void 0
  },
  direction: {
    type: String,
    default: "horizontal"
  },
  options: {
    type: Array,
    default: () => []
  },
  ariaLabel: {
    type: String,
    default: ""
  },
  labelKey: {
    type: String,
    default: "label"
  },
  valueKey: {
    type: String,
    default: "value"
  },
  validateTrigger: {
    type: Array,
    default: () => ["onChange"]
  },
  rules: [
    Array,
    Function,
    Object
  ],
  onChange: V(),
  "onUpdate:modelValue": V()
}, { name: e8, n: n8, classes: r8 } = te("radio-group"), t8 = ["aria-label"];
function a8(e, n) {
  const r = Q("maybe-v-node"), t = Q("var-radio"), a = Q("var-form-details");
  return b(), k("div", { class: p(e.n("wrap")) }, [L("div", {
    "aria-label": e.ariaLabel,
    role: "radiogroup",
    class: p(e.classes(e.n(), e.n(`--${e.direction}`)))
  }, [e.options.length ? (b(!0), k(Be, { key: 0 }, We(e.options, (o) => (b(), $e(t, {
    key: o[e.valueKey],
    "checked-value": o[e.valueKey],
    disabled: o.disabled
  }, {
    default: le(({ checked: i }) => [U(r, { is: e.isFunction(o[e.labelKey]) ? o[e.labelKey](o, i) : o[e.labelKey] }, null, 8, ["is"])]),
    _: 2
  }, 1032, ["checked-value", "disabled"]))), 128)) : X("v-if", !0), F(e.$slots, "default")], 10, t8), U(a, { "error-message": e.errorMessage }, null, 8, ["error-message"])], 2);
}
var eb = re({
  name: e8,
  components: {
    VarFormDetails: Hn,
    VarRadio: Ca,
    MaybeVNode: ir
  },
  props: _h,
  setup(e) {
    const { length: n, radios: r, bindRadios: t } = PP(), { bindForm: a } = Kn(), { errorMessage: o, validateWithTrigger: i, validate: l, resetValidation: s } = xn(), u = C(() => o.value), d = O(!1), c = {
      onToggle: m,
      validate: w,
      reset: $,
      resetValidation: s,
      hasChecked: C(() => d.value),
      errorMessage: u
    };
    ge(() => e.modelValue, h), ge(() => n.value, h), S(a, c), t(c), xe(() => window, "keydown", f);
    function f(y) {
      const T = r.findIndex(({ isFocusing: z }) => z.value);
      if (T !== -1 && r.some(({ moveable: z }, P) => P === T ? !1 : z())) {
        if ([
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight"
        ].includes(y.key) && Ze(y), y.key === "ArrowUp" || y.key === "ArrowLeft") {
          v(T, "prev");
          return;
        }
        (y.key === "ArrowDown" || y.key === "ArrowRight") && v(T, "next");
      }
    }
    function v(y, T) {
      for (; ; ) {
        T === "prev" ? y-- : y++, y < 0 && (y = r.length - 1), y > r.length - 1 && (y = 0);
        const P = r[y];
        if (P.moveable()) {
          P.move();
          break;
        }
      }
    }
    function g(y) {
      Ve(() => {
        const { validateTrigger: T, rules: z, modelValue: P } = e;
        i(T, y, z, P);
      });
    }
    function h() {
      r.forEach(({ sync: y }) => {
        y(e.modelValue) && (d.value = !0);
      });
    }
    function m(y) {
      S(e["onUpdate:modelValue"], y), S(e.onChange, y), g("onChange");
    }
    function w() {
      return l(e.rules, e.modelValue);
    }
    function $() {
      S(e["onUpdate:modelValue"], void 0), s();
    }
    return {
      errorMessage: o,
      n: n8,
      classes: r8,
      reset: $,
      validate: w,
      resetValidation: s,
      isFunction: Un
    };
  }
});
eb.render = a8;
var il = eb;
se(il);
fe(il, _h);
var WN = il, lu = il, nb = {
  active: {
    type: [Number, String],
    default: 0
  },
  ripple: {
    type: Boolean,
    default: !1
  },
  showLabel: {
    type: Boolean,
    default: !0
  },
  bordered: Boolean,
  onChange: V(),
  "onUpdate:active": V()
}, rb = /* @__PURE__ */ Symbol("RAIL_NAVIGATION_BIND_RAIL_NAVIGATION_ITEM_KEY");
function o8() {
  const { bindChildren: e } = Bn(rb);
  return { bindRailNavigationItem: e };
}
var { name: i8, n: l8, classes: s8 } = te("rail-navigation");
function u8(e, n) {
  return b(), k("aside", Ge({ class: e.classes(e.n(), e.n("$--box"), [e.bordered, e.n("--border")]) }, e.$attrs), [
    e.$slots.start ? (b(), k("div", {
      key: 0,
      class: p(e.n("start"))
    }, [F(e.$slots, "start")], 2)) : X("v-if", !0),
    L("nav", { class: p(e.n("content")) }, [F(e.$slots, "default")], 2),
    e.$slots.end ? (b(), k("div", {
      key: 1,
      class: p(e.n("end"))
    }, [F(e.$slots, "end")], 2)) : X("v-if", !0)
  ], 16);
}
var tb = re({
  name: i8,
  props: nb,
  setup(e) {
    const n = C(() => e.active), r = C(() => e.ripple), t = C(() => e.showLabel), { bindRailNavigationItem: a } = o8();
    a({
      active: n,
      ripple: r,
      showLabel: t,
      onToggle: o
    });
    function o(i) {
      n.value !== i && (S(e["onUpdate:active"], i), S(e.onChange, i));
    }
    return {
      n: l8,
      classes: s8
    };
  }
});
tb.render = u8;
var ll = tb;
se(ll);
fe(ll, nb);
var KN = ll, su = ll, ab = {
  name: [Number, String],
  label: String,
  icon: He(gn, "name"),
  namespace: He(gn, "namespace"),
  badge: {
    type: [Boolean, Object],
    default: !1
  },
  disabled: Boolean,
  onClick: V(),
  onMouseenter: V(),
  onMouseleave: V()
};
function d8() {
  const { parentProvider: e, index: n, bindParent: r } = Dn(rb);
  return ar(!!r, "RailNavigationItem", "<var-rail-navigation-item/> must in <var-rail-navigation/>"), {
    index: n,
    railNavigation: e,
    bindRailNavigation: r
  };
}
var c8 = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: f8, n: v8, classes: p8 } = te("rail-navigation-item"), m8 = {
  type: "primary",
  dot: !0
}, g8 = ["aria-disabled"];
function h8(e, n) {
  const r = Q("var-icon"), t = Q("var-badge"), a = _e("ripple");
  return qe((b(), k("div", {
    class: p(e.classes(e.n(), [e.isActive, e.n("--active")], [e.disabled, e.n("--disabled")], [e.ripple && !e.disabled, e.n("--ripple-enabled")], [!e.showLabel, e.n("--icon-only")])),
    style: Z({ "--rail-navigation-item-transition-duration-override": e.allowTransition && !e.ripple ? void 0 : "0ms" }),
    "aria-disabled": e.disabled,
    role: "button",
    onClick: n[0] || (n[0] = (...o) => e.handleClick && e.handleClick(...o)),
    onMouseenter: n[1] || (n[1] = (...o) => e.handleMouseenter && e.handleMouseenter(...o)),
    onMouseleave: n[2] || (n[2] = (...o) => e.handleMouseleave && e.handleMouseleave(...o))
  }, [e.$slots.icon || e.icon ? (b(), k("span", {
    key: 0,
    class: p(e.n("indicator"))
  }, [e.badge ? (b(), $e(t, Ge({ key: 0 }, e.badgeProps, {
    class: e.n("badge"),
    "var-rail-navigation-item-cover": ""
  }), {
    default: le(() => [L("span", { class: p(e.n("icon")) }, [F(e.$slots, "icon", { active: e.isActive }, () => [U(r, {
      name: e.icon,
      namespace: e.namespace
    }, null, 8, ["name", "namespace"])])], 2)]),
    _: 3
  }, 16, ["class"])) : (b(), k("span", {
    key: 1,
    class: p(e.n("icon"))
  }, [F(e.$slots, "icon", { active: e.isActive }, () => [U(r, {
    name: e.icon,
    namespace: e.namespace
  }, null, 8, ["name", "namespace"])])], 2))], 2)) : X("v-if", !0), e.showLabel && (e.$slots.default || e.label) ? (b(), k("span", {
    key: 1,
    class: p(e.n("label"))
  }, [F(e.$slots, "default", { active: e.isActive }, () => [Fe(me(e.label), 1)])], 2)) : X("v-if", !0)], 46, g8)), [[a, { disabled: !e.ripple || e.disabled }]]);
}
var ob = re({
  name: f8,
  components: {
    VarBadge: ka,
    VarIcon: Je
  },
  directives: { Ripple: pn },
  props: ab,
  setup(e) {
    const { index: n, railNavigation: r, bindRailNavigation: t } = d8(), { active: a, ripple: o, showLabel: i, onToggle: l } = r, s = C(() => {
      var h;
      return (h = e.name) != null ? h : n.value;
    }), u = C(() => a.value === s.value), d = C(() => e.badge === !0 ? m8 : e.badge), c = O(!1);
    t(null), Er(() => c8(null, null, function* () {
      yield Gn(), c.value = !0;
    }));
    function f() {
      e.disabled || (S(e.onClick, s.value), S(l, s.value));
    }
    function v() {
      e.disabled || S(e.onMouseenter, s.value);
    }
    function g() {
      e.disabled || S(e.onMouseleave, s.value);
    }
    return {
      isActive: u,
      badgeProps: d,
      ripple: o,
      showLabel: i,
      allowTransition: c,
      n: v8,
      classes: p8,
      handleClick: f,
      handleMouseenter: v,
      handleMouseleave: g
    };
  }
});
ob.render = h8;
var sl = ob;
se(sl);
fe(sl, ab);
var qN = sl, uu = sl, ib = {
  modelValue: {
    type: Number,
    default: 0
  },
  count: {
    type: [String, Number],
    default: 5
  },
  color: String,
  icon: {
    type: String,
    default: "star"
  },
  emptyIcon: {
    type: String,
    default: "star-outline"
  },
  halfIcon: {
    type: String,
    default: "star-half-full"
  },
  namespace: He(gn, "namespace"),
  emptyIconNamespace: He(gn, "namespace"),
  halfIconNamespace: He(gn, "namespace"),
  emptyColor: String,
  size: [String, Number],
  gap: [String, Number],
  half: Boolean,
  disabled: Boolean,
  disabledColor: String,
  readonly: Boolean,
  ripple: {
    type: Boolean,
    default: !0
  },
  clearable: Boolean,
  rules: Array,
  onChange: V(),
  "onUpdate:modelValue": V()
}, { name: b8, n: aa } = te("rate"), y8 = ["onClick"];
function w8(e, n) {
  const r = Q("var-icon"), t = Q("var-hover-overlay"), a = Q("var-form-details"), o = _e("ripple"), i = _e("hover");
  return b(), k("div", { class: p(e.n("wrap")) }, [L("div", { class: p(e.n()) }, [(b(!0), k(Be, null, We(e.toNumber(e.count), (l) => qe((b(), k("div", {
    key: l,
    style: Z(e.getStyle(l)),
    class: p(e.getClass(l)),
    onClick: (s) => e.handleClick(l, s)
  }, [L("span", {
    class: p(e.n("content-icon")),
    style: Z({ fontSize: e.toSizeUnit(e.size) })
  }, [F(e.$slots, e.getCurrentState(l).slot, {}, () => [U(r, {
    transition: 0,
    namespace: e.getCurrentState(l).namespace,
    name: e.getCurrentState(l).name
  }, null, 8, ["namespace", "name"])])], 6), U(t, { hovering: e.hovering && l === e.currentHoveringValue && !e.disabled && !e.formDisabled }, null, 8, ["hovering"])], 14, y8)), [[o, { disabled: e.formReadonly || e.readonly || e.formDisabled || e.disabled || !e.ripple }], [
    i,
    e.createHoverHandler(l),
    "desktop"
  ]])), 128))], 2), U(a, { "error-message": e.errorMessage }, null, 8, ["error-message"])], 2);
}
var lb = re({
  name: b8,
  components: {
    VarIcon: Je,
    VarFormDetails: Hn,
    VarHoverOverlay: Zn
  },
  directives: {
    Ripple: pn,
    Hover: Wn
  },
  props: ib,
  setup(e) {
    const n = O(-1), { form: r, bindForm: t } = Kn(), { errorMessage: a, validateWithTrigger: o, validate: i, resetValidation: l } = xn(), { hovering: s } = sr();
    let u = G(e.modelValue);
    ge(() => e.modelValue, (y) => {
      u = G(y);
    }), S(t, {
      reset: $,
      validate: g,
      resetValidation: l
    });
    function d(y) {
      const { count: T, gap: z } = e;
      return {
        color: f(y).color,
        marginRight: y !== G(T) ? Te(z) : 0
      };
    }
    function c(y) {
      const { name: T, color: z } = f(y);
      return {
        [aa("content")]: !0,
        [aa("--disabled")]: r?.disabled.value || e.disabled,
        [aa("--error")]: a.value,
        [aa("--primary")]: T !== e.emptyIcon && !z
      };
    }
    function f(y) {
      const { modelValue: T, disabled: z, disabledColor: P, color: R, half: H, emptyColor: I, icon: N, halfIcon: E, emptyIcon: D, namespace: A, halfIconNamespace: M, emptyIconNamespace: B } = e;
      let j = R;
      return (z || r?.disabled.value) && (j = P), y <= T ? {
        color: j,
        name: N,
        namespace: A,
        slot: "icon"
      } : H && y <= T + 0.5 ? {
        color: j,
        name: E,
        namespace: M,
        slot: "half-icon"
      } : {
        color: z || r?.disabled.value ? P : I,
        name: D,
        namespace: B,
        slot: "empty-icon"
      };
    }
    function v(y, T) {
      const { half: z, clearable: P } = e, { offsetWidth: R } = T.target;
      z && T.offsetX <= Math.floor(R / 2) && (y -= 0.5), u === y && P && (y = 0), u !== y && (S(e["onUpdate:modelValue"], y), S(e.onChange, y)), u = y;
    }
    function g() {
      return i(e.rules, e.modelValue);
    }
    function h() {
      Ve(() => o(["onChange"], "onChange", e.rules, e.modelValue));
    }
    function m(y, T) {
      const { readonly: z, disabled: P } = e;
      z || P || r?.disabled.value || r?.readonly.value || (v(y, T), h());
    }
    function w(y) {
      return (T) => {
        n.value = y, s.value = T;
      };
    }
    function $() {
      S(e["onUpdate:modelValue"], 0), l();
    }
    return {
      errorMessage: a,
      formDisabled: r?.disabled,
      formReadonly: r?.readonly,
      hovering: s,
      currentHoveringValue: n,
      getStyle: d,
      getClass: c,
      getCurrentState: f,
      handleClick: m,
      createHoverHandler: w,
      reset: $,
      validate: g,
      resetValidation: l,
      toSizeUnit: Te,
      toNumber: G,
      n: aa
    };
  }
});
lb.render = w8;
var ul = lb;
se(ul);
fe(ul, ib);
var XN = ul, du = ul, sb = {
  imageSize: [String, Number],
  type: {
    type: String,
    default: "success"
  },
  title: String,
  description: String,
  animation: {
    type: Boolean,
    default: !0
  }
}, k8 = { viewBox: "-4 -4 32 32" };
function $8(e, n) {
  return b(), k("svg", k8, [...n[0] || (n[0] = [L("path", {
    fill: "currentColor",
    d: "M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z"
  }, null, -1)])]);
}
var ub = re({});
ub.render = $8;
var C8 = ub, S8 = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "2 2 20 20"
};
function P8(e, n) {
  return b(), k("svg", S8, [...n[0] || (n[0] = [L("path", { d: "M19,3V5H19V19M17,8.4L13.4,12L17,15.6L15.6,17L12,13.4L8.4,17L7,15.6L10.6,12L7,8.4L8.4,7L12,10.6L15.6,7L17,8.4Z" }, null, -1)])]);
}
var db = re({});
db.render = P8;
var O8 = db, z8 = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "2 3.6 20 20"
};
function T8(e, n) {
  return b(), k("svg", z8, [...n[0] || (n[0] = [L("path", { d: "M11,9H13V7H11M11,20H13V11H11V20Z" }, null, -1)])]);
}
var cb = re({});
cb.render = T8;
var E8 = cb, D8 = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "-3 -3 30 30"
};
function B8(e, n) {
  return b(), k("svg", D8, [...n[0] || (n[0] = [L("path", { d: "M10,19H13V22H10V19M12,2C17.35,2.22 19.68,7.62 16.5,11.67C15.67,12.67 14.33,13.33 13.67,14.17C13,15 13,16 13,17H10C10,15.33 10,13.92 10.67,12.92C11.33,11.92 12.67,11.33 13.5,10.67C15.92,8.43 15.32,5.26 12,5A3,3 0 0,0 9,8H6A6,6 0 0,1 12,2Z" }, null, -1)])]);
}
var fb = re({});
fb.render = B8;
var I8 = fb, { n: M8, classes: A8 } = te("result");
function N8(e, n) {
  return b(), k(Be, null, [
    L("span", { class: p(e.n("success-cover-left")) }, null, 2),
    L("span", {
      class: p(e.classes(e.n("success-line"), e.n("success-line-tip"))),
      style: Z({
        animationDuration: e.animation ? "760ms" : "0ms",
        borderRadius: `calc(${e.borderSize} * 0.625)`
      })
    }, null, 6),
    L("span", {
      class: p(e.classes(e.n("success-line"), e.n("success-line-long"))),
      style: Z({
        animationDuration: e.animation ? "770ms" : "0ms",
        borderRadius: `calc(${e.borderSize} * 0.625)`
      })
    }, null, 6),
    L("span", {
      ref: "circle",
      class: p(e.n("success-circle")),
      style: Z({
        left: `-${e.borderSize}`,
        top: `-${e.borderSize}`,
        borderWidth: e.borderSize
      })
    }, null, 6),
    L("span", { class: p(e.n("success-line-fix")) }, null, 2),
    L("span", {
      class: p(e.n("success-cover-right")),
      style: Z({ animationDuration: e.animation ? "4250ms" : "0ms" })
    }, null, 6)
  ], 64);
}
var vb = re({
  props: {
    animation: { type: Boolean },
    borderSize: { type: String }
  },
  setup() {
    return {
      n: M8,
      classes: A8
    };
  }
});
vb.render = N8;
var R8 = vb, V8 = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "-6 -4 35 35"
};
function L8(e, n) {
  return b(), k("svg", V8, [...n[0] || (n[0] = [L("path", { d: "M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M17,11A5,5 0 0,0 12,6A5,5 0 0,0 7,11V18H17V11M19.75,3.19L18.33,4.61M1,11" }, null, -1)])]);
}
var pb = re({});
pb.render = L8;
var F8 = pb, { name: H8, n: U8, classes: j8 } = te("result");
function Y8(e, n) {
  return b(), k("div", { class: p(e.classes(e.n(), e.n("$--box"))) }, [
    F(e.$slots, "image", {}, () => [e.type ? (b(), k("div", {
      key: 0,
      class: p(e.n("image-container"))
    }, [L("div", {
      class: p(e.classes(e.n("image"), e.n(e.type))),
      style: Z({
        width: e.circleSize,
        height: e.circleSize,
        borderWidth: e.borderSize
      })
    }, [(b(), $e(Gt(e.type), {
      "border-size": e.borderSize,
      animation: e.animation
    }, null, 8, ["border-size", "animation"]))], 6)], 2)) : X("v-if", !0)]),
    F(e.$slots, "title", {}, () => [e.title ? (b(), k("div", {
      key: 0,
      class: p(e.n("title"))
    }, me(e.title), 3)) : X("v-if", !0)]),
    F(e.$slots, "description", {}, () => [e.description ? (b(), k("div", {
      key: 0,
      class: p(e.n("description"))
    }, me(e.description), 3)) : X("v-if", !0)]),
    e.$slots.footer ? (b(), k("div", {
      key: 0,
      class: p(e.n("footer"))
    }, [F(e.$slots, "footer")], 2)) : X("v-if", !0)
  ], 2);
}
var mb = re({
  name: H8,
  components: {
    Info: E8,
    Success: R8,
    Warning: F8,
    Error: O8,
    Question: I8,
    Empty: C8
  },
  props: sb,
  setup(e) {
    return {
      circleSize: C(() => `calc(${e.imageSize ? Te(e.imageSize) : "var(--result-image-size)"} * 0.9)`),
      borderSize: C(() => `calc(${e.imageSize ? Te(e.imageSize) : "var(--result-image-size)"} * 0.05)`),
      n: U8,
      classes: j8
    };
  }
});
mb.render = Y8;
var dl = mb;
se(dl);
fe(dl, sb);
var GN = dl, cu = dl, gb = {
  gutter: {
    type: [
      String,
      Number,
      Array
    ],
    default: 0
  },
  justify: {
    type: String,
    default: "flex-start"
  },
  align: {
    type: String,
    default: "flex-start"
  },
  onClick: V()
}, { name: W8, n: K8, classes: q8 } = te("row");
function X8(e, n) {
  return b(), k("div", {
    class: p(e.classes(e.n(), e.n("$--box"))),
    style: Z({
      justifyContent: e.padStartFlex(e.justify),
      alignItems: e.padStartFlex(e.align),
      margin: `${-e.average[0]}px ${-e.average[1]}px`
    }),
    onClick: n[0] || (n[0] = (...r) => e.handleClick && e.handleClick(...r))
  }, [F(e.$slots, "default")], 6);
}
var hb = re({
  name: W8,
  props: gb,
  setup(e) {
    const n = C(() => Ke(e.gutter) ? e.gutter.map((a) => vn(a) / 2) : [0, vn(e.gutter) / 2]), { bindCols: r } = xS();
    r({ average: n });
    function t(a) {
      S(e.onClick, a);
    }
    return {
      average: n,
      n: K8,
      classes: q8,
      handleClick: t,
      padStartFlex: ko
    };
  }
});
hb.render = X8;
var cl = hb;
se(cl);
fe(cl, gb);
var ZN = cl, fu = cl, bb = {
  checkedValue: {
    type: [
      String,
      Number,
      Boolean,
      Object,
      Array
    ],
    default: void 0
  },
  disabled: Boolean,
  readonly: Boolean,
  ripple: {
    type: Boolean,
    default: !0
  },
  onClick: V()
}, yb = /* @__PURE__ */ Symbol("SEGMENTED_BUTTONS_BIND_BUTTON_KEY");
function G8() {
  const { bindChildren: e, childProviders: n, length: r } = Bn(yb);
  return {
    length: r,
    buttons: n,
    bindButtons: e
  };
}
function Z8() {
  const { bindParent: e, parentProvider: n } = Dn(yb);
  return ar(!!e, "SegmentedButton", "<var-segmented-button/> must in <var-segmented-buttons/>"), {
    segmentedButtons: n,
    bindSegmentedButtons: e
  };
}
var { name: J8, n: Q8, classes: x8 } = te("segmented-button"), _8 = [
  "role",
  "aria-checked",
  "aria-disabled",
  "disabled",
  "tabindex"
];
function eT(e, n) {
  const r = Q("var-icon"), t = Q("var-hover-overlay"), a = _e("ripple"), o = _e("hover");
  return qe((b(), k("button", {
    ref: "segmentedButton",
    role: e.segmentedButtons.multiple.value ? "checkbox" : "radio",
    "aria-checked": e.checked,
    "aria-disabled": e.formDisabled || e.disabled || e.formReadonly || e.readonly,
    disabled: e.formDisabled || e.disabled,
    tabindex: e.formDisabled || e.disabled ? void 0 : "0",
    class: p(e.classes(e.n(), e.n("$--box"), e.n(`--${e.segmentedButtons.size.value}`), [
      e.checked,
      e.n("--checked"),
      e.n("--unchecked")
    ], [e.formDisabled || e.disabled, e.n("--disabled")])),
    type: "button",
    onClick: n[0] || (n[0] = (...i) => e.handleClick && e.handleClick(...i)),
    onFocus: n[1] || (n[1] = (i) => e.isFocusing = !0),
    onBlur: n[2] || (n[2] = (i) => e.isFocusing = !1)
  }, [L("div", { class: p(e.n("content")) }, [e.segmentedButtons.checkmark.value && e.checked ? F(e.$slots, "checkmark", {
    key: 0,
    checked: e.checked
  }, () => [U(r, {
    class: p(e.n("icon")),
    "var-segmented-button-cover": "",
    name: "check"
  }, null, 8, ["class"])]) : X("v-if", !0), F(e.$slots, "default", { checked: e.checked })], 2), U(t, {
    hovering: !e.formDisabled && !e.disabled && e.hovering,
    focusing: !e.formDisabled && !e.disabled && e.isFocusing
  }, null, 8, ["hovering", "focusing"])], 42, _8)), [[a, { disabled: e.formReadonly || e.readonly || e.formDisabled || e.disabled || !e.ripple }], [
    o,
    e.handleHovering,
    "desktop"
  ]]);
}
var wb = re({
  name: J8,
  directives: {
    Ripple: pn,
    Hover: Wn
  },
  components: {
    VarHoverOverlay: Zn,
    VarIcon: Je
  },
  props: bb,
  setup(e) {
    const n = O(), r = O(!1), t = O(!1), { segmentedButtons: a, bindSegmentedButtons: o } = Z8(), { hovering: i, handleHovering: l } = sr(), { form: s } = Kn();
    o({
      checked: C(() => t.value),
      disabled: C(() => s?.disabled.value || e.disabled),
      isFocusing: C(() => r.value),
      sync: c,
      toggle: d,
      move: f
    });
    function u(v) {
      s?.disabled.value || e.disabled || (S(e.onClick, v), d());
    }
    function d() {
      s?.disabled.value || e.disabled || s?.readonly.value || e.readonly || a.onClick(e.checkedValue, t.value);
    }
    function c(v) {
      const g = Ke(v) ? v.includes(e.checkedValue) : v === e.checkedValue;
      return t.value = g, g;
    }
    function f(v) {
      s?.disabled.value || e.disabled || (n.value.focus(), v && !s?.readonly.value && !e.readonly && n.value.click());
    }
    return {
      segmentedButton: n,
      segmentedButtons: a,
      isFocusing: r,
      checked: t,
      formDisabled: s?.disabled,
      formReadonly: s?.readonly,
      hovering: i,
      n: Q8,
      classes: x8,
      handleHovering: l,
      handleClick: u,
      toggle: d
    };
  }
});
wb.render = eT;
var fl = wb;
se(fl);
fe(fl, bb);
var JN = fl, Ro = fl, kb = {
  modelValue: {
    type: [
      String,
      Number,
      Boolean,
      Object,
      Array
    ],
    default: void 0
  },
  options: {
    type: Array,
    default: () => []
  },
  labelKey: {
    type: String,
    default: "label"
  },
  valueKey: {
    type: String,
    default: "value"
  },
  multiple: Boolean,
  checkmark: {
    type: Boolean,
    default: !0
  },
  size: {
    type: String,
    default: "normal"
  },
  validateTrigger: {
    type: Array,
    default: () => ["onChange"]
  },
  rules: [
    Array,
    Function,
    Object
  ],
  onChange: V(),
  "onUpdate:modelValue": V()
}, { name: nT, n: rT, classes: tT } = te("segmented-buttons"), aT = ["role"];
function oT(e, n) {
  const r = Q("maybe-v-node"), t = Q("var-segmented-button"), a = Q("var-form-details");
  return b(), k("div", { class: p(e.n("wrap")) }, [L("div", {
    role: e.multiple ? "group" : "radiogroup",
    class: p([e.n(), e.hasError ? e.n("--error") : null])
  }, [e.options.length ? (b(!0), k(Be, { key: 0 }, We(e.options, (o) => (b(), $e(t, {
    key: e.getOptionValue(o),
    "checked-value": e.getOptionValue(o),
    disabled: o.disabled,
    ripple: o.ripple
  }, {
    default: le(() => [U(r, { is: e.renderOptionLabel(o) }, null, 8, ["is"])]),
    _: 2
  }, 1032, [
    "checked-value",
    "disabled",
    "ripple"
  ]))), 128)) : X("v-if", !0), F(e.$slots, "default")], 10, aT), U(a, { "error-message": e.errorMessage }, null, 8, ["error-message"])], 2);
}
var $b = re({
  name: nT,
  components: {
    VarFormDetails: Hn,
    VarSegmentedButton: Ro,
    MaybeVNode: ir
  },
  props: kb,
  setup(e) {
    const { length: n, buttons: r, bindButtons: t } = G8(), { bindForm: a } = Kn(), { errorMessage: o, validateWithTrigger: i, validate: l, resetValidation: s } = xn(), u = {
      multiple: C(() => e.multiple),
      checkmark: C(() => e.checkmark),
      size: C(() => e.size),
      onClick: y
    }, d = {
      validate: R,
      reset: H,
      resetValidation: s
    };
    ge(() => e.modelValue, T), ge(() => n.value, T), t(u), S(a, d), xe(() => window, "keydown", h), xe(() => window, "keyup", m);
    function c() {
      return e.multiple ? Ke(e.modelValue) ? e.modelValue : [] : e.modelValue;
    }
    function f(I) {
      const N = c();
      return Ke(N) ? N.includes(I) : N === I;
    }
    function v(I) {
      return or(I[e.labelKey], I, f(g(I)));
    }
    function g(I) {
      return I[e.valueKey];
    }
    function h(I) {
      const N = r.findIndex(({ isFocusing: E }) => E.value);
      if (N !== -1 && r.some(({ disabled: E }, D) => D === N ? !1 : !E.value)) {
        if (["ArrowLeft", "ArrowRight"].includes(I.key) && I.preventDefault(), (I.key === "Enter" || I.key === " ") && I.preventDefault(), I.key === "ArrowLeft") {
          w(N, "prev");
          return;
        }
        if (I.key === "ArrowRight") {
          w(N, "next");
          return;
        }
        I.key === "Enter" && r[N].toggle();
      }
    }
    function m(I) {
      const N = r.findIndex(({ isFocusing: E }) => E.value);
      N !== -1 && I.key === " " && (I.preventDefault(), r[N].toggle());
    }
    function w(I, N) {
      for (; ; ) {
        I += N === "prev" ? -1 : 1, I < 0 && (I = r.length - 1), I > r.length - 1 && (I = 0);
        const E = r[I];
        if (!E.disabled.value) {
          E.move(!e.multiple);
          break;
        }
      }
    }
    function $(I) {
      Ve(() => {
        i(e.validateTrigger, I, e.rules, c());
      });
    }
    function y(I, N) {
      if ($("onClick"), !e.multiple) {
        if (N) return;
        z(I);
        return;
      }
      const E = c();
      if (N) {
        z(E.filter((D) => D !== I));
        return;
      }
      z([...E, I]);
    }
    function T() {
      const I = c();
      r.forEach(({ sync: N }) => N(I));
    }
    function z(I) {
      S(e["onUpdate:modelValue"], I), S(e.onChange, I), $("onChange");
    }
    const P = C(() => !!o.value);
    function R() {
      return l(e.rules, c());
    }
    function H() {
      S(e["onUpdate:modelValue"], e.multiple ? [] : void 0), s();
    }
    return {
      errorMessage: o,
      n: rT,
      classes: tT,
      renderOptionLabel: v,
      getOptionValue: g,
      hasError: P,
      validate: R,
      reset: H,
      resetValidation: s
    };
  }
});
$b.render = oT;
var vl = $b;
se(vl);
fe(vl, kb);
var QN = vl, vu = vl, iT = Object.defineProperty, Cv = Object.getOwnPropertySymbols, lT = Object.prototype.hasOwnProperty, sT = Object.prototype.propertyIsEnumerable, Sv = (e, n, r) => n in e ? iT(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, uT = (e, n) => {
  for (var r in n || (n = {})) lT.call(n, r) && Sv(e, r, n[r]);
  if (Cv)
    for (var r of Cv(n)) sT.call(n, r) && Sv(e, r, n[r]);
  return e;
}, Cb = uT({
  modelValue: {
    type: [
      String,
      Number,
      Boolean,
      Array
    ],
    default: void 0
  },
  options: {
    type: Array,
    default: () => []
  },
  labelKey: {
    type: String,
    default: "label"
  },
  valueKey: {
    type: String,
    default: "value"
  },
  menuRadius: {
    type: String,
    default: "normal"
  },
  multiple: Boolean,
  offsetY: {
    type: [String, Number],
    default: 0
  },
  chip: Boolean,
  readonly: Boolean,
  separator: {
    type: String,
    default: ","
  },
  textAlign: {
    type: String,
    default: "left"
  },
  validateTrigger: {
    type: Array,
    default: () => [
      "onChange",
      "onClear",
      "onClose"
    ]
  },
  rules: [
    Array,
    Function,
    Object
  ],
  tabindex: String,
  filterable: Boolean,
  filter: { type: Function },
  onFocus: V(),
  onBlur: V(),
  onClose: V(),
  onChange: V(),
  onClear: V(),
  "onUpdate:modelValue": V()
}, He(Na, [
  "size",
  "variant",
  "placeholder",
  "line",
  "hint",
  "textColor",
  "focusColor",
  "blurColor",
  "disabled",
  "clearable",
  "onClick"
])), { n: dT, classes: cT } = te("select");
function fT(e, n) {
  return qe((b(), k("input", {
    ref: "filterInputRef",
    "onUpdate:modelValue": n[0] || (n[0] = (r) => e.value = r),
    type: "text",
    class: p(e.classes(e.n("filter"), [e.multiple, e.n("filter--multiple")]))
  }, null, 2)), [[Zv, e.value]]);
}
var Sb = re({
  name: "VarSelectFilter",
  props: {
    modelValue: {
      type: String,
      default: ""
    },
    multiple: Boolean,
    "onUpdate:modelValue": V()
  },
  setup(e) {
    const n = O(), r = C({
      get: () => e.modelValue,
      set: (o) => S(e["onUpdate:modelValue"], o)
    });
    return {
      n: dT,
      classes: cT,
      value: r,
      filterInputRef: n,
      focus: () => {
        var o;
        (o = n.value) == null || o.focus();
      },
      blur: () => {
        var o;
        (o = n.value) == null || o.blur();
      }
    };
  }
});
Sb.render = fT;
var vT = Sb, Pv = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
});
function pT(e, n, r) {
  const t = O(!1);
  let a = null;
  ge(() => n.value, () => Pv(null, null, function* () {
    l(), n.value && (yield Ve(), i(), o());
  }), { immediate: !0 }), Zt(l);
  function o() {
    var s;
    const u = e.value, d = u?.querySelectorAll(".var-option");
    t.value = d?.length ? Array.from(d).every((c) => Ur(c).display === "none") : !0, (s = r?.onAfterUpdate) == null || s.call(r);
  }
  function i() {
    e.value && (a = new MutationObserver(() => Pv(null, null, function* () {
      yield Ve(), o();
    })), a.observe(e.value, {
      childList: !0,
      subtree: !0,
      attributes: !0,
      attributeFilter: ["style", "class"]
    }));
  }
  function l() {
    a?.disconnect(), a = null;
  }
  return { showEmpty: t };
}
var mT = 11;
function gT(e) {
  const n = Gv(), r = O(0), t = C(() => ({ minWidth: `${Math.max(r.value, mT)}px` })), a = () => {
    var o, i;
    r.value = (i = (o = n.value) == null ? void 0 : o.getBoundingClientRect().width) != null ? i : 0;
  };
  return ge(() => Lo(e), () => {
    Ve(a);
  }), {
    calculatorRef: n,
    filterStyle: t,
    resize: a
  };
}
var hT = Object.defineProperty, bT = Object.defineProperties, yT = Object.getOwnPropertyDescriptors, Ov = Object.getOwnPropertySymbols, wT = Object.prototype.hasOwnProperty, kT = Object.prototype.propertyIsEnumerable, zv = (e, n, r) => n in e ? hT(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, $T = (e, n) => {
  for (var r in n || (n = {})) wT.call(n, r) && zv(e, r, n[r]);
  if (Ov)
    for (var r of Ov(n)) kT.call(n, r) && zv(e, r, n[r]);
  return e;
}, CT = (e, n) => bT(e, yT(n)), ST = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: PT, n: OT, classes: zT } = te("select"), TT = ["tabindex"];
function ET(e, n) {
  const r = Q("maybe-v-node"), t = Q("var-chip"), a = Q("var-select-filter"), o = Q("var-icon"), i = Q("var-field-decorator"), l = Q("var-option"), s = Q("var-menu"), u = Q("var-form-details");
  return b(), k("div", {
    ref: "root",
    class: p(e.n()),
    tabindex: e.tabindex,
    onFocus: n[6] || (n[6] = (...d) => e.handleFocus && e.handleFocus(...d)),
    onBlur: n[7] || (n[7] = (...d) => e.handleRootBlur && e.handleRootBlur(...d))
  }, [U(s, {
    ref: "menuRef",
    show: e.showMenu,
    "onUpdate:show": n[4] || (n[4] = (d) => e.showMenu = d),
    "var-select-cover": "",
    "same-width": "",
    "close-on-click-reference": "",
    "close-on-key-escape": !1,
    class: p(e.n("menu")),
    "popover-class": e.variant === "standard" && e.hint && !e.filterable ? e.n("--standard-menu-margin") : void 0,
    "offset-y": e.offsetY,
    radius: e.menuRadius,
    disabled: e.formReadonly || e.readonly || e.formDisabled || e.disabled,
    placement: e.placement,
    "default-style": !1,
    onClickOutside: e.handleClickOutside
  }, {
    menu: le(() => [L("div", {
      ref: "menuEl",
      class: p(e.classes(e.n("scroller"), e.n("$--scrollbar"), e.n("$-elevation--3"), [e.menuRadius !== "normal", e.n(`--menu-radius-${e.menuRadius}`)]))
    }, [
      e.showEmpty ? F(e.$slots, "empty", { key: 0 }, () => [L("div", { class: p(e.n("empty")) }, me((e.pt ? e.pt : e.t)("selectEmptyText")), 3)]) : X("v-if", !0),
      e.options.length ? (b(!0), k(Be, { key: 1 }, We(e.options, (d) => (b(), $e(l, {
        key: d[e.valueKey],
        label: d[e.labelKey],
        value: d[e.valueKey],
        option: d,
        disabled: d.disabled,
        ripple: d.ripple
      }, null, 8, [
        "label",
        "value",
        "option",
        "disabled",
        "ripple"
      ]))), 128)) : X("v-if", !0),
      F(e.$slots, "default")
    ], 2)]),
    default: le(() => [U(i, yt(Vo({
      value: e.pattern || e.modelValue,
      size: e.size,
      variant: e.variant,
      placeholder: e.placeholder,
      line: e.line,
      hint: e.hint,
      textColor: e.textColor,
      focusColor: e.focusColor,
      blurColor: e.blurColor,
      isFocusing: e.isFocusing,
      isError: !!e.errorMessage,
      formDisabled: e.formDisabled,
      composing: e.isComposing,
      formReadonly: e.formReadonly,
      disabled: e.disabled,
      readonly: e.readonly,
      clearable: e.clearable ? !e.filterable || !e.pattern : !1,
      cursor: e.cursor,
      onClick: e.handleClick,
      onClear: e.handleClear
    })), Or({
      "append-icon": le(() => [F(e.$slots, "arrow-icon", {
        focus: e.isFocusing,
        menuOpen: e.showMenu
      }, () => [U(o, {
        class: p(e.classes(e.n("arrow"), [e.showMenu, e.n("--arrow-rotate")])),
        "var-select-cover": "",
        name: "menu-down",
        transition: 300
      }, null, 8, ["class"])]), F(e.$slots, "append-icon")]),
      default: le(() => [L("div", {
        class: p(e.classes(e.n("select"), [e.errorMessage, e.n("--error")], [e.formDisabled || e.disabled, e.n("--disabled")])),
        style: Z({
          textAlign: e.textAlign,
          color: e.textColor
        })
      }, [
        L("div", { class: p(e.classes(e.n("label"), [e.filterable && e.showMenu, e.n("--label-focusing")])) }, [e.isShowSelected() ? F(e.$slots, "selected", { key: 0 }, () => [e.multiple ? (b(), k(Be, { key: 0 }, [e.chip ? (b(), k("div", {
          key: 0,
          class: p(e.n("chips"))
        }, [(b(!0), k(Be, null, We(e.labels, (d) => (b(), $e(t, {
          key: d,
          class: p(e.n("chip")),
          "var-select-cover": "",
          closeable: "",
          size: "small",
          type: e.errorMessage ? "danger" : void 0,
          onClick: n[0] || (n[0] = Nn(() => {
          }, ["stop"])),
          onClose: () => e.handleClose(d)
        }, {
          default: le(() => [U(r, { is: d }, null, 8, ["is"])]),
          _: 2
        }, 1032, [
          "class",
          "type",
          "onClose"
        ]))), 128)), e.isShowMultipleFilter() ? (b(), $e(a, {
          key: 0,
          ref: "filterRef",
          modelValue: e.pattern,
          "onUpdate:modelValue": n[1] || (n[1] = (d) => e.pattern = d),
          style: Z(e.filterStyle),
          multiple: e.multiple,
          onFocus: e.handleFocus,
          onBlur: e.handleRootBlur,
          onInput: e.handleInput,
          onCompositionstart: e.handleCompositionStart,
          onCompositionend: e.handleCompositionEnd
        }, null, 8, [
          "modelValue",
          "style",
          "multiple",
          "onFocus",
          "onBlur",
          "onInput",
          "onCompositionstart",
          "onCompositionend"
        ])) : X("v-if", !0)], 2)) : (b(), k("div", {
          key: 1,
          class: p(e.n("values"))
        }, [(b(!0), k(Be, null, We(e.labels, (d, c) => (b(), k(Be, { key: d }, [U(r, { is: d }, null, 8, ["is"]), Fe(me(c !== e.labels.length - 1 ? e.separator : ""), 1)], 64))), 128)), e.isShowMultipleFilter() ? (b(), $e(a, {
          key: 0,
          ref: "filterRef",
          modelValue: e.pattern,
          "onUpdate:modelValue": n[2] || (n[2] = (d) => e.pattern = d),
          style: Z(CT($T({}, e.filterStyle), { paddingLeft: e.labels.length ? "4px" : 0 })),
          multiple: e.multiple,
          onFocus: e.handleFocus,
          onBlur: e.handleRootBlur,
          onInput: e.handleInput,
          onCompositionstart: e.handleCompositionStart,
          onCompositionend: e.handleCompositionEnd
        }, null, 8, [
          "modelValue",
          "style",
          "multiple",
          "onFocus",
          "onBlur",
          "onInput",
          "onCompositionstart",
          "onCompositionend"
        ])) : X("v-if", !0)], 2))], 64)) : (b(), $e(r, {
          key: 1,
          is: e.label
        }, null, 8, ["is"]))]) : X("v-if", !0)], 2),
        e.enableCustomPlaceholder && !e.pattern ? (b(), k("span", {
          key: 0,
          class: p(e.classes(e.n("placeholder"), e.n("$--ellipsis"))),
          style: Z({ color: e.placeholderColor })
        }, me(e.placeholder), 7)) : X("v-if", !0),
        e.isShowSingleFilter() ? (b(), $e(a, {
          key: 1,
          ref: "filterRef",
          modelValue: e.pattern,
          "onUpdate:modelValue": n[3] || (n[3] = (d) => e.pattern = d),
          style: Z(e.filterStyle),
          onFocus: e.handleFocus,
          onBlur: e.handleRootBlur,
          onInput: e.handleInput,
          onCompositionstart: e.handleCompositionStart,
          onCompositionend: e.handleCompositionEnd
        }, null, 8, [
          "modelValue",
          "style",
          "onFocus",
          "onBlur",
          "onInput",
          "onCompositionstart",
          "onCompositionend"
        ])) : X("v-if", !0),
        e.filterable ? (b(), k("span", {
          key: 2,
          ref: "calculatorRef",
          class: p(e.n("filter-calculator"))
        }, me(e.pattern), 3)) : X("v-if", !0)
      ], 6)]),
      _: 2
    }, [e.$slots["prepend-icon"] ? {
      name: "prepend-icon",
      fn: le(() => [F(e.$slots, "prepend-icon")]),
      key: "0"
    } : void 0, e.pattern ? void 0 : {
      name: "clear-icon",
      fn: le(({ clear: d }) => [F(e.$slots, "clear-icon", { clear: d })]),
      key: "1"
    }]), 1040)]),
    _: 3
  }, 8, [
    "show",
    "class",
    "popover-class",
    "offset-y",
    "radius",
    "disabled",
    "placement",
    "onClickOutside"
  ]), U(u, {
    "error-message": e.errorMessage,
    onClick: n[5] || (n[5] = Nn(() => {
    }, ["stop"]))
  }, null, 8, ["error-message"])], 42, TT);
}
var Pb = re({
  name: PT,
  components: {
    VarIcon: Je,
    VarMenu: Yt,
    VarChip: Po,
    VarOption: No,
    VarFieldDecorator: ha,
    VarFormDetails: Hn,
    VarSelectFilter: vT,
    MaybeVNode: ir
  },
  props: Cb,
  setup(e) {
    var n;
    const r = O(!1), t = O(!1), a = O(null), o = O(null), i = O(""), l = O(!1), s = C(() => e.filterable), u = C(() => e.multiple), d = C(() => e.focusColor), c = C(() => zr(e.modelValue)), f = C(() => e.disabled || e.readonly ? "" : "pointer"), { bindForm: v, form: g } = Kn(), { length: h, options: m, bindOptions: w } = r6(), { label: $, labels: y, computeLabel: T, getSelectedValue: z } = om({
      modelValue: () => e.modelValue,
      multiple: () => e.multiple,
      optionProviders: () => m,
      optionProvidersLength: () => h.value
    }), { errorMessage: P, validateWithTrigger: R, validate: H, resetValidation: I } = xn(), N = C(() => g?.readonly.value || e.readonly), E = C(() => g?.disabled.value || e.disabled), D = O(null), A = O(null), M = C(() => e.variant === "standard" && !e.filterable ? "cover-top" : "bottom"), { t: B } = $r(), j = O(0), Y = C({
      get() {
        return j.value + (M.value === "bottom" ? 2 : 0);
      },
      set(Re) {
        j.value = Re;
      }
    }), q = C(() => {
      const { hint: Re, blurColor: un, focusColor: ee } = e;
      if (!Re)
        return P.value ? "var(--field-decorator-error-color)" : r.value ? ee || "var(--field-decorator-focus-color)" : un || "var(--field-decorator-placeholder-color, var(--field-decorator-blur-color))";
    }), ce = C(() => !e.hint && zr(e.modelValue)), he = C(() => {
      var Re;
      if (!E.value)
        return s.value && r.value ? "-1" : (Re = e.tabindex) != null ? Re : "0";
    }), { calculatorRef: de, filterStyle: J } = gT(i), ne = {
      pattern: C(() => i.value),
      showMenu: C(() => t.value),
      multiple: u,
      filterable: s,
      filter: (n = e.filter) != null ? n : ((Re, un) => String(un[e.labelKey]).toLocaleLowerCase().includes(Re.toLocaleLowerCase())),
      focusColor: d,
      computeLabel: T,
      onSelect: x,
      reset: _n,
      validate: dr,
      resetValidation: I
    }, { showEmpty: pe } = pT(D, t, { onAfterUpdate: () => {
      var Re;
      return (Re = A.value) == null ? void 0 : Re.resize();
    } });
    let ze = !1;
    ge(() => e.multiple, () => {
      ar(e.multiple && Ke(e.modelValue), "Select", "The modelValue must be an array when multiple is true");
    }), ge(t, (Re) => {
      Re && Ve(je);
    }), w(ne), xe(() => window, "keydown", nn), xe(() => window, "keyup", Xe), S(v, ne);
    function W() {
      return s.value && !N.value && !E.value && !u.value;
    }
    function ae() {
      return s.value && !N.value && !E.value && u.value;
    }
    function Ee() {
      return !(c.value && !u.value || !u.value && (i.value || l.value));
    }
    function je() {
      var Re;
      Ep(D.value, (Re = D.value) == null ? void 0 : Re.querySelector(".var-option--selected-color"));
    }
    function nn(Re) {
      var un;
      if (E.value || N.value || !r.value) return;
      const { key: ee } = Re;
      if (ee === " " && !t.value) {
        Ze(Re);
        return;
      }
      if (ee === "Escape" && t.value) {
        a.value.focus(), Ze(Re), t.value = !1;
        return;
      }
      if (ee === "Tab" && t.value) {
        a.value.focus(), Ze(Re), ke();
        return;
      }
      if (ee === "Enter" && !t.value) {
        Ze(Re), t.value = !0, (un = o.value) == null || un.focus();
        return;
      }
      (ee === "ArrowDown" || ee === "ArrowUp") && t.value && (Ze(Re), xu(a.value, D.value, ee));
    }
    function Xe(Re) {
      if (E.value || N.value || t.value || !r.value) return;
      const { key: un } = Re;
      un === " " && !t.value && (Ze(Re), t.value = !0);
    }
    function en(Re) {
      Ve(() => {
        const { validateTrigger: un, rules: ee, modelValue: we } = e;
        R(un, Re, ee, we);
      });
    }
    function tn() {
      var Re;
      const { disabled: un, readonly: ee, onFocus: we } = e;
      if (!(g?.disabled.value || g?.readonly.value || un || ee)) {
        if (ze) {
          ze = !1;
          return;
        }
        Y.value = vn(e.offsetY), Cr(), (ae() || W()) && (ze = !0, (Re = o.value) == null || Re.focus()), S(we), en("onFocus");
      }
    }
    function ke() {
      const { disabled: Re, readonly: un, onBlur: ee } = e;
      g?.disabled.value || g?.readonly.value || Re || un || (mr(), S(ee), en("onBlur"), i.value = "");
    }
    function _() {
      return ST(this, null, function* () {
        if (ze) {
          yield Ve(), ze = !1;
          return;
        }
        t.value || ke();
      });
    }
    function ve() {
      r.value && ke();
    }
    function x(Re) {
      const { disabled: un, readonly: ee, multiple: we, onChange: ie } = e;
      if (g?.disabled.value || g?.readonly.value || un || ee) return;
      const Ce = z(Re);
      S(e["onUpdate:modelValue"], Ce), S(ie, Ce), en("onChange"), Ve(() => {
        var Ye;
        return (Ye = o.value) == null ? void 0 : Ye.focus();
      }), we || (a.value.focus(), Gn().then(() => {
        t.value = !1, i.value = "";
      }));
    }
    function ue() {
      const { disabled: Re, readonly: un, multiple: ee, clearable: we, onClear: ie, onChange: Ce } = e;
      if (g?.disabled.value || g?.readonly.value || Re || un || !we) return;
      const Ye = ee ? [] : void 0;
      S(e["onUpdate:modelValue"], Ye), S(ie, Ye), en("onClear"), S(Ce, Ye), en("onChange");
    }
    function be(Re) {
      const { disabled: un, onClick: ee } = e;
      g?.disabled.value || un || (S(ee, Re), en("onClick"));
    }
    function Ae(Re) {
      const { disabled: un, readonly: ee, modelValue: we, onClose: ie, onChange: Ce } = e;
      if (g?.disabled.value || g?.readonly.value || un || ee) return;
      const Ye = m.find(({ label: Rn }) => Rn.value === Re), dn = we.filter((Rn) => {
        var jn;
        return Rn !== ((jn = Ye.value.value) != null ? jn : Ye.label.value);
      });
      S(e["onUpdate:modelValue"], dn), S(ie, dn), en("onClose"), S(Ce, dn), en("onChange");
    }
    function sn() {
      t.value = !0;
    }
    function ln() {
      l.value = !0;
    }
    function In() {
      l.value = !1;
    }
    function Cr() {
      Y.value = vn(e.offsetY), r.value = !0;
    }
    function mr() {
      r.value = !1, t.value = !1;
    }
    function dr() {
      return H(e.rules, e.modelValue);
    }
    function _n() {
      S(e["onUpdate:modelValue"], e.multiple ? [] : void 0), I();
    }
    return {
      root: a,
      filterRef: o,
      calculatorRef: de,
      isComposing: l,
      filterStyle: J,
      pattern: i,
      tabindex: he,
      readonly: N,
      disabled: E,
      offsetY: Y,
      isFocusing: r,
      showMenu: t,
      errorMessage: P,
      formDisabled: g?.disabled,
      formReadonly: g?.readonly,
      label: $,
      labels: y,
      isEmptyModelValue: c,
      menuEl: D,
      menuRef: A,
      placement: M,
      cursor: f,
      placeholderColor: q,
      enableCustomPlaceholder: ce,
      showEmpty: pe,
      t: mn,
      pt: B,
      isFunction: Un,
      n: OT,
      classes: zT,
      isShowSelected: Ee,
      isShowSingleFilter: W,
      isShowMultipleFilter: ae,
      handleFocus: tn,
      handleBlur: ke,
      handleClickOutside: ve,
      handleClear: ue,
      handleClick: be,
      handleClose: Ae,
      handleRootBlur: _,
      handleInput: sn,
      handleCompositionStart: ln,
      handleCompositionEnd: In,
      reset: _n,
      validate: dr,
      resetValidation: I,
      focus: Cr,
      blur: mr
    };
  }
});
Pb.render = ET;
var pl = Pb;
se(pl);
fe(pl, Cb);
var xN = pl, pu = pl, Ob = { type: {
  type: String,
  default: "default"
} }, { name: DT, n: BT, classes: IT } = te("shimmer-text");
function MT(e, n) {
  return b(), k("span", { class: p(e.classes(e.n(), e.n(`--${e.type}`))) }, [F(e.$slots, "default")], 2);
}
var zb = re({
  name: DT,
  props: Ob,
  setup() {
    return {
      n: BT,
      classes: IT
    };
  }
});
zb.render = MT;
var ml = zb;
se(ml);
fe(ml, Ob);
var _N = ml, mu = ml, Tb = {
  lineWidth: {
    type: [Number, String],
    default: 2
  },
  strokeStyle: {
    type: String,
    default: "currentColor"
  },
  dataUrlType: {
    type: String,
    default: "png"
  },
  onStart: V(),
  onEnd: V(),
  onSigning: V()
}, { name: AT, n: NT } = te("signature"), RT = ["height", "width"];
function VT(e, n) {
  return b(), k("div", {
    ref: "root",
    class: p(e.n())
  }, [L("canvas", {
    ref: "canvas",
    height: e.canvasHeight,
    width: e.canvasWidth
  }, null, 8, RT)], 2);
}
var Eb = re({
  name: AT,
  props: Tb,
  setup(e) {
    const n = O(), r = O(), t = O(0), a = O(0);
    let o = !1, i = null;
    xe(r, "touchstart", s), xe(r, "touchmove", u), xe(r, "touchend", d), kr(l), Er(l);
    function l() {
      !r.value || !n.value || (i = r.value.getContext("2d"), t.value = n.value.offsetWidth, a.value = n.value.offsetHeight);
    }
    function s(h) {
      !i || !n.value || (h.preventDefault(), o = !0, i.beginPath(), i.lineWidth = G(e.lineWidth), i.strokeStyle = e.strokeStyle === "currentColor" ? Ur(n.value).color : e.strokeStyle, S(e.onStart));
    }
    function u(h) {
      if (h.preventDefault(), !r.value || !i || !o) return;
      const m = h.touches[0].clientX, w = h.touches[0].clientY, $ = $n(r.value), y = m - $.left, T = w - $.top;
      i.lineTo(y, T), i.stroke(), S(e.onSigning);
    }
    function d(h) {
      o && (h.preventDefault(), o = !1, S(e.onEnd));
    }
    function c(h) {
      return e.dataUrlType === "jpg" ? h.toDataURL("image/jpeg") : h.toDataURL("image/png");
    }
    function f(h) {
      if (!h) return !0;
      const m = document.createElement("canvas");
      return m.width = h.width, m.height = h.height, c(h) === c(m);
    }
    function v() {
      i && (o = !1, i.clearRect(0, 0, t.value, a.value), i.closePath());
    }
    function g() {
      if (r.value)
        return f(r.value) ? "" : c(r.value);
    }
    return {
      root: n,
      canvas: r,
      canvasWidth: t,
      canvasHeight: a,
      n: NT,
      confirm: g,
      reset: v
    };
  }
});
Eb.render = VT;
var gl = Eb;
se(gl);
fe(gl, Tb);
var e7 = gl, gu = gl, Db = {
  loading: {
    type: Boolean,
    default: !0
  },
  title: Boolean,
  card: Boolean,
  avatar: Boolean,
  fullscreen: Boolean,
  fullscreenZIndex: {
    type: [Number, String],
    default: 100
  },
  titleWidth: [Number, String],
  cardHeight: [Number, String],
  avatarSize: [Number, String],
  rows: {
    type: [Number, String],
    default: 3
  },
  rowsWidth: {
    type: Array,
    default: () => []
  }
}, { name: LT, n: FT, classes: HT } = te("skeleton");
function UT(e, n) {
  return b(), k("div", { class: p(e.classes(e.n("$--box"), e.n())) }, [
    e.loading ? X("v-if", !0) : (b(), k("div", {
      key: 0,
      class: p(e.n("data"))
    }, [F(e.$slots, "default")], 2)),
    e.loading && !e.fullscreen ? (b(), k("div", {
      key: 1,
      class: p(e.n("content"))
    }, [e.card ? (b(), k("div", {
      key: 0,
      class: p(e.n("card")),
      style: Z({ height: e.toSizeUnit(e.cardHeight) })
    }, [L("div", { class: p(e.n("--animation")) }, null, 2)], 6)) : X("v-if", !0), e.avatar || e.title || e.toNumber(e.rows) > 0 ? (b(), k("div", {
      key: 1,
      class: p(e.n("article"))
    }, [e.avatar ? (b(), k("div", {
      key: 0,
      class: p(e.n("avatar")),
      style: Z({
        width: e.toSizeUnit(e.avatarSize),
        height: e.toSizeUnit(e.avatarSize)
      })
    }, [L("div", { class: p(e.n("--animation")) }, null, 2)], 6)) : X("v-if", !0), e.title || e.toNumber(e.rows) > 0 ? (b(), k("div", {
      key: 1,
      class: p(e.n("section"))
    }, [e.title ? (b(), k("div", {
      key: 0,
      class: p(e.n("title")),
      style: Z({ width: e.toSizeUnit(e.titleWidth) })
    }, [L("div", { class: p(e.n("--animation")) }, null, 2)], 6)) : X("v-if", !0), (b(!0), k(Be, null, We(e.toNumber(e.rows), (r, t) => (b(), k("div", {
      key: r,
      class: p(e.n("row")),
      style: Z({ width: e.toSizeUnit(e.rowsWidth[t]) })
    }, [L("div", { class: p(e.n("--animation")) }, null, 2)], 6))), 128))], 2)) : X("v-if", !0)], 2)) : X("v-if", !0)], 2)) : X("v-if", !0),
    e.loading && e.fullscreen ? (b(), k("div", {
      key: 2,
      class: p(e.n("fullscreen")),
      style: Z({ zIndex: e.toNumber(e.fullscreenZIndex) })
    }, [L("div", { class: p(e.n("--animation")) }, null, 2)], 6)) : X("v-if", !0)
  ], 2);
}
var Bb = re({
  name: LT,
  props: Db,
  setup: () => ({
    n: FT,
    classes: HT,
    toSizeUnit: Te,
    toNumber: G
  })
});
Bb.render = UT;
var hl = Bb;
se(hl);
fe(hl, Db);
var n7 = hl, hu = hl, yn = /* @__PURE__ */ ((e) => (e.First = "1", e.Second = "2", e))(yn || {}), Ib = {
  modelValue: {
    type: [Number, Array],
    default: 0
  },
  step: {
    type: [Number, String],
    default: 1
  },
  range: Boolean,
  labelVisible: {
    type: String,
    default: "normal"
  },
  activeColor: String,
  trackColor: String,
  thumbColor: String,
  labelColor: String,
  labelTextColor: String,
  trackHeight: [String, Number],
  max: {
    type: [String, Number],
    default: 100
  },
  min: {
    type: [String, Number],
    default: 0
  },
  thumbSize: [String, Number],
  disabled: Boolean,
  readonly: Boolean,
  direction: {
    type: String,
    default: "horizontal"
  },
  rules: [
    Array,
    Function,
    Object
  ],
  onChange: V(),
  onStart: V(),
  onEnd: V(),
  "onUpdate:modelValue": V()
}, { name: jT, n: Tv, classes: YT } = te("slider"), WT = [
  "tabindex",
  "aria-valuemin",
  "aria-valuemax",
  "aria-valuenow",
  "aria-disabled",
  "aria-valuetext",
  "onTouchstart",
  "onFocusin",
  "onFocusout"
];
function KT(e, n) {
  const r = Q("var-hover-overlay"), t = Q("var-form-details"), a = _e("hover");
  return b(), k("div", { class: p(e.classes(e.n(e.direction), e.n("$--box"))) }, [L("div", {
    ref: "sliderEl",
    class: p(e.classes(e.n(`${e.direction}-block`), [e.isDisabled, e.n("--disabled")], [e.errorMessage, e.n(`${e.direction}--error`)])),
    onClick: n[1] || (n[1] = (...o) => e.handleClick && e.handleClick(...o))
  }, [L("div", { class: p(e.n(`${e.direction}-track`)) }, [L("div", {
    class: p(e.n(`${e.direction}-track-background`)),
    style: Z({
      background: e.trackColor,
      height: e.isVertical ? "100%" : e.toSizeUnit(e.trackHeight),
      width: e.isVertical ? e.toSizeUnit(e.trackHeight) : "100%"
    })
  }, null, 6), L("div", {
    class: p(e.n(`${e.direction}-track-fill`)),
    style: Z(e.getFillStyle)
  }, null, 6)], 2), (b(!0), k(Be, null, We(e.thumbList, (o) => (b(), k("div", {
    key: o.enumValue,
    class: p(e.n(`${e.direction}-thumb`)),
    style: Z(e.thumbStyle(o)),
    tabindex: e.isDisabled ? void 0 : "0",
    role: "slider",
    "aria-valuemin": e.min,
    "aria-valuemax": e.max,
    "aria-valuenow": o.value,
    "aria-disabled": e.isDisabled,
    "aria-valuetext": `${o.text}`,
    onTouchstart: Nn((i) => e.start(i, o.enumValue), ["stop"]),
    onTouchmove: n[0] || (n[0] = Nn((...i) => e.move && e.move(...i), ["stop"])),
    onFocusin: (i) => e.handleFocus(o),
    onFocusout: (i) => e.handleBlur(o)
  }, [F(e.$slots, "button", { currentValue: o.text }, () => [
    qe(L("div", {
      class: p(e.n(`${e.direction}-thumb-block`)),
      style: Z({ background: e.thumbColor })
    }, null, 6), [[
      a,
      (i) => e.hover(i, o),
      "desktop"
    ]]),
    L("div", {
      class: p(e.classes(e.n(`${e.direction}-thumb-ripple`), [e.thumbsProps[o.enumValue].active, e.n(`${e.direction}-thumb-ripple--active`)])),
      style: Z({ background: e.thumbsProps[o.enumValue].active ? e.thumbColor : void 0 })
    }, [U(r, {
      hovering: !e.isDisabled && o.hovering,
      focusing: !e.isDisabled && o.focusing
    }, null, 8, ["hovering", "focusing"])], 6),
    L("div", {
      class: p(e.classes(e.n(`${e.direction}-thumb-label`), [e.showLabel(o.enumValue), e.n(`${e.direction}-thumb-label--active`)])),
      style: Z({
        background: e.labelColor,
        color: e.labelTextColor,
        height: e.toSizeUnit(e.thumbSize),
        width: e.toSizeUnit(e.thumbSize)
      })
    }, [L("span", null, me(o.text), 1)], 6)
  ])], 46, WT))), 128))], 2), U(t, {
    "error-message": e.errorMessage,
    class: p(e.n("form")),
    "var-slider-cover": ""
  }, null, 8, ["error-message", "class"])], 2);
}
var Mb = re({
  name: jT,
  components: {
    VarFormDetails: Hn,
    VarHoverOverlay: Zn
  },
  directives: { Hover: Wn },
  props: Ib,
  setup(e) {
    const n = O(0), r = O(null), t = O(!1), a = C(() => G(e.max) - G(e.min)), o = C(() => n.value / a.value * G(e.step)), i = C(() => e.disabled || f?.disabled.value), l = C(() => e.readonly || f?.readonly.value), s = C(() => e.direction === "vertical"), u = O(!1), d = O(!1), { bindForm: c, form: f } = Kn(), { errorMessage: v, validateWithTrigger: g, validate: h, resetValidation: m } = xn(), { hovering: w, handleHovering: $ } = sr(), { hovering: y, handleHovering: T } = sr(), z = C(() => {
      const { modelValue: x, range: ue } = e;
      let be = [];
      return ue && Ke(x) ? be = [{
        value: Y(x[0]),
        enumValue: yn.First,
        text: q(x[0]),
        hovering: w.value,
        focusing: u.value,
        handleHovering: $,
        handleFocusing(Ae) {
          u.value = Ae;
        }
      }, {
        value: Y(x[1]),
        enumValue: yn.Second,
        text: q(x[1]),
        hovering: y.value,
        focusing: d.value,
        handleHovering: T,
        handleFocusing(Ae) {
          d.value = Ae;
        }
      }] : tr(x) && (be = [{
        value: Y(x),
        enumValue: yn.First,
        text: q(x),
        hovering: w.value,
        focusing: u.value,
        handleHovering: $,
        handleFocusing(Ae) {
          u.value = Ae;
        }
      }]), be;
    }), P = C(() => {
      const { activeColor: x, range: ue, modelValue: be } = e, Ae = ue && Ke(be) ? Y(Math.min(be[0], be[1])) : 0, sn = ue && Ke(be) ? Y(Math.max(be[0], be[1])) - Ae : Y(be);
      return s.value ? {
        left: "0px",
        height: `${sn}%`,
        bottom: `${Ae}%`,
        background: x
      } : {
        top: "0px",
        width: `${sn}%`,
        left: `${Ae}%`,
        background: x
      };
    }), R = Cn({
      [yn.First]: D(),
      [yn.Second]: D()
    });
    let H, I = 0;
    S(c, {
      reset: en,
      validate: E,
      resetValidation: m
    }), ge([() => e.modelValue, () => e.step], ([x, ue]) => {
      !je() || !nn() || t.value || Xe(x, G(ue));
    }), ge(n, () => Xe()), zn(() => {
      !je() || !nn() || N();
    }), Pt(pe), xe(() => window, "keydown", ke), kr(N);
    function N() {
      n.value = r.value[s.value ? "offsetHeight" : "offsetWidth"];
    }
    function E() {
      return h(e.rules, e.modelValue);
    }
    function D() {
      return {
        startPosition: 0,
        currentOffset: 0,
        active: !1,
        percentValue: 0
      };
    }
    function A() {
      Ve(() => g(["onChange"], "onChange", e.rules, e.modelValue));
    }
    function M(x) {
      const ue = x.currentTarget;
      return ue ? s.value ? n.value - (x.clientY - $n(ue).top) : x.clientX - Fy(ue) : 0;
    }
    function B(x) {
      return {
        [s.value ? "bottom" : "left"]: `${x.value}%`,
        zIndex: R[x.enumValue].active ? 1 : void 0
      };
    }
    function j(x) {
      return e.labelVisible === "always" ? !0 : e.labelVisible === "never" ? !1 : R[x].active;
    }
    function Y(x) {
      const { min: ue, max: be } = e;
      return x < G(ue) ? 0 : x > G(be) ? 100 : (x - G(ue)) / a.value * 100;
    }
    function q(x) {
      if (!tr(x)) return 0;
      const ue = hn(x, G(e.min), G(e.max));
      return parseInt(`${ue}`, 10) === ue ? ue : G(ue.toPrecision(5));
    }
    function ce(x, ue) {
      i.value || ue.handleHovering(x);
    }
    function he(x) {
      S(e["onUpdate:modelValue"], x), S(e.onChange, x), A();
    }
    function de(x, ue) {
      let be = [];
      const { step: Ae, range: sn, modelValue: ln, min: In } = e, Cr = G(Ae), mr = Math.round(x / o.value), dr = mr * Cr + G(In), _n = R[ue].percentValue * Cr + G(In);
      R[ue].percentValue = mr, sn && Ke(ln) && (be = ue === yn.First ? [dr, ln[1]] : [ln[0], dr]), I = q(dr), _n !== dr && he(sn ? be.map((Re) => q(Re)) : I);
    }
    function J(x) {
      if (!e.range) return yn.First;
      const ue = R[yn.First].percentValue * o.value, be = R[yn.Second].percentValue * o.value;
      return Math.abs(x - ue) <= Math.abs(x - be) ? yn.First : yn.Second;
    }
    function ne() {
      document.addEventListener("touchmove", W, { passive: !1 }), document.addEventListener("touchend", ae), document.addEventListener("touchcancel", ae);
    }
    function pe() {
      document.removeEventListener("touchmove", W), document.removeEventListener("touchend", ae), document.removeEventListener("touchcancel", ae);
    }
    function ze(x, ue) {
      if (N(), i.value || (R[ue].active = !0), H = ue, I = Ke(e.modelValue) ? e.modelValue[ue === yn.First ? 0 : 1] : e.modelValue, ne(), i.value || l.value) return;
      S(e.onStart), t.value = !0;
      const { clientX: be, clientY: Ae } = x.touches[0];
      R[ue].startPosition = s.value ? Ae : be;
    }
    function W(x) {
      if (Ze(x), i.value || l.value || !t.value) return;
      const { startPosition: ue, currentOffset: be } = R[H], { clientX: Ae, clientY: sn } = x.touches[0];
      let ln = (s.value ? ue - sn : Ae - ue) + be;
      ln <= 0 ? ln = 0 : ln >= n.value && (ln = n.value), de(ln, H);
    }
    function ae() {
      pe();
      const { range: x, modelValue: ue, onEnd: be } = e;
      if (i.value || (R[H].active = !1), i.value || l.value) return;
      R[H].currentOffset = R[H].percentValue * o.value;
      const Ae = x && Ke(ue) ? H === yn.First ? [I, ue[1]] : [ue[0], I] : I;
      S(be, Ke(Ae) ? Ae.map(q) : q(Ae)), t.value = !1;
    }
    function Ee(x) {
      if (i.value || l.value || x.target.closest(`.${Tv("thumb")}`)) return;
      const ue = M(x), be = J(ue);
      H = be, de(ue, be), ae();
    }
    function je() {
      return G(e.step) <= 0 ? (K0("Slider", '"step" should be > 0'), !1) : !0;
    }
    function nn() {
      const { range: x, modelValue: ue } = e;
      return x && !Ke(ue) ? (Nt("Slider", '"modelValue" should be an Array'), !1) : !x && Ke(ue) ? (Nt("Slider", '"modelValue" should be a Number'), !1) : x && Ke(ue) && ue.length < 2 ? (Nt("Slider", '"modelValue" should have two value'), !1) : !0;
    }
    function Xe(x = e.modelValue, ue = G(e.step)) {
      const be = (Ae) => {
        const { min: sn, max: ln } = e;
        return Ae < G(sn) ? 0 : Ae > G(ln) ? a.value / ue : (Ae - G(sn)) / ue;
      };
      e.range && Ke(x) ? (R[yn.First].percentValue = be(x[0]), R[yn.First].currentOffset = R[yn.First].percentValue * o.value, R[yn.Second].percentValue = be(x[1]), R[yn.Second].currentOffset = R[yn.Second].percentValue * o.value) : tr(x) && (R[yn.First].percentValue = be(x), R[yn.First].currentOffset = R[yn.First].percentValue * o.value);
    }
    function en() {
      const x = e.range ? [0, 0] : 0;
      S(e["onUpdate:modelValue"], x), m();
    }
    function tn(x, ue) {
      const be = G(e.step);
      return Ke(ue) ? [ue[0] + (u.value ? x * be : 0), ue[1] + (d.value ? x * be : 0)].map(q) : q(ue + x * be);
    }
    function ke(x) {
      const ue = {
        ArrowRight: 1,
        ArrowUp: 1,
        ArrowLeft: -1,
        ArrowDown: -1
      }, { key: be } = x;
      if (!ma(ue, be) || l.value || i.value || e.range && !u.value && !d.value || !e.range && !u.value) return;
      Ze(x);
      const Ae = ue[be];
      he(tn(Ae, e.modelValue));
    }
    function _(x) {
      i.value || x.handleFocusing(!0);
    }
    function ve(x) {
      x.handleFocusing(!1);
    }
    return {
      sliderEl: r,
      getFillStyle: P,
      isDisabled: i,
      isVertical: s,
      errorMessage: v,
      thumbsProps: R,
      thumbList: z,
      handleFocus: _,
      handleBlur: ve,
      n: Tv,
      classes: YT,
      thumbStyle: B,
      hover: ce,
      toSizeUnit: Te,
      toNumber: G,
      showLabel: j,
      start: ze,
      move: W,
      end: ae,
      handleClick: Ee
    };
  }
});
Mb.render = KT;
var bl = Mb;
se(bl);
fe(bl, Ib);
var r7 = bl, bu = bl, qT = Object.defineProperty, XT = Object.defineProperties, GT = Object.getOwnPropertyDescriptors, Ev = Object.getOwnPropertySymbols, ZT = Object.prototype.hasOwnProperty, JT = Object.prototype.propertyIsEnumerable, Dv = (e, n, r) => n in e ? qT(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, QT = (e, n) => {
  for (var r in n || (n = {})) ZT.call(n, r) && Dv(e, r, n[r]);
  if (Ev)
    for (var r of Ev(n)) JT.call(n, r) && Dv(e, r, n[r]);
  return e;
}, xT = (e, n) => XT(e, GT(n)), md = {
  type: String,
  position: {
    type: String,
    default: "top"
  },
  content: [
    String,
    Function,
    Object
  ],
  contentClass: String,
  duration: {
    type: Number,
    default: 3e3
  },
  progress: Boolean,
  elevation: {
    type: [
      Boolean,
      String,
      Number
    ],
    default: !0
  },
  vertical: Boolean,
  loadingType: He(Yr, "type"),
  loadingSize: He(Yr, "size"),
  loadingRadius: He(Yr, "radius"),
  loadingColor: xT(QT({}, He(Yr, "color")), { default: "currentColor" }),
  lockScroll: Boolean,
  show: Boolean,
  teleport: {
    type: [
      String,
      Object,
      Boolean
    ],
    default: "body"
  },
  forbidClick: Boolean,
  onOpen: V(),
  onOpened: V(),
  onClose: V(),
  onClosed: V(),
  "onUpdate:show": V(),
  _update: String
}, { n: _T, classes: e5 } = te("snackbar"), n5 = {
  success: "checkbox-marked-circle",
  warning: "warning",
  info: "information",
  error: "error",
  loading: ""
};
function r5(e, n) {
  var r;
  const t = Q("var-icon"), a = Q("var-loading");
  return qe((b(), k("div", {
    class: p(e.n()),
    style: Z({
      pointerEvents: e.isForbidClick ? "auto" : "none",
      zIndex: e.zIndex
    })
  }, [L("div", {
    class: p(e.classes(e.n("wrapper"), e.n(`wrapper-${e.position}`), e.formatElevation(e.elevation, 4), [e.vertical, e.n("vertical")], [e.showProgress, e.n("wrapper--progress")], [e.type && e.SNACKBAR_TYPE.includes(e.type), e.n(`wrapper-${e.type}`)])),
    style: Z({ zIndex: e.zIndex })
  }, [
    L("div", { class: p([e.n("content"), e.contentClass]) }, [F(e.$slots, "default", {}, () => [Fe(me(e.content), 1)])], 2),
    e.iconName || e.type === "loading" || e.$slots.icon ? (b(), k("div", {
      key: 0,
      class: p(e.n("icon"))
    }, [
      e.iconName ? (b(), $e(t, {
        key: 0,
        name: e.iconName
      }, null, 8, ["name"])) : X("v-if", !0),
      e.type === "loading" ? (b(), $e(a, {
        key: 1,
        type: e.loadingType,
        size: e.loadingSize,
        color: e.loadingColor,
        radius: e.loadingRadius
      }, null, 8, [
        "type",
        "size",
        "color",
        "radius"
      ])) : X("v-if", !0),
      F(e.$slots, "icon")
    ], 2)) : X("v-if", !0),
    e.$slots.action ? (b(), k("div", {
      key: 1,
      class: p(e.n("action"))
    }, [F(e.$slots, "action")], 2)) : X("v-if", !0),
    e.showProgress ? (b(), k("div", {
      key: (r = e.countdown) == null ? void 0 : r.id,
      class: p(e.n("progress")),
      "aria-hidden": "true"
    }, [L("div", {
      class: p(e.n("progress-bar")),
      style: Z(e.progressStyle)
    }, null, 6)], 2)) : X("v-if", !0)
  ], 6)], 6)), [[wr, e.show]]);
}
var Ab = re({
  name: "VarSnackbarCore",
  components: {
    VarLoading: Ct,
    VarIcon: Je
  },
  props: md,
  setup(e) {
    let n, r = 0;
    const t = Gv(), { zIndex: a } = Ma(() => e.show, 1);
    Ia(() => e.show, () => e.lockScroll);
    const o = C(() => {
      const { type: c, forbidClick: f } = e;
      return c === "loading" || f;
    }), i = C(() => e.type ? n5[e.type] : ""), l = C(() => e.progress && t.value !== void 0 && t.value.duration > 0 && Number.isFinite(t.value.duration)), s = C(() => {
      if (!e.progress || !t.value) return;
      const { duration: c, startedAt: f } = t.value;
      return {
        animationDuration: `${c}ms`,
        animationDelay: `${-Math.max(0, Date.now() - f)}ms`
      };
    });
    function u() {
      clearTimeout(n), n = void 0, t.value = void 0;
    }
    function d() {
      u(), !(!e.show || e.type === "loading") && (t.value = {
        id: r++,
        duration: e.duration,
        startedAt: Date.now()
      }, n = setTimeout(() => {
        u(), S(e["onUpdate:show"], !1);
      }, e.duration));
    }
    return ge(() => e.show, (c) => {
      S(c ? e.onOpen : e.onClose);
    }), ge([
      () => e.show,
      () => e.type === "loading",
      () => e._update
    ], d), zn(() => {
      e.show && (S(e.onOpen), d());
    }), Xt(u), {
      SNACKBAR_TYPE: Vb,
      zIndex: a,
      iconName: i,
      isForbidClick: o,
      countdown: t,
      showProgress: l,
      progressStyle: s,
      n: _T,
      classes: e5,
      formatElevation: Tn
    };
  }
});
Ab.render = r5;
var Nb = Ab, { name: t5, n: a5 } = te("snackbar");
function o5(e, n) {
  const r = Q("var-snackbar-core");
  return b(), $e(Hr, {
    to: e.teleport === !1 ? void 0 : e.teleport,
    disabled: e.disabled || e.teleport === !1
  }, [U(bn, {
    name: `${e.n()}-fade`,
    onAfterEnter: e.onOpened,
    onAfterLeave: e.onClosed
  }, {
    default: le(() => [U(r, Ge(e.$props, { class: e.n("transition") }), Or({
      default: le(() => [F(e.$slots, "default")]),
      _: 2
    }, [e.$slots.icon ? {
      name: "icon",
      fn: le(() => [F(e.$slots, "icon")]),
      key: "0"
    } : void 0, e.$slots.action ? {
      name: "action",
      fn: le(() => [F(e.$slots, "action")]),
      key: "1"
    } : void 0]), 1040, ["class"])]),
    _: 3
  }, 8, [
    "name",
    "onAfterEnter",
    "onAfterLeave"
  ])], 8, ["to", "disabled"]);
}
var Rb = re({
  name: t5,
  components: { VarSnackbarCore: Nb },
  props: md,
  setup() {
    const { disabled: e } = Tt();
    return {
      disabled: e,
      n: a5
    };
  }
});
Rb.render = o5;
var yl = Rb, i5 = Object.defineProperty, Bv = Object.getOwnPropertySymbols, l5 = Object.prototype.hasOwnProperty, s5 = Object.prototype.propertyIsEnumerable, Iv = (e, n, r) => n in e ? i5(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, Ea = (e, n) => {
  for (var r in n || (n = {})) l5.call(n, r) && Iv(e, r, n[r]);
  if (Bv)
    for (var r of Bv(n)) s5.call(n, r) && Iv(e, r, n[r]);
  return e;
}, Vb = [
  "loading",
  "success",
  "warning",
  "info",
  "error"
], Mv = 0, yu = !1, Lb, Da = !1, Fb = {
  type: void 0,
  content: "",
  icon: "",
  action: "",
  position: "top",
  duration: 3e3,
  progress: !1,
  elevation: !0,
  vertical: !1,
  contentClass: void 0,
  loadingType: "circle",
  loadingSize: "normal",
  lockScroll: !1,
  teleport: "body",
  forbidClick: !1,
  onOpen: () => {
  },
  onOpened: () => {
  },
  onClose: () => {
  },
  onClosed: () => {
  }
}, yr = Cn([]), gd = Fb, u5 = {
  name: "var-snackbar-fade",
  tag: "div",
  class: "var-transition-group"
}, Gl = (e) => () => Un(e) ? e() : e, d5 = { setup() {
  return () => {
    const e = yr.map(({ id: n, reactiveSnackOptions: r, _update: t }) => {
      const a = document.querySelector(".var-transition-group");
      r.forbidClick || r.type === "loading" ? a.classList.add("var-pointer-auto") : a.classList.remove("var-pointer-auto");
      const o = Ea({ position: Da ? "relative" : "absolute" }, g5(r.position)), { content: i, icon: l, action: s } = r, u = {
        default: Gl(i),
        icon: Gl(l),
        action: Gl(s)
      };
      return U(Nb, Ge(r, {
        key: n,
        style: o,
        "data-id": n,
        _update: t,
        show: r.show,
        "onUpdate:show": (d) => r.show = d
      }), u);
    });
    return U($0, Ge(u5, {
      style: { zIndex: vr.zIndex },
      onAfterEnter: c5,
      onAfterLeave: f5
    }), { default: () => [e] });
  };
} }, Fr = function(e) {
  const n = p5(e), r = Cn(Ea(Ea({}, gd), n));
  r.show = !0, yu || (yu = !0, Lb = Qt(d5).unmountInstance);
  const { length: t } = yr, a = {
    id: Mv++,
    reactiveSnackOptions: r
  };
  return t === 0 || Da ? v5(a) : m5(r, `update-${Mv}`), { clear() {
    !Da && yr.length ? yr[0].reactiveSnackOptions.show = !1 : r.show = !1;
  } };
};
Vb.forEach((e) => {
  Fr[e] = (n) => (Sn(n) ? n.type = e : n = {
    content: n,
    type: e
  }, Fr(n));
});
Fr.allowMultiple = function(e = !1) {
  e !== Da && (yr.forEach((n) => {
    n.reactiveSnackOptions.show = !1;
  }), Da = e);
};
Fr.clear = function() {
  yr.forEach((e) => {
    e.reactiveSnackOptions.show = !1;
  });
};
Fr.setDefaultOptions = function(e) {
  gd = e;
};
Fr.resetDefaultOptions = function() {
  gd = Fb;
};
function c5(e) {
  const n = e.getAttribute("data-id"), r = yr.find((t) => t.id === G(n));
  r && S(r.reactiveSnackOptions.onOpened);
}
function f5(e) {
  e.parentElement && e.parentElement.classList.remove("var-pointer-auto");
  const n = e.getAttribute("data-id"), r = yr.find((t) => t.id === G(n));
  r && (r.animationEnd = !0, S(r.reactiveSnackOptions.onClosed)), yr.every((t) => t.animationEnd) && (S(Lb), yr = Cn([]), yu = !1);
}
function v5(e) {
  yr.push(e);
}
function p5(e = {}) {
  return On(e) ? { content: e } : e;
}
function m5(e, n) {
  const [r] = yr;
  r.reactiveSnackOptions = Ea(Ea({}, r.reactiveSnackOptions), e), r._update = n;
}
function g5(e = "top") {
  return e === "bottom" ? { top: "85%" } : { top: e === "top" ? "5%" : "45%" };
}
Fr.Component = yl;
se(yl);
se(yl, Fr);
fe(Fr, md);
var t7 = yl, wu = Fr, Hb = {
  size: {
    type: [
      String,
      Number,
      Array
    ],
    default: "normal"
  },
  wrap: {
    type: Boolean,
    default: !0
  },
  direction: {
    type: String,
    default: "row"
  },
  justify: {
    type: String,
    default: "flex-start"
  },
  align: String,
  inline: Boolean
};
function fr(e) {
  return `calc(${e} / 2)`;
}
function h5(e, n, r) {
  const { direction: t, justify: a, index: o, lastIndex: i } = r;
  let l = "0";
  return t === "row" && ([
    "flex-start",
    "center",
    "flex-end",
    "start",
    "end"
  ].includes(a) ? o !== i ? l = `${fr(e)} ${n} ${fr(e)} 0` : l = `${fr(e)} 0` : a === "space-around" ? l = `${fr(e)} ${fr(n)}` : a === "space-between" && (o === 0 ? l = `${fr(e)} ${fr(n)} ${fr(e)} 0` : o === i ? l = `${fr(e)} 0 ${fr(e)} ${fr(n)}` : l = `${fr(e)} ${fr(n)}`)), t === "column" && o !== i && (l = `0 0 ${e} 0`), l;
}
var b5 = (e) => [
  "mini",
  "small",
  "normal",
  "large"
].includes(e), { name: y5, n: lo, classes: Av } = te("space");
function w5(e, n) {
  return n ? [`var(--space-size-${e}-y)`, `var(--space-size-${e}-x)`] : Ke(e) ? e.map(Te) : [Te(e), Te(e)];
}
var wl = re({
  name: y5,
  props: Hb,
  setup(e, { slots: n }) {
    return () => {
      var r;
      const { inline: t, justify: a, align: o, wrap: i, direction: l, size: s } = e, u = (r = S(n.default)) != null ? r : [], [d, c] = w5(s, b5(s)), f = Ho(u), v = f.length - 1, g = f.map((h, m) => {
        var w;
        const $ = h5(d, c, {
          direction: l,
          justify: a,
          index: m,
          lastIndex: v
        });
        return U("div", {
          class: Av([l === "column", lo("--auto")]),
          key: (w = h.key) != null ? w : void 0,
          style: { margin: $ }
        }, [h]);
      });
      return U("div", {
        class: Av(lo(), lo("$--box"), [t, lo("--inline")]),
        style: {
          flexDirection: l,
          justifyContent: ko(a),
          alignItems: ko(o),
          flexWrap: i ? "wrap" : "nowrap",
          margin: l === "row" ? `calc(-1 * ${d} / 2) 0` : void 0
        }
      }, [g]);
    };
  }
});
se(wl);
fe(wl, Hb);
var a7 = wl, ku = wl, Ub = {
  activeIcon: {
    type: String,
    default: "check"
  },
  currentIcon: He(gn, "name"),
  inactiveIcon: He(gn, "name"),
  activeIconNamespace: He(gn, "namespace"),
  currentIconNamespace: He(gn, "namespace"),
  inactiveIconNamespace: He(gn, "namespace")
}, jb = /* @__PURE__ */ Symbol("STEPS_BIND_STEP_KEY");
function k5() {
  const { bindChildren: e, childProviders: n } = Bn(jb);
  return {
    step: n,
    bindStep: e
  };
}
function $5() {
  const { parentProvider: e, index: n, bindParent: r } = Dn(jb);
  return ar(!!r, "Steps", "<step/> must in <steps>"), {
    index: n,
    steps: e,
    bindSteps: r
  };
}
var { name: C5, n: S5, classes: P5 } = te("step"), O5 = { key: 3 };
function z5(e, n) {
  const r = Q("var-icon");
  return b(), k("div", { class: p(e.n()) }, [L("div", { class: p(e.n(e.direction)) }, [
    L("div", {
      class: p(e.classes(e.n(`${e.direction}-tag`), [e.isActive || e.isCurrent, e.n(`${e.direction}-tag--active`)])),
      style: Z({ backgroundColor: e.isActive || e.isCurrent ? e.activeColor : e.inactiveColor }),
      onClick: n[0] || (n[0] = (...t) => e.click && e.click(...t))
    }, [e.isActive ? (b(), k("span", {
      key: 0,
      class: p(e.n("icon"))
    }, [F(e.$slots, "active-icon", {}, () => [U(r, {
      name: e.activeIcon,
      namespace: e.activeIconNamespace
    }, null, 8, ["name", "namespace"])])], 2)) : e.isCurrent && (e.$slots["current-icon"] || e.currentIcon) ? (b(), k("span", {
      key: 1,
      class: p(e.n("icon"))
    }, [F(e.$slots, "current-icon", {}, () => [U(r, {
      name: e.currentIcon,
      namespace: e.currentIconNamespace
    }, null, 8, ["name", "namespace"])])], 2)) : e.$slots["inactive-icon"] || e.inactiveIcon ? (b(), k("span", {
      key: 2,
      class: p(e.n("icon"))
    }, [F(e.$slots, "inactive-icon", {}, () => [U(r, {
      name: e.inactiveIcon,
      namespace: e.inactiveIconNamespace
    }, null, 8, ["name", "namespace"])])], 2)) : (b(), k("span", O5, me(e.index + 1), 1))], 6),
    e.$slots.default ? (b(), k("div", {
      key: 0,
      class: p(e.classes(e.n(`${e.direction}-content`), [e.isActive || e.isCurrent, e.n(`${e.direction}-content--active`)])),
      onClick: n[1] || (n[1] = (...t) => e.click && e.click(...t))
    }, [F(e.$slots, "default")], 2)) : X("v-if", !0),
    L("div", { class: p(e.n(`${e.direction}-line`)) }, null, 2)
  ], 2)], 2);
}
var Yb = re({
  name: C5,
  components: { VarIcon: Je },
  props: Ub,
  setup() {
    const { index: e, steps: n, bindSteps: r } = $5(), { active: t, activeColor: a, inactiveColor: o, direction: i, clickStep: l } = n, s = C(() => t.value === e.value), u = C(() => e.value !== -1 && G(t.value) > e.value);
    r({ index: e });
    function d() {
      return l(e.value);
    }
    return {
      index: e,
      isActive: u,
      isCurrent: s,
      direction: i,
      activeColor: a,
      inactiveColor: o,
      n: S5,
      classes: P5,
      click: d
    };
  }
});
Yb.render = z5;
var kl = Yb;
se(kl);
fe(kl, Ub);
var o7 = kl, $u = kl, Wb = {
  active: {
    type: [String, Number],
    default: 0
  },
  direction: {
    type: String,
    default: "horizontal"
  },
  activeColor: String,
  inactiveColor: String,
  onClickStep: V()
}, { name: T5, n: E5 } = te("steps");
function D5(e, n) {
  return b(), k("div", {
    class: p(e.n()),
    style: Z({ flexDirection: e.direction === "horizontal" ? "row" : "column" })
  }, [F(e.$slots, "default")], 6);
}
var Kb = re({
  name: T5,
  props: Wb,
  setup(e) {
    const n = C(() => e.active), r = C(() => e.activeColor), t = C(() => e.inactiveColor), a = C(() => e.direction), { bindStep: o } = k5();
    o({
      active: n,
      direction: a,
      activeColor: r,
      inactiveColor: t,
      clickStep: i
    });
    function i(l) {
      S(e.onClickStep, l);
    }
    return { n: E5 };
  }
});
Kb.render = D5;
var $l = Kb;
se($l);
fe($l, Wb);
var i7 = $l, Cu = $l, qb = {
  styleVars: {
    type: Object,
    default: () => ({})
  },
  tag: {
    type: String,
    default: "div"
  }
}, { name: B5, n: I5 } = te("style-provider"), Cl = re({
  name: B5,
  props: qb,
  setup(e, { slots: n }) {
    return () => Fn(e.tag, {
      class: I5(),
      style: Tp(e.styleVars)
    }, S(n.default));
  }
}), Xb = "varlet-style-vars";
function Nv() {
  const e = document.head.querySelector(`#${Xb}`);
  e && document.head.removeChild(e);
}
function M5(e) {
  const n = document.createElement("style");
  n.id = Xb, n.innerHTML = e, document.head.appendChild(n);
}
function Sl(e) {
  if (e == null) {
    Nv();
    return;
  }
  const n = Tp(e ?? {}), r = Object.entries(n).reduce((t, [a, o]) => (t += `${a}:${o};`, t), `:root:root {
`);
  Nv(), M5(`${r}
}`);
}
Sl.Component = Cl;
se(Cl);
se(Cl, Sl);
fe(Sl, qb);
var l7 = Cl, Su = Sl, Gb = {
  modelValue: { default: !1 },
  activeValue: { default: !0 },
  inactiveValue: { default: !1 },
  lazyChange: Boolean,
  disabled: Boolean,
  readonly: Boolean,
  loading: Boolean,
  color: String,
  loadingColor: String,
  closeColor: String,
  size: [String, Number],
  variant: Boolean,
  rules: [
    Array,
    Function,
    Object
  ],
  tabindex: String,
  ripple: {
    type: Boolean,
    default: !0
  },
  buttonElevation: {
    type: [
      Boolean,
      String,
      Number
    ],
    default: !0
  },
  validateTrigger: {
    type: Array,
    default: () => ["onChange", "onLazyChange"]
  },
  onClick: V(),
  onBeforeChange: V(),
  onChange: V(),
  "onUpdate:modelValue": V()
}, { name: A5, n: N5, classes: R5 } = te("switch"), V5 = ["aria-checked"], L5 = ["tabindex"];
function F5(e, n) {
  const r = Q("var-hover-overlay"), t = Q("var-form-details"), a = _e("ripple"), o = _e("hover");
  return qe((b(), k("div", {
    class: p(e.classes(e.n(), [e.variant, e.n("--variant")])),
    role: "switch",
    "aria-checked": e.modelValue
  }, [L("div", {
    ref: "switchRef",
    class: p(e.classes(e.n("block"), [e.disabled || e.formDisabled, e.n("--disabled")], [e.isActive, e.n("block--active")])),
    style: Z(e.styleComputed.switch),
    onClick: n[2] || (n[2] = (...i) => e.switchActive && e.switchActive(...i))
  }, [L("div", {
    style: Z(e.styleComputed.track),
    class: p(e.classes(e.n("track"), [e.isActive, e.n("track--active")], [e.errorMessage && !e.variant, e.n("track--error")]))
  }, null, 6), qe((b(), k("div", {
    class: p(e.classes(e.n("ripple"), [e.isActive, e.n("ripple--active")])),
    style: Z(e.styleComputed.ripple),
    tabindex: e.tabindex == null ? e.disabled || e.formDisabled ? void 0 : "0" : e.tabindex,
    onFocus: n[0] || (n[0] = (i) => e.isFocusing = !0),
    onBlur: n[1] || (n[1] = (i) => e.isFocusing = !1)
  }, [L("div", {
    style: Z(e.styleComputed.handle),
    class: p(e.classes(e.n("handle"), e.formatElevation(e.buttonElevation, 2), [e.isActive, e.n("handle--active")], [e.errorMessage && !e.variant, e.n("handle--error")], [e.hovering, e.n("handle--hover")]))
  }, [e.loading ? (b(), k("span", {
    key: 0,
    class: p(e.n("loading")),
    style: Z({
      width: e.radius,
      height: e.radius
    })
  }, [...n[3] || (n[3] = [L("svg", { viewBox: "25 25 50 50" }, [L("circle", {
    cx: "50",
    cy: "50",
    r: "20",
    fill: "none"
  })], -1)])], 6)) : X("v-if", !0)], 6), U(r, {
    hovering: e.hovering && !e.disabled && !e.formDisabled,
    focusing: e.isFocusing && !e.disabled && !e.formDisabled
  }, null, 8, ["hovering", "focusing"])], 46, L5)), [[a, { disabled: !e.ripple || e.disabled || e.loading || e.formDisabled || e.readonly || e.formReadonly }]])], 6), U(t, { "error-message": e.errorMessage }, null, 8, ["error-message"])], 10, V5)), [[
    o,
    e.hover,
    "desktop"
  ]]);
}
var Zb = re({
  name: A5,
  components: {
    VarFormDetails: Hn,
    VarHoverOverlay: Zn
  },
  directives: {
    Ripple: pn,
    Hover: Wn
  },
  props: Gb,
  setup(e) {
    const n = O(null), r = O(!1), { bindForm: t, form: a } = Kn(), { errorMessage: o, validateWithTrigger: i, validate: l, resetValidation: s } = xn(), { hovering: u, handleHovering: d } = sr(), c = C(() => e.modelValue === e.activeValue), f = C(() => {
      const { size: z, color: P, closeColor: R, loadingColor: H, variant: I } = e;
      return {
        handle: {
          width: nr(z),
          height: nr(z),
          backgroundColor: c.value ? P : R,
          color: H
        },
        ripple: {
          left: c.value ? nr(z, 0.5) : `-${nr(z, I ? 1 / 3 : 0.5)}`,
          color: c.value ? P : R || "currentColor",
          width: nr(z, 2),
          height: nr(z, 2)
        },
        track: {
          width: nr(z, I ? 13 / 6 : 1.9),
          height: nr(z, I ? 4 / 3 : 0.72),
          borderRadius: nr(z, 2 / 3),
          filter: c.value || o?.value ? void 0 : `brightness(${I ? 1 : 0.6})`,
          backgroundColor: c.value ? P : R,
          borderWidth: I && !c.value ? nr(z, 1 / 12) : void 0
        },
        switch: {
          width: nr(z, I ? 13 / 6 : 2),
          height: nr(z, I ? 4 / 3 : 1.2)
        }
      };
    }), v = C(() => nr(e.size, 0.8));
    S(t, {
      reset: T,
      validate: m,
      resetValidation: s
    }), xe(() => window, "keydown", g), xe(() => window, "keyup", h);
    function g(z) {
      r.value && ((z.key === " " || z.key === "Enter") && Ze(z), z.key === "Enter" && n.value.click());
    }
    function h(z) {
      !r.value || z.key !== " " || (Ze(z), n.value.click());
    }
    function m() {
      return l(e.rules, e.modelValue);
    }
    function w(z) {
      Ve(() => {
        const { validateTrigger: P, rules: R, modelValue: H } = e;
        i(P, z, R, H);
      });
    }
    function $(z) {
      const { onClick: P, onChange: R, disabled: H, loading: I, readonly: N, activeValue: E, inactiveValue: D, lazyChange: A, "onUpdate:modelValue": M, onBeforeChange: B } = e;
      if (H || a?.disabled.value || (S(P, z), I || N || a?.readonly.value)) return;
      const j = c.value ? D : E;
      A ? S(B, j, (Y) => {
        S(M, Y), w("onLazyChange");
      }) : (S(M, j), S(R, j), w("onChange"));
    }
    function y(z) {
      e.disabled || a?.disabled.value || d(z);
    }
    function T() {
      S(e["onUpdate:modelValue"], e.inactiveValue), s();
    }
    return {
      isActive: c,
      switchRef: n,
      hovering: u,
      isFocusing: r,
      radius: v,
      styleComputed: f,
      errorMessage: o,
      formDisabled: a?.disabled,
      formReadonly: a?.readonly,
      n: N5,
      classes: R5,
      formatElevation: Tn,
      multiplySizeUnit: nr,
      switchActive: $,
      hover: y
    };
  }
});
Zb.render = F5;
var Pl = Zb;
se(Pl);
fe(Pl, Gb);
var s7 = Pl, Pu = Pl, Jb = {
  name: [String, Number],
  disabled: Boolean,
  ripple: {
    type: Boolean,
    default: !0
  },
  onClick: V()
}, Qb = /* @__PURE__ */ Symbol("TABS_BIND_TAB_KEY");
function H5() {
  const { childProviders: e, bindChildren: n, length: r } = Bn(Qb);
  return {
    length: r,
    tabList: e,
    bindTabList: n
  };
}
function U5() {
  const { parentProvider: e, bindParent: n, index: r } = Dn(Qb);
  return ar(!!n, "Tab", "<var-tab/> must in <var-tabs/>"), {
    index: r,
    tabs: e,
    bindTabs: n
  };
}
var { name: j5, n: so, classes: Y5 } = te("tab");
function W5(e, n) {
  const r = _e("ripple");
  return qe((b(), k("div", {
    ref: "tabEl",
    class: p(e.classes(e.n(), e.n("$--box"), e.computeColorClass(), e.n(`--${e.itemDirection}`))),
    style: Z({ color: e.computeColorStyle() }),
    onClick: n[0] || (n[0] = (...t) => e.handleClick && e.handleClick(...t))
  }, [F(e.$slots, "default")], 6)), [[r, { disabled: e.disabled || !e.ripple }]]);
}
var xb = re({
  name: j5,
  directives: { Ripple: pn },
  props: Jb,
  setup(e) {
    const n = O(null), r = C(() => n.value), t = C(() => e.name), a = C(() => e.disabled), { index: o, tabs: i, bindTabs: l } = U5(), { onTabClick: s, active: u, activeColor: d, inactiveColor: c, disabledColor: f, itemDirection: v, resize: g } = i, h = {
      name: t,
      index: o,
      disabled: a,
      element: r
    };
    l(h), ge(() => [e.name, e.disabled], g);
    function m() {
      return e.name != null ? u.value === e.name : u.value === o?.value;
    }
    function w() {
      return e.disabled ? f.value : m() ? d.value : c.value;
    }
    function $() {
      return e.disabled ? so("$-tab--disabled") : m() ? so("$-tab--active") : so("$-tab--inactive");
    }
    function y(T) {
      const { disabled: z, name: P, onClick: R } = e;
      z || (S(R, P ?? o.value, T), s(h));
    }
    return {
      tabEl: n,
      active: u,
      activeColor: d,
      inactiveColor: c,
      itemDirection: v,
      n: so,
      classes: Y5,
      computeColorStyle: w,
      computeColorClass: $,
      handleClick: y
    };
  }
});
xb.render = W5;
var Ol = xb;
se(Ol);
fe(Ol, Jb);
var u7 = Ol, Ou = Ol, _b = { name: [String, Number] }, { name: K5, n: q5, classes: X5 } = te("tab-item");
function G5(e, n) {
  const r = Q("var-swipe-item");
  return b(), $e(r, {
    class: p(e.classes(e.n(), [!e.current, e.n("--inactive")])),
    "var-tab-item-cover": ""
  }, {
    default: le(() => [F(e.$slots, "default")]),
    _: 3
  }, 8, ["class"]);
}
var e0 = re({
  name: K5,
  components: { VarSwipeItem: Oa },
  props: _b,
  setup(e) {
    const n = O(!1), r = C(() => e.name), { index: t, bindTabsItems: a } = Dz(), { bindLists: o } = Bz(), i = {
      index: t,
      name: r,
      current: C(() => n.value),
      setCurrent: l
    };
    a(i), o(i);
    function l(s) {
      n.value = s;
    }
    return {
      current: n,
      n: q5,
      classes: X5
    };
  }
});
e0.render = G5;
var zl = e0;
se(zl);
fe(zl, _b);
var d7 = zl, zu = zl, n0 = {
  fullWidth: {
    type: [Number, String],
    default: "100%"
  },
  scrollerHeight: { type: [Number, String] },
  elevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !0
  },
  surface: String,
  plain: Boolean,
  bordered: Boolean
}, { name: Z5, n: J5, classes: Q5 } = te("table");
function x5(e, n) {
  return b(), k("div", { class: p(e.classes(e.n(), [!e.plain, e.formatElevation(e.elevation, 1)], e.n("$--box"), [e.surfaceLow, e.n("--surface-low")], [e.bordered, e.n("--bordered")], [e.plain, e.n("--plain")])) }, [L("div", {
    class: p(e.classes(e.n("main"), e.n("$--scrollbar"))),
    style: Z({ "max-height": e.toSizeUnit(e.scrollerHeight) })
  }, [L("table", {
    class: p(e.n("table")),
    style: Z({ width: e.toSizeUnit(e.fullWidth) })
  }, [F(e.$slots, "default")], 6)], 6), e.$slots.footer ? (b(), k("div", {
    key: 0,
    class: p(e.n("footer"))
  }, [F(e.$slots, "footer")], 2)) : X("v-if", !0)], 2);
}
var r0 = re({
  name: Z5,
  props: n0,
  setup(e) {
    const n = C(() => e.surface === "low");
    return {
      toSizeUnit: Te,
      n: J5,
      classes: Q5,
      formatElevation: Tn,
      surfaceLow: n,
      plain: C(() => e.plain)
    };
  }
});
r0.render = x5;
var Tl = r0;
se(Tl);
fe(Tl, n0);
var c7 = Tl, Tu = Tl, t0 = {
  active: {
    type: [String, Number],
    default: 0
  },
  layoutDirection: {
    type: String,
    default: "horizontal"
  },
  itemDirection: {
    type: String,
    default: "horizontal"
  },
  fixedBottom: Boolean,
  activeColor: String,
  inactiveColor: String,
  disabledColor: String,
  color: String,
  indicatorVariant: {
    type: String,
    default: "full"
  },
  indicatorColor: String,
  indicatorSize: [String, Number],
  elevation: {
    type: [
      Boolean,
      String,
      Number
    ],
    default: !1
  },
  scrollable: {
    type: String,
    default: "auto"
  },
  indicatorPosition: {
    type: String,
    default: "normal"
  },
  safeArea: Boolean,
  sticky: Boolean,
  stickyCssMode: He(pa, "cssMode"),
  stickyZIndex: He(pa, "zIndex"),
  offsetTop: He(pa, "offsetTop"),
  onClick: V(),
  onChange: V(),
  "onUpdate:active": V()
}, Rv = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: _5, n: eE, classes: nE } = te("tabs");
function rE(e, n) {
  return b(), $e(Gt(e.sticky ? e.n("$-sticky") : e.Transition), {
    ref: e.sticky ? "stickyComponent" : void 0,
    "css-mode": e.sticky ? e.stickyCssMode : void 0,
    "offset-top": e.sticky ? e.offsetTop : void 0,
    "z-index": e.sticky ? e.stickyZIndex : void 0
  }, {
    default: le(() => [L("div", Ge({
      class: e.classes(e.n(), e.n("$--box"), e.n(`--item-${e.itemDirection}`), e.n(`--layout-${e.layoutDirection}-padding`), e.formatElevation(e.elevation, 4), [e.fixedBottom, e.n("--fixed-bottom")], [e.safeArea, e.n("--safe-area")]),
      style: { background: e.color }
    }, e.$attrs), [L("div", {
      ref: "scrollerEl",
      class: p(e.classes(e.n("tab-wrap"), [e.localScrollable, e.n(`--layout-${e.layoutDirection}-scrollable`)], e.n(`--layout-${e.layoutDirection}`)))
    }, [F(e.$slots, "default"), L("div", {
      class: p(e.classes(e.n("indicator"), e.n(`--layout-${e.layoutDirection}${e.indicatorPosition}-indicator`), [e.indicatorVariant === "short", e.n("--indicator-short")])),
      style: Z({
        width: e.layoutDirection === "horizontal" ? e.indicatorWidth : e.toSizeUnit(e.indicatorSize),
        height: e.layoutDirection === "horizontal" ? e.toSizeUnit(e.indicatorSize) : e.indicatorHeight,
        transform: e.layoutDirection === "horizontal" ? `translateX(${e.indicatorX})` : `translateY(${e.indicatorY})`
      })
    }, [L("div", {
      class: p(e.classes(e.n("indicator-inner"), e.n(`--layout-${e.layoutDirection}-indicator-inner`))),
      style: Z({ background: e.indicatorColor || e.activeColor })
    }, null, 6)], 6)], 2)], 16)]),
    _: 3
  }, 8, [
    "css-mode",
    "offset-top",
    "z-index"
  ]);
}
var a0 = re({
  name: _5,
  components: { VarSticky: Ta },
  inheritAttrs: !1,
  props: t0,
  setup(e) {
    const n = O("0px"), r = O("0px"), t = O("0px"), a = O("0px"), o = O(!1), i = O(null), l = C(() => e.active), s = C(() => e.activeColor), u = C(() => e.inactiveColor), d = C(() => e.disabledColor), c = C(() => e.itemDirection), f = O(null), v = C(() => e.indicatorPosition === "reverse" ? "-reverse" : ""), { tabList: g, bindTabList: h, length: m } = H5();
    h({
      active: l,
      activeColor: s,
      inactiveColor: u,
      disabledColor: d,
      itemDirection: c,
      resize: H,
      onTabClick: w
    }), ge(() => m.value, () => Rv(null, null, function* () {
      yield Gn(), H();
    })), ge(() => [e.active, e.scrollable], H), ft(H), kr(H);
    function w(N) {
      var E;
      const D = (E = N.name.value) != null ? E : N.index.value, { active: A, onChange: M, onClick: B } = e;
      S(e["onUpdate:active"], D), S(B, D), D !== A && S(M, D);
    }
    function $() {
      return g.find(({ name: N }) => e.active === N.value);
    }
    function y(N) {
      return g.find(({ index: E }) => (N ?? e.active) === E.value);
    }
    function T() {
      if (m.value === 0) return;
      const { active: N } = e;
      if (tr(N)) {
        const E = hn(N, 0, m.value - 1);
        return S(e["onUpdate:active"], E), y(E);
      }
    }
    function z() {
      o.value = e.scrollable === "always" || g.length >= 5;
    }
    function P({ element: N }) {
      const E = N.value;
      E && (e.layoutDirection === "horizontal" ? (n.value = `${E.offsetWidth}px`, t.value = `${E.offsetLeft}px`) : (r.value = `${E.offsetHeight}px`, a.value = `${E.offsetTop}px`));
    }
    function R({ element: N }) {
      if (!o.value) return;
      const E = i.value, D = N.value;
      if (e.layoutDirection === "horizontal") {
        const A = D.offsetLeft + D.offsetWidth / 2 - E.offsetWidth / 2;
        ga(E, {
          left: A,
          animation: ds
        });
      } else {
        const A = D.offsetTop + D.offsetHeight / 2 - E.offsetHeight / 2;
        ga(E, {
          top: A,
          animation: ds
        });
      }
    }
    function H() {
      const N = $() || y() || T();
      !N || N.disabled.value || (z(), P(N), R(N));
    }
    function I() {
      return Rv(this, null, function* () {
        e.sticky && f.value && (yield f.value.resize());
      });
    }
    return {
      stickyComponent: f,
      indicatorWidth: n,
      indicatorHeight: r,
      indicatorX: t,
      indicatorY: a,
      indicatorPosition: v,
      localScrollable: o,
      scrollerEl: i,
      Transition: bn,
      toSizeUnit: Te,
      n: eE,
      classes: nE,
      resize: H,
      resizeSticky: I,
      formatElevation: Tn
    };
  }
});
a0.render = rE;
var El = a0;
se(El);
fe(El, t0);
var f7 = El, Eu = El, o0 = {
  active: {
    type: [String, Number],
    default: 0
  },
  canSwipe: {
    type: Boolean,
    default: !0
  },
  animated: {
    type: Boolean,
    default: !0
  },
  loop: Boolean,
  "onUpdate:active": V()
}, tE = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: aE, n: oE } = te("tabs-items");
function iE(e, n) {
  const r = Q("var-swipe");
  return b(), $e(r, {
    ref: "swipe",
    class: p(e.n()),
    loop: e.loop,
    duration: e.animated ? void 0 : 0,
    touchable: e.canSwipe,
    indicator: !1,
    onChange: e.handleSwipeChange
  }, {
    default: le(() => [F(e.$slots, "default")]),
    _: 3
  }, 8, [
    "class",
    "loop",
    "duration",
    "touchable",
    "onChange"
  ]);
}
var i0 = re({
  name: aE,
  components: { VarSwipe: Pa },
  props: o0,
  setup(e) {
    const n = O(null), { tabItemList: r, bindTabItem: t, length: a } = Ez();
    t({}), ge(() => e.active, s), ge(() => a.value, () => tE(null, null, function* () {
      yield Gn(), s(e.active);
    }));
    function o(c) {
      return r.find(({ name: f }) => c === f.value);
    }
    function i(c) {
      return r.find(({ index: f }) => c === f.value);
    }
    function l(c) {
      return o(c) || i(c);
    }
    function s(c) {
      var f;
      const v = l(c);
      v && (r.forEach(({ setCurrent: g }) => g(!1)), v.setCurrent(!0), (f = n.value) == null || f.to(v.index.value));
    }
    function u(c) {
      var f;
      const v = r.find(({ index: h }) => h.value === c), g = (f = v.name.value) != null ? f : v.index.value;
      S(e["onUpdate:active"], g);
    }
    function d() {
      return n.value;
    }
    return {
      swipe: n,
      n: oE,
      handleSwipeChange: u,
      getSwipe: d
    };
  }
});
i0.render = iE;
var Dl = i0;
se(Dl);
fe(Dl, o0);
var v7 = Dl, Du = Dl;
function hd(e, n) {
  return Object.entries(e).reduce((r, [t, a]) => (r[t] = a.includes("px") ? a.replace(/(\d+(\.\d+)?)px/g, (o, i) => n(i)) : a, r), {});
}
var lE = {
  "--action-sheet-background": "var(--color-surface-container-low)",
  "--action-sheet-title-color": "#aaa",
  "--action-sheet-action-item-color": "#fff",
  "--action-sheet-border-radius": "2px",
  "--action-sheet-border-top": "none",
  "--action-sheet-title-padding": "10px 16px",
  "--action-sheet-title-font-size": "14px",
  "--action-sheet-action-item-height": "48px",
  "--action-sheet-action-item-padding": "0 18px",
  "--action-sheet-action-item-disabled-color": "var(--color-text-disabled)",
  "--action-sheet-icon-margin": "0 20px 0 0",
  "--action-sheet-icon-size": "24px"
}, sE = {
  "--alert-padding": "16px",
  "--alert-border-radius": "4px",
  "--alert-icon-size": "22px",
  "--alert-icon-margin": "1px 12px 0 0",
  "--alert-close-icon-size": "22px",
  "--alert-close-icon-margin": "1px 0 0 12px",
  "--alert-standard-info-text-color": "var(--color-on-info)",
  "--alert-standard-danger-text-color": "var(--color-on-danger)",
  "--alert-standard-success-text-color": "var(--color-on-success)",
  "--alert-standard-warning-text-color": "var(--color-on-warning)",
  "--alert-danger-background": "var(--color-danger)",
  "--alert-success-background": "var(--color-success)",
  "--alert-warning-background": "var(--color-warning)",
  "--alert-info-background": "var(--color-info)",
  "--alert-tonal-danger-background": "hsla(var(--hsl-danger), 0.12)",
  "--alert-tonal-success-background": "hsla(var(--hsl-success), 0.12)",
  "--alert-tonal-warning-background": "hsla(var(--hsl-warning), 0.12)",
  "--alert-tonal-info-background": "hsla(var(--hsl-info), 0.12)",
  "--alert-tonal-danger-text-color": "var(--color-danger)",
  "--alert-tonal-success-text-color": "var(--color-success)",
  "--alert-tonal-warning-text-color": "var(--color-warning)",
  "--alert-tonal-info-text-color": "var(--color-info)",
  "--alert-message-font-size": "14px",
  "--alert-title-font-size": "16px",
  "--alert-title-font-weight": "500",
  "--alert-message-margin-top": "4px",
  "--alert-message-line-height": "1.5",
  "--alert-title-line-height": "1.5"
}, uE = {
  "--app-bar-color": "#272727",
  "--app-bar-surface-color": "var(--color-surface-container-high)",
  "--app-bar-surface-text-color": "var(--color-inverse-surface)",
  "--app-bar-surface-border-bottom": "thin solid var(--color-outline)",
  "--app-bar-title-padding": "0 12px",
  "--app-bar-title-font-size": "var(--font-size-lg)",
  "--app-bar-text-color": "#fff",
  "--app-bar-height": "54px",
  "--app-bar-left-gap": "6px",
  "--app-bar-right-gap": "6px",
  "--app-bar-border-radius": "4px",
  "--app-bar-font-size": "var(--font-size-lg)",
  "--app-bar-border-bottom": "thin solid var(--color-outline)"
}, dE = {
  "--avatar-background-color": "#303030",
  "--avatar-border": "2px solid #1e1e1e",
  "--avatar-text-color": "#f5f5f5",
  "--avatar-border-radius": "4px",
  "--avatar-mini-size": "28px",
  "--avatar-small-size": "36px",
  "--avatar-normal-size": "48px",
  "--avatar-large-size": "64px",
  "--avatar-hover-transform": "scale(1.1)"
}, cE = { "--avatar-group-offset": "-10px" }, fE = {
  "--back-top-right": "40px",
  "--back-top-bottom": "40px",
  "--back-top-button-size": "40px",
  "--back-top-button-border-radius": "50%"
}, vE = {
  "--badge-default-color": "#555",
  "--badge-default-text-color": "#fff",
  "--badge-content-padding": "2px 6px",
  "--badge-content-border": "none",
  "--badge-content-border-radius": "100px",
  "--badge-content-font-size": "12px",
  "--badge-icon-size": "12px",
  "--badge-primary-color": "var(--color-primary)",
  "--badge-danger-color": "var(--color-danger)",
  "--badge-success-color": "var(--color-success)",
  "--badge-warning-color": "var(--color-warning)",
  "--badge-info-color": "var(--color-info)",
  "--badge-primary-text-color": "var(--color-on-primary)",
  "--badge-danger-text-color": "var(--color-on-danger)",
  "--badge-success-text-color": "var(--color-on-success)",
  "--badge-warning-text-color": "var(--color-on-warning)",
  "--badge-info-text-color": "var(--color-on-info)",
  "--badge-dot-width": "8px",
  "--badge-dot-height": "8px"
}, pE = {
  "--bottom-navigation-height": "50px",
  "--bottom-navigation-variant-height": "66px",
  "--bottom-navigation-z-index": "1",
  "--bottom-navigation-background-color": "var(--color-surface-container-high)",
  "--bottom-navigation-border-color": "var(--color-outline)",
  "--bottom-navigation-fab-offset": "4px",
  "--bottom-navigation-fab-border-radius": "50%"
}, mE = {
  "--bottom-navigation-item-inactive-color": "#BFBFBF",
  "--bottom-navigation-item-font-size": "var(--font-size-sm)",
  "--bottom-navigation-item-active-color": "var(--color-primary)",
  "--bottom-navigation-item-active-background-color": "var(--color-surface-container-high)",
  "--bottom-navigation-item-variant-active-background-color": "var(--color-primary-container)",
  "--bottom-navigation-item-variant-active-color": "var(--color-on-primary-container)",
  "--bottom-navigation-fab-border-radius": "50%",
  "--bottom-navigation-item-line-height": "1",
  "--bottom-navigation-item-icon-size": "22px",
  "--bottom-navigation-item-icon-margin-bottom": "5px",
  "--bottom-navigation-item-variant-icon-margin-bottom": "6px",
  "--bottom-navigation-item-variant-icon-container-height": "30px",
  "--bottom-navigation-item-variant-icon-container-border-radius": "100px",
  "--bottom-navigation-item-variant-icon-container-max-width": "58px"
}, gE = {
  "--breadcrumb-inactive-color": "#aaa",
  "--breadcrumb-active-color": "var(--color-primary)",
  "--breadcrumb-separator-margin": "0 10px",
  "--breadcrumb-separator-font-size": "14px"
}, hE = {
  "--button-default-color": "#303030",
  "--button-default-filled-color": "#303030",
  "--button-default-text-color": "#fff",
  "--button-default-icon-container-color": "#303030",
  "--button-default-icon-color": "#fff",
  "--button-primary-text-color": "var(--color-on-primary)",
  "--button-danger-text-color": "var(--color-on-danger)",
  "--button-success-text-color": "var(--color-on-success)",
  "--button-warning-text-color": "var(--color-on-warning)",
  "--button-info-text-color": "var(--color-on-info)",
  "--button-primary-color": "var(--color-primary)",
  "--button-danger-color": "var(--color-danger)",
  "--button-success-color": "var(--color-success)",
  "--button-warning-color": "var(--color-warning)",
  "--button-info-color": "var(--color-info)",
  "--button-primary-icon-color": "var(--color-on-primary-container)",
  "--button-danger-icon-color": "var(--color-on-danger-container)",
  "--button-success-icon-color": "var(--color-on-success-container)",
  "--button-warning-icon-color": "var(--color-on-warning-container)",
  "--button-info-icon-color": "var(--color-on-info-container)",
  "--button-primary-icon-container-color": "var(--color-primary-container)",
  "--button-danger-icon-container-color": "var(--color-danger-container)",
  "--button-success-icon-container-color": "var(--color-success-container)",
  "--button-warning-icon-container-color": "var(--color-warning-container)",
  "--button-info-icon-container-color": "var(--color-info-container)",
  "--button-disabled-color": "var(--color-disabled)",
  "--button-disabled-text-color": "var(--color-text-disabled)",
  "--button-border-radius": "4px",
  "--button-mini-padding": "0 8px",
  "--button-small-padding": "0 12px",
  "--button-normal-padding": "0 16px",
  "--button-large-padding": "0 22px",
  "--button-round-padding": "6px",
  "--button-fab-size": "56px",
  "--button-fab-border-radius": "16px",
  "--button-mini-height": "20px",
  "--button-small-height": "28px",
  "--button-normal-height": "36px",
  "--button-large-height": "44px",
  "--button-mini-font-size": "var(--font-size-xs)",
  "--button-small-font-size": "var(--font-size-sm)",
  "--button-normal-font-size": "var(--font-size-md)",
  "--button-large-font-size": "var(--font-size-lg)"
}, bE = {
  "--card-title-color": "#ffffff",
  "--card-subtitle-color": "#aaaaaa",
  "--card-description-color": "#aaaaaa",
  "--card-padding": "0 0 15px 0",
  "--card-background": "var(--color-surface-container-highest)",
  "--card-outlined-background": "transparent",
  "--card-filled-background": "var(--color-surface-container-highest)",
  "--card-outline-color": "var(--color-outline)",
  "--card-border-radius": "4px",
  "--card-image-width": "100%",
  "--card-row-image-width": "140px",
  "--card-image-height": "200px",
  "--card-row-height": "140px",
  "--card-title-font-size": "20px",
  "--card-title-padding": "0 12px",
  "--card-title-margin": "15px 0 0 0",
  "--card-title-row-margin": "12px 0",
  "--card-content-padding": "0 16px",
  "--card-content-margin": "16px 0 0 0",
  "--card-content-color": "var(--color-on-surface-variant)",
  "--card-content-font-size": "14px",
  "--card-content-row-margin": "16px 0 0 0",
  "--card-subtitle-font-size": "14px",
  "--card-subtitle-padding": "0 12px",
  "--card-subtitle-margin": "10px 0 0 0",
  "--card-subtitle-row-margin": "-8px 0 0 0",
  "--card-description-font-size": "14px",
  "--card-description-margin": "20px 0 0 0",
  "--card-description-padding": "0 13px",
  "--card-footer-padding": "0 12px",
  "--card-footer-right": "13px",
  "--card-footer-bottom": "9px",
  "--card-footer-margin": "30px 0 0 0",
  "--card-line-height": "22px",
  "--card-row-line-height": "1.5",
  "--card-floating-buttons-bottom": "16px",
  "--card-floating-buttons-right": "16px",
  "--card-floating-buttons-color": "#fff",
  "--card-close-button-icon-size": "24px",
  "--card-close-button-size": "56px",
  "--card-close-button-primary-color": "#212121",
  "--card-close-button-text-color": "#fff",
  "--card-close-button-border-radius": "50%"
}, yE = {
  "--cell-description-color": "#aaa",
  "--cell-color": "var(--color-text)",
  "--cell-font-size": "var(--font-size-md)",
  "--cell-title-line-height": "1.5",
  "--cell-description-font-size": "var(--font-size-sm)",
  "--cell-description-line-height": "1.5",
  "--cell-description-margin-top": "4px",
  "--cell-padding": "10px 12px",
  "--cell-min-height": "40px",
  "--cell-border-color": "var(--color-outline)",
  "--cell-border-left": "12px",
  "--cell-border-right": "12px",
  "--cell-icon-right": "8px",
  "--cell-extra-left": "8px"
}, wE = {
  "--checkbox-unchecked-color": "#fff",
  "--checkbox-text-color": "#fff",
  "--checkbox-checked-color": "var(--color-primary)",
  "--checkbox-disabled-color": "var(--color-text-disabled)",
  "--checkbox-error-color": "var(--color-danger)",
  "--checkbox-action-padding": "6px",
  "--checkbox-icon-size": "24px"
}, kE = {
  "--chip-default-color": "#555",
  "--chip-default-text-color": "#fff",
  "--chip-primary-text-color": "var(--color-on-primary-container)",
  "--chip-danger-text-color": "var(--color-on-danger-container)",
  "--chip-success-text-color": "var(--color-on-success-container)",
  "--chip-warning-text-color": "var(--color-on-warning-container)",
  "--chip-info-text-color": "var(--color-on-info-container)",
  "--chip-primary-color": "var(--color-primary-container)",
  "--chip-danger-color": "var(--color-danger-container)",
  "--chip-success-color": "var(--color-success-container)",
  "--chip-warning-color": "var(--color-warning-container)",
  "--chip-info-color": "var(--color-info-container)",
  "--chip-primary-plain-color": "var(--color-primary)",
  "--chip-danger-plain-color": "var(--color-danger)",
  "--chip-success-plain-color": "var(--color-success)",
  "--chip-warning-plain-color": "var(--color-warning)",
  "--chip-info-plain-color": "var(--color-info)",
  "--chip-border-radius": "2px",
  "--chip-normal-height": "32px",
  "--chip-large-height": "40px",
  "--chip-small-height": "24px",
  "--chip-mini-height": "16px",
  "--chip-round-radius": "100px",
  "--chip-normal-padding": "0 10px",
  "--chip-large-padding": "0 17px",
  "--chip-small-padding": "0 6px",
  "--chip-mini-padding": "0 4px",
  "--chip-text-normal-margin": "0 5px",
  "--chip-text-large-margin": "0 5px",
  "--chip-text-small-margin": "0 3px",
  "--chip-text-mini-margin": "0 2px",
  "--chip-mini-font-size": "var(--font-size-xs)",
  "--chip-small-font-size": "var(--font-size-sm)",
  "--chip-normal-font-size": "var(--font-size-md)",
  "--chip-large-font-size": "var(--font-size-lg)"
}, $E = {
  "--code-font-size": "14px",
  "--code-line-height": "1.7"
}, CE = {
  "--collapse-text-color": "#fff",
  "--collapse-background": "var(--color-surface-container-highest)",
  "--collapse-header-font-size": "var(--font-size-lg)",
  "--collapse-header-padding": "10px 12px",
  "--collapse-content-font-size": "var(--font-size-md)",
  "--collapse-content-padding": "0 12px 10px",
  "--collapse-item-margin-top": "16px",
  "--collapse-disable-color": "#bdbdbd",
  "--collapse-border-top": "thin solid var(--color-outline)"
}, SE = {
  "--countdown-text-color": "var(--color-text)",
  "--countdown-text-font-size": "var(--font-size-lg)"
}, PE = {
  "--counter-padding": "0 4px",
  "--counter-font-color": "#fff",
  "--counter-background": "var(--color-primary)",
  "--counter-input-width": "28px",
  "--counter-input-margin": "0 4px",
  "--counter-input-font-size": "14px",
  "--counter-button-size": "28px",
  "--counter-button-text-color": "#fff",
  "--counter-button-icon-size": "100%",
  "--counter-disabled-color": "var(--color-disabled)",
  "--counter-disabled-opacity": "var(--opacity-disabled)",
  "--counter-error-color": "var(--color-danger)"
}, OE = {
  "--data-table-background": "#303030",
  "--data-table-surface-low-background": "#2a2a2a",
  "--data-table-header-cell-background": "#303030",
  "--data-table-header-cell-text-color": "rgba(255, 255, 255, 0.6)",
  "--data-table-body-cell-text-color": "#fff",
  "--data-table-border-color": "var(--color-outline)",
  "--data-table-row-hover-background": "#3a3a3a",
  "--data-table-surface-low-row-hover-background": "#2a2a2a",
  "--data-table-plain-row-hover-background": "hsla(var(--hsl-on-surface), 0.08)",
  "--data-table-sort-trigger-color": "hsla(var(--hsl-on-surface), 0.5)",
  "--data-table-sort-trigger-active-color": "var(--color-primary)",
  "--data-table-sort-trigger-hover-background": "hsla(var(--hsl-primary), 0.12)",
  "--data-table-empty-text-color": "var(--color-text-disabled)",
  "--data-table-resize-trigger-color": "hsla(var(--hsl-on-surface-variant), 0.36)",
  "--data-table-fixed-shadow-color": "rgba(0, 0, 0, 0.14)",
  "--data-table-border-radius": "2px",
  "--data-table-cell-normal-padding": "8px 16px",
  "--data-table-cell-small-padding": "4px 16px",
  "--data-table-cell-large-padding": "11px 16px",
  "--data-table-selection-cell-normal-padding": "8px 8px",
  "--data-table-selection-cell-small-padding": "4px 8px",
  "--data-table-selection-cell-large-padding": "11px 8px",
  "--data-table-expand-cell-normal-padding": "8px 8px",
  "--data-table-expand-cell-small-padding": "4px 8px",
  "--data-table-expand-cell-large-padding": "11px 8px",
  "--data-table-cell-font-size": "14px",
  "--data-table-header-font-size": "14px",
  "--data-table-header-font-weight": "500",
  "--data-table-row-height": "46px",
  "--data-table-row-small-height": "40px",
  "--data-table-row-large-height": "52px",
  "--data-table-footer-padding": "12px 16px",
  "--data-table-empty-padding": "48px 16px"
}, zE = {
  "--date-input-picker-width": "320px",
  "--date-input-time-select-separator-color": "var(--color-on-surface-variant)",
  "--date-input-time-select-border-color": "var(--color-outline)",
  "--date-input-time-select-active-color": "var(--color-primary)"
}, TE = {
  "--date-picker-main-color": "#fff",
  "--date-picker-body-background-color": "#303030",
  "--day-picker-head-item-color": "#aaaaaa",
  "--day-picker-adjacent-item-color": "rgba(255, 255, 255, 0.56)",
  "--day-picker-disabled-item-color": "var(--color-text-disabled)",
  "--date-picker-header-color": "#fff",
  "--date-picker-border-radius": "4px",
  "--date-picker-font-size": "var(--font-size-md)",
  "--date-picker-min-width": "290px",
  "--date-picker-title-hint-color": "#aaaaaa",
  "--date-picker-title-hint-font-size": "var(--font-size-md)",
  "--date-picker-title-height": "105px",
  "--date-picker-title-padding": "20px 20px 16px",
  "--date-picker-title-background": "#303030",
  "--date-picker-title-color": "#fff",
  "--date-picker-title-date-height": "48px",
  "--date-picker-title-date-font-size": "34px",
  "--date-picker-title-date-font-weight": "500",
  "--date-picker-title-date-range-font-size": "20px",
  "--date-picker-title-date-justify-content": "normal",
  "--date-picker-body-height": "304px",
  "--date-picker-body-padding-horizontal": "12px",
  "--date-picker-body-padding": "0 var(--date-picker-body-padding-horizontal) 16px",
  "--date-picker-header-padding": "0 0 16px",
  "--date-picker-header-padding-top-no-title": "20px",
  "--date-picker-actions-padding": "10px 20px 20px",
  "--date-picker-header-arrow-filter": "opacity(1)",
  "--month-picker-padding": "0 12px",
  "--month-picker-item-width": "32%",
  "--month-picker-item-height": "46px",
  "--month-picker-item-button-max-width": "140px",
  "--month-picker-item-button-font-weight": "normal",
  "--year-picker-padding": "0 12px",
  "--year-picker-item-width": "32%",
  "--year-picker-item-height": "46px",
  "--year-picker-item-button-max-width": "140px",
  "--year-picker-item-button-font-weight": "normal",
  "--day-picker-content-item-width": "14.28%",
  "--day-picker-content-item-min-height": "21px",
  "--day-picker-content-item-font-size": "var(--font-size-md)",
  "--day-picker-content-item-padding": "2px 0",
  "--day-picker-content-item-button-width": "32px",
  "--day-picker-content-item-button-height": "32px",
  "--day-picker-content-item-button-font-size": "var(--font-size-md)",
  "--day-picker-head-item-font-size": "var(--font-size-md)",
  "--day-picker-head-item-padding": "8px 0",
  "--day-picker-head-item-font-weight": "normal"
}, EE = {
  "--dialog-title-color": "#fff",
  "--dialog-message-color": "#bbb",
  "--dialog-width": "280px",
  "--dialog-border-radius": "3px",
  "--dialog-title-padding": "20px 20px 0",
  "--dialog-message-padding": "12px 20px",
  "--dialog-message-line-height": "24px",
  "--dialog-message-font-size": "var(--font-size-md)",
  "--dialog-title-font-size": "var(--font-size-lg)",
  "--dialog-actions-padding": "0 12px 12px",
  "--dialog-button-margin-left": "6px",
  "--dialog-confirm-button-color": "var(--color-primary)",
  "--dialog-cancel-button-color": "var(--color-primary)",
  "--dialog-background": "var(--color-surface-container-low)"
}, DE = {
  "--divider-text-color": "#aaa",
  "--divider-color": "var(--color-outline)",
  "--divider-text-margin": "8px 0",
  "--divider-text-padding": "0 8px",
  "--divider-inset": "72px"
}, BE = {
  "--fab-top": "70px",
  "--fab-bottom": "16px",
  "--fab-left": "16px",
  "--fab-right": "16px",
  "--fab-trigger-size": "56px",
  "--fab-trigger-border-radius": "50%",
  "--fab-trigger-inactive-icon-size": "26px",
  "--fab-trigger-active-icon-size": "22px",
  "--fab-actions-padding": "10px 0",
  "--fab-action-margin": "6px",
  "--fab-action-size": "40px",
  "--fab-action-border-radius": "50%",
  "--fab-transition-standard-easing": "cubic-bezier(0.4, 0, 0.2, 1)"
}, IE = {
  "--field-decorator-text-color": "#fff",
  "--field-decorator-blur-color": "rgb(255, 255, 255, .7)",
  "--field-decorator-error-color": "var(--color-danger)",
  "--field-decorator-focus-color": "var(--color-primary)",
  "--field-decorator-placeholder-size": "16px",
  "--field-decorator-icon-size": "20px",
  "--field-decorator-line-size": "1px",
  "--field-decorator-line-focus-size": "2px",
  "--field-decorator-line-border-radius": "4px",
  "--field-decorator-disabled-color": "var(--color-text-disabled)",
  "--field-decorator-standard-normal-margin-top": "22px",
  "--field-decorator-standard-normal-margin-bottom": "4px",
  "--field-decorator-standard-normal-icon-margin-top": "22px",
  "--field-decorator-standard-normal-icon-margin-bottom": "4px",
  "--field-decorator-standard-normal-non-hint-margin-top": "4px",
  "--field-decorator-standard-small-margin-top": "18px",
  "--field-decorator-standard-small-margin-bottom": "0",
  "--field-decorator-standard-small-icon-margin-top": "18px",
  "--field-decorator-standard-small-icon-margin-bottom": "4px",
  "--field-decorator-standard-small-non-hint-margin-top": "2px",
  "--field-decorator-outlined-normal-margin-top": "16px",
  "--field-decorator-outlined-normal-margin-bottom": "16px",
  "--field-decorator-outlined-normal-padding-left": "16px",
  "--field-decorator-outlined-normal-padding-right": "16px",
  "--field-decorator-outlined-normal-placeholder-space": "4px",
  "--field-decorator-outlined-normal-icon-margin-top": "16px",
  "--field-decorator-outlined-normal-icon-margin-bottom": "16px",
  "--field-decorator-outlined-small-margin-top": "8px",
  "--field-decorator-outlined-small-margin-bottom": "8px",
  "--field-decorator-outlined-small-padding-left": "12px",
  "--field-decorator-outlined-small-padding-right": "12px",
  "--field-decorator-outlined-small-placeholder-space": "2px",
  "--field-decorator-outlined-small-icon-margin-top": "8px",
  "--field-decorator-outlined-small-icon-margin-bottom": "8px",
  "--field-decorator-filled-background-color": "var(--color-surface-container-high)",
  "--field-decorator-filled-border-radius": "4px",
  "--field-decorator-filled-normal-placeholder-hint-top": "4px",
  "--field-decorator-filled-normal-margin-top": "26px",
  "--field-decorator-filled-normal-margin-bottom": "6px",
  "--field-decorator-filled-normal-hint-center-margin-top": "16px",
  "--field-decorator-filled-normal-hint-margin-top": "16px",
  "--field-decorator-filled-normal-non-hint-margin-top": "16px",
  "--field-decorator-filled-normal-non-hint-margin-bottom": "16px",
  "--field-decorator-filled-normal-padding-left": "16px",
  "--field-decorator-filled-normal-padding-right": "16px",
  "--field-decorator-filled-normal-placeholder-space": "4px",
  "--field-decorator-filled-normal-icon-margin-top": "16px",
  "--field-decorator-filled-normal-icon-margin-bottom": "16px",
  "--field-decorator-filled-small-placeholder-hint-top": "2px",
  "--field-decorator-filled-small-margin-top": "18px",
  "--field-decorator-filled-small-margin-bottom": "2px",
  "--field-decorator-filled-small-hint-center-margin-top": "10px",
  "--field-decorator-filled-small-hint-margin-top": "10px",
  "--field-decorator-filled-small-padding-left": "12px",
  "--field-decorator-filled-small-padding-right": "12px",
  "--field-decorator-filled-small-placeholder-space": "2px",
  "--field-decorator-filled-small-icon-margin-top": "10px",
  "--field-decorator-filled-small-icon-margin-bottom": "10px",
  "--field-decorator-filled-small-non-hint-margin-top": "10px",
  "--field-decorator-filled-small-non-hint-margin-bottom": "10px"
}, ME = {
  "--floating-panel-z-index": "999",
  "--floating-panel-border-top": "none",
  "--floating-panel-border-radius": "0",
  "--floating-panel-background": "var(--color-surface-container-high)",
  "--floating-panel-header-height": "30px",
  "--floating-panel-toolbar-width": "20px",
  "--floating-panel-toolbar-height": "3px",
  "--floating-panel-toolbar-border-radius": "10px",
  "--floating-panel-toolbar-background": "#ddd",
  "--floating-panel-transition-timing-function": "cubic-bezier(0.18, 0.89, 0.32, 1.28)"
}, AE = {
  "--form-details-error-message-color": "var(--color-danger)",
  "--form-details-extra-message-color": "#888",
  "--form-details-margin-top": "6px",
  "--form-details-font-size": "12px",
  "--form-details-message-margin-right": "4px"
}, NE = {
  "--hover-overlay-opacity": "var(--opacity-hover)",
  "--hover-overlay-focusing-opacity": "var(--opacity-focus)"
}, RE = { "--icon-size": "20px" }, VE = {
  "--image-preview-swipe-indicators-text-color": "#ddd",
  "--image-preview-swipe-indicators-padding": "16px 0",
  "--image-preview-zoom-container-background": "#000",
  "--image-preview-close-icon-top": "8px",
  "--image-preview-close-icon-right": "14px",
  "--image-preview-extra-top": "14px",
  "--image-preview-extra-left": "14px",
  "--image-preview-close-icon-size": "22px",
  "--image-preview-close-icon-color": "#fff"
}, LE = {
  "--index-bar-list-right": "0",
  "--index-bar-list-top": "50%",
  "--index-bar-list-left": "auto",
  "--index-bar-list-bottom": "auto",
  "--index-bar-list-transform": "translate(0, -50%)",
  "--index-bar-list-item-font-size": "var(--font-size-xs)",
  "--index-bar-list-item-color": "var(--color-primary)",
  "--index-bar-list-item-active-color": "var(--color-danger)",
  "--index-bar-list-item-height": "14px",
  "--index-bar-list-item-padding": "0 10px"
}, FE = {
  "--input-input-height": "24px",
  "--input-input-font-size": "16px",
  "--input-textarea-height": "auto"
}, HE = {
  "--link-default-color": "#fff",
  "--link-primary-color": "var(--color-primary)",
  "--link-danger-color": "var(--color-danger)",
  "--link-success-color": "var(--color-success)",
  "--link-warning-color": "var(--color-warning)",
  "--link-info-color": "var(--color-info)",
  "--link-disabled-color": "var(--color-text-disabled)",
  "--link-font-size": "var(--font-size-md)",
  "--link-focus-opacity": "0.8"
}, UE = {
  "--list-loading-height": "50px",
  "--list-finished-height": "50px",
  "--list-error-height": "50px",
  "--list-loading-color": "#888",
  "--list-finished-color": "#888",
  "--list-error-color": "#888",
  "--list-loading-font-size": "var(--font-size-md)",
  "--list-finished-font-size": "var(--font-size-md)",
  "--list-error-font-size": "var(--font-size-md)"
}, jE = {
  "--loading-color": "var(--color-primary)",
  "--loading-opacity": "0.38",
  "--loading-desc-margin": "8px 0 0",
  "--loading-desc-color": "var(--color-primary)"
}, YE = {
  "--loading-bar-color": "var(--color-primary)",
  "--loading-bar-error-color": "var(--color-danger)",
  "--loading-bar-height": "3px"
}, WE = {
  "--menu-background-color": "#272727",
  "--menu-border-radius": "2px",
  "--menu-large-border-radius": "8px"
}, KE = {
  "--menu-option-text-color": "#fff",
  "--menu-option-normal-height": "38px",
  "--menu-option-small-height": "30px",
  "--menu-option-mini-height": "24px",
  "--menu-option-large-height": "46px",
  "--menu-option-padding": "0 12px",
  "--menu-option-normal-font-size": "var(--font-size-md)",
  "--menu-option-small-font-size": "var(--font-size-sm)",
  "--menu-option-mini-font-size": "var(--font-size-xs)",
  "--menu-option-large-font-size": "var(--font-size-lg)",
  "--menu-option-selected-background": "var(--color-primary)",
  "--menu-option-disabled-color": "var(--color-text-disabled)"
}, qE = {
  "--menu-select-menu-background-color": "#272727",
  "--menu-select-menu-max-height": "278px",
  "--menu-select-menu-padding": "0",
  "--menu-select-menu-border-radius": "2px",
  "--menu-select-menu-large-border-radius": "8px"
}, XE = {
  "--option-text-color": "#fff",
  "--option-height": "38px",
  "--option-padding": "0 12px",
  "--option-font-size": "16px",
  "--option-selected-background": "var(--field-decorator-focus-color)",
  "--option-disabled-color": "var(--color-text-disabled)"
}, GE = {
  "--otp-input-gutter": "8px",
  "--otp-input-cell-height": "48px",
  "--otp-input-cell-max-width": "48px",
  "--otp-input-input-font-size": "20px"
}, ZE = { "--overlay-background-color": "rgba(0, 0, 0, 0.6)" }, JE = {
  "--pagination-text-color": "#fff",
  "--pagination-hover-bg-color": "rgba(255, 255, 255, .15)",
  "--pagination-item-background": "#303030",
  "--pagination-font-size": "var(--font-size-md)",
  "--pagination-active-color": "var(--color-on-primary)",
  "--pagination-active-bg-color": "var(--color-primary)",
  "--pagination-total-margin": "0 10px",
  "--pagination-total-line-height": "24px",
  "--pagination-item-width": "32px",
  "--pagination-item-height": "32px",
  "--pagination-item-margin": "0 6px",
  "--pagination-item-border-radius": "4px",
  "--pagination-item-simple-border-radius": "50%",
  "--pagination-input-width": "32px",
  "--pagination-disabled-color": "var(--color-text-disabled)",
  "--pagination-bg-disabled-color": "var(--color-disabled)",
  "--pagination-size-line-height": "24px",
  "--pagination-size-padding": "0 4px",
  "--pagination-quick-jumper-margin": "0 10px"
}, QE = {
  "--paper-background": "var(--color-surface-container-highest)",
  "--paper-outlined-background": "transparent",
  "--paper-filled-background": "var(--color-surface-container-highest)",
  "--paper-outline-color": "var(--color-outline)",
  "--paper-border-radius": "4px",
  "--paper-active-color": "var(--color-primary)",
  "--paper-active-opacity": "0.2"
}, xE = {
  "--picker-background": "#1e1e1e",
  "--picker-cancel-button-text-color": "#aaa",
  "--picker-title-text-color": "#fff",
  "--picker-option-text-color": "#fff",
  "--picker-mask-background-image": "linear-gradient(180deg, hsla(0, 0%, 12%, 0.9), hsla(0, 0%, 12%, 0.4)), linear-gradient(0deg, hsla(0, 0%, 12%, 0.9), hsla(0, 0%, 12%, 0.4))",
  "--picker-toolbar-height": "44px",
  "--picker-confirm-button-text-color": "var(--color-primary)",
  "--picker-picked-border": "1px solid var(--color-outline)",
  "--picker-title-font-size": "var(--font-size-lg)",
  "--picker-option-font-size": "var(--font-size-lg)",
  "--picker-toolbar-padding": "0 4px"
}, _E = {
  "--popup-content-background-color": "var(--color-surface-container-low)",
  "--popup-overlay-background-color": "rgba(0, 0, 0, 0.6)"
}, eD = {
  "--progress-label-color": "#fff",
  "--progress-font-size": "var(--font-size-sm)",
  "--progress-track-color": "#d8d8d8",
  "--progress-background": "var(--color-primary)",
  "--progress-default-color": "#f5f5f5",
  "--progress-primary-color": "var(--color-primary)",
  "--progress-danger-color": "var(--color-danger)",
  "--progress-success-color": "var(--color-success)",
  "--progress-warning-color": "var(--color-warning)",
  "--progress-info-color": "var(--color-info)",
  "--progress-linear-border-radius": "0px"
}, nD = {
  "--pull-refresh-background": "#303030",
  "--pull-refresh-size": "40px",
  "--pull-refresh-color": "var(--color-primary)",
  "--pull-refresh-success-color": "var(--color-success)",
  "--pull-refresh-icon-size": "25px"
}, rD = {
  "--radio-unchecked-color": "#fff",
  "--radio-text-color": "#fff",
  "--radio-checked-color": "var(--color-primary)",
  "--radio-disabled-color": "var(--color-text-disabled)",
  "--radio-error-color": "var(--color-danger)",
  "--radio-icon-size": "24px",
  "--radio-action-padding": "6px"
}, tD = {
  "--rail-navigation-width": "80px",
  "--rail-navigation-background": "var(--color-surface-container-high)",
  "--rail-navigation-border-color": "var(--color-outline)",
  "--rail-navigation-padding": "12px 0",
  "--rail-navigation-start-padding": "4px 0",
  "--rail-navigation-end-padding": "4px 0",
  "--rail-navigation-item-gap": "4px"
}, aD = {
  "--rail-navigation-item-height": "64px",
  "--rail-navigation-item-padding": "6px 4px",
  "--rail-navigation-item-indicator-width": "56px",
  "--rail-navigation-item-indicator-height": "32px",
  "--rail-navigation-item-indicator-hover-background": "transparent",
  "--rail-navigation-item-indicator-pressed-background": "transparent",
  "--rail-navigation-item-indicator-active-background": "transparent",
  "--rail-navigation-item-inactive-text-color": "var(--color-on-surface-variant)",
  "--rail-navigation-item-active-text-color": "var(--color-primary)",
  "--rail-navigation-item-disabled-opacity": "var(--opacity-disabled)",
  "--rail-navigation-item-icon-size": "24px",
  "--rail-navigation-item-label-font-size": "var(--font-size-sm)",
  "--rail-navigation-item-label-line-height": "1.5"
}, oD = {
  "--rate-color": "var(--color-text)",
  "--rate-size": "24px",
  "--rate-disabled-color": "var(--color-text-disabled)",
  "--rate-error-color": "var(--color-danger)",
  "--rate-action-padding": "4px",
  "--rate-primary-color": "var(--color-primary)"
}, iD = {
  "--result-background": "#303030",
  "--result-title-color": "#ffffff",
  "--result-description-color": "#aaaaaa",
  "--result-question-color": "#7f8e96",
  "--result-question-border-color": "rgba(151,194,216,0.3)",
  "--result-empty-color": "#adadad",
  "--result-empty-border-color": "rgba(232,229,229,0.3)",
  "--result-padding": "24px",
  "--result-border-radius": "3px",
  "--result-title-font-size": "32px",
  "--result-title-margin": "15px 0 0 0",
  "--result-image-size": "80px",
  "--result-title-font-weight": "500",
  "--result-description-margin": "10px 0 0 0",
  "--result-description-font-size": "14px",
  "--result-description-line-height": "1.6",
  "--result-info-color": "var(--color-info)",
  "--result-info-border-color": "rgba(0, 175, 239, 0.3)",
  "--result-success-color": "var(--color-success)",
  "--result-success-border-color": "rgba(0, 196, 143, 0.3)",
  "--result-error-color": "var(--color-danger)",
  "--result-error-border-color": "rgba(244, 67, 54, 0.3)",
  "--result-warning-color": "var(--color-warning)",
  "--result-warning-border-color": "rgba(255, 159, 0, 0.3)"
}, lD = {
  "--ripple-cubic-bezier": "cubic-bezier(0.68, 0.01, 0.62, 0.6)",
  "--ripple-color": "currentColor"
}, sD = {
  "--segmented-button-text-color": "var(--color-on-surface-variant)",
  "--segmented-button-checked-background": "hsla(var(--hsl-primary), 0.2)",
  "--segmented-button-checked-text-color": "var(--color-primary)",
  "--segmented-button-disabled-background": "var(--color-disabled)",
  "--segmented-button-disabled-color": "var(--color-text-disabled)",
  "--segmented-button-mini-padding": "0 8px",
  "--segmented-button-small-padding": "0 12px",
  "--segmented-button-normal-padding": "0 16px",
  "--segmented-button-large-padding": "0 22px",
  "--segmented-button-mini-height": "20px",
  "--segmented-button-small-height": "28px",
  "--segmented-button-normal-height": "36px",
  "--segmented-button-large-height": "44px",
  "--segmented-button-mini-font-size": "var(--font-size-xs)",
  "--segmented-button-small-font-size": "var(--font-size-sm)",
  "--segmented-button-normal-font-size": "var(--font-size-md)",
  "--segmented-button-large-font-size": "var(--font-size-lg)"
}, uD = {
  "--segmented-buttons-border-color": "var(--color-outline)",
  "--segmented-buttons-border-radius": "4px",
  "--segmented-buttons-border-width": "1px",
  "--segmented-buttons-error-border-color": "var(--color-danger)",
  "--segmented-buttons-error-color": "var(--color-danger)",
  "--segmented-buttons-error-checked-background": "hsla(var(--hsl-danger), 0.12)"
}, dD = {
  "--select-scroller-background": "#272727",
  "--select-scroller-padding": "6px 0",
  "--select-scroller-max-height": "278px",
  "--select-scroller-border-radius": "2px",
  "--select-scroller-large-border-radius": "8px",
  "--select-chips-margin": "-5px 0 0 0",
  "--select-chips-padding": "2px 0",
  "--select-chip-margin": "5px 5px 0 0",
  "--select-chip-background-color": "#555",
  "--select-arrow-size": "20px",
  "--select-standard-menu-margin": "calc(var(--field-decorator-placeholder-size) * 0.75 + 12px) 0 0 0",
  "--select-label-font-size": "16px",
  "--select-empty-text-color": "#aaaaaa",
  "--select-empty-height": "38px",
  "--select-empty-font-size": "14px"
}, cD = {
  "--shimmer-text-color": "var(--color-on-surface-variant)",
  "--shimmer-text-highlight-color": "#000",
  "--shimmer-text-duration": "1.4s",
  "--shimmer-text-angle": "100deg"
}, fD = {
  "--signature-background-color": "var(--color-surface-container-highest)",
  "--signature-stroke-color": "#fff",
  "--signature-height": "200px",
  "--signature-border-radius": "4px"
}, vD = {
  "--skeleton-card-background-color": "hsla(0,0%,100%,.12)",
  "--skeleton-animation-background": `linear-gradient(
        90deg,hsla(0,0%,100%,0),hsla(0,0%,100%,.05),hsla(0,0%,100%,0))
      `,
  "--skeleton-avatar-background-color": "hsla(0,0%,100%,.12)",
  "--skeleton-title-background-color": "hsla(0,0%,100%,.12)",
  "--skeleton-content-padding": "16px",
  "--skeleton-card-height": "160px",
  "--skeleton-card-border-radius": "4px",
  "--skeleton-card-margin-bottom": "16px",
  "--skeleton-avatar-size": "34px",
  "--skeleton-avatar-border-radius": "50%",
  "--skeleton-avatar-margin-right": "16px",
  "--skeleton-title-width": "50%",
  "--skeleton-title-border-radius": "10px",
  "--skeleton-row-height": "12px",
  "--skeleton-row-border-radius": "10px",
  "--skeleton-row-margin-top": "10px"
}, pD = {
  "--slider-error-color": "var(--color-danger)",
  "--slider-track-background": "#bdbdbd",
  "--slider-track-height": "2px",
  "--slider-track-border-radius": "0",
  "--slider-track-fill-border-radius": "0",
  "--slider-track-fill-background": "var(--color-primary)",
  "--slider-thumb-block-background": "var(--color-primary)",
  "--slider-thumb-ripple-background": "var(--color-primary)",
  "--slider-thumb-label-background": "var(--color-primary)",
  "--slider-thumb-label-font-size": "var(--font-size-sm)",
  "--slider-thumb-label-text-color": "var(--color-on-primary)",
  "--slider-thumb-size": "12px",
  "--slider-disabled-opacity": "var(--opacity-disabled)"
}, mD = {
  "--snackbar-width": "256px",
  "--snackbar-color": "rgba(255, 255, 255, 0.87)",
  "--snackbar-border-radius": "4px",
  "--snackbar-background": "#333",
  "--snackbar-font-size": "var(--font-size-md)",
  "--snackbar-margin": "6px 24px",
  "--snackbar-border-color": "currentColor",
  "--snackbar-success-background": "var(--color-success)",
  "--snackbar-info-background": "var(--color-info)",
  "--snackbar-error-background": "var(--color-danger)",
  "--snackbar-warning-background": "var(--color-warning)",
  "--snackbar-content-padding": "14px 16px",
  "--snackbar-action-margin": "0 8px",
  "--snackbar-vertical-action-margin": "0 8px 8px 0",
  "--snackbar-icon-margin": "0 8px"
}, gD = {
  "--space-size-mini-y": "4px",
  "--space-size-mini-x": "4px",
  "--space-size-small-y": "6px",
  "--space-size-small-x": "6px",
  "--space-size-normal-y": "8px",
  "--space-size-normal-x": "12px",
  "--space-size-large-y": "12px",
  "--space-size-large-x": "20px"
}, hD = {
  "--step-content-color": "rgba(255, 255, 255, .38)",
  "--step-content-active-color": "#fff",
  "--step-line-background": "#fff",
  "--step-tag-size": "20px",
  "--step-tag-background": "#9e9e9e",
  "--step-tag-font-size": "var(--font-size-md)",
  "--step-tag-color": "var(--color-on-primary)",
  "--step-tag-active-color": "var(--color-primary)",
  "--step-tag-margin": "4px 0",
  "--step-tag-icon-size": "var(--font-size-lg)",
  "--step-content-font-size": "var(--font-size-md)",
  "--step-line-gap": "8px",
  "--step-vertical-tag-margin": "0 4px",
  "--step-vertical-min-height": "50px"
}, bD = {
  "--swipe-indicator-color": "#fff",
  "--swipe-indicators-offset": "10px",
  "--swipe-indicator-offset": "4px",
  "--swipe-navigation-z-index": "9",
  "--swipe-navigation-button-width": "36px",
  "--swipe-navigation-button-height": "36px",
  "--swipe-navigation-button-border-radius": "50%",
  "--swipe-navigation-icon-size": "20px",
  "--swipe-navigation-prev-left": "8px",
  "--swipe-navigation-next-right": "8px",
  "--swipe-navigation-prev-top": "8px",
  "--swipe-navigation-next-bottom": "8px"
}, yD = {
  "--switch-track-background": "#727272",
  "--switch-handle-background": "#727272",
  "--switch-track-active-background": "var(--color-primary)",
  "--switch-track-error-background": "var(--color-danger)",
  "--switch-ripple-color": "var(--color-primary)",
  "--switch-handle-color": "var(--color-on-primary)",
  "--switch-handle-active-color": "var(--color-on-primary)",
  "--switch-handle-active-background": "var(--color-primary)",
  "--switch-handle-error-background": "var(--color-danger)",
  "--switch-disabled-opacity": "var(--opacity-disabled)",
  "--switch-variant-width": "52px",
  "--switch-variant-height": "32px",
  "--switch-variant-track-background": "var(--color-surface-container-highest)",
  "--switch-variant-handle-width": "24px",
  "--switch-variant-handle-height": "24px",
  "--switch-variant-track-border-color": "rgb(255, 255, 255, .7)",
  "--switch-variant-handle-background": "rgb(255, 255, 255, .7)",
  "--switch-variant-handle-color": "var(--color-primary)",
  "--switch-variant-handle-active-color": "var(--color-primary)",
  "--switch-variant-handle-active-background": "var(--color-on-primary)",
  "--switch-width": "40px",
  "--switch-height": "24px",
  "--switch-track-width": "38px",
  "--switch-track-height": "14.4px",
  "--switch-track-border-radius": "calc(20px * 2 / 3)",
  "--switch-handle-width": "20px",
  "--switch-handle-height": "20px",
  "--switch-ripple-size": "40px",
  "--switch-ripple-left": "-10px",
  "--switch-ripple-active-left": "10px",
  "--switch-loading-size": "16px",
  "--switch-variant-ripple-left": "-4px",
  "--switch-variant-ripple-active-left": "16px"
}, wD = {
  "--tab-inactive-color": "rgba(255, 255, 255, .65)",
  "--tab-padding": "12px",
  "--tab-active-color": "var(--color-primary)",
  "--tab-disabled-color": "var(--color-text-disabled)",
  "--tab-font-size": "var(--font-size-md)",
  "--tab-font-weight": "400",
  "--tab-active-font-size": "var(--font-size-md)",
  "--tab-active-font-weight": "400"
}, kD = {
  "--table-background": "#303030",
  "--table-surface-low-background": "#2a2a2a",
  "--table-plain-row-hover-background": "hsla(var(--hsl-on-surface), 0.08)",
  "--table-surface-low-row-hover-background": "#2a2a2a",
  "--table-thead-th-text-color": "rgba(255, 255, 255, 0.6)",
  "--table-thead-th-text-align": "left",
  "--table-tbody-td-text-color": "#fff",
  "--table-tbody-tr-hover-background": "#3a3a3a",
  "--table-border-radius": "2px",
  "--table-border": "thin solid var(--color-outline)",
  "--table-thead-border-bottom": "thin solid var(--color-outline)",
  "--table-thead-th-font-size": "14px",
  "--table-thead-th-font-weight": "500",
  "--table-thead-tr-border-bottom": "thin solid var(--color-outline)",
  "--table-tbody-tr-border-bottom": "thin solid var(--color-outline)",
  "--table-tbody-td-font-size": "14px",
  "--table-tbody-td-text-align": "left",
  "--table-row-height": "46px",
  "--table-row-padding": "8px 16px",
  "--table-footer-border-top": "thin solid var(--color-outline)"
}, $D = {
  "--tabs-background": "#1e1e1e",
  "--tabs-item-horizontal-height": "44px",
  "--tabs-item-vertical-height": "66px",
  "--tabs-radius": "2px",
  "--tabs-padding": "12px",
  "--tabs-indicator-size": "2px",
  "--tabs-indicator-border-radius": "0",
  "--tabs-indicator-background": "var(--color-primary)",
  "--tabs-indicator-inner-size": "100%",
  "--tabs-short-indicator-size": "3px",
  "--tabs-short-indicator-inner-size": "32px",
  "--tabs-short-indicator-border-radius": "3px"
}, CD = {
  "--time-picker-clock-container-background": "#545454",
  "--time-picker-body-background": "#303030",
  "--time-picker-clock-item-disable-color": "#fff",
  "--time-picker-clock-item-disable-background": "#aaaaaa",
  "--time-picker-clock-item-text-color": "#fff",
  "--time-picker-border-radius": "4px",
  "--time-picker-font-size": "var(--font-size-md)",
  "--time-picker-min-width": "290px",
  "--time-picker-title-height": "105px",
  "--time-picker-title-padding": "16px",
  "--time-picker-title-margin-bottom": "8px",
  "--time-picker-title-color": "#fff",
  "--time-picker-title-background": "var(--color-primary)",
  "--time-picker-title-hint-color": "#fff",
  "--time-picker-title-hint-font-size": "14px",
  "--time-picker-title-inactive-opacity": "0.6",
  "--time-picker-title-time-font-size": "50px",
  "--time-picker-title-time-margin": "0 5px",
  "--time-picker-title-time-border-radius": "0",
  "--time-picker-title-time-padding": "0",
  "--time-picker-title-time-background": "transparent",
  "--time-picker-title-time-active-background": "transparent",
  "--time-picker-title-ampm-button-active-background": "transparent",
  "--time-picker-title-ampm-margin-left": "10px",
  "--time-picker-title-ampm-border-radius": "0",
  "--time-picker-title-ampm-border": "none",
  "--time-picker-title-ampm-button-padding": "2px",
  "--time-picker-clock-left": "27px",
  "--time-picker-clock-right": "27px",
  "--time-picker-clock-top": "27px",
  "--time-picker-clock-bottom": "27px",
  "--time-picker-clock-container-width": "256px",
  "--time-picker-clock-container-height": "256px",
  "--time-picker-clock-hand-height": "calc(50% - 4px)",
  "--time-picker-clock-hand-width": "2px",
  "--time-picker-clock-hand-bottom": "50%",
  "--time-picker-clock-hand-left": "calc(50% - 1px)",
  "--time-picker-clock-hand-background": "var(--color-primary)",
  "--time-picker-clock-hand-border-color": "var(--color-primary)",
  "--time-picker-clock-hand-before-width": "10px",
  "--time-picker-clock-hand-before-height": "10px",
  "--time-picker-clock-hand-before-border-width": "2px",
  "--time-picker-clock-hand-after-width": "4px",
  "--time-picker-clock-hand-after-height": "4px",
  "--time-picker-clock-item-height": "32px",
  "--time-picker-clock-item-width": "32px",
  "--time-picker-clock-item-active-background": "var(--color-primary)",
  "--time-picker-clock-item-active-color": "var(--color-on-primary)",
  "--time-picker-inner-left": "36px",
  "--time-picker-inner-right": "36px",
  "--time-picker-inner-top": "36px",
  "--time-picker-inner-bottom": "36px",
  "--time-picker-body-height": "288px",
  "--time-picker-actions-padding": "0 8px 12px 8px",
  "--time-picker-title-time-container-justify-content": "flex-end"
}, SD = {
  "--tooltip-opacity": "0.9",
  "--tooltip-border-radius": "4px",
  "--tooltip-font-size": "14px",
  "--tooltip-padding": "8px 16px",
  "--tooltip-offset": "10px",
  "--tooltip-default-color": "#616161",
  "--tooltip-primary-color": "var(--color-primary)",
  "--tooltip-info-color": "var(--color-info)",
  "--tooltip-success-color": "var(--color-success)",
  "--tooltip-warning-color": "var(--color-warning)",
  "--tooltip-danger-color": "var(--color-danger)",
  "--tooltip-default-text-color": "#fff",
  "--tooltip-primary-text-color": "var(--color-on-primary)",
  "--tooltip-info-text-color": "var(--color-on-info)",
  "--tooltip-success-text-color": "var(--color-on-success)",
  "--tooltip-warning-text-color": "var(--color-on-warning)",
  "--tooltip-danger-text-color": "var(--color-on-danger)"
}, PD = {
  "--tree-menu-background": "var(--color-surface-container-high)",
  "--tree-menu-border-color": "var(--color-outline)",
  "--tree-menu-item-text-color": "var(--color-text)",
  "--tree-menu-padding": "8px 0",
  "--tree-menu-item-gap": "0px",
  "--tree-menu-item-height": "40px",
  "--tree-menu-item-padding": "0 16px",
  "--tree-menu-item-border-radius": "0",
  "--tree-menu-item-indent": "16px",
  "--tree-menu-item-icon-size": "22px",
  "--tree-menu-item-icon-margin-right": "24px",
  "--tree-menu-item-label-font-size": "var(--font-size-md)",
  "--tree-menu-item-label-line-height": "1.5",
  "--tree-menu-group-label-height": "32px",
  "--tree-menu-group-label-padding": "0 16px",
  "--tree-menu-group-label-color": "var(--color-on-surface-variant)",
  "--tree-menu-group-label-font-size": "var(--font-size-sm)",
  "--tree-menu-divider-margin": "8px 0",
  "--tree-menu-divider-color": "rgba(255, 255, 255, 0.12)",
  "--tree-menu-item-hover-background": "rgba(255, 255, 255, var(--opacity-hover))",
  "--tree-menu-item-pressed-background": "rgba(255, 255, 255, 0.2)",
  "--tree-menu-item-active-background": "hsla(var(--hsl-primary), 0.1)",
  "--tree-menu-item-active-text-color": "var(--color-primary)",
  "--tree-menu-item-disabled-opacity": "var(--opacity-disabled)",
  "--tree-menu-item-indicator-border-radius": "0",
  "--tree-menu-item-indicator-active-transition-duration": "0ms",
  "--tree-menu-expand-icon-color": "var(--color-on-surface-variant)",
  "--tree-menu-expand-icon-size": "20px"
}, OD = {
  "--uploader-action-background": "#303030",
  "--uploader-action-icon-color": "#fff",
  "--uploader-file-name-background": "#303030",
  "--uploader-file-name-color": "#aaa",
  "--uploader-file-cover-background": "#303030",
  "--uploader-outlined-background": "transparent",
  "--uploader-filled-background": "var(--color-surface-container-highest)",
  "--uploader-outline-color": "var(--color-outline)",
  "--uploader-action-icon-size": "24px",
  "--uploader-action-margin": "0 10px 10px 0",
  "--uploader-file-size": "80px",
  "--uploader-file-margin": "0 10px 10px 0",
  "--uploader-file-name-font-size": "12px",
  "--uploader-file-name-padding": "10px",
  "--uploader-file-text-align": "center",
  "--uploader-file-border-radius": "0",
  "--uploader-file-close-background": "rgba(0, 0, 0, 0.3)",
  "--uploader-file-close-size": "24px",
  "--uploader-file-close-icon-font-size": "14px",
  "--uploader-file-close-icon-color": "#fff",
  "--uploader-file-cover-fit": "cover",
  "--uploader-preview-video-width": "100vw",
  "--uploader-preview-video-height": "100vw",
  "--uploader-file-indicator-height": "4px",
  "--uploader-file-indicator-normal-color": "var(--color-disabled)",
  "--uploader-file-indicator-success-color": "var(--color-success)",
  "--uploader-file-indicator-error-color": "var(--color-danger)",
  "--uploader-file-progress-color": "var(--color-primary)",
  "--uploader-disabled-color": "var(--color-disabled)",
  "--uploader-disabled-text-color": "var(--color-text-disabled)",
  "--uploader-loading-background": "linear-gradient(90deg, hsla(0, 0%, 100%, 0), hsla(0, 0%, 100%, 0.3), hsla(0, 0%, 100%, 0))"
}, zD = { "--watermark-content-color": "#ffffff" }, TD = Object.defineProperty, Vv = Object.getOwnPropertySymbols, ED = Object.prototype.hasOwnProperty, DD = Object.prototype.propertyIsEnumerable, Lv = (e, n, r) => n in e ? TD(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, Se = (e, n) => {
  for (var r in n || (n = {})) ED.call(n, r) && Lv(e, r, n[r]);
  if (Vv)
    for (var r of Vv(n)) DD.call(n, r) && Lv(e, r, n[r]);
  return e;
}, BD = Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se(Se({
  "--color-scheme": "dark",
  "--font-size-xs": "10px",
  "--font-size-sm": "12px",
  "--font-size-md": "14px",
  "--font-size-lg": "16px",
  "--icon-size-xs": "16px",
  "--icon-size-sm": "18px",
  "--icon-size-md": "20px",
  "--icon-size-lg": "22px",
  "--hsl-body": "0, 0%, 12%",
  "--color-body": "hsla(var(--hsl-body), 1)",
  "--hsl-text": "0, 0%, 100%",
  "--color-text": "hsla(var(--hsl-text), 1)",
  "--hsl-primary": "224, 99%, 64%",
  "--color-primary": "hsla(var(--hsl-primary), 1)",
  "--hsl-info": "197, 87%, 50%",
  "--color-info": "hsla(var(--hsl-info), 1)",
  "--hsl-success": "162, 85%, 42%",
  "--color-success": "hsla(var(--hsl-success), 1)",
  "--hsl-warning": "32, 100%, 50%",
  "--color-warning": "hsla(var(--hsl-warning), 1)",
  "--hsl-danger": "1, 83%, 63%",
  "--color-danger": "hsla(var(--hsl-danger), 1)",
  "--hsl-on-primary": "0, 0%, 100%",
  "--color-on-primary": "hsla(var(--hsl-on-primary), 1)",
  "--hsl-on-info": "0, 0%, 100%",
  "--color-on-info": "hsla(var(--hsl-on-info), 1)",
  "--hsl-on-success": "0, 0%, 100%",
  "--color-on-success": "hsla(var(--hsl-on-success), 1)",
  "--hsl-on-warning": "0, 0%, 100%",
  "--color-on-warning": "hsla(var(--hsl-on-warning), 1)",
  "--hsl-on-danger": "0, 0%, 100%",
  "--color-on-danger": "hsla(var(--hsl-on-danger), 1)",
  "--hsl-primary-container": "224, 99%, 64%",
  "--color-primary-container": "hsla(var(--hsl-primary-container), 1)",
  "--hsl-info-container": "197, 87%, 50%",
  "--color-info-container": "hsla(var(--hsl-info-container), 1)",
  "--hsl-success-container": "162, 85%, 42%",
  "--color-success-container": "hsla(var(--hsl-success-container), 1)",
  "--hsl-warning-container": "32, 100%, 50%",
  "--color-warning-container": "hsla(var(--hsl-warning-container), 1)",
  "--hsl-danger-container": "1, 83%, 63%",
  "--color-danger-container": "hsla(var(--hsl-danger-container), 1)",
  "--hsl-on-primary-container": "0, 0%, 100%",
  "--color-on-primary-container": "hsla(var(--hsl-on-primary-container), 1)",
  "--hsl-on-info-container": "0, 0%, 100%",
  "--color-on-info-container": "hsla(var(--hsl-on-info-container), 1)",
  "--hsl-on-success-container": "0, 0%, 100%",
  "--color-on-success-container": "hsla(var(--hsl-on-success-container), 1)",
  "--hsl-on-warning-container": "0, 0%, 100%",
  "--color-on-warning-container": "hsla(var(--hsl-on-warning-container), 1)",
  "--hsl-on-danger-container": "0, 0%, 100%",
  "--color-on-danger-container": "hsla(var(--hsl-on-danger-container), 1)",
  "--hsl-disabled": "0, 0%, 25%",
  "--color-disabled": "hsla(var(--hsl-disabled), 1)",
  "--hsl-text-disabled": "0, 0%, 46%",
  "--color-text-disabled": "hsla(var(--hsl-text-disabled), 1)",
  "--hsl-surface-container": "0, 0%, 12%",
  "--color-surface-container": "hsla(var(--hsl-surface-container), 1)",
  "--hsl-surface-container-low": "0, 0%, 12%",
  "--color-surface-container-low": "hsla(var(--hsl-surface-container-low), 1)",
  "--hsl-surface-container-high": "0, 0%, 15%",
  "--color-surface-container-high": "hsla(var(--hsl-surface-container-high), 1)",
  "--hsl-surface-container-highest": "0, 0%, 19%",
  "--color-surface-container-highest": "hsla(var(--hsl-surface-container-highest), 1)",
  "--hsl-inverse-surface": "0, 0%, 100%",
  "--color-inverse-surface": "hsla(var(--hsl-inverse-surface), 1)",
  "--hsl-outline": "0, 0%, 100%",
  "--color-outline": "hsla(var(--hsl-outline), 0.2)",
  "--hsl-on-surface-variant": "0, 0%, 100%",
  "--color-on-surface-variant": "hsla(var(--hsl-on-surface-variant), 1)",
  "--opacity-disabled": "0.6",
  "--opacity-hover": "0.15",
  "--opacity-focus": "0.2",
  "--cubic-bezier": "cubic-bezier(0.25, 0.8, 0.5, 1)",
  "--shadow-key-umbra-opacity": "rgba(0, 0, 0, 0.2)",
  "--shadow-key-penumbra-opacity": "rgba(0, 0, 0, 0.14)",
  "--shadow-key-ambient-opacity": "rgba(0, 0, 0, 0.12)"
}, hE), sE), yE), bE), CD), zE), TE), vD), $D), wD), _E), EE), lE), kE), vE), OD), CE), nD), yD), hD), JE), kD), IE), rD), wE), sD), uD), DE), xE), uE), mE), WE), iD), gE), dE), HE), eD), XE), zD), qE), KE), cE), fE), pE), SE), PE), OE), tD), aD), BE), ME), AE), NE), RE), VE), LE), FE), GE), UE), jE), YE), ZE), QE), oD), lD), pD), mD), gD), bD), SD), PD), dD), $E), cD), fD), ID = {
  "--action-sheet-background": "var(--color-surface-container-high)",
  "--action-sheet-title-color": "var(--color-on-surface-variant)",
  "--action-sheet-action-item-color": "var(--color-inverse-surface)",
  "--action-sheet-border-radius": "0px",
  "--action-sheet-border-top": "none",
  "--action-sheet-title-padding": "10px 16px",
  "--action-sheet-title-font-size": "14px",
  "--action-sheet-action-item-height": "48px",
  "--action-sheet-action-item-padding": "0 18px",
  "--action-sheet-action-item-disabled-color": "var(--color-text-disabled)",
  "--action-sheet-icon-margin": "0 20px 0 0",
  "--action-sheet-icon-size": "24px"
}, MD = {
  "--alert-padding": "16px",
  "--alert-border-radius": "4px",
  "--alert-icon-size": "22px",
  "--alert-icon-margin": "1px 12px 0 0",
  "--alert-close-icon-size": "22px",
  "--alert-close-icon-margin": "1px 0 0 12px",
  "--alert-standard-info-text-color": "var(--color-on-info)",
  "--alert-standard-danger-text-color": "var(--color-on-danger)",
  "--alert-standard-success-text-color": "var(--color-on-success)",
  "--alert-standard-warning-text-color": "var(--color-on-warning)",
  "--alert-danger-background": "var(--color-danger)",
  "--alert-success-background": "var(--color-success)",
  "--alert-warning-background": "var(--color-warning)",
  "--alert-info-background": "var(--color-info)",
  "--alert-tonal-danger-background": "hsla(var(--hsl-danger), 0.12)",
  "--alert-tonal-success-background": "hsla(var(--hsl-success), 0.12)",
  "--alert-tonal-warning-background": "hsla(var(--hsl-warning), 0.12)",
  "--alert-tonal-info-background": "hsla(var(--hsl-info), 0.12)",
  "--alert-tonal-danger-text-color": "var(--color-danger)",
  "--alert-tonal-success-text-color": "var(--color-success)",
  "--alert-tonal-warning-text-color": "var(--color-warning)",
  "--alert-tonal-info-text-color": "var(--color-info)",
  "--alert-message-font-size": "14px",
  "--alert-title-font-size": "16px",
  "--alert-title-font-weight": "500",
  "--alert-message-margin-top": "4px",
  "--alert-message-line-height": "1.5",
  "--alert-title-line-height": "1.5"
}, AD = {
  "--app-bar-color": "#211F26",
  "--app-bar-surface-color": "var(--color-surface-container)",
  "--app-bar-surface-text-color": "var(--color-inverse-surface)",
  "--app-bar-surface-border-bottom": "thin solid var(--color-outline)",
  "--app-bar-text-color": "var(--color-inverse-surface)",
  "--app-bar-title-padding": "0 12px",
  "--app-bar-title-font-size": "var(--font-size-lg)",
  "--app-bar-height": "54px",
  "--app-bar-left-gap": "6px",
  "--app-bar-right-gap": "6px",
  "--app-bar-border-radius": "4px",
  "--app-bar-font-size": "var(--font-size-lg)",
  "--app-bar-border-bottom": "thin solid var(--color-outline)"
}, ND = {
  "--avatar-text-color": "#000",
  "--avatar-background-color": "var(--color-primary)",
  "--avatar-border-radius": "4px",
  "--avatar-mini-size": "28px",
  "--avatar-small-size": "36px",
  "--avatar-normal-size": "48px",
  "--avatar-large-size": "64px",
  "--avatar-border": "2px solid #fff",
  "--avatar-hover-transform": "scale(1.1)"
}, RD = { "--avatar-group-offset": "-10px" }, VD = {
  "--back-top-button-border-radius": "12px",
  "--back-top-right": "40px",
  "--back-top-bottom": "40px",
  "--back-top-button-size": "40px"
}, LD = {
  "--badge-default-color": "#3B383E",
  "--badge-default-text-color": "#fff",
  "--badge-content-padding": "2px 6px",
  "--badge-content-border": "none",
  "--badge-content-border-radius": "100px",
  "--badge-content-font-size": "12px",
  "--badge-icon-size": "12px",
  "--badge-primary-color": "var(--color-primary)",
  "--badge-danger-color": "var(--color-danger)",
  "--badge-success-color": "var(--color-success)",
  "--badge-warning-color": "var(--color-warning)",
  "--badge-info-color": "var(--color-info)",
  "--badge-primary-text-color": "var(--color-on-primary)",
  "--badge-danger-text-color": "var(--color-on-danger)",
  "--badge-success-text-color": "var(--color-on-success)",
  "--badge-warning-text-color": "var(--color-on-warning)",
  "--badge-info-text-color": "var(--color-on-info)",
  "--badge-dot-width": "8px",
  "--badge-dot-height": "8px"
}, FD = {
  "--bottom-navigation-background-color": "var(--color-surface-container)",
  "--bottom-navigation-height": "50px",
  "--bottom-navigation-variant-height": "66px",
  "--bottom-navigation-z-index": "1",
  "--bottom-navigation-border-color": "var(--color-outline)",
  "--bottom-navigation-fab-offset": "4px",
  "--bottom-navigation-fab-border-radius": "50%"
}, HD = {
  "--bottom-navigation-item-active-background-color": "#4A4458",
  "--bottom-navigation-item-inactive-color": "var(--color-on-surface-variant)",
  "--bottom-navigation-item-variant-active-background-color": "var(--color-info-container)",
  "--bottom-navigation-item-variant-active-color": "var(--color-on-info-container)",
  "--bottom-navigation-fab-border-radius": "12px",
  "--bottom-navigation-item-font-size": "var(--font-size-sm)",
  "--bottom-navigation-item-active-color": "var(--color-primary)",
  "--bottom-navigation-item-line-height": "1",
  "--bottom-navigation-item-icon-size": "22px",
  "--bottom-navigation-item-icon-margin-bottom": "5px",
  "--bottom-navigation-item-variant-icon-margin-bottom": "6px",
  "--bottom-navigation-item-variant-icon-container-height": "30px",
  "--bottom-navigation-item-variant-icon-container-border-radius": "100px",
  "--bottom-navigation-item-variant-icon-container-max-width": "58px"
}, UD = {
  "--breadcrumb-inactive-color": "var(--color-on-surface-variant)",
  "--breadcrumb-active-color": "var(--color-primary)",
  "--breadcrumb-separator-margin": "0 10px",
  "--breadcrumb-separator-font-size": "14px"
}, jD = {
  "--button-default-color": "#3B383E",
  "--button-default-filled-color": "#3B383E",
  "--button-default-text-color": "var(--color-primary)",
  "--button-default-icon-color": "var(--color-on-surface-variant)",
  "--button-default-icon-container-color": "var(--color-surface-container-highest)",
  "--button-border-radius": "100px",
  "--button-primary-text-color": "var(--color-on-primary)",
  "--button-danger-text-color": "var(--color-on-danger)",
  "--button-success-text-color": "var(--color-on-success)",
  "--button-warning-text-color": "var(--color-on-warning)",
  "--button-info-text-color": "var(--color-on-info)",
  "--button-primary-color": "var(--color-primary)",
  "--button-danger-color": "var(--color-danger)",
  "--button-success-color": "var(--color-success)",
  "--button-warning-color": "var(--color-warning)",
  "--button-info-color": "var(--color-info)",
  "--button-primary-icon-color": "var(--color-on-primary-container)",
  "--button-danger-icon-color": "var(--color-on-danger-container)",
  "--button-success-icon-color": "var(--color-on-success-container)",
  "--button-warning-icon-color": "var(--color-on-warning-container)",
  "--button-info-icon-color": "var(--color-on-info-container)",
  "--button-primary-icon-container-color": "var(--color-primary-container)",
  "--button-danger-icon-container-color": "var(--color-danger-container)",
  "--button-success-icon-container-color": "var(--color-success-container)",
  "--button-warning-icon-container-color": "var(--color-warning-container)",
  "--button-info-icon-container-color": "var(--color-info-container)",
  "--button-disabled-color": "var(--color-disabled)",
  "--button-disabled-text-color": "var(--color-text-disabled)",
  "--button-mini-padding": "0 8px",
  "--button-small-padding": "0 12px",
  "--button-normal-padding": "0 16px",
  "--button-large-padding": "0 22px",
  "--button-round-padding": "6px",
  "--button-fab-size": "56px",
  "--button-fab-border-radius": "16px",
  "--button-mini-height": "20px",
  "--button-small-height": "28px",
  "--button-normal-height": "36px",
  "--button-large-height": "44px",
  "--button-mini-font-size": "var(--font-size-xs)",
  "--button-small-font-size": "var(--font-size-sm)",
  "--button-normal-font-size": "var(--font-size-md)",
  "--button-large-font-size": "var(--font-size-lg)"
}, YD = {
  "--card-border-radius": "12px",
  "--card-background": "var(--color-surface-container-highest)",
  "--card-surface-low-background": "#1c1b1d",
  "--card-outlined-background": "transparent",
  "--card-filled-background": "var(--color-surface-container-highest)",
  "--card-image-height": "188px",
  "--card-title-color": "var(--color-inverse-surface)",
  "--card-title-font-size": "16px",
  "--card-title-padding": "0 16px",
  "--card-title-margin": "16px 0 0 0",
  "--card-content-padding": "0 16px",
  "--card-content-margin": "16px 0 0 0",
  "--card-content-color": "var(--color-on-surface-variant)",
  "--card-content-font-size": "14px",
  "--card-content-row-margin": "16px 0 0 0",
  "--card-subtitle-color": "var(--color-on-surface-variant)",
  "--card-subtitle-padding": "0 16px",
  "--card-subtitle-margin": "4px 0 0 0",
  "--card-description-margin": "32px 0 0 0",
  "--card-description-padding": "0 16px",
  "--card-description-color": "var(--color-on-surface-variant)",
  "--card-padding": "0 0 16px 0",
  "--card-footer-margin": "32px 0 0 0",
  "--card-title-row-margin": "16px 0 0 0",
  "--card-subtitle-row-margin": "4px 0 0 0",
  "--card-footer-padding": "0 16px",
  "--card-close-button-size": "56px",
  "--card-close-button-primary-color": "var(--color-primary-container)",
  "--card-close-button-text-color": "var(--color-on-primary-container)",
  "--card-close-button-border-radius": "12px",
  "--card-outline-color": "var(--color-outline)",
  "--card-image-width": "100%",
  "--card-row-image-width": "140px",
  "--card-row-height": "140px",
  "--card-subtitle-font-size": "14px",
  "--card-description-font-size": "14px",
  "--card-footer-right": "13px",
  "--card-footer-bottom": "9px",
  "--card-line-height": "22px",
  "--card-row-line-height": "1.5",
  "--card-floating-buttons-bottom": "16px",
  "--card-floating-buttons-right": "16px",
  "--card-floating-buttons-color": "#fff",
  "--card-close-button-icon-size": "24px"
}, WD = {
  "--cell-description-color": "var(--color-on-surface-variant)",
  "--cell-color": "var(--color-text)",
  "--cell-font-size": "var(--font-size-md)",
  "--cell-title-line-height": "1.5",
  "--cell-description-font-size": "var(--font-size-sm)",
  "--cell-description-line-height": "1.5",
  "--cell-description-margin-top": "4px",
  "--cell-padding": "10px 12px",
  "--cell-min-height": "40px",
  "--cell-border-color": "var(--color-outline)",
  "--cell-border-left": "12px",
  "--cell-border-right": "12px",
  "--cell-icon-right": "8px",
  "--cell-extra-left": "8px"
}, KD = {
  "--checkbox-unchecked-color": "var(--color-on-surface-variant)",
  "--checkbox-text-color": "var(--color-on-surface-variant)",
  "--checkbox-checked-color": "var(--color-primary)",
  "--checkbox-disabled-color": "var(--color-text-disabled)",
  "--checkbox-error-color": "var(--color-danger)",
  "--checkbox-action-padding": "6px",
  "--checkbox-icon-size": "24px"
}, qD = {
  "--chip-round-radius": "8px",
  "--chip-default-color": "var(--color-surface-container-highest)",
  "--chip-default-text-color": "var(--color-on-surface-variant)",
  "--chip-primary-text-color": "var(--color-on-primary-container)",
  "--chip-danger-text-color": "var(--color-on-danger-container)",
  "--chip-success-text-color": "var(--color-on-success-container)",
  "--chip-warning-text-color": "var(--color-on-warning-container)",
  "--chip-info-text-color": "var(--color-on-info-container)",
  "--chip-primary-color": "var(--color-primary-container)",
  "--chip-danger-color": "var(--color-danger-container)",
  "--chip-success-color": "var(--color-success-container)",
  "--chip-warning-color": "var(--color-warning-container)",
  "--chip-info-color": "var(--color-info-container)",
  "--chip-primary-plain-color": "var(--color-primary)",
  "--chip-danger-plain-color": "var(--color-danger)",
  "--chip-success-plain-color": "var(--color-success)",
  "--chip-warning-plain-color": "var(--color-warning)",
  "--chip-info-plain-color": "var(--color-info)",
  "--chip-border-radius": "2px",
  "--chip-normal-height": "32px",
  "--chip-large-height": "40px",
  "--chip-small-height": "24px",
  "--chip-mini-height": "16px",
  "--chip-normal-padding": "0 10px",
  "--chip-large-padding": "0 17px",
  "--chip-small-padding": "0 6px",
  "--chip-mini-padding": "0 4px",
  "--chip-text-normal-margin": "0 5px",
  "--chip-text-large-margin": "0 5px",
  "--chip-text-small-margin": "0 3px",
  "--chip-text-mini-margin": "0 2px",
  "--chip-mini-font-size": "var(--font-size-xs)",
  "--chip-small-font-size": "var(--font-size-sm)",
  "--chip-normal-font-size": "var(--font-size-md)",
  "--chip-large-font-size": "var(--font-size-lg)"
}, XD = {
  "--code-font-size": "14px",
  "--code-line-height": "1.7"
}, GD = {
  "--collapse-background": "var(--color-surface-container-highest)",
  "--collapse-text-color": "var(--color-inverse-surface)",
  "--collapse-header-font-size": "var(--font-size-lg)",
  "--collapse-header-padding": "10px 12px",
  "--collapse-content-font-size": "var(--font-size-md)",
  "--collapse-content-padding": "0 12px 10px",
  "--collapse-item-margin-top": "16px",
  "--collapse-disable-color": "#bdbdbd",
  "--collapse-border-top": "thin solid var(--color-outline)"
}, ZD = {
  "--countdown-text-color": "var(--color-text)",
  "--countdown-text-font-size": "var(--font-size-lg)"
}, JD = {
  "--counter-font-color": "#3B383E",
  "--counter-button-text-color": "#3B383E",
  "--counter-padding": "0 4px",
  "--counter-background": "var(--color-primary)",
  "--counter-input-width": "28px",
  "--counter-input-margin": "0 4px",
  "--counter-input-font-size": "14px",
  "--counter-button-size": "28px",
  "--counter-button-icon-size": "100%",
  "--counter-disabled-color": "var(--color-disabled)",
  "--counter-disabled-opacity": "var(--opacity-disabled)",
  "--counter-error-color": "var(--color-danger)"
}, QD = {
  "--data-table-background": "var(--color-surface-container-highest)",
  "--data-table-surface-low-background": "#1c1b1d",
  "--data-table-header-cell-background": "var(--color-surface-container-highest)",
  "--data-table-header-cell-text-color": "rgba(255, 255, 255, 0.6)",
  "--data-table-body-cell-text-color": "#fff",
  "--data-table-border-color": "var(--color-outline)",
  "--data-table-row-hover-background": "var(--color-surface-container-high)",
  "--data-table-surface-low-row-hover-background": "var(--color-surface-container-highest)",
  "--data-table-plain-row-hover-background": "hsla(var(--hsl-on-surface), 0.08)",
  "--data-table-sort-trigger-color": "hsla(var(--hsl-on-surface), 0.5)",
  "--data-table-sort-trigger-active-color": "var(--color-primary)",
  "--data-table-sort-trigger-hover-background": "hsla(var(--hsl-primary), 0.12)",
  "--data-table-empty-text-color": "var(--color-text-disabled)",
  "--data-table-resize-trigger-color": "hsla(var(--hsl-on-surface-variant), 0.36)",
  "--data-table-fixed-shadow-color": "rgba(0, 0, 0, 0.14)",
  "--data-table-border-radius": "2px",
  "--data-table-cell-normal-padding": "8px 16px",
  "--data-table-cell-small-padding": "4px 16px",
  "--data-table-cell-large-padding": "11px 16px",
  "--data-table-selection-cell-normal-padding": "8px 8px",
  "--data-table-selection-cell-small-padding": "4px 8px",
  "--data-table-selection-cell-large-padding": "11px 8px",
  "--data-table-expand-cell-normal-padding": "8px 8px",
  "--data-table-expand-cell-small-padding": "4px 8px",
  "--data-table-expand-cell-large-padding": "11px 8px",
  "--data-table-cell-font-size": "14px",
  "--data-table-header-font-size": "14px",
  "--data-table-header-font-weight": "500",
  "--data-table-row-height": "46px",
  "--data-table-row-small-height": "40px",
  "--data-table-row-large-height": "52px",
  "--data-table-footer-padding": "12px 16px",
  "--data-table-empty-padding": "48px 16px"
}, xD = {
  "--date-input-picker-width": "320px",
  "--date-input-time-select-separator-color": "var(--color-on-surface-variant)",
  "--date-input-time-select-border-color": "var(--color-outline)",
  "--date-input-time-select-active-color": "var(--color-primary)"
}, _D = {
  "--date-picker-title-background": "var(--color-surface-container-high)",
  "--date-picker-title-color": "var(--color-inverse-surface)",
  "--date-picker-title-hint-color": "var(--color-on-surface-variant)",
  "--date-picker-body-background-color": "var(--color-surface-container-high)",
  "--date-picker-main-color": "var(--color-inverse-surface)",
  "--date-picker-border-radius": "20px",
  "--date-picker-title-padding": "20px 20px 16px",
  "--date-picker-actions-padding": "10px 20px 20px",
  "--day-picker-head-item-color": "var(--color-inverse-surface)",
  "--day-picker-adjacent-item-color": "hsla(var(--hsl-on-surface-variant), 0.72)",
  "--day-picker-disabled-item-color": "var(--color-text-disabled)",
  "--date-picker-header-arrow-filter": "opacity(1)",
  "--date-picker-header-padding": "0 0 16px",
  "--date-picker-header-padding-top-no-title": "20px",
  "--date-picker-body-height": "304px",
  "--date-picker-body-padding-horizontal": "12px",
  "--date-picker-body-padding": "0 var(--date-picker-body-padding-horizontal) 16px",
  "--date-picker-header-color": "var(--color-on-surface-variant)",
  "--date-picker-font-size": "var(--font-size-md)",
  "--date-picker-min-width": "290px",
  "--date-picker-title-hint-font-size": "var(--font-size-md)",
  "--date-picker-title-height": "105px",
  "--date-picker-title-date-height": "48px",
  "--date-picker-title-date-font-size": "34px",
  "--date-picker-title-date-font-weight": "500",
  "--date-picker-title-date-range-font-size": "20px",
  "--date-picker-title-date-justify-content": "normal",
  "--month-picker-padding": "0 12px",
  "--month-picker-item-width": "32%",
  "--month-picker-item-height": "46px",
  "--month-picker-item-button-max-width": "140px",
  "--month-picker-item-button-font-weight": "normal",
  "--year-picker-padding": "0 12px",
  "--year-picker-item-width": "32%",
  "--year-picker-item-height": "46px",
  "--year-picker-item-button-max-width": "140px",
  "--year-picker-item-button-font-weight": "normal",
  "--day-picker-content-item-width": "14.28%",
  "--day-picker-content-item-min-height": "21px",
  "--day-picker-content-item-font-size": "var(--font-size-md)",
  "--day-picker-content-item-padding": "2px 0",
  "--day-picker-content-item-button-width": "32px",
  "--day-picker-content-item-button-height": "32px",
  "--day-picker-content-item-button-font-size": "var(--font-size-md)",
  "--day-picker-head-item-font-size": "var(--font-size-md)",
  "--day-picker-head-item-padding": "8px 0",
  "--day-picker-head-item-font-weight": "normal"
}, eB = {
  "--dialog-width": "312px",
  "--dialog-background": "var(--color-surface-container-high)",
  "--dialog-title-color": "var(--color-inverse-surface)",
  "--dialog-message-color": "var(--color-on-surface-variant)",
  "--dialog-border-radius": "28px",
  "--dialog-title-padding": "24px 24px 0",
  "--dialog-message-padding": "16px 24px 24px",
  "--dialog-actions-padding": "0 24px 24px",
  "--dialog-title-font-size": "20px",
  "--dialog-button-margin-left": "8px",
  "--dialog-message-line-height": "24px",
  "--dialog-message-font-size": "var(--font-size-md)",
  "--dialog-confirm-button-color": "var(--color-primary)",
  "--dialog-cancel-button-color": "var(--color-primary)"
}, nB = {
  "--divider-text-color": "#aaa",
  "--divider-color": "var(--color-outline)",
  "--divider-text-margin": "8px 0",
  "--divider-text-padding": "0 8px",
  "--divider-inset": "72px"
}, rB = {
  "--fab-trigger-border-radius": "16px",
  "--fab-action-size": "40px",
  "--fab-action-border-radius": "12px",
  "--fab-top": "70px",
  "--fab-bottom": "16px",
  "--fab-left": "16px",
  "--fab-right": "16px",
  "--fab-trigger-size": "56px",
  "--fab-trigger-inactive-icon-size": "26px",
  "--fab-trigger-active-icon-size": "22px",
  "--fab-actions-padding": "10px 0",
  "--fab-action-margin": "6px",
  "--fab-transition-standard-easing": "cubic-bezier(0.4, 0, 0.2, 1)"
}, tB = {
  "--field-decorator-text-color": "var(--color-inverse-surface)",
  "--field-decorator-blur-color": "var(--color-on-surface-variant)",
  "--field-decorator-error-color": "var(--color-danger)",
  "--field-decorator-focus-color": "var(--color-primary)",
  "--field-decorator-placeholder-size": "16px",
  "--field-decorator-icon-size": "20px",
  "--field-decorator-line-size": "1px",
  "--field-decorator-line-focus-size": "2px",
  "--field-decorator-line-border-radius": "4px",
  "--field-decorator-disabled-color": "var(--color-text-disabled)",
  "--field-decorator-standard-normal-margin-top": "22px",
  "--field-decorator-standard-normal-margin-bottom": "4px",
  "--field-decorator-standard-normal-icon-margin-top": "22px",
  "--field-decorator-standard-normal-icon-margin-bottom": "4px",
  "--field-decorator-standard-normal-non-hint-margin-top": "4px",
  "--field-decorator-standard-small-margin-top": "18px",
  "--field-decorator-standard-small-margin-bottom": "0",
  "--field-decorator-standard-small-icon-margin-top": "18px",
  "--field-decorator-standard-small-icon-margin-bottom": "4px",
  "--field-decorator-standard-small-non-hint-margin-top": "2px",
  "--field-decorator-outlined-normal-margin-top": "16px",
  "--field-decorator-outlined-normal-margin-bottom": "16px",
  "--field-decorator-outlined-normal-padding-left": "16px",
  "--field-decorator-outlined-normal-padding-right": "16px",
  "--field-decorator-outlined-normal-placeholder-space": "4px",
  "--field-decorator-outlined-normal-icon-margin-top": "16px",
  "--field-decorator-outlined-normal-icon-margin-bottom": "16px",
  "--field-decorator-outlined-small-margin-top": "8px",
  "--field-decorator-outlined-small-margin-bottom": "8px",
  "--field-decorator-outlined-small-padding-left": "12px",
  "--field-decorator-outlined-small-padding-right": "12px",
  "--field-decorator-outlined-small-placeholder-space": "2px",
  "--field-decorator-outlined-small-icon-margin-top": "8px",
  "--field-decorator-outlined-small-icon-margin-bottom": "8px",
  "--field-decorator-filled-background-color": "var(--color-surface-container-high)",
  "--field-decorator-filled-border-radius": "4px",
  "--field-decorator-filled-normal-placeholder-hint-top": "4px",
  "--field-decorator-filled-normal-margin-top": "26px",
  "--field-decorator-filled-normal-margin-bottom": "6px",
  "--field-decorator-filled-normal-hint-center-margin-top": "16px",
  "--field-decorator-filled-normal-hint-margin-top": "16px",
  "--field-decorator-filled-normal-non-hint-margin-top": "16px",
  "--field-decorator-filled-normal-non-hint-margin-bottom": "16px",
  "--field-decorator-filled-normal-padding-left": "16px",
  "--field-decorator-filled-normal-padding-right": "16px",
  "--field-decorator-filled-normal-placeholder-space": "4px",
  "--field-decorator-filled-normal-icon-margin-top": "16px",
  "--field-decorator-filled-normal-icon-margin-bottom": "16px",
  "--field-decorator-filled-small-placeholder-hint-top": "2px",
  "--field-decorator-filled-small-margin-top": "18px",
  "--field-decorator-filled-small-margin-bottom": "2px",
  "--field-decorator-filled-small-hint-center-margin-top": "10px",
  "--field-decorator-filled-small-hint-margin-top": "10px",
  "--field-decorator-filled-small-padding-left": "12px",
  "--field-decorator-filled-small-padding-right": "12px",
  "--field-decorator-filled-small-placeholder-space": "2px",
  "--field-decorator-filled-small-icon-margin-top": "10px",
  "--field-decorator-filled-small-icon-margin-bottom": "10px",
  "--field-decorator-filled-small-non-hint-margin-top": "10px",
  "--field-decorator-filled-small-non-hint-margin-bottom": "10px"
}, aB = {
  "--floating-panel-background": "var(--color-surface-container-low)",
  "--floating-panel-toolbar-background": "#938F99",
  "--floating-panel-toolbar-width": "32px",
  "--floating-panel-toolbar-height": "4px",
  "--floating-panel-header-height": "36px",
  "--floating-panel-z-index": "999",
  "--floating-panel-border-top": "none",
  "--floating-panel-border-radius": "0",
  "--floating-panel-toolbar-border-radius": "10px",
  "--floating-panel-transition-timing-function": "cubic-bezier(0.18, 0.89, 0.32, 1.28)"
}, oB = {
  "--form-details-error-message-color": "var(--color-danger)",
  "--form-details-extra-message-color": "#888",
  "--form-details-margin-top": "6px",
  "--form-details-font-size": "12px",
  "--form-details-message-margin-right": "4px"
}, iB = {
  "--hover-overlay-opacity": "var(--opacity-hover)",
  "--hover-overlay-focusing-opacity": "var(--opacity-focus)"
}, lB = { "--icon-size": "20px" }, sB = {
  "--image-preview-swipe-indicators-text-color": "#ddd",
  "--image-preview-swipe-indicators-padding": "16px 0",
  "--image-preview-zoom-container-background": "#000",
  "--image-preview-close-icon-top": "8px",
  "--image-preview-close-icon-right": "14px",
  "--image-preview-extra-top": "14px",
  "--image-preview-extra-left": "14px",
  "--image-preview-close-icon-size": "22px",
  "--image-preview-close-icon-color": "#fff"
}, uB = {
  "--index-bar-list-right": "0",
  "--index-bar-list-top": "50%",
  "--index-bar-list-left": "auto",
  "--index-bar-list-bottom": "auto",
  "--index-bar-list-transform": "translate(0, -50%)",
  "--index-bar-list-item-font-size": "var(--font-size-xs)",
  "--index-bar-list-item-color": "var(--color-primary)",
  "--index-bar-list-item-active-color": "var(--color-danger)",
  "--index-bar-list-item-height": "14px",
  "--index-bar-list-item-padding": "0 10px"
}, dB = {
  "--input-input-height": "24px",
  "--input-input-font-size": "16px",
  "--input-textarea-height": "auto"
}, cB = {
  "--link-default-color": "#fff",
  "--link-primary-color": "var(--color-primary)",
  "--link-danger-color": "var(--color-danger)",
  "--link-success-color": "var(--color-success)",
  "--link-warning-color": "var(--color-warning)",
  "--link-info-color": "var(--color-info)",
  "--link-disabled-color": "var(--color-text-disabled)",
  "--link-font-size": "var(--font-size-md)",
  "--link-focus-opacity": "0.8"
}, fB = {
  "--list-loading-height": "50px",
  "--list-finished-height": "50px",
  "--list-error-height": "50px",
  "--list-loading-color": "#888",
  "--list-finished-color": "#888",
  "--list-error-color": "#888",
  "--list-loading-font-size": "var(--font-size-md)",
  "--list-finished-font-size": "var(--font-size-md)",
  "--list-error-font-size": "var(--font-size-md)"
}, vB = {
  "--loading-color": "var(--color-primary)",
  "--loading-opacity": "0.38",
  "--loading-desc-margin": "8px 0 0",
  "--loading-desc-color": "var(--color-primary)"
}, pB = {
  "--loading-bar-color": "var(--color-primary)",
  "--loading-bar-error-color": "var(--color-danger)",
  "--loading-bar-height": "3px"
}, mB = {
  "--menu-background-color": "var(--color-surface-container)",
  "--menu-border-radius": "4px",
  "--menu-large-border-radius": "16px"
}, gB = {
  "--menu-option-text-color": "var(--color-inverse-surface)",
  "--menu-option-normal-height": "38px",
  "--menu-option-small-height": "30px",
  "--menu-option-mini-height": "24px",
  "--menu-option-large-height": "46px",
  "--menu-option-padding": "0 12px",
  "--menu-option-normal-font-size": "var(--font-size-md)",
  "--menu-option-small-font-size": "var(--font-size-sm)",
  "--menu-option-mini-font-size": "var(--font-size-xs)",
  "--menu-option-large-font-size": "var(--font-size-lg)",
  "--menu-option-selected-background": "var(--color-primary)",
  "--menu-option-disabled-color": "var(--color-text-disabled)"
}, hB = {
  "--menu-select-menu-background-color": "var(--color-surface-container)",
  "--menu-select-menu-border-radius": "4px",
  "--menu-select-menu-large-border-radius": "16px",
  "--menu-select-menu-max-height": "278px",
  "--menu-select-menu-padding": "0"
}, bB = {
  "--option-text-color": "var(--color-inverse-surface)",
  "--option-height": "38px",
  "--option-padding": "0 12px",
  "--option-font-size": "16px",
  "--option-selected-background": "var(--field-decorator-focus-color)",
  "--option-disabled-color": "var(--color-text-disabled)"
}, yB = {
  "--otp-input-gutter": "8px",
  "--otp-input-cell-height": "48px",
  "--otp-input-cell-max-width": "48px",
  "--otp-input-input-font-size": "20px"
}, wB = { "--overlay-background-color": "rgba(0, 0, 0, 0.6)" }, kB = {
  "--pagination-text-color": "#fff",
  "--pagination-item-background": "var(--color-surface-container)",
  "--pagination-font-size": "var(--font-size-md)",
  "--pagination-active-color": "var(--color-on-primary)",
  "--pagination-active-bg-color": "var(--color-primary)",
  "--pagination-hover-bg-color": "rgba(85, 85, 85, 0.15)",
  "--pagination-total-margin": "0 10px",
  "--pagination-total-line-height": "24px",
  "--pagination-item-width": "32px",
  "--pagination-item-height": "32px",
  "--pagination-item-margin": "0 6px",
  "--pagination-item-border-radius": "4px",
  "--pagination-item-simple-border-radius": "50%",
  "--pagination-input-width": "32px",
  "--pagination-disabled-color": "var(--color-text-disabled)",
  "--pagination-bg-disabled-color": "var(--color-disabled)",
  "--pagination-size-line-height": "24px",
  "--pagination-size-padding": "0 4px",
  "--pagination-quick-jumper-margin": "0 10px"
}, $B = {
  "--paper-background": "var(--color-surface-container-highest)",
  "--paper-surface-low-background": "#1c1b1d",
  "--paper-outlined-background": "transparent",
  "--paper-filled-background": "var(--color-surface-container-highest)",
  "--paper-outline-color": "var(--color-outline)",
  "--paper-border-radius": "12px",
  "--paper-active-color": "var(--color-primary)",
  "--paper-active-opacity": "0.2"
}, CB = {
  "--picker-background": "var(--color-body)",
  "--picker-cancel-button-text-color": "var(--color-primary)",
  "--picker-title-text-color": "#fff",
  "--picker-option-text-color": "#fff",
  "--picker-mask-background-image": "linear-gradient(180deg, rgba(20, 18, 24, 0.9), rgba(20, 18, 24, 0.4)), linear-gradient(0deg, rgba(20, 18, 24, 0.9), rgba(20, 18, 24, 0.4))",
  "--picker-toolbar-height": "44px",
  "--picker-confirm-button-text-color": "var(--color-primary)",
  "--picker-picked-border": "1px solid var(--color-outline)",
  "--picker-title-font-size": "var(--font-size-lg)",
  "--picker-option-font-size": "var(--font-size-lg)",
  "--picker-toolbar-padding": "0 4px"
}, SB = {
  "--popup-content-background-color": "var(--color-surface-container-high)",
  "--popup-overlay-background-color": "rgba(0, 0, 0, 0.6)"
}, PB = {
  "--progress-label-color": "#fff",
  "--progress-font-size": "var(--font-size-sm)",
  "--progress-track-color": "#d8d8d8",
  "--progress-background": "var(--color-primary)",
  "--progress-default-color": "#f5f5f5",
  "--progress-primary-color": "var(--color-primary)",
  "--progress-danger-color": "var(--color-danger)",
  "--progress-success-color": "var(--color-success)",
  "--progress-warning-color": "var(--color-warning)",
  "--progress-info-color": "var(--color-info)",
  "--progress-linear-border-radius": "0px"
}, OB = {
  "--pull-refresh-background": "var(--color-surface-container-highest)",
  "--pull-refresh-size": "40px",
  "--pull-refresh-color": "var(--color-primary)",
  "--pull-refresh-success-color": "var(--color-success)",
  "--pull-refresh-icon-size": "25px"
}, zB = {
  "--radio-unchecked-color": "var(--color-on-surface-variant)",
  "--radio-text-color": "var(--color-on-surface-variant)",
  "--radio-checked-color": "var(--color-primary)",
  "--radio-disabled-color": "var(--color-text-disabled)",
  "--radio-error-color": "var(--color-danger)",
  "--radio-icon-size": "24px",
  "--radio-action-padding": "6px"
}, TB = {
  "--rail-navigation-width": "80px",
  "--rail-navigation-background": "var(--color-surface-container)",
  "--rail-navigation-border-color": "var(--color-outline)",
  "--rail-navigation-padding": "12px 0",
  "--rail-navigation-start-padding": "4px 0",
  "--rail-navigation-end-padding": "4px 0",
  "--rail-navigation-item-gap": "4px"
}, EB = {
  "--rail-navigation-item-height": "64px",
  "--rail-navigation-item-padding": "6px 4px",
  "--rail-navigation-item-indicator-width": "56px",
  "--rail-navigation-item-indicator-height": "32px",
  "--rail-navigation-item-indicator-hover-background": "rgba(255, 255, 255, 0.08)",
  "--rail-navigation-item-indicator-pressed-background": "rgba(255, 255, 255, 0.12)",
  "--rail-navigation-item-indicator-active-background": "var(--color-info-container)",
  "--rail-navigation-item-inactive-text-color": "var(--color-on-surface-variant)",
  "--rail-navigation-item-active-text-color": "var(--color-on-info-container)",
  "--rail-navigation-item-disabled-opacity": "var(--opacity-disabled)",
  "--rail-navigation-item-icon-size": "24px",
  "--rail-navigation-item-label-font-size": "var(--font-size-sm)",
  "--rail-navigation-item-label-line-height": "1.5"
}, DB = {
  "--rate-color": "var(--color-on-surface-variant)",
  "--rate-size": "24px",
  "--rate-disabled-color": "var(--color-text-disabled)",
  "--rate-error-color": "var(--color-danger)",
  "--rate-action-padding": "4px",
  "--rate-primary-color": "var(--color-primary)"
}, BB = {
  "--result-background": "var(--color-surface-container-highest)",
  "--result-border-radius": "12px",
  "--result-title-color": "var(--color-inverse-surface)",
  "--result-description-color": "var(--color-on-surface-variant)",
  "--result-question-color": "#7f8e96",
  "--result-question-border-color": "rgba(151,194,216,0.3)",
  "--result-empty-color": "#adadad",
  "--result-empty-border-color": "rgba(232,229,229,0.3)",
  "--result-info-border-color": "rgba(204, 194, 220, 0.3)",
  "--result-success-border-color": "rgba(186, 207, 131, 0.3)",
  "--result-error-border-color": "rgba(242, 184, 181, 0.3)",
  "--result-warning-border-color": "rgba(239, 184, 200, 0.3)",
  "--result-padding": "24px",
  "--result-title-font-size": "32px",
  "--result-title-margin": "15px 0 0 0",
  "--result-image-size": "80px",
  "--result-title-font-weight": "500",
  "--result-description-margin": "10px 0 0 0",
  "--result-description-font-size": "14px",
  "--result-description-line-height": "1.6",
  "--result-info-color": "var(--color-info)",
  "--result-success-color": "var(--color-success)",
  "--result-error-color": "var(--color-danger)",
  "--result-warning-color": "var(--color-warning)"
}, IB = {
  "--ripple-cubic-bezier": "cubic-bezier(0.68, 0.01, 0.62, 0.6)",
  "--ripple-color": "currentColor"
}, MB = {
  "--segmented-button-text-color": "var(--color-on-surface-variant)",
  "--segmented-button-checked-background": "var(--color-info-container)",
  "--segmented-button-checked-text-color": "var(--color-on-info-container)",
  "--segmented-button-disabled-background": "var(--color-info-container)",
  "--segmented-button-disabled-color": "var(--color-text-disabled)",
  "--segmented-button-mini-padding": "0 8px",
  "--segmented-button-small-padding": "0 12px",
  "--segmented-button-normal-padding": "0 16px",
  "--segmented-button-large-padding": "0 22px",
  "--segmented-button-mini-height": "20px",
  "--segmented-button-small-height": "28px",
  "--segmented-button-normal-height": "36px",
  "--segmented-button-large-height": "44px",
  "--segmented-button-mini-font-size": "var(--font-size-xs)",
  "--segmented-button-small-font-size": "var(--font-size-sm)",
  "--segmented-button-normal-font-size": "var(--font-size-md)",
  "--segmented-button-large-font-size": "var(--font-size-lg)"
}, AB = {
  "--segmented-buttons-border-color": "#938F99",
  "--segmented-buttons-border-radius": "100px",
  "--segmented-buttons-border-width": "1px",
  "--segmented-buttons-error-border-color": "var(--color-danger)",
  "--segmented-buttons-error-color": "var(--color-danger)",
  "--segmented-buttons-error-checked-background": "hsla(var(--hsl-danger), 0.12)"
}, NB = {
  "--select-scroller-background": "var(--color-surface-container)",
  "--select-scroller-border-radius": "4px",
  "--select-scroller-large-border-radius": "16px",
  "--select-scroller-padding": "6px 0",
  "--select-scroller-max-height": "278px",
  "--select-chips-margin": "-5px 0 0 0",
  "--select-chips-padding": "2px 0",
  "--select-chip-margin": "5px 5px 0 0",
  "--select-chip-background-color": "var(--color-surface-container-highest)",
  "--select-arrow-size": "20px",
  "--select-standard-menu-margin": "calc(var(--field-decorator-placeholder-size) * 0.75 + 12px) 0 0 0",
  "--select-label-font-size": "16px",
  "--select-empty-text-color": "var(--color-on-surface-variant)",
  "--select-empty-height": "38px",
  "--select-empty-font-size": "14px"
}, RB = {
  "--shimmer-text-color": "var(--color-on-surface-variant)",
  "--shimmer-text-highlight-color": "#000",
  "--shimmer-text-duration": "1.4s",
  "--shimmer-text-angle": "100deg"
}, VB = {
  "--signature-background-color": "var(--color-surface-container-highest)",
  "--signature-stroke-color": "var(--color-inverse-surface)",
  "--signature-height": "200px",
  "--signature-border-radius": "12px"
}, LB = {
  "--skeleton-card-background-color": "hsla(0,0%,100%,.12)",
  "--skeleton-animation-background": `linear-gradient(
        90deg,hsla(0,0%,100%,0),hsla(0,0%,100%,.05),hsla(0,0%,100%,0))
      `,
  "--skeleton-avatar-background-color": "hsla(0,0%,100%,.12)",
  "--skeleton-title-background-color": "hsla(0,0%,100%,.12)",
  "--skeleton-content-padding": "16px",
  "--skeleton-card-height": "160px",
  "--skeleton-card-border-radius": "4px",
  "--skeleton-card-margin-bottom": "16px",
  "--skeleton-avatar-size": "34px",
  "--skeleton-avatar-border-radius": "50%",
  "--skeleton-avatar-margin-right": "16px",
  "--skeleton-title-width": "50%",
  "--skeleton-title-border-radius": "10px",
  "--skeleton-row-height": "12px",
  "--skeleton-row-border-radius": "10px",
  "--skeleton-row-margin-top": "10px"
}, FB = {
  "--slider-thumb-size": "16px",
  "--slider-track-height": "4px",
  "--slider-track-background": "var(--color-surface-container-highest)",
  "--slider-track-fill-border-radius": "4px",
  "--slider-track-border-radius": "4px",
  "--slider-error-color": "var(--color-danger)",
  "--slider-track-fill-background": "var(--color-primary)",
  "--slider-thumb-block-background": "var(--color-primary)",
  "--slider-thumb-ripple-background": "var(--color-primary)",
  "--slider-thumb-label-background": "var(--color-primary)",
  "--slider-thumb-label-font-size": "var(--font-size-sm)",
  "--slider-thumb-label-text-color": "var(--color-on-primary)",
  "--slider-disabled-opacity": "var(--opacity-disabled)"
}, HB = {
  "--snackbar-color": "#322F35",
  "--snackbar-background": "var(--color-inverse-surface)",
  "--snackbar-width": "256px",
  "--snackbar-border-radius": "4px",
  "--snackbar-font-size": "var(--font-size-md)",
  "--snackbar-margin": "6px 24px",
  "--snackbar-border-color": "currentColor",
  "--snackbar-success-background": "var(--color-success)",
  "--snackbar-info-background": "var(--color-info)",
  "--snackbar-error-background": "var(--color-danger)",
  "--snackbar-warning-background": "var(--color-warning)",
  "--snackbar-content-padding": "14px 16px",
  "--snackbar-action-margin": "0 8px",
  "--snackbar-vertical-action-margin": "0 8px 8px 0",
  "--snackbar-icon-margin": "0 8px"
}, UB = {
  "--space-size-mini-y": "4px",
  "--space-size-mini-x": "4px",
  "--space-size-small-y": "6px",
  "--space-size-small-x": "6px",
  "--space-size-normal-y": "8px",
  "--space-size-normal-x": "12px",
  "--space-size-large-y": "12px",
  "--space-size-large-x": "20px"
}, jB = {
  "--step-content-color": "rgba(255, 255, 255, .38)",
  "--step-content-active-color": "#fff",
  "--step-line-background": "#fff",
  "--step-tag-size": "20px",
  "--step-tag-background": "#9e9e9e",
  "--step-tag-font-size": "var(--font-size-md)",
  "--step-tag-color": "var(--color-on-primary)",
  "--step-tag-active-color": "var(--color-primary)",
  "--step-tag-margin": "4px 0",
  "--step-tag-icon-size": "var(--font-size-lg)",
  "--step-content-font-size": "var(--font-size-md)",
  "--step-line-gap": "8px",
  "--step-vertical-tag-margin": "0 4px",
  "--step-vertical-min-height": "50px"
}, YB = {
  "--swipe-indicator-color": "#fff",
  "--swipe-indicators-offset": "10px",
  "--swipe-indicator-offset": "4px",
  "--swipe-navigation-z-index": "9",
  "--swipe-navigation-button-width": "36px",
  "--swipe-navigation-button-height": "36px",
  "--swipe-navigation-button-border-radius": "50%",
  "--swipe-navigation-icon-size": "20px",
  "--swipe-navigation-prev-left": "8px",
  "--swipe-navigation-next-right": "8px",
  "--swipe-navigation-prev-top": "8px",
  "--swipe-navigation-next-bottom": "8px"
}, WB = {
  "--switch-track-background": "#727272",
  "--switch-handle-background": "#727272",
  "--switch-track-active-background": "var(--color-primary)",
  "--switch-track-error-background": "var(--color-danger)",
  "--switch-ripple-color": "var(--color-primary)",
  "--switch-handle-color": "var(--color-primary)",
  "--switch-handle-active-color": "var(--color-on-primary)",
  "--switch-handle-active-background": "var(--color-primary)",
  "--switch-handle-error-background": "var(--color-danger)",
  "--switch-disabled-opacity": "var(--opacity-disabled)",
  "--switch-variant-width": "52px",
  "--switch-variant-height": "32px",
  "--switch-variant-track-background": "var(--color-surface-container-highest)",
  "--switch-variant-handle-width": "24px",
  "--switch-variant-handle-height": "24px",
  "--switch-variant-track-border-color": "#938F99",
  "--switch-variant-handle-color": "var(--color-on-primary)",
  "--switch-variant-handle-active-color": "var(--color-primary)",
  "--switch-variant-handle-background": "#938F99",
  "--switch-variant-handle-active-background": "var(--color-on-primary)",
  "--switch-width": "40px",
  "--switch-height": "24px",
  "--switch-track-width": "38px",
  "--switch-track-height": "14.4px",
  "--switch-track-border-radius": "calc(20px * 2 / 3)",
  "--switch-handle-width": "20px",
  "--switch-handle-height": "20px",
  "--switch-ripple-size": "40px",
  "--switch-ripple-left": "-10px",
  "--switch-ripple-active-left": "10px",
  "--switch-loading-size": "16px",
  "--switch-variant-ripple-left": "-4px",
  "--switch-variant-ripple-active-left": "16px"
}, KB = {
  "--tab-inactive-color": "var(--color-on-surface-variant)",
  "--tab-padding": "12px",
  "--tab-active-color": "var(--color-primary)",
  "--tab-disabled-color": "var(--color-text-disabled)",
  "--tab-font-size": "var(--font-size-md)",
  "--tab-font-weight": "400",
  "--tab-active-font-size": "var(--font-size-md)",
  "--tab-active-font-weight": "400"
}, qB = {
  "--table-background": "var(--color-surface-container-highest)",
  "--table-surface-low-background": "#1c1b1d",
  "--table-plain-row-hover-background": "hsla(var(--hsl-on-surface), 0.08)",
  "--table-surface-low-row-hover-background": "#1c1b1d",
  "--table-thead-th-text-color": "rgba(255, 255, 255, 0.6)",
  "--table-thead-th-text-align": "left",
  "--table-tbody-td-text-color": "#fff",
  "--table-tbody-tr-hover-background": "var(--color-surface-container-high)",
  "--table-border-radius": "2px",
  "--table-border": "thin solid var(--color-outline)",
  "--table-thead-border-bottom": "thin solid var(--color-outline)",
  "--table-thead-th-font-size": "14px",
  "--table-thead-th-font-weight": "500",
  "--table-thead-tr-border-bottom": "thin solid var(--color-outline)",
  "--table-tbody-tr-border-bottom": "thin solid var(--color-outline)",
  "--table-tbody-td-font-size": "14px",
  "--table-tbody-td-text-align": "left",
  "--table-row-height": "46px",
  "--table-row-padding": "8px 16px",
  "--table-footer-border-top": "thin solid var(--color-outline)"
}, XB = {
  "--tabs-background": "var(--color-body)",
  "--tabs-item-horizontal-height": "44px",
  "--tabs-item-vertical-height": "66px",
  "--tabs-radius": "2px",
  "--tabs-padding": "12px",
  "--tabs-indicator-size": "2px",
  "--tabs-indicator-border-radius": "0",
  "--tabs-indicator-background": "var(--color-primary)",
  "--tabs-indicator-inner-size": "100%",
  "--tabs-short-indicator-size": "3px",
  "--tabs-short-indicator-inner-size": "32px",
  "--tabs-short-indicator-border-radius": "3px"
}, GB = {
  "--time-picker-title-color": "var(--color-inverse-surface)",
  "--time-picker-clock-container-background": "var(--color-surface-container-highest)",
  "--time-picker-title-hint-color": "var(--color-on-surface-variant)",
  "--time-picker-title-background": "var(--color-surface-container-high)",
  "--time-picker-body-background": "var(--color-surface-container-high)",
  "--time-picker-clock-item-disable-color": "#888",
  "--time-picker-clock-item-disable-background": "#ccc",
  "--time-picker-clock-item-text-color": "var(--color-inverse-surface)",
  "--time-picker-border-radius": "20px",
  "--time-picker-title-padding": "20px 20px 16px",
  "--time-picker-actions-padding": "20px",
  "--time-picker-title-margin-bottom": "20px",
  "--time-picker-title-time-font-size": "40px",
  "--time-picker-title-ampm-border-radius": "8px",
  "--time-picker-title-time-padding": "8px 12px",
  "--time-picker-title-time-border-radius": "8px",
  "--time-picker-title-ampm-border": "thin solid #938F99",
  "--time-picker-title-ampm-button-padding": "8px",
  "--time-picker-title-time-background": "var(--color-surface-container-highest)",
  "--time-picker-title-inactive-opacity": "1",
  "--time-picker-title-time-active-background": "var(--color-primary-container)",
  "--time-picker-title-ampm-button-active-background": "var(--color-warning-container)",
  "--time-picker-font-size": "var(--font-size-md)",
  "--time-picker-min-width": "290px",
  "--time-picker-title-height": "105px",
  "--time-picker-title-hint-font-size": "14px",
  "--time-picker-title-time-margin": "0 5px",
  "--time-picker-title-ampm-margin-left": "10px",
  "--time-picker-clock-left": "27px",
  "--time-picker-clock-right": "27px",
  "--time-picker-clock-top": "27px",
  "--time-picker-clock-bottom": "27px",
  "--time-picker-clock-container-width": "256px",
  "--time-picker-clock-container-height": "256px",
  "--time-picker-clock-hand-height": "calc(50% - 4px)",
  "--time-picker-clock-hand-width": "2px",
  "--time-picker-clock-hand-bottom": "50%",
  "--time-picker-clock-hand-left": "calc(50% - 1px)",
  "--time-picker-clock-hand-background": "var(--color-primary)",
  "--time-picker-clock-hand-border-color": "var(--color-primary)",
  "--time-picker-clock-hand-before-width": "10px",
  "--time-picker-clock-hand-before-height": "10px",
  "--time-picker-clock-hand-before-border-width": "2px",
  "--time-picker-clock-hand-after-width": "4px",
  "--time-picker-clock-hand-after-height": "4px",
  "--time-picker-clock-item-height": "32px",
  "--time-picker-clock-item-width": "32px",
  "--time-picker-clock-item-active-background": "var(--color-primary)",
  "--time-picker-clock-item-active-color": "var(--color-on-primary)",
  "--time-picker-inner-left": "36px",
  "--time-picker-inner-right": "36px",
  "--time-picker-inner-top": "36px",
  "--time-picker-inner-bottom": "36px",
  "--time-picker-body-height": "288px",
  "--time-picker-title-time-container-justify-content": "flex-end"
}, ZB = {
  "--tooltip-default-color": "var(--color-inverse-surface)",
  "--tooltip-opacity": "1",
  "--tooltip-default-text-color": "#322F35",
  "--tooltip-border-radius": "4px",
  "--tooltip-font-size": "14px",
  "--tooltip-padding": "8px 16px",
  "--tooltip-offset": "10px",
  "--tooltip-primary-color": "var(--color-primary)",
  "--tooltip-info-color": "var(--color-info)",
  "--tooltip-success-color": "var(--color-success)",
  "--tooltip-warning-color": "var(--color-warning)",
  "--tooltip-danger-color": "var(--color-danger)",
  "--tooltip-primary-text-color": "var(--color-on-primary)",
  "--tooltip-info-text-color": "var(--color-on-info)",
  "--tooltip-success-text-color": "var(--color-on-success)",
  "--tooltip-warning-text-color": "var(--color-on-warning)",
  "--tooltip-danger-text-color": "var(--color-on-danger)"
}, JB = {
  "--tree-menu-background": "var(--color-surface-container)",
  "--tree-menu-border-color": "var(--color-outline)",
  "--tree-menu-item-text-color": "var(--color-on-surface-variant)",
  "--tree-menu-padding": "8px 8px",
  "--tree-menu-item-gap": "1px",
  "--tree-menu-item-height": "48px",
  "--tree-menu-item-padding": "0 16px",
  "--tree-menu-item-border-radius": "24px",
  "--tree-menu-item-indent": "24px",
  "--tree-menu-item-icon-size": "24px",
  "--tree-menu-item-icon-margin-right": "12px",
  "--tree-menu-item-label-font-size": "var(--font-size-md)",
  "--tree-menu-item-label-line-height": "1.5",
  "--tree-menu-group-label-height": "32px",
  "--tree-menu-group-label-padding": "0 16px",
  "--tree-menu-group-label-color": "var(--color-on-surface-variant)",
  "--tree-menu-group-label-font-size": "var(--font-size-sm)",
  "--tree-menu-divider-margin": "8px 0",
  "--tree-menu-divider-color": "rgba(255, 255, 255, 0.12)",
  "--tree-menu-item-hover-background": "rgba(255, 255, 255, 0.08)",
  "--tree-menu-item-pressed-background": "rgba(255, 255, 255, 0.12)",
  "--tree-menu-item-active-background": "hsla(var(--hsl-info-container), 0.72)",
  "--tree-menu-item-active-text-color": "var(--color-on-info-container)",
  "--tree-menu-item-disabled-opacity": "var(--opacity-disabled)",
  "--tree-menu-item-indicator-border-radius": "24px",
  "--tree-menu-item-indicator-active-transition-duration": "300ms",
  "--tree-menu-expand-icon-color": "var(--color-on-surface-variant)",
  "--tree-menu-expand-icon-size": "20px"
}, QB = {
  "--uploader-file-border-radius": "8px",
  "--uploader-action-background": "var(--color-surface-container-highest)",
  "--uploader-file-name-background": "var(--color-surface-container-highest)",
  "--uploader-file-cover-background": "var(--color-surface-container-highest)",
  "--uploader-outlined-background": "transparent",
  "--uploader-filled-background": "var(--color-surface-container-highest)",
  "--uploader-outline-color": "var(--color-outline)",
  "--uploader-action-icon-color": "var(--color-on-surface-variant)",
  "--uploader-file-name-color": "var(--color-on-surface-variant)",
  "--uploader-action-icon-size": "24px",
  "--uploader-action-margin": "0 10px 10px 0",
  "--uploader-file-size": "80px",
  "--uploader-file-margin": "0 10px 10px 0",
  "--uploader-file-name-font-size": "12px",
  "--uploader-file-name-padding": "10px",
  "--uploader-file-text-align": "center",
  "--uploader-file-close-background": "rgba(0, 0, 0, 0.3)",
  "--uploader-file-close-size": "24px",
  "--uploader-file-close-icon-font-size": "14px",
  "--uploader-file-close-icon-color": "#fff",
  "--uploader-file-cover-fit": "cover",
  "--uploader-preview-video-width": "100vw",
  "--uploader-preview-video-height": "100vw",
  "--uploader-file-indicator-height": "4px",
  "--uploader-file-indicator-normal-color": "var(--color-disabled)",
  "--uploader-file-indicator-success-color": "var(--color-success)",
  "--uploader-file-indicator-error-color": "var(--color-danger)",
  "--uploader-file-progress-color": "var(--color-primary)",
  "--uploader-disabled-color": "var(--color-disabled)",
  "--uploader-disabled-text-color": "var(--color-text-disabled)",
  "--uploader-loading-background": "linear-gradient(90deg, hsla(0, 0%, 100%, 0), hsla(0, 0%, 100%, 0.3), hsla(0, 0%, 100%, 0))"
}, xB = { "--watermark-content-color": "#ffffff" }, _B = Object.defineProperty, Fv = Object.getOwnPropertySymbols, eI = Object.prototype.hasOwnProperty, nI = Object.prototype.propertyIsEnumerable, Hv = (e, n, r) => n in e ? _B(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, Pe = (e, n) => {
  for (var r in n || (n = {})) eI.call(n, r) && Hv(e, r, n[r]);
  if (Fv)
    for (var r of Fv(n)) nI.call(n, r) && Hv(e, r, n[r]);
  return e;
}, rI = Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe({
  "--color-scheme": "dark",
  "--font-size-xs": "10px",
  "--font-size-sm": "12px",
  "--font-size-md": "14px",
  "--font-size-lg": "16px",
  "--icon-size-xs": "16px",
  "--icon-size-sm": "18px",
  "--icon-size-md": "20px",
  "--icon-size-lg": "22px",
  "--hsl-body": "260, 14%, 8%",
  "--color-body": "hsla(var(--hsl-body), 1)",
  "--hsl-text": "0, 0%, 100%",
  "--color-text": "hsla(var(--hsl-text), 1)",
  "--hsl-primary": "258, 100%, 87%",
  "--color-primary": "hsla(var(--hsl-primary), 1)",
  "--hsl-info": "263, 27%, 81%",
  "--color-info": "hsla(var(--hsl-info), 1)",
  "--hsl-success": "77, 44%, 66%",
  "--color-success": "hsla(var(--hsl-success), 1)",
  "--hsl-warning": "343, 63%, 83%",
  "--color-warning": "hsla(var(--hsl-warning), 1)",
  "--hsl-danger": "3, 70%, 83%",
  "--color-danger": "hsla(var(--hsl-danger), 1)",
  "--hsl-on-primary": "259, 58%, 28%",
  "--color-on-primary": "hsla(var(--hsl-on-primary), 1)",
  "--hsl-on-info": "258, 18%, 22%",
  "--color-on-info": "hsla(var(--hsl-on-info), 1)",
  "--hsl-on-success": "76, 100%, 10%",
  "--color-on-success": "hsla(var(--hsl-on-success), 1)",
  "--hsl-on-warning": "338, 33%, 22%",
  "--color-on-warning": "hsla(var(--hsl-on-warning), 1)",
  "--hsl-on-danger": "3, 71%, 22%",
  "--color-on-danger": "hsla(var(--hsl-on-danger), 1)",
  "--hsl-primary-container": "257, 37%, 42%",
  "--color-primary-container": "hsla(var(--hsl-primary-container), 1)",
  "--hsl-info-container": "260, 12%, 35%",
  "--color-info-container": "hsla(var(--hsl-info-container), 1)",
  "--hsl-success-container": "77, 57%, 23%",
  "--color-success-container": "hsla(var(--hsl-success-container), 1)",
  "--hsl-warning-container": "342, 21%, 36%",
  "--color-warning-container": "hsla(var(--hsl-warning-container), 1)",
  "--hsl-danger-container": "2, 48%, 42%",
  "--color-danger-container": "hsla(var(--hsl-danger-container), 1)",
  "--hsl-on-primary-container": "263, 100%, 93%",
  "--color-on-primary-container": "hsla(var(--hsl-on-primary-container), 1)",
  "--hsl-on-info-container": "263, 65%, 92%",
  "--color-on-info-container": "hsla(var(--hsl-on-info-container), 1)",
  "--hsl-on-success-container": "77, 68%, 77%",
  "--color-on-success-container": "hsla(var(--hsl-on-success-container), 1)",
  "--hsl-on-warning-container": "342, 100%, 92%",
  "--color-on-warning-container": "hsla(var(--hsl-on-warning-container), 1)",
  "--hsl-on-danger-container": "4, 71%, 92%",
  "--color-on-danger-container": "hsla(var(--hsl-on-danger-container), 1)",
  "--hsl-disabled": "0, 0%, 25%",
  "--color-disabled": "hsla(var(--hsl-disabled), 1)",
  "--hsl-text-disabled": "0, 0%, 46%",
  "--color-text-disabled": "hsla(var(--hsl-text-disabled), 1)",
  "--hsl-surface-container": "257, 10%, 14%",
  "--color-surface-container": "hsla(var(--hsl-surface-container), 1)",
  "--hsl-surface-container-low": "264, 8%, 12%",
  "--color-surface-container-low": "hsla(var(--hsl-surface-container-low), 1)",
  "--hsl-surface-container-high": "257, 8%, 17%",
  "--color-surface-container-high": "hsla(var(--hsl-surface-container-high), 1)",
  "--hsl-surface-container-highest": "257, 6%, 22%",
  "--color-surface-container-highest": "hsla(var(--hsl-surface-container-highest), 1)",
  "--hsl-inverse-surface": "280, 17%, 90%",
  "--color-inverse-surface": "hsla(var(--hsl-inverse-surface), 1)",
  "--hsl-outline": "264, 7%, 29%",
  "--color-outline": "hsla(var(--hsl-outline), 1)",
  "--hsl-on-surface-variant": "270, 11%, 79%",
  "--color-on-surface-variant": "hsla(var(--hsl-on-surface-variant), 1)",
  "--opacity-disabled": "0.6",
  "--opacity-hover": "0.12",
  "--opacity-focus": "0.2",
  "--cubic-bezier": "cubic-bezier(0.25, 0.8, 0.5, 1)",
  "--shadow-key-umbra-opacity": "rgba(0, 0, 0, 0.2)",
  "--shadow-key-penumbra-opacity": "rgba(0, 0, 0, 0.14)",
  "--shadow-key-ambient-opacity": "rgba(0, 0, 0, 0.12)"
}, jD), MD), iB), mB), hB), gB), rB), UD), cB), WD), $B), ND), tB), KD), zB), MB), AB), YD), qD), LD), ZB), JB), PB), XB), KB), jB), nB), qB), kB), xB), GD), BB), AD), FD), HD), HB), ID), eB), OB), SB), CB), aB), VD), NB), bB), JD), QD), WB), FB), QB), GB), xD), _D), DB), TB), EB), LB), RD), ZD), oB), lB), sB), uB), dB), yB), fB), vB), pB), wB), IB), UB), YB), XD), RB), VB), tI = {
  "--action-sheet-background": "var(--color-surface-container-high)",
  "--action-sheet-title-color": "var(--color-on-surface-variant)",
  "--action-sheet-action-item-color": "#1D1B20",
  "--action-sheet-border-radius": "0px"
}, aI = {
  "--alert-padding": "16px",
  "--alert-border-radius": "4px",
  "--alert-icon-size": "22px",
  "--alert-icon-margin": "1px 12px 0 0",
  "--alert-close-icon-size": "22px",
  "--alert-close-icon-margin": "1px 0 0 12px",
  "--alert-standard-info-text-color": "var(--color-on-info)",
  "--alert-standard-danger-text-color": "var(--color-on-danger)",
  "--alert-standard-success-text-color": "var(--color-on-success)",
  "--alert-standard-warning-text-color": "var(--color-on-warning)",
  "--alert-danger-background": "var(--color-danger)",
  "--alert-success-background": "var(--color-success)",
  "--alert-warning-background": "var(--color-warning)",
  "--alert-info-background": "var(--color-info)",
  "--alert-tonal-danger-background": "hsla(var(--hsl-danger), 0.12)",
  "--alert-tonal-success-background": "hsla(var(--hsl-success), 0.12)",
  "--alert-tonal-warning-background": "hsla(var(--hsl-warning), 0.12)",
  "--alert-tonal-info-background": "hsla(var(--hsl-info), 0.12)",
  "--alert-tonal-danger-text-color": "var(--color-danger)",
  "--alert-tonal-success-text-color": "var(--color-success)",
  "--alert-tonal-warning-text-color": "var(--color-warning)",
  "--alert-tonal-info-text-color": "var(--color-info)",
  "--alert-message-font-size": "14px",
  "--alert-title-font-size": "16px",
  "--alert-title-font-weight": "500",
  "--alert-message-margin-top": "4px",
  "--alert-message-line-height": "1.5",
  "--alert-title-line-height": "1.5"
}, oI = {
  "--app-bar-color": "var(--color-primary)",
  "--app-bar-surface-color": "var(--color-surface-container)",
  "--app-bar-surface-text-color": "var(--color-inverse-surface)",
  "--app-bar-surface-border-bottom": "thin solid var(--color-outline)",
  "--app-bar-title-padding": "0 12px",
  "--app-bar-title-font-size": "var(--font-size-lg)",
  "--app-bar-text-color": "#fff",
  "--app-bar-height": "54px",
  "--app-bar-left-gap": "6px",
  "--app-bar-right-gap": "6px",
  "--app-bar-border-radius": "4px",
  "--app-bar-font-size": "var(--font-size-lg)",
  "--app-bar-border-bottom": "thin solid var(--color-outline)"
}, iI = {
  "--avatar-text-color": "#fff",
  "--avatar-background-color": "var(--color-primary)"
}, lI = { "--avatar-group-offset": "-10px" }, sI = {
  "--back-top-button-border-radius": "12px",
  "--back-top-right": "40px",
  "--back-top-bottom": "40px",
  "--back-top-button-size": "40px"
}, uI = {
  "--badge-content-padding": "2px 6px",
  "--badge-content-border": "none",
  "--badge-content-border-radius": "100px",
  "--badge-content-font-size": "12px",
  "--badge-icon-size": "12px",
  "--badge-default-color": "#e0e0e0",
  "--badge-primary-color": "var(--color-primary)",
  "--badge-danger-color": "var(--color-danger)",
  "--badge-success-color": "var(--color-success)",
  "--badge-warning-color": "var(--color-warning)",
  "--badge-info-color": "var(--color-info)",
  "--badge-default-text-color": "#1d1b20",
  "--badge-primary-text-color": "var(--color-on-primary)",
  "--badge-danger-text-color": "var(--color-on-danger)",
  "--badge-success-text-color": "var(--color-on-success)",
  "--badge-warning-text-color": "var(--color-on-warning)",
  "--badge-info-text-color": "var(--color-on-info)",
  "--badge-dot-width": "8px",
  "--badge-dot-height": "8px"
}, dI = {
  "--bottom-navigation-background-color": "var(--color-surface-container)",
  "--bottom-navigation-fab-border-radius": "12px",
  "--bottom-navigation-height": "50px",
  "--bottom-navigation-variant-height": "66px",
  "--bottom-navigation-z-index": "1",
  "--bottom-navigation-border-color": "var(--color-outline)",
  "--bottom-navigation-fab-offset": "4px"
}, cI = {
  "--bottom-navigation-item-active-background-color": "var(--color-info-container)",
  "--bottom-navigation-item-inactive-color": "var(--color-on-surface-variant)",
  "--bottom-navigation-item-variant-active-background-color": "var(--color-info-container)",
  "--bottom-navigation-item-variant-active-color": "var(--color-on-info-container)",
  "--bottom-navigation-fab-border-radius": "12px",
  "--bottom-navigation-item-font-size": "var(--font-size-sm)",
  "--bottom-navigation-item-active-color": "var(--color-primary)",
  "--bottom-navigation-item-line-height": "1",
  "--bottom-navigation-item-icon-size": "22px",
  "--bottom-navigation-item-icon-margin-bottom": "5px",
  "--bottom-navigation-item-variant-icon-margin-bottom": "6px",
  "--bottom-navigation-item-variant-icon-container-height": "30px",
  "--bottom-navigation-item-variant-icon-container-border-radius": "100px",
  "--bottom-navigation-item-variant-icon-container-max-width": "58px"
}, fI = {
  "--breadcrumb-inactive-color": "var(--color-on-surface-variant)",
  "--breadcrumb-active-color": "var(--color-primary)",
  "--breadcrumb-separator-margin": "0 10px",
  "--breadcrumb-separator-font-size": "14px"
}, vI = {
  "--button-default-color": "var(--color-surface-container-low)",
  "--button-default-filled-color": "var(--color-surface-container-high)",
  "--button-default-text-color": "var(--color-primary)",
  "--button-default-icon-color": "var(--color-on-info-container)",
  "--button-default-icon-container-color": "var(--color-surface-container-high)",
  "--button-border-radius": "100px",
  "--button-primary-text-color": "var(--color-on-primary)",
  "--button-danger-text-color": "var(--color-on-danger)",
  "--button-success-text-color": "var(--color-on-success)",
  "--button-warning-text-color": "var(--color-on-warning)",
  "--button-info-text-color": "var(--color-on-info)",
  "--button-primary-color": "var(--color-primary)",
  "--button-danger-color": "var(--color-danger)",
  "--button-success-color": "var(--color-success)",
  "--button-warning-color": "var(--color-warning)",
  "--button-info-color": "var(--color-info)",
  "--button-primary-icon-color": "var(--color-on-primary-container)",
  "--button-danger-icon-color": "var(--color-on-danger-container)",
  "--button-success-icon-color": "var(--color-on-success-container)",
  "--button-warning-icon-color": "var(--color-on-warning-container)",
  "--button-info-icon-color": "var(--color-on-info-container)",
  "--button-primary-icon-container-color": "var(--color-primary-container)",
  "--button-danger-icon-container-color": "var(--color-danger-container)",
  "--button-success-icon-container-color": "var(--color-success-container)",
  "--button-warning-icon-container-color": "var(--color-warning-container)",
  "--button-info-icon-container-color": "var(--color-info-container)",
  "--button-disabled-color": "var(--color-disabled)",
  "--button-disabled-text-color": "var(--color-text-disabled)",
  "--button-mini-padding": "0 8px",
  "--button-small-padding": "0 12px",
  "--button-normal-padding": "0 16px",
  "--button-large-padding": "0 22px",
  "--button-round-padding": "6px",
  "--button-fab-size": "56px",
  "--button-fab-border-radius": "16px",
  "--button-mini-height": "20px",
  "--button-small-height": "28px",
  "--button-normal-height": "36px",
  "--button-large-height": "44px",
  "--button-mini-font-size": "var(--font-size-xs)",
  "--button-small-font-size": "var(--font-size-sm)",
  "--button-normal-font-size": "var(--font-size-md)",
  "--button-large-font-size": "var(--font-size-lg)"
}, pI = {
  "--card-border-radius": "12px",
  "--card-background": "var(--color-surface-container-low)",
  "--card-surface-low-background": "var(--color-surface-container-low)",
  "--card-outlined-background": "transparent",
  "--card-filled-background": "var(--color-surface-container-highest)",
  "--card-image-height": "188px",
  "--card-title-color": "#1D1B20",
  "--card-title-font-size": "16px",
  "--card-title-padding": "0 16px",
  "--card-title-margin": "16px 0 0 0",
  "--card-content-padding": "0 16px",
  "--card-content-margin": "16px 0 0 0",
  "--card-content-color": "var(--color-on-surface-variant)",
  "--card-content-font-size": "14px",
  "--card-content-row-margin": "16px 0 0 0",
  "--card-subtitle-color": "var(--color-on-surface-variant)",
  "--card-subtitle-padding": "0 16px",
  "--card-subtitle-margin": "4px 0 0 0",
  "--card-description-margin": "32px 0 0 0",
  "--card-description-padding": "0 16px",
  "--card-description-color": "var(--color-on-surface-variant)",
  "--card-padding": "0 0 16px 0",
  "--card-footer-margin": "32px 0 0 0",
  "--card-title-row-margin": "16px 0 0 0",
  "--card-subtitle-row-margin": "4px 0 0 0",
  "--card-footer-padding": "0 16px",
  "--card-close-button-size": "56px",
  "--card-close-button-primary-color": "var(--color-primary-container)",
  "--card-close-button-text-color": "var(--color-on-primary-container)",
  "--card-close-button-border-radius": "12px",
  "--card-outline-color": "var(--color-outline)",
  "--card-image-width": "100%",
  "--card-row-image-width": "140px",
  "--card-row-height": "140px",
  "--card-subtitle-font-size": "14px",
  "--card-description-font-size": "14px",
  "--card-footer-right": "13px",
  "--card-footer-bottom": "9px",
  "--card-line-height": "22px",
  "--card-row-line-height": "1.5",
  "--card-floating-buttons-bottom": "16px",
  "--card-floating-buttons-right": "16px",
  "--card-floating-buttons-color": "#fff",
  "--card-close-button-icon-size": "24px"
}, mI = {
  "--cell-description-color": "var(--color-on-surface-variant)",
  "--cell-color": "var(--color-text)",
  "--cell-font-size": "var(--font-size-md)",
  "--cell-title-line-height": "1.5",
  "--cell-description-font-size": "var(--font-size-sm)",
  "--cell-description-line-height": "1.5",
  "--cell-description-margin-top": "4px",
  "--cell-padding": "10px 12px",
  "--cell-min-height": "40px",
  "--cell-border-color": "var(--color-outline)",
  "--cell-border-left": "12px",
  "--cell-border-right": "12px",
  "--cell-icon-right": "8px",
  "--cell-extra-left": "8px"
}, gI = {
  "--checkbox-unchecked-color": "var(--color-on-surface-variant)",
  "--checkbox-text-color": "var(--color-on-surface-variant)",
  "--checkbox-checked-color": "var(--color-primary)",
  "--checkbox-disabled-color": "var(--color-text-disabled)",
  "--checkbox-error-color": "var(--color-danger)",
  "--checkbox-action-padding": "6px",
  "--checkbox-icon-size": "24px"
}, hI = {
  "--chip-round-radius": "8px",
  "--chip-default-color": "var(--color-surface-container-high)",
  "--chip-default-text-color": "#1D192B",
  "--chip-primary-text-color": "var(--color-on-primary-container)",
  "--chip-danger-text-color": "var(--color-on-danger-container)",
  "--chip-success-text-color": "var(--color-on-success-container)",
  "--chip-warning-text-color": "var(--color-on-warning-container)",
  "--chip-info-text-color": "var(--color-on-info-container)",
  "--chip-primary-color": "var(--color-primary-container)",
  "--chip-danger-color": "var(--color-danger-container)",
  "--chip-success-color": "var(--color-success-container)",
  "--chip-warning-color": "var(--color-warning-container)",
  "--chip-info-color": "var(--color-info-container)",
  "--chip-primary-plain-color": "var(--color-primary)",
  "--chip-danger-plain-color": "var(--color-danger)",
  "--chip-success-plain-color": "var(--color-success)",
  "--chip-warning-plain-color": "var(--color-warning)",
  "--chip-info-plain-color": "var(--color-info)",
  "--chip-border-radius": "2px",
  "--chip-normal-height": "32px",
  "--chip-large-height": "40px",
  "--chip-small-height": "24px",
  "--chip-mini-height": "16px",
  "--chip-normal-padding": "0 10px",
  "--chip-large-padding": "0 17px",
  "--chip-small-padding": "0 6px",
  "--chip-mini-padding": "0 4px",
  "--chip-text-normal-margin": "0 5px",
  "--chip-text-large-margin": "0 5px",
  "--chip-text-small-margin": "0 3px",
  "--chip-text-mini-margin": "0 2px",
  "--chip-mini-font-size": "var(--font-size-xs)",
  "--chip-small-font-size": "var(--font-size-sm)",
  "--chip-normal-font-size": "var(--font-size-md)",
  "--chip-large-font-size": "var(--font-size-lg)"
}, bI = {
  "--code-font-size": "14px",
  "--code-line-height": "1.7"
}, yI = {
  "--collapse-background": "var(--color-surface-container-low)",
  "--collapse-text-color": "#1D1B20",
  "--collapse-header-font-size": "var(--font-size-lg)",
  "--collapse-header-padding": "10px 12px",
  "--collapse-content-font-size": "var(--font-size-md)",
  "--collapse-content-padding": "0 12px 10px",
  "--collapse-item-margin-top": "16px",
  "--collapse-disable-color": "#bdbdbd",
  "--collapse-border-top": "thin solid var(--color-outline)"
}, wI = {
  "--countdown-text-color": "var(--color-text)",
  "--countdown-text-font-size": "var(--font-size-lg)"
}, kI = {
  "--counter-padding": "0 4px",
  "--counter-font-color": "#fff",
  "--counter-background": "var(--color-primary)",
  "--counter-input-width": "28px",
  "--counter-input-margin": "0 4px",
  "--counter-input-font-size": "14px",
  "--counter-button-size": "28px",
  "--counter-button-text-color": "#fff",
  "--counter-button-icon-size": "100%",
  "--counter-disabled-color": "var(--color-disabled)",
  "--counter-disabled-opacity": "var(--opacity-disabled)",
  "--counter-error-color": "var(--color-danger)"
}, $I = {
  "--data-table-background": "var(--color-surface-container-low)",
  "--data-table-surface-low-background": "var(--color-surface-container-low)",
  "--data-table-header-cell-background": "var(--color-surface-container-low)",
  "--data-table-header-cell-text-color": "rgba(0, 0, 0, 0.6)",
  "--data-table-body-cell-text-color": "#555",
  "--data-table-border-color": "var(--color-outline)",
  "--data-table-row-hover-background": "var(--color-surface-container-high)",
  "--data-table-surface-low-row-hover-background": "var(--color-surface-container-highest)",
  "--data-table-plain-row-hover-background": "hsla(var(--hsl-on-surface), 0.04)",
  "--data-table-sort-trigger-color": "hsla(var(--hsl-on-surface), 0.42)",
  "--data-table-sort-trigger-active-color": "var(--color-primary)",
  "--data-table-sort-trigger-hover-background": "hsla(var(--hsl-primary), 0.08)",
  "--data-table-empty-text-color": "var(--color-text-disabled)",
  "--data-table-resize-trigger-color": "hsla(var(--hsl-on-surface-variant), 0.36)",
  "--data-table-fixed-shadow-color": "rgba(0, 0, 0, 0.04)",
  "--data-table-border-radius": "2px",
  "--data-table-cell-normal-padding": "8px 16px",
  "--data-table-cell-small-padding": "4px 16px",
  "--data-table-cell-large-padding": "11px 16px",
  "--data-table-selection-cell-normal-padding": "8px 8px",
  "--data-table-selection-cell-small-padding": "4px 8px",
  "--data-table-selection-cell-large-padding": "11px 8px",
  "--data-table-expand-cell-normal-padding": "8px 8px",
  "--data-table-expand-cell-small-padding": "4px 8px",
  "--data-table-expand-cell-large-padding": "11px 8px",
  "--data-table-cell-font-size": "14px",
  "--data-table-header-font-size": "14px",
  "--data-table-header-font-weight": "500",
  "--data-table-row-height": "46px",
  "--data-table-row-small-height": "40px",
  "--data-table-row-large-height": "52px",
  "--data-table-footer-padding": "12px 16px",
  "--data-table-empty-padding": "48px 16px"
}, CI = {
  "--date-input-picker-width": "320px",
  "--date-input-time-select-separator-color": "var(--color-on-surface-variant)",
  "--date-input-time-select-border-color": "var(--color-outline)",
  "--date-input-time-select-active-color": "var(--color-primary)"
}, SI = {
  "--date-picker-title-background": "var(--color-surface-container-high)",
  "--date-picker-title-color": "#1D1B20",
  "--date-picker-title-hint-color": "var(--color-on-surface-variant)",
  "--date-picker-body-background-color": "var(--color-surface-container-high)",
  "--date-picker-main-color": "#1D1B20",
  "--date-picker-border-radius": "20px",
  "--date-picker-title-padding": "20px 20px 16px",
  "--date-picker-actions-padding": "10px 20px 20px",
  "--day-picker-head-item-color": "#1D1B20",
  "--day-picker-adjacent-item-color": "hsla(var(--hsl-on-surface-variant), 0.72)",
  "--day-picker-disabled-item-color": "var(--color-text-disabled)",
  "--date-picker-header-arrow-filter": "opacity(1)",
  "--date-picker-header-padding": "0 0 16px",
  "--date-picker-header-padding-top-no-title": "20px",
  "--date-picker-body-height": "304px",
  "--date-picker-body-padding-horizontal": "12px",
  "--date-picker-body-padding": "0 var(--date-picker-body-padding-horizontal) 16px",
  "--date-picker-header-color": "var(--color-on-surface-variant)",
  "--date-picker-font-size": "var(--font-size-md)",
  "--date-picker-min-width": "290px",
  "--date-picker-title-hint-font-size": "var(--font-size-md)",
  "--date-picker-title-height": "105px",
  "--date-picker-title-date-height": "48px",
  "--date-picker-title-date-font-size": "34px",
  "--date-picker-title-date-font-weight": "500",
  "--date-picker-title-date-range-font-size": "20px",
  "--date-picker-title-date-justify-content": "normal",
  "--month-picker-padding": "0 12px",
  "--month-picker-item-width": "32%",
  "--month-picker-item-height": "46px",
  "--month-picker-item-button-max-width": "140px",
  "--month-picker-item-button-font-weight": "normal",
  "--year-picker-padding": "0 12px",
  "--year-picker-item-width": "32%",
  "--year-picker-item-height": "46px",
  "--year-picker-item-button-max-width": "140px",
  "--year-picker-item-button-font-weight": "normal",
  "--day-picker-content-item-width": "14.28%",
  "--day-picker-content-item-min-height": "21px",
  "--day-picker-content-item-font-size": "var(--font-size-md)",
  "--day-picker-content-item-padding": "2px 0",
  "--day-picker-content-item-button-width": "32px",
  "--day-picker-content-item-button-height": "32px",
  "--day-picker-content-item-button-font-size": "var(--font-size-md)",
  "--day-picker-head-item-font-size": "var(--font-size-md)",
  "--day-picker-head-item-padding": "8px 0",
  "--day-picker-head-item-font-weight": "normal"
}, PI = {
  "--dialog-width": "312px",
  "--dialog-background": "var(--color-surface-container-high)",
  "--dialog-title-color": "#1D1B20",
  "--dialog-message-color": "var(--color-on-surface-variant)",
  "--dialog-border-radius": "28px",
  "--dialog-title-padding": "24px 24px 0",
  "--dialog-message-padding": "16px 24px 24px",
  "--dialog-actions-padding": "0 24px 24px",
  "--dialog-title-font-size": "20px",
  "--dialog-button-margin-left": "8px",
  "--dialog-message-line-height": "24px",
  "--dialog-message-font-size": "var(--font-size-md)",
  "--dialog-confirm-button-color": "var(--color-primary)",
  "--dialog-cancel-button-color": "var(--color-primary)"
}, OI = {
  "--divider-color": "var(--color-outline)",
  "--divider-text-color": "#888",
  "--divider-text-margin": "8px 0",
  "--divider-text-padding": "0 8px",
  "--divider-inset": "72px"
}, zI = {
  "--fab-trigger-border-radius": "16px",
  "--fab-action-size": "40px",
  "--fab-action-border-radius": "12px",
  "--fab-top": "70px",
  "--fab-bottom": "16px",
  "--fab-left": "16px",
  "--fab-right": "16px",
  "--fab-trigger-size": "56px",
  "--fab-trigger-inactive-icon-size": "26px",
  "--fab-trigger-active-icon-size": "22px",
  "--fab-actions-padding": "10px 0",
  "--fab-action-margin": "6px",
  "--fab-transition-standard-easing": "cubic-bezier(0.4, 0, 0.2, 1)"
}, TI = {
  "--field-decorator-text-color": "#1D1B20",
  "--field-decorator-blur-color": "#79747E",
  "--field-decorator-error-color": "var(--color-danger)",
  "--field-decorator-focus-color": "var(--color-primary)",
  "--field-decorator-placeholder-size": "16px",
  "--field-decorator-icon-size": "20px",
  "--field-decorator-line-size": "1px",
  "--field-decorator-line-focus-size": "2px",
  "--field-decorator-line-border-radius": "4px",
  "--field-decorator-disabled-color": "var(--color-text-disabled)",
  "--field-decorator-standard-normal-margin-top": "22px",
  "--field-decorator-standard-normal-margin-bottom": "4px",
  "--field-decorator-standard-normal-icon-margin-top": "22px",
  "--field-decorator-standard-normal-icon-margin-bottom": "4px",
  "--field-decorator-standard-normal-non-hint-margin-top": "4px",
  "--field-decorator-standard-small-margin-top": "18px",
  "--field-decorator-standard-small-margin-bottom": "0",
  "--field-decorator-standard-small-icon-margin-top": "18px",
  "--field-decorator-standard-small-icon-margin-bottom": "4px",
  "--field-decorator-standard-small-non-hint-margin-top": "2px",
  "--field-decorator-outlined-normal-margin-top": "16px",
  "--field-decorator-outlined-normal-margin-bottom": "16px",
  "--field-decorator-outlined-normal-padding-left": "16px",
  "--field-decorator-outlined-normal-padding-right": "16px",
  "--field-decorator-outlined-normal-placeholder-space": "4px",
  "--field-decorator-outlined-normal-icon-margin-top": "16px",
  "--field-decorator-outlined-normal-icon-margin-bottom": "16px",
  "--field-decorator-outlined-small-margin-top": "8px",
  "--field-decorator-outlined-small-margin-bottom": "8px",
  "--field-decorator-outlined-small-padding-left": "12px",
  "--field-decorator-outlined-small-padding-right": "12px",
  "--field-decorator-outlined-small-placeholder-space": "2px",
  "--field-decorator-outlined-small-icon-margin-top": "8px",
  "--field-decorator-outlined-small-icon-margin-bottom": "8px",
  "--field-decorator-filled-background-color": "var(--color-surface-container-high)",
  "--field-decorator-filled-border-radius": "4px",
  "--field-decorator-filled-normal-placeholder-hint-top": "4px",
  "--field-decorator-filled-normal-margin-top": "26px",
  "--field-decorator-filled-normal-margin-bottom": "6px",
  "--field-decorator-filled-normal-hint-center-margin-top": "16px",
  "--field-decorator-filled-normal-hint-margin-top": "16px",
  "--field-decorator-filled-normal-non-hint-margin-top": "16px",
  "--field-decorator-filled-normal-non-hint-margin-bottom": "16px",
  "--field-decorator-filled-normal-padding-left": "16px",
  "--field-decorator-filled-normal-padding-right": "16px",
  "--field-decorator-filled-normal-placeholder-space": "4px",
  "--field-decorator-filled-normal-icon-margin-top": "16px",
  "--field-decorator-filled-normal-icon-margin-bottom": "16px",
  "--field-decorator-filled-small-placeholder-hint-top": "2px",
  "--field-decorator-filled-small-margin-top": "18px",
  "--field-decorator-filled-small-margin-bottom": "2px",
  "--field-decorator-filled-small-hint-center-margin-top": "10px",
  "--field-decorator-filled-small-hint-margin-top": "10px",
  "--field-decorator-filled-small-padding-left": "12px",
  "--field-decorator-filled-small-padding-right": "12px",
  "--field-decorator-filled-small-placeholder-space": "2px",
  "--field-decorator-filled-small-icon-margin-top": "10px",
  "--field-decorator-filled-small-icon-margin-bottom": "10px",
  "--field-decorator-filled-small-non-hint-margin-top": "10px",
  "--field-decorator-filled-small-non-hint-margin-bottom": "10px"
}, EI = {
  "--floating-panel-background": "var(--color-surface-container-low)",
  "--floating-panel-toolbar-background": "#79747E",
  "--floating-panel-toolbar-width": "32px",
  "--floating-panel-toolbar-height": "4px",
  "--floating-panel-header-height": "36px",
  "--floating-panel-z-index": "999",
  "--floating-panel-border-top": "none",
  "--floating-panel-border-radius": "0",
  "--floating-panel-toolbar-border-radius": "10px",
  "--floating-panel-transition-timing-function": "cubic-bezier(0.18, 0.89, 0.32, 1.28)"
}, DI = {
  "--form-details-error-message-color": "var(--color-danger)",
  "--form-details-extra-message-color": "#888",
  "--form-details-margin-top": "6px",
  "--form-details-font-size": "12px",
  "--form-details-message-margin-right": "4px"
}, BI = {
  "--hover-overlay-opacity": "var(--opacity-hover)",
  "--hover-overlay-focusing-opacity": "var(--opacity-focus)"
}, II = { "--icon-size": "20px" }, MI = {
  "--image-preview-swipe-indicators-text-color": "#ddd",
  "--image-preview-swipe-indicators-padding": "16px 0",
  "--image-preview-zoom-container-background": "#000",
  "--image-preview-close-icon-top": "8px",
  "--image-preview-close-icon-right": "14px",
  "--image-preview-extra-top": "14px",
  "--image-preview-extra-left": "14px",
  "--image-preview-close-icon-size": "22px",
  "--image-preview-close-icon-color": "#fff"
}, AI = {
  "--index-bar-list-right": "0",
  "--index-bar-list-top": "50%",
  "--index-bar-list-left": "auto",
  "--index-bar-list-bottom": "auto",
  "--index-bar-list-transform": "translate(0, -50%)",
  "--index-bar-list-item-font-size": "var(--font-size-xs)",
  "--index-bar-list-item-color": "var(--color-primary)",
  "--index-bar-list-item-active-color": "var(--color-danger)",
  "--index-bar-list-item-height": "14px",
  "--index-bar-list-item-padding": "0 10px"
}, NI = {
  "--input-input-height": "24px",
  "--input-input-font-size": "16px",
  "--input-textarea-height": "auto"
}, RI = {
  "--link-default-color": "#000",
  "--link-primary-color": "var(--color-primary)",
  "--link-danger-color": "var(--color-danger)",
  "--link-success-color": "var(--color-success)",
  "--link-warning-color": "var(--color-warning)",
  "--link-info-color": "var(--color-info)",
  "--link-disabled-color": "var(--color-text-disabled)",
  "--link-font-size": "var(--font-size-md)",
  "--link-focus-opacity": "0.8"
}, VI = {
  "--list-loading-height": "50px",
  "--list-finished-height": "50px",
  "--list-error-height": "50px",
  "--list-loading-color": "#888",
  "--list-finished-color": "#888",
  "--list-error-color": "#888",
  "--list-loading-font-size": "var(--font-size-md)",
  "--list-finished-font-size": "var(--font-size-md)",
  "--list-error-font-size": "var(--font-size-md)"
}, LI = {
  "--loading-color": "var(--color-primary)",
  "--loading-opacity": "0.38",
  "--loading-desc-margin": "8px 0 0",
  "--loading-desc-color": "var(--color-primary)"
}, FI = {
  "--loading-bar-color": "var(--color-primary)",
  "--loading-bar-error-color": "var(--color-danger)",
  "--loading-bar-height": "3px"
}, HI = {
  "--menu-background-color": "var(--color-surface-container)",
  "--menu-border-radius": "4px",
  "--menu-large-border-radius": "16px"
}, UI = {
  "--menu-option-text-color": "#1D1B20",
  "--menu-option-normal-height": "38px",
  "--menu-option-small-height": "30px",
  "--menu-option-mini-height": "24px",
  "--menu-option-large-height": "46px",
  "--menu-option-padding": "0 12px",
  "--menu-option-normal-font-size": "var(--font-size-md)",
  "--menu-option-small-font-size": "var(--font-size-sm)",
  "--menu-option-mini-font-size": "var(--font-size-xs)",
  "--menu-option-large-font-size": "var(--font-size-lg)",
  "--menu-option-selected-background": "var(--color-primary)",
  "--menu-option-disabled-color": "var(--color-text-disabled)"
}, jI = {
  "--menu-select-menu-background-color": "var(--color-surface-container)",
  "--menu-select-menu-border-radius": "4px",
  "--menu-select-menu-large-border-radius": "16px",
  "--menu-select-menu-max-height": "278px",
  "--menu-select-menu-padding": "0"
}, YI = {
  "--option-text-color": "#1D1B20",
  "--option-height": "38px",
  "--option-padding": "0 12px",
  "--option-font-size": "16px",
  "--option-selected-background": "var(--field-decorator-focus-color)",
  "--option-disabled-color": "var(--color-text-disabled)"
}, WI = {
  "--otp-input-gutter": "8px",
  "--otp-input-cell-height": "48px",
  "--otp-input-cell-max-width": "48px",
  "--otp-input-input-font-size": "20px"
}, KI = { "--overlay-background-color": "rgba(0, 0, 0, 0.6)" }, qI = {
  "--pagination-text-color": "#555",
  "--pagination-font-size": "var(--font-size-md)",
  "--pagination-active-color": "var(--color-on-primary)",
  "--pagination-active-bg-color": "var(--color-primary)",
  "--pagination-hover-bg-color": "rgba(85, 85, 85, 0.15)",
  "--pagination-total-margin": "0 10px",
  "--pagination-total-line-height": "24px",
  "--pagination-item-width": "32px",
  "--pagination-item-height": "32px",
  "--pagination-item-margin": "0 6px",
  "--pagination-item-background": "var(--color-surface-container)",
  "--pagination-item-border-radius": "4px",
  "--pagination-item-simple-border-radius": "50%",
  "--pagination-input-width": "32px",
  "--pagination-disabled-color": "var(--color-text-disabled)",
  "--pagination-bg-disabled-color": "var(--color-disabled)",
  "--pagination-size-line-height": "24px",
  "--pagination-size-padding": "0 4px",
  "--pagination-quick-jumper-margin": "0 10px"
}, XI = {
  "--paper-background": "var(--color-surface-container-low)",
  "--paper-surface-low-background": "var(--color-surface-container-low)",
  "--paper-outlined-background": "transparent",
  "--paper-filled-background": "var(--color-surface-container-highest)",
  "--paper-outline-color": "var(--color-outline)",
  "--paper-border-radius": "12px",
  "--paper-active-color": "var(--color-primary)",
  "--paper-active-opacity": "0.2"
}, GI = {
  "--picker-background": "var(--color-body)",
  "--picker-cancel-button-text-color": "var(--color-primary)",
  "--picker-mask-background-image": "linear-gradient(180deg, rgba(254, 247, 255, 0.9), rgba(254, 247, 255, 0.4)), linear-gradient(0deg, rgba(254, 247, 255, 0.9), rgba(254, 247, 255, 0.4))",
  "--picker-toolbar-height": "44px",
  "--picker-confirm-button-text-color": "var(--color-primary)",
  "--picker-picked-border": "1px solid var(--color-outline)",
  "--picker-title-font-size": "var(--font-size-lg)",
  "--picker-title-text-color": "#555",
  "--picker-option-font-size": "var(--font-size-lg)",
  "--picker-option-text-color": "#555",
  "--picker-toolbar-padding": "0 4px"
}, ZI = {
  "--popup-content-background-color": "var(--color-surface-container-high)",
  "--popup-overlay-background-color": "rgba(0, 0, 0, 0.6)"
}, JI = {
  "--progress-font-size": "var(--font-size-sm)",
  "--progress-track-color": "#d8d8d8",
  "--progress-label-color": "#555",
  "--progress-background": "var(--color-primary)",
  "--progress-default-color": "#f5f5f5",
  "--progress-primary-color": "var(--color-primary)",
  "--progress-danger-color": "var(--color-danger)",
  "--progress-success-color": "var(--color-success)",
  "--progress-warning-color": "var(--color-warning)",
  "--progress-info-color": "var(--color-info)",
  "--progress-linear-border-radius": "0px"
}, QI = {
  "--pull-refresh-background": "var(--color-body)",
  "--pull-refresh-size": "40px",
  "--pull-refresh-color": "var(--color-primary)",
  "--pull-refresh-success-color": "var(--color-success)",
  "--pull-refresh-icon-size": "25px"
}, xI = {
  "--radio-unchecked-color": "var(--color-on-surface-variant)",
  "--radio-text-color": "var(--color-on-surface-variant)",
  "--radio-checked-color": "var(--color-primary)",
  "--radio-disabled-color": "var(--color-text-disabled)",
  "--radio-error-color": "var(--color-danger)",
  "--radio-icon-size": "24px",
  "--radio-action-padding": "6px"
}, _I = {
  "--rail-navigation-width": "80px",
  "--rail-navigation-background": "var(--color-surface-container)",
  "--rail-navigation-border-color": "var(--color-outline)",
  "--rail-navigation-padding": "12px 0",
  "--rail-navigation-start-padding": "4px 0",
  "--rail-navigation-end-padding": "4px 0",
  "--rail-navigation-item-gap": "4px"
}, eM = {
  "--rail-navigation-item-height": "64px",
  "--rail-navigation-item-padding": "6px 4px",
  "--rail-navigation-item-indicator-width": "56px",
  "--rail-navigation-item-indicator-height": "32px",
  "--rail-navigation-item-indicator-hover-background": "rgba(0, 0, 0, 0.06)",
  "--rail-navigation-item-indicator-pressed-background": "rgba(0, 0, 0, 0.1)",
  "--rail-navigation-item-indicator-active-background": "var(--color-info-container)",
  "--rail-navigation-item-inactive-text-color": "var(--color-on-surface-variant)",
  "--rail-navigation-item-active-text-color": "var(--color-on-info-container)",
  "--rail-navigation-item-disabled-opacity": "var(--opacity-disabled)",
  "--rail-navigation-item-icon-size": "24px",
  "--rail-navigation-item-label-font-size": "var(--font-size-sm)",
  "--rail-navigation-item-label-line-height": "1.5"
}, nM = {
  "--rate-color": "var(--color-on-surface-variant)",
  "--rate-size": "24px",
  "--rate-disabled-color": "var(--color-text-disabled)",
  "--rate-error-color": "var(--color-danger)",
  "--rate-action-padding": "4px",
  "--rate-primary-color": "var(--color-primary)"
}, rM = {
  "--result-background": "var(--color-body)",
  "--result-border-radius": "12px",
  "--result-title-color": "#1D1B20",
  "--result-description-color": "var(--color-on-surface-variant)",
  "--result-info-border-color": "rgba(98, 91, 113, 0.3)",
  "--result-success-border-color": "rgba(83, 101, 37, 0.3)",
  "--result-error-border-color": "rgba(179, 38, 30, 0.3)",
  "--result-warning-border-color": "rgba(125, 82, 96, 0.3)",
  "--result-padding": "24px",
  "--result-title-font-size": "32px",
  "--result-title-margin": "15px 0 0 0",
  "--result-image-size": "80px",
  "--result-title-font-weight": "500",
  "--result-description-margin": "10px 0 0 0",
  "--result-description-font-size": "14px",
  "--result-description-line-height": "1.6",
  "--result-info-color": "var(--color-info)",
  "--result-success-color": "var(--color-success)",
  "--result-error-color": "var(--color-danger)",
  "--result-warning-color": "var(--color-warning)",
  "--result-question-color": "#607d8b",
  "--result-question-border-color": "rgba(96, 125, 139, 0.3)",
  "--result-empty-color": "#9e9e9e",
  "--result-empty-border-color": "rgba(158, 158, 158, 0.3)"
}, tM = {
  "--ripple-cubic-bezier": "cubic-bezier(0.68, 0.01, 0.62, 0.6)",
  "--ripple-color": "currentColor"
}, aM = {
  "--segmented-button-text-color": "var(--color-on-surface-variant)",
  "--segmented-button-checked-background": "var(--color-info-container)",
  "--segmented-button-checked-text-color": "var(--color-on-info-container)",
  "--segmented-button-disabled-background": "var(--color-info-container)",
  "--segmented-button-disabled-color": "var(--color-text-disabled)",
  "--segmented-button-mini-padding": "0 8px",
  "--segmented-button-small-padding": "0 12px",
  "--segmented-button-normal-padding": "0 16px",
  "--segmented-button-large-padding": "0 22px",
  "--segmented-button-mini-height": "20px",
  "--segmented-button-small-height": "28px",
  "--segmented-button-normal-height": "36px",
  "--segmented-button-large-height": "44px",
  "--segmented-button-mini-font-size": "var(--font-size-xs)",
  "--segmented-button-small-font-size": "var(--font-size-sm)",
  "--segmented-button-normal-font-size": "var(--font-size-md)",
  "--segmented-button-large-font-size": "var(--font-size-lg)"
}, oM = {
  "--segmented-buttons-border-color": "#79747E",
  "--segmented-buttons-border-radius": "100px",
  "--segmented-buttons-border-width": "1px",
  "--segmented-buttons-error-border-color": "var(--color-danger)",
  "--segmented-buttons-error-color": "var(--color-danger)",
  "--segmented-buttons-error-checked-background": "hsla(var(--hsl-danger), 0.12)"
}, iM = {
  "--select-scroller-background": "var(--color-surface-container)",
  "--select-scroller-border-radius": "4px",
  "--select-scroller-large-border-radius": "16px",
  "--select-scroller-padding": "6px 0",
  "--select-scroller-max-height": "278px",
  "--select-chips-margin": "-5px 0 0 0",
  "--select-chips-padding": "2px 0",
  "--select-chip-margin": "5px 5px 0 0",
  "--select-chip-background-color": "rgb(218, 212, 219)",
  "--select-arrow-size": "20px",
  "--select-standard-menu-margin": "calc(var(--field-decorator-placeholder-size) * 0.75 + 12px) 0 0 0",
  "--select-label-font-size": "16px",
  "--select-empty-text-color": "var(--color-on-surface-variant)",
  "--select-empty-height": "38px",
  "--select-empty-font-size": "14px"
}, lM = {
  "--shimmer-text-color": "var(--color-on-surface-variant)",
  "--shimmer-text-highlight-color": "#fff",
  "--shimmer-text-duration": "1.4s",
  "--shimmer-text-angle": "100deg"
}, sM = {
  "--signature-background-color": "var(--color-surface-container-low)",
  "--signature-stroke-color": "#1D1B20",
  "--signature-height": "200px",
  "--signature-border-radius": "12px"
}, uM = {
  "--skeleton-content-padding": "16px",
  "--skeleton-card-height": "160px",
  "--skeleton-card-border-radius": "4px",
  "--skeleton-card-margin-bottom": "16px",
  "--skeleton-card-background-color": "rgba(0, 0, 0, 0.12)",
  "--skeleton-animation-background": "linear-gradient(90deg, hsla(0, 0%, 100%, 0), hsla(0, 0%, 100%, 0.3), hsla(0, 0%, 100%, 0))",
  "--skeleton-avatar-size": "34px",
  "--skeleton-avatar-border-radius": "50%",
  "--skeleton-avatar-margin-right": "16px",
  "--skeleton-avatar-background-color": "rgba(0, 0, 0, 0.12)",
  "--skeleton-title-width": "50%",
  "--skeleton-title-border-radius": "10px",
  "--skeleton-title-background-color": "rgba(0, 0, 0, 0.12)",
  "--skeleton-row-height": "12px",
  "--skeleton-row-border-radius": "10px",
  "--skeleton-row-margin-top": "10px"
}, dM = {
  "--slider-thumb-size": "16px",
  "--slider-track-height": "4px",
  "--slider-track-background": "var(--color-surface-container-highest)",
  "--slider-track-fill-border-radius": "4px",
  "--slider-track-border-radius": "4px",
  "--slider-error-color": "var(--color-danger)",
  "--slider-track-fill-background": "var(--color-primary)",
  "--slider-thumb-block-background": "var(--color-primary)",
  "--slider-thumb-ripple-background": "var(--color-primary)",
  "--slider-thumb-label-background": "var(--color-primary)",
  "--slider-thumb-label-font-size": "var(--font-size-sm)",
  "--slider-thumb-label-text-color": "var(--color-on-primary)",
  "--slider-disabled-opacity": "var(--opacity-disabled)"
}, cM = {
  "--snackbar-color": "#F5EFF7",
  "--snackbar-background": "var(--color-inverse-surface)",
  "--snackbar-width": "256px",
  "--snackbar-border-radius": "4px",
  "--snackbar-font-size": "var(--font-size-md)",
  "--snackbar-margin": "6px 24px",
  "--snackbar-border-color": "currentColor",
  "--snackbar-success-background": "var(--color-success)",
  "--snackbar-info-background": "var(--color-info)",
  "--snackbar-error-background": "var(--color-danger)",
  "--snackbar-warning-background": "var(--color-warning)",
  "--snackbar-content-padding": "14px 16px",
  "--snackbar-action-margin": "0 8px",
  "--snackbar-vertical-action-margin": "0 8px 8px 0",
  "--snackbar-icon-margin": "0 8px"
}, fM = {
  "--space-size-mini-y": "4px",
  "--space-size-mini-x": "4px",
  "--space-size-small-y": "6px",
  "--space-size-small-x": "6px",
  "--space-size-normal-y": "8px",
  "--space-size-normal-x": "12px",
  "--space-size-large-y": "12px",
  "--space-size-large-x": "20px"
}, vM = {
  "--step-tag-size": "20px",
  "--step-tag-background": "#9e9e9e",
  "--step-tag-font-size": "var(--font-size-md)",
  "--step-tag-color": "var(--color-on-primary)",
  "--step-tag-active-color": "var(--color-primary)",
  "--step-tag-margin": "4px 0",
  "--step-tag-icon-size": "var(--font-size-lg)",
  "--step-content-font-size": "var(--font-size-md)",
  "--step-content-color": "rgba(0, 0, 0, 0.38)",
  "--step-content-active-color": "#000",
  "--step-line-background": "#000",
  "--step-line-gap": "8px",
  "--step-vertical-tag-margin": "0 4px",
  "--step-vertical-min-height": "50px"
}, pM = {
  "--swipe-indicator-color": "#fff",
  "--swipe-indicators-offset": "10px",
  "--swipe-indicator-offset": "4px",
  "--swipe-navigation-z-index": "9",
  "--swipe-navigation-button-width": "36px",
  "--swipe-navigation-button-height": "36px",
  "--swipe-navigation-button-border-radius": "50%",
  "--swipe-navigation-icon-size": "20px",
  "--swipe-navigation-prev-left": "8px",
  "--swipe-navigation-next-right": "8px",
  "--swipe-navigation-prev-top": "8px",
  "--swipe-navigation-next-bottom": "8px"
}, mM = {
  "--switch-track-background": "var(--color-surface-container-low)",
  "--switch-handle-background": "var(--color-surface-container-low)",
  "--switch-track-active-background": "var(--color-primary)",
  "--switch-track-error-background": "var(--color-danger)",
  "--switch-ripple-color": "var(--color-primary)",
  "--switch-handle-color": "var(--color-primary)",
  "--switch-handle-active-color": "var(--color-on-primary)",
  "--switch-handle-active-background": "var(--color-primary)",
  "--switch-handle-error-background": "var(--color-danger)",
  "--switch-disabled-opacity": "var(--opacity-disabled)",
  "--switch-variant-width": "52px",
  "--switch-variant-height": "32px",
  "--switch-variant-track-background": "var(--color-surface-container-highest)",
  "--switch-variant-handle-width": "24px",
  "--switch-variant-handle-height": "24px",
  "--switch-variant-track-border-color": "#79747E",
  "--switch-variant-handle-color": "var(--color-on-primary)",
  "--switch-variant-handle-active-color": "var(--color-primary)",
  "--switch-variant-handle-background": "#79747E",
  "--switch-variant-handle-active-background": "var(--color-on-primary)",
  "--switch-width": "40px",
  "--switch-height": "24px",
  "--switch-track-width": "38px",
  "--switch-track-height": "14.4px",
  "--switch-track-border-radius": "calc(20px * 2 / 3)",
  "--switch-handle-width": "20px",
  "--switch-handle-height": "20px",
  "--switch-ripple-size": "40px",
  "--switch-ripple-left": "-10px",
  "--switch-ripple-active-left": "10px",
  "--switch-loading-size": "16px",
  "--switch-variant-ripple-left": "-4px",
  "--switch-variant-ripple-active-left": "16px"
}, gM = {
  "--tab-inactive-color": "var(--color-on-surface-variant)",
  "--tab-padding": "12px",
  "--tab-active-color": "var(--color-primary)",
  "--tab-disabled-color": "var(--color-text-disabled)",
  "--tab-font-size": "var(--font-size-md)",
  "--tab-font-weight": "400",
  "--tab-active-font-size": "var(--font-size-md)",
  "--tab-active-font-weight": "400"
}, hM = {
  "--table-background": "var(--color-surface-container-low)",
  "--table-surface-low-background": "var(--color-surface-container-low)",
  "--table-plain-row-hover-background": "hsla(var(--hsl-on-surface), 0.04)",
  "--table-surface-low-row-hover-background": "var(--color-surface-container-highest)",
  "--table-tbody-tr-hover-background": "var(--color-surface-container-high)",
  "--table-border-radius": "2px",
  "--table-border": "thin solid var(--color-outline)",
  "--table-thead-border-bottom": "thin solid var(--color-outline)",
  "--table-thead-th-text-color": "rgba(0, 0, 0, 0.6)",
  "--table-thead-th-text-align": "left",
  "--table-thead-th-font-size": "14px",
  "--table-thead-th-font-weight": "500",
  "--table-thead-tr-border-bottom": "thin solid var(--color-outline)",
  "--table-tbody-tr-border-bottom": "thin solid var(--color-outline)",
  "--table-tbody-td-text-color": "#555",
  "--table-tbody-td-font-size": "14px",
  "--table-tbody-td-text-align": "left",
  "--table-row-height": "46px",
  "--table-row-padding": "8px 16px",
  "--table-footer-border-top": "thin solid var(--color-outline)"
}, bM = {
  "--tabs-background": "var(--color-body)",
  "--tabs-item-horizontal-height": "44px",
  "--tabs-item-vertical-height": "66px",
  "--tabs-radius": "2px",
  "--tabs-padding": "12px",
  "--tabs-indicator-size": "2px",
  "--tabs-indicator-border-radius": "0",
  "--tabs-indicator-background": "var(--color-primary)",
  "--tabs-indicator-inner-size": "100%",
  "--tabs-short-indicator-size": "3px",
  "--tabs-short-indicator-inner-size": "32px",
  "--tabs-short-indicator-border-radius": "3px"
}, yM = {
  "--time-picker-title-color": "#1D1B20",
  "--time-picker-title-hint-color": "var(--color-on-surface-variant)",
  "--time-picker-clock-container-background": "var(--color-surface-container-highest)",
  "--time-picker-title-background": "var(--color-surface-container-high)",
  "--time-picker-body-background": "var(--color-surface-container-high)",
  "--time-picker-clock-item-text-color": "#1D1B20",
  "--time-picker-border-radius": "20px",
  "--time-picker-title-padding": "20px 20px 16px",
  "--time-picker-actions-padding": "20px",
  "--time-picker-title-margin-bottom": "20px",
  "--time-picker-title-time-font-size": "40px",
  "--time-picker-title-ampm-border-radius": "8px",
  "--time-picker-title-time-padding": "8px 12px",
  "--time-picker-title-time-border-radius": "8px",
  "--time-picker-title-ampm-border": "thin solid #79747e",
  "--time-picker-title-ampm-button-padding": "8px",
  "--time-picker-title-time-background": "var(--color-surface-container-highest)",
  "--time-picker-title-inactive-opacity": "1",
  "--time-picker-title-time-active-background": "var(--color-primary-container)",
  "--time-picker-title-ampm-button-active-background": "var(--color-warning-container)",
  "--time-picker-font-size": "var(--font-size-md)",
  "--time-picker-min-width": "290px",
  "--time-picker-title-height": "105px",
  "--time-picker-title-hint-font-size": "14px",
  "--time-picker-title-time-margin": "0 5px",
  "--time-picker-title-ampm-margin-left": "10px",
  "--time-picker-clock-left": "27px",
  "--time-picker-clock-right": "27px",
  "--time-picker-clock-top": "27px",
  "--time-picker-clock-bottom": "27px",
  "--time-picker-clock-container-width": "256px",
  "--time-picker-clock-container-height": "256px",
  "--time-picker-clock-hand-height": "calc(50% - 4px)",
  "--time-picker-clock-hand-width": "2px",
  "--time-picker-clock-hand-bottom": "50%",
  "--time-picker-clock-hand-left": "calc(50% - 1px)",
  "--time-picker-clock-hand-background": "var(--color-primary)",
  "--time-picker-clock-hand-border-color": "var(--color-primary)",
  "--time-picker-clock-hand-before-width": "10px",
  "--time-picker-clock-hand-before-height": "10px",
  "--time-picker-clock-hand-before-border-width": "2px",
  "--time-picker-clock-hand-after-width": "4px",
  "--time-picker-clock-hand-after-height": "4px",
  "--time-picker-clock-item-height": "32px",
  "--time-picker-clock-item-width": "32px",
  "--time-picker-clock-item-active-background": "var(--color-primary)",
  "--time-picker-clock-item-active-color": "var(--color-on-primary)",
  "--time-picker-clock-item-disable-color": "rgba(0, 0, 0, 0.26)",
  "--time-picker-clock-item-disable-background": "#bdbdbd",
  "--time-picker-inner-left": "36px",
  "--time-picker-inner-right": "36px",
  "--time-picker-inner-top": "36px",
  "--time-picker-inner-bottom": "36px",
  "--time-picker-body-height": "288px",
  "--time-picker-title-time-container-justify-content": "flex-end"
}, wM = {
  "--tooltip-default-color": "var(--color-inverse-surface)",
  "--tooltip-opacity": "1",
  "--tooltip-border-radius": "4px",
  "--tooltip-font-size": "14px",
  "--tooltip-padding": "8px 16px",
  "--tooltip-offset": "10px",
  "--tooltip-primary-color": "var(--color-primary)",
  "--tooltip-info-color": "var(--color-info)",
  "--tooltip-success-color": "var(--color-success)",
  "--tooltip-warning-color": "var(--color-warning)",
  "--tooltip-danger-color": "var(--color-danger)",
  "--tooltip-default-text-color": "#fff",
  "--tooltip-primary-text-color": "var(--color-on-primary)",
  "--tooltip-info-text-color": "var(--color-on-info)",
  "--tooltip-success-text-color": "var(--color-on-success)",
  "--tooltip-warning-text-color": "var(--color-on-warning)",
  "--tooltip-danger-text-color": "var(--color-on-danger)"
}, kM = {
  "--tree-menu-background": "var(--color-surface-container)",
  "--tree-menu-border-color": "var(--color-outline)",
  "--tree-menu-item-text-color": "var(--color-on-surface-variant)",
  "--tree-menu-padding": "8px 8px",
  "--tree-menu-item-gap": "1px",
  "--tree-menu-item-height": "48px",
  "--tree-menu-item-padding": "0 16px",
  "--tree-menu-item-border-radius": "24px",
  "--tree-menu-item-indent": "24px",
  "--tree-menu-item-icon-size": "24px",
  "--tree-menu-item-icon-margin-right": "12px",
  "--tree-menu-item-label-font-size": "var(--font-size-md)",
  "--tree-menu-item-label-line-height": "1.5",
  "--tree-menu-group-label-height": "32px",
  "--tree-menu-group-label-padding": "0 16px",
  "--tree-menu-group-label-color": "var(--color-on-surface-variant)",
  "--tree-menu-group-label-font-size": "var(--font-size-sm)",
  "--tree-menu-divider-margin": "8px 0",
  "--tree-menu-divider-color": "rgba(0, 0, 0, 0.12)",
  "--tree-menu-item-hover-background": "rgba(0, 0, 0, 0.06)",
  "--tree-menu-item-pressed-background": "rgba(0, 0, 0, 0.1)",
  "--tree-menu-item-active-background": "hsla(var(--hsl-info-container), 0.72)",
  "--tree-menu-item-active-text-color": "var(--color-on-info-container)",
  "--tree-menu-item-disabled-opacity": "var(--opacity-disabled)",
  "--tree-menu-item-indicator-border-radius": "24px",
  "--tree-menu-item-indicator-active-transition-duration": "300ms",
  "--tree-menu-expand-icon-color": "var(--color-on-surface-variant)",
  "--tree-menu-expand-icon-size": "20px"
}, $M = {
  "--uploader-file-border-radius": "8px",
  "--uploader-action-background": "var(--color-surface-container-low)",
  "--uploader-file-name-background": "var(--color-surface-container-low)",
  "--uploader-file-cover-background": "var(--color-surface-container-low)",
  "--uploader-outlined-background": "transparent",
  "--uploader-filled-background": "var(--color-surface-container-highest)",
  "--uploader-outline-color": "var(--color-outline)",
  "--uploader-action-icon-color": "var(--color-on-surface-variant)",
  "--uploader-file-name-color": "var(--color-on-surface-variant)",
  "--uploader-action-icon-size": "24px",
  "--uploader-action-margin": "0 10px 10px 0",
  "--uploader-file-size": "80px",
  "--uploader-file-margin": "0 10px 10px 0",
  "--uploader-file-name-font-size": "12px",
  "--uploader-file-name-padding": "10px",
  "--uploader-file-text-align": "center",
  "--uploader-file-close-background": "rgba(0, 0, 0, 0.3)",
  "--uploader-file-close-size": "24px",
  "--uploader-file-close-icon-font-size": "14px",
  "--uploader-file-close-icon-color": "#fff",
  "--uploader-file-cover-fit": "cover",
  "--uploader-preview-video-width": "100vw",
  "--uploader-preview-video-height": "100vw",
  "--uploader-file-indicator-height": "4px",
  "--uploader-file-indicator-normal-color": "var(--color-disabled)",
  "--uploader-file-indicator-success-color": "var(--color-success)",
  "--uploader-file-indicator-error-color": "var(--color-danger)",
  "--uploader-file-progress-color": "var(--color-primary)",
  "--uploader-disabled-color": "var(--color-disabled)",
  "--uploader-disabled-text-color": "var(--color-text-disabled)",
  "--uploader-loading-background": "linear-gradient(90deg, hsla(0, 0%, 100%, 0), hsla(0, 0%, 100%, 0.3), hsla(0, 0%, 100%, 0))"
}, CM = { "--watermark-content-color": "#808080" }, SM = Object.defineProperty, Uv = Object.getOwnPropertySymbols, PM = Object.prototype.hasOwnProperty, OM = Object.prototype.propertyIsEnumerable, jv = (e, n, r) => n in e ? SM(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, Oe = (e, n) => {
  for (var r in n || (n = {})) PM.call(n, r) && jv(e, r, n[r]);
  if (Uv)
    for (var r of Uv(n)) OM.call(n, r) && jv(e, r, n[r]);
  return e;
}, zM = Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe(Oe({
  "--color-scheme": "light",
  "--font-size-xs": "10px",
  "--font-size-sm": "12px",
  "--font-size-md": "14px",
  "--font-size-lg": "16px",
  "--icon-size-xs": "16px",
  "--icon-size-sm": "18px",
  "--icon-size-md": "20px",
  "--icon-size-lg": "22px",
  "--hsl-body": "293, 100%, 98%",
  "--color-body": "hsla(var(--hsl-body), 1)",
  "--hsl-text": "0, 0%, 0%",
  "--color-text": "hsla(var(--hsl-text), 1)",
  "--hsl-primary": "256, 34%, 48%",
  "--color-primary": "hsla(var(--hsl-primary), 1)",
  "--hsl-info": "259, 11%, 40%",
  "--color-info": "hsla(var(--hsl-info), 1)",
  "--hsl-success": "77, 46%, 27%",
  "--color-success": "hsla(var(--hsl-success), 1)",
  "--hsl-warning": "340, 21%, 41%",
  "--color-warning": "hsla(var(--hsl-warning), 1)",
  "--hsl-danger": "3, 71%, 41%",
  "--color-danger": "hsla(var(--hsl-danger), 1)",
  "--hsl-on-primary": "0, 0%, 100%",
  "--color-on-primary": "hsla(var(--hsl-on-primary), 1)",
  "--hsl-on-info": "0, 0%, 100%",
  "--color-on-info": "hsla(var(--hsl-on-info), 1)",
  "--hsl-on-success": "0, 0%, 100%",
  "--color-on-success": "hsla(var(--hsl-on-success), 1)",
  "--hsl-on-warning": "0, 0%, 100%",
  "--color-on-warning": "hsla(var(--hsl-on-warning), 1)",
  "--hsl-on-danger": "0, 0%, 100%",
  "--color-on-danger": "hsla(var(--hsl-on-danger), 1)",
  "--hsl-primary-container": "263, 100%, 93%",
  "--color-primary-container": "hsla(var(--hsl-primary-container), 1)",
  "--hsl-info-container": "263, 65%, 92%",
  "--color-info-container": "hsla(var(--hsl-info-container), 1)",
  "--hsl-success-container": "77, 68%, 77%",
  "--color-success-container": "hsla(var(--hsl-success-container), 1)",
  "--hsl-warning-container": "342, 100%, 92%",
  "--color-warning-container": "hsla(var(--hsl-warning-container), 1)",
  "--hsl-danger-container": "4, 71%, 92%",
  "--color-danger-container": "hsla(var(--hsl-danger-container), 1)",
  "--hsl-on-primary-container": "261, 100%, 18%",
  "--color-on-primary-container": "hsla(var(--hsl-on-primary-container), 1)",
  "--hsl-on-info-container": "253, 26%, 13%",
  "--color-on-info-container": "hsla(var(--hsl-on-info-container), 1)",
  "--hsl-on-success-container": "79, 100%, 6%",
  "--color-on-success-container": "hsla(var(--hsl-on-success-container), 1)",
  "--hsl-on-warning-container": "338, 48%, 13%",
  "--color-on-warning-container": "hsla(var(--hsl-on-warning-container), 1)",
  "--hsl-on-danger-container": "3, 71%, 15%",
  "--color-on-danger-container": "hsla(var(--hsl-on-danger-container), 1)",
  "--hsl-disabled": "0, 0%, 88%",
  "--color-disabled": "hsla(var(--hsl-disabled), 1)",
  "--hsl-text-disabled": "0, 0%, 67%",
  "--color-text-disabled": "hsla(var(--hsl-text-disabled), 1)",
  "--hsl-surface-container": "276, 38%, 95%",
  "--color-surface-container": "hsla(var(--hsl-surface-container), 1)",
  "--hsl-surface-container-low": "278, 44%, 96%",
  "--color-surface-container-low": "hsla(var(--hsl-surface-container-low), 1)",
  "--hsl-surface-container-high": "276, 25%, 92%",
  "--color-surface-container-high": "hsla(var(--hsl-surface-container-high), 1)",
  "--hsl-surface-container-highest": "280, 17%, 90%",
  "--color-surface-container-highest": "hsla(var(--hsl-surface-container-highest), 1)",
  "--hsl-inverse-surface": "270, 6%, 20%",
  "--color-inverse-surface": "hsla(var(--hsl-inverse-surface), 1)",
  "--hsl-outline": "270, 11%, 79%",
  "--color-outline": "hsla(var(--hsl-outline), 1)",
  "--hsl-on-surface-variant": "264, 7%, 29%",
  "--color-on-surface-variant": "hsla(var(--hsl-on-surface-variant), 1)",
  "--opacity-disabled": "0.6",
  "--opacity-hover": "0.12",
  "--opacity-focus": "0.2",
  "--cubic-bezier": "cubic-bezier(0.25, 0.8, 0.5, 1)",
  "--shadow-key-umbra-opacity": "rgba(0, 0, 0, 0.2)",
  "--shadow-key-penumbra-opacity": "rgba(0, 0, 0, 0.14)",
  "--shadow-key-ambient-opacity": "rgba(0, 0, 0, 0.12)"
}, vI), aI), BI), HI), jI), UI), zI), fI), RI), mI), XI), iI), TI), gI), xI), aM), oM), pI), hI), wM), kM), bM), gM), hM), yI), rM), dI), cI), cM), tI), PI), QI), ZI), GI), EI), sI), iM), YI), dM), $M), yM), CI), SI), mM), nM), _I), eM), lI), uI), wI), kI), $I), OI), DI), II), MI), AI), NI), WI), VI), LI), FI), KI), qI), JI), tM), uM), fM), vM), pM), CM), oI), bI), lM), sM);
function TM(e, n = {}) {
  const { rootFontSize: r = 16, unitPrecision: t = 6 } = n;
  return hd(e, (a) => `${Number((a / r).toFixed(t))}rem`);
}
function EM(e, n = {}) {
  const { viewportWidth: r = 375, viewportUnit: t = "vmin", unitPrecision: a = 6 } = n;
  return hd(e, (o) => `${Number((o / r * 100).toFixed(a))}${t}`);
}
var DM = {
  dark: BD,
  md3Light: zM,
  md3Dark: rI,
  toViewport: EM,
  toRem: TM,
  convert: hd
}, p7 = null, Bu = DM, hr = [
  "12",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11"
], rr = [
  "00",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "20",
  "21",
  "22",
  "23"
], Yv = [
  "00",
  "05",
  "10",
  "15",
  "20",
  "25",
  "30",
  "35",
  "40",
  "45",
  "50",
  "55"
], l0 = {
  modelValue: String,
  elevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !1
  },
  hint: String,
  color: String,
  titleColor: String,
  format: {
    type: String,
    default: "ampm"
  },
  allowedTime: Object,
  min: String,
  max: String,
  useSeconds: Boolean,
  readonly: Boolean,
  "onUpdate:modelValue": V(),
  onChange: V()
}, s0 = (e, n) => e === "24hr" || n === "am", bd = (e, n, r) => {
  const t = hr.findIndex((o) => G(o) === G(r)), a = s0(e, n) ? r : rr[t];
  return {
    hourStr: a,
    hourNum: G(a)
  };
}, lr = (e) => {
  const [n, r, t] = e.split(":");
  return {
    hour: G(n),
    minute: G(r),
    second: G(t)
  };
}, u0 = (e) => {
  var n, r;
  const { time: t, format: a, ampm: o, hour: i, max: l, min: s, disableHour: u } = e, { hourStr: d, hourNum: c } = bd(a, o, i);
  let f = !1, v = !1;
  if (u.includes(d)) return !0;
  if (l && !s) {
    const { hour: g, minute: h } = lr(l);
    f = g === c && t > h;
  }
  if (!l && s) {
    const { hour: g, minute: h } = lr(s);
    f = g === c && t < h;
  }
  if (l && s) {
    const { hour: g, minute: h } = lr(l), { hour: m, minute: w } = lr(s);
    f = m === c && t < w || g === c && t > h;
  }
  return (n = e.allowedTime) != null && n.minutes && (v = (r = e.allowedTime) == null ? void 0 : r.minutes(t)), f || v;
}, d0 = (e) => {
  var n, r;
  const { time: t, format: a, ampm: o, hour: i, minute: l, max: s, min: u, disableHour: d } = e, { hourStr: c, hourNum: f } = bd(a, o, i);
  let v = !1, g = !1;
  if (d.includes(c)) return !0;
  if (s && !u) {
    const { hour: h, minute: m, second: w } = lr(s);
    v = h === f && m < l || m === l && t > w;
  }
  if (!s && u) {
    const { hour: h, minute: m, second: w } = lr(u);
    v = h === f && m > l || m === l && t > w;
  }
  if (s && u) {
    const { hour: h, minute: m, second: w } = lr(s), { hour: $, minute: y, second: T } = lr(u);
    v = h === f && m < l || $ === f && y > l || h === f && m === l && t > w || $ === f && y === l && t < T;
  }
  return (n = e.allowedTime) != null && n.seconds && (g = (r = e.allowedTime) == null ? void 0 : r.seconds(t)), v || g;
}, { n: BM, classes: IM } = te("time-picker");
function MM(e, n) {
  return b(), k("div", { class: p(e.n("clock")) }, [
    L("div", {
      class: p(e.n("clock-hand")),
      style: Z(e.handStyle)
    }, null, 6),
    (b(!0), k(Be, null, We(e.timeScales, (r, t) => (b(), k("div", {
      key: r,
      class: p(e.classes(e.n("clock-item"), [e.isActive(t, !1), e.n("clock-item--active")], [e.isDisable(r), e.n("clock-item--disable")])),
      style: Z(e.getStyle(t, r, !1))
    }, me(r), 7))), 128)),
    e.format === "24hr" && e.type === "hour" ? (b(), k("div", {
      key: 0,
      ref: "inner",
      class: p(e.n("clock-inner"))
    }, [(b(!0), k(Be, null, We(e.hours24, (r, t) => (b(), k("div", {
      key: r,
      class: p(e.classes(e.n("clock-item"), [e.isActive(t, !0), e.n("clock-item--active")], [e.isDisable(r), e.n("clock-item--disable")])),
      style: Z(e.getStyle(t, r, !0))
    }, me(r), 7))), 128))], 2)) : X("v-if", !0)
  ], 2);
}
var c0 = re({
  name: "Clock",
  props: {
    isInner: {
      type: Boolean,
      required: !0
    },
    rad: { type: Number },
    format: {
      type: String,
      default: "ampm"
    },
    allowedTime: { type: Object },
    time: {
      type: Object,
      required: !0
    },
    useSeconds: { type: Boolean },
    preventNextUpdate: { type: Boolean },
    type: {
      type: String,
      default: "hour"
    },
    ampm: {
      type: String,
      default: "am"
    },
    color: { type: String },
    min: { type: String },
    max: { type: String }
  },
  emits: ["update", "change-prevent-update"],
  setup(e, { emit: n }) {
    const r = O(null), t = O([]), a = O([]), o = C(() => ({
      transform: `rotate(${G(e.rad)}deg)`,
      height: e.isInner && e.type === "hour" ? "calc(50% - 40px)" : "calc(50% - 4px)",
      backgroundColor: u(),
      borderColor: u()
    })), i = C(() => {
      if (e.rad === void 0) return;
      const h = e.rad / 30;
      return h >= 0 ? h : h + 12;
    }), l = C(() => e.type === "hour" ? hr : Yv), s = (h, m) => {
      h = h ?? (e.type === "minute" ? e.time.minute : e.time.second);
      const w = e.type === "minute" ? u0 : d0, $ = {
        time: G(h),
        format: e.format,
        ampm: e.ampm,
        hour: e.time.hour,
        minute: G(e.time.minute),
        max: e.max,
        min: e.min,
        allowedTime: e.allowedTime,
        disableHour: t.value
      };
      return m && e.type === "minute" && Reflect.deleteProperty($, "minute"), w($);
    }, u = () => {
      if (i.value === void 0) return e.color;
      const h = e.isInner ? rr[i.value] : l.value[i.value];
      return l.value === Yv ? s() ? "var(--time-picker-clock-item-disable-background)" : e.color : c(h) ? "var(--time-picker-clock-item-disable-background)" : e.color;
    }, d = (h, m) => m ? i.value === h && e.isInner : i.value === h && (!e.isInner || e.type !== "hour"), c = (h) => {
      if (e.type === "hour") {
        if (s0(e.format, e.ampm)) return t.value.includes(h);
        const m = hr.findIndex((w) => w === h);
        return a.value.includes(m);
      }
      return s(h, !0);
    }, f = (h, m, w) => {
      const $ = 2 * Math.PI / 12 * h - Math.PI / 2, y = 50 * (1 + Math.cos($)), T = 50 * (1 + Math.sin($)), z = () => d(h, w) ? c(m) ? {
        backgroundColor: "var(--time-picker-clock-item-disable-background)",
        color: "var(--time-picker-clock-item-disable-color)"
      } : {
        backgroundColor: e.color,
        color: void 0
      } : {
        backgroundColor: void 0,
        color: void 0
      }, { backgroundColor: P, color: R } = z();
      return {
        left: `${y}%`,
        top: `${T}%`,
        backgroundColor: P,
        color: R
      };
    }, v = () => {
      const { width: h, height: m } = $n(r.value);
      return {
        width: h,
        height: m
      };
    }, g = () => {
      if (i.value === void 0) return;
      const h = e.ampm === "am" ? hr : rr;
      return Zr(h[i.value], 2, "0");
    };
    return ge([i, () => e.isInner], ([h, m], [w, $]) => {
      if (h === w && m === $ || e.type !== "hour" || i.value === void 0) return;
      const y = m ? rr[i.value] : g(), T = e.useSeconds ? `:${e.time.second}` : "", z = `${y}:${e.time.minute}${T}`;
      e.preventNextUpdate || n("update", z), n("change-prevent-update");
    }), ge(() => e.rad, (h, m) => {
      if (e.type === "hour" || h === void 0 || m === void 0) return;
      const w = h / 6 >= 0 ? h / 6 : h / 6 + 60;
      if (w === (m / 6 >= 0 ? m / 6 : m / 6 + 60)) return;
      let $;
      const { hourStr: y } = bd(e.format, e.ampm, e.time.hour);
      if (e.type === "minute" && ($ = `${y}:${on().minute(w).format("mm")}${e.useSeconds ? `:${e.time.second}` : ""}`), e.type === "second") {
        const T = on().second(w).format("ss"), z = e.useSeconds ? `:${T}` : "";
        $ = `${y}:${e.time.minute}${z}`;
      }
      n("update", $);
    }), ge([
      () => e.max,
      () => e.min,
      () => e.allowedTime
    ], ([h, m, w]) => {
      if (t.value = [], h && !m) {
        const { hour: $ } = lr(h), y = hr.filter((z) => G(z) > $), T = rr.filter((z) => G(z) > $);
        t.value = [...y, ...T];
      }
      if (!h && m) {
        const { hour: $ } = lr(m), y = hr.filter((z) => G(z) < $), T = rr.filter((z) => G(z) < $);
        t.value = [...y, ...T];
      }
      if (h && m) {
        const { hour: $ } = lr(h), { hour: y } = lr(m), T = hr.filter((P) => G(P) < y || G(P) > $), z = rr.filter((P) => G(P) < y || G(P) > $);
        t.value = [...T, ...z];
      }
      if (w?.hours) {
        const { hours: $ } = w, y = hr.filter((z) => !$(G(z))), T = rr.filter((z) => !$(G(z)));
        t.value = [.../* @__PURE__ */ new Set([
          ...t.value,
          ...y,
          ...T
        ])];
      }
      a.value = t.value.map(($) => rr.findIndex((y) => $ === y)).filter(($) => $ >= 0);
    }, {
      immediate: !0,
      deep: !0
    }), {
      n: BM,
      classes: IM,
      hours24: rr,
      timeScales: l,
      inner: r,
      handStyle: o,
      disableHour: t,
      isActive: d,
      isDisable: c,
      getSize: v,
      getStyle: f,
      activeItemIndex: i
    };
  }
});
c0.render = MM;
var AM = c0, { name: NM, n: RM, classes: VM } = te("time-picker");
function LM(e, n) {
  var r;
  const t = Q("clock");
  return b(), k("div", {
    ref: "picker",
    class: p(e.classes(e.n(), e.formatElevation(e.elevation, 2)))
  }, [
    L("div", {
      class: p(e.n("title")),
      style: Z({ background: e.titleColor || e.color })
    }, [L("div", { class: p(e.n("title-hint")) }, me((r = e.hint) != null ? r : (e.pt ? e.pt : e.t)("timePickerHint")), 3), L("div", { class: p(e.n("title-time-container")) }, [L("div", { class: p(e.n("title-time")) }, [
      L("div", {
        class: p(e.classes(e.n("title-btn"), [e.type === "hour", e.n("title-btn--active")])),
        onClick: n[0] || (n[0] = (a) => e.checkPanel("hour"))
      }, me(e.time.hour), 3),
      L("span", { class: p(e.n("title-splitter")) }, ":", 2),
      L("div", {
        class: p(e.classes(e.n("title-btn"), [e.type === "minute", e.n("title-btn--active")])),
        onClick: n[1] || (n[1] = (a) => e.checkPanel("minute"))
      }, me(e.time.minute), 3),
      e.useSeconds ? (b(), k("span", {
        key: 0,
        class: p(e.n("title-splitter"))
      }, ":", 2)) : X("v-if", !0),
      e.useSeconds ? (b(), k("div", {
        key: 1,
        class: p(e.classes(e.n("title-btn"), [e.type === "second", e.n("title-btn--active")])),
        onClick: n[2] || (n[2] = (a) => e.checkPanel("second"))
      }, me(e.time.second), 3)) : X("v-if", !0)
    ], 2), e.format === "ampm" ? (b(), k("div", {
      key: 0,
      class: p(e.n("title-ampm"))
    }, [L("div", {
      class: p(e.classes(e.n("title-btn"), [e.ampm === "am", e.n("title-btn--active")])),
      onClick: n[3] || (n[3] = (a) => e.checkAmpm("am"))
    }, " AM ", 2), L("div", {
      class: p(e.classes(e.n("title-btn"), [e.ampm === "pm", e.n("title-btn--active")])),
      onClick: n[4] || (n[4] = (a) => e.checkAmpm("pm"))
    }, " PM ", 2)], 2)) : X("v-if", !0)], 2)], 6),
    L("div", { class: p(e.n("body")) }, [L("div", {
      ref: "container",
      class: p(e.n("clock-container")),
      onTouchstart: n[5] || (n[5] = (...a) => e.moveHand && e.moveHand(...a)),
      onTouchmove: n[6] || (n[6] = (...a) => e.moveHand && e.moveHand(...a)),
      onTouchend: n[7] || (n[7] = (...a) => e.end && e.end(...a))
    }, [U(bn, { name: `${e.n()}-panel-fade` }, {
      default: le(() => [(b(), $e(t, {
        key: e.type,
        ref: "inner",
        type: e.type,
        ampm: e.ampm,
        color: e.color,
        "is-inner": e.isInner,
        format: e.format,
        "allowed-time": e.allowedTime,
        rad: e.getRad,
        time: e.time,
        "prevent-next-update": e.isPreventNextUpdate,
        "use-seconds": e.useSeconds,
        max: e.max,
        min: e.min,
        onUpdate: e.update,
        onChangePreventUpdate: e.changePreventUpdate
      }, null, 8, [
        "type",
        "ampm",
        "color",
        "is-inner",
        "format",
        "allowed-time",
        "rad",
        "time",
        "prevent-next-update",
        "use-seconds",
        "max",
        "min",
        "onUpdate",
        "onChangePreventUpdate"
      ]))]),
      _: 1
    }, 8, ["name"])], 34)], 2),
    e.$slots.actions ? (b(), k("div", {
      key: 0,
      class: p(e.n("actions"))
    }, [F(e.$slots, "actions")], 2)) : X("v-if", !0)
  ], 2);
}
var f0 = re({
  name: NM,
  components: { Clock: AM },
  props: l0,
  setup(e) {
    const n = O(null), r = O(null), t = O(null), a = O(!1), o = O(!1), i = O(!1), l = O(!1), s = O(!1), u = O(!1), d = O(!1), c = O(0), f = O(0), v = O(), g = O("hour"), h = O("am"), m = O({
      hour: "00",
      minute: "00",
      second: "00"
    }), w = Cn({
      x: 0,
      y: 0
    }), $ = Cn({
      x: [],
      y: []
    }), y = C(() => g.value === "hour" ? v.value : g.value === "minute" ? c.value : f.value), { t: T } = $r();
    ge(() => e.modelValue, (J) => {
      if (J === void 0 || J === "") {
        z();
        return;
      }
      const { hour: ne, minute: pe, second: ze } = lr(J), W = on().hour(ne).format("hh"), ae = on().hour(ne).format("HH"), Ee = on().minute(pe).format("mm"), je = on().second(ze).format("ss");
      v.value = (W === "12" ? 0 : G(W)) * 30, c.value = G(Ee) * 6, f.value = G(je) * 6, m.value = D(J), e.format !== "24hr" && (h.value = Zr(`${ne}`, 2, "0") === ae && rr.includes(ae) ? "pm" : "am"), a.value = e.format === "24hr" && rr.includes(ae);
    }, { immediate: !0 });
    function z() {
      v.value = void 0, c.value = 0, f.value = 0, m.value = {
        hour: "00",
        minute: "00",
        second: "00"
      }, h.value = "am";
    }
    function P(J) {
      S(e["onUpdate:modelValue"], J), S(e.onChange, J);
    }
    function R(J) {
      return J * 57.29577951308232;
    }
    function H(J) {
      l.value = !1, d.value = !1, g.value = J;
    }
    function I(J) {
      const { disableHour: ne } = t.value, pe = hr.findIndex((W) => G(W) === G(m.value.hour)), ze = J === "am" ? hr : rr;
      return [...ze.slice(pe), ...ze.slice(0, pe)].find((W, ae) => (o.value = ae !== 0, !ne.includes(W)));
    }
    function N(J) {
      if (e.readonly) return;
      h.value = J;
      const ne = I(J);
      if (!ne) return;
      const pe = e.useSeconds ? `:${m.value.second}` : "";
      P(`${Zr(ne, 2, "0")}:${m.value.minute}${pe}`);
    }
    function E(J, ne) {
      const pe = J >= $.x[0] && J <= $.x[1], ze = ne >= $.y[0] && ne <= $.y[1];
      return pe && ze;
    }
    function D(J) {
      const ne = e.format === "24hr" ? "HH" : "hh", { hour: pe, minute: ze, second: W } = lr(J);
      return {
        hour: on().hour(pe).format(ne),
        minute: on().minute(ze).format("mm"),
        second: on().second(W).format("ss")
      };
    }
    function A(J) {
      const ne = J / 30;
      return ne >= 0 ? ne : ne + 12;
    }
    function M() {
      const { width: J, height: ne } = t.value.getSize();
      return {
        rangeXMin: w.x - J / 2 - 8,
        rangeXMax: w.x + J / 2 + 8,
        rangeYMin: w.y - ne / 2 - 8,
        rangeYMax: w.y + ne / 2 + 8
      };
    }
    function B(J, ne, pe) {
      const { disableHour: ze } = t.value;
      i.value = E(J, ne);
      const W = Math.round(pe / 30) * 30 + 90, ae = A(W), Ee = a.value ? hr[ae] : rr[ae];
      if (ze.includes(Ee) || (a.value = e.format === "24hr" ? E(J, ne) : !1), a.value !== i.value) return;
      const je = a.value || h.value === "pm" ? rr[ae] : hr[ae];
      u.value = ze.includes(je), !u.value && (v.value = W, l.value = !0);
    }
    function j(J) {
      const { disableHour: ne } = t.value, pe = Math.round(J / 6) * 6 + 90, ze = {
        time: pe / 6 >= 0 ? pe / 6 : pe / 6 + 60,
        format: e.format,
        ampm: h.value,
        hour: m.value.hour,
        max: e.max,
        min: e.min,
        disableHour: ne,
        allowedTime: e.allowedTime
      };
      d.value = u0(ze), !d.value && (c.value = pe, s.value = !0);
    }
    function Y(J) {
      const { disableHour: ne } = t.value, pe = Math.round(J / 6) * 6 + 90, ze = {
        time: pe / 6 >= 0 ? pe / 6 : pe / 6 + 60,
        format: e.format,
        ampm: h.value,
        hour: m.value.hour,
        minute: G(m.value.minute),
        max: e.max,
        min: e.min,
        disableHour: ne,
        allowedTime: e.allowedTime
      };
      d0(ze) || (f.value = pe);
    }
    function q() {
      const { left: J, top: ne, width: pe, height: ze } = $n(n.value);
      if (w.x = J + pe / 2, w.y = ne + ze / 2, g.value === "hour" && e.format === "24hr") {
        const { rangeXMin: W, rangeXMax: ae, rangeYMin: Ee, rangeYMax: je } = M();
        $.x = [W, ae], $.y = [Ee, je];
      }
    }
    function ce(J) {
      if (Ze(J), e.readonly) return;
      q();
      const { clientX: ne, clientY: pe } = J.touches[0], ze = ne - w.x, W = pe - w.y, ae = Math.round(R(Math.atan2(W, ze)));
      g.value === "hour" ? B(ne, pe, ae) : g.value === "minute" ? j(ae) : Y(ae);
    }
    function he() {
      if (!e.readonly) {
        if (g.value === "hour" && l.value) {
          g.value = "minute";
          return;
        }
        g.value === "minute" && e.useSeconds && s.value && (g.value = "second");
      }
    }
    function de() {
      o.value = !1;
    }
    return {
      getRad: y,
      time: m,
      container: n,
      inner: t,
      picker: r,
      isInner: a,
      type: g,
      ampm: h,
      isPreventNextUpdate: o,
      n: RM,
      classes: VM,
      t: mn,
      pt: T,
      moveHand: ce,
      checkPanel: H,
      checkAmpm: N,
      end: he,
      update: P,
      changePreventUpdate: de,
      formatElevation: Tn
    };
  }
});
f0.render = LM;
var Bl = f0;
se(Bl);
fe(Bl, l0);
var m7 = Bl, Iu = Bl, v0 = {
  active: [Number, String],
  options: {
    type: Array,
    default: () => []
  },
  expandedValues: Array,
  valueKey: {
    type: String,
    default: "value"
  },
  labelKey: {
    type: String,
    default: "label"
  },
  iconKey: {
    type: String,
    default: "icon"
  },
  childrenKey: {
    type: String,
    default: "children"
  },
  accordion: Boolean,
  indent: { type: [String, Number] },
  ripple: {
    type: Boolean,
    default: !1
  },
  bordered: Boolean,
  disabled: Boolean,
  onChange: V(),
  "onUpdate:active": V(),
  "onUpdate:expandedValues": V()
}, { n: Xn, classes: Wv } = te("tree-menu");
function FM(e, n) {
  const r = Q("maybe-v-node"), t = Q("var-tree-menu-option"), a = Q("var-collapse-transition");
  return b(), k("div", { class: p(e.n("option")) }, [e.option.type === "divider" ? (b(), k("div", {
    key: 0,
    class: p(e.n("divider"))
  }, null, 2)) : e.option.type === "group" ? (b(), k(Be, { key: 1 }, [U(r, { is: e.renderGroupLabel() }, null, 8, ["is"]), L("div", null, [(b(!0), k(Be, null, We(e.option.children, (o) => (b(), $e(t, {
    key: o.value,
    option: o,
    ripple: e.ripple,
    onSelect: e.onSelect,
    onToggle: e.onToggle
  }, null, 8, [
    "option",
    "ripple",
    "onSelect",
    "onToggle"
  ]))), 128))])], 64)) : (b(), $e(r, {
    key: 2,
    is: e.renderItem()
  }, null, 8, ["is"])), e.option.hasChildren ? (b(), $e(a, {
    key: 3,
    expand: e.option.expanded
  }, {
    default: le(() => [L("div", { class: p(e.n("children")) }, [(b(!0), k(Be, null, We(e.option.children, (o) => (b(), $e(t, {
      key: o.value,
      option: o,
      ripple: e.ripple,
      onSelect: e.onSelect,
      onToggle: e.onToggle
    }, null, 8, [
      "option",
      "ripple",
      "onSelect",
      "onToggle"
    ]))), 128))], 2)]),
    _: 1
  }, 8, ["expand"])) : X("v-if", !0)], 2);
}
var p0 = re({
  name: "VarTreeMenuOption",
  components: {
    VarCollapseTransition: Oo,
    VarIcon: Je,
    MaybeVNode: ir
  },
  directives: { Ripple: pn },
  props: {
    option: {
      type: Object,
      required: !0
    },
    ripple: Boolean,
    onSelect: V(),
    onToggle: V()
  },
  setup(e) {
    function n() {
      if (!e.option.disabled) {
        if (e.option.hasChildren) {
          S(e.onToggle, e.option);
          return;
        }
        S(e.onSelect, e.option);
      }
    }
    function r() {
      const s = a(), u = e.option.option.render;
      return u ? u({ node: s }, e.option.option, e.option.active) : s;
    }
    function t() {
      const s = i();
      if (s)
        return Fn("div", { class: Xn("group-label") }, [Fn(ir, { is: s })]);
    }
    function a() {
      return qe(Fn("div", {
        class: Wv(Xn("item"), [e.option.active, Xn("--item-active")], [e.option.activePath, Xn("--item-active-path")], [e.option.disabled, Xn("--item-disabled")], [e.ripple && !e.option.disabled, Xn("--item-ripple-enabled")]),
        style: { "--tree-menu-level": e.option.level },
        onClick: n
      }, [Fn("span", { class: Xn("item-indicator") }), Fn("span", { class: Xn("item-content") }, [
        o(),
        Fn("span", { class: Xn("label") }, [Fn(ir, { is: i() })]),
        l()
      ])]), [[pn, { disabled: !e.ripple || e.option.disabled }]]);
    }
    function o() {
      const s = or(e.option.icon, e.option.option, e.option.active);
      if (s)
        return Fn("span", { class: Xn("icon-container") }, [On(s) ? Fn(Je, {
          class: Xn("icon"),
          name: s,
          namespace: e.option.option.namespace,
          varTreeMenuCover: ""
        }) : Fn(ir, {
          class: Xn("icon"),
          is: s
        })]);
    }
    function i() {
      return or(e.option.label, e.option.option, e.option.active);
    }
    function l() {
      return e.option.hasChildren ? Fn("span", { class: Wv(Xn("expand-icon"), [e.option.expanded, Xn("--expand-icon-expanded")]) }, [Fn(Je, {
        name: "chevron-down",
        varTreeMenuCover: ""
      })]) : Fn("span", { class: Xn("expand-placeholder") });
    }
    return {
      renderGroupLabel: t,
      renderItem: r,
      n: Xn
    };
  }
});
p0.render = FM;
var HM = p0, { name: UM, n: jM, classes: YM } = te("tree-menu");
function WM(e, n) {
  const r = Q("tree-menu-option");
  return b(), k("nav", {
    class: p(e.classes(e.n(), e.n("$--box"), [e.bordered, e.n("--border")])),
    style: Z(e.styles)
  }, [
    e.$slots.start ? F(e.$slots, "start", { key: 0 }) : X("v-if", !0),
    (b(!0), k(Be, null, We(e.treeMeta.options, (t) => (b(), $e(r, {
      key: t.value,
      option: t,
      ripple: e.ripple,
      onSelect: e.handleSelect,
      onToggle: e.handleToggle
    }, null, 8, [
      "option",
      "ripple",
      "onSelect",
      "onToggle"
    ]))), 128)),
    e.$slots.end ? F(e.$slots, "end", { key: 1 }) : X("v-if", !0)
  ], 6);
}
var m0 = re({
  name: UM,
  components: { TreeMenuOption: HM },
  props: v0,
  setup(e) {
    const n = wn(e, "active"), r = wn(e, "expandedValues", { defaultValue: [] }), t = O({
      options: [],
      optionByValue: /* @__PURE__ */ new Map()
    }), a = C(() => e.indent == null ? {} : { "--tree-menu-item-indent": Te(e.indent) });
    ge(() => [
      e.options,
      e.valueKey,
      e.labelKey,
      e.iconKey,
      e.childrenKey
    ], () => {
      t.value = o(), i();
    }, { immediate: !0 }), ge(() => n.value, (v) => {
      if (v == null) {
        r.value = [];
        return;
      }
      d(v);
    }, { immediate: !0 }), ge([
      n,
      r,
      () => e.disabled
    ], () => {
      i();
    }, { immediate: !0 });
    function o() {
      const v = /* @__PURE__ */ new Map(), g = h(e.options);
      g.forEach(m);
      function h(w, $, y = 0) {
        return w.reduce((T, z) => {
          if (z.show === !1) return T;
          const P = z.type, R = z[e.valueKey], H = z[e.childrenKey], I = {
            option: z,
            type: P,
            value: R,
            label: z[e.labelKey],
            icon: z[e.iconKey],
            active: !1,
            activePath: !1,
            disabled: !1,
            expanded: !1,
            hasChildren: !1,
            children: [],
            parent: $,
            level: y
          }, N = P === "group" ? y : y + 1;
          return I.children = Ke(H) ? h(H, I, N) : [], I.hasChildren = !P && I.children.length > 0, T.push(I), T;
        }, []);
      }
      function m(w) {
        v.set(w.value, w), w.children.forEach(m);
      }
      return {
        options: g,
        optionByValue: v
      };
    }
    function i() {
      var v;
      const g = new Set((v = r.value) != null ? v : []), h = n.value == null ? void 0 : t.value.optionByValue.get(n.value), m = new Set(h ? u(h) : []);
      t.value.options.forEach((w) => {
        l(w, g, m);
      });
    }
    function l(v, g, h) {
      v.active = n.value === v.value, v.activePath = h.has(v.value), v.disabled = e.disabled || !!v.option.disabled, v.expanded = g.has(v.value), v.children.forEach((m) => {
        l(m, g, h);
      });
    }
    function s(v) {
      const g = [];
      function h(m) {
        g.push(m.value), m.children.forEach(h);
      }
      return v.children.forEach(h), g;
    }
    function u(v) {
      const g = [];
      let h = v.parent;
      for (; h; )
        g.push(h.value), h = h.parent;
      return g;
    }
    function d(v) {
      const g = t.value.optionByValue.get(v);
      if (!g) return;
      const h = new Set(r.value);
      u(g).forEach((m) => {
        h.add(m);
      }), r.value = [...h];
    }
    function c(v) {
      n.value !== v.value && (n.value = v.value, S(e.onChange, v.value, v.option));
    }
    function f(v) {
      const g = new Set(r.value);
      if (g.has(v.value)) {
        g.delete(v.value), s(v).forEach((h) => g.delete(h)), r.value = [...g];
        return;
      }
      e.accordion && (v.parent ? v.parent.children : t.value.options).forEach((h) => {
        h.value !== v.value && (g.delete(h.value), s(h).forEach((m) => g.delete(m)));
      }), g.add(v.value), r.value = [...g];
    }
    return {
      n: jM,
      classes: YM,
      treeMeta: t,
      styles: a,
      handleSelect: c,
      handleToggle: f
    };
  }
});
m0.render = WM;
var Il = m0;
se(Il);
fe(Il, v0);
var g7 = Il, Mu = Il, g0 = {
  modelValue: {
    type: Array,
    default: () => []
  },
  accept: {
    type: String,
    default: "image/*"
  },
  capture: {
    type: [String, Boolean],
    default: void 0
  },
  multiple: Boolean,
  readonly: Boolean,
  disabled: Boolean,
  elevation: {
    type: [
      Boolean,
      Number,
      String
    ],
    default: !0
  },
  variant: {
    type: String,
    default: "standard"
  },
  resolveType: {
    type: String,
    default: "default"
  },
  removable: {
    type: Boolean,
    default: !0
  },
  maxlength: [Number, String],
  maxsize: [Number, String],
  previewed: {
    type: Boolean,
    default: !0
  },
  ripple: {
    type: Boolean,
    default: !0
  },
  validateTrigger: {
    type: Array,
    default: () => ["onChange", "onRemove"]
  },
  rules: [
    Array,
    Function,
    Object
  ],
  hideList: Boolean,
  preventDefaultPreview: Boolean,
  onClickAction: V(),
  onBeforeFilter: V(),
  onBeforeRead: V(),
  onAfterRead: V(),
  onBeforeRemove: V(),
  onRemove: V(),
  onOversize: V(),
  onPreview: V(),
  "onUpdate:modelValue": V()
}, uo = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: KM, n: qM, classes: XM } = te("uploader"), GM = 0, ZM = ["onClick"], JM = ["onClick"], QM = ["src", "alt"], xM = ["tabindex"], _M = [
  "multiple",
  "accept",
  "capture",
  "disabled"
], eA = ["src"];
function nA(e, n) {
  const r = Q("var-icon"), t = Q("var-hover-overlay"), a = Q("var-form-details"), o = Q("var-popup"), i = _e("ripple"), l = _e("hover");
  return b(), k("div", { class: p(e.classes(e.n(), e.n("$--box"))) }, [
    L("div", { class: p(e.n("file-list")) }, [(b(!0), k(Be, null, We(e.files, (s) => qe((b(), k("div", {
      key: s.id,
      class: p(e.classes(e.n("file"), [e.variant === "standard", e.formatElevation(e.elevation, 2)], [e.variant === "outlined", e.n("--outlined")], [e.variant === "filled", e.n("--filled")], [s.state === "loading", e.n("--loading")])),
      onClick: (u) => e.preview(s)
    }, [
      L("div", { class: p(e.n("file-name")) }, me(s.name || s.url), 3),
      e.removable ? F(e.$slots, "remove-button", {
        key: 0,
        remove: () => {
          e.handleRemove(s);
        }
      }, () => [L("div", {
        class: p(e.n("file-close")),
        onClick: Nn((u) => e.handleRemove(s), ["stop"])
      }, [U(r, {
        class: p(e.n("file-close-icon")),
        "var-uploader-cover": "",
        name: "delete"
      }, null, 8, ["class"])], 10, JM)]) : X("v-if", !0),
      s.cover ? (b(), k("img", {
        key: 1,
        role: "img",
        class: p(e.n("file-cover")),
        style: Z({ objectFit: s.fit }),
        src: s.cover,
        alt: s.name
      }, null, 14, QM)) : X("v-if", !0),
      L("div", { class: p(e.n("file-indicator")) }, [L("div", {
        class: p(e.classes(e.n("progress"), [s.state === "success", e.n("--success")], [s.state === "error", e.n("--error")])),
        style: Z({ width: s.state === "success" || s.state === "error" ? "100%" : `${s.progress}%` })
      }, null, 6)], 2)
    ], 10, ZM)), [[i, { disabled: e.disabled || e.formDisabled || e.readonly || e.formReadonly || !e.ripple }]])), 128)), !e.maxlength || e.modelValue.length < e.toNumber(e.maxlength) ? qe((b(), k("div", {
      key: 0,
      ref: "actionRef",
      class: p(e.classes(e.n("--outline-none"), [!e.$slots.default, e.n("action")], [!e.$slots.default && e.variant === "standard", e.formatElevation(e.elevation, 2)], [!e.$slots.default && e.variant === "outlined", e.n("--outlined")], [!e.$slots.default && e.variant === "filled", e.n("--filled")], [e.disabled || e.formDisabled, e.n("--disabled")])),
      tabindex: e.disabled || e.formDisabled ? void 0 : "0",
      onClick: n[2] || (n[2] = (...s) => e.handleActionClick && e.handleActionClick(...s)),
      onFocus: n[3] || (n[3] = (s) => e.isFocusing = !0),
      onBlur: n[4] || (n[4] = (s) => e.isFocusing = !1)
    }, [L("input", {
      ref: "input",
      type: "file",
      class: p(e.n("action-input")),
      multiple: e.multiple,
      accept: e.accept,
      capture: e.capture,
      disabled: e.disabled || e.formDisabled || e.readonly || e.formReadonly,
      onChange: n[0] || (n[0] = (...s) => e.handleChange && e.handleChange(...s)),
      onClick: n[1] || (n[1] = Nn(() => {
      }, ["stop"]))
    }, null, 42, _M), F(e.$slots, "default", {}, () => [U(r, {
      class: p(e.n("action-icon")),
      "var-uploader-cover": "",
      name: "plus"
    }, null, 8, ["class"]), U(t, {
      hovering: e.hovering && !e.disabled && !e.formDisabled && !e.readonly && !e.formReadonly,
      focusing: e.isFocusing && !e.disabled && !e.formDisabled && !e.readonly && !e.formReadonly
    }, null, 8, ["hovering", "focusing"])])], 42, xM)), [[i, { disabled: e.disabled || e.formDisabled || e.readonly || e.formReadonly || !e.ripple || !!e.$slots.default }], [
      l,
      e.handleHovering,
      "desktop"
    ]]) : X("v-if", !0)], 2),
    U(a, {
      "error-message": e.errorMessage,
      "extra-message": e.maxlengthText
    }, Or({ _: 2 }, [e.$slots["extra-message"] ? {
      name: "extra-message",
      fn: le(() => [F(e.$slots, "extra-message")]),
      key: "0"
    } : void 0]), 1032, ["error-message", "extra-message"]),
    U(o, {
      show: e.showPreview,
      "onUpdate:show": n[5] || (n[5] = (s) => e.showPreview = s),
      class: p(e.n("preview")),
      "var-uploader-cover": "",
      position: "center",
      onClosed: n[6] || (n[6] = (s) => e.currentPreview = null)
    }, {
      default: le(() => {
        var s, u;
        return [e.currentPreview && e.isHTMLSupportVideo((s = e.currentPreview) == null ? void 0 : s.url) ? (b(), k("video", {
          key: 0,
          class: p(e.n("preview-video")),
          playsinline: "true",
          "webkit-playsinline": "true",
          "x5-playsinline": "true",
          "x5-video-player-type": "h5",
          "x5-video-player-fullscreen": "false",
          controls: "",
          src: (u = e.currentPreview) == null ? void 0 : u.url
        }, null, 10, eA)) : X("v-if", !0)];
      }),
      _: 1
    }, 8, ["show", "class"])
  ], 2);
}
var h0 = re({
  name: KM,
  directives: {
    Ripple: pn,
    Hover: Wn
  },
  components: {
    VarIcon: Je,
    VarPopup: st,
    VarFormDetails: Hn,
    VarHoverOverlay: Zn
  },
  props: g0,
  setup(e) {
    const n = O(!1), r = O(null), t = O(null), a = O(!1), o = O(null), i = C(() => {
      const { maxlength: de, modelValue: { length: J } } = e;
      return tr(de) ? `${J} / ${de}` : "";
    }), { form: l, bindForm: s } = Kn(), { errorMessage: u, validateWithTrigger: d, validate: c, resetValidation: f } = xn(), { hovering: v, handleHovering: g } = sr(), h = C(() => {
      const { modelValue: de, hideList: J } = e;
      return J ? [] : de;
    });
    let m = !1;
    const w = {
      getSuccess: A,
      getError: M,
      getLoading: B
    };
    S(s, {
      validate: ce,
      resetValidation: f,
      reset: he
    }), xe(() => window, "keydown", $), xe(() => window, "keyup", y), ge(() => e.modelValue, () => {
      !m && q("onChange"), m = !1;
    }, { deep: !0 });
    function $(de) {
      n.value && ((de.key === " " || de.key === "Enter") && de.preventDefault(), de.key === "Enter" && r.value.click());
    }
    function y(de) {
      !n.value || de.key !== " " || (de.preventDefault(), r.value.click());
    }
    function T(de) {
      const { disabled: J, previewed: ne, preventDefaultPreview: pe, onPreview: ze } = e;
      if (l?.disabled.value || J || !ne || (S(ze, Cn(de)), pe)) return;
      const { url: W } = de;
      if (Bc(W)) {
        za(W);
        return;
      }
      Ic(W) && (o.value = de, a.value = !0);
    }
    function z(de) {
      return {
        id: GM++,
        url: "",
        cover: "",
        name: de.name,
        file: de,
        progress: 0
      };
    }
    function P(de) {
      const { files: J } = de.target;
      return Array.from(J);
    }
    function R(de) {
      return uo(this, null, function* () {
        const J = de.file;
        if (e.resolveType === "default" && J.type.startsWith("image") || e.resolveType === "data-url") {
          const ne = yield Y0(J);
          de.cover = ne, de.url = ne;
        }
        return de;
      });
    }
    function H(de) {
      return de.map(R);
    }
    function I(de) {
      const { onBeforeRead: J } = e;
      return de.map((ne) => new Promise((pe) => {
        J || pe({
          valid: !0,
          varFile: ne
        });
        const ze = qr(S(J, Cn(ne)));
        Promise.all(ze).then((W) => {
          pe({
            valid: W.every(Boolean),
            varFile: ne
          });
        });
      }));
    }
    function N(de) {
      return uo(this, null, function* () {
        const { maxsize: J, maxlength: ne, modelValue: pe, onOversize: ze, onAfterRead: W, onBeforeFilter: ae, readonly: Ee, disabled: je } = e;
        if (l?.disabled.value || l?.readonly.value || je || Ee) return;
        const nn = (ve) => ve.filter((x) => x.file.size > G(J) ? (S(ze, Cn(x)), !1) : !0), Xe = (ve) => {
          const x = Math.min(ve.length, G(ne) - pe.length);
          return ve.slice(0, x);
        }, en = (ve) => uo(null, null, function* () {
          if (!ae) return ve;
          const x = qr(ae);
          for (const ue of x) ve = yield ue(ve);
          return ve;
        });
        let tn = P(de).map(z);
        tn = yield en(tn), tn = J != null ? nn(tn) : tn, tn = ne != null ? Xe(tn) : tn;
        const ke = yield Promise.all(H(tn)), _ = (yield Promise.all(I(ke))).filter(({ valid: ve }) => ve).map(({ varFile: ve }) => ve);
        S(e["onUpdate:modelValue"], [...pe, ..._]), de.target.value = "", _.forEach((ve) => S(W, Cn(ve)));
      });
    }
    function E(de) {
      return uo(this, null, function* () {
        const { disabled: J, readonly: ne, modelValue: pe, onBeforeRemove: ze, onRemove: W } = e;
        if (l?.disabled.value || l?.readonly.value || J || ne) return;
        if (ze) {
          const Ee = qr(S(ze, Cn(de)));
          if ((yield Promise.all(Ee)).some((je) => !je)) return;
        }
        const ae = pe.filter((Ee) => Ee !== de);
        S(W, Cn(de)), q("onRemove"), S(e["onUpdate:modelValue"], ae);
      });
    }
    function D(de) {
      if (!(l?.disabled.value || e.disabled)) {
        if (e.onClickAction) {
          S(e.onClickAction, j, de);
          return;
        }
        j();
      }
    }
    function A() {
      return e.modelValue.filter((de) => de.state === "success");
    }
    function M() {
      return e.modelValue.filter((de) => de.state === "error");
    }
    function B() {
      return e.modelValue.filter((de) => de.state === "loading");
    }
    function j() {
      t.value.click();
    }
    function Y() {
      o.value = null, a.value = !1, za.close();
    }
    function q(de) {
      Ve(() => {
        const { validateTrigger: J, rules: ne, modelValue: pe } = e;
        d(J, de, ne, pe, w);
      });
    }
    function ce() {
      return c(e.rules, e.modelValue, w);
    }
    function he() {
      m = !0, S(e["onUpdate:modelValue"], []), f();
    }
    return {
      input: t,
      actionRef: r,
      files: h,
      showPreview: a,
      currentPreview: o,
      errorMessage: u,
      maxlengthText: i,
      hovering: v,
      isFocusing: n,
      formDisabled: l?.disabled,
      formReadonly: l?.readonly,
      n: qM,
      classes: XM,
      formatElevation: Tn,
      toNumber: G,
      handleHovering: g,
      isHTMLSupportVideo: Ic,
      isHTMLSupportImage: Bc,
      preview: T,
      handleChange: N,
      handleRemove: E,
      getSuccess: A,
      getError: M,
      getLoading: B,
      validate: ce,
      resetValidation: f,
      reset: he,
      chooseFile: j,
      closePreview: Y,
      handleActionClick: D,
      toSizeUnit: Te
    };
  }
});
h0.render = nA;
var Ml = h0;
se(Ml);
fe(Ml, g0);
var h7 = Ml, Au = Ml, b0 = {
  width: {
    type: Number,
    default: 100
  },
  height: {
    type: Number,
    default: 100
  },
  content: String,
  image: String,
  rotate: {
    type: Number,
    default: -22
  },
  offsetX: {
    type: Number,
    default: 0
  },
  offsetY: {
    type: Number,
    default: 0
  },
  gapX: {
    type: Number,
    default: 0
  },
  gapY: {
    type: Number,
    default: 0
  },
  zIndex: {
    type: [Number, String],
    default: 10
  },
  opacity: {
    type: [Number, String],
    default: 0.5
  },
  fullscreen: Boolean,
  font: {
    type: Object,
    default: () => ({
      fontStyle: "normal",
      fontVariant: "normal",
      fontWeight: "normal",
      fontSize: 14
    })
  }
}, rA = Object.defineProperty, tA = Object.defineProperties, aA = Object.getOwnPropertyDescriptors, Kv = Object.getOwnPropertySymbols, oA = Object.prototype.hasOwnProperty, iA = Object.prototype.propertyIsEnumerable, qv = (e, n, r) => n in e ? rA(e, n, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[n] = r, lA = (e, n) => {
  for (var r in n || (n = {})) oA.call(n, r) && qv(e, r, n[r]);
  if (Kv)
    for (var r of Kv(n)) iA.call(n, r) && qv(e, r, n[r]);
  return e;
}, sA = (e, n) => tA(e, aA(n)), uA = (e, n, r) => new Promise((t, a) => {
  var o = (s) => {
    try {
      l(r.next(s));
    } catch (u) {
      a(u);
    }
  }, i = (s) => {
    try {
      l(r.throw(s));
    } catch (u) {
      a(u);
    }
  }, l = (s) => s.done ? t(s.value) : Promise.resolve(s.value).then(o, i);
  l((r = r.apply(e, n)).next());
}), { name: dA, n: cA, classes: fA } = te("watermark"), vA = { ref: "svgRef" }, pA = [
  "viewBox",
  "width",
  "height"
], mA = ["width", "height"], gA = [
  "href",
  "xlink:href",
  "x",
  "y",
  "width",
  "height"
];
function hA(e, n) {
  return b(), k("div", { class: p(e.n()) }, [F(e.$slots, "default"), (b(), $e(Hr, {
    to: "body",
    disabled: !e.fullscreen
  }, [L("div", {
    ref: "containerRef",
    class: p(e.classes(e.n("container"), [e.fullscreen, e.n("--fullscreen")])),
    style: Z({
      backgroundImage: `url(${e.watermarkUrl})`,
      zIndex: e.zIndex
    })
  }, [qe(L("div", vA, [(b(), k("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    "xmlns:xlink": "http://www.w3.org/1999/xlink",
    viewBox: `0 0 ${e.width + e.gapX} ${e.height + e.gapY}`,
    width: `${e.width + e.gapX}`,
    height: `${e.height + e.gapY}`,
    style: Z({
      padding: `0 ${e.gapX}px ${e.gapY}px 0`,
      opacity: e.opacity
    })
  }, [e.showContent() ? (b(), k("foreignObject", {
    key: 0,
    x: "0",
    y: "0",
    width: e.width,
    height: e.height
  }, [L("div", {
    xmlns: "http://www.w3.org/1999/xhtml",
    style: Z({
      transform: `translate(${e.offsetX}px, ${e.offsetY}px) rotate(${e.rotate}deg)`,
      transformOrigin: "center"
    })
  }, [F(e.$slots, "content", {}, () => [L("span", { style: Z(sA(lA({}, e.font), {
    fontSize: `${e.font.fontSize}px`,
    color: e.textColor
  })) }, me(e.content), 5)])], 4)], 8, mA)) : X("v-if", !0), !e.$slots.content && e.image ? (b(), k("image", {
    key: 1,
    href: e.imageUrl,
    "xlink:href": e.imageUrl,
    x: e.offsetX,
    y: e.offsetY,
    width: e.width,
    height: e.height,
    style: Z({
      transform: `rotate(${e.rotate}deg)`,
      transformOrigin: "center"
    })
  }, null, 12, gA)) : X("v-if", !0)], 12, pA))], 512), [[wr, !1]])], 6)], 8, ["disabled"]))], 2);
}
var y0 = re({
  name: dA,
  props: b0,
  setup(e, { slots: n }) {
    const r = O(""), t = O(""), a = O(""), o = O(null), i = O(null);
    ge(() => [
      e.image,
      e.font,
      e.content,
      e.height,
      e.width,
      e.rotate,
      e.gapX,
      e.gapY,
      e.offsetX,
      e.offsetY,
      e.opacity
    ], c, { deep: !0 }), Er(c), Xt(d);
    function l() {
      return !!(n.content || e.content && !e.image);
    }
    function s() {
      return new Promise((f) => {
        const v = document.createElement("canvas"), g = v.getContext("2d"), h = new Image();
        h.crossOrigin = "anonymous", h.referrerPolicy = "no-referrer", h.src = e.image, h.onload = () => {
          v.width = h.width, v.height = h.height, g.drawImage(h, 0, 0), f(v.toDataURL());
        };
      });
    }
    function u(f) {
      const v = new Blob([f], { type: "image/svg+xml" });
      return URL.createObjectURL(v);
    }
    function d() {
      r.value && URL.revokeObjectURL(r.value);
    }
    function c() {
      return uA(this, null, function* () {
        a.value = Ur(i.value).color, e.image && (t.value = yield s()), yield Ve(), d(), r.value = u(o.value.innerHTML);
      });
    }
    return {
      svgRef: o,
      containerRef: i,
      watermarkUrl: r,
      imageUrl: t,
      textColor: a,
      n: cA,
      classes: fA,
      showContent: l,
      resize: c
    };
  }
});
y0.render = hA;
var Al = y0;
se(Al);
fe(Al, b0);
var b7 = Al, Nu = Al, bA = "3.21.0";
function yA(e) {
  ts.install && e.use(ts), as.install && e.use(as), os.install && e.use(os), ss.install && e.use(ss), fs.install && e.use(fs), vs.install && e.use(vs), ps.install && e.use(ps), ka.install && e.use(ka), ms.install && e.use(ms), gs.install && e.use(gs), hs.install && e.use(hs), bs.install && e.use(bs), Jn.install && e.use(Jn), ys.install && e.use(ys), ws.install && e.use(ws), ks.install && e.use(ks), dt.install && e.use(dt), $s.install && e.use($s), Po.install && e.use(Po), Ss.install && e.use(Ss), Ps.install && e.use(Ps), Os.install && e.use(Os), zs.install && e.use(zs), Oo.install && e.use(Oo), vr.install && e.use(vr), Ts.install && e.use(Ts), Is.install && e.use(Is), Vs.install && e.use(Vs), Ls.install && e.use(Ls), Fs.install && e.use(Fs), Bo.install && e.use(Bo), Us.install && e.use(Us), js.install && e.use(js), Mo.install && e.use(Mo), Ys.install && e.use(Ys), Ws.install && e.use(Ws), ha.install && e.use(ha), Ks.install && e.use(Ks), qs.install && e.use(qs), Hn.install && e.use(Hn), Xs.install && e.use(Xs), Wn.install && e.use(Wn), Zn.install && e.use(Zn), Je.install && e.use(Je), Gs.install && e.use(Gs), za.install && e.use(za), Zs.install && e.use(Zs), Js.install && e.use(Js), Ft.install && e.use(Ft), wa.install && e.use(wa), Qs.install && e.use(Qs), xs.install && e.use(xs), Ct.install && e.use(Ct), _s.install && e.use(_s), ns.install && e.use(ns), eu.install && e.use(eu), Yt.install && e.use(Yt), Ht.install && e.use(Ht), Wt.install && e.use(Wt), No.install && e.use(No), nu.install && e.use(nu), ru.install && e.use(ru), Do.install && e.use(Do), tu.install && e.use(tu), au.install && e.use(au), st.install && e.use(st), ou.install && e.use(ou), iu.install && e.use(iu), Ca.install && e.use(Ca), lu.install && e.use(lu), su.install && e.use(su), uu.install && e.use(uu), du.install && e.use(du), cu.install && e.use(cu), pn.install && e.use(pn), fu.install && e.use(fu), Ro.install && e.use(Ro), vu.install && e.use(vu), pu.install && e.use(pu), mu.install && e.use(mu), gu.install && e.use(gu), hu.install && e.use(hu), bu.install && e.use(bu), wu.install && e.use(wu), ku.install && e.use(ku), $u.install && e.use($u), Cu.install && e.use(Cu), Ta.install && e.use(Ta), Su.install && e.use(Su), Pa.install && e.use(Pa), Oa.install && e.use(Oa), Pu.install && e.use(Pu), Ou.install && e.use(Ou), zu.install && e.use(zu), Tu.install && e.use(Tu), Eu.install && e.use(Eu), Du.install && e.use(Du), Bu.install && e.use(Bu), Iu.install && e.use(Iu), Ao.install && e.use(Ao), Mu.install && e.use(Mu), Au.install && e.use(Au), Nu.install && e.use(Nu);
}
var y7 = {
  version: bA,
  install: yA,
  ActionSheet: ts,
  Alert: as,
  AppBar: os,
  AutoComplete: ss,
  Avatar: fs,
  AvatarGroup: vs,
  BackTop: ps,
  Badge: ka,
  BottomNavigation: ms,
  BottomNavigationItem: gs,
  Breadcrumb: hs,
  Breadcrumbs: bs,
  Button: Jn,
  ButtonGroup: ys,
  Card: ws,
  Cell: ks,
  Checkbox: dt,
  CheckboxGroup: $s,
  Chip: Po,
  Code: Ss,
  Col: Ps,
  Collapse: Os,
  CollapseItem: zs,
  CollapseTransition: Oo,
  Context: vr,
  CountTo: Ts,
  Countdown: Is,
  Counter: Vs,
  DataTable: Ls,
  DateInput: Fs,
  DatePicker: Bo,
  Dialog: Us,
  Divider: js,
  Drag: Mo,
  Ellipsis: Ys,
  Fab: Ws,
  FieldDecorator: ha,
  FloatingPanel: Ks,
  Form: qs,
  FormDetails: Hn,
  HighlighterProvider: Xs,
  Hover: Wn,
  HoverOverlay: Zn,
  Icon: Je,
  Image: Gs,
  ImagePreview: za,
  IndexAnchor: Zs,
  IndexBar: Js,
  Input: Ft,
  Lazy: wa,
  Link: Qs,
  List: xs,
  Loading: Ct,
  LoadingBar: _s,
  Locale: ns,
  LocaleProvider: eu,
  Menu: Yt,
  MenuOption: Ht,
  MenuSelect: Wt,
  Option: No,
  OtpInput: nu,
  Overlay: ru,
  Pagination: Do,
  Paper: tu,
  Picker: au,
  Popup: st,
  Progress: ou,
  PullRefresh: iu,
  Radio: Ca,
  RadioGroup: lu,
  RailNavigation: su,
  RailNavigationItem: uu,
  Rate: du,
  Result: cu,
  Ripple: pn,
  Row: fu,
  SegmentedButton: Ro,
  SegmentedButtons: vu,
  Select: pu,
  ShimmerText: mu,
  Signature: gu,
  Skeleton: hu,
  Slider: bu,
  Snackbar: wu,
  Space: ku,
  Step: $u,
  Steps: Cu,
  Sticky: Ta,
  StyleProvider: Su,
  Swipe: Pa,
  SwipeItem: Oa,
  Switch: Pu,
  Tab: Ou,
  TabItem: zu,
  Table: Tu,
  Tabs: Eu,
  TabsItems: Du,
  Themes: Bu,
  TimePicker: Iu,
  Tooltip: Ao,
  TreeMenu: Mu,
  Uploader: Au,
  Watermark: Nu
};
export {
  ts as ActionSheet,
  as as Alert,
  os as AppBar,
  ss as AutoComplete,
  fs as Avatar,
  vs as AvatarGroup,
  ps as BackTop,
  ka as Badge,
  ms as BottomNavigation,
  gs as BottomNavigationItem,
  hs as Breadcrumb,
  bs as Breadcrumbs,
  Jn as Button,
  ys as ButtonGroup,
  ws as Card,
  ks as Cell,
  dt as Checkbox,
  $s as CheckboxGroup,
  Po as Chip,
  Ss as Code,
  Ps as Col,
  Os as Collapse,
  zs as CollapseItem,
  Oo as CollapseTransition,
  vr as Context,
  Ts as CountTo,
  Is as Countdown,
  Vs as Counter,
  Ls as DataTable,
  Fs as DateInput,
  Bo as DatePicker,
  Us as Dialog,
  js as Divider,
  Mo as Drag,
  Ys as Ellipsis,
  Ws as Fab,
  ha as FieldDecorator,
  Ks as FloatingPanel,
  qs as Form,
  Hn as FormDetails,
  Xs as HighlighterProvider,
  Wn as Hover,
  Zn as HoverOverlay,
  Je as Icon,
  Gs as Image,
  za as ImagePreview,
  Zs as IndexAnchor,
  Js as IndexBar,
  Ft as Input,
  wa as Lazy,
  Qs as Link,
  xs as List,
  Ct as Loading,
  _s as LoadingBar,
  ns as Locale,
  eu as LocaleProvider,
  Yt as Menu,
  Ht as MenuOption,
  Wt as MenuSelect,
  No as Option,
  nu as OtpInput,
  ru as Overlay,
  cs as PIXEL,
  Do as Pagination,
  tu as Paper,
  au as Picker,
  st as Popup,
  ou as Progress,
  iu as PullRefresh,
  Ca as Radio,
  lu as RadioGroup,
  su as RailNavigation,
  uu as RailNavigationItem,
  du as Rate,
  cu as Result,
  pn as Ripple,
  fu as Row,
  Vb as SNACKBAR_TYPE,
  Ro as SegmentedButton,
  vu as SegmentedButtons,
  pu as Select,
  mu as ShimmerText,
  gu as Signature,
  hu as Skeleton,
  bu as Slider,
  wu as Snackbar,
  ku as Space,
  $u as Step,
  Cu as Steps,
  Ta as Sticky,
  Su as StyleProvider,
  Pa as Swipe,
  Oa as SwipeItem,
  Pu as Switch,
  Ou as Tab,
  zu as TabItem,
  Tu as Table,
  Eu as Tabs,
  Du as TabsItems,
  Bu as Themes,
  Iu as TimePicker,
  Ao as Tooltip,
  Mu as TreeMenu,
  Au as Uploader,
  Nu as Watermark,
  BA as _ActionSheetComponent,
  IA as _AlertComponent,
  MA as _AppBarComponent,
  UA as _AutoCompleteComponent,
  YA as _AvatarComponent,
  WA as _AvatarGroupComponent,
  XA as _BackTopComponent,
  GA as _BadgeComponent,
  ZA as _BottomNavigationComponent,
  JA as _BottomNavigationItemComponent,
  QA as _BreadcrumbComponent,
  xA as _BreadcrumbsComponent,
  qA as _ButtonComponent,
  _A as _ButtonGroupComponent,
  eN as _CardComponent,
  nN as _CellComponent,
  VA as _CheckboxComponent,
  rN as _CheckboxGroupComponent,
  tN as _ChipComponent,
  aN as _CodeComponent,
  oN as _ColComponent,
  iN as _CollapseComponent,
  lN as _CollapseItemComponent,
  sN as _CollapseTransitionComponent,
  PA as _ContextComponent,
  uN as _CountToComponent,
  dN as _CountdownComponent,
  cN as _CounterComponent,
  pN as _DataTableComponent,
  gN as _DateInputComponent,
  mN as _DatePickerComponent,
  hN as _DialogComponent,
  bN as _DividerComponent,
  yN as _DragComponent,
  kN as _EllipsisComponent,
  $N as _FabComponent,
  NA as _FieldDecoratorComponent,
  CN as _FloatingPanelComponent,
  SN as _FormComponent,
  AA as _FormDetailsComponent,
  PN as _HighlighterProviderComponent,
  TA as _HoverComponent,
  EA as _HoverOverlayComponent,
  DA as _IconComponent,
  ON as _ImageComponent,
  EN as _ImagePreviewComponent,
  BN as _IndexAnchorComponent,
  IN as _IndexBarComponent,
  RA as _InputComponent,
  jA as _LazyComponent,
  MN as _LinkComponent,
  AN as _ListComponent,
  NN as _LoadingBarComponent,
  KA as _LoadingComponent,
  SA as _LocaleComponent,
  RN as _LocaleProviderComponent,
  FA as _MenuComponent,
  LA as _MenuOptionComponent,
  HA as _MenuSelectComponent,
  VN as _OptionComponent,
  LN as _OtpInputComponent,
  FN as _OverlayComponent,
  fN as _PaginationComponent,
  HN as _PaperComponent,
  UN as _PickerComponent,
  OA as _PopupComponent,
  jN as _ProgressComponent,
  YN as _PullRefreshComponent,
  vN as _RadioComponent,
  WN as _RadioGroupComponent,
  KN as _RailNavigationComponent,
  qN as _RailNavigationItemComponent,
  XN as _RateComponent,
  GN as _ResultComponent,
  zA as _RippleComponent,
  ZN as _RowComponent,
  JN as _SegmentedButtonComponent,
  QN as _SegmentedButtonsComponent,
  xN as _SelectComponent,
  _N as _ShimmerTextComponent,
  e7 as _SignatureComponent,
  n7 as _SkeletonComponent,
  r7 as _SliderComponent,
  t7 as _SnackbarComponent,
  a7 as _SpaceComponent,
  o7 as _StepComponent,
  i7 as _StepsComponent,
  DN as _StickyComponent,
  l7 as _StyleProviderComponent,
  zN as _SwipeComponent,
  TN as _SwipeItemComponent,
  s7 as _SwitchComponent,
  u7 as _TabComponent,
  d7 as _TabItemComponent,
  c7 as _TableComponent,
  f7 as _TabsComponent,
  v7 as _TabsItemsComponent,
  p7 as _ThemesComponent,
  m7 as _TimePickerComponent,
  wN as _TooltipComponent,
  g7 as _TreeMenuComponent,
  h7 as _UploaderComponent,
  b7 as _WatermarkComponent,
  Ip as actionSheetProps,
  Xu as add,
  Ap as alertProps,
  Rp as appBarProps,
  Sm as avatarGroupProps,
  $m as avatarProps,
  Dm as backTopProps,
  Im as badgeProps,
  Vm as bottomNavigationItemProps,
  Am as bottomNavigationProps,
  Fm as breadcrumbProps,
  jm as breadcrumbsProps,
  Wm as buttonGroupProps,
  zm as buttonProps,
  qm as cardProps,
  Gm as cellProps,
  Jm as checkboxGroupProps,
  Kp as checkboxProps,
  xm as chipProps,
  eg as codeProps,
  rg as colProps,
  ug as collapseItemProps,
  og as collapseProps,
  cg as collapseTransitionProps,
  vg as countToProps,
  mg as countdownProps,
  Tg as counterProps,
  sp as currentMessage,
  Vg as dataTableProps,
  qg as dateInputProps,
  Yg as datePickerProps,
  y7 as default,
  Mn as defaultLazyOptions,
  Zg as dialogProps,
  Qg as dividerProps,
  _g as dragProps,
  th as ellipsisProps,
  tp as enUS,
  ap as faIR,
  oh as fabProps,
  Na as fieldDecoratorProps,
  Lp as formDetailsProps,
  sh as formProps,
  Pp as hoverOverlayProps,
  gn as iconProps,
  hm as imageCache,
  mh as imagePreviewProps,
  ch as imageProps,
  bh as indexAnchorProps,
  kh as indexBarProps,
  Go as inputProps,
  yA as install,
  Ch as linkProps,
  Ph as listProps,
  Lz as loadingBarProps,
  Yr as loadingProps,
  Gp as menuOptionProps,
  ed as menuProps,
  $o as menuSelectProps,
  up as merge,
  lp as messages,
  Fh as optionProps,
  jh as otpInputProps,
  Wh as overlayProps,
  Dg as paginationProps,
  Kh as paperProps,
  Xh as pickerProps,
  xt as popupProps,
  Zh as progressProps,
  Qh as pullRefreshProps,
  _h as radioGroupProps,
  Ig as radioProps,
  ab as railNavigationItemProps,
  nb as railNavigationProps,
  ib as rateProps,
  sb as resultProps,
  gb as rowProps,
  bb as segmentedButtonProps,
  kb as segmentedButtonsProps,
  Cb as selectProps,
  Ob as shimmerTextProps,
  Tb as signatureProps,
  Db as skeletonProps,
  Ib as sliderProps,
  md as snackbarProps,
  Hb as spaceProps,
  Ub as stepProps,
  Wb as stepsProps,
  pa as stickyProps,
  qb as styleProviderProps,
  cd as swipeProps,
  Gb as switchProps,
  mn as t,
  _b as tabItemProps,
  Jb as tabProps,
  n0 as tableProps,
  o0 as tabsItemsProps,
  t0 as tabsProps,
  l0 as timePickerProps,
  nh as tooltipProps,
  v0 as treeMenuProps,
  g0 as uploaderProps,
  Gu as use,
  sr as useHoverOverlay,
  qu as useLocale,
  bA as version,
  b0 as watermarkProps,
  Wu as zhCN,
  ip as zhHK,
  Ku as zhTW
};
