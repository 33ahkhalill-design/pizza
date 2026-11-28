(() => {
  // dist/assets/index-Cz-kGbbm.js
  var e = Object.create;
  var t = Object.defineProperty;
  var n = Object.getOwnPropertyDescriptor;
  var r = Object.getOwnPropertyNames;
  var i = Object.getPrototypeOf;
  var a = Object.prototype.hasOwnProperty;
  var o = (e2, t2) => () => (t2 || (e2((t2 = { exports: {} }).exports, t2, t2.exports), e2 = null), t2.exports);
  var s = (e2, i2, o2, s2) => {
    if (i2 && typeof i2 == `object` || typeof i2 == `function`) for (let c2 of r(i2)) !a.call(e2, c2) && c2 !== o2 && (s2 = n(i2, c2), t(e2, c2, { get: s2 && s2.get && !s2.configurable ? s2.get : () => i2[c2], enumerable: !s2 || s2.enumerable }));
    return e2;
  };
  var c = (n2, r2, o2) => (o2 = n2 == null ? {} : e(i(n2)), s(r2 || !n2 || !n2.__esModule || !a.call(n2, `default`) ? t(o2, `default`, { value: n2, enumerable: true }) : o2, n2));
  (function() {
    let e2 = document.createElement(`link`).relList;
    if (e2 && e2.supports && e2.supports(`modulepreload`)) return;
    for (let e3 of document.querySelectorAll(`link[rel="modulepreload"]`)) n2(e3);
    new MutationObserver((e3) => {
      for (let t3 of e3) if (t3.type === `childList`) for (let e4 of t3.addedNodes) e4.tagName === `LINK` && e4.rel === `modulepreload` && n2(e4);
    }).observe(document, { childList: true, subtree: true });
    function t2(e3) {
      let t3 = {};
      return e3.integrity && (t3.integrity = e3.integrity), e3.referrerPolicy && (t3.referrerPolicy = e3.referrerPolicy), t3.credentials = e3.crossOrigin === `use-credentials` ? `include` : e3.crossOrigin === `anonymous` ? `omit` : `same-origin`, t3;
    }
    function n2(e3) {
      if (e3.ep) return;
      e3.ep = true;
      let n3 = t2(e3);
      fetch(e3.href, n3);
    }
  })();
  var l = o(((e2) => {
    (function() {
      function t2() {
        if (ee2 = false, x2) {
          var t3 = e2.unstable_now();
          oe2 = t3;
          var n3 = true;
          try {
            e: {
              y2 = false, b2 && (b2 = false, ne2(ie2), ie2 = -1), v2 = true;
              var a3 = _2;
              try {
                t: {
                  for (o2(t3), g2 = r2(p2); g2 !== null && !(g2.expirationTime > t3 && c2()); ) {
                    var u3 = g2.callback;
                    if (typeof u3 == `function`) {
                      g2.callback = null, _2 = g2.priorityLevel;
                      var d3 = u3(g2.expirationTime <= t3);
                      if (t3 = e2.unstable_now(), typeof d3 == `function`) {
                        g2.callback = d3, o2(t3), n3 = true;
                        break t;
                      }
                      g2 === r2(p2) && i2(p2), o2(t3);
                    } else i2(p2);
                    g2 = r2(p2);
                  }
                  if (g2 !== null) n3 = true;
                  else {
                    var f3 = r2(m2);
                    f3 !== null && l2(s2, f3.startTime - t3), n3 = false;
                  }
                }
                break e;
              } finally {
                g2 = null, _2 = a3, v2 = false;
              }
              n3 = void 0;
            }
          } finally {
            n3 ? se2() : x2 = false;
          }
        }
      }
      function n2(e3, t3) {
        var n3 = e3.length;
        for (e3.push(t3); 0 < n3; ) {
          var r3 = n3 - 1 >>> 1, i3 = e3[r3];
          if (0 < a2(i3, t3)) e3[r3] = t3, e3[n3] = i3, n3 = r3;
          else break;
        }
      }
      function r2(e3) {
        return e3.length === 0 ? null : e3[0];
      }
      function i2(e3) {
        if (e3.length === 0) return null;
        var t3 = e3[0], n3 = e3.pop();
        if (n3 !== t3) {
          e3[0] = n3;
          for (var r3 = 0, i3 = e3.length, o3 = i3 >>> 1; r3 < o3; ) {
            var s3 = 2 * (r3 + 1) - 1, c3 = e3[s3], l3 = s3 + 1, u3 = e3[l3];
            if (0 > a2(c3, n3)) l3 < i3 && 0 > a2(u3, c3) ? (e3[r3] = u3, e3[l3] = n3, r3 = l3) : (e3[r3] = c3, e3[s3] = n3, r3 = s3);
            else if (l3 < i3 && 0 > a2(u3, n3)) e3[r3] = u3, e3[l3] = n3, r3 = l3;
            else break;
          }
        }
        return t3;
      }
      function a2(e3, t3) {
        var n3 = e3.sortIndex - t3.sortIndex;
        return n3 === 0 ? e3.id - t3.id : n3;
      }
      function o2(e3) {
        for (var t3 = r2(m2); t3 !== null; ) {
          if (t3.callback === null) i2(m2);
          else if (t3.startTime <= e3) i2(m2), t3.sortIndex = t3.expirationTime, n2(p2, t3);
          else break;
          t3 = r2(m2);
        }
      }
      function s2(e3) {
        if (b2 = false, o2(e3), !y2) {
          if (r2(p2) !== null) y2 = true, x2 || (x2 = true, se2());
          else {
            var t3 = r2(m2);
            t3 !== null && l2(s2, t3.startTime - e3);
          }
        }
      }
      function c2() {
        return ee2 ? true : !(e2.unstable_now() - oe2 < ae2);
      }
      function l2(t3, n3) {
        ie2 = te2(function() {
          t3(e2.unstable_now());
        }, n3);
      }
      if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == `function` && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error()), e2.unstable_now = void 0, typeof performance == `object` && typeof performance.now == `function`) {
        var u2 = performance;
        e2.unstable_now = function() {
          return u2.now();
        };
      } else {
        var d2 = Date, f2 = d2.now();
        e2.unstable_now = function() {
          return d2.now() - f2;
        };
      }
      var p2 = [], m2 = [], h2 = 1, g2 = null, _2 = 3, v2 = false, y2 = false, b2 = false, ee2 = false, te2 = typeof setTimeout == `function` ? setTimeout : null, ne2 = typeof clearTimeout == `function` ? clearTimeout : null, re2 = typeof setImmediate < `u` ? setImmediate : null, x2 = false, ie2 = -1, ae2 = 5, oe2 = -1;
      if (typeof re2 == `function`) var se2 = function() {
        re2(t2);
      };
      else if (typeof MessageChannel < `u`) {
        var ce2 = new MessageChannel(), le2 = ce2.port2;
        ce2.port1.onmessage = t2, se2 = function() {
          le2.postMessage(null);
        };
      } else se2 = function() {
        te2(t2, 0);
      };
      e2.unstable_IdlePriority = 5, e2.unstable_ImmediatePriority = 1, e2.unstable_LowPriority = 4, e2.unstable_NormalPriority = 3, e2.unstable_Profiling = null, e2.unstable_UserBlockingPriority = 2, e2.unstable_cancelCallback = function(e3) {
        e3.callback = null;
      }, e2.unstable_forceFrameRate = function(e3) {
        0 > e3 || 125 < e3 ? console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`) : ae2 = 0 < e3 ? Math.floor(1e3 / e3) : 5;
      }, e2.unstable_getCurrentPriorityLevel = function() {
        return _2;
      }, e2.unstable_next = function(e3) {
        switch (_2) {
          case 1:
          case 2:
          case 3:
            var t3 = 3;
            break;
          default:
            t3 = _2;
        }
        var n3 = _2;
        _2 = t3;
        try {
          return e3();
        } finally {
          _2 = n3;
        }
      }, e2.unstable_requestPaint = function() {
        ee2 = true;
      }, e2.unstable_runWithPriority = function(e3, t3) {
        switch (e3) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            e3 = 3;
        }
        var n3 = _2;
        _2 = e3;
        try {
          return t3();
        } finally {
          _2 = n3;
        }
      }, e2.unstable_scheduleCallback = function(t3, i3, a3) {
        var o3 = e2.unstable_now();
        switch (typeof a3 == `object` && a3 ? (a3 = a3.delay, a3 = typeof a3 == `number` && 0 < a3 ? o3 + a3 : o3) : a3 = o3, t3) {
          case 1:
            var c3 = -1;
            break;
          case 2:
            c3 = 250;
            break;
          case 5:
            c3 = 1073741823;
            break;
          case 4:
            c3 = 1e4;
            break;
          default:
            c3 = 5e3;
        }
        return c3 = a3 + c3, t3 = { id: h2++, callback: i3, priorityLevel: t3, startTime: a3, expirationTime: c3, sortIndex: -1 }, a3 > o3 ? (t3.sortIndex = a3, n2(m2, t3), r2(p2) === null && t3 === r2(m2) && (b2 ? (ne2(ie2), ie2 = -1) : b2 = true, l2(s2, a3 - o3))) : (t3.sortIndex = c3, n2(p2, t3), y2 || v2 || (y2 = true, x2 || (x2 = true, se2()))), t3;
      }, e2.unstable_shouldYield = c2, e2.unstable_wrapCallback = function(e3) {
        var t3 = _2;
        return function() {
          var n3 = _2;
          _2 = t3;
          try {
            return e3.apply(this, arguments);
          } finally {
            _2 = n3;
          }
        };
      }, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == `function` && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
    })();
  }));
  var u = o(((e2, t2) => {
    t2.exports = l();
  }));
  var d = o(((e2, t2) => {
    (function() {
      function n2(e3, t3) {
        Object.defineProperty(a2.prototype, e3, { get: function() {
          console.warn(`%s(...) is deprecated in plain JavaScript React classes. %s`, t3[0], t3[1]);
        } });
      }
      function r2(e3) {
        return typeof e3 != `object` || !e3 ? null : (e3 = De2 && e3[De2] || e3[`@@iterator`], typeof e3 == `function` ? e3 : null);
      }
      function i2(e3, t3) {
        e3 = (e3 = e3.constructor) && (e3.displayName || e3.name) || `ReactClass`;
        var n3 = e3 + `.` + t3;
        Oe2[n3] || (console.error("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", t3, e3), Oe2[n3] = true);
      }
      function a2(e3, t3, n3) {
        this.props = e3, this.context = t3, this.refs = je2, this.updater = n3 || ke2;
      }
      function o2() {
      }
      function s2(e3, t3, n3) {
        this.props = e3, this.context = t3, this.refs = je2, this.updater = n3 || ke2;
      }
      function c2() {
      }
      function l2(e3) {
        return `` + e3;
      }
      function u2(e3) {
        try {
          l2(e3);
          var t3 = false;
        } catch {
          t3 = true;
        }
        if (t3) {
          t3 = console;
          var n3 = t3.error, r3 = typeof Symbol == `function` && Symbol.toStringTag && e3[Symbol.toStringTag] || e3.constructor.name || `Object`;
          return n3.call(t3, `The provided key is an unsupported type %s. This value must be coerced to a string before using it here.`, r3), l2(e3);
        }
      }
      function d2(e3) {
        if (e3 == null) return null;
        if (typeof e3 == `function`) return e3.$$typeof === Pe2 ? null : e3.displayName || e3.name || null;
        if (typeof e3 == `string`) return e3;
        switch (e3) {
          case _e2:
            return `Fragment`;
          case S2:
            return `Profiler`;
          case ve2:
            return `StrictMode`;
          case xe2:
            return `Suspense`;
          case Se2:
            return `SuspenseList`;
          case Te2:
            return `Activity`;
          case Ee2:
            return `ViewTransition`;
        }
        if (typeof e3 == `object`) switch (typeof e3.tag == `number` && console.error(`Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.`), e3.$$typeof) {
          case ge2:
            return `Portal`;
          case C2:
            return e3.displayName || `Context`;
          case ye2:
            return (e3._context.displayName || `Context`) + `.Consumer`;
          case be2:
            var t3 = e3.render;
            return e3 = e3.displayName, e3 ||= (e3 = t3.displayName || t3.name || ``, e3 === `` ? `ForwardRef` : `ForwardRef(` + e3 + `)`), e3;
          case Ce2:
            return t3 = e3.displayName || null, t3 === null ? d2(e3.type) || `Memo` : t3;
          case we2:
            t3 = e3._payload, e3 = e3._init;
            try {
              return d2(e3(t3));
            } catch {
            }
        }
        return null;
      }
      function f2(e3) {
        if (e3 === _e2) return `<>`;
        if (typeof e3 == `object` && e3 && e3.$$typeof === we2) return `<...>`;
        try {
          var t3 = d2(e3);
          return t3 ? `<` + t3 + `>` : `<...>`;
        } catch {
          return `<...>`;
        }
      }
      function p2() {
        var e3 = w2.A;
        return e3 === null ? null : e3.getOwner();
      }
      function m2() {
        return Error(`react-stack-top-frame`);
      }
      function h2(e3) {
        if (Fe2.call(e3, `key`)) {
          var t3 = Object.getOwnPropertyDescriptor(e3, `key`).get;
          if (t3 && t3.isReactWarning) return false;
        }
        return e3.key !== void 0;
      }
      function g2(e3, t3) {
        function n3() {
          T2 || (T2 = true, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t3));
        }
        n3.isReactWarning = true, Object.defineProperty(e3, "key", { get: n3, configurable: true });
      }
      function _2() {
        var e3 = d2(this.type);
        return Re2[e3] || (Re2[e3] = true, console.error(`Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.`)), e3 = this.props.ref, e3 === void 0 ? null : e3;
      }
      function v2(e3, t3, n3, r3, i3, a3) {
        var o3 = n3.ref;
        return e3 = { $$typeof: he2, type: e3, key: t3, props: n3, _owner: r3 }, (o3 === void 0 ? null : o3) === null ? Object.defineProperty(e3, "ref", { enumerable: false, value: null }) : Object.defineProperty(e3, "ref", { enumerable: false, get: _2 }), e3._store = {}, Object.defineProperty(e3._store, "validated", { configurable: false, enumerable: false, writable: true, value: 0 }), Object.defineProperty(e3, "_debugInfo", { configurable: false, enumerable: false, writable: true, value: null }), Object.defineProperty(e3, "_debugStack", { configurable: false, enumerable: false, writable: true, value: i3 }), Object.defineProperty(e3, "_debugTask", { configurable: false, enumerable: false, writable: true, value: a3 }), Object.freeze && (Object.freeze(e3.props), Object.freeze(e3)), e3;
      }
      function y2(e3, t3) {
        return t3 = v2(e3.type, t3, e3.props, e3._owner, e3._debugStack, e3._debugTask), e3._store && (t3._store.validated = e3._store.validated), t3;
      }
      function b2(e3) {
        ee2(e3) ? e3._store && (e3._store.validated = 1) : typeof e3 == `object` && e3 && e3.$$typeof === we2 && (e3._payload.status === `fulfilled` ? ee2(e3._payload.value) && e3._payload.value._store && (e3._payload.value._store.validated = 1) : e3._store && (e3._store.validated = 1));
      }
      function ee2(e3) {
        return typeof e3 == `object` && !!e3 && e3.$$typeof === he2;
      }
      function te2(e3) {
        var t3 = { "=": `=0`, ":": `=2` };
        return `$` + e3.replace(/[=:]/g, function(e4) {
          return t3[e4];
        });
      }
      function ne2(e3, t3) {
        return typeof e3 == `object` && e3 && e3.key != null ? (u2(e3.key), te2(`` + e3.key)) : t3.toString(36);
      }
      function re2(e3) {
        switch (e3.status) {
          case `fulfilled`:
            return e3.value;
          case `rejected`:
            throw e3.reason;
          default:
            switch (typeof e3.status == `string` ? e3.then(c2, c2) : (e3.status = `pending`, e3.then(function(t3) {
              e3.status === `pending` && (e3.status = `fulfilled`, e3.value = t3);
            }, function(t3) {
              e3.status === `pending` && (e3.status = `rejected`, e3.reason = t3);
            })), e3.status) {
              case `fulfilled`:
                return e3.value;
              case `rejected`:
                throw e3.reason;
            }
        }
        throw e3;
      }
      function x2(e3, t3, n3, i3, a3) {
        var o3 = typeof e3;
        (o3 === `undefined` || o3 === `boolean`) && (e3 = null);
        var s3 = false;
        if (e3 === null) s3 = true;
        else switch (o3) {
          case `bigint`:
          case `string`:
          case `number`:
            s3 = true;
            break;
          case `object`:
            switch (e3.$$typeof) {
              case he2:
              case ge2:
                s3 = true;
                break;
              case we2:
                return s3 = e3._init, x2(s3(e3._payload), t3, n3, i3, a3);
            }
        }
        if (s3) {
          s3 = e3, a3 = a3(s3);
          var c3 = i3 === `` ? `.` + ne2(s3, 0) : i3;
          return Ne2(a3) ? (n3 = ``, c3 != null && (n3 = c3.replace(E2, `$&/`) + `/`), x2(a3, t3, n3, ``, function(e4) {
            return e4;
          })) : a3 != null && (ee2(a3) && (a3.key != null && (s3 && s3.key === a3.key || u2(a3.key)), n3 = y2(a3, n3 + (a3.key == null || s3 && s3.key === a3.key ? `` : (`` + a3.key).replace(E2, `$&/`) + `/`) + c3), i3 !== `` && s3 != null && ee2(s3) && s3.key == null && s3._store && !s3._store.validated && (n3._store.validated = 2), a3 = n3), t3.push(a3)), 1;
        }
        if (s3 = 0, c3 = i3 === `` ? `.` : i3 + `:`, Ne2(e3)) for (var l3 = 0; l3 < e3.length; l3++) i3 = e3[l3], o3 = c3 + ne2(i3, l3), s3 += x2(i3, t3, n3, o3, a3);
        else if (l3 = r2(e3), typeof l3 == `function`) for (l3 === e3.entries && (Ve2 || console.warn(`Using Maps as children is not supported. Use an array of keyed ReactElements instead.`), Ve2 = true), e3 = l3.call(e3), l3 = 0; !(i3 = e3.next()).done; ) i3 = i3.value, o3 = c3 + ne2(i3, l3++), s3 += x2(i3, t3, n3, o3, a3);
        else if (o3 === `object`) {
          if (typeof e3.then == `function`) return x2(re2(e3), t3, n3, i3, a3);
          throw t3 = String(e3), Error(`Objects are not valid as a React child (found: ` + (t3 === `[object Object]` ? `object with keys {` + Object.keys(e3).join(`, `) + `}` : t3) + `). If you meant to render a collection of children, use an array instead.`);
        }
        return s3;
      }
      function ie2(e3, t3, n3) {
        if (e3 == null) return e3;
        var r3 = [], i3 = 0;
        return x2(e3, r3, ``, ``, function(e4) {
          return t3.call(n3, e4, i3++);
        }), r3;
      }
      function ae2(e3) {
        if (e3._status === -1) {
          var t3 = null, n3 = null, r3 = e3._ioInfo;
          r3 != null && (r3.start = r3.end = performance.now(), r3.value = new Promise(function(e4, r4) {
            t3 = e4, n3 = r4;
          })), r3 = e3._result;
          var i3 = r3();
          if (i3.then(function(n4) {
            if (e3._status === 0 || e3._status === -1) {
              e3._status = 1, e3._result = n4;
              var r4 = e3._ioInfo;
              if (r4 != null) {
                r4.end = performance.now();
                var a4 = n4?.default;
                t3(a4), r4.value.status = `fulfilled`, r4.value.value = a4;
              }
              i3.status === void 0 && (i3.status = `fulfilled`, i3.value = n4);
            }
          }, function(t4) {
            if (e3._status === 0 || e3._status === -1) {
              e3._status = 2, e3._result = t4;
              var r4 = e3._ioInfo;
              r4 != null && (r4.end = performance.now(), r4.value.then(c2, c2), n3(t4), r4.value.status = `rejected`, r4.value.reason = t4), i3.status === void 0 && (i3.status = `rejected`, i3.reason = t4);
            }
          }), r3 = e3._ioInfo, r3 != null) {
            var a3 = i3.displayName;
            typeof a3 == `string` && (r3.name = a3);
          }
          e3._status === -1 && (e3._status = 0, e3._result = i3);
        }
        if (e3._status === 1) return r3 = e3._result, r3 === void 0 && console.error(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))

Did you accidentally put curly braces around the import?`, r3), `default` in r3 || console.error(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))`, r3), r3.default;
        throw e3._result;
      }
      function oe2() {
        var e3 = w2.H;
        return e3 === null && console.error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`), e3;
      }
      function se2() {
        w2.asyncTransitions--;
      }
      function ce2(e3) {
        var t3 = w2.T, n3 = {};
        n3.types = t3 === null ? null : t3.types, n3._updatedFibers = /* @__PURE__ */ new Set(), w2.T = n3;
        try {
          var r3 = e3(), i3 = w2.S;
          i3 !== null && i3(n3, r3), typeof r3 == `object` && r3 && typeof r3.then == `function` && (w2.asyncTransitions++, r3.then(se2, se2), r3.then(c2, He2));
        } catch (e4) {
          He2(e4);
        } finally {
          t3 === null && n3._updatedFibers && (e3 = n3._updatedFibers.size, n3._updatedFibers.clear(), 10 < e3 && console.warn(`Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.`)), t3 !== null && n3.types !== null && (t3.types !== null && t3.types !== n3.types && console.error(`We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React.`), t3.types = n3.types), w2.T = t3;
        }
      }
      function le2(e3) {
        var t3 = w2.T;
        if (t3 !== null) {
          var n3 = t3.types;
          n3 === null ? t3.types = [e3] : n3.indexOf(e3) === -1 && n3.push(e3);
        } else w2.asyncTransitions === 0 && console.error("addTransitionType can only be called inside a `startTransition()` callback. It must be associated with a specific Transition."), ce2(le2.bind(null, e3));
      }
      function ue2(e3) {
        if (D2 === null) try {
          var n3 = (`require` + Math.random()).slice(0, 7);
          D2 = (t2 && t2[n3]).call(t2, `timers`).setImmediate;
        } catch {
          D2 = function(e4) {
            false === Ue2 && (Ue2 = true, typeof MessageChannel > `u` && console.error(`This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning.`));
            var t3 = new MessageChannel();
            t3.port1.onmessage = e4, t3.port2.postMessage(void 0);
          };
        }
        return D2(e3);
      }
      function de2(e3) {
        return 1 < e3.length && typeof AggregateError == `function` ? AggregateError(e3) : e3[0];
      }
      function fe2(e3, t3) {
        t3 !== We2 - 1 && console.error(`You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. `), We2 = t3;
      }
      function pe2(e3, t3, n3) {
        var r3 = w2.actQueue;
        if (r3 !== null) {
          if (r3.length !== 0) try {
            me2(r3), ue2(function() {
              return pe2(e3, t3, n3);
            });
            return;
          } catch (e4) {
            w2.thrownErrors.push(e4);
          }
          else w2.actQueue = null;
        }
        0 < w2.thrownErrors.length ? (r3 = de2(w2.thrownErrors), w2.thrownErrors.length = 0, n3(r3)) : t3(e3);
      }
      function me2(e3) {
        if (!Ke2) {
          Ke2 = true;
          var t3 = 0;
          try {
            for (; t3 < e3.length; t3++) {
              var n3 = e3[t3];
              do {
                w2.didUsePromise = false;
                var r3 = n3(false);
                if (r3 !== null) {
                  if (w2.didUsePromise) {
                    e3[t3] = n3, e3.splice(0, t3);
                    return;
                  }
                  n3 = r3;
                } else break;
              } while (1);
            }
            e3.length = 0;
          } catch (n4) {
            e3.splice(0, t3 + 1), w2.thrownErrors.push(n4);
          } finally {
            Ke2 = false;
          }
        }
      }
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == `function` && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
      var he2 = Symbol.for(`react.transitional.element`), ge2 = Symbol.for(`react.portal`), _e2 = Symbol.for(`react.fragment`), ve2 = Symbol.for(`react.strict_mode`), S2 = Symbol.for(`react.profiler`), ye2 = Symbol.for(`react.consumer`), C2 = Symbol.for(`react.context`), be2 = Symbol.for(`react.forward_ref`), xe2 = Symbol.for(`react.suspense`), Se2 = Symbol.for(`react.suspense_list`), Ce2 = Symbol.for(`react.memo`), we2 = Symbol.for(`react.lazy`), Te2 = Symbol.for(`react.activity`), Ee2 = Symbol.for(`react.view_transition`), De2 = Symbol.iterator, Oe2 = {}, ke2 = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function(e3) {
        i2(e3, `forceUpdate`);
      }, enqueueReplaceState: function(e3) {
        i2(e3, `replaceState`);
      }, enqueueSetState: function(e3) {
        i2(e3, `setState`);
      } }, Ae2 = Object.assign, je2 = {};
      Object.freeze(je2), a2.prototype.isReactComponent = {}, a2.prototype.setState = function(e3, t3) {
        if (typeof e3 != `object` && typeof e3 != `function` && e3 != null) throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);
        this.updater.enqueueSetState(this, e3, t3, `setState`);
      }, a2.prototype.forceUpdate = function(e3) {
        this.updater.enqueueForceUpdate(this, e3, `forceUpdate`);
      };
      var Me2 = { isMounted: [`isMounted`, `Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks.`], replaceState: [`replaceState`, `Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236).`] };
      for (Je2 in Me2) Me2.hasOwnProperty(Je2) && n2(Je2, Me2[Je2]);
      o2.prototype = a2.prototype, Me2 = s2.prototype = new o2(), Me2.constructor = s2, Ae2(Me2, a2.prototype), Me2.isPureReactComponent = true;
      var Ne2 = Array.isArray, Pe2 = Symbol.for(`react.client.reference`), w2 = { H: null, A: null, T: null, S: null, actQueue: null, asyncTransitions: 0, isBatchingLegacy: false, didScheduleLegacyUpdate: false, didUsePromise: false, thrownErrors: [], getCurrentStack: null, recentlyCreatedOwnerStacks: 0 }, Fe2 = Object.prototype.hasOwnProperty, Ie2 = console.createTask ? console.createTask : function() {
        return null;
      };
      Me2 = { react_stack_bottom_frame: function(e3) {
        return e3();
      } };
      var T2, Le2, Re2 = {}, ze2 = Me2.react_stack_bottom_frame.bind(Me2, m2)(), Be2 = Ie2(f2(m2)), Ve2 = false, E2 = /\/+/g, He2 = typeof reportError == `function` ? reportError : function(e3) {
        if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
          var t3 = new window.ErrorEvent(`error`, { bubbles: true, cancelable: true, message: typeof e3 == `object` && e3 && typeof e3.message == `string` ? String(e3.message) : String(e3), error: e3 });
          if (!window.dispatchEvent(t3)) return;
        } else if (typeof process == `object` && typeof process.emit == `function`) {
          process.emit(`uncaughtException`, e3);
          return;
        }
        console.error(e3);
      }, Ue2 = false, D2 = null, We2 = 0, Ge2 = false, Ke2 = false, qe2 = typeof queueMicrotask == `function` ? function(e3) {
        queueMicrotask(function() {
          return queueMicrotask(e3);
        });
      } : ue2;
      Me2 = Object.freeze({ __proto__: null, c: function(e3) {
        return oe2().useMemoCache(e3);
      } });
      var Je2 = { map: ie2, forEach: function(e3, t3, n3) {
        ie2(e3, function() {
          t3.apply(this, arguments);
        }, n3);
      }, count: function(e3) {
        var t3 = 0;
        return ie2(e3, function() {
          t3++;
        }), t3;
      }, toArray: function(e3) {
        return ie2(e3, function(e4) {
          return e4;
        }) || [];
      }, only: function(e3) {
        if (!ee2(e3)) throw Error(`React.Children.only expected to receive a single React element child.`);
        return e3;
      } };
      e2.Activity = Te2, e2.Children = Je2, e2.Component = a2, e2.Fragment = _e2, e2.Profiler = S2, e2.PureComponent = s2, e2.StrictMode = ve2, e2.Suspense = xe2, e2.ViewTransition = Ee2, e2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w2, e2.__COMPILER_RUNTIME = Me2, e2.act = function(e3) {
        var t3 = w2.actQueue, n3 = We2;
        We2++;
        var r3 = w2.actQueue = t3 === null ? [] : t3, i3 = false;
        try {
          var a3 = e3();
        } catch (e4) {
          w2.thrownErrors.push(e4);
        }
        if (0 < w2.thrownErrors.length) throw fe2(t3, n3), e3 = de2(w2.thrownErrors), w2.thrownErrors.length = 0, e3;
        if (typeof a3 == `object` && a3 && typeof a3.then == `function`) {
          var o3 = a3;
          return qe2(function() {
            i3 || Ge2 || (Ge2 = true, console.error(`You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);`));
          }), { then: function(e4, a4) {
            i3 = true, o3.then(function(i4) {
              if (fe2(t3, n3), n3 === 0) {
                try {
                  me2(r3), ue2(function() {
                    return pe2(i4, e4, a4);
                  });
                } catch (e5) {
                  w2.thrownErrors.push(e5);
                }
                if (0 < w2.thrownErrors.length) {
                  var o4 = de2(w2.thrownErrors);
                  w2.thrownErrors.length = 0, a4(o4);
                }
              } else e4(i4);
            }, function(e5) {
              fe2(t3, n3), 0 < w2.thrownErrors.length && (e5 = de2(w2.thrownErrors), w2.thrownErrors.length = 0), a4(e5);
            });
          } };
        }
        var s3 = a3;
        if (fe2(t3, n3), n3 === 0 && (me2(r3), r3.length !== 0 && qe2(function() {
          i3 || Ge2 || (Ge2 = true, console.error("A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"));
        }), w2.actQueue = null), 0 < w2.thrownErrors.length) throw e3 = de2(w2.thrownErrors), w2.thrownErrors.length = 0, e3;
        return { then: function(e4, t4) {
          i3 = true, n3 === 0 ? (w2.actQueue = r3, ue2(function() {
            return pe2(s3, e4, t4);
          })) : e4(s3);
        } };
      }, e2.addTransitionType = le2, e2.cache = function(e3) {
        return function() {
          return e3.apply(null, arguments);
        };
      }, e2.cacheSignal = function() {
        return null;
      }, e2.captureOwnerStack = function() {
        var e3 = w2.getCurrentStack;
        return e3 === null ? null : e3();
      }, e2.cloneElement = function(e3, t3, n3) {
        if (e3 == null) throw Error(`The argument must be a React element, but you passed ` + e3 + `.`);
        var r3 = Ae2({}, e3.props), i3 = e3.key, a3 = e3._owner;
        if (t3 != null) {
          var o3;
          e: {
            if (Fe2.call(t3, `ref`) && (o3 = Object.getOwnPropertyDescriptor(t3, `ref`).get) && o3.isReactWarning) {
              o3 = false;
              break e;
            }
            o3 = t3.ref !== void 0;
          }
          for (s3 in o3 && (a3 = p2()), h2(t3) && (u2(t3.key), i3 = `` + t3.key), t3) !Fe2.call(t3, s3) || s3 === `key` || s3 === `__self` || s3 === `__source` || s3 === `ref` && t3.ref === void 0 || (r3[s3] = t3[s3]);
        }
        var s3 = arguments.length - 2;
        if (s3 === 1) r3.children = n3;
        else if (1 < s3) {
          o3 = Array(s3);
          for (var c3 = 0; c3 < s3; c3++) o3[c3] = arguments[c3 + 2];
          r3.children = o3;
        }
        for (r3 = v2(e3.type, i3, r3, a3, e3._debugStack, e3._debugTask), i3 = 2; i3 < arguments.length; i3++) b2(arguments[i3]);
        return r3;
      }, e2.createContext = function(e3) {
        return e3 = { $$typeof: C2, _currentValue: e3, _currentValue2: e3, _threadCount: 0, Provider: null, Consumer: null }, e3.Provider = e3, e3.Consumer = { $$typeof: ye2, _context: e3 }, e3._currentRenderer = null, e3._currentRenderer2 = null, e3;
      }, e2.createElement = function(e3, t3, n3) {
        for (var r3 = 2; r3 < arguments.length; r3++) b2(arguments[r3]);
        var i3;
        r3 = {};
        var a3 = null;
        if (t3 != null) for (i3 in Le2 || !(`__self` in t3) || `key` in t3 || (Le2 = true, console.warn(`Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform`)), h2(t3) && (u2(t3.key), a3 = `` + t3.key), t3) Fe2.call(t3, i3) && i3 !== `key` && i3 !== `__self` && i3 !== `__source` && (r3[i3] = t3[i3]);
        var o3 = arguments.length - 2;
        if (o3 === 1) r3.children = n3;
        else if (1 < o3) {
          for (var s3 = Array(o3), c3 = 0; c3 < o3; c3++) s3[c3] = arguments[c3 + 2];
          Object.freeze && Object.freeze(s3), r3.children = s3;
        }
        if (e3 && e3.defaultProps) for (i3 in o3 = e3.defaultProps, o3) r3[i3] === void 0 && (r3[i3] = o3[i3]);
        return a3 && g2(r3, typeof e3 == `function` ? e3.displayName || e3.name || `Unknown` : e3), (i3 = 1e4 > w2.recentlyCreatedOwnerStacks++) ? (s3 = Error.stackTraceLimit, Error.stackTraceLimit = 10, o3 = Error(`react-stack-top-frame`), Error.stackTraceLimit = s3) : o3 = ze2, v2(e3, a3, r3, p2(), o3, i3 ? Ie2(f2(e3)) : Be2);
      }, e2.createRef = function() {
        var e3 = { current: null };
        return Object.seal(e3), e3;
      }, e2.forwardRef = function(e3) {
        e3 != null && e3.$$typeof === Ce2 ? console.error("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).") : typeof e3 == `function` ? e3.length !== 0 && e3.length !== 2 && console.error(`forwardRef render functions accept exactly two parameters: props and ref. %s`, e3.length === 1 ? `Did you forget to use the ref parameter?` : `Any additional parameter will be undefined.`) : console.error(`forwardRef requires a render function but was given %s.`, e3 === null ? `null` : typeof e3), e3 != null && e3.defaultProps != null && console.error(`forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?`);
        var t3 = { $$typeof: be2, render: e3 }, n3;
        return Object.defineProperty(t3, "displayName", { enumerable: false, configurable: true, get: function() {
          return n3;
        }, set: function(t4) {
          n3 = t4, e3.name || e3.displayName || (Object.defineProperty(e3, "name", { value: t4 }), e3.displayName = t4);
        } }), t3;
      }, e2.isValidElement = ee2, e2.lazy = function(e3) {
        e3 = { _status: -1, _result: e3 };
        var t3 = { $$typeof: we2, _payload: e3, _init: ae2 }, n3 = { name: `lazy`, start: -1, end: -1, value: null, owner: null, debugStack: Error(`react-stack-top-frame`), debugTask: console.createTask ? console.createTask(`lazy()`) : null };
        return e3._ioInfo = n3, t3._debugInfo = [{ awaited: n3 }], t3;
      }, e2.memo = function(e3, t3) {
        e3 ?? console.error(`memo: The first argument must be a component. Instead received: %s`, e3 === null ? `null` : typeof e3), t3 = { $$typeof: Ce2, type: e3, compare: t3 === void 0 ? null : t3 };
        var n3;
        return Object.defineProperty(t3, "displayName", { enumerable: false, configurable: true, get: function() {
          return n3;
        }, set: function(t4) {
          n3 = t4, e3.name || e3.displayName || (Object.defineProperty(e3, "name", { value: t4 }), e3.displayName = t4);
        } }), t3;
      }, e2.startTransition = ce2, e2.unstable_useCacheRefresh = function() {
        return oe2().useCacheRefresh();
      }, e2.use = function(e3) {
        return oe2().use(e3);
      }, e2.useActionState = function(e3, t3, n3) {
        return oe2().useActionState(e3, t3, n3);
      }, e2.useCallback = function(e3, t3) {
        return oe2().useCallback(e3, t3);
      }, e2.useContext = function(e3) {
        var t3 = oe2();
        return e3.$$typeof === ye2 && console.error(`Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?`), t3.useContext(e3);
      }, e2.useDebugValue = function(e3, t3) {
        return oe2().useDebugValue(e3, t3);
      }, e2.useDeferredValue = function(e3, t3) {
        return oe2().useDeferredValue(e3, t3);
      }, e2.useEffect = function(e3, t3) {
        return e3 ?? console.warn(`React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?`), oe2().useEffect(e3, t3);
      }, e2.useEffectEvent = function(e3) {
        return oe2().useEffectEvent(e3);
      }, e2.useId = function() {
        return oe2().useId();
      }, e2.useImperativeHandle = function(e3, t3, n3) {
        return oe2().useImperativeHandle(e3, t3, n3);
      }, e2.useInsertionEffect = function(e3, t3) {
        return e3 ?? console.warn(`React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?`), oe2().useInsertionEffect(e3, t3);
      }, e2.useLayoutEffect = function(e3, t3) {
        return e3 ?? console.warn(`React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?`), oe2().useLayoutEffect(e3, t3);
      }, e2.useMemo = function(e3, t3) {
        return oe2().useMemo(e3, t3);
      }, e2.useOptimistic = function(e3, t3) {
        return oe2().useOptimistic(e3, t3);
      }, e2.useReducer = function(e3, t3, n3) {
        return oe2().useReducer(e3, t3, n3);
      }, e2.useRef = function(e3) {
        return oe2().useRef(e3);
      }, e2.useState = function(e3) {
        return oe2().useState(e3);
      }, e2.useSyncExternalStore = function(e3, t3, n3) {
        return oe2().useSyncExternalStore(e3, t3, n3);
      }, e2.useTransition = function() {
        return oe2().useTransition();
      }, e2.version = `19.3.1`, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == `function` && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
    })();
  }));
  var f = o(((e2, t2) => {
    t2.exports = d();
  }));
  var p = o(((e2) => {
    (function() {
      function t2() {
      }
      function n2(e3) {
        return `` + e3;
      }
      function r2(e3, t3, r3) {
        var i3 = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        if (i3 == null) i3 = null;
        else if (i3 === p2) i3 = p2;
        else {
          try {
            n2(i3);
            var a3 = false;
          } catch {
            a3 = true;
          }
          a3 && (console.error(`The provided key is an unsupported type %s. This value must be coerced to a string before using it here.`, typeof Symbol == `function` && Symbol.toStringTag && i3[Symbol.toStringTag] || i3.constructor.name || `Object`), n2(i3)), i3 = `` + i3;
        }
        return { $$typeof: u2, key: i3, children: e3, containerInfo: t3, implementation: r3 };
      }
      function i2(e3, t3) {
        if (e3 === `font`) return ``;
        if (typeof t3 == `string`) return t3 === `use-credentials` ? t3 : ``;
      }
      function a2(e3) {
        return e3 === null ? "`null`" : e3 === void 0 ? "`undefined`" : e3 === `` ? `an empty string` : `something with type "` + typeof e3 + `"`;
      }
      function o2(e3) {
        return e3 === null ? "`null`" : e3 === void 0 ? "`undefined`" : e3 === `` ? `an empty string` : typeof e3 == `string` ? JSON.stringify(e3) : typeof e3 == `number` ? "`" + e3 + "`" : `something with type "` + typeof e3 + `"`;
      }
      function s2() {
        var e3 = m2.H;
        return e3 === null && console.error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`), e3;
      }
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == `function` && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
      var c2 = f(), l2 = { d: { f: t2, r: function() {
        throw Error(`Invalid form element. requestFormReset must be passed a form that was rendered by React.`);
      }, D: t2, C: t2, L: t2, m: t2, X: t2, S: t2, M: t2 }, p: 0, findDOMNode: null }, u2 = Symbol.for(`react.portal`), d2 = Symbol.for(`react.recoverable`), p2 = Symbol.for(`react.optimistic_key`), m2 = c2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
      typeof Map == `function` && Map.prototype != null && typeof Map.prototype.forEach == `function` && typeof Set == `function` && Set.prototype != null && typeof Set.prototype.clear == `function` && typeof Set.prototype.forEach == `function` || console.error(`React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills`), e2.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = l2, e2.browser = function(e3) {
        return { $$typeof: d2, _reason: e3 };
      }, e2.createPortal = function(e3, t3) {
        var n3 = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!t3 || t3.nodeType !== 1 && t3.nodeType !== 9 && t3.nodeType !== 11) throw Error(`Target container is not a DOM element.`);
        return r2(e3, t3, null, n3);
      }, e2.flushSync = function(e3) {
        var t3 = m2.T, n3 = l2.p;
        try {
          if (m2.T = null, l2.p = 2, e3) return e3();
        } finally {
          m2.T = t3, l2.p = n3, l2.d.f() && console.error(`flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.`);
        }
      }, e2.preconnect = function(e3, t3) {
        typeof e3 == `string` && e3 ? t3 != null && typeof t3 != `object` ? console.error("ReactDOM.preconnect(): Expected the `options` argument (second) to be an object but encountered %s instead. The only supported option at this time is `crossOrigin` which accepts a string.", o2(t3)) : t3 != null && typeof t3.crossOrigin != `string` && console.error("ReactDOM.preconnect(): Expected the `crossOrigin` option (second argument) to be a string but encountered %s instead. Try removing this option or passing a string value instead.", a2(t3.crossOrigin)) : console.error("ReactDOM.preconnect(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", a2(e3)), typeof e3 == `string` && (t3 ? (t3 = t3.crossOrigin, t3 = typeof t3 == `string` ? t3 === `use-credentials` ? t3 : `` : void 0) : t3 = null, l2.d.C(e3, t3));
      }, e2.prefetchDNS = function(e3) {
        if (typeof e3 != `string` || !e3) console.error("ReactDOM.prefetchDNS(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", a2(e3));
        else if (1 < arguments.length) {
          var t3 = arguments[1];
          typeof t3 == `object` && t3.hasOwnProperty(`crossOrigin`) ? console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. It looks like the you are attempting to set a crossOrigin property for this DNS lookup hint. Browsers do not perform DNS queries using CORS and setting this attribute on the resource hint has no effect. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.", o2(t3)) : console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.", o2(t3));
        }
        typeof e3 == `string` && l2.d.D(e3);
      }, e2.preinit = function(e3, t3) {
        if (typeof e3 == `string` && e3 ? typeof t3 != `object` || !t3 ? console.error("ReactDOM.preinit(): Expected the `options` argument (second) to be an object with an `as` property describing the type of resource to be preinitialized but encountered %s instead.", o2(t3)) : t3.as !== `style` && t3.as !== `script` && console.error('ReactDOM.preinit(): Expected the `as` property in the `options` argument (second) to contain a valid value describing the type of resource to be preinitialized but encountered %s instead. Valid values for `as` are "style" and "script".', o2(t3.as)) : console.error("ReactDOM.preinit(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", a2(e3)), typeof e3 == `string` && t3 && typeof t3.as == `string`) {
          var n3 = t3.as, r3 = i2(n3, t3.crossOrigin), s3 = typeof t3.integrity == `string` ? t3.integrity : void 0, c3 = typeof t3.fetchPriority == `string` ? t3.fetchPriority : void 0;
          n3 === `style` ? l2.d.S(e3, typeof t3.precedence == `string` ? t3.precedence : void 0, { crossOrigin: r3, integrity: s3, fetchPriority: c3 }) : n3 === `script` && l2.d.X(e3, { crossOrigin: r3, integrity: s3, fetchPriority: c3, nonce: typeof t3.nonce == `string` ? t3.nonce : void 0 });
        }
      }, e2.preinitModule = function(e3, t3) {
        var n3 = ``;
        typeof e3 == `string` && e3 || (n3 += " The `href` argument encountered was " + a2(e3) + `.`), t3 !== void 0 && typeof t3 != `object` ? n3 += " The `options` argument encountered was " + a2(t3) + `.` : t3 && `as` in t3 && t3.as !== `script` && (n3 += " The `as` option encountered was " + o2(t3.as) + `.`), n3 ? console.error("ReactDOM.preinitModule(): Expected up to two arguments, a non-empty `href` string and, optionally, an `options` object with a valid `as` property.%s", n3) : (n3 = t3 && typeof t3.as == `string` ? t3.as : `script`, n3 === `script` || (n3 = o2(n3), console.error('ReactDOM.preinitModule(): Currently the only supported "as" type for this function is "script" but received "%s" instead. This warning was generated for `href` "%s". In the future other module types will be supported, aligning with the import-attributes proposal. Learn more here: (https://github.com/tc39/proposal-import-attributes)', n3, e3))), typeof e3 == `string` && (typeof t3 == `object` && t3 ? (t3.as == null || t3.as === `script`) && (n3 = i2(t3.as, t3.crossOrigin), l2.d.M(e3, { crossOrigin: n3, integrity: typeof t3.integrity == `string` ? t3.integrity : void 0, nonce: typeof t3.nonce == `string` ? t3.nonce : void 0, fetchPriority: typeof t3.fetchPriority == `string` ? t3.fetchPriority : void 0 })) : t3 ?? l2.d.M(e3));
      }, e2.preload = function(e3, t3) {
        var n3 = ``;
        if (typeof e3 == `string` && e3 || (n3 += " The `href` argument encountered was " + a2(e3) + `.`), typeof t3 != `object` || !t3 ? n3 += " The `options` argument encountered was " + a2(t3) + `.` : typeof t3.as == `string` && t3.as || (n3 += " The `as` option encountered was " + a2(t3.as) + `.`), n3 && console.error('ReactDOM.preload(): Expected two arguments, a non-empty `href` string and an `options` object with an `as` property valid for a `<link rel="preload" as="..." />` tag.%s', n3), typeof e3 == `string` && typeof t3 == `object` && t3 && typeof t3.as == `string`) {
          n3 = t3.as;
          var r3 = i2(n3, t3.crossOrigin);
          l2.d.L(e3, n3, { crossOrigin: r3, integrity: typeof t3.integrity == `string` ? t3.integrity : void 0, nonce: typeof t3.nonce == `string` ? t3.nonce : void 0, type: typeof t3.type == `string` ? t3.type : void 0, fetchPriority: typeof t3.fetchPriority == `string` ? t3.fetchPriority : void 0, referrerPolicy: typeof t3.referrerPolicy == `string` ? t3.referrerPolicy : void 0, imageSrcSet: typeof t3.imageSrcSet == `string` ? t3.imageSrcSet : void 0, imageSizes: typeof t3.imageSizes == `string` ? t3.imageSizes : void 0, media: typeof t3.media == `string` ? t3.media : void 0 });
        }
      }, e2.preloadModule = function(e3, t3) {
        var n3 = ``;
        typeof e3 == `string` && e3 || (n3 += " The `href` argument encountered was " + a2(e3) + `.`), t3 !== void 0 && typeof t3 != `object` ? n3 += " The `options` argument encountered was " + a2(t3) + `.` : t3 && `as` in t3 && typeof t3.as != `string` && (n3 += " The `as` option encountered was " + a2(t3.as) + `.`), n3 && console.error('ReactDOM.preloadModule(): Expected two arguments, a non-empty `href` string and, optionally, an `options` object with an `as` property valid for a `<link rel="modulepreload" as="..." />` tag.%s', n3), typeof e3 == `string` && (t3 ? (n3 = i2(t3.as, t3.crossOrigin), l2.d.m(e3, { as: typeof t3.as == `string` && t3.as !== `script` ? t3.as : void 0, crossOrigin: n3, integrity: typeof t3.integrity == `string` ? t3.integrity : void 0, nonce: typeof t3.nonce == `string` ? t3.nonce : void 0, fetchPriority: typeof t3.fetchPriority == `string` ? t3.fetchPriority : void 0 })) : l2.d.m(e3));
      }, e2.requestFormReset = function(e3) {
        l2.d.r(e3);
      }, e2.unstable_batchedUpdates = function(e3, t3) {
        return e3(t3);
      }, e2.useFormState = function(e3, t3, n3) {
        return s2().useFormState(e3, t3, n3);
      }, e2.useFormStatus = function() {
        return s2().useHostTransitionStatus();
      }, e2.version = `19.3.1`, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == `function` && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
    })();
  }));
  var m = o(((e2, t2) => {
    t2.exports = p();
  }));
  var h = o(((e2) => {
    (function() {
      function t2(e5, t5) {
        for (e5 = e5.memoizedState; e5 !== null && 0 < t5; ) e5 = e5.next, t5--;
        return e5;
      }
      function n2(e5, t5, r5, i5) {
        if (r5 >= t5.length) return i5;
        var a5 = t5[r5], o5 = Gm(e5) ? e5.slice() : B({}, e5);
        return o5[a5] = n2(e5[a5], t5, r5 + 1, i5), o5;
      }
      function r2(e5, t5, n5) {
        if (t5.length !== n5.length) console.warn(`copyWithRename() expects paths of the same length`);
        else {
          for (var r5 = 0; r5 < n5.length - 1; r5++) if (t5[r5] !== n5[r5]) {
            console.warn(`copyWithRename() expects paths to be the same except for the deepest key`);
            return;
          }
          return i2(e5, t5, n5, 0);
        }
      }
      function i2(e5, t5, n5, r5) {
        var a5 = t5[r5], o5 = Gm(e5) ? e5.slice() : B({}, e5);
        return r5 + 1 === t5.length ? (o5[n5[r5]] = o5[a5], Gm(o5) ? o5.splice(a5, 1) : delete o5[a5]) : o5[a5] = i2(e5[a5], t5, n5, r5 + 1), o5;
      }
      function a2(e5, t5, n5) {
        var r5 = t5[n5], i5 = Gm(e5) ? e5.slice() : B({}, e5);
        return n5 + 1 === t5.length ? (Gm(i5) ? i5.splice(r5, 1) : delete i5[r5], i5) : (i5[r5] = a2(e5[r5], t5, n5 + 1), i5);
      }
      function o2() {
        return false;
      }
      function s2() {
        return null;
      }
      function c2() {
        console.error(`Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://react.dev/link/rules-of-hooks`);
      }
      function l2() {
        console.error(`Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().`);
      }
      function d2() {
      }
      function p2() {
      }
      function h2(e5) {
        var t5 = [];
        return e5.forEach(function(e7) {
          t5.push(e7);
        }), t5.sort().join(`, `);
      }
      function g2(e5, t5, n5, r5) {
        return new jr(e5, t5, n5, r5);
      }
      function _2(e5, t5) {
        e5.context === L1 && (Jp(e5.current, 2, t5, e5, null, null), au());
      }
      function v2(e5, t5) {
        if (R1 !== null) {
          var n5 = t5.staleFamilies;
          t5 = t5.updatedFamilies, Iu(), Ar(e5.current, t5, n5), au();
        }
      }
      function y2(e5) {
        R1 = e5;
      }
      function b2(e5) {
        return !(!e5 || e5.nodeType !== 1 && e5.nodeType !== 9 && e5.nodeType !== 11);
      }
      function ee2(e5) {
        for (var t5 = e5, n5 = t5; n5 && !n5.alternate; ) t5 = n5, t5.flags & 4098 && (e5 = t5.return), n5 = t5.return;
        for (; t5.return; ) t5 = t5.return;
        return t5.tag === 3 ? e5 : null;
      }
      function te2(e5) {
        if (e5.tag === 13) {
          var t5 = e5.memoizedState;
          if (t5 === null && (e5 = e5.alternate, e5 !== null && (t5 = e5.memoizedState)), t5 !== null) return t5.dehydrated;
        }
        return null;
      }
      function ne2(e5) {
        if (e5.tag === 31) {
          var t5 = e5.memoizedState;
          if (t5 === null && (e5 = e5.alternate, e5 !== null && (t5 = e5.memoizedState)), t5 !== null) return t5.dehydrated;
        }
        return null;
      }
      function re2(e5) {
        if (ee2(e5) !== e5) throw Error(`Unable to find node on an unmounted component.`);
      }
      function x2(e5) {
        var t5 = e5.alternate;
        if (!t5) {
          if (t5 = ee2(e5), t5 === null) throw Error(`Unable to find node on an unmounted component.`);
          return t5 === e5 ? e5 : null;
        }
        for (var n5 = e5, r5 = t5; ; ) {
          var i5 = n5.return;
          if (i5 === null) break;
          var a5 = i5.alternate;
          if (a5 === null) {
            if (r5 = i5.return, r5 !== null) {
              n5 = r5;
              continue;
            }
            break;
          }
          if (i5.child === a5.child) {
            for (a5 = i5.child; a5; ) {
              if (a5 === n5) return re2(i5), e5;
              if (a5 === r5) return re2(i5), t5;
              a5 = a5.sibling;
            }
            throw Error(`Unable to find node on an unmounted component.`);
          }
          if (n5.return !== r5.return) n5 = i5, r5 = a5;
          else {
            for (var o5 = false, s5 = i5.child; s5; ) {
              if (s5 === n5) {
                o5 = true, n5 = i5, r5 = a5;
                break;
              }
              if (s5 === r5) {
                o5 = true, r5 = i5, n5 = a5;
                break;
              }
              s5 = s5.sibling;
            }
            if (!o5) {
              for (s5 = a5.child; s5; ) {
                if (s5 === n5) {
                  o5 = true, n5 = a5, r5 = i5;
                  break;
                }
                if (s5 === r5) {
                  o5 = true, r5 = a5, n5 = i5;
                  break;
                }
                s5 = s5.sibling;
              }
              if (!o5) throw Error(`Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.`);
            }
          }
          if (n5.alternate !== r5) throw Error(`Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.`);
        }
        if (n5.tag !== 3) throw Error(`Unable to find node on an unmounted component.`);
        return n5.stateNode.current === n5 ? e5 : t5;
      }
      function ie2(e5) {
        var t5 = e5.tag;
        if (t5 === 5 || t5 === 26 || t5 === 27 || t5 === 6) return e5;
        for (e5 = e5.child; e5 !== null; ) {
          if (t5 = ie2(e5), t5 !== null) return t5;
          e5 = e5.sibling;
        }
        return null;
      }
      function ae2(e5, t5, n5, r5, i5) {
        oe2(e5.child, false, t5, n5, r5, i5);
      }
      function oe2(e5, t5, n5, r5, i5, a5) {
        for (; e5 !== null; ) {
          if ((e5.tag === 5 || e5.tag === 27 || e5.tag === 6) && n5(e5, r5, i5, a5) || (e5.tag !== 22 || e5.memoizedState === null) && (t5 || e5.tag !== 5 && e5.tag !== 27) && oe2(e5.child, t5, n5, r5, i5, a5)) return true;
          e5 = e5.sibling;
        }
        return false;
      }
      function se2(e5) {
        for (e5 = e5.return; e5 !== null; ) {
          if (e5.tag === 3 || e5.tag === 5 || e5.tag === 27) return e5;
          e5 = e5.return;
        }
        return null;
      }
      function ce2(e5) {
        var t5 = false;
        for (e5 = e5.return; e5 !== null && (e5.tag === 4 && (t5 = true), e5.tag !== 3 && e5.tag !== 5 && e5.tag !== 27); ) e5 = e5.return;
        return t5;
      }
      function le2(e5) {
        var t5 = [null, null], n5 = se2(e5);
        return n5 === null || ue2(t5, e5, n5.child, { foundSelf: false }), t5;
      }
      function ue2(e5, t5, n5, r5) {
        for (; n5 !== null; ) {
          if (n5 === t5) r5.foundSelf = true;
          else if (n5.tag === 5 || n5.tag === 27 || n5.tag === 6) {
            if (r5.foundSelf) return e5[1] = n5, true;
            e5[0] = n5;
          } else if ((n5.tag !== 22 || n5.memoizedState === null) && ue2(e5, t5, n5.child, r5)) return true;
          n5 = n5.sibling;
        }
        return false;
      }
      function de2(e5) {
        switch (e5.tag) {
          case 5:
          case 27:
          case 6:
            return e5.stateNode;
          case 3:
            return e5.stateNode.containerInfo;
          default:
            throw Error(`Expected to find a host node. This is a bug in React.`);
        }
      }
      function fe2(e5, t5, n5) {
        return e5 === n5 || e5 === t5 && (Cm = e5, true);
      }
      function pe2(e5, t5, n5) {
        return e5 === n5 ? (wm = e5, false) : e5 === t5 && (wm !== null && (Cm = e5), true);
      }
      function me2(e5) {
        if (e5 === null) return null;
        do
          e5 = e5 === null ? null : e5.return;
        while (e5 && e5.tag !== 5 && e5.tag !== 27 && e5.tag !== 3);
        return e5 || null;
      }
      function he2(e5, t5, n5) {
        for (var r5 = 0, i5 = e5; i5; i5 = n5(i5)) r5++;
        i5 = 0;
        for (var a5 = t5; a5; a5 = n5(a5)) i5++;
        for (; 0 < r5 - i5; ) e5 = n5(e5), r5--;
        for (; 0 < i5 - r5; ) t5 = n5(t5), i5--;
        for (; r5--; ) {
          if (e5 === t5 || t5 !== null && e5 === t5.alternate) return e5;
          e5 = n5(e5), t5 = n5(t5);
        }
        return null;
      }
      function ge2(e5) {
        return typeof e5 != `object` || !e5 ? null : (e5 = Um && e5[Um] || e5[`@@iterator`], typeof e5 == `function` ? e5 : null);
      }
      function _e2(e5) {
        if (e5 == null) return null;
        if (typeof e5 == `function`) return e5.$$typeof === Wm ? null : e5.displayName || e5.name || null;
        if (typeof e5 == `string`) return e5;
        switch (e5) {
          case Om:
            return `Fragment`;
          case Am:
            return `Profiler`;
          case km:
            return `StrictMode`;
          case Pm:
            return `Suspense`;
          case Fm:
            return `SuspenseList`;
          case Rm:
            return `Activity`;
          case Vm:
            return `ViewTransition`;
        }
        if (typeof e5 == `object`) switch (typeof e5.tag == `number` && console.error(`Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.`), e5.$$typeof) {
          case Dm:
            return `Portal`;
          case Mm:
            return e5.displayName || `Context`;
          case jm:
            return (e5._context.displayName || `Context`) + `.Consumer`;
          case Nm:
            var t5 = e5.render;
            return e5 = e5.displayName, e5 ||= (e5 = t5.displayName || t5.name || ``, e5 === `` ? `ForwardRef` : `ForwardRef(` + e5 + `)`), e5;
          case Im:
            return t5 = e5.displayName || null, t5 === null ? _e2(e5.type) || `Memo` : t5;
          case Lm:
            t5 = e5._payload, e5 = e5._init;
            try {
              return _e2(e5(t5));
            } catch {
            }
        }
        return null;
      }
      function ve2(e5) {
        return typeof e5.tag == `number` ? S2(e5) : typeof e5.name == `string` ? e5.name : null;
      }
      function S2(e5) {
        var t5 = e5.type;
        switch (e5.tag) {
          case 31:
            return `Activity`;
          case 24:
            return `Cache`;
          case 9:
            return (t5._context.displayName || `Context`) + `.Consumer`;
          case 10:
            return t5.displayName || `Context`;
          case 18:
            return `DehydratedFragment`;
          case 11:
            return e5 = t5.render, e5 = e5.displayName || e5.name || ``, t5.displayName || (e5 === `` ? `ForwardRef` : `ForwardRef(` + e5 + `)`);
          case 7:
            return `Fragment`;
          case 26:
          case 27:
          case 5:
            return t5;
          case 4:
            return `Portal`;
          case 3:
            return `Root`;
          case 6:
            return `Text`;
          case 16:
            return _e2(t5);
          case 8:
            return t5 === km ? `StrictMode` : `Mode`;
          case 22:
            if (e5.return !== null) return S2(e5.return);
            break;
          case 12:
            return `Profiler`;
          case 21:
            return `Scope`;
          case 13:
            return `Suspense`;
          case 19:
            return `SuspenseList`;
          case 25:
            return `TracingMarker`;
          case 30:
            return `ViewTransition`;
          case 1:
          case 0:
          case 14:
          case 15:
            if (typeof t5 == `function`) return t5.displayName || t5.name || null;
            if (typeof t5 == `string`) return t5;
            break;
          case 29:
            if (t5 = e5._debugInfo, t5 != null) {
              for (var n5 = t5.length - 1; 0 <= n5; n5--) if (typeof t5[n5].name == `string`) return t5[n5].name;
            }
            if (e5.return !== null) return S2(e5.return);
        }
        return null;
      }
      function ye2(e5) {
        return { current: e5 };
      }
      function C2(e5, t5) {
        0 > Xm ? console.error(`Unexpected pop.`) : (t5 !== Ym[Xm] && console.error(`Unexpected Fiber popped.`), e5.current = Jm[Xm], Jm[Xm] = null, Ym[Xm] = null, Xm--);
      }
      function be2(e5, t5, n5) {
        Xm++, Jm[Xm] = e5.current, Ym[Xm] = n5, e5.current = t5;
      }
      function xe2(e5) {
        return e5 === null && console.error(`Expected host context to exist. This error is likely caused by a bug in React. Please file an issue.`), e5;
      }
      function Se2(e5, t5) {
        be2($m, t5, e5), be2(Qm, e5, e5), be2(Zm, null, e5);
        var n5 = t5.nodeType;
        switch (n5) {
          case 9:
          case 11:
            n5 = n5 === 9 ? `#document` : `#fragment`, t5 = (t5 = t5.documentElement) && (t5 = t5.namespaceURI) ? Kd(t5) : _6;
            break;
          default:
            if (n5 = t5.tagName, t5 = t5.namespaceURI) t5 = Kd(t5), t5 = qd(t5, n5);
            else switch (n5) {
              case `svg`:
                t5 = v6;
                break;
              case `math`:
                t5 = y6;
                break;
              default:
                t5 = _6;
            }
        }
        n5 = n5.toLowerCase(), n5 = Xt(null, n5), n5 = { context: t5, ancestorInfo: n5 }, C2(Zm, e5), be2(Zm, n5, e5);
      }
      function Ce2(e5) {
        C2(Zm, e5), C2(Qm, e5), C2($m, e5);
      }
      function we2() {
        return xe2(Zm.current);
      }
      function Te2(e5) {
        var t5 = e5.memoizedState;
        t5 !== null && ($6._currentValue = t5.memoizedState, be2(eh, e5, e5)), t5 = xe2(Zm.current);
        var n5 = e5.type, r5 = qd(t5.context, n5);
        n5 = Xt(t5.ancestorInfo, n5), r5 = { context: r5, ancestorInfo: n5 }, t5 !== r5 && (be2(Qm, e5, e5), be2(Zm, r5, e5));
      }
      function Ee2(e5) {
        Qm.current === e5 && (C2(Zm, e5), C2(Qm, e5)), eh.current === e5 && (C2(eh, e5), $6._currentValue = Q6);
      }
      function De2() {
      }
      function Oe2() {
        if (th === 0) {
          nh = console.log, rh = console.info, ih = console.warn, ah = console.error, oh = console.group, sh = console.groupCollapsed, ch = console.groupEnd;
          var e5 = { configurable: true, enumerable: true, value: De2, writable: true };
          Object.defineProperties(console, { info: e5, log: e5, warn: e5, error: e5, group: e5, groupCollapsed: e5, groupEnd: e5 });
        }
        th++;
      }
      function ke2() {
        if (th--, th === 0) {
          var e5 = { configurable: true, enumerable: true, writable: true };
          Object.defineProperties(console, { log: B({}, e5, { value: nh }), info: B({}, e5, { value: rh }), warn: B({}, e5, { value: ih }), error: B({}, e5, { value: ah }), group: B({}, e5, { value: oh }), groupCollapsed: B({}, e5, { value: sh }), groupEnd: B({}, e5, { value: ch }) });
        }
        0 > th && console.error(`disabledDepth fell below zero. This is a bug in React. Please file an issue.`);
      }
      function Ae2(e5) {
        var t5 = Error.prepareStackTrace;
        if (Error.prepareStackTrace = void 0, e5 = e5.stack, Error.prepareStackTrace = t5, e5.startsWith(`Error: react-stack-top-frame
`) && (e5 = e5.slice(29)), t5 = e5.indexOf(`
`), t5 !== -1 && (e5 = e5.slice(t5 + 1)), t5 = e5.indexOf(`react_stack_bottom_frame`), t5 !== -1 && (t5 = e5.lastIndexOf(`
`, t5)), t5 !== -1) e5 = e5.slice(0, t5);
        else return ``;
        return e5;
      }
      function je2(e5) {
        if (lh === void 0) try {
          throw Error();
        } catch (e7) {
          var t5 = e7.stack.trim().match(/\n( *(at )?)/);
          lh = t5 && t5[1] || ``, uh = -1 < e7.stack.indexOf(`
    at`) ? ` (<anonymous>)` : -1 < e7.stack.indexOf(`@`) ? `@unknown:0:0` : ``;
        }
        return `
` + lh + e5 + uh;
      }
      function Me2(e5, t5) {
        if (!e5 || dh) return ``;
        var n5 = fh.get(e5);
        if (n5 !== void 0) return n5;
        dh = true, n5 = Error.prepareStackTrace, Error.prepareStackTrace = void 0;
        var r5 = null;
        r5 = V.H, V.H = null, Oe2();
        try {
          var i5 = { DetermineComponentFrameRoot: function() {
            try {
              if (t5) {
                var n7 = function() {
                  throw Error();
                };
                if (Object.defineProperty(n7.prototype, "props", { set: function() {
                  throw Error();
                } }), typeof Reflect == `object` && Reflect.construct) {
                  try {
                    Reflect.construct(n7, []);
                  } catch (e7) {
                    var r7 = e7;
                  }
                  Reflect.construct(e5, [], n7);
                } else {
                  try {
                    n7.call();
                  } catch (e7) {
                    r7 = e7;
                  }
                  n7 = false;
                  try {
                    var i7 = Object.getOwnPropertyDescriptor(e5.prototype, `props`);
                    Object.defineProperty(e5.prototype, "props", { configurable: true, set: function() {
                      throw Error();
                    } }), n7 = true, new e5();
                  } finally {
                    n7 && (i7 === void 0 ? delete e5.prototype.props : Object.defineProperty(e5.prototype, "props", i7));
                  }
                }
              } else {
                try {
                  throw Error();
                } catch (e7) {
                  r7 = e7;
                }
                (n7 = e5()) && typeof n7.catch == `function` && n7.catch(function() {
                });
              }
            } catch (e7) {
              if (e7 && r7 && typeof e7.stack == `string`) return [e7.stack, r7.stack];
            }
            return [null, null];
          } };
          i5.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
          var a5 = Object.getOwnPropertyDescriptor(i5.DetermineComponentFrameRoot, `name`);
          a5 && a5.configurable && Object.defineProperty(i5.DetermineComponentFrameRoot, "name", { value: `DetermineComponentFrameRoot` });
          var o5 = i5.DetermineComponentFrameRoot(), s5 = o5[0], c5 = o5[1];
          if (s5 && c5) {
            var l5 = s5.split(`
`), u5 = c5.split(`
`);
            for (o5 = a5 = 0; a5 < l5.length && !l5[a5].includes(`DetermineComponentFrameRoot`); ) a5++;
            for (; o5 < u5.length && !u5[o5].includes(`DetermineComponentFrameRoot`); ) o5++;
            if (a5 === l5.length || o5 === u5.length) for (a5 = l5.length - 1, o5 = u5.length - 1; 1 <= a5 && 0 <= o5 && l5[a5] !== u5[o5]; ) o5--;
            for (; 1 <= a5 && 0 <= o5; a5--, o5--) if (l5[a5] !== u5[o5]) {
              if (a5 !== 1 || o5 !== 1) do
                if (a5--, o5--, 0 > o5 || l5[a5] !== u5[o5]) {
                  var d5 = `
` + l5[a5].replace(` at new `, ` at `);
                  return e5.displayName && d5.includes(`<anonymous>`) && (d5 = d5.replace(`<anonymous>`, e5.displayName)), typeof e5 == `function` && fh.set(e5, d5), d5;
                }
              while (1 <= a5 && 0 <= o5);
              break;
            }
          }
        } finally {
          dh = false, V.H = r5, ke2(), Error.prepareStackTrace = n5;
        }
        return l5 = (l5 = e5 ? e5.displayName || e5.name : ``) ? je2(l5) : ``, typeof e5 == `function` && fh.set(e5, l5), l5;
      }
      function Ne2(e5, t5) {
        switch (e5.tag) {
          case 26:
          case 27:
          case 5:
            return je2(e5.type);
          case 16:
            return je2(`Lazy`);
          case 13:
            return e5.child !== t5 && t5 !== null ? je2(`Suspense Fallback`) : je2(`Suspense`);
          case 19:
            return je2(`SuspenseList`);
          case 0:
          case 15:
            return Me2(e5.type, false);
          case 11:
            return Me2(e5.type.render, false);
          case 1:
            return Me2(e5.type, true);
          case 31:
            return je2(`Activity`);
          case 30:
            return je2(`ViewTransition`);
          default:
            return ``;
        }
      }
      function Pe2(e5) {
        try {
          var t5 = ``, n5 = null;
          do {
            t5 += Ne2(e5, n5);
            var r5 = e5._debugInfo;
            if (r5) for (var i5 = r5.length - 1; 0 <= i5; i5--) {
              var a5 = r5[i5];
              if (typeof a5.name == `string`) {
                var o5 = t5;
                e: {
                  var s5 = a5.name, c5 = a5.env, l5 = a5.debugLocation;
                  if (l5 != null) {
                    var u5 = Ae2(l5), d5 = u5.lastIndexOf(`
`), f5 = d5 === -1 ? u5 : u5.slice(d5 + 1);
                    if (f5.indexOf(s5) !== -1) {
                      var p5 = `
` + f5;
                      break e;
                    }
                  }
                  p5 = je2(s5 + (c5 ? ` [` + c5 + `]` : ``));
                }
                t5 = o5 + p5;
              }
            }
            n5 = e5, e5 = e5.return;
          } while (e5);
          return t5;
        } catch (e7) {
          return `
Error generating stack: ` + e7.message + `
` + e7.stack;
        }
      }
      function w2(e5) {
        return (e5 = e5 ? e5.displayName || e5.name : ``) ? je2(e5) : ``;
      }
      function Fe2() {
        if (ph === null) return null;
        var e5 = ph._debugOwner;
        return e5 == null ? null : ve2(e5);
      }
      function Ie2() {
        if (ph === null) return ``;
        var e5 = ph;
        try {
          var t5 = ``;
          switch (e5.tag === 6 && (e5 = e5.return), e5.tag) {
            case 26:
            case 27:
            case 5:
              t5 += je2(e5.type);
              break;
            case 13:
              t5 += je2(`Suspense`);
              break;
            case 19:
              t5 += je2(`SuspenseList`);
              break;
            case 31:
              t5 += je2(`Activity`);
              break;
            case 30:
              t5 += je2(`ViewTransition`);
              break;
            case 0:
            case 15:
            case 1:
              e5._debugOwner || t5 !== `` || (t5 += w2(e5.type));
              break;
            case 11:
              e5._debugOwner || t5 !== `` || (t5 += w2(e5.type.render));
          }
          for (; e5; ) if (typeof e5.tag == `number`) {
            var n5 = e5;
            e5 = n5._debugOwner;
            var r5 = n5._debugStack;
            if (e5 && r5) {
              var i5 = Ae2(r5);
              i5 !== `` && (t5 += `
` + i5);
            }
          } else if (e5.debugStack != null) {
            var a5 = e5.debugStack;
            (e5 = e5.owner) && a5 && (t5 += `
` + Ae2(a5));
          } else break;
          var o5 = t5;
        } catch (e7) {
          o5 = `
Error generating stack: ` + e7.message + `
` + e7.stack;
        }
        return o5;
      }
      function T2(e5, t5, n5, r5, i5, a5, o5) {
        var s5 = ph;
        Le2(e5);
        try {
          return e5 !== null && e5._debugTask ? e5._debugTask.run(t5.bind(null, n5, r5, i5, a5, o5)) : t5(n5, r5, i5, a5, o5);
        } finally {
          Le2(s5);
        }
        throw Error(`runWithFiberInDEV should never be called in production. This is a bug in React.`);
      }
      function Le2(e5) {
        V.getCurrentStack = e5 === null ? null : Ie2, mh = false, ph = e5;
      }
      function Re2(e5) {
        return typeof Symbol == `function` && Symbol.toStringTag && e5[Symbol.toStringTag] || e5.constructor.name || `Object`;
      }
      function ze2(e5) {
        try {
          return Be2(e5), false;
        } catch {
          return true;
        }
      }
      function Be2(e5) {
        return `` + e5;
      }
      function Ve2(e5, t5) {
        if (ze2(e5)) return console.error("The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before using it here.", t5, Re2(e5)), Be2(e5);
      }
      function E2(e5, t5) {
        if (ze2(e5)) return console.error("The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before using it here.", t5, Re2(e5)), Be2(e5);
      }
      function He2(e5) {
        if (ze2(e5)) return console.error(`Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before using it here.`, Re2(e5)), Be2(e5);
      }
      function Ue2(e5) {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u`) return false;
        var t5 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (t5.isDisabled) return true;
        if (!t5.supportsFiber) return console.error(`The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://react.dev/link/react-devtools`), true;
        try {
          kh = t5.inject(e5), Ah = t5;
        } catch (e7) {
          console.error(`React instrumentation encountered an error: %o.`, e7);
        }
        return !!t5.checkDCE;
      }
      function D2(e5) {
        if (typeof Dh == `function` && Oh(e5), Ah && typeof Ah.setStrictMode == `function`) try {
          Ah.setStrictMode(kh, e5);
        } catch (e7) {
          jh || (jh = true, console.error(`React instrumentation encountered an error: %o`, e7));
        }
      }
      function We2(e5) {
        return e5 >>>= 0, e5 === 0 ? 32 : 31 - (Ph(e5) / Fh | 0) | 0;
      }
      function Ge2(e5) {
        var t5 = e5 & 42;
        if (t5 !== 0) return t5;
        switch (e5 & -e5) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
            return 64;
          case 128:
            return 128;
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
            return e5 & -e5;
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return e5 & 3932160;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
            return e5 & 62914560;
          case 67108864:
            return 67108864;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 0;
          default:
            return console.error(`Should have found matching lanes. This is a bug in React.`), e5;
        }
      }
      function Ke2(e5, t5, n5) {
        var r5 = e5.pendingLanes;
        if (r5 === 0) return 0;
        var i5 = 0, a5 = e5.suspendedLanes, o5 = e5.pingedLanes;
        e5 = e5.warmLanes;
        var s5 = r5 & 134217727;
        return s5 === 0 ? (s5 = r5 & ~a5, s5 === 0 ? o5 === 0 ? n5 || (n5 = r5 & ~e5, n5 !== 0 && (i5 = Ge2(n5))) : i5 = Ge2(o5) : i5 = Ge2(s5)) : (r5 = s5 & ~a5, r5 === 0 ? (o5 &= s5, o5 === 0 ? n5 || (n5 = s5 & ~e5, n5 !== 0 && (i5 = Ge2(n5))) : i5 = Ge2(o5)) : i5 = Ge2(r5)), i5 === 0 ? 0 : t5 !== 0 && t5 !== i5 && (t5 & a5) === 0 && (a5 = i5 & -i5, n5 = t5 & -t5, a5 >= n5 || a5 === 32 && n5 & 4194048) ? t5 : i5;
      }
      function qe2(e5, t5) {
        return (e5.pendingLanes & ~(e5.suspendedLanes & ~e5.pingedLanes) & t5) === 0;
      }
      function Je2(e5, t5) {
        t5 & 8 && (t5 |= t5 & 32);
        var n5 = e5.entangledLanes;
        if (n5 !== 0) for (e5 = e5.entanglements, n5 &= t5; 0 < n5; ) {
          var r5 = 31 - Nh(n5), i5 = 1 << r5;
          t5 |= e5[r5], n5 &= ~i5;
        }
        return t5;
      }
      function O2(e5, t5) {
        switch (e5) {
          case 1:
          case 2:
          case 4:
          case 8:
          case 64:
            return t5 + 250;
          case 16:
          case 32:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return t5 + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return console.error(`Should have found matching lanes. This is a bug in React.`), -1;
        }
      }
      function Ye2() {
        var e5 = Rh;
        return Rh <<= 1, !(Rh & 62914560) && (Rh = 4194304), e5;
      }
      function k2(e5) {
        for (var t5 = [], n5 = 0; 31 > n5; n5++) t5.push(e5);
        return t5;
      }
      function Xe2(e5, t5) {
        e5.pendingLanes |= t5, t5 !== 268435456 && (e5.suspendedLanes = 0, e5.pingedLanes = 0, e5.warmLanes = 0);
      }
      function Ze2(e5, t5, n5, r5, i5, a5) {
        var o5 = e5.pendingLanes;
        e5.pendingLanes = n5, e5.suspendedLanes = 0, e5.pingedLanes = 0, e5.warmLanes = 0, e5.expiredLanes &= n5, e5.entangledLanes &= n5, e5.errorRecoveryDisabledLanes &= n5, e5.shellSuspendCounter = 0;
        var s5 = e5.entanglements, c5 = e5.expirationTimes, l5 = e5.hiddenUpdates;
        for (n5 = o5 & ~n5; 0 < n5; ) {
          var u5 = 31 - Nh(n5), d5 = 1 << u5;
          s5[u5] = 0, c5[u5] = -1;
          var f5 = l5[u5];
          if (f5 !== null) for (l5[u5] = null, u5 = 0; u5 < f5.length; u5++) {
            var p5 = f5[u5];
            p5 !== null && (p5.lane &= -536870913);
          }
          n5 &= ~d5;
        }
        r5 !== 0 && Qe2(e5, r5, 0), a5 !== 0 && i5 === 0 && e5.tag !== 0 && (e5.suspendedLanes |= a5 & ~(o5 & ~t5));
      }
      function Qe2(e5, t5, n5) {
        e5.pendingLanes |= t5, e5.suspendedLanes &= ~t5;
        var r5 = 31 - Nh(t5);
        e5.entangledLanes |= t5, e5.entanglements[r5] = e5.entanglements[r5] | 1073741824 | n5 & 261930;
      }
      function A2(e5, t5) {
        var n5 = e5.entangledLanes |= t5;
        for (e5 = e5.entanglements; n5; ) {
          var r5 = 31 - Nh(n5), i5 = 1 << r5;
          i5 & t5 | e5[r5] & t5 && (e5[r5] |= t5), n5 &= ~i5;
        }
      }
      function $e2(e5, t5) {
        var n5 = t5 & -t5;
        return n5 = n5 & 42 ? 1 : j2(n5), (n5 & (e5.suspendedLanes | t5)) === 0 ? n5 : 0;
      }
      function j2(e5) {
        switch (e5) {
          case 2:
            e5 = 1;
            break;
          case 8:
            e5 = 4;
            break;
          case 32:
            e5 = 16;
            break;
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
            e5 = 128;
            break;
          case 268435456:
            e5 = 134217728;
            break;
          default:
            e5 = 0;
        }
        return e5;
      }
      function et2(e5, t5, n5) {
        if (Mh) for (e5 = e5.pendingUpdatersLaneMap; 0 < n5; ) {
          var r5 = 31 - Nh(n5), i5 = 1 << r5;
          e5[r5].add(t5), n5 &= ~i5;
        }
      }
      function M2(e5, t5) {
        if (Mh) for (var n5 = e5.pendingUpdatersLaneMap, r5 = e5.memoizedUpdaters; 0 < t5; ) {
          var i5 = 31 - Nh(t5);
          e5 = 1 << i5, i5 = n5[i5], 0 < i5.size && (i5.forEach(function(e7) {
            var t7 = e7.alternate;
            t7 !== null && r5.has(t7) || r5.add(e7);
          }), i5.clear()), t5 &= ~e5;
        }
      }
      function tt2(e5) {
        return e5 &= -e5, zh !== 0 && zh < e5 ? Bh !== 0 && Bh < e5 ? e5 & 134217727 ? Vh : Hh : Bh : zh;
      }
      function N2() {
        var e5 = Km.p;
        return e5 === 0 ? (e5 = window.event, e5 === void 0 ? Vh : am(e5.type)) : e5;
      }
      function nt2(e5, t5) {
        var n5 = Km.p;
        try {
          return Km.p = e5, t5();
        } finally {
          Km.p = n5;
        }
      }
      function P2(e5) {
        delete e5[Wh], delete e5[Gh], delete e5[Jh], delete e5[Yh];
      }
      function rt2(e5) {
        var t5;
        if (t5 = e5[Wh]) return t5;
        for (var n5 = e5.parentNode; n5; ) {
          if (t5 = n5[Kh] || n5[Wh]) {
            if (n5 = t5.alternate, t5.child !== null || n5 !== null && n5.child !== null) for (e5 = sp(e5); e5 !== null; ) {
              if (n5 = e5[Wh]) return n5;
              e5 = sp(e5);
            }
            return t5;
          }
          e5 = n5, n5 = e5.parentNode;
        }
        return null;
      }
      function F2(e5) {
        if (e5 = e5[Wh] || e5[Kh]) {
          var t5 = e5.tag;
          if (t5 === 5 || t5 === 6 || t5 === 13 || t5 === 31 || t5 === 26 || t5 === 27 || t5 === 3) return e5;
        }
        return null;
      }
      function it2(e5) {
        var t5 = e5.tag;
        if (t5 === 5 || t5 === 26 || t5 === 27 || t5 === 6) return e5.stateNode;
        throw Error(`getNodeFromInstance: Invalid argument.`);
      }
      function at2(e5) {
        var t5 = e5[Xh];
        return t5 ||= e5[Xh] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }, t5;
      }
      function ot2(e5) {
        e5[Zh] = true;
      }
      function I2(e5) {
        e5[Qh] = void 0;
      }
      function st2(e5, t5) {
        ct2(e5, t5), ct2(e5 + `Capture`, t5);
      }
      function ct2(e5, t5) {
        eg[e5] && console.error("EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.", e5), eg[e5] = t5;
        var n5 = e5.toLowerCase();
        for (tg[n5] = e5, e5 === `onDoubleClick` && (tg.ondblclick = e5), e5 = 0; e5 < t5.length; e5++) $h.add(t5[e5]);
      }
      function lt2(e5, t5) {
        ng[t5.type] || t5.onChange || t5.onInput || t5.readOnly || t5.disabled || t5.value == null || console.error(e5 === `select` ? "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set `onChange`." : "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`."), t5.onChange || t5.readOnly || t5.disabled || t5.checked == null || console.error("You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.");
      }
      function ut2(e5) {
        return hh.call(ag, e5) ? true : hh.call(ig, e5) ? false : rg.test(e5) ? ag[e5] = true : (ig[e5] = true, console.error("Invalid attribute name: `%s`", e5), false);
      }
      function dt2() {
        var e5 = og;
        return og = false, e5;
      }
      function ft2(e5, t5, n5) {
        if (ut2(t5)) {
          if (!e5.hasAttribute(t5)) {
            switch (typeof n5) {
              case `symbol`:
              case `object`:
              case `function`:
                return n5;
              case `boolean`:
                if (false === n5) return n5;
            }
            return n5 === void 0 ? void 0 : null;
          }
          return e5 = t5.toLowerCase() === `nonce` ? e5.nonce : e5.getAttribute(t5), e5 === `` && true === n5 || (Ve2(n5, t5), e5 === `` + n5 ? n5 : e5);
        }
      }
      function pt2(e5, t5, n5) {
        if (ut2(t5)) {
          if (n5 === null) e5.removeAttribute(t5);
          else {
            switch (typeof n5) {
              case `undefined`:
              case `function`:
              case `symbol`:
                e5.removeAttribute(t5);
                return;
              case `boolean`:
                var r5 = t5.toLowerCase().slice(0, 5);
                if (r5 !== `data-` && r5 !== `aria-`) {
                  e5.removeAttribute(t5);
                  return;
                }
            }
            Ve2(n5, t5), e5.setAttribute(t5, n5);
          }
        }
      }
      function mt(e5, t5, n5) {
        if (n5 === null) e5.removeAttribute(t5);
        else {
          switch (typeof n5) {
            case `undefined`:
            case `function`:
            case `symbol`:
            case `boolean`:
              e5.removeAttribute(t5);
              return;
          }
          Ve2(n5, t5), e5.setAttribute(t5, n5);
        }
      }
      function ht(e5, t5, n5, r5) {
        if (r5 === null) e5.removeAttribute(n5);
        else {
          switch (typeof r5) {
            case `undefined`:
            case `function`:
            case `symbol`:
            case `boolean`:
              e5.removeAttribute(n5);
              return;
          }
          Ve2(r5, n5), e5.setAttributeNS(t5, n5, r5);
        }
      }
      function gt(e5) {
        switch (typeof e5) {
          case `bigint`:
          case `boolean`:
          case `number`:
          case `string`:
          case `undefined`:
            return e5;
          case `object`:
            return He2(e5), e5;
          default:
            return ``;
        }
      }
      function _t(e5) {
        var t5 = e5.type;
        return (e5 = e5.nodeName) && e5.toLowerCase() === `input` && (t5 === `checkbox` || t5 === `radio`);
      }
      function vt(e5, t5, n5) {
        var r5 = Object.getOwnPropertyDescriptor(e5.constructor.prototype, t5);
        if (!e5.hasOwnProperty(t5) && r5 !== void 0 && typeof r5.get == `function` && typeof r5.set == `function`) {
          var i5 = r5.get, a5 = r5.set;
          return Object.defineProperty(e5, t5, { configurable: true, get: function() {
            return i5.call(this);
          }, set: function(e7) {
            He2(e7), n5 = `` + e7, a5.call(this, e7);
          } }), Object.defineProperty(e5, t5, { enumerable: r5.enumerable }), { getValue: function() {
            return n5;
          }, setValue: function(e7) {
            He2(e7), n5 = `` + e7;
          }, stopTracking: function() {
            e5._valueTracker = null, delete e5[t5];
          } };
        }
      }
      function yt(e5) {
        if (!e5._valueTracker) {
          var t5 = _t(e5) ? `checked` : `value`;
          e5._valueTracker = vt(e5, t5, `` + e5[t5]);
        }
      }
      function bt(e5) {
        if (!e5) return false;
        var t5 = e5._valueTracker;
        if (!t5) return true;
        var n5 = t5.getValue(), r5 = ``;
        return e5 && (r5 = _t(e5) ? e5.checked ? `true` : `false` : e5.value), e5 = r5, e5 !== n5 && (t5.setValue(e5), true);
      }
      function xt(e5) {
        return e5.replace(sg, function(e7) {
          return `\\` + e7.charCodeAt(0).toString(16) + ` `;
        });
      }
      function St(e5, t5) {
        t5.checked === void 0 || t5.defaultChecked === void 0 || lg || (console.error(`%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components`, Fe2() || `A component`, t5.type), lg = true), t5.value === void 0 || t5.defaultValue === void 0 || cg || (console.error(`%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components`, Fe2() || `A component`, t5.type), cg = true);
      }
      function Ct(e5, t5, n5, r5, i5, a5, o5, s5) {
        e5.name = ``, o5 != null && typeof o5 != `function` && typeof o5 != `symbol` && typeof o5 != `boolean` ? (Ve2(o5, `type`), e5.type = o5) : e5.removeAttribute(`type`), t5 == null ? o5 !== `submit` && o5 !== `reset` || e5.removeAttribute(`value`) : o5 === `number` ? (t5 === 0 && e5.value === `` || e5.value != t5) && (e5.value = `` + gt(t5)) : e5.value !== `` + gt(t5) && (e5.value = `` + gt(t5)), t5 == null ? n5 == null ? r5 != null && e5.removeAttribute(`value`) : Tt(e5, gt(n5)) : o5 === `number` && e5.value == t5 ? Tt(e5, gt(e5.value)) : Tt(e5, gt(t5)), i5 == null && a5 != null && (e5.defaultChecked = !!a5), i5 != null && (e5.checked = i5 && typeof i5 != `function` && typeof i5 != `symbol`), s5 != null && typeof s5 != `function` && typeof s5 != `symbol` && typeof s5 != `boolean` ? (Ve2(s5, `name`), e5.name = `` + gt(s5)) : e5.removeAttribute(`name`);
      }
      function wt(e5, t5, n5, r5, i5, a5, o5, s5) {
        if (a5 != null && typeof a5 != `function` && typeof a5 != `symbol` && typeof a5 != `boolean` && (Ve2(a5, `type`), e5.type = a5), t5 != null || n5 != null) {
          if (!(a5 !== `submit` && a5 !== `reset` || t5 != null)) {
            yt(e5);
            return;
          }
          n5 = n5 == null ? `` : `` + gt(n5), t5 = t5 == null ? n5 : `` + gt(t5), s5 || t5 === e5.value || (e5.value = t5), e5.defaultValue = t5;
        }
        r5 ??= i5, r5 = typeof r5 != `function` && typeof r5 != `symbol` && !!r5, e5.checked = s5 ? e5.checked : !!r5, e5.defaultChecked = !!r5, o5 != null && typeof o5 != `function` && typeof o5 != `symbol` && typeof o5 != `boolean` && (Ve2(o5, `name`), e5.name = o5), yt(e5);
      }
      function Tt(e5, t5) {
        e5.defaultValue !== `` + t5 && (e5.defaultValue = `` + t5);
      }
      function Et(e5, t5) {
        t5.value ?? (typeof t5.children == `object` && t5.children !== null ? xm.Children.forEach(t5.children, function(e7) {
          e7 == null || typeof e7 == `string` || typeof e7 == `number` || typeof e7 == `bigint` || dg || (dg = true, console.error("Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>."));
        }) : t5.dangerouslySetInnerHTML == null || fg || (fg = true, console.error("Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected."))), t5.selected == null || ug || (console.error("Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."), ug = true);
      }
      function Dt() {
        var e5 = Fe2();
        return e5 ? `

Check the render method of \`` + e5 + "`." : ``;
      }
      function Ot(e5, t5, n5, r5) {
        if (e5 = e5.options, t5) {
          t5 = {};
          for (var i5 = 0; i5 < n5.length; i5++) t5[`$` + n5[i5]] = true;
          for (n5 = 0; n5 < e5.length; n5++) i5 = t5.hasOwnProperty(`$` + e5[n5].value), e5[n5].selected !== i5 && (e5[n5].selected = i5), i5 && r5 && (e5[n5].defaultSelected = true);
        } else {
          for (n5 = `` + gt(n5), t5 = null, i5 = 0; i5 < e5.length; i5++) {
            if (e5[i5].value === n5) {
              e5[i5].selected = true, r5 && (e5[i5].defaultSelected = true);
              return;
            }
            t5 !== null || e5[i5].disabled || (t5 = e5[i5]);
          }
          t5 !== null && (t5.selected = true);
        }
      }
      function kt(e5, t5) {
        for (e5 = 0; e5 < mg.length; e5++) {
          var n5 = mg[e5];
          if (t5[n5] != null) {
            var r5 = Gm(t5[n5]);
            t5.multiple && !r5 ? console.error("The `%s` prop supplied to <select> must be an array if `multiple` is true.%s", n5, Dt()) : !t5.multiple && r5 && console.error("The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s", n5, Dt());
          }
        }
        t5.value === void 0 || t5.defaultValue === void 0 || pg || (console.error(`Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://react.dev/link/controlled-components`), pg = true);
      }
      function At(e5, t5) {
        t5.value === void 0 || t5.defaultValue === void 0 || hg || (console.error(`%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://react.dev/link/controlled-components`, Fe2() || `A component`), hg = true), t5.children != null && t5.value == null && console.error("Use the `defaultValue` or `value` props instead of setting children on <textarea>.");
      }
      function jt(e5, t5, n5) {
        t5 != null && (t5 = `` + gt(t5), t5 !== e5.value && (e5.value = t5), n5 == null) ? e5.defaultValue !== t5 && (e5.defaultValue = t5) : e5.defaultValue = n5 == null ? `` : `` + gt(n5);
      }
      function Mt(e5, t5, n5, r5) {
        if (t5 == null) {
          if (r5 != null) {
            if (n5 != null) throw Error("If you supply `defaultValue` on a <textarea>, do not pass children.");
            if (Gm(r5)) {
              if (1 < r5.length) throw Error(`<textarea> can only have at most one child.`);
              r5 = r5[0];
            }
            n5 = r5;
          }
          n5 ??= ``, t5 = n5;
        }
        n5 = gt(t5), e5.defaultValue = n5, r5 = e5.textContent, r5 === n5 && r5 !== `` && r5 !== null && (e5.value = r5), yt(e5);
      }
      function Nt(e5, t5) {
        return e5.serverProps === void 0 && e5.serverTail.length === 0 && e5.children.length === 1 && 3 < e5.distanceFromLeaf && e5.distanceFromLeaf > 15 - t5 ? Nt(e5.children[0], t5) : e5;
      }
      function Pt(e5) {
        return `  ` + `  `.repeat(e5);
      }
      function Ft(e5) {
        return `+ ` + `  `.repeat(e5);
      }
      function It(e5) {
        return `- ` + `  `.repeat(e5);
      }
      function Lt(e5) {
        switch (e5.tag) {
          case 26:
          case 27:
          case 5:
            return e5.type;
          case 16:
            return `Lazy`;
          case 31:
            return `Activity`;
          case 13:
            return `Suspense`;
          case 19:
            return `SuspenseList`;
          case 0:
          case 15:
            return e5 = e5.type, e5.displayName || e5.name || null;
          case 11:
            return e5 = e5.type.render, e5.displayName || e5.name || null;
          case 1:
            return e5 = e5.type, e5.displayName || e5.name || null;
          default:
            return null;
        }
      }
      function Rt(e5, t5) {
        return gg.test(e5) ? (e5 = JSON.stringify(e5), e5.length > t5 - 2 ? 8 > t5 ? `{"..."}` : `{` + e5.slice(0, t5 - 7) + `..."}` : `{` + e5 + `}`) : e5.length > t5 ? 5 > t5 ? `{"..."}` : e5.slice(0, t5 - 3) + `...` : e5;
      }
      function zt(e5, t5, n5) {
        var r5 = 120 - 2 * n5;
        if (t5 === null) return Ft(n5) + Rt(e5, r5) + `
`;
        if (typeof t5 == `string`) {
          for (var i5 = 0; i5 < t5.length && i5 < e5.length && t5.charCodeAt(i5) === e5.charCodeAt(i5); i5++) ;
          return i5 > r5 - 8 && 10 < i5 && (e5 = `...` + e5.slice(i5 - 8), t5 = `...` + t5.slice(i5 - 8)), Ft(n5) + Rt(e5, r5) + `
` + It(n5) + Rt(t5, r5) + `
`;
        }
        return Pt(n5) + Rt(e5, r5) + `
`;
      }
      function Bt(e5) {
        return Object.prototype.toString.call(e5).replace(/^\[object (.*)\]$/, function(e7, t5) {
          return t5;
        });
      }
      function Vt(e5, t5) {
        switch (typeof e5) {
          case `string`:
            return e5 = JSON.stringify(e5), e5.length > t5 ? 5 > t5 ? `"..."` : e5.slice(0, t5 - 4) + `..."` : e5;
          case `object`:
            if (e5 === null) return `null`;
            if (Gm(e5)) return `[...]`;
            if (e5.$$typeof === Em) return (t5 = _e2(e5.type)) ? `<` + t5 + `>` : `<...>`;
            var n5 = Bt(e5);
            if (n5 === `Object`) {
              for (var r5 in n5 = ``, t5 -= 2, e5) if (e5.hasOwnProperty(r5)) {
                var i5 = JSON.stringify(r5);
                if (i5 !== `"` + r5 + `"` && (r5 = i5), t5 -= r5.length - 2, i5 = Vt(e5[r5], 15 > t5 ? t5 : 15), t5 -= i5.length, 0 > t5) {
                  n5 += n5 === `` ? `...` : `, ...`;
                  break;
                }
                n5 += (n5 === `` ? `` : `,`) + r5 + `:` + i5;
              }
              return `{` + n5 + `}`;
            }
            return n5;
          case `function`:
            return (t5 = e5.displayName || e5.name) ? `function ` + t5 : `function`;
          default:
            return String(e5);
        }
      }
      function Ht(e5, t5) {
        return typeof e5 != `string` || gg.test(e5) ? `{` + Vt(e5, t5 - 2) + `}` : e5.length > t5 - 2 ? 5 > t5 ? `"..."` : `"` + e5.slice(0, t5 - 5) + `..."` : `"` + e5 + `"`;
      }
      function Ut(e5, t5, n5) {
        var r5 = 120 - n5.length - e5.length, i5 = [], a5;
        for (a5 in t5) if (t5.hasOwnProperty(a5) && a5 !== `children`) {
          var o5 = Ht(t5[a5], 120 - n5.length - a5.length - 1);
          r5 -= a5.length + o5.length + 2, i5.push(a5 + `=` + o5);
        }
        return i5.length === 0 ? n5 + `<` + e5 + `>
` : 0 < r5 ? n5 + `<` + e5 + ` ` + i5.join(` `) + `>
` : n5 + `<` + e5 + `
` + n5 + `  ` + i5.join(`
` + n5 + `  `) + `
` + n5 + `>
`;
      }
      function Wt(e5, t5, n5) {
        var r5 = ``, i5 = B({}, t5), a5;
        for (a5 in e5) if (e5.hasOwnProperty(a5)) {
          delete i5[a5];
          var o5 = 120 - 2 * n5 - a5.length - 2, s5 = Vt(e5[a5], o5);
          t5.hasOwnProperty(a5) ? (o5 = Vt(t5[a5], o5), r5 += Ft(n5) + a5 + `: ` + s5 + `
`, r5 += It(n5) + a5 + `: ` + o5 + `
`) : r5 += Ft(n5) + a5 + `: ` + s5 + `
`;
        }
        for (var c5 in i5) i5.hasOwnProperty(c5) && (e5 = Vt(i5[c5], 120 - 2 * n5 - c5.length - 2), r5 += It(n5) + c5 + `: ` + e5 + `
`);
        return r5;
      }
      function Gt(e5, t5, n5, r5) {
        var i5 = ``, a5 = /* @__PURE__ */ new Map();
        for (l5 in n5) n5.hasOwnProperty(l5) && a5.set(l5.toLowerCase(), l5);
        if (a5.size === 1 && a5.has(`children`)) i5 += Ut(e5, t5, Pt(r5));
        else {
          for (var o5 in t5) if (t5.hasOwnProperty(o5) && o5 !== `children`) {
            var s5 = 120 - 2 * (r5 + 1) - o5.length - 1, c5 = a5.get(o5.toLowerCase());
            if (c5 !== void 0) {
              a5.delete(o5.toLowerCase());
              var l5 = t5[o5];
              c5 = n5[c5];
              var u5 = Ht(l5, s5);
              s5 = Ht(c5, s5), typeof l5 == `object` && l5 && typeof c5 == `object` && c5 && Bt(l5) === `Object` && Bt(c5) === `Object` && (2 < Object.keys(l5).length || 2 < Object.keys(c5).length || -1 < u5.indexOf(`...`) || -1 < s5.indexOf(`...`)) ? i5 += Pt(r5 + 1) + o5 + `={{
` + Wt(l5, c5, r5 + 2) + Pt(r5 + 1) + `}}
` : (i5 += Ft(r5 + 1) + o5 + `=` + u5 + `
`, i5 += It(r5 + 1) + o5 + `=` + s5 + `
`);
            } else i5 += Pt(r5 + 1) + o5 + `=` + Ht(t5[o5], s5) + `
`;
          }
          a5.forEach(function(e7) {
            if (e7 !== `children`) {
              var t7 = 120 - 2 * (r5 + 1) - e7.length - 1;
              i5 += It(r5 + 1) + e7 + `=` + Ht(n5[e7], t7) + `
`;
            }
          }), i5 = i5 === `` ? Pt(r5) + `<` + e5 + `>
` : Pt(r5) + `<` + e5 + `
` + i5 + Pt(r5) + `>
`;
        }
        return e5 = n5.children, t5 = t5.children, typeof e5 == `string` || typeof e5 == `number` || typeof e5 == `bigint` ? (a5 = ``, (typeof t5 == `string` || typeof t5 == `number` || typeof t5 == `bigint`) && (a5 = `` + t5), i5 += zt(a5, `` + e5, r5 + 1)) : (typeof t5 == `string` || typeof t5 == `number` || typeof t5 == `bigint`) && (i5 = e5 == null ? i5 + zt(`` + t5, null, r5 + 1) : i5 + zt(`` + t5, void 0, r5 + 1)), i5;
      }
      function Kt(e5, t5) {
        var n5 = Lt(e5);
        if (n5 === null) {
          for (n5 = ``, e5 = e5.child; e5; ) n5 += Kt(e5, t5), e5 = e5.sibling;
          return n5;
        }
        return Pt(t5) + `<` + n5 + `>
`;
      }
      function qt(e5, t5) {
        var n5 = Nt(e5, t5);
        if (n5 !== e5 && (e5.children.length !== 1 || e5.children[0] !== n5)) return Pt(t5) + `...
` + qt(n5, t5 + 1);
        n5 = ``;
        var r5 = e5.fiber._debugInfo;
        if (r5) for (var i5 = 0; i5 < r5.length; i5++) {
          var a5 = r5[i5].name;
          typeof a5 == `string` && (n5 += Pt(t5) + `<` + a5 + `>
`, t5++);
        }
        if (r5 = ``, i5 = e5.fiber.pendingProps, e5.fiber.tag === 6) r5 = zt(i5, e5.serverProps, t5), t5++;
        else if (a5 = Lt(e5.fiber), a5 !== null) {
          if (e5.serverProps === void 0) {
            r5 = t5;
            var o5 = 120 - 2 * r5 - a5.length - 2, s5 = ``;
            for (l5 in i5) if (i5.hasOwnProperty(l5) && l5 !== `children`) {
              var c5 = Ht(i5[l5], 15);
              if (o5 -= l5.length + c5.length + 2, 0 > o5) {
                s5 += ` ...`;
                break;
              }
              s5 += ` ` + l5 + `=` + c5;
            }
            r5 = Pt(r5) + `<` + a5 + s5 + `>
`, t5++;
          } else e5.serverProps === null ? (r5 = Ut(a5, i5, Ft(t5)), t5++) : typeof e5.serverProps == `string` ? console.error(`Should not have matched a non HostText fiber to a Text node. This is a bug in React.`) : (r5 = Gt(a5, i5, e5.serverProps, t5), t5++);
        }
        var l5 = ``;
        for (i5 = e5.fiber.child, a5 = 0; i5 && a5 < e5.children.length; ) o5 = e5.children[a5], o5.fiber === i5 ? (l5 += qt(o5, t5), a5++) : l5 += Kt(i5, t5), i5 = i5.sibling;
        for (i5 && 0 < e5.children.length && (l5 += Pt(t5) + `...
`), i5 = e5.serverTail, e5.serverProps === null && t5--, e5 = 0; e5 < i5.length; e5++) a5 = i5[e5], l5 = typeof a5 == `string` ? l5 + (It(t5) + Rt(a5, 120 - 2 * t5) + `
`) : l5 + Ut(a5.type, a5.props, It(t5));
        return n5 + r5 + l5;
      }
      function Jt(e5) {
        try {
          return `

` + qt(e5, 0);
        } catch {
          return ``;
        }
      }
      function Yt(e5, t5, n5) {
        for (var r5 = t5, i5 = null, a5 = 0; r5; ) r5 === e5 && (a5 = 0), i5 = { fiber: r5, children: i5 === null ? [] : [i5], serverProps: r5 === t5 ? n5 : r5 === e5 ? null : void 0, serverTail: [], distanceFromLeaf: a5 }, a5++, r5 = r5.return;
        return i5 === null ? `` : Jt(i5).replaceAll(/^[+-]/gm, `>`);
      }
      function Xt(e5, t5) {
        var n5 = B({}, e5 || xg), r5 = { tag: t5 };
        return vg.indexOf(t5) !== -1 && (n5.aTagInScope = null, n5.buttonTagInScope = null, n5.nobrTagInScope = null), yg.indexOf(t5) !== -1 && (n5.pTagInButtonScope = null), _g.indexOf(t5) !== -1 && t5 !== `address` && t5 !== `div` && t5 !== `p` && (n5.listItemTagAutoclosing = null, n5.dlItemTagAutoclosing = null), n5.current = r5, t5 === `form` && (n5.formTag = r5), t5 === `a` && (n5.aTagInScope = r5), t5 === `button` && (n5.buttonTagInScope = r5), t5 === `nobr` && (n5.nobrTagInScope = r5), t5 === `p` && (n5.pTagInButtonScope = r5), t5 === `li` && (n5.listItemTagAutoclosing = r5), (t5 === `dd` || t5 === `dt`) && (n5.dlItemTagAutoclosing = r5), t5 === `#document` || t5 === `html` ? n5.containerTagInScope = null : n5.containerTagInScope ||= r5, e5 !== null || t5 !== `#document` && t5 !== `html` && t5 !== `body` ? true === n5.implicitRootScope && (n5.implicitRootScope = false) : n5.implicitRootScope = true, n5;
      }
      function Zt(e5, t5, n5) {
        switch (t5) {
          case `tr`:
            return e5 === `th` || e5 === `td` || e5 === `style` || e5 === `script` || e5 === `template`;
          case `tbody`:
          case `thead`:
          case `tfoot`:
            return e5 === `tr` || e5 === `style` || e5 === `script` || e5 === `template`;
          case `colgroup`:
            return e5 === `col` || e5 === `template`;
          case `table`:
            return e5 === `caption` || e5 === `colgroup` || e5 === `tbody` || e5 === `tfoot` || e5 === `thead` || e5 === `style` || e5 === `script` || e5 === `template`;
          case `head`:
            return e5 === `base` || e5 === `basefont` || e5 === `bgsound` || e5 === `link` || e5 === `meta` || e5 === `title` || e5 === `noscript` || e5 === `noframes` || e5 === `style` || e5 === `script` || e5 === `template`;
          case `html`:
            if (n5) break;
            return e5 === `head` || e5 === `body` || e5 === `frameset`;
          case `frameset`:
            return e5 === `frame`;
          case `#document`:
            if (!n5) return e5 === `html`;
        }
        switch (e5) {
          case `h1`:
          case `h2`:
          case `h3`:
          case `h4`:
          case `h5`:
          case `h6`:
            return t5 !== `h1` && t5 !== `h2` && t5 !== `h3` && t5 !== `h4` && t5 !== `h5` && t5 !== `h6`;
          case `rp`:
          case `rt`:
            return bg.indexOf(t5) === -1;
          case `caption`:
          case `col`:
          case `colgroup`:
          case `input`:
            return t5 !== `select`;
          case `frameset`:
          case `frame`:
          case `tbody`:
          case `td`:
          case `tfoot`:
          case `th`:
          case `thead`:
          case `tr`:
            return t5 == null;
          case `head`:
            return n5 || t5 === null;
          case `html`:
            return n5 && t5 === `#document` || t5 === null;
          case `body`:
            return n5 && (t5 === `#document` || t5 === `html`) || t5 === null;
        }
        return true;
      }
      function Qt(e5, t5) {
        switch (e5) {
          case `address`:
          case `article`:
          case `aside`:
          case `blockquote`:
          case `center`:
          case `details`:
          case `dialog`:
          case `dir`:
          case `div`:
          case `dl`:
          case `fieldset`:
          case `figcaption`:
          case `figure`:
          case `footer`:
          case `header`:
          case `hgroup`:
          case `main`:
          case `menu`:
          case `nav`:
          case `ol`:
          case `p`:
          case `section`:
          case `summary`:
          case `ul`:
          case `pre`:
          case `listing`:
          case `table`:
          case `hr`:
          case `xmp`:
          case `h1`:
          case `h2`:
          case `h3`:
          case `h4`:
          case `h5`:
          case `h6`:
            return t5.pTagInButtonScope;
          case `form`:
            return t5.formTag || t5.pTagInButtonScope;
          case `li`:
            return t5.listItemTagAutoclosing;
          case `dd`:
          case `dt`:
            return t5.dlItemTagAutoclosing;
          case `button`:
            return t5.buttonTagInScope;
          case `a`:
            return t5.aTagInScope;
          case `nobr`:
            return t5.nobrTagInScope;
        }
        return null;
      }
      function $t(e5, t5) {
        for (; e5; ) {
          switch (e5.tag) {
            case 5:
            case 26:
            case 27:
              if (e5.type === t5) return e5;
          }
          e5 = e5.return;
        }
        return null;
      }
      function en(e5, t5) {
        t5 ||= xg;
        var n5 = t5.current;
        if (t5 = (n5 = Zt(e5, n5 && n5.tag, t5.implicitRootScope) ? null : n5) ? null : Qt(e5, t5), t5 = n5 || t5, !t5) return true;
        var r5 = t5.tag;
        if (t5 = String(!!n5) + `|` + e5 + `|` + r5, Sg[t5]) return false;
        Sg[t5] = true;
        var i5 = (t5 = ph) ? $t(t5.return, r5) : null, a5 = t5 !== null && i5 !== null ? Yt(i5, t5, null) : ``, o5 = `<` + e5 + `>`;
        return n5 ? (n5 = ``, r5 === `table` && e5 === `tr` && (n5 += ` Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser.`), console.error(`In HTML, %s cannot be a child of <%s>.%s
This will cause a hydration error.%s`, o5, r5, n5, a5)) : console.error(`In HTML, %s cannot be a descendant of <%s>.
This will cause a hydration error.%s`, o5, r5, a5), t5 && (e5 = t5.return, i5 === null || e5 === null || i5 === e5 && e5._debugOwner === t5._debugOwner || T2(i5, function() {
          console.error(`<%s> cannot contain a nested %s.
See this log for the ancestor stack trace.`, r5, o5);
        })), false;
      }
      function tn(e5, t5, n5) {
        if (n5 || Zt(`#text`, t5, false)) return true;
        if (n5 = `#text|` + t5, Sg[n5]) return false;
        Sg[n5] = true;
        var r5 = (n5 = ph) ? $t(n5, t5) : null;
        return n5 = n5 !== null && r5 !== null ? Yt(r5, n5, n5.tag === 6 ? null : { children: null }) : ``, /\S/.test(e5) ? console.error(`In HTML, text nodes cannot be a child of <%s>.
This will cause a hydration error.%s`, t5, n5) : console.error(`In HTML, whitespace text nodes cannot be a child of <%s>. Make sure you don't have any extra whitespace between tags on each line of your source code.
This will cause a hydration error.%s`, t5, n5), false;
      }
      function nn(e5, t5) {
        if (t5) {
          var n5 = e5.firstChild;
          if (n5 && n5 === e5.lastChild && n5.nodeType === 3) {
            n5.nodeValue = t5;
            return;
          }
        }
        e5.textContent = t5;
      }
      function rn(e5) {
        return e5.replace(Og, function(e7, t5) {
          return t5.toUpperCase();
        });
      }
      function an(e5, t5, n5) {
        var r5 = t5.indexOf(`--`) === 0;
        r5 || (-1 < t5.indexOf(`-`) ? Ag.hasOwnProperty(t5) && Ag[t5] || (Ag[t5] = true, console.error(`Unsupported style property %s. Did you mean %s?`, t5, rn(t5.replace(Dg, `ms-`)))) : Eg.test(t5) ? Ag.hasOwnProperty(t5) && Ag[t5] || (Ag[t5] = true, console.error(`Unsupported vendor-prefixed style property %s. Did you mean %s?`, t5, t5.charAt(0).toUpperCase() + t5.slice(1))) : !kg.test(n5) || jg.hasOwnProperty(n5) && jg[n5] || (jg[n5] = true, console.error(`Style property values shouldn't contain a semicolon. Try "%s: %s" instead.`, t5, n5.replace(kg, ``))), typeof n5 == `number` && (isNaN(n5) ? Mg || (Mg = true, console.error("`NaN` is an invalid value for the `%s` css style property.", t5)) : isFinite(n5) || Ng || (Ng = true, console.error("`Infinity` is an invalid value for the `%s` css style property.", t5)))), n5 == null || typeof n5 == `boolean` || n5 === `` ? r5 ? e5.setProperty(t5, ``) : t5 === `float` ? e5.cssFloat = `` : e5[t5] = `` : r5 ? e5.setProperty(t5, n5) : typeof n5 != `number` || n5 === 0 || Pg.has(t5) ? t5 === `float` ? e5.cssFloat = n5 : (E2(n5, t5), e5[t5] = (`` + n5).trim()) : e5[t5] = n5 + `px`;
      }
      function on(e5, t5, n5) {
        if (t5 != null && typeof t5 != `object`) throw Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
        if (t5 && Object.freeze(t5), e5 = e5.style, n5 != null) {
          if (t5) {
            var r5 = {};
            if (n5) {
              for (var i5 in n5) if (n5.hasOwnProperty(i5) && !t5.hasOwnProperty(i5)) for (var a5 = Cg[i5] || [i5], o5 = 0; o5 < a5.length; o5++) r5[a5[o5]] = i5;
            }
            for (var s5 in t5) if (t5.hasOwnProperty(s5) && (!n5 || n5[s5] !== t5[s5])) for (i5 = Cg[s5] || [s5], a5 = 0; a5 < i5.length; a5++) r5[i5[a5]] = s5;
            for (var c5 in s5 = {}, t5) for (i5 = Cg[c5] || [c5], a5 = 0; a5 < i5.length; a5++) s5[i5[a5]] = c5;
            for (var l5 in c5 = {}, r5) if (i5 = r5[l5], (a5 = s5[l5]) && i5 !== a5 && (o5 = i5 + `,` + a5, !c5[o5])) {
              c5[o5] = true, o5 = console;
              var u5 = t5[i5];
              o5.error.call(o5, `%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.`, u5 == null || typeof u5 == `boolean` || u5 === `` ? `Removing` : `Updating`, i5, a5);
            }
          }
          for (var d5 in n5) !n5.hasOwnProperty(d5) || t5 != null && t5.hasOwnProperty(d5) || (d5.indexOf(`--`) === 0 ? e5.setProperty(d5, ``) : d5 === `float` ? e5.cssFloat = `` : e5[d5] = ``, og = true);
          for (var f5 in t5) l5 = t5[f5], t5.hasOwnProperty(f5) && n5[f5] !== l5 && (an(e5, f5, l5), og = true);
        } else for (r5 in t5) t5.hasOwnProperty(r5) && an(e5, r5, t5[r5]);
      }
      function sn(e5) {
        if (e5.indexOf(`-`) === -1) return false;
        switch (e5) {
          case `annotation-xml`:
          case `color-profile`:
          case `font-face`:
          case `font-face-src`:
          case `font-face-uri`:
          case `font-face-format`:
          case `font-face-name`:
          case `missing-glyph`:
            return false;
          default:
            return true;
        }
      }
      function cn(e5) {
        return Lg.get(e5) || e5;
      }
      function ln(e5, t5) {
        if (hh.call(Bg, t5) && Bg[t5]) return true;
        if (Hg.test(t5)) {
          if (e5 = `aria-` + t5.slice(4).toLowerCase(), e5 = zg.hasOwnProperty(e5) ? e5 : null, e5 == null) return console.error("Invalid ARIA attribute `%s`. ARIA attributes follow the pattern aria-* and must be lowercase.", t5), Bg[t5] = true;
          if (t5 !== e5) return console.error("Invalid ARIA attribute `%s`. Did you mean `%s`?", t5, e5), Bg[t5] = true;
        }
        if (Vg.test(t5)) {
          if (e5 = t5.toLowerCase(), e5 = zg.hasOwnProperty(e5) ? e5 : null, e5 == null) return Bg[t5] = true, false;
          t5 !== e5 && (console.error("Unknown ARIA attribute `%s`. Did you mean `%s`?", t5, e5), Bg[t5] = true);
        }
        return true;
      }
      function un(e5, t5) {
        var n5 = [], r5;
        for (r5 in t5) ln(e5, r5) || n5.push(r5);
        t5 = n5.map(function(e7) {
          return "`" + e7 + "`";
        }).join(`, `), n5.length === 1 ? console.error(`Invalid aria prop %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props`, t5, e5) : 1 < n5.length && console.error(`Invalid aria props %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props`, t5, e5);
      }
      function dn(e5, t5, n5, r5) {
        if (hh.call(Wg, t5) && Wg[t5]) return true;
        var i5 = t5.toLowerCase();
        if (i5 === `onfocusin` || i5 === `onfocusout`) return console.error(`React uses onFocus and onBlur instead of onFocusIn and onFocusOut. All React events are normalized to bubble, so onFocusIn and onFocusOut are not needed/supported by React.`), Wg[t5] = true;
        if (typeof n5 == `function` && (e5 === `form` && t5 === `action` || e5 === `input` && t5 === `formAction` || e5 === `button` && t5 === `formAction`)) return true;
        if (r5 != null) {
          if (e5 = r5.possibleRegistrationNames, r5.registrationNameDependencies.hasOwnProperty(t5)) return true;
          if (r5 = e5.hasOwnProperty(i5) ? e5[i5] : null, r5 != null) return console.error("Invalid event handler property `%s`. Did you mean `%s`?", t5, r5), Wg[t5] = true;
          if (Gg.test(t5)) return console.error("Unknown event handler property `%s`. It will be ignored.", t5), Wg[t5] = true;
        } else if (Gg.test(t5)) return Kg.test(t5) && console.error("Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.", t5), Wg[t5] = true;
        if (qg.test(t5) || Jg.test(t5)) return true;
        if (i5 === `innerhtml`) return console.error("Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`."), Wg[t5] = true;
        if (i5 === `aria`) return console.error("The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead."), Wg[t5] = true;
        if (i5 === `is` && n5 != null && typeof n5 != `string`) return console.error("Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.", typeof n5), Wg[t5] = true;
        if (typeof n5 == `number` && isNaN(n5)) return console.error("Received NaN for the `%s` attribute. If this is expected, cast the value to a string.", t5), Wg[t5] = true;
        if (Rg.hasOwnProperty(i5)) {
          if (i5 = Rg[i5], i5 !== t5) return console.error("Invalid DOM property `%s`. Did you mean `%s`?", t5, i5), Wg[t5] = true;
        } else if (t5 !== i5) return console.error("React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.", t5, i5), Wg[t5] = true;
        switch (t5) {
          case `dangerouslySetInnerHTML`:
          case `children`:
          case `style`:
          case `suppressContentEditableWarning`:
          case `suppressHydrationWarning`:
          case `defaultValue`:
          case `defaultChecked`:
          case `innerHTML`:
          case `ref`:
          case `innerText`:
          case `textContent`:
            return true;
        }
        switch (typeof n5) {
          case `boolean`:
            switch (t5) {
              case `autoFocus`:
              case `checked`:
              case `multiple`:
              case `muted`:
              case `selected`:
              case `contentEditable`:
              case `spellCheck`:
              case `draggable`:
              case `value`:
              case `autoReverse`:
              case `externalResourcesRequired`:
              case `focusable`:
              case `preserveAlpha`:
              case `allowFullScreen`:
              case `async`:
              case `autoPlay`:
              case `controls`:
              case `credentialless`:
              case `default`:
              case `defer`:
              case `disabled`:
              case `disablePictureInPicture`:
              case `disableRemotePlayback`:
              case `formNoValidate`:
              case `hidden`:
              case `loop`:
              case `noModule`:
              case `noValidate`:
              case `open`:
              case `playsInline`:
              case `readOnly`:
              case `required`:
              case `reversed`:
              case `scoped`:
              case `seamless`:
              case `itemScope`:
              case `capture`:
              case `download`:
              case `inert`:
                return true;
              default:
                return i5 = t5.toLowerCase().slice(0, 5), i5 === `data-` || i5 === `aria-` || (n5 ? console.error('Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.', n5, t5, t5, n5, t5) : console.error(`Received \`%s\` for a non-boolean attribute \`%s\`.

If you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.

If you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.`, n5, t5, t5, n5, t5, t5, t5), Wg[t5] = true);
            }
          case `function`:
          case `symbol`:
            return Wg[t5] = true, false;
          case `string`:
            if (n5 === `false` || n5 === `true`) {
              switch (t5) {
                case `checked`:
                case `selected`:
                case `multiple`:
                case `muted`:
                case `allowFullScreen`:
                case `async`:
                case `autoPlay`:
                case `controls`:
                case `credentialless`:
                case `default`:
                case `defer`:
                case `disabled`:
                case `disablePictureInPicture`:
                case `disableRemotePlayback`:
                case `formNoValidate`:
                case `hidden`:
                case `loop`:
                case `noModule`:
                case `noValidate`:
                case `open`:
                case `playsInline`:
                case `readOnly`:
                case `required`:
                case `reversed`:
                case `scoped`:
                case `seamless`:
                case `itemScope`:
                case `inert`:
                  break;
                default:
                  return true;
              }
              console.error("Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?", n5, t5, n5 === `false` ? `The browser will interpret it as a truthy value.` : `Although this works, it will not work as expected if you pass the string "false".`, t5, n5), Wg[t5] = true;
            }
        }
        return true;
      }
      function fn(e5, t5, n5) {
        var r5 = [], i5;
        for (i5 in t5) dn(e5, i5, t5[i5], n5) || r5.push(i5);
        t5 = r5.map(function(e7) {
          return "`" + e7 + "`";
        }).join(`, `), r5.length === 1 ? console.error(`Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://react.dev/link/attribute-behavior `, t5, e5) : 1 < r5.length && console.error(`Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://react.dev/link/attribute-behavior `, t5, e5);
      }
      function pn(e5) {
        return Yg.test(`` + e5) ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')` : e5;
      }
      function mn() {
      }
      function hn(e5) {
        return e5 = e5.target || e5.srcElement || window, e5.correspondingUseElement && (e5 = e5.correspondingUseElement), e5.nodeType === 3 ? e5.parentNode : e5;
      }
      function gn(e5) {
        var t5 = F2(e5);
        if (t5 && (e5 = t5.stateNode)) {
          var n5 = e5[Gh] || null;
          switch (e5 = t5.stateNode, t5.type) {
            case `input`:
              if (Ct(e5, n5.value, n5.defaultValue, n5.defaultValue, n5.checked, n5.defaultChecked, n5.type, n5.name), t5 = n5.name, n5.type === `radio` && t5 != null) {
                for (n5 = e5; n5.parentNode; ) n5 = n5.parentNode;
                for (Ve2(t5, `name`), n5 = n5.querySelectorAll(`input[name="` + xt(`` + t5) + `"][type="radio"]`), t5 = 0; t5 < n5.length; t5++) {
                  var r5 = n5[t5];
                  if (r5 !== e5 && r5.form === e5.form) {
                    var i5 = r5[Gh] || null;
                    if (!i5) throw Error("ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported.");
                    Ct(r5, i5.value, i5.defaultValue, i5.defaultValue, i5.checked, i5.defaultChecked, i5.type, i5.name);
                  }
                }
                for (t5 = 0; t5 < n5.length; t5++) r5 = n5[t5], r5.form === e5.form && bt(r5);
              }
              break;
            case `textarea`:
              jt(e5, n5.value, n5.defaultValue);
              break;
            case `select`:
              t5 = n5.value, t5 != null && Ot(e5, !!n5.multiple, t5, false);
          }
        }
      }
      function _n(e5, t5, n5) {
        if ($g) return e5(t5, n5);
        $g = true;
        try {
          return e5(t5);
        } finally {
          if ($g = false, (Zg !== null || Qg !== null) && (au(), Zg && (t5 = Zg, e5 = Qg, Qg = Zg = null, gn(t5), e5))) for (t5 = 0; t5 < e5.length; t5++) gn(e5[t5]);
        }
      }
      function vn(e5, t5) {
        var n5 = e5.stateNode;
        if (n5 === null) return null;
        var r5 = n5[Gh] || null;
        if (r5 === null) return null;
        switch (n5 = r5[t5], t5) {
          case `onClick`:
          case `onClickCapture`:
          case `onDoubleClick`:
          case `onDoubleClickCapture`:
          case `onMouseDown`:
          case `onMouseDownCapture`:
          case `onMouseMove`:
          case `onMouseMoveCapture`:
          case `onMouseUp`:
          case `onMouseUpCapture`:
          case `onMouseEnter`:
            (r5 = !r5.disabled) || (e5 = e5.type, r5 = e5 !== `button` && e5 !== `input` && e5 !== `select` && e5 !== `textarea`), e5 = !r5;
            break;
          default:
            e5 = false;
        }
        if (e5) return null;
        if (n5 && typeof n5 != `function`) throw Error("Expected `" + t5 + "` listener to be a function, instead got a value of `" + typeof n5 + "` type.");
        return n5;
      }
      function yn() {
        if (a_) return a_;
        var e5, t5 = i_, n5 = t5.length, r5, i5 = `value` in r_ ? r_.value : r_.textContent, a5 = i5.length;
        for (e5 = 0; e5 < n5 && t5[e5] === i5[e5]; e5++) ;
        var o5 = n5 - e5;
        for (r5 = 1; r5 <= o5 && t5[n5 - r5] === i5[a5 - r5]; r5++) ;
        return a_ = i5.slice(e5, 1 < r5 ? 1 - r5 : void 0);
      }
      function bn(e5) {
        var t5 = e5.keyCode;
        return `charCode` in e5 ? (e5 = e5.charCode, e5 === 0 && t5 === 13 && (e5 = 13)) : e5 = t5, e5 === 10 && (e5 = 13), 32 <= e5 || e5 === 13 ? e5 : 0;
      }
      function xn() {
        return true;
      }
      function Sn() {
        return false;
      }
      function Cn(e5) {
        function t5(t7, n5, r5, i5, a5) {
          for (var o5 in this._reactName = t7, this._targetInst = r5, this.type = n5, this.nativeEvent = i5, this.target = a5, this.currentTarget = null, e5) e5.hasOwnProperty(o5) && (t7 = e5[o5], this[o5] = t7 ? t7(i5) : i5[o5]);
          return this.isDefaultPrevented = (i5.defaultPrevented == null ? false === i5.returnValue : i5.defaultPrevented) ? xn : Sn, this.isPropagationStopped = Sn, this;
        }
        return B(t5.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var e7 = this.nativeEvent;
          e7 && (e7.preventDefault ? e7.preventDefault() : typeof e7.returnValue != `unknown` && (e7.returnValue = false), this.isDefaultPrevented = xn);
        }, stopPropagation: function() {
          var e7 = this.nativeEvent;
          e7 && (e7.stopPropagation ? e7.stopPropagation() : typeof e7.cancelBubble != `unknown` && (e7.cancelBubble = true), this.isPropagationStopped = xn);
        }, persist: function() {
        }, isPersistent: xn }), t5;
      }
      function wn(e5) {
        var t5 = this.nativeEvent;
        return t5.getModifierState ? t5.getModifierState(e5) : (e5 = C_[e5]) ? !!t5[e5] : false;
      }
      function Tn() {
        return wn;
      }
      function En(e5, t5) {
        switch (e5) {
          case `keyup`:
            return j_.indexOf(t5.keyCode) !== -1;
          case `keydown`:
            return t5.keyCode !== M_;
          case `keypress`:
          case `mousedown`:
          case `focusout`:
            return true;
          default:
            return false;
        }
      }
      function Dn(e5) {
        return e5 = e5.detail, typeof e5 == `object` && `data` in e5 ? e5.data : null;
      }
      function On(e5, t5) {
        switch (e5) {
          case `compositionend`:
            return Dn(t5);
          case `keypress`:
            return t5.which === L_ ? (z_ = true, R_) : null;
          case `textInput`:
            return e5 = t5.data, e5 === R_ && z_ ? null : e5;
          default:
            return null;
        }
      }
      function kn(e5, t5) {
        if (B_) return e5 === `compositionend` || !N_ && En(e5, t5) ? (e5 = yn(), a_ = i_ = r_ = null, B_ = false, e5) : null;
        switch (e5) {
          case `paste`:
            return null;
          case `keypress`:
            if (!(t5.ctrlKey || t5.altKey || t5.metaKey) || t5.ctrlKey && t5.altKey) {
              if (t5.char && 1 < t5.char.length) return t5.char;
              if (t5.which) return String.fromCharCode(t5.which);
            }
            return null;
          case `compositionend`:
            return I_ && t5.locale !== `ko` ? null : t5.data;
          default:
            return null;
        }
      }
      function An(e5) {
        var t5 = e5 && e5.nodeName && e5.nodeName.toLowerCase();
        return t5 === `input` ? !!V_[e5.type] : t5 === `textarea`;
      }
      function jn(e5) {
        if (!e_) return false;
        e5 = `on` + e5;
        var t5 = e5 in document;
        return t5 ||= (t5 = document.createElement(`div`), t5.setAttribute(e5, `return;`), typeof t5[e5] == `function`), t5;
      }
      function Mn(e5, t5, n5, r5) {
        Zg ? Qg ? Qg.push(r5) : Qg = [r5] : Zg = r5, t5 = _d(t5, `onChange`), 0 < t5.length && (n5 = new s_(`onChange`, `change`, null, n5, r5), e5.push({ event: n5, listeners: t5 }));
      }
      function Nn(e5) {
        dd(e5, 0);
      }
      function Pn(e5) {
        if (bt(it2(e5))) return e5;
      }
      function Fn(e5, t5) {
        if (e5 === `change`) return t5;
      }
      function In() {
        H_ && (H_.detachEvent(`onpropertychange`, Ln), U_ = H_ = null);
      }
      function Ln(e5) {
        if (e5.propertyName === `value` && Pn(U_)) {
          var t5 = [];
          Mn(t5, U_, e5, hn(e5)), _n(Nn, t5);
        }
      }
      function Rn(e5, t5, n5) {
        e5 === `focusin` ? (In(), H_ = t5, U_ = n5, H_.attachEvent(`onpropertychange`, Ln)) : e5 === `focusout` && In();
      }
      function zn(e5) {
        if (e5 === `selectionchange` || e5 === `keyup` || e5 === `keydown`) return Pn(U_);
      }
      function Bn(e5, t5) {
        if (e5 === `click`) return Pn(t5);
      }
      function Vn(e5, t5) {
        if (e5 === `input` || e5 === `change`) return Pn(t5);
      }
      function Hn(e5, t5) {
        return e5 === t5 && (e5 !== 0 || 1 / e5 == 1 / t5) || e5 !== e5 && t5 !== t5;
      }
      function Un(e5, t5) {
        if (G_(e5, t5)) return true;
        if (typeof e5 != `object` || !e5 || typeof t5 != `object` || !t5) return false;
        var n5 = Object.keys(e5), r5 = Object.keys(t5);
        if (n5.length !== r5.length) return false;
        for (r5 = 0; r5 < n5.length; r5++) {
          var i5 = n5[r5];
          if (!hh.call(t5, i5) || !G_(e5[i5], t5[i5])) return false;
        }
        return true;
      }
      function Wn(e5) {
        if (e5 ||= typeof document < `u` ? document : void 0, e5 === void 0) return null;
        try {
          return e5.activeElement || e5.body;
        } catch {
          return e5.body;
        }
      }
      function Gn(e5) {
        for (; e5 && e5.firstChild; ) e5 = e5.firstChild;
        return e5;
      }
      function Kn(e5, t5) {
        var n5 = Gn(e5);
        e5 = 0;
        for (var r5; n5; ) {
          if (n5.nodeType === 3) {
            if (r5 = e5 + n5.textContent.length, e5 <= t5 && r5 >= t5) return { node: n5, offset: t5 - e5 };
            e5 = r5;
          }
          e: {
            for (; n5; ) {
              if (n5.nextSibling) {
                n5 = n5.nextSibling;
                break e;
              }
              n5 = n5.parentNode;
            }
            n5 = void 0;
          }
          n5 = Gn(n5);
        }
      }
      function qn(e5, t5) {
        return e5 && t5 ? e5 === t5 ? true : e5 && e5.nodeType === 3 ? false : t5 && t5.nodeType === 3 ? qn(e5, t5.parentNode) : `contains` in e5 ? e5.contains(t5) : e5.compareDocumentPosition ? !!(e5.compareDocumentPosition(t5) & 16) : false : false;
      }
      function Jn(e5) {
        e5 = e5 != null && e5.ownerDocument != null && e5.ownerDocument.defaultView != null ? e5.ownerDocument.defaultView : window;
        for (var t5 = Wn(e5.document); t5 instanceof e5.HTMLIFrameElement; ) {
          try {
            var n5 = typeof t5.contentWindow.location.href == `string`;
          } catch {
            n5 = false;
          }
          if (n5) e5 = t5.contentWindow;
          else break;
          t5 = Wn(e5.document);
        }
        return t5;
      }
      function Yn(e5) {
        var t5 = e5 && e5.nodeName && e5.nodeName.toLowerCase();
        return t5 && (t5 === `input` && (e5.type === `text` || e5.type === `search` || e5.type === `tel` || e5.type === `url` || e5.type === `password`) || t5 === `textarea` || e5.contentEditable === `true`);
      }
      function Xn(e5, t5, n5) {
        var r5 = n5.window === n5 ? n5.document : n5.nodeType === 9 ? n5 : n5.ownerDocument;
        X_ || q_ == null || q_ !== Wn(r5) || (r5 = q_, `selectionStart` in r5 && Yn(r5) ? r5 = { start: r5.selectionStart, end: r5.selectionEnd } : (r5 = (r5.ownerDocument && r5.ownerDocument.defaultView || window).getSelection(), r5 = { anchorNode: r5.anchorNode, anchorOffset: r5.anchorOffset, focusNode: r5.focusNode, focusOffset: r5.focusOffset }), Y_ && Un(Y_, r5) || (Y_ = r5, r5 = _d(J_, `onSelect`), 0 < r5.length && (t5 = new s_(`onSelect`, `select`, null, t5, n5), e5.push({ event: t5, listeners: r5 }), t5.target = q_)));
      }
      function Zn(e5, t5) {
        var n5 = {};
        return n5[e5.toLowerCase()] = t5.toLowerCase(), n5[`Webkit` + e5] = `webkit` + t5, n5[`Moz` + e5] = `moz` + t5, n5;
      }
      function Qn(e5) {
        if (Q_[e5]) return Q_[e5];
        if (!Z_[e5]) return e5;
        var t5 = Z_[e5], n5;
        for (n5 in t5) if (t5.hasOwnProperty(n5) && n5 in $_) return Q_[e5] = t5[n5];
        return e5;
      }
      function $n(e5, t5) {
        s1.set(e5, t5), st2(t5, [e5]);
      }
      function er(e5, t5) {
        if (e5.name != null && e5.name !== `auto`) return e5.name;
        if (t5.autoName !== null) return t5.autoName;
        e5 = i3.identifierPrefix;
        var n5 = l1++;
        return e5 = `_` + e5 + `t_` + n5.toString(32) + `_`, t5.autoName = e5;
      }
      function tr(e5) {
        if (e5 == null || typeof e5 == `string`) return e5;
        var t5 = null, n5 = p3;
        if (n5 !== null) for (var r5 = 0; r5 < n5.length; r5++) {
          var i5 = e5[n5[r5]];
          if (i5 != null) {
            if (i5 === `none`) return `none`;
            t5 = t5 == null ? i5 : t5 + (` ` + i5);
          }
        }
        return t5 ?? e5.default;
      }
      function nr(e5, t5) {
        return e5 = tr(e5), t5 = tr(t5), t5 == null ? e5 === `auto` ? null : e5 : t5 === `auto` ? null : t5;
      }
      function rr(e5) {
        for (var t5 = g1, n5 = 0; n5 < e5.length && n5 < b1; n5++) {
          var r5 = e5[n5];
          if (typeof r5 == `object` && r5) {
            if (Gm(r5) && r5.length === 2 && typeof r5[0] == `string`) {
              if (t5 !== g1 && t5 !== y1) return _1;
              t5 = y1;
            } else return _1;
          } else {
            if (typeof r5 == `function` || typeof r5 == `string` && 50 < r5.length || t5 !== g1 && t5 !== v1 || typeof r5 == `bigint`) return _1;
            t5 = v1;
          }
        }
        return t5;
      }
      function ir(e5, t5, n5, r5) {
        if (!ArrayBuffer.isView(e5)) {
          var i5 = 0, a5;
          for (a5 in e5) if (hh.call(e5, a5) && a5[0] !== `_` && (i5++, or(a5, e5[a5], t5, n5, r5), i5 >= b1)) {
            t5.push([r5 + `\xA0\xA0`.repeat(n5) + `Only ` + b1 + ` properties are shown. React will not log more properties of this object.`, ``]);
            break;
          }
        }
      }
      function ar(e5) {
        return `$$typeof` in e5 && hh.call(e5, `$$typeof`) ? e5.$$typeof : void 0;
      }
      function or(e5, t5, n5, r5, i5) {
        switch (typeof t5) {
          case `object`:
            if (t5 === null) {
              t5 = `null`;
              break;
            }
            if (ar(t5) === Em) {
              var a5 = _e2(t5.type) || `\u2026`, o5 = t5.key;
              t5 = t5.props;
              var s5 = Object.keys(t5), c5 = s5.length;
              if (o5 == null && c5 === 0) {
                t5 = `<` + a5 + ` />`;
                break;
              }
              if (3 > r5 || c5 === 1 && s5[0] === `children` && o5 == null) {
                t5 = `<` + a5 + ` \u2026 />`;
                break;
              }
              for (var l5 in n5.push([i5 + `\xA0\xA0`.repeat(r5) + e5, `<` + a5]), o5 !== null && or(`key`, o5, n5, r5 + 1, i5), e5 = false, o5 = 0, t5) if (o5++, l5 === `children` ? t5.children != null && (!Gm(t5.children) || 0 < t5.children.length) && (e5 = true) : hh.call(t5, l5) && l5[0] !== `_` && or(l5, t5[l5], n5, r5 + 1, i5), o5 >= b1) break;
              n5.push([``, e5 ? `>\u2026</` + a5 + `>` : `/>`]);
              return;
            }
            if (a5 = Object.prototype.toString.call(t5), a5 = a5.slice(8, a5.length - 1), ArrayBuffer.isView(t5)) {
              t5 = t5.length, t5 = typeof t5 == `number` ? a5 + `(` + t5 + `)` : a5;
              break;
            }
            if (a5 === `Array`) {
              if (l5 = t5.length > b1, o5 = rr(t5), o5 === v1 || o5 === g1) {
                t5 = JSON.stringify(l5 ? t5.slice(0, b1).concat(`\u2026`) : t5);
                break;
              }
              if (o5 === y1) {
                for (n5.push([i5 + `\xA0\xA0`.repeat(r5) + e5, ``]), e5 = 0; e5 < t5.length && e5 < b1; e5++) a5 = t5[e5], or(a5[0], a5[1], n5, r5 + 1, i5);
                l5 && or(b1.toString(), `\u2026`, n5, r5 + 1, i5);
                return;
              }
            }
            if (a5 === `Promise`) {
              if (t5.status === `fulfilled`) {
                if (a5 = n5.length, or(e5, t5.value, n5, r5, i5), n5.length > a5) {
                  n5 = n5[a5], n5[1] = `Promise<` + (n5[1] || `Object`) + `>`;
                  return;
                }
              } else if (t5.status === `rejected` && (a5 = n5.length, or(e5, t5.reason, n5, r5, i5), n5.length > a5)) {
                n5 = n5[a5], n5[1] = `Rejected Promise<` + n5[1] + `>`;
                return;
              }
              n5.push([`\xA0\xA0`.repeat(r5) + e5, `Promise`]);
              return;
            }
            a5 === `Object` && (l5 = Object.getPrototypeOf(t5)) && typeof l5.constructor == `function` && (a5 = l5.constructor.name), n5.push([i5 + `\xA0\xA0`.repeat(r5) + e5, a5 === `Object` ? 3 > r5 ? `` : `\u2026` : a5]), 3 > r5 && ir(t5, n5, r5 + 1, i5);
            return;
          case `function`:
            t5 = t5.name, t5 = t5 === `` || typeof t5 != `string` ? `() => {}` : t5 + `() {}`;
            break;
          case `string`:
            t5 = t5 === h1 ? `\u2026` : JSON.stringify(1024 <= t5.length ? t5.slice(0, 1023) + `\u2026` : t5);
            break;
          case `undefined`:
            t5 = `undefined`;
            break;
          case `boolean`:
            t5 = t5 ? `true` : `false`;
            break;
          default:
            t5 = String(t5);
        }
        n5.push([i5 + `\xA0\xA0`.repeat(r5) + e5, t5]);
      }
      function sr(e5, t5, n5, r5) {
        var i5 = true, a5 = 0;
        for (s5 in e5) {
          if (a5 > b1) {
            n5.push([`Previous object has more than ` + b1 + ` properties. React will not attempt to diff objects with too many properties.`, ``]), i5 = false;
            break;
          }
          s5 in t5 || (n5.push([x1 + `\xA0\xA0`.repeat(r5) + s5, `\u2026`]), i5 = false), a5++;
        }
        for (var o5 in a5 = 0, t5) {
          if (a5 > b1) {
            n5.push([`Next object has more than ` + b1 + ` properties. React will not attempt to diff objects with too many properties.`, ``]), i5 = false;
            break;
          }
          if (o5 in e5) {
            var s5 = e5[o5], c5 = t5[o5];
            if (s5 !== c5) {
              if (r5 === 0 && o5 === `children`) {
                i5 = `\xA0\xA0`.repeat(r5) + o5, n5.push([x1 + i5, `\u2026`], [S1 + i5, `\u2026`]), i5 = false;
                continue;
              }
              if (!(3 <= r5)) {
                if (typeof s5 == `object` && typeof c5 == `object` && s5 !== null && c5 !== null && ar(s5) === ar(c5)) {
                  if (ar(c5) === Em) {
                    if (s5.type === c5.type && s5.key === c5.key) {
                      s5 = _e2(c5.type) || `\u2026`, i5 = `\xA0\xA0`.repeat(r5) + o5, s5 = `<` + s5 + ` \u2026 />`, n5.push([x1 + i5, s5], [S1 + i5, s5]), i5 = false;
                      continue;
                    }
                  } else {
                    var l5 = Object.prototype.toString.call(s5), u5 = Object.prototype.toString.call(c5);
                    if (l5 === u5 && (u5 === `[object Object]` || u5 === `[object Array]`)) {
                      l5 = [C1 + `\xA0\xA0`.repeat(r5) + o5, u5 === `[object Array]` ? `Array` : ``], n5.push(l5), u5 = n5.length, sr(s5, c5, n5, r5 + 1) ? u5 === n5.length && (l5[1] = `Referentially unequal but deeply equal objects. Consider memoization.`) : i5 = false;
                      continue;
                    }
                  }
                } else if (typeof s5 == `function` && typeof c5 == `function` && s5.name === c5.name && s5.length === c5.length && (l5 = Function.prototype.toString.call(s5), u5 = Function.prototype.toString.call(c5), l5 === u5)) {
                  s5 = c5.name === `` ? `() => {}` : c5.name + `() {}`, n5.push([C1 + `\xA0\xA0`.repeat(r5) + o5, s5 + ` Referentially unequal function closure. Consider memoization.`]);
                  continue;
                }
              }
              or(o5, s5, n5, r5, x1), or(o5, c5, n5, r5, S1), i5 = false;
            }
          } else n5.push([S1 + `\xA0\xA0`.repeat(r5) + o5, `\u2026`]), i5 = false;
          a5++;
        }
        return i5;
      }
      function cr(e5) {
        U = e5 & 63 ? `Blocking` : e5 & 64 ? `Gesture` : e5 & 4194176 ? `Transition` : e5 & 62914560 ? `Suspense` : e5 & 2080374784 ? `Idle` : `Other`;
      }
      function lr(e5, t5, n5, r5) {
        w1 && (O1.start = t5, O1.end = n5, D1.color = `warning`, D1.tooltipText = r5, D1.properties = null, (e5 = e5._debugTask) ? e5.run(performance.measure.bind(performance, r5, O1)) : performance.measure(r5, O1), performance.clearMeasures(r5));
      }
      function ur(e5, t5, n5) {
        lr(e5, t5, n5, `Reconnect`);
      }
      function dr(e5, t5, n5, r5, i5) {
        var a5 = S2(e5);
        if (a5 !== null && w1) {
          var o5 = e5.alternate, s5 = e5.actualDuration;
          if (o5 === null || o5.child !== e5.child) for (var c5 = e5.child; c5 !== null; c5 = c5.sibling) s5 -= c5.actualDuration;
          s5 = 0.5 > s5 ? r5 ? `tertiary-light` : `primary-light` : 10 > s5 ? r5 ? `tertiary` : `primary` : 100 > s5 ? r5 ? `tertiary-dark` : `primary-dark` : `error`;
          var l5 = e5.memoizedProps;
          r5 = e5._debugTask, l5 !== null && o5 !== null && o5.memoizedProps !== l5 ? (c5 = [k1], l5 = sr(o5.memoizedProps, l5, c5, 0), 1 < c5.length ? (l5 && !E1 && (o5.lanes & i5) === 0 && 100 < e5.actualDuration ? (E1 = true, c5[0] = j1, D1.color = `warning`, D1.tooltipText = A1) : (D1.color = s5, D1.tooltipText = a5), D1.properties = c5, O1.start = t5, O1.end = n5, e5 = `\u200B` + a5, r5 == null ? performance.measure(e5, O1) : r5.run(performance.measure.bind(performance, e5, O1)), performance.clearMeasures(e5)) : r5 == null ? console.timeStamp(a5, t5, n5, T1, void 0, s5) : r5.run(console.timeStamp.bind(console, a5, t5, n5, T1, void 0, s5))) : r5 == null ? console.timeStamp(a5, t5, n5, T1, void 0, s5) : r5.run(console.timeStamp.bind(console, a5, t5, n5, T1, void 0, s5));
        }
      }
      function fr(e5, t5, n5, r5) {
        if (w1) {
          var i5 = S2(e5);
          if (i5 !== null) {
            for (var a5 = null, o5 = [], s5 = 0; s5 < r5.length; s5++) {
              var c5 = r5[s5];
              a5 == null && c5.source !== null && (a5 = c5.source._debugTask), c5 = c5.value, o5.push([`Error`, typeof c5 == `object` && c5 && typeof c5.message == `string` ? String(c5.message) : String(c5)]);
            }
            e5.key !== null && or(`key`, e5.key, o5, 0, ``), e5.memoizedProps !== null && ir(e5.memoizedProps, o5, 0, ``), a5 ??= e5._debugTask, e5 = { start: t5, end: n5, detail: { devtools: { color: `error`, track: T1, tooltipText: e5.tag === 13 ? `Hydration failed` : `Error boundary caught an error`, properties: o5 } } }, i5 = `\u200B` + i5, a5 ? a5.run(performance.measure.bind(performance, i5, e5)) : performance.measure(i5, e5), performance.clearMeasures(i5);
          }
        }
      }
      function pr(e5, t5, n5, r5, i5) {
        if (i5 !== null) {
          if (w1) {
            var a5 = S2(e5);
            if (a5 !== null) {
              r5 = [];
              for (var o5 = 0; o5 < i5.length; o5++) {
                var s5 = i5[o5].value;
                r5.push([`Error`, typeof s5 == `object` && s5 && typeof s5.message == `string` ? String(s5.message) : String(s5)]);
              }
              e5.key !== null && or(`key`, e5.key, r5, 0, ``), e5.memoizedProps !== null && ir(e5.memoizedProps, r5, 0, ``), t5 = { start: t5, end: n5, detail: { devtools: { color: `error`, track: T1, tooltipText: `A lifecycle or effect errored`, properties: r5 } } }, e5 = e5._debugTask, n5 = `\u200B` + a5, e5 ? e5.run(performance.measure.bind(performance, n5, t5)) : performance.measure(n5, t5), performance.clearMeasures(n5);
            }
          }
        } else a5 = S2(e5), a5 !== null && w1 && (i5 = 1 > r5 ? `secondary-light` : 100 > r5 ? `secondary` : 500 > r5 ? `secondary-dark` : `error`, (e5 = e5._debugTask) ? e5.run(console.timeStamp.bind(console, a5, t5, n5, T1, void 0, i5)) : console.timeStamp(a5, t5, n5, T1, void 0, i5));
      }
      function mr(e5, t5, n5, r5) {
        !w1 || t5 <= e5 || (n5 = (n5 & 738197653) === n5 ? `tertiary-dark` : `primary-dark`, r5 ? r5.run(console.timeStamp.bind(console, `Prewarm`, e5, t5, U, H, n5)) : console.timeStamp(`Prewarm`, e5, t5, U, H, n5));
      }
      function hr(e5, t5, n5, r5) {
        !w1 || t5 <= e5 || (n5 = (n5 & 738197653) === n5 ? `tertiary-dark` : `primary-dark`, r5 ? r5.run(console.timeStamp.bind(console, `Suspended`, e5, t5, U, H, n5)) : console.timeStamp(`Suspended`, e5, t5, U, H, n5));
      }
      function gr(e5, t5, n5, r5) {
        !w1 || t5 <= e5 || (r5 ? r5.run(console.timeStamp.bind(console, `Errored`, e5, t5, U, H, `error`)) : console.timeStamp(`Errored`, e5, t5, U, H, `error`));
      }
      function _r(e5, t5, n5, r5) {
        !w1 || t5 <= e5 || (r5 ? r5.run(console.timeStamp.bind(console, n5, e5, t5, U, H, `secondary-light`)) : console.timeStamp(n5, e5, t5, U, H, `secondary-light`));
      }
      function vr(e5, t5, n5, r5, i5) {
        if (w1 && !(t5 <= e5)) {
          for (var a5 = [], o5 = 0; o5 < n5.length; o5++) {
            var s5 = n5[o5].value;
            a5.push([`Error`, typeof s5 == `object` && s5 && typeof s5.message == `string` ? String(s5.message) : String(s5)]);
          }
          e5 = { start: e5, end: t5, detail: { devtools: { color: `error`, track: U, trackGroup: H, tooltipText: r5 ? `Remaining Effects Errored` : `Commit Errored`, properties: a5 } } }, i5 ? i5.run(performance.measure.bind(performance, `Errored`, e5)) : performance.measure(`Errored`, e5), performance.clearMeasures(`Errored`);
        }
      }
      function yr(e5, t5, n5, r5, i5) {
        n5 === null ? !w1 || t5 <= e5 || (i5 ? i5.run(console.timeStamp.bind(console, r5 ? `Commit Interrupted View Transition` : `Commit`, e5, t5, U, H, r5 ? `error` : `secondary-dark`)) : console.timeStamp(r5 ? `Commit Interrupted View Transition` : `Commit`, e5, t5, U, H, r5 ? `error` : `secondary-dark`)) : vr(e5, t5, n5, false, i5);
      }
      function br(e5, t5, n5) {
        !w1 || t5 <= e5 || (n5 ? n5.run(console.timeStamp.bind(console, `Animating`, e5, t5, U, H, `secondary-dark`)) : console.timeStamp(`Animating`, e5, t5, U, H, `secondary-dark`));
      }
      function xr() {
        for (var e5 = F1, t5 = I1 = F1 = 0; t5 < e5; ) {
          var n5 = P1[t5];
          P1[t5++] = null;
          var r5 = P1[t5];
          P1[t5++] = null;
          var i5 = P1[t5];
          P1[t5++] = null;
          var a5 = P1[t5];
          if (P1[t5++] = null, r5 !== null && i5 !== null) {
            var o5 = r5.pending;
            o5 === null ? i5.next = i5 : (i5.next = o5.next, o5.next = i5), r5.pending = i5;
          }
          a5 !== 0 && Tr(n5, i5, a5);
        }
      }
      function Sr(e5, t5, n5, r5) {
        P1[F1++] = e5, P1[F1++] = t5, P1[F1++] = n5, P1[F1++] = r5, I1 |= r5, e5.lanes |= r5, e5 = e5.alternate, e5 !== null && (e5.lanes |= r5);
      }
      function Cr(e5, t5, n5, r5) {
        return Sr(e5, t5, n5, r5), Er(e5);
      }
      function wr(e5, t5) {
        return Sr(e5, null, null, t5), Er(e5);
      }
      function Tr(e5, t5, n5) {
        e5.lanes |= n5;
        var r5 = e5.alternate;
        r5 !== null && (r5.lanes |= n5);
        for (var i5 = false, a5 = e5.return; a5 !== null; ) a5.childLanes |= n5, r5 = a5.alternate, r5 !== null && (r5.childLanes |= n5), a5.tag === 22 && (e5 = a5.stateNode, e5 === null || e5._visibility & M1 || (i5 = true)), e5 = a5, a5 = a5.return;
        return e5.tag === 3 ? (a5 = e5.stateNode, i5 && t5 !== null && (i5 = 31 - Nh(n5), e5 = a5.hiddenUpdates, r5 = e5[i5], r5 === null ? e5[i5] = [t5] : r5.push(t5), t5.lane = n5 | 536870912), a5) : null;
      }
      function Er(e5) {
        if (v3 > _3) throw C3 = v3 = 0, w3 = y3 = null, Error(`Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.`);
        C3 > S3 && (C3 = 0, w3 = null, console.error(`Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render.`)), e5.alternate === null && e5.flags & 4098 && Ju(e5);
        for (var t5 = e5, n5 = t5.return; n5 !== null; ) t5.alternate === null && t5.flags & 4098 && Ju(e5), t5 = n5, n5 = t5.return;
        return t5.tag === 3 ? t5.stateNode : null;
      }
      function Dr(e5) {
        if (R1 === null) return e5;
        var t5 = R1(e5);
        return t5 === void 0 ? e5 : t5.current;
      }
      function Or(e5, t5) {
        if (R1 === null) return false;
        var n5 = R1, r5 = e5.elementType;
        t5 = t5.type;
        var i5 = false, a5 = typeof t5 == `object` && t5 ? t5.$$typeof : null;
        switch (e5.tag) {
          case 1:
            typeof t5 == `function` && (i5 = true);
            break;
          case 0:
            (typeof t5 == `function` || a5 === Lm) && (i5 = true);
            break;
          case 11:
            (a5 === Nm || a5 === Lm) && (i5 = true);
            break;
          case 14:
          case 15:
            (a5 === Im || a5 === Lm) && (i5 = true);
            break;
          default:
            return false;
        }
        return !!(i5 && (e5 = n5(r5), e5 !== void 0 && e5 === n5(t5)));
      }
      function kr(e5) {
        R1 !== null && typeof WeakSet == `function` && (z1 === null && (z1 = /* @__PURE__ */ new WeakSet()), z1.add(e5));
      }
      function Ar(e5, t5, n5) {
        do {
          var r5 = e5, i5 = r5.alternate, a5 = r5.child, o5 = r5.sibling, s5 = r5.tag, c5 = r5.type, l5 = r5.elementType, u5 = null;
          switch (r5 = null, s5) {
            case 0:
            case 1:
              u5 = c5;
              break;
            case 15:
              u5 = c5, r5 = l5;
              break;
            case 14:
              r5 = l5;
              break;
            case 11:
              u5 = c5.render, r5 = l5;
          }
          if (R1 === null) throw Error(`Expected resolveFamily to be set during hot reload.`);
          var d5 = R1;
          if (c5 = l5 = false, u5 !== null && (u5 = d5(u5), u5 !== void 0 && (n5.has(u5) ? c5 = true : t5.has(u5) && (s5 === 1 ? c5 = true : l5 = true))), c5 || r5 === null || (s5 = d5(r5), s5 !== void 0 && n5.has(s5) ? c5 = true : typeof r5 == `object` && r5.$$typeof === Lm && (s5 = r5._payload, s5._status === 1 && (s5 = d5(s5._result.default), s5 !== void 0 && n5.has(s5) && (c5 = true)))), z1 !== null && (z1.has(e5) || i5 !== null && z1.has(i5)) && (c5 = true), c5 && (e5._debugNeedsRemount = true), (c5 || l5) && (i5 = wr(e5, 2), i5 !== null && eu(i5, e5, 2)), a5 === null || c5 || Ar(a5, t5, n5), o5 === null) break;
          e5 = o5;
        } while (1);
      }
      function jr(e5, t5, n5, r5) {
        this.tag = e5, this.key = n5, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t5, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r5, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null, this.actualDuration = -0, this.actualStartTime = -1.1, this.treeBaseDuration = this.selfBaseDuration = -0, this._debugTask = this._debugStack = this._debugOwner = this._debugInfo = null, this._debugNeedsRemount = false, this._debugHookTypes = null, W1 || typeof Object.preventExtensions != `function` || Object.preventExtensions(this);
      }
      function Mr(e5) {
        return e5 = e5.prototype, !(!e5 || !e5.isReactComponent);
      }
      function Nr(e5, t5) {
        var n5 = e5.alternate;
        switch (n5 === null ? (n5 = g2(e5.tag, t5, e5.key, e5.mode), n5.elementType = e5.elementType, n5.type = e5.type, n5.stateNode = e5.stateNode, n5._debugOwner = e5._debugOwner, n5._debugStack = e5._debugStack, n5._debugTask = e5._debugTask, n5._debugHookTypes = e5._debugHookTypes, n5.alternate = e5, e5.alternate = n5) : (n5.pendingProps = t5, n5.type = e5.type, n5.flags = 0, n5.subtreeFlags = 0, n5.deletions = null, n5.actualDuration = -0, n5.actualStartTime = -1.1), n5.flags = e5.flags & 1206910976, n5.childLanes = e5.childLanes, n5.lanes = e5.lanes, n5.child = e5.child, n5.memoizedProps = e5.memoizedProps, n5.memoizedState = e5.memoizedState, n5.updateQueue = e5.updateQueue, t5 = e5.dependencies, n5.dependencies = t5 === null ? null : { lanes: t5.lanes, firstContext: t5.firstContext, _debugThenableState: t5._debugThenableState }, n5.sibling = e5.sibling, n5.index = e5.index, n5.ref = e5.ref, n5.refCleanup = e5.refCleanup, n5.selfBaseDuration = e5.selfBaseDuration, n5.treeBaseDuration = e5.treeBaseDuration, n5._debugInfo = e5._debugInfo, n5._debugNeedsRemount = e5._debugNeedsRemount, n5.tag) {
          case 0:
          case 15:
          case 14:
          case 1:
          case 11:
            n5.type = Dr(e5.type);
        }
        return n5;
      }
      function Pr(e5, t5) {
        e5.flags &= 1206910978;
        var n5 = e5.alternate;
        return n5 === null ? (e5.childLanes = 0, e5.lanes = t5, e5.child = null, e5.subtreeFlags = 0, e5.memoizedProps = null, e5.memoizedState = null, e5.updateQueue = null, e5.dependencies = null, e5.stateNode = null, e5.selfBaseDuration = 0, e5.treeBaseDuration = 0) : (e5.childLanes = n5.childLanes, e5.lanes = n5.lanes, e5.child = n5.child, e5.subtreeFlags = 0, e5.deletions = null, e5.memoizedProps = n5.memoizedProps, e5.memoizedState = n5.memoizedState, e5.updateQueue = n5.updateQueue, e5.type = n5.type, t5 = n5.dependencies, e5.dependencies = t5 === null ? null : { lanes: t5.lanes, firstContext: t5.firstContext, _debugThenableState: t5._debugThenableState }, e5.selfBaseDuration = n5.selfBaseDuration, e5.treeBaseDuration = n5.treeBaseDuration), e5;
      }
      function Fr(e5, t5, n5, r5, i5, a5) {
        var o5 = 0, s5 = Dr(e5);
        if (typeof s5 == `function`) Mr(s5) && (o5 = 1);
        else if (typeof s5 == `string`) o5 = we2(), o5 = Np(e5, n5, o5) ? 26 : e5 === `html` || e5 === `head` || e5 === `body` ? 27 : 5;
        else e: switch (s5) {
          case Rm:
            return t5 = g2(31, n5, t5, i5), t5.elementType = Rm, t5.lanes = a5, t5;
          case Om:
            return Lr(n5.children, i5, a5, t5);
          case km:
            o5 = 8, i5 |= V1, i5 |= H1;
            break;
          case Am:
            return e5 = n5, r5 = i5, typeof e5.id != `string` && console.error('Profiler must specify an "id" of type `string` as a prop. Received the type `%s` instead.', typeof e5.id), t5 = g2(12, e5, t5, r5 | G), t5.elementType = Am, t5.lanes = a5, t5.stateNode = { effectDuration: 0, passiveEffectDuration: 0 }, t5;
          case Pm:
            return t5 = g2(13, n5, t5, i5), t5.elementType = Pm, t5.lanes = a5, t5;
          case Fm:
            return t5 = g2(19, n5, t5, i5), t5.elementType = Fm, t5.lanes = a5, t5;
          case zm:
          case Vm:
            return e5 = i5 | U1, t5 = g2(30, n5, t5, e5), t5.elementType = Vm, t5.lanes = a5, t5.stateNode = { autoName: null, paired: null, clones: null, ref: null }, t5;
          default:
            if (typeof s5 == `object` && s5) switch (s5.$$typeof) {
              case Mm:
                o5 = 10;
                break e;
              case jm:
                o5 = 9;
                break e;
              case Nm:
                o5 = 11;
                break e;
              case Im:
                o5 = 14;
                break e;
              case Lm:
                o5 = 16, s5 = null;
                break e;
            }
            n5 = ``, (e5 === void 0 || typeof e5 == `object` && e5 && Object.keys(e5).length === 0) && (n5 += ` You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.`), e5 === null ? s5 = `null` : Gm(e5) ? s5 = `array` : e5 !== void 0 && e5.$$typeof === Em ? (s5 = `<` + (_e2(e5.type) || `Unknown`) + ` />`, n5 = ` Did you accidentally export a JSX literal instead of a component?`) : s5 = typeof e5, (o5 = r5 ? ve2(r5) : null) && (n5 += `

Check the render method of \`` + o5 + "`."), o5 = 29, n5 = Error(`Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: ` + (s5 + `.`) + n5), s5 = null;
        }
        return t5 = g2(o5, n5, t5, i5), t5.elementType = e5, t5.type = s5, t5.lanes = a5, t5._debugOwner = r5, t5;
      }
      function Ir(e5, t5, n5) {
        return t5 = Fr(e5.type, e5.key, e5.props, e5._owner, t5, n5), t5._debugOwner = e5._owner, t5._debugStack = e5._debugStack, t5._debugTask = e5._debugTask, t5;
      }
      function Lr(e5, t5, n5, r5) {
        return e5 = g2(7, e5, r5, t5), e5.lanes = n5, e5;
      }
      function Rr(e5, t5, n5) {
        return e5 = g2(6, e5, null, t5), e5.lanes = n5, e5;
      }
      function zr(e5) {
        var t5 = g2(18, null, null, W);
        return t5.stateNode = e5, t5;
      }
      function Br(e5, t5, n5) {
        return t5 = g2(4, e5.children === null ? [] : e5.children, e5.key, t5), t5.lanes = n5, t5.stateNode = { containerInfo: e5.containerInfo, pendingChildren: null, implementation: e5.implementation }, t5;
      }
      function Vr(e5, t5) {
        if (typeof e5 == `object` && e5) {
          var n5 = G1.get(e5);
          return n5 === void 0 ? (t5 = { value: e5, source: t5, stack: Pe2(t5) }, G1.set(e5, t5), t5) : n5;
        }
        return { value: e5, source: t5, stack: Pe2(t5) };
      }
      function Hr(e5, t5) {
        Jr(), K1[q1++] = Y1, K1[q1++] = J1, J1 = e5, Y1 = t5;
      }
      function Ur(e5, t5, n5) {
        Jr(), X1[Z1++] = $1, X1[Z1++] = e0, X1[Z1++] = Q1, Q1 = e5;
        var r5 = $1;
        e5 = e0;
        var i5 = 32 - Nh(r5) - 1;
        r5 &= ~(1 << i5), n5 += 1;
        var a5 = 32 - Nh(t5) + i5;
        if (30 < a5) {
          var o5 = i5 - i5 % 5;
          a5 = (r5 & (1 << o5) - 1).toString(32), r5 >>= o5, i5 -= o5, $1 = 1 << 32 - Nh(t5) + i5 | n5 << i5 | r5, e0 = a5 + e5;
        } else $1 = 1 << a5 | n5 << i5 | r5, e0 = e5;
      }
      function Wr(e5) {
        Jr(), e5.return !== null && (Hr(e5, 1), Ur(e5, 1, 0));
      }
      function Gr(e5) {
        for (; e5 === J1; ) J1 = K1[--q1], K1[q1] = null, Y1 = K1[--q1], K1[q1] = null;
        for (; e5 === Q1; ) Q1 = X1[--Z1], X1[Z1] = null, e0 = X1[--Z1], X1[Z1] = null, $1 = X1[--Z1], X1[Z1] = null;
      }
      function Kr() {
        return Jr(), Q1 === null ? null : { id: $1, overflow: e0 };
      }
      function qr(e5, t5) {
        Jr(), X1[Z1++] = $1, X1[Z1++] = e0, X1[Z1++] = Q1, $1 = t5.id, e0 = t5.overflow, Q1 = e5;
      }
      function Jr() {
        K || console.error(`Expected to be hydrating. This is a bug in React. Please file an issue.`);
      }
      function Yr(e5, t5) {
        if (e5.return === null) {
          if (i0 === null) i0 = { fiber: e5, children: [], serverProps: void 0, serverTail: [], distanceFromLeaf: t5 };
          else {
            if (i0.fiber !== e5) throw Error(`Saw multiple hydration diff roots in a pass. This is a bug in React.`);
            i0.distanceFromLeaf > t5 && (i0.distanceFromLeaf = t5);
          }
          return i0;
        }
        var n5 = Yr(e5.return, t5 + 1).children;
        return 0 < n5.length && n5[n5.length - 1].fiber === e5 ? (n5 = n5[n5.length - 1], n5.distanceFromLeaf > t5 && (n5.distanceFromLeaf = t5), n5) : (t5 = { fiber: e5, children: [], serverProps: void 0, serverTail: [], distanceFromLeaf: t5 }, n5.push(t5), t5);
      }
      function Xr() {
        K && console.error(`We should not be hydrating here. This is a bug in React. Please file a bug.`);
      }
      function Zr(e5, t5) {
        r0 || (e5 = Yr(e5, 0), e5.serverProps = null, t5 !== null && (t5 = ip(t5), e5.serverTail.push(t5)));
      }
      function Qr(e5) {
        var t5 = 1 < arguments.length && arguments[1] !== void 0 && arguments[1], n5 = ``, r5 = i0;
        throw r5 !== null && (i0 = null, n5 = Jt(r5)), ii(Vr(Error(`Hydration failed because the server rendered ` + (t5 ? `text` : `HTML`) + ` didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:

- A server/client branch \`if (typeof window !== 'undefined')\`.
- Variable input such as \`Date.now()\` or \`Math.random()\` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

https://react.dev/link/hydration-mismatch` + n5), e5)), s0;
      }
      function $r(e5) {
        var t5 = e5.stateNode, n5 = e5.type, r5 = e5.memoizedProps;
        switch (t5[Wh] = e5, t5[Gh] = r5, bd(n5, r5), n5) {
          case `dialog`:
            z(`cancel`, t5), z(`close`, t5);
            break;
          case `iframe`:
          case `object`:
          case `embed`:
            z(`load`, t5);
            break;
          case `video`:
          case `audio`:
            for (n5 = 0; n5 < z3.length; n5++) z(z3[n5], t5);
            break;
          case `source`:
            z(`error`, t5);
            break;
          case `img`:
          case `image`:
          case `link`:
            z(`error`, t5), z(`load`, t5);
            break;
          case `details`:
            z(`toggle`, t5);
            break;
          case `input`:
            lt2(`input`, r5), z(`invalid`, t5), St(t5, r5), wt(t5, r5.value, r5.defaultValue, r5.checked, r5.defaultChecked, r5.type, r5.name, true);
            break;
          case `option`:
            Et(t5, r5);
            break;
          case `select`:
            lt2(`select`, r5), z(`invalid`, t5), kt(t5, r5);
            break;
          case `textarea`:
            lt2(`textarea`, r5), z(`invalid`, t5), At(t5, r5), Mt(t5, r5.value, r5.defaultValue, r5.children);
        }
        n5 = r5.children, typeof n5 != `string` && typeof n5 != `number` && typeof n5 != `bigint` || t5.textContent === `` + n5 || true === r5.suppressHydrationWarning || Od(t5.textContent, n5) ? (r5.popover != null && (z(`beforetoggle`, t5), z(`toggle`, t5)), r5.onScroll != null && z(`scroll`, t5), r5.onScrollEnd != null && z(`scrollend`, t5), r5.onClick != null && (t5.onclick = mn), t5 = true) : t5 = false, t5 || Qr(e5, true);
      }
      function ei(e5) {
        for (t0 = e5.return; t0; ) switch (t0.tag) {
          case 5:
          case 31:
          case 13:
            o0 = false;
            return;
          case 27:
          case 3:
            o0 = true;
            return;
          default:
            t0 = t0.return;
        }
      }
      function ti(e5) {
        if (e5 !== t0) return false;
        if (!K) return ei(e5), K = true, false;
        var t5 = e5.tag, n5;
        if ((n5 = t5 !== 3 && t5 !== 27) && ((n5 = t5 === 5) && (n5 = e5.type, n5 = n5 === `form` || n5 === `button` || Xd(e5.type, e5.memoizedProps)), n5 = !n5), n5 && n0) {
          for (n5 = n0; n5; ) {
            var r5 = Yr(e5, 0), i5 = ip(n5);
            r5.serverTail.push(i5), n5 = i5.type === `Suspense` ? op(n5) : rp(n5.nextSibling);
          }
          Qr(e5);
        }
        if (ei(e5), t5 === 13) {
          if (e5 = e5.memoizedState, e5 = e5 === null ? null : e5.dehydrated, !e5) throw Error(`Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.`);
          n0 = op(e5);
        } else if (t5 === 31) {
          if (e5 = e5.memoizedState, e5 = e5 === null ? null : e5.dehydrated, !e5) throw Error(`Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.`);
          n0 = op(e5);
        } else t5 === 27 ? (t5 = n0, cf(e5.type) ? (e5 = F6, F6 = null, n0 = e5) : n0 = t5) : n0 = t0 ? rp(e5.stateNode.nextSibling) : null;
        return true;
      }
      function ni() {
        n0 = t0 = null, r0 = K = false;
      }
      function ri() {
        var e5 = a0;
        return e5 !== null && (L4 === null ? L4 = e5 : L4.push.apply(L4, e5), a0 = null), e5;
      }
      function ii(e5) {
        a0 === null ? a0 = [e5] : a0.push(e5);
      }
      function ai() {
        var e5 = i0;
        if (e5 !== null) {
          i0 = null;
          for (var t5 = Jt(e5); 0 < e5.children.length; ) e5 = e5.children[0];
          T2(e5.fiber, function() {
            console.error(`A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:

- A server/client branch \`if (typeof window !== 'undefined')\`.
- Variable input such as \`Date.now()\` or \`Math.random()\` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

%s%s`, `https://react.dev/link/hydration-mismatch`, t5);
          });
        }
      }
      function oi() {
        f0 = d0 = null, p0 = false;
      }
      function si(e5, t5, n5) {
        be2(c0, t5._currentValue, e5), t5._currentValue = n5, be2(l0, t5._currentRenderer, e5), t5._currentRenderer !== void 0 && t5._currentRenderer !== null && t5._currentRenderer !== u0 && console.error(`Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported.`), t5._currentRenderer = u0;
      }
      function ci(e5, t5) {
        e5._currentValue = c0.current;
        var n5 = l0.current;
        C2(l0, t5), e5._currentRenderer = n5, C2(c0, t5);
      }
      function li(e5, t5, n5) {
        for (; e5 !== null; ) {
          var r5 = e5.alternate;
          if ((e5.childLanes & t5) === t5 ? r5 !== null && (r5.childLanes & t5) !== t5 && (r5.childLanes |= t5) : (e5.childLanes |= t5, r5 !== null && (r5.childLanes |= t5)), e5 === n5) break;
          e5 = e5.return;
        }
        e5 !== n5 && console.error(`Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue.`);
      }
      function ui(e5, t5, n5, r5) {
        var i5 = e5.child;
        for (i5 !== null && (i5.return = e5); i5 !== null; ) {
          var a5 = i5.dependencies;
          if (a5 !== null) {
            var o5 = i5.child;
            a5 = a5.firstContext;
            e: for (; a5 !== null; ) {
              var s5 = a5;
              a5 = i5;
              for (var c5 = 0; c5 < t5.length; c5++) if (s5.context === t5[c5]) {
                a5.lanes |= n5, s5 = a5.alternate, s5 !== null && (s5.lanes |= n5), li(a5.return, n5, e5), r5 || (o5 = null);
                break e;
              }
              a5 = s5.next;
            }
          } else if (i5.tag === 18) {
            if (o5 = i5.return, o5 === null) throw Error(`We just came from a parent so we must have had a parent. This is a bug in React.`);
            o5.lanes |= n5, a5 = o5.alternate, a5 !== null && (a5.lanes |= n5), li(o5, n5, e5), o5 = null;
          } else i5.tag === 13 && i5.memoizedState !== null && i5.memoizedState.dehydrated === null ? (i5.lanes |= n5, o5 = i5.alternate, o5 !== null && (o5.lanes |= n5), li(i5.return, n5, e5), o5 = i5.child, o5 = o5 === null ? null : o5.sibling) : o5 = i5.child;
          if (o5 !== null) o5.return = i5;
          else for (o5 = i5; o5 !== null; ) {
            if (o5 === e5) {
              o5 = null;
              break;
            }
            if (i5 = o5.sibling, i5 !== null) {
              i5.return = o5.return, o5 = i5;
              break;
            }
            o5 = o5.return;
          }
          i5 = o5;
        }
      }
      function di(e5, t5, n5, r5) {
        e5 = null;
        for (var i5 = t5, a5 = false; i5 !== null; ) {
          if (!a5) {
            if (i5.flags & 524288) a5 = true;
            else if (i5.flags & 262144) break;
          }
          if (i5.tag === 10) {
            var o5 = i5.alternate;
            if (o5 === null) throw Error(`Should have a current fiber. This is a bug in React.`);
            if (o5 = o5.memoizedProps, o5 !== null) {
              var s5 = i5.type;
              G_(i5.pendingProps.value, o5.value) || (e5 === null ? e5 = [s5] : e5.push(s5));
            }
          } else if (i5 === eh.current) {
            if (o5 = i5.alternate, o5 === null) throw Error(`Should have a current fiber. This is a bug in React.`);
            o5.memoizedState.memoizedState !== i5.memoizedState.memoizedState && (e5 === null ? e5 = [$6] : e5.push($6));
          }
          i5 = i5.return;
        }
        return e5 !== null && ui(t5, e5, n5, r5), t5.flags |= 262144, e5 !== null;
      }
      function fi(e5) {
        for (e5 = e5.firstContext; e5 !== null; ) {
          if (!G_(e5.context._currentValue, e5.memoizedValue)) return true;
          e5 = e5.next;
        }
        return false;
      }
      function pi(e5) {
        d0 = e5, f0 = null, e5 = e5.dependencies, e5 !== null && (e5.firstContext = null);
      }
      function mi(e5) {
        return p0 && console.error(`Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().`), gi(d0, e5);
      }
      function hi(e5, t5) {
        return d0 === null && pi(e5), gi(e5, t5);
      }
      function gi(e5, t5) {
        var n5 = t5._currentValue;
        if (t5 = { context: t5, memoizedValue: n5, next: null }, f0 === null) {
          if (e5 === null) throw Error(`Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().`);
          f0 = t5, e5.dependencies = { lanes: 0, firstContext: t5, _debugThenableState: null }, e5.flags |= 524288;
        } else f0 = f0.next = t5;
        return n5;
      }
      function _i() {
        return { controller: new m0(), data: /* @__PURE__ */ new Map(), refCount: 0 };
      }
      function vi(e5) {
        e5.controller.signal.aborted && console.warn(`A cache instance was retained after it was already freed. This likely indicates a bug in React.`), e5.refCount++;
      }
      function yi(e5) {
        e5.refCount--, 0 > e5.refCount && console.warn(`A cache instance was released after it was already freed. This likely indicates a bug in React.`), e5.refCount === 0 && h0(g0, function() {
          e5.controller.abort();
        });
      }
      function bi(e5, t5) {
        if (e5.pendingLanes & 4194048) {
          var n5 = e5.transitionTypes;
          for (n5 === null && (n5 = e5.transitionTypes = []), e5 = 0; e5 < t5.length; e5++) {
            var r5 = t5[e5];
            n5.indexOf(r5) === -1 && n5.push(r5);
          }
        }
      }
      function xi(e5) {
        var t5 = e5.transitionTypes;
        return e5.transitionTypes = null, t5;
      }
      function Si(e5, t5, n5) {
        e5 & 127 ? 0 > N0 && (N0 = y0(), P0 = b0(t5), I0 = t5, n5 != null && (L0 = S2(n5)), (f4 & (r4 | i4)) !== n4 && (j0 = true, F0 = x0), e5 = $d(), t5 = Qd(), e5 !== B0 || t5 !== z0 ? B0 = -1.1 : t5 !== null && (F0 = x0), R0 = e5, z0 = t5) : e5 & 4194048 && 0 > W0 && (W0 = y0(), K0 = b0(t5), q0 = t5, n5 != null && (J0 = S2(n5)), 0 > U0) && (e5 = $d(), t5 = Qd(), (e5 !== Z0 || t5 !== X0) && (Z0 = -1.1), Y0 = e5, X0 = t5);
      }
      function Ci(e5) {
        if (0 > N0) {
          N0 = y0(), P0 = e5._debugTask == null ? null : e5._debugTask, (f4 & (r4 | i4)) !== n4 && (F0 = x0);
          var t5 = $d(), n5 = Qd();
          t5 !== B0 || n5 !== z0 ? B0 = -1.1 : n5 !== null && (F0 = x0), R0 = t5, z0 = n5;
        }
        0 > W0 && (W0 = y0(), K0 = e5._debugTask == null ? null : e5._debugTask, 0 > U0) && (e5 = $d(), t5 = Qd(), (e5 !== Z0 || t5 !== X0) && (Z0 = -1.1), Y0 = e5, X0 = t5);
      }
      function wi() {
        var e5 = O0;
        return O0 = 0, e5;
      }
      function Ti(e5) {
        var t5 = O0;
        return O0 = e5, t5;
      }
      function Ei(e5) {
        var t5 = O0;
        return O0 += e5, t5;
      }
      function Di() {
        J = q = -1.1;
      }
      function Oi() {
        var e5 = q;
        return q = -1.1, e5;
      }
      function ki(e5) {
        0 <= e5 && (q = e5);
      }
      function Ai() {
        var e5 = k0;
        return k0 = -0, e5;
      }
      function ji(e5) {
        0 <= e5 && (k0 = e5);
      }
      function Mi() {
        var e5 = A0;
        return A0 = null, e5;
      }
      function Ni() {
        var e5 = j0;
        return j0 = false, e5;
      }
      function Pi(e5) {
        D0 = y0(), 0 > e5.actualStartTime && (e5.actualStartTime = D0);
      }
      function Fi(e5) {
        if (0 <= D0) {
          var t5 = y0() - D0;
          e5.actualDuration += t5, e5.selfBaseDuration = t5, D0 = -1;
        }
      }
      function Ii(e5) {
        if (0 <= D0) {
          var t5 = y0() - D0;
          e5.actualDuration += t5, D0 = -1;
        }
      }
      function Li() {
        if (0 <= D0) {
          var e5 = y0(), t5 = e5 - D0;
          D0 = -1, O0 += t5, k0 += t5, J = e5;
        }
      }
      function Ri(e5) {
        A0 === null && (A0 = []), A0.push(e5), E0 === null && (E0 = []), E0.push(e5);
      }
      function zi() {
        D0 = y0(), 0 > q && (q = D0);
      }
      function Bi(e5) {
        for (var t5 = e5.child; t5; ) e5.actualDuration += t5.actualDuration, t5 = t5.sibling;
      }
      function Vi(e5, t5) {
        if (sv === null) {
          var n5 = sv = [];
          cv = 0, lv = sd(), uv = { status: `pending`, value: void 0, then: function(e7) {
            n5.push(e7);
          } };
        }
        return cv++, t5.then(Hi, Hi), t5;
      }
      function Hi() {
        if (--cv === 0 && (-1 < W0 || (U0 = -1.1), v0 = null, sv !== null)) {
          uv !== null && (uv.status = `fulfilled`);
          var e5 = sv;
          sv = null, lv = 0, uv = null;
          for (var t5 = 0; t5 < e5.length; t5++) (0, e5[t5])();
        }
      }
      function Ui(e5, t5) {
        var n5 = [], r5 = { status: `pending`, value: null, reason: null, then: function(e7) {
          n5.push(e7);
        } };
        return e5.then(function() {
          r5.status = `fulfilled`, r5.value = t5;
          for (var e7 = 0; e7 < n5.length; e7++) (0, n5[e7])(t5);
        }, function(e7) {
          for (r5.status = `rejected`, r5.reason = e7, e7 = 0; e7 < n5.length; e7++) (0, n5[e7])(void 0);
        }), r5;
      }
      function Wi() {
        var e5 = fv.current;
        return e5 === null ? p4.pooledCache : e5;
      }
      function Gi(e5, t5) {
        t5 === null ? be2(fv, fv.current, e5) : be2(fv, t5.pool, e5);
      }
      function Ki() {
        var e5 = Wi();
        return e5 === null ? null : { parent: _0._currentValue, pool: e5 };
      }
      function qi() {
        return { didWarnAboutUncachedPromise: false, thenables: [] };
      }
      function Ji(e5) {
        return e5 = e5.status, e5 === `fulfilled` || e5 === `rejected`;
      }
      function Yi(e5, t5, n5, r5) {
        V.actQueue !== null && (V.didUsePromise = true);
        var i5 = e5.thenables;
        if (n5 = i5[n5], n5 === void 0 ? i5.push(t5) : n5 !== t5 && (e5.didWarnAboutUncachedPromise || (e5.didWarnAboutUncachedPromise = true, console.error(`A component was suspended by an uncached promise. Creating promises inside a Client Component or hook is not yet supported, except via a Suspense-compatible library or framework.`)), t5.then(mn, mn), t5 = n5), t5._debugInfo === void 0) {
          e5 = performance.now(), i5 = t5.displayName;
          var a5 = { name: typeof i5 == `string` ? i5 : `Promise`, start: e5, end: e5, value: t5 };
          t5._debugInfo = [{ awaited: a5 }], t5.status !== `fulfilled` && t5.status !== `rejected` && (e5 = function() {
            a5.end = performance.now();
          }, t5.then(e5, e5));
        }
        switch (t5.status) {
          case `fulfilled`:
            return t5.value;
          case `rejected`:
            throw r5 = t5.reason, Qi(r5), r5 === void 0 && !(`reason` in t5) ? Error("A rejected Promise was passed to React without a `reason` property. React threw a generic error from where the Promise was used to assist in identifying the problematic Promise. Make sure that instrumented Promises correctly set the `reason` property when setting `status` to `'rejected'`.") : r5;
          default:
            if (typeof t5.status == `string`) t5.then(mn, mn);
            else {
              if (e5 = p4, e5 !== null && 100 < e5.shellSuspendCounter) throw Error("An unknown Component is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
              e5 = t5, e5.status = `pending`, e5.then(function(e7) {
                if (t5.status === `pending`) {
                  var n7 = t5;
                  n7.status = `fulfilled`, n7.value = e7;
                }
              }, function(e7) {
                if (t5.status === `pending`) {
                  var n7 = t5;
                  n7.status = `rejected`, n7.reason = e7;
                }
              });
            }
            switch (t5.status) {
              case `fulfilled`:
                return t5.value;
              case `rejected`:
                throw r5 = t5.reason, Qi(r5), r5;
            }
            throw Yv = t5, Xv = true, Jv || r5 === null || r5.alternate !== null || (Kv = r5, qv = Error(`This library called use() to suspend in a previous render but did not call use() when it finished. This indicates an incorrect use of use(). Learn more: https://react.dev/warnings/conditional-use-of-use`)), Hv;
        }
      }
      function Xi(e5) {
        try {
          return Vv(e5);
        } catch (e7) {
          throw typeof e7 == `object` && e7 && typeof e7.then == `function` ? (Yv = e7, Xv = true, Hv) : e7;
        }
      }
      function Zi() {
        if (Yv === null) throw Error(`Expected a suspended thenable. This is a bug in React. Please file an issue.`);
        var e5 = Yv;
        return Yv = null, Xv = false, e5;
      }
      function Qi(e5) {
        if (e5 === Hv || e5 === Wv) throw Error("Hooks are not supported inside an async component. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
      }
      function $i(e5, t5) {
        return e5 === t5 ? true : e5.tag !== t5.tag || e5.type !== t5.type || e5.key !== t5.key || e5.index !== t5.index || e5.tag === 3 && e5.stateNode !== t5.stateNode || e5.return === null || t5.return === null ? false : $i(e5.return, t5.return);
      }
      function ea(e5) {
        var t5 = Y;
        return e5 != null && (Y = t5 === null ? e5 : t5.concat(e5)), t5;
      }
      function ta() {
        var e5 = Y;
        if (e5 != null) {
          for (var t5 = e5.length - 1; 0 <= t5; t5--) if (e5[t5].name != null) {
            var n5 = e5[t5].debugTask;
            if (n5 != null) return n5;
          }
        }
        return null;
      }
      function na(e5, t5, n5) {
        for (var r5 = Object.keys(e5.props), i5 = 0; i5 < r5.length; i5++) {
          var a5 = r5[i5];
          if (a5 !== `children` && a5 !== `key` && a5 !== `ref`) {
            t5 === null && (t5 = Ir(e5, n5.mode, 0), t5._debugInfo = Y, t5.return = n5), T2(t5, function(e7) {
              console.error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key`, `ref`, and `children` props.", e7);
            }, a5);
            break;
          }
        }
      }
      function ra(e5) {
        var t5 = Qv;
        return Qv += 1, Zv === null && (Zv = qi()), Yi(Zv, e5, t5, null);
      }
      function ia(e5, t5) {
        t5 = t5.props.ref, e5.ref = t5 === void 0 ? null : t5;
      }
      function aa(e5, t5) {
        throw t5.$$typeof === Tm ? Error(`A React Element from an older version of React was rendered. This is not supported. It can happen if:
- Multiple copies of the "react" package is used.
- A library pre-bundled an old copy of "react" or "react/jsx-runtime".
- A compiler tries to "inline" JSX instead of using the runtime.`) : (e5 = Object.prototype.toString.call(t5), Error(`Objects are not valid as a React child (found: ` + (e5 === `[object Object]` ? `object with keys {` + Object.keys(t5).join(`, `) + `}` : e5) + `). If you meant to render a collection of children, use an array instead.`));
      }
      function oa(e5, t5) {
        var n5 = ta();
        n5 === null ? aa(e5, t5) : n5.run(aa.bind(null, e5, t5));
      }
      function sa(e5, t5) {
        var n5 = S2(e5) || `Component`;
        ny[n5] || (ny[n5] = true, t5 = t5.displayName || t5.name || `Component`, e5.tag === 3 ? console.error(`Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.
  root.render(%s)`, t5, t5, t5) : console.error(`Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.
  <%s>{%s}</%s>`, t5, t5, n5, t5, n5));
      }
      function ca(e5, t5) {
        var n5 = ta();
        n5 === null ? sa(e5, t5) : n5.run(sa.bind(null, e5, t5));
      }
      function la(e5, t5) {
        var n5 = S2(e5) || `Component`;
        ry[n5] || (ry[n5] = true, t5 = String(t5), e5.tag === 3 ? console.error(`Symbols are not valid as a React child.
  root.render(%s)`, t5) : console.error(`Symbols are not valid as a React child.
  <%s>%s</%s>`, n5, t5, n5));
      }
      function ua(e5, t5) {
        var n5 = ta();
        n5 === null ? la(e5, t5) : n5.run(la.bind(null, e5, t5));
      }
      function da(e5) {
        function t5(t7, n7) {
          if (e5) {
            var r7 = t7.deletions;
            r7 === null ? (t7.deletions = [n7], t7.flags |= 16) : r7.push(n7);
          }
        }
        function n5(n7, r7) {
          if (!e5) return null;
          for (; r7 !== null; ) t5(n7, r7), r7 = r7.sibling;
          return null;
        }
        function r5(e7) {
          for (var t7 = /* @__PURE__ */ new Map(); e7 !== null; ) e7.key === null ? t7.set(e7.index, e7) : t7.set(e7.key, e7), e7 = e7.sibling;
          return t7;
        }
        function i5(e7, t7) {
          return e7 = Nr(e7, t7), e7.index = 0, e7.sibling = null, e7;
        }
        function a5(t7, n7, r7) {
          return t7.index = r7, e5 ? (r7 = t7.alternate, r7 === null ? (t7.flags |= 134217730, n7) : (r7 = r7.index, r7 < n7 ? (t7.flags |= 2, n7) : r7)) : (t7.flags |= 1048576, n7);
        }
        function o5(t7) {
          return e5 && t7.alternate === null && (t7.flags |= 134217730), t7;
        }
        function s5(e7, t7, n7, r7) {
          return t7 === null || t7.tag !== 6 ? (t7 = Rr(n7, e7.mode, r7), t7.return = e7, t7._debugOwner = e7, t7._debugTask = e7._debugTask, t7._debugInfo = Y, t7) : (t7 = i5(t7, n7), t7.return = e7, t7._debugInfo = Y, t7);
        }
        function c5(e7, t7, n7, r7) {
          var a7 = n7.type;
          return a7 === Om ? (t7 = u5(e7, t7, n7.props.children, r7, n7.key), ia(t7, n7), na(n7, t7, e7), t7) : t7 !== null && (t7.elementType === a7 || Or(t7, n7) || typeof a7 == `object` && a7 && a7.$$typeof === Lm && Xi(a7) === t7.type) ? (t7 = i5(t7, n7.props), ia(t7, n7), t7.return = e7, t7._debugOwner = n7._owner, t7._debugInfo = Y, t7) : (t7 = Ir(n7, e7.mode, r7), ia(t7, n7), t7.return = e7, t7._debugInfo = Y, t7);
        }
        function l5(e7, t7, n7, r7) {
          return t7 === null || t7.tag !== 4 || t7.stateNode.containerInfo !== n7.containerInfo || t7.stateNode.implementation !== n7.implementation ? (t7 = Br(n7, e7.mode, r7), t7.return = e7, t7._debugInfo = Y, t7) : (t7 = i5(t7, n7.children || []), t7.return = e7, t7._debugInfo = Y, t7);
        }
        function u5(e7, t7, n7, r7, a7) {
          return t7 === null || t7.tag !== 7 ? (t7 = Lr(n7, e7.mode, r7, a7), t7.return = e7, t7._debugOwner = e7, t7._debugTask = e7._debugTask, t7._debugInfo = Y, t7) : (t7 = i5(t7, n7), t7.return = e7, t7._debugInfo = Y, t7);
        }
        function d5(e7, t7, n7) {
          if (typeof t7 == `string` && t7 !== `` || typeof t7 == `number` || typeof t7 == `bigint`) return t7 = Rr(`` + t7, e7.mode, n7), t7.return = e7, t7._debugOwner = e7, t7._debugTask = e7._debugTask, t7._debugInfo = Y, t7;
          if (typeof t7 == `object` && t7) {
            switch (t7.$$typeof) {
              case Em:
                return n7 = Ir(t7, e7.mode, n7), ia(n7, t7), n7.return = e7, e7 = ea(t7._debugInfo), n7._debugInfo = Y, Y = e7, n7;
              case Dm:
                return t7 = Br(t7, e7.mode, n7), t7.return = e7, t7._debugInfo = Y, t7;
              case Lm:
                var r7 = ea(t7._debugInfo);
                return t7 = Xi(t7), e7 = d5(e7, t7, n7), Y = r7, e7;
            }
            if (Gm(t7) || ge2(t7)) return n7 = Lr(t7, e7.mode, n7, null), n7.return = e7, n7._debugOwner = e7, n7._debugTask = e7._debugTask, e7 = ea(t7._debugInfo), n7._debugInfo = Y, Y = e7, n7;
            if (typeof t7.then == `function`) return r7 = ea(t7._debugInfo), e7 = d5(e7, ra(t7), n7), Y = r7, e7;
            if (t7.$$typeof === Mm) return d5(e7, hi(e7, t7), n7);
            oa(e7, t7);
          }
          return typeof t7 == `function` && ca(e7, t7), typeof t7 == `symbol` && ua(e7, t7), null;
        }
        function f5(e7, t7, n7, r7) {
          var i7 = t7 === null ? null : t7.key;
          if (typeof n7 == `string` && n7 !== `` || typeof n7 == `number` || typeof n7 == `bigint`) return i7 === null ? s5(e7, t7, `` + n7, r7) : null;
          if (typeof n7 == `object` && n7) {
            switch (n7.$$typeof) {
              case Em:
                return n7.key === i7 ? (i7 = ea(n7._debugInfo), e7 = c5(e7, t7, n7, r7), Y = i7, e7) : null;
              case Dm:
                return n7.key === i7 ? l5(e7, t7, n7, r7) : null;
              case Lm:
                return i7 = ea(n7._debugInfo), n7 = Xi(n7), e7 = f5(e7, t7, n7, r7), Y = i7, e7;
            }
            if (Gm(n7) || ge2(n7)) return i7 === null ? (i7 = ea(n7._debugInfo), e7 = u5(e7, t7, n7, r7, null), Y = i7, e7) : null;
            if (typeof n7.then == `function`) return i7 = ea(n7._debugInfo), e7 = f5(e7, t7, ra(n7), r7), Y = i7, e7;
            if (n7.$$typeof === Mm) return f5(e7, t7, hi(e7, n7), r7);
            oa(e7, n7);
          }
          return typeof n7 == `function` && ca(e7, n7), typeof n7 == `symbol` && ua(e7, n7), null;
        }
        function m5(e7, t7, n7, r7, i7) {
          if (typeof r7 == `string` && r7 !== `` || typeof r7 == `number` || typeof r7 == `bigint`) return e7 = e7.get(n7) || null, s5(t7, e7, `` + r7, i7);
          if (typeof r7 == `object` && r7) {
            switch (r7.$$typeof) {
              case Em:
                return n7 = e7.get(r7.key === null ? n7 : r7.key) || null, e7 = ea(r7._debugInfo), t7 = c5(t7, n7, r7, i7), Y = e7, t7;
              case Dm:
                return e7 = e7.get(r7.key === null ? n7 : r7.key) || null, l5(t7, e7, r7, i7);
              case Lm:
                var a7 = ea(r7._debugInfo);
                return r7 = Xi(r7), t7 = m5(e7, t7, n7, r7, i7), Y = a7, t7;
            }
            if (Gm(r7) || ge2(r7)) return n7 = e7.get(n7) || null, e7 = ea(r7._debugInfo), t7 = u5(t7, n7, r7, i7, null), Y = e7, t7;
            if (typeof r7.then == `function`) return a7 = ea(r7._debugInfo), t7 = m5(e7, t7, n7, ra(r7), i7), Y = a7, t7;
            if (r7.$$typeof === Mm) return m5(e7, t7, n7, hi(t7, r7), i7);
            oa(t7, r7);
          }
          return typeof r7 == `function` && ca(t7, r7), typeof r7 == `symbol` && ua(t7, r7), null;
        }
        function h5(e7, t7, n7, r7) {
          if (typeof n7 != `object` || !n7) return r7;
          switch (n7.$$typeof) {
            case Em:
            case Dm:
              p2(e7, t7, n7);
              var i7 = n7.key;
              if (typeof i7 != `string`) break;
              if (r7 === null) {
                r7 = /* @__PURE__ */ new Set(), r7.add(i7);
                break;
              }
              if (!r7.has(i7)) {
                r7.add(i7);
                break;
              }
              T2(t7, function() {
                console.error("Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted \u2014 the behavior is unsupported and could change in a future version.", i7);
              });
              break;
            case Lm:
              n7 = Xi(n7), h5(e7, t7, n7, r7);
          }
          return r7;
        }
        function _5(i7, o7, s7, c7) {
          for (var l7 = null, u7 = null, p5 = null, g5 = o7, _7 = o7 = 0, v7 = null; g5 !== null && _7 < s7.length; _7++) {
            g5.index > _7 ? (v7 = g5, g5 = null) : v7 = g5.sibling;
            var y7 = f5(i7, g5, s7[_7], c7);
            if (y7 === null) {
              g5 === null && (g5 = v7);
              break;
            }
            l7 = h5(i7, y7, s7[_7], l7), e5 && g5 && y7.alternate === null && t5(i7, g5), o7 = a5(y7, o7, _7), p5 === null ? u7 = y7 : p5.sibling = y7, p5 = y7, g5 = v7;
          }
          if (_7 === s7.length) return n5(i7, g5), K && Hr(i7, _7), u7;
          if (g5 === null) {
            for (; _7 < s7.length; _7++) g5 = d5(i7, s7[_7], c7), g5 !== null && (l7 = h5(i7, g5, s7[_7], l7), o7 = a5(g5, o7, _7), p5 === null ? u7 = g5 : p5.sibling = g5, p5 = g5);
            return K && Hr(i7, _7), u7;
          }
          for (g5 = r5(g5); _7 < s7.length; _7++) v7 = m5(g5, i7, _7, s7[_7], c7), v7 !== null && (l7 = h5(i7, v7, s7[_7], l7), e5 && (y7 = v7.alternate, y7 !== null && g5.delete(y7.key === null ? _7 : y7.key)), o7 = a5(v7, o7, _7), p5 === null ? u7 = v7 : p5.sibling = v7, p5 = v7);
          return e5 && g5.forEach(function(e7) {
            return t5(i7, e7);
          }), K && Hr(i7, _7), u7;
        }
        function v5(i7, o7, s7, c7) {
          if (s7 == null) throw Error(`An iterable object provided no iterator.`);
          for (var l7 = null, u7 = null, p5 = o7, g5 = o7 = 0, _7 = null, v7 = null, y7 = s7.next(); p5 !== null && !y7.done; g5++, y7 = s7.next()) {
            p5.index > g5 ? (_7 = p5, p5 = null) : _7 = p5.sibling;
            var b5 = f5(i7, p5, y7.value, c7);
            if (b5 === null) {
              p5 === null && (p5 = _7);
              break;
            }
            v7 = h5(i7, b5, y7.value, v7), e5 && p5 && b5.alternate === null && t5(i7, p5), o7 = a5(b5, o7, g5), u7 === null ? l7 = b5 : u7.sibling = b5, u7 = b5, p5 = _7;
          }
          if (y7.done) return n5(i7, p5), K && Hr(i7, g5), l7;
          if (p5 === null) {
            for (; !y7.done; g5++, y7 = s7.next()) p5 = d5(i7, y7.value, c7), p5 !== null && (v7 = h5(i7, p5, y7.value, v7), o7 = a5(p5, o7, g5), u7 === null ? l7 = p5 : u7.sibling = p5, u7 = p5);
            return K && Hr(i7, g5), l7;
          }
          for (p5 = r5(p5); !y7.done; g5++, y7 = s7.next()) _7 = m5(p5, i7, g5, y7.value, c7), _7 !== null && (v7 = h5(i7, _7, y7.value, v7), e5 && (y7 = _7.alternate, y7 !== null && p5.delete(y7.key === null ? g5 : y7.key)), o7 = a5(_7, o7, g5), u7 === null ? l7 = _7 : u7.sibling = _7, u7 = _7);
          return e5 && p5.forEach(function(e7) {
            return t5(i7, e7);
          }), K && Hr(i7, g5), l7;
        }
        function y5(e7, r7, a7, s7) {
          if (typeof a7 == `object` && a7 && a7.type === Om && a7.key === null && a7.props.ref === void 0 && (na(a7, null, e7), a7 = a7.props.children), typeof a7 == `object` && a7) {
            switch (a7.$$typeof) {
              case Em:
                var c7 = ea(a7._debugInfo);
                e: {
                  for (var l7 = a7.key; r7 !== null; ) {
                    if (r7.key === l7) {
                      if (l7 = a7.type, l7 === Om) {
                        if (r7.tag === 7) {
                          n5(e7, r7.sibling), s7 = i5(r7, a7.props.children), ia(s7, a7), s7.return = e7, s7._debugOwner = a7._owner, s7._debugInfo = Y, na(a7, s7, e7), e7 = s7;
                          break e;
                        }
                      } else if (r7.elementType === l7 || Or(r7, a7) || typeof l7 == `object` && l7 && l7.$$typeof === Lm && Xi(l7) === r7.type) {
                        n5(e7, r7.sibling), s7 = i5(r7, a7.props), ia(s7, a7), s7.return = e7, s7._debugOwner = a7._owner, s7._debugInfo = Y, e7 = s7;
                        break e;
                      }
                      n5(e7, r7);
                      break;
                    }
                    t5(e7, r7), r7 = r7.sibling;
                  }
                  a7.type === Om ? (s7 = Lr(a7.props.children, e7.mode, s7, a7.key), ia(s7, a7), s7.return = e7, s7._debugOwner = e7, s7._debugTask = e7._debugTask, s7._debugInfo = Y, na(a7, s7, e7), e7 = s7) : (s7 = Ir(a7, e7.mode, s7), ia(s7, a7), s7.return = e7, s7._debugInfo = Y, e7 = s7);
                }
                return e7 = o5(e7), Y = c7, e7;
              case Dm:
                e: {
                  for (c7 = a7, a7 = c7.key; r7 !== null; ) {
                    if (r7.key === a7) {
                      if (r7.tag === 4 && r7.stateNode.containerInfo === c7.containerInfo && r7.stateNode.implementation === c7.implementation) {
                        n5(e7, r7.sibling), s7 = i5(r7, c7.children || []), s7.return = e7, e7 = s7;
                        break e;
                      }
                      n5(e7, r7);
                      break;
                    }
                    t5(e7, r7), r7 = r7.sibling;
                  }
                  s7 = Br(c7, e7.mode, s7), s7.return = e7, e7 = s7;
                }
                return o5(e7);
              case Lm:
                return c7 = ea(a7._debugInfo), a7 = Xi(a7), e7 = y5(e7, r7, a7, s7), Y = c7, e7;
            }
            if (Gm(a7)) return _5(e7, r7, a7, s7);
            if (ge2(a7)) {
              if (c7 = a7, a7 = ge2(c7), typeof a7 != `function`) throw Error(`An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.`);
              return l7 = a7.call(c7), l7 === c7 ? (e7.tag !== 0 || Object.prototype.toString.call(e7.type) !== `[object GeneratorFunction]` || Object.prototype.toString.call(l7) !== `[object Generator]`) && (ey || console.error("Using Iterators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. You can also use an Iterable that can iterate multiple times over the same items."), ey = true) : c7.entries !== a7 || $v || (console.error(`Using Maps as children is not supported. Use an array of keyed ReactElements instead.`), $v = true), v5(e7, r7, l7, s7);
            }
            if (typeof a7.then == `function`) return c7 = ea(a7._debugInfo), e7 = y5(e7, r7, ra(a7), s7), Y = c7, e7;
            if (a7.$$typeof === Mm) return y5(e7, r7, hi(e7, a7), s7);
            oa(e7, a7);
          }
          return typeof a7 == `string` && a7 !== `` || typeof a7 == `number` || typeof a7 == `bigint` ? (c7 = `` + a7, r7 !== null && r7.tag === 6 ? (n5(e7, r7.sibling), s7 = i5(r7, c7), s7.return = e7, e7 = s7) : (n5(e7, r7), s7 = Rr(c7, e7.mode, s7), s7.return = e7, s7._debugOwner = e7, s7._debugTask = e7._debugTask, s7._debugInfo = Y, e7 = s7), o5(e7)) : (typeof a7 == `function` && ca(e7, a7), typeof a7 == `symbol` && ua(e7, a7), n5(e7, r7));
        }
        return function(e7, t7, n7, r7) {
          var i7 = Y;
          Y = null;
          try {
            Qv = 0;
            var a7 = y5(e7, t7, n7, r7);
            return Zv = null, a7;
          } catch (t8) {
            if (t8 === Hv || t8 === Wv) throw t8;
            var o7 = g2(29, t8, null, e7.mode);
            o7.lanes = r7, o7.return = e7;
            var s7 = o7._debugInfo = Y;
            if (o7._debugOwner = e7._debugOwner, o7._debugTask = e7._debugTask, s7 != null) {
              for (var c7 = s7.length - 1; 0 <= c7; c7--) if (typeof s7[c7].stack == `string`) {
                o7._debugOwner = s7[c7], o7._debugTask = s7[c7].debugTask;
                break;
              }
            }
            return o7;
          } finally {
            Y = i7;
          }
        };
      }
      function fa(e5, t5) {
        var n5 = Gm(e5);
        return e5 = !n5 && typeof ge2(e5) == `function`, n5 || e5 ? (n5 = n5 ? `array` : `iterable`, console.error(`A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>`, n5, t5, n5), false) : true;
      }
      function pa(e5) {
        e5.updateQueue = { baseState: e5.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null };
      }
      function ma(e5, t5) {
        e5 = e5.updateQueue, t5.updateQueue === e5 && (t5.updateQueue = { baseState: e5.baseState, firstBaseUpdate: e5.firstBaseUpdate, lastBaseUpdate: e5.lastBaseUpdate, shared: e5.shared, callbacks: null });
      }
      function ha(e5) {
        return { lane: e5, tag: oy, payload: null, callback: null, next: null };
      }
      function ga(e5, t5, n5) {
        var r5 = e5.updateQueue;
        if (r5 === null) return null;
        if (r5 = r5.shared, fy === r5 && !dy) {
          var i5 = S2(e5);
          console.error(`An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback.

Please update the following component: %s`, i5), dy = true;
        }
        return (f4 & r4) === n4 ? (Sr(e5, r5, t5, n5), Er(e5)) : (i5 = r5.pending, i5 === null ? t5.next = t5 : (t5.next = i5.next, i5.next = t5), r5.pending = t5, t5 = Er(e5), Tr(e5, null, n5), t5);
      }
      function _a(e5, t5, n5) {
        if (t5 = t5.updateQueue, t5 !== null && (t5 = t5.shared, n5 & 4194048)) {
          var r5 = t5.lanes;
          r5 &= e5.pendingLanes, n5 |= r5, t5.lanes = n5, A2(e5, n5);
        }
      }
      function va(e5, t5) {
        var n5 = e5.updateQueue, r5 = e5.alternate;
        if (r5 !== null && (r5 = r5.updateQueue, n5 === r5)) {
          var i5 = null, a5 = null;
          if (n5 = n5.firstBaseUpdate, n5 !== null) {
            do {
              var o5 = { lane: n5.lane, tag: n5.tag, payload: n5.payload, callback: null, next: null };
              a5 === null ? i5 = a5 = o5 : a5 = a5.next = o5, n5 = n5.next;
            } while (n5 !== null);
            a5 === null ? i5 = a5 = t5 : a5 = a5.next = t5;
          } else i5 = a5 = t5;
          n5 = { baseState: r5.baseState, firstBaseUpdate: i5, lastBaseUpdate: a5, shared: r5.shared, callbacks: r5.callbacks }, e5.updateQueue = n5;
        } else e5 = n5.lastBaseUpdate, e5 === null ? n5.firstBaseUpdate = t5 : e5.next = t5, n5.lastBaseUpdate = t5;
      }
      function ya() {
        if (py) {
          var e5 = uv;
          if (e5 !== null) throw e5;
        }
      }
      function ba(e5, t5, n5, r5) {
        py = false;
        var i5 = e5.updateQueue;
        uy = false, fy = i5.shared;
        var a5 = i5.firstBaseUpdate, o5 = i5.lastBaseUpdate, s5 = i5.shared.pending;
        if (s5 !== null) {
          i5.shared.pending = null;
          var c5 = s5, l5 = c5.next;
          c5.next = null, o5 === null ? a5 = l5 : o5.next = l5, o5 = c5;
          var u5 = e5.alternate;
          u5 !== null && (u5 = u5.updateQueue, s5 = u5.lastBaseUpdate, s5 !== o5 && (s5 === null ? u5.firstBaseUpdate = l5 : s5.next = l5, u5.lastBaseUpdate = c5));
        }
        if (a5 !== null) {
          var d5 = i5.baseState;
          o5 = 0, u5 = l5 = c5 = null, s5 = a5;
          do {
            var f5 = s5.lane & -536870913, p5 = f5 !== s5.lane;
            if (p5 ? ($ & f5) === f5 : (r5 & f5) === f5) {
              f5 !== 0 && f5 === lv && (py = true), u5 !== null && (u5 = u5.next = { lane: 0, tag: s5.tag, payload: s5.payload, callback: null, next: null });
              e: {
                f5 = e5;
                var m5 = s5, h5 = t5, g5 = n5;
                switch (m5.tag) {
                  case sy:
                    if (m5 = m5.payload, typeof m5 == `function`) {
                      p0 = true;
                      var _5 = m5.call(g5, d5, h5);
                      if (f5.mode & V1) {
                        D2(true);
                        try {
                          m5.call(g5, d5, h5);
                        } finally {
                          D2(false);
                        }
                      }
                      p0 = false, d5 = _5;
                      break e;
                    }
                    d5 = m5;
                    break e;
                  case ly:
                    f5.flags = f5.flags & -65537 | 128;
                  case oy:
                    if (_5 = m5.payload, typeof _5 == `function`) {
                      if (p0 = true, m5 = _5.call(g5, d5, h5), f5.mode & V1) {
                        D2(true);
                        try {
                          _5.call(g5, d5, h5);
                        } finally {
                          D2(false);
                        }
                      }
                      p0 = false;
                    } else m5 = _5;
                    if (m5 == null) break e;
                    d5 = B({}, d5, m5);
                    break e;
                  case cy:
                    uy = true;
                }
              }
              f5 = s5.callback, f5 !== null && (e5.flags |= 64, p5 && (e5.flags |= 8192), p5 = i5.callbacks, p5 === null ? i5.callbacks = [f5] : p5.push(f5));
            } else p5 = { lane: f5, tag: s5.tag, payload: s5.payload, callback: s5.callback, next: null }, u5 === null ? (l5 = u5 = p5, c5 = d5) : u5 = u5.next = p5, o5 |= f5;
            if (s5 = s5.next, s5 === null) {
              if (s5 = i5.shared.pending, s5 === null) break;
              p5 = s5, s5 = p5.next, p5.next = null, i5.lastBaseUpdate = p5, i5.shared.pending = null;
            }
          } while (1);
          u5 === null && (c5 = d5), i5.baseState = c5, i5.firstBaseUpdate = l5, i5.lastBaseUpdate = u5, a5 === null && (i5.shared.lanes = 0), j4 |= o5, e5.lanes = o5, e5.memoizedState = d5;
        }
        fy = null;
      }
      function xa(e5, t5) {
        if (typeof e5 != `function`) throw Error(`Invalid argument passed as callback. Expected a function. Instead received: ` + e5);
        e5.call(t5);
      }
      function Sa(e5, t5) {
        var n5 = e5.shared.hiddenCallbacks;
        if (n5 !== null) for (e5.shared.hiddenCallbacks = null, e5 = 0; e5 < n5.length; e5++) xa(n5[e5], t5);
      }
      function Ca(e5, t5) {
        var n5 = e5.callbacks;
        if (n5 !== null) for (e5.callbacks = null, e5 = 0; e5 < n5.length; e5++) xa(n5[e5], t5);
      }
      function wa(e5, t5) {
        var n5 = k4;
        be2(hy, n5, e5), be2(my, t5, e5), k4 = n5 | t5.baseLanes;
      }
      function Ta(e5) {
        be2(hy, k4, e5), be2(my, my.current, e5);
      }
      function Ea(e5) {
        k4 = hy.current, C2(my, e5), C2(hy, e5);
      }
      function Da(e5) {
        var t5 = e5.alternate;
        be2(by, by.current & vy, e5), be2(gy, e5, e5), _y === null && (t5 === null || my.current !== null || t5.memoizedState !== null) && (_y = e5);
      }
      function Oa(e5) {
        be2(by, by.current, e5), be2(gy, e5, e5), _y === null && (_y = e5);
      }
      function ka(e5) {
        e5.tag === 22 ? (be2(by, by.current, e5), be2(gy, e5, e5), _y === null && (_y = e5)) : Aa(e5);
      }
      function Aa(e5) {
        be2(by, by.current, e5), be2(gy, gy.current, e5);
      }
      function ja(e5) {
        C2(gy, e5), _y === e5 && (_y = null), C2(by, e5);
      }
      function Ma(e5, t5) {
        be2(gy, gy.current, e5), be2(by, t5, e5);
      }
      function Na(e5) {
        C2(by, e5), C2(gy, e5), _y === e5 && (_y = null);
      }
      function Pa(e5) {
        for (var t5 = e5; t5 !== null; ) {
          if (t5.tag === 13) {
            var n5 = t5.memoizedState;
            if (n5 !== null && (n5 = n5.dehydrated, n5 === null || ep(n5) || tp(n5))) return t5;
          } else if (t5.tag === 19 && t5.memoizedProps.revealOrder !== `independent`) {
            if (t5.flags & 128) return t5;
          } else if (t5.child !== null) {
            t5.child.return = t5, t5 = t5.child;
            continue;
          }
          if (t5 === e5) break;
          for (; t5.sibling === null; ) {
            if (t5.return === null || t5.return === e5) return null;
            t5 = t5.return;
          }
          t5.sibling.return = t5.return, t5 = t5.sibling;
        }
        return null;
      }
      function L() {
        var e5 = Z;
        Hy === null ? Hy = [e5] : Hy.push(e5);
      }
      function R() {
        var e5 = Z;
        if (Hy !== null && (Uy++, Hy[Uy] !== e5)) {
          var t5 = S2(X);
          if (!Dy.has(t5) && (Dy.add(t5), Hy !== null)) {
            for (var n5 = ``, r5 = 0; r5 <= Uy; r5++) {
              var i5 = Hy[r5], a5 = r5 === Uy ? e5 : i5;
              for (i5 = r5 + 1 + `. ` + i5; 30 > i5.length; ) i5 += ` `;
              i5 += a5 + `
`, n5 += i5;
            }
            console.error(`React has detected a change in the order of Hooks called by %s. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://react.dev/link/rules-of-hooks

   Previous render            Next render
   ------------------------------------------------------
%s   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
`, t5, n5);
          }
        }
      }
      function Fa(e5) {
        e5 == null || Gm(e5) || console.error("%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.", Z, typeof e5);
      }
      function Ia() {
        var e5 = S2(X);
        Ay.has(e5) || (Ay.add(e5), console.error(`ReactDOM.useFormState has been renamed to React.useActionState. Please update %s to use React.useActionState.`, e5));
      }
      function La() {
        throw Error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`);
      }
      function Ra(e5, t5) {
        if (Wy) return false;
        if (t5 === null) return console.error(`%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.`, Z), false;
        e5.length !== t5.length && console.error(`The final argument passed to %s changed size between renders. The order and size of this array must remain constant.

Previous: %s
Incoming: %s`, Z, `[` + t5.join(`, `) + `]`, `[` + e5.join(`, `) + `]`);
        for (var n5 = 0; n5 < t5.length && n5 < e5.length; n5++) if (!G_(e5[n5], t5[n5])) return false;
        return true;
      }
      function za(e5, t5, n5, r5, i5, a5) {
        jy = a5, X = t5, Hy = e5 === null ? null : e5._debugHookTypes, Uy = -1, Wy = e5 !== null && e5.type !== t5.type, (Object.prototype.toString.call(n5) === `[object AsyncFunction]` || Object.prototype.toString.call(n5) === `[object AsyncGeneratorFunction]`) && (a5 = S2(X), ky.has(a5) || (ky.add(a5), console.error("%s is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.", a5 === null ? `An unknown Component` : `<` + a5 + `>`))), t5.memoizedState = null, t5.updateQueue = null, t5.lanes = 0, V.H = e5 !== null && e5.memoizedState !== null ? Jy : Hy === null ? Ky : qy, Iy = a5 = (t5.mode & V1) !== W;
        var o5 = Tv(n5, r5, i5);
        if (Iy = false, Fy && (o5 = Va(t5, n5, r5, i5)), a5) {
          D2(true);
          try {
            o5 = Va(t5, n5, r5, i5);
          } finally {
            D2(false);
          }
        }
        return Ba(e5, t5), o5;
      }
      function Ba(e5, t5) {
        t5._debugHookTypes = Hy, t5.dependencies === null ? zy !== null && (t5.dependencies = { lanes: 0, firstContext: null, _debugThenableState: zy }) : t5.dependencies._debugThenableState = zy;
        var n5 = zy;
        if (Kv !== null && $i(Kv, t5) && (n5 !== null || qv === null || Jv || (Jv = true, console.error(qv)), qv = Kv = null), V.H = Gy, n5 = My !== null && My.next !== null, jy = 0, Hy = Z = Ny = My = X = null, Uy = -1, e5 !== null && (e5.flags & 1206910976) != (t5.flags & 1206910976) && console.error(`Internal React error: Expected static flag was missing. Please notify the React team.`), Py = false, Ry = 0, zy = null, n5) throw Error(`Rendered fewer hooks than expected. This may be caused by an accidental early return statement.`);
        e5 === null || m2 || (e5 = e5.dependencies, e5 !== null && fi(e5) && (m2 = true)), Xv ? (Xv = false, e5 = true) : e5 = false, e5 && (t5 = S2(t5) || `Unknown`, Oy.has(t5) || ky.has(t5) || (Oy.add(t5), console.error("`use` was called from inside a try/catch block. This is not allowed and can lead to unexpected behavior. To handle errors triggered by `use`, wrap your component in a error boundary.")));
      }
      function Va(e5, t5, n5, r5) {
        X = e5;
        var i5 = 0;
        do {
          if (Fy && (zy = null), Ry = 0, Fy = false, i5 >= Vy) throw Error(`Too many re-renders. React limits the number of renders to prevent an infinite loop.`);
          if (i5 += 1, Wy = false, Ny = My = null, e5.updateQueue != null) {
            var a5 = e5.updateQueue;
            a5.lastEffect = null, a5.events = null, a5.stores = null, a5.memoCache != null && (a5.memoCache.index = 0);
          }
          Uy = -1, V.H = Yy, a5 = Tv(t5, n5, r5);
        } while (Fy);
        return a5;
      }
      function Ha() {
        var e5 = V.H, t5 = e5.useState()[0];
        return t5 = typeof t5.then == `function` ? Ya(t5) : t5, e5 = e5.useState()[0], (My === null ? null : My.memoizedState) !== e5 && (X.flags |= 1024), t5;
      }
      function Ua() {
        var e5 = Ly !== 0;
        return Ly = 0, e5;
      }
      function Wa(e5, t5, n5) {
        t5.updateQueue = e5.updateQueue, t5.flags = (t5.mode & H1) === W ? t5.flags & -2053 : t5.flags & -805308421, e5.lanes &= ~n5;
      }
      function Ga(e5) {
        if (Py) {
          for (e5 = e5.memoizedState; e5 !== null; ) {
            var t5 = e5.queue;
            t5 !== null && (t5.pending = null), e5 = e5.next;
          }
          Py = false;
        }
        jy = 0, Hy = Ny = My = X = null, Uy = -1, Z = null, Fy = false, Ry = Ly = 0, zy = null;
      }
      function Ka() {
        var e5 = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        return Ny === null ? X.memoizedState = Ny = e5 : Ny = Ny.next = e5, Ny;
      }
      function qa() {
        if (My === null) {
          var e5 = X.alternate;
          e5 = e5 === null ? null : e5.memoizedState;
        } else e5 = My.next;
        var t5 = Ny === null ? X.memoizedState : Ny.next;
        if (t5 !== null) Ny = t5, My = e5;
        else {
          if (e5 === null) throw X.alternate === null ? Error(`Update hook called on initial render. This is likely a bug in React. Please file an issue.`) : Error(`Rendered more hooks than during the previous render.`);
          My = e5, e5 = { memoizedState: My.memoizedState, baseState: My.baseState, baseQueue: My.baseQueue, queue: My.queue, next: null }, Ny === null ? X.memoizedState = Ny = e5 : Ny = Ny.next = e5;
        }
        return Ny;
      }
      function Ja() {
        return { lastEffect: null, events: null, stores: null, memoCache: null };
      }
      function Ya(e5) {
        var t5 = Ry;
        return Ry += 1, zy === null && (zy = qi()), e5 = Yi(zy, e5, t5, X), t5 = X, (Ny === null ? t5.memoizedState : Ny.next) === null && (t5 = t5.alternate, V.H = t5 !== null && t5.memoizedState !== null ? Jy : Ky), e5;
      }
      function Xa(e5) {
        if (typeof e5 == `object` && e5) {
          if (typeof e5.then == `function`) return Ya(e5);
          if (e5.$$typeof === Hm) return;
          if (e5.$$typeof === Mm) return mi(e5);
        }
        throw Error(`An unsupported type was passed to use(): ` + String(e5));
      }
      function Za(e5) {
        var t5 = null, n5 = X.updateQueue;
        if (n5 !== null && (t5 = n5.memoCache), t5 == null) {
          var r5 = X.alternate;
          r5 !== null && (r5 = r5.updateQueue, r5 !== null && (r5 = r5.memoCache, r5 != null && (t5 = { data: r5.data.map(function(e7) {
            return e7.slice();
          }), index: 0 })));
        }
        if (t5 ??= { data: [], index: 0 }, n5 === null && (n5 = Ja(), X.updateQueue = n5), n5.memoCache = t5, n5 = t5.data[t5.index], n5 === void 0 || Wy) for (n5 = t5.data[t5.index] = Array(e5), r5 = 0; r5 < e5; r5++) n5[r5] = Bm;
        else n5.length !== e5 && console.error(`Expected a constant size argument for each invocation of useMemoCache. The previous cache was allocated with size %s but size %s was requested.`, n5.length, e5);
        return t5.index++, n5;
      }
      function Qa(e5, t5) {
        return typeof t5 == `function` ? t5(e5) : t5;
      }
      function $a(e5, t5, n5) {
        var r5 = Ka();
        if (n5 !== void 0) {
          var i5 = n5(t5);
          if (Iy) {
            D2(true);
            try {
              n5(t5);
            } finally {
              D2(false);
            }
          }
        } else i5 = t5;
        return r5.memoizedState = r5.baseState = i5, e5 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: e5, lastRenderedState: i5 }, r5.queue = e5, e5 = e5.dispatch = cs.bind(null, X, e5), [r5.memoizedState, e5];
      }
      function eo(e5) {
        return to(qa(), My, e5);
      }
      function to(e5, t5, n5) {
        var r5 = e5.queue;
        if (r5 === null) throw Error(`Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)`);
        r5.lastRenderedReducer = n5;
        var i5 = e5.baseQueue, a5 = r5.pending;
        if (a5 !== null) {
          if (i5 !== null) {
            var o5 = i5.next;
            i5.next = a5.next, a5.next = o5;
          }
          t5.baseQueue !== i5 && console.error(`Internal error: Expected work-in-progress queue to be a clone. This is a bug in React.`), t5.baseQueue = i5 = a5, r5.pending = null;
        }
        if (a5 = e5.baseState, i5 === null) e5.memoizedState = a5;
        else {
          t5 = i5.next;
          var s5 = o5 = null, c5 = null, l5 = t5, u5 = false;
          do {
            var d5 = l5.lane & -536870913;
            if (d5 === l5.lane ? (jy & d5) === d5 : ($ & d5) === d5) {
              var f5 = l5.revertLane;
              if (f5 === 0) c5 !== null && (c5 = c5.next = { lane: 0, revertLane: 0, gesture: null, action: l5.action, hasEagerState: l5.hasEagerState, eagerState: l5.eagerState, next: null }), d5 === lv && (u5 = true);
              else if ((jy & f5) === f5) {
                l5 = l5.next, f5 === lv && (u5 = true);
                continue;
              } else d5 = { lane: 0, revertLane: l5.revertLane, gesture: null, action: l5.action, hasEagerState: l5.hasEagerState, eagerState: l5.eagerState, next: null }, c5 === null ? (s5 = c5 = d5, o5 = a5) : c5 = c5.next = d5, X.lanes |= f5, j4 |= f5;
              d5 = l5.action, Iy && n5(a5, d5), a5 = l5.hasEagerState ? l5.eagerState : n5(a5, d5);
            } else f5 = { lane: d5, revertLane: l5.revertLane, gesture: l5.gesture, action: l5.action, hasEagerState: l5.hasEagerState, eagerState: l5.eagerState, next: null }, c5 === null ? (s5 = c5 = f5, o5 = a5) : c5 = c5.next = f5, X.lanes |= d5, j4 |= d5;
            l5 = l5.next;
          } while (l5 !== null && l5 !== t5);
          if (c5 === null ? o5 = a5 : c5.next = s5, !G_(a5, e5.memoizedState) && (m2 = true, u5 && (n5 = uv, n5 !== null))) throw n5;
          e5.memoizedState = a5, e5.baseState = o5, e5.baseQueue = c5, r5.lastRenderedState = a5;
        }
        return i5 === null && (r5.lanes = 0), [e5.memoizedState, r5.dispatch];
      }
      function no(e5) {
        var t5 = qa(), n5 = t5.queue;
        if (n5 === null) throw Error(`Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)`);
        n5.lastRenderedReducer = e5;
        var r5 = n5.dispatch, i5 = n5.pending, a5 = t5.memoizedState;
        if (i5 !== null) {
          n5.pending = null;
          var o5 = i5 = i5.next;
          do
            a5 = e5(a5, o5.action), o5 = o5.next;
          while (o5 !== i5);
          G_(a5, t5.memoizedState) || (m2 = true), t5.memoizedState = a5, t5.baseQueue === null && (t5.baseState = a5), n5.lastRenderedState = a5;
        }
        return [a5, r5];
      }
      function ro(e5, t5, n5) {
        var r5 = X, i5 = Ka();
        if (K) {
          if (n5 === void 0) throw Error(`Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.`);
          var a5 = n5();
          Ey || a5 === n5() || (console.error(`The result of getServerSnapshot should be cached to avoid an infinite loop`), Ey = true);
        } else {
          if (a5 = t5(), Ey || (n5 = t5(), G_(a5, n5) || (console.error(`The result of getSnapshot should be cached to avoid an infinite loop`), Ey = true)), p4 === null) throw Error(`Expected a work-in-progress root. This is a bug in React. Please file an issue.`);
          $ & 127 || ao(r5, t5, a5);
        }
        return i5.memoizedState = a5, n5 = { value: a5, getSnapshot: t5 }, i5.queue = n5, No(so.bind(null, r5, n5, e5), [e5]), r5.flags |= 2048, ko(Sy | Ty, { destroy: void 0 }, oo.bind(null, r5, n5, a5, t5), null), a5;
      }
      function io(e5, t5, n5) {
        var r5 = X, i5 = qa(), a5 = K;
        if (a5) {
          if (n5 === void 0) throw Error(`Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.`);
          n5 = n5();
        } else if (n5 = t5(), !Ey) {
          var o5 = t5();
          G_(n5, o5) || (console.error(`The result of getSnapshot should be cached to avoid an infinite loop`), Ey = true);
        }
        if ((o5 = !G_((My || i5).memoizedState, n5)) && (i5.memoizedState = n5, m2 = true), i5 = i5.queue, Mo(2048, Ty, so.bind(null, r5, i5, e5), [e5]), e5 = i5.getSnapshot !== t5 || o5 || Ny !== null && (Ny.memoizedState.tag & Sy) !== xy, ko(e5 ? Sy | Ty : Ty, { destroy: void 0 }, oo.bind(null, r5, i5, n5, t5), null), e5) {
          if (r5.flags |= 2048, p4 === null) throw Error(`Expected a work-in-progress root. This is a bug in React. Please file an issue.`);
          a5 || jy & 127 || ao(r5, t5, n5);
        }
        return n5;
      }
      function ao(e5, t5, n5) {
        e5.flags |= 16384, e5 = { getSnapshot: t5, value: n5 }, t5 = X.updateQueue, t5 === null ? (t5 = Ja(), X.updateQueue = t5, t5.stores = [e5]) : (n5 = t5.stores, n5 === null ? t5.stores = [e5] : n5.push(e5));
      }
      function oo(e5, t5, n5, r5) {
        t5.value = n5, t5.getSnapshot = r5, co(t5) && lo(e5);
      }
      function so(e5, t5, n5) {
        return n5(function() {
          co(t5) && (Si(2, `updateSyncExternalStore()`, e5), lo(e5));
        });
      }
      function co(e5) {
        var t5 = e5.getSnapshot;
        e5 = e5.value;
        try {
          var n5 = t5();
          return !G_(e5, n5);
        } catch {
          return true;
        }
      }
      function lo(e5) {
        var t5 = wr(e5, 2);
        t5 !== null && eu(t5, e5, 2);
      }
      function uo(e5) {
        var t5 = Ka();
        if (typeof e5 == `function`) {
          var n5 = e5;
          if (e5 = n5(), Iy) {
            D2(true);
            try {
              n5();
            } finally {
              D2(false);
            }
          }
        }
        return t5.memoizedState = t5.baseState = e5, t5.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Qa, lastRenderedState: e5 }, t5;
      }
      function fo(e5) {
        e5 = uo(e5);
        var t5 = e5.queue, n5 = ls.bind(null, X, t5);
        return t5.dispatch = n5, [e5.memoizedState, n5];
      }
      function po(e5) {
        var t5 = Ka();
        t5.memoizedState = t5.baseState = e5;
        var n5 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
        return t5.queue = n5, t5 = ds.bind(null, X, true, n5), n5.dispatch = t5, [e5, t5];
      }
      function mo(e5, t5) {
        return ho(qa(), My, e5, t5);
      }
      function ho(e5, t5, n5, r5) {
        return e5.baseState = n5, to(e5, My, typeof r5 == `function` ? r5 : Qa);
      }
      function go(e5, t5) {
        var n5 = qa();
        return My === null ? (n5.baseState = e5, [e5, n5.queue.dispatch]) : ho(n5, My, e5, t5);
      }
      function _o(e5, t5, n5, r5, i5) {
        if (fs(e5)) throw Error(`Cannot update action state while rendering.`);
        if (e5 = t5.action, e5 !== null) {
          var a5 = { payload: i5, action: e5, next: null, isTransition: true, status: `pending`, value: null, reason: null, listeners: [], then: function(e7) {
            a5.listeners.push(e7);
          } };
          V.T === null ? a5.isTransition = false : n5(true), r5(a5), n5 = t5.pending, n5 === null ? (a5.next = t5.pending = a5, vo(t5, a5)) : (a5.next = n5.next, t5.pending = n5.next = a5);
        }
      }
      function vo(e5, t5) {
        var n5 = t5.action, r5 = t5.payload, i5 = e5.state;
        if (t5.isTransition) {
          var a5 = V.T, o5 = {};
          o5.types = a5 === null ? null : a5.types, o5._updatedFibers = /* @__PURE__ */ new Set(), V.T = o5;
          try {
            var s5 = n5(i5, r5), c5 = V.S;
            c5 !== null && c5(o5, s5), yo(e5, t5, s5);
          } catch (n7) {
            xo(e5, t5, n7);
          } finally {
            a5 !== null && o5.types !== null && (a5.types !== null && a5.types !== o5.types && console.error(`We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React.`), a5.types = o5.types), V.T = a5, a5 === null && o5._updatedFibers && (e5 = o5._updatedFibers.size, o5._updatedFibers.clear(), 10 < e5 && console.warn(`Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.`));
          }
        } else try {
          o5 = n5(i5, r5), yo(e5, t5, o5);
        } catch (n7) {
          xo(e5, t5, n7);
        }
      }
      function yo(e5, t5, n5) {
        typeof n5 == `object` && n5 && typeof n5.then == `function` ? (V.asyncTransitions++, n5.then(Xo, Xo), n5.then(function(n7) {
          bo(e5, t5, n7);
        }, function(n7) {
          return xo(e5, t5, n7);
        }), t5.isTransition || console.error("An async function with useActionState was called outside of a transition. This is likely not what you intended (for example, isPending will not update correctly). Either call the returned function inside startTransition, or pass it to an `action` or `formAction` prop.")) : bo(e5, t5, n5);
      }
      function bo(e5, t5, n5) {
        t5.status = `fulfilled`, t5.value = n5, So(t5), e5.state = n5, t5 = e5.pending, t5 !== null && (n5 = t5.next, n5 === t5 ? e5.pending = null : (n5 = n5.next, t5.next = n5, vo(e5, n5)));
      }
      function xo(e5, t5, n5) {
        var r5 = e5.pending;
        if (e5.pending = null, r5 !== null) {
          r5 = r5.next;
          do
            t5.status = `rejected`, t5.reason = n5, So(t5), t5 = t5.next;
          while (t5 !== r5);
        }
        e5.action = null;
      }
      function So(e5) {
        e5 = e5.listeners;
        for (var t5 = 0; t5 < e5.length; t5++) (0, e5[t5])();
      }
      function Co(e5, t5) {
        return t5;
      }
      function wo(e5, t5) {
        if (K) {
          var n5 = p4.formState;
          if (n5 !== null) {
            e: {
              var r5 = X;
              if (K) {
                if (n0) {
                  t: {
                    for (var i5 = n0, a5 = o0; i5.nodeType !== 8; ) if (!a5 || (i5 = rp(i5.nextSibling), i5 === null)) {
                      i5 = null;
                      break t;
                    }
                    a5 = i5.data, i5 = a5 === p6 || a5 === m6 ? i5 : null;
                  }
                  if (i5) {
                    n0 = rp(i5.nextSibling), r5 = i5.data === p6;
                    break e;
                  }
                }
                Qr(r5);
              }
              r5 = false;
            }
            r5 && (t5 = n5[0]);
          }
        }
        return n5 = Ka(), n5.memoizedState = n5.baseState = t5, r5 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Co, lastRenderedState: t5 }, n5.queue = r5, n5 = ls.bind(null, X, r5), r5.dispatch = n5, r5 = uo(false), a5 = ds.bind(null, X, false, r5.queue), r5 = Ka(), i5 = { state: t5, dispatch: null, action: e5, pending: null }, r5.queue = i5, n5 = _o.bind(null, X, i5, a5, n5), i5.dispatch = n5, r5.memoizedState = e5, [t5, n5, false];
      }
      function To(e5) {
        return Eo(qa(), My, e5);
      }
      function Eo(e5, t5, n5) {
        if (t5 = to(e5, t5, Co)[0], e5 = eo(Qa)[0], typeof t5 == `object` && t5 && typeof t5.then == `function`) try {
          var r5 = Ya(t5);
        } catch (e7) {
          throw e7 === Hv ? Wv : e7;
        }
        else r5 = t5;
        t5 = qa();
        var i5 = t5.queue, a5 = i5.dispatch;
        return n5 !== t5.memoizedState && (X.flags |= 2048, ko(Sy | Ty, { destroy: void 0 }, Do.bind(null, i5, n5), null)), [r5, a5, e5];
      }
      function Do(e5, t5) {
        e5.action = t5;
      }
      function Oo(e5) {
        var t5 = qa(), n5 = My;
        if (n5 !== null) return Eo(t5, n5, e5);
        qa(), t5 = t5.memoizedState, n5 = qa();
        var r5 = n5.queue.dispatch;
        return n5.memoizedState = e5, [t5, r5, false];
      }
      function ko(e5, t5, n5, r5) {
        return e5 = { tag: e5, create: n5, deps: r5, inst: t5, next: null }, t5 = X.updateQueue, t5 === null && (t5 = Ja(), X.updateQueue = t5), n5 = t5.lastEffect, n5 === null ? t5.lastEffect = e5.next = e5 : (r5 = n5.next, n5.next = e5, e5.next = r5, t5.lastEffect = e5), e5;
      }
      function Ao(e5) {
        var t5 = Ka();
        return e5 = { current: e5 }, t5.memoizedState = e5;
      }
      function jo(e5, t5, n5, r5) {
        var i5 = Ka();
        X.flags |= e5, i5.memoizedState = ko(Sy | t5, { destroy: void 0 }, n5, r5 === void 0 ? null : r5);
      }
      function Mo(e5, t5, n5, r5) {
        var i5 = qa();
        r5 = r5 === void 0 ? null : r5;
        var a5 = i5.memoizedState.inst;
        My !== null && r5 !== null && Ra(r5, My.memoizedState.deps) ? i5.memoizedState = ko(t5, a5, n5, r5) : (X.flags |= e5, i5.memoizedState = ko(Sy | t5, a5, n5, r5));
      }
      function No(e5, t5) {
        (X.mode & H1) === W ? jo(8390656, Ty, e5, t5) : jo(545261568, Ty, e5, t5);
      }
      function Po(e5) {
        X.flags |= 4;
        var t5 = X.updateQueue;
        if (t5 === null) t5 = Ja(), X.updateQueue = t5, t5.events = [e5];
        else {
          var n5 = t5.events;
          n5 === null ? t5.events = [e5] : n5.push(e5);
        }
      }
      function Fo(e5) {
        var t5 = Ka(), n5 = { impl: e5 };
        return t5.memoizedState = n5, function() {
          if ((f4 & r4) !== n4) throw Error(`A function wrapped in useEffectEvent can't be called during rendering.`);
          return n5.impl.apply(void 0, arguments);
        };
      }
      function Io(e5) {
        var t5 = qa().memoizedState;
        return Po({ ref: t5, nextImpl: e5 }), function() {
          if ((f4 & r4) !== n4) throw Error(`A function wrapped in useEffectEvent can't be called during rendering.`);
          return t5.impl.apply(void 0, arguments);
        };
      }
      function Lo(e5, t5) {
        var n5 = 4194308;
        return (X.mode & H1) !== W && (n5 |= 268435456), jo(n5, wy, e5, t5);
      }
      function Ro(e5, t5) {
        if (typeof t5 == `function`) {
          e5 = e5();
          var n5 = t5(e5);
          return function() {
            typeof n5 == `function` ? n5() : t5(null);
          };
        }
        if (t5 != null) return t5.hasOwnProperty(`current`) || console.error(`Expected useImperativeHandle() first argument to either be a ref callback or React.createRef() object. Instead received: %s.`, `an object with keys {` + Object.keys(t5).join(`, `) + `}`), e5 = e5(), t5.current = e5, function() {
          t5.current = null;
        };
      }
      function zo(e5, t5, n5) {
        typeof t5 != `function` && console.error(`Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.`, t5 === null ? `null` : typeof t5), n5 = n5 == null ? null : n5.concat([e5]);
        var r5 = 4194308;
        (X.mode & H1) !== W && (r5 |= 268435456), jo(r5, wy, Ro.bind(null, t5, e5), n5);
      }
      function Bo(e5, t5, n5) {
        typeof t5 != `function` && console.error(`Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.`, t5 === null ? `null` : typeof t5), n5 = n5 == null ? null : n5.concat([e5]), Mo(4, wy, Ro.bind(null, t5, e5), n5);
      }
      function Vo(e5, t5) {
        return Ka().memoizedState = [e5, t5 === void 0 ? null : t5], e5;
      }
      function Ho(e5, t5) {
        var n5 = qa();
        t5 = t5 === void 0 ? null : t5;
        var r5 = n5.memoizedState;
        return t5 !== null && Ra(t5, r5[1]) ? r5[0] : (n5.memoizedState = [e5, t5], e5);
      }
      function Uo(e5, t5) {
        var n5 = Ka();
        t5 = t5 === void 0 ? null : t5;
        var r5 = e5();
        if (Iy) {
          D2(true);
          try {
            e5();
          } finally {
            D2(false);
          }
        }
        return n5.memoizedState = [r5, t5], r5;
      }
      function Wo(e5, t5) {
        var n5 = qa();
        t5 = t5 === void 0 ? null : t5;
        var r5 = n5.memoizedState;
        if (t5 !== null && Ra(t5, r5[1])) return r5[0];
        if (r5 = e5(), Iy) {
          D2(true);
          try {
            e5();
          } finally {
            D2(false);
          }
        }
        return n5.memoizedState = [r5, t5], r5;
      }
      function Go(e5, t5) {
        return Jo(Ka(), e5, t5);
      }
      function Ko(e5, t5) {
        return Yo(qa(), My.memoizedState, e5, t5);
      }
      function qo(e5, t5) {
        var n5 = qa();
        return My === null ? Jo(n5, e5, t5) : Yo(n5, My.memoizedState, e5, t5);
      }
      function Jo(e5, t5, n5) {
        return n5 === void 0 || jy & 1073741824 && !($ & 261930) ? e5.memoizedState = t5 : (e5.memoizedState = n5, e5 = Ql(), X.lanes |= e5, j4 |= e5, n5);
      }
      function Yo(e5, t5, n5, r5) {
        return G_(n5, t5) ? n5 : my.current === null ? !(jy & 106) || jy & 1073741824 && !($ & 261930) ? (m2 = true, e5.memoizedState = n5) : (e5 = Ql(), X.lanes |= e5, j4 |= e5, t5) : (e5 = Jo(e5, n5, r5), G_(e5, t5) || (m2 = true), e5);
      }
      function Xo() {
        V.asyncTransitions--;
      }
      function Zo(e5, t5, n5, r5, i5) {
        var a5 = Km.p;
        Km.p = a5 !== 0 && a5 < Bh ? a5 : Bh;
        var o5 = V.T, s5 = {};
        s5.types = o5 === null ? null : o5.types, s5._updatedFibers = /* @__PURE__ */ new Set(), V.T = s5, ds(e5, false, t5, n5);
        try {
          var c5 = i5(), l5 = V.S;
          if (l5 !== null && l5(s5, c5), typeof c5 == `object` && c5 && typeof c5.then == `function`) {
            V.asyncTransitions++, c5.then(Xo, Xo);
            var u5 = Ui(c5, r5);
            us(e5, t5, u5, Zl(e5));
          } else us(e5, t5, r5, Zl(e5));
        } catch (n7) {
          us(e5, t5, { then: function() {
          }, status: `rejected`, reason: n7 }, Zl(e5));
        } finally {
          Km.p = a5, o5 !== null && s5.types !== null && (o5.types !== null && o5.types !== s5.types && console.error(`We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React.`), o5.types = s5.types), V.T = o5, o5 === null && s5._updatedFibers && (e5 = s5._updatedFibers.size, s5._updatedFibers.clear(), 10 < e5 && console.warn(`Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.`));
        }
      }
      function Qo(e5, t5, n5, r5) {
        if (e5.tag !== 5) throw Error(`Expected the form instance to be a HostComponent. This is a bug in React.`);
        var i5 = $o(e5).queue;
        Ci(e5), Zo(e5, i5, t5, Q6, n5 === null ? d2 : function() {
          return es(e5), n5(r5);
        });
      }
      function $o(e5) {
        var t5 = e5.memoizedState;
        if (t5 !== null) return t5;
        t5 = { memoizedState: Q6, baseState: Q6, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Qa, lastRenderedState: Q6 }, next: null };
        var n5 = {};
        return t5.next = { memoizedState: n5, baseState: n5, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Qa, lastRenderedState: n5 }, next: null }, e5.memoizedState = t5, e5 = e5.alternate, e5 !== null && (e5.memoizedState = t5), t5;
      }
      function es(e5) {
        V.T === null && console.error(`requestFormReset was called outside a transition or action. To fix, move to an action, or wrap with startTransition.`);
        var t5 = $o(e5);
        t5.next === null && (t5 = e5.alternate.memoizedState), us(e5, t5.next.queue, {}, Zl(e5));
      }
      function ts() {
        var e5 = uo(false);
        return e5 = Zo.bind(null, X, e5.queue, true, false), Ka().memoizedState = e5, [false, e5];
      }
      function ns() {
        var e5 = eo(Qa)[0], t5 = qa().memoizedState;
        return [typeof e5 == `boolean` ? e5 : Ya(e5), t5];
      }
      function rs() {
        var e5 = no(Qa)[0], t5 = qa().memoizedState;
        return [typeof e5 == `boolean` ? e5 : Ya(e5), t5];
      }
      function is() {
        return mi($6);
      }
      function as() {
        var e5 = Ka(), t5 = p4.identifierPrefix;
        if (K) {
          var n5 = e0, r5 = $1;
          n5 = (r5 & ~(1 << 32 - Nh(r5) - 1)).toString(32) + n5, t5 = `_` + t5 + `R_` + n5, n5 = Ly++, 0 < n5 && (t5 += `H` + n5.toString(32)), t5 += `_`;
        } else n5 = By++, t5 = `_` + t5 + `r_` + n5.toString(32) + `_`;
        return e5.memoizedState = t5;
      }
      function os() {
        return Ka().memoizedState = ss.bind(null, X);
      }
      function ss(e5, t5) {
        for (var n5 = e5.return; n5 !== null; ) {
          switch (n5.tag) {
            case 24:
            case 3:
              var r5 = Zl(n5), i5 = ha(r5), a5 = ga(n5, i5, r5);
              a5 !== null && (Si(r5, `refresh()`, e5), eu(a5, n5, r5), _a(a5, n5, r5)), e5 = _i(), t5 != null && a5 !== null && console.error(`The seed argument is not enabled outside experimental channels.`), i5.payload = { cache: e5 };
              return;
          }
          n5 = n5.return;
        }
      }
      function cs(e5, t5, n5) {
        var r5 = arguments;
        typeof r5[3] == `function` && console.error(`State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect().`), r5 = Zl(e5);
        var i5 = { lane: r5, revertLane: 0, gesture: null, action: n5, hasEagerState: false, eagerState: null, next: null };
        fs(e5) ? ps(t5, i5) : (i5 = Cr(e5, t5, i5, r5), i5 !== null && (Si(r5, `dispatch()`, e5), eu(i5, e5, r5), ms(i5, t5, r5)));
      }
      function ls(e5, t5, n5) {
        var r5 = arguments;
        typeof r5[3] == `function` && console.error(`State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect().`), r5 = Zl(e5), us(e5, t5, n5, r5) && Si(r5, `setState()`, e5);
      }
      function us(e5, t5, n5, r5) {
        var i5 = { lane: r5, revertLane: 0, gesture: null, action: n5, hasEagerState: false, eagerState: null, next: null };
        if (fs(e5)) ps(t5, i5);
        else {
          var a5 = e5.alternate;
          if (e5.lanes === 0 && (a5 === null || a5.lanes === 0) && (a5 = t5.lastRenderedReducer, a5 !== null)) {
            var o5 = V.H;
            V.H = Zy;
            try {
              var s5 = t5.lastRenderedState, c5 = a5(s5, n5);
              if (i5.hasEagerState = true, i5.eagerState = c5, G_(c5, s5)) return Sr(e5, t5, i5, 0), p4 === null && xr(), false;
            } catch {
            } finally {
              V.H = o5;
            }
          }
          if (n5 = Cr(e5, t5, i5, r5), n5 !== null) return eu(n5, e5, r5), ms(n5, t5, r5), true;
        }
        return false;
      }
      function ds(e5, t5, n5, r5) {
        if (V.T === null && lv === 0 && console.error(`An optimistic state update occurred outside a transition or action. To fix, move the update to an action, or wrap with startTransition.`), r5 = { lane: 2, revertLane: sd(), gesture: null, action: r5, hasEagerState: false, eagerState: null, next: null }, fs(e5)) {
          if (t5) throw Error(`Cannot update optimistic state while rendering.`);
          console.error(`Cannot call startTransition while rendering.`);
        } else t5 = Cr(e5, n5, r5, 2), t5 !== null && (Si(2, `setOptimistic()`, e5), eu(t5, e5, 2));
      }
      function fs(e5) {
        var t5 = e5.alternate;
        return e5 === X || t5 !== null && t5 === X;
      }
      function ps(e5, t5) {
        Fy = Py = true;
        var n5 = e5.pending;
        n5 === null ? t5.next = t5 : (t5.next = n5.next, n5.next = t5), e5.pending = t5;
      }
      function ms(e5, t5, n5) {
        if (n5 & 4194048) {
          var r5 = t5.lanes;
          r5 &= e5.pendingLanes, n5 |= r5, t5.lanes = n5, A2(e5, n5);
        }
      }
      function hs(e5) {
        if (e5 !== null && typeof e5 != `function`) {
          var t5 = String(e5);
          l22.has(t5) || (l22.add(t5), console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", e5));
        }
      }
      function gs(e5, t5, n5, r5) {
        var i5 = e5.memoizedState, a5 = n5(r5, i5);
        if (e5.mode & V1) {
          D2(true);
          try {
            a5 = n5(r5, i5);
          } finally {
            D2(false);
          }
        }
        a5 === void 0 && (t5 = _e2(t5) || `Component`, a22.has(t5) || (a22.add(t5), console.error(`%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.`, t5))), i5 = a5 == null ? i5 : B({}, i5, a5), e5.memoizedState = i5, e5.lanes === 0 && (e5.updateQueue.baseState = i5);
      }
      function _s(e5, t5, n5, r5, i5, a5, o5) {
        var s5 = e5.stateNode;
        if (typeof s5.shouldComponentUpdate == `function`) {
          if (n5 = s5.shouldComponentUpdate(r5, a5, o5), e5.mode & V1) {
            D2(true);
            try {
              n5 = s5.shouldComponentUpdate(r5, a5, o5);
            } finally {
              D2(false);
            }
          }
          return n5 === void 0 && console.error(`%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.`, _e2(t5) || `Component`), n5;
        }
        return t5.prototype && t5.prototype.isPureReactComponent ? !Un(n5, r5) || !Un(i5, a5) : true;
      }
      function vs(e5, t5, n5, r5) {
        var i5 = t5.state;
        typeof t5.componentWillReceiveProps == `function` && t5.componentWillReceiveProps(n5, r5), typeof t5.UNSAFE_componentWillReceiveProps == `function` && t5.UNSAFE_componentWillReceiveProps(n5, r5), t5.state !== i5 && (e5 = S2(e5) || `Component`, e22.has(e5) || (e22.add(e5), console.error(`%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.`, e5)), u2.enqueueReplaceState(t5, t5.state, null));
      }
      function ys(e5, t5) {
        var n5 = t5;
        if (`ref` in t5) for (var r5 in n5 = {}, t5) r5 !== `ref` && (n5[r5] = t5[r5]);
        if (e5 = e5.defaultProps) for (var i5 in n5 === t5 && (n5 = B({}, n5)), e5) n5[i5] === void 0 && (n5[i5] = e5[i5]);
        return n5;
      }
      function bs(e5) {
        m1(e5), console.warn(`%s

%s
`, d22 ? `An error occurred in the <` + d22 + `> component.` : `An error occurred in one of your React components.`, `Consider adding an error boundary to your tree to customize error handling behavior.
Visit https://react.dev/link/error-boundaries to learn more about error boundaries.`);
      }
      function xs(e5) {
        var t5 = d22 ? `The above error occurred in the <` + d22 + `> component.` : `The above error occurred in one of your React components.`, n5 = `React will try to recreate this component tree from scratch using the error boundary you provided, ` + ((f2 || `Anonymous`) + `.`);
        if (typeof e5 == `object` && e5 && typeof e5.environmentName == `string`) {
          var r5 = e5.environmentName;
          e5 = [`%o

%s

%s
`, e5, t5, n5].slice(0), typeof e5[0] == `string` ? e5.splice(0, 1, eb + ` ` + e5[0], tb, rb + r5 + rb, nb) : e5.splice(0, 0, eb, tb, rb + r5 + rb, nb), e5.unshift(console), r5 = ib.apply(console.error, e5), r5();
        } else console.error(`%o

%s

%s
`, e5, t5, n5);
      }
      function Ss(e5) {
        m1(e5);
      }
      function Cs(e5, t5) {
        try {
          d22 = t5.source ? S2(t5.source) : null, f2 = null;
          var n5 = t5.value;
          V.actQueue === null ? (0, e5.onUncaughtError)(n5, { componentStack: t5.stack }) : V.thrownErrors.push(n5);
        } catch (e7) {
          setTimeout(function() {
            throw e7;
          });
        }
      }
      function ws(e5, t5, n5) {
        try {
          d22 = n5.source ? S2(n5.source) : null, f2 = S2(t5), (0, e5.onCaughtError)(n5.value, { componentStack: n5.stack, errorBoundary: t5.tag === 1 ? t5.stateNode : null });
        } catch (e7) {
          setTimeout(function() {
            throw e7;
          });
        }
      }
      function Ts(e5, t5, n5) {
        return n5 = ha(n5), n5.tag = ly, n5.payload = { element: null }, n5.callback = function() {
          T2(t5.source, Cs, e5, t5);
        }, n5;
      }
      function Es(e5) {
        return e5 = ha(e5), e5.tag = ly, e5;
      }
      function Ds(e5, t5, n5, r5) {
        var i5 = n5.type.getDerivedStateFromError;
        if (typeof i5 == `function`) {
          var a5 = r5.value;
          e5.payload = function() {
            return i5(a5);
          }, e5.callback = function() {
            kr(n5), T2(r5.source, ws, t5, n5, r5);
          };
        }
        var o5 = n5.stateNode;
        o5 !== null && typeof o5.componentDidCatch == `function` && (e5.callback = function() {
          kr(n5), T2(r5.source, ws, t5, n5, r5), typeof i5 != `function` && (K4 === null ? K4 = /* @__PURE__ */ new Set([this]) : K4.add(this)), Nv(this, r5), typeof i5 == `function` || !(n5.lanes & 2) && console.error(`%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.`, S2(n5) || `Unknown`);
        });
      }
      function Os(e5, t5, n5, r5, i5) {
        if (n5.flags |= 32768, Mh && Yu(e5, i5), typeof r5 == `object` && r5 && typeof r5.then == `function`) {
          if (t5 = n5.alternate, t5 !== null && di(t5, n5, i5, true), K && (r0 = true), n5 = gy.current, n5 !== null) {
            switch (n5.tag) {
              case 31:
              case 13:
              case 19:
                return _y === null ? mu() : n5.alternate === null && A4 === a4 && (A4 = c4), n5.flags &= -257, n5.flags |= 65536, n5.lanes = i5, r5 === Gv ? n5.flags |= 16384 : (t5 = n5.updateQueue, t5 === null ? n5.updateQueue = /* @__PURE__ */ new Set([r5]) : t5.add(r5), Bu(e5, r5, i5)), false;
              case 22:
                return n5.flags |= 65536, r5 === Gv ? n5.flags |= 16384 : (t5 = n5.updateQueue, t5 === null ? (t5 = { transitions: null, markerInstances: null, retryQueue: /* @__PURE__ */ new Set([r5]) }, n5.updateQueue = t5) : (n5 = t5.retryQueue, n5 === null ? t5.retryQueue = /* @__PURE__ */ new Set([r5]) : n5.add(r5)), Bu(e5, r5, i5)), false;
            }
            throw Error(`Unexpected Suspense handler tag (` + n5.tag + `). This is a bug in React.`);
          }
          return Bu(e5, r5, i5), mu(), false;
        }
        if (K) return r0 = true, t5 = gy.current, t5 === null ? (r5 !== s0 && ii(Vr(Error(`There was an error while hydrating but React was able to recover by instead client rendering the entire root.`, { cause: r5 }), n5)), e5 = e5.current.alternate, e5.flags |= 65536, i5 &= -i5, e5.lanes |= i5, r5 = Vr(r5, n5), i5 = Ts(e5.stateNode, r5, i5), va(e5, i5), A4 !== l4 && (A4 = s4)) : (t5.tag === 19 && console.error(`SuspenseList should never catch while hydrating. This is a bug in React.`), !(t5.flags & 65536) && (t5.flags |= 256), t5.flags |= 65536, t5.lanes = i5, r5 !== s0 && ii(Vr(Error(`There was an error while hydrating but React was able to recover by instead client rendering from the nearest Suspense boundary.`, { cause: r5 }), n5))), false;
        var a5 = Vr(Error(`There was an error during concurrent rendering but React was able to recover by instead synchronously rendering the entire root.`, { cause: r5 }), n5);
        if (I4 === null ? I4 = [a5] : I4.push(a5), A4 !== l4 && (A4 = s4), t5 === null) return true;
        r5 = Vr(r5, n5), n5 = t5;
        do {
          switch (n5.tag) {
            case 3:
              return n5.flags |= 65536, e5 = i5 & -i5, n5.lanes |= e5, e5 = Ts(n5.stateNode, r5, e5), va(n5, e5), false;
            case 1:
              if (t5 = n5.type, a5 = n5.stateNode, !(n5.flags & 128) && (typeof t5.getDerivedStateFromError == `function` || a5 !== null && typeof a5.componentDidCatch == `function` && (K4 === null || !K4.has(a5)))) return n5.flags |= 65536, i5 &= -i5, n5.lanes |= i5, i5 = Es(i5), Ds(i5, e5, n5, r5), va(n5, i5), false;
              break;
            case 22:
              if (n5.memoizedState !== null) return n5.flags |= 65536, false;
          }
          n5 = n5.return;
        } while (n5 !== null);
        return false;
      }
      function ks(e5, t5, n5, r5) {
        t5.child = e5 === null ? ay(t5, null, n5, r5) : iy(t5, e5.child, n5, r5);
      }
      function As(e5, t5, n5, r5, i5) {
        n5 = n5.render;
        var a5 = Dr(n5);
        if (a5 !== n5 && (n5 = a5, e5 !== null && (m2 = true)), a5 = t5.ref, `ref` in r5) {
          var o5 = {};
          for (var s5 in r5) s5 !== `ref` && (o5[s5] = r5[s5]);
        } else o5 = r5;
        return pi(t5), r5 = za(e5, t5, n5, o5, a5, i5), s5 = Ua(), e5 !== null && !m2 ? (Wa(e5, t5, i5), ic(e5, t5, i5)) : (K && s5 && Wr(t5), t5.flags |= 1, ks(e5, t5, r5, i5), t5.child);
      }
      function js(e5, t5, n5, r5, i5) {
        if (e5 === null) {
          var a5 = n5.type;
          return typeof a5 == `function` && !Mr(a5) && a5.defaultProps === void 0 && n5.compare === null ? (n5 = Dr(a5), t5.tag = 15, t5.type = n5, Ws(t5, a5), Ms(e5, t5, n5, r5, i5)) : (e5 = Fr(n5.type, null, r5, t5, t5.mode, i5), e5.ref = t5.ref, e5.return = t5, t5.child = e5);
        }
        if (a5 = e5.child, !ac(e5, i5)) {
          var o5 = a5.memoizedProps;
          if (n5 = n5.compare, n5 = n5 === null ? Un : n5, n5(o5, r5) && e5.ref === t5.ref) return ic(e5, t5, i5);
        }
        return t5.flags |= 1, e5 = Nr(a5, r5), e5.ref = t5.ref, e5.return = t5, t5.child = e5;
      }
      function Ms(e5, t5, n5, r5, i5) {
        if (e5 !== null) {
          var a5 = e5.memoizedProps;
          if (Un(a5, r5) && e5.ref === t5.ref && t5.type === e5.type) {
            if (m2 = false, t5.pendingProps = r5 = a5, ac(e5, i5)) e5.flags & 131072 && (m2 = true);
            else return t5.lanes = e5.lanes, ic(e5, t5, i5);
          }
        }
        return Bs(e5, t5, n5, r5, i5);
      }
      function Ns(e5, t5, n5, r5) {
        var i5 = r5.children, a5 = e5 === null ? null : e5.memoizedState;
        if (e5 === null && t5.stateNode === null && (t5.stateNode = { _visibility: M1, _pendingMarkers: null, _retryCache: null, _transitions: null }), r5.mode === `hidden`) {
          if (t5.flags & 128) {
            if (a5 = a5 === null ? n5 : a5.baseLanes | n5, e5 !== null) {
              for (r5 = t5.child = e5.child, i5 = 0; r5 !== null; ) i5 = i5 | r5.lanes | r5.childLanes, r5 = r5.sibling;
              r5 = i5 & ~a5;
            } else r5 = 0, t5.child = null;
            return Fs(e5, t5, a5, n5, r5);
          }
          if (n5 & 536870912) t5.memoizedState = { baseLanes: 0, cachePool: null }, e5 !== null && Gi(t5, a5 === null ? null : a5.cachePool), a5 === null ? Ta(t5) : wa(t5, a5), ka(t5);
          else return r5 = t5.lanes = 536870912, Fs(e5, t5, a5 === null ? n5 : a5.baseLanes | n5, n5, r5);
        } else a5 === null ? (e5 !== null && Gi(t5, null), Ta(t5), Aa(t5)) : (Gi(t5, a5.cachePool), wa(t5, a5), Aa(t5), t5.memoizedState = null);
        return ks(e5, t5, i5, n5), t5.child;
      }
      function Ps(e5, t5) {
        return e5 !== null && e5.tag === 22 || t5.stateNode !== null || (t5.stateNode = { _visibility: M1, _pendingMarkers: null, _retryCache: null, _transitions: null }), t5.sibling;
      }
      function Fs(e5, t5, n5, r5, i5) {
        var a5 = Wi();
        return a5 = a5 === null ? null : { parent: _0._currentValue, pool: a5 }, t5.memoizedState = { baseLanes: n5, cachePool: a5 }, e5 !== null && Gi(t5, null), Ta(t5), ka(t5), e5 !== null && di(e5, t5, r5, true), t5.childLanes = i5, null;
      }
      function Is(e5, t5) {
        var n5 = t5.hidden;
        return n5 !== void 0 && console.error(`<Activity> doesn't accept a hidden prop. Use mode="hidden" instead.
- <Activity %s>
+ <Activity %s>`, true === n5 ? `hidden` : false === n5 ? `hidden={false}` : `hidden={...}`, n5 ? `mode="hidden"` : `mode="visible"`), t5 = Ys({ mode: t5.mode, children: t5.children }, e5.mode), t5.ref = e5.ref, e5.child = t5, t5.return = e5, t5;
      }
      function Ls(e5, t5, n5) {
        return iy(t5, e5.child, null, n5), e5 = Is(t5, t5.pendingProps), e5.flags |= 2, ja(t5), t5.memoizedState = null, e5;
      }
      function Rs(e5, t5, n5) {
        var r5 = t5.pendingProps, i5 = !!(t5.flags & 128);
        if (t5.flags &= -129, e5 === null) {
          if (K) {
            if (r5.mode === `hidden`) return e5 = Is(t5, r5), t5.lanes = 536870912, e5.memoizedState = { baseLanes: 0, cachePool: null }, Ps(null, e5);
            if (Oa(t5), (e5 = n0) ? (n5 = $f(e5, o0), n5 = n5 !== null && n5.data === r6 ? n5 : null, n5 !== null && (r5 = { dehydrated: n5, treeContext: Kr(), retryLane: 536870912, hydrationErrors: null }, t5.memoizedState = r5, r5 = zr(n5), r5.return = t5, t5.child = r5, t0 = t5, n0 = null)) : n5 = null, n5 === null) throw Zr(t5, e5), Qr(t5);
            return t5.lanes = 536870912, null;
          }
          return Is(t5, r5);
        }
        var a5 = e5.memoizedState;
        if (a5 !== null) {
          var o5 = a5.dehydrated;
          if (Oa(t5), i5) {
            if (t5.flags & 256) t5.flags &= -257, t5 = Ls(e5, t5, n5);
            else if (t5.memoizedState !== null) t5.child = e5.child, t5.flags |= 128, t5 = null;
            else throw Error(`Client rendering an Activity suspended it again. This is a bug in React.`);
          } else if (Xr(), n5 & 536870912 && pu(t5), m2 || di(e5, t5, n5, false), i5 = (n5 & e5.childLanes) !== 0, m2 || i5) {
            if (my.current === null) {
              if (r5 = p4, r5 !== null && (o5 = $e2(r5, n5), o5 !== 0 && o5 !== a5.retryLane)) throw a5.retryLane = o5, wr(e5, o5), eu(r5, e5, o5), p22;
              mu();
            }
            t5 = Ls(e5, t5, n5);
          } else e5 = a5.treeContext, n0 = rp(o5.nextSibling), t0 = t5, K = true, a0 = null, r0 = false, i0 = null, o0 = false, e5 !== null && qr(t5, e5), t5 = Is(t5, r5), t5.flags |= 134221824;
          return t5;
        }
        return a5 = e5.child, r5 = { mode: r5.mode, children: r5.children }, n5 & 536870912 && (n5 & e5.lanes) !== 0 && pu(t5), e5 = Nr(a5, r5), e5.ref = t5.ref, t5.child = e5, e5.return = t5, e5;
      }
      function zs(e5, t5) {
        var n5 = t5.ref;
        if (n5 === null) e5 !== null && e5.ref !== null && (t5.flags |= 4194816);
        else {
          if (typeof n5 != `function` && typeof n5 != `object`) throw Error(`Expected ref to be a function, an object returned by React.createRef(), or undefined/null.`);
          (e5 === null || e5.ref !== n5) && (t5.flags |= 4194816);
        }
      }
      function Bs(e5, t5, n5, r5, i5) {
        if (n5.prototype && typeof n5.prototype.render == `function`) {
          var a5 = _e2(n5) || `Unknown`;
          h22[a5] || (console.error(`The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.`, a5, a5), h22[a5] = true);
        }
        return t5.mode & V1 && pv.recordLegacyContextWarning(t5, null), e5 === null && (Ws(t5, t5.type), n5.contextTypes && (a5 = _e2(n5) || `Unknown`, _22[a5] || (_22[a5] = true, console.error(`%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with React.useContext() instead. (https://react.dev/link/legacy-context)`, a5)))), pi(t5), n5 = za(e5, t5, n5, r5, void 0, i5), r5 = Ua(), e5 !== null && !m2 ? (Wa(e5, t5, i5), ic(e5, t5, i5)) : (K && r5 && Wr(t5), t5.flags |= 1, ks(e5, t5, n5, i5), t5.child);
      }
      function Vs(e5, t5, n5, r5, i5, a5) {
        return pi(t5), Uy = -1, Wy = e5 !== null && e5.type !== t5.type, t5.updateQueue = null, n5 = Va(t5, r5, n5, i5), Ba(e5, t5), r5 = Ua(), e5 !== null && !m2 ? (Wa(e5, t5, a5), ic(e5, t5, a5)) : (K && r5 && Wr(t5), t5.flags |= 1, ks(e5, t5, n5, a5), t5.child);
      }
      function Hs(e5, t5, n5, r5, i5) {
        switch (s2(t5)) {
          case false:
            var a5 = t5.stateNode, o5 = new t5.type(t5.memoizedProps, a5.context).state;
            a5.updater.enqueueSetState(a5, o5, null);
            break;
          case true:
            t5.flags |= 128, t5.flags |= 65536, a5 = Error(`Simulated error coming from DevTools`);
            var c5 = i5 & -i5;
            if (t5.lanes |= c5, o5 = p4, o5 === null) throw Error(`Expected a work-in-progress root. This is a bug in React. Please file an issue.`);
            c5 = Es(c5), Ds(c5, o5, t5, Vr(a5, t5)), va(t5, c5);
        }
        if (pi(t5), t5.stateNode === null) {
          if (o5 = L1, a5 = n5.contextType, `contextType` in n5 && a5 !== null && (a5 === void 0 || a5.$$typeof !== Mm) && !c22.has(n5) && (c22.add(n5), c5 = a5 === void 0 ? ` However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file.` : typeof a5 == `object` ? a5.$$typeof === jm ? ` Did you accidentally pass the Context.Consumer instead?` : ` However, it is set to an object with keys {` + Object.keys(a5).join(`, `) + `}.` : ` However, it is set to a ` + typeof a5 + `.`, console.error(`%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s`, _e2(n5) || `Component`, c5)), typeof a5 == `object` && a5 && (o5 = mi(a5)), a5 = new n5(r5, o5), t5.mode & V1) {
            D2(true);
            try {
              a5 = new n5(r5, o5);
            } finally {
              D2(false);
            }
          }
          if (o5 = t5.memoizedState = a5.state !== null && a5.state !== void 0 ? a5.state : null, a5.updater = u2, t5.stateNode = a5, a5._reactInternals = t5, a5._reactInternalInstance = $y, typeof n5.getDerivedStateFromProps == `function` && o5 === null && (o5 = _e2(n5) || `Component`, t22.has(o5) || (t22.add(o5), console.error("`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.", o5, a5.state === null ? `null` : `undefined`, o5))), typeof n5.getDerivedStateFromProps == `function` || typeof a5.getSnapshotBeforeUpdate == `function`) {
            var l5 = c5 = o5 = null;
            if (typeof a5.componentWillMount == `function` && true !== a5.componentWillMount.__suppressDeprecationWarning ? o5 = `componentWillMount` : typeof a5.UNSAFE_componentWillMount == `function` && (o5 = `UNSAFE_componentWillMount`), typeof a5.componentWillReceiveProps == `function` && true !== a5.componentWillReceiveProps.__suppressDeprecationWarning ? c5 = `componentWillReceiveProps` : typeof a5.UNSAFE_componentWillReceiveProps == `function` && (c5 = `UNSAFE_componentWillReceiveProps`), typeof a5.componentWillUpdate == `function` && true !== a5.componentWillUpdate.__suppressDeprecationWarning ? l5 = `componentWillUpdate` : typeof a5.UNSAFE_componentWillUpdate == `function` && (l5 = `UNSAFE_componentWillUpdate`), o5 !== null || c5 !== null || l5 !== null) {
              a5 = _e2(n5) || `Component`;
              var u5 = typeof n5.getDerivedStateFromProps == `function` ? `getDerivedStateFromProps()` : `getSnapshotBeforeUpdate()`;
              r22.has(a5) || (r22.add(a5), console.error(`Unsafe legacy lifecycles will not be called for components using new component APIs.

%s uses %s but also contains the following legacy lifecycles:%s%s%s

The above lifecycles should be removed. Learn more about this warning here:
https://react.dev/link/unsafe-component-lifecycles`, a5, u5, o5 === null ? `` : `
  ` + o5, c5 === null ? `` : `
  ` + c5, l5 === null ? `` : `
  ` + l5));
            }
          }
          a5 = t5.stateNode, o5 = _e2(n5) || `Component`, a5.render || (n5.prototype && typeof n5.prototype.render == `function` ? console.error("No `render` method found on the %s instance: did you accidentally return an object from the constructor?", o5) : console.error("No `render` method found on the %s instance: you may have forgotten to define `render`.", o5)), !a5.getInitialState || a5.getInitialState.isReactClassApproved || a5.state || console.error(`getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?`, o5), a5.getDefaultProps && !a5.getDefaultProps.isReactClassApproved && console.error(`getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.`, o5), a5.contextType && console.error(`contextType was defined as an instance property on %s. Use a static property to define contextType instead.`, o5), n5.childContextTypes && !s22.has(n5) && (s22.add(n5), console.error(`%s uses the legacy childContextTypes API which was removed in React 19. Use React.createContext() instead. (https://react.dev/link/legacy-context)`, o5)), n5.contextTypes && !o22.has(n5) && (o22.add(n5), console.error(`%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with static contextType instead. (https://react.dev/link/legacy-context)`, o5)), typeof a5.componentShouldUpdate == `function` && console.error(`%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.`, o5), n5.prototype && n5.prototype.isPureReactComponent && a5.shouldComponentUpdate !== void 0 && console.error(`%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.`, _e2(n5) || `A pure component`), typeof a5.componentDidUnmount == `function` && console.error(`%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?`, o5), typeof a5.componentDidReceiveProps == `function` && console.error(`%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().`, o5), typeof a5.componentWillRecieveProps == `function` && console.error(`%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?`, o5), typeof a5.UNSAFE_componentWillRecieveProps == `function` && console.error(`%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?`, o5), c5 = a5.props !== r5, a5.props !== void 0 && c5 && console.error("When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.", o5), a5.defaultProps && console.error(`Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.`, o5, o5), typeof a5.getSnapshotBeforeUpdate != `function` || typeof a5.componentDidUpdate == `function` || n22.has(n5) || (n22.add(n5), console.error(`%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.`, _e2(n5))), typeof a5.getDerivedStateFromProps == `function` && console.error(`%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.`, o5), typeof a5.getDerivedStateFromError == `function` && console.error(`%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.`, o5), typeof n5.getSnapshotBeforeUpdate == `function` && console.error(`%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.`, o5), (c5 = a5.state) && (typeof c5 != `object` || Gm(c5)) && console.error(`%s.state: must be set to an object or null`, o5), typeof a5.getChildContext == `function` && typeof n5.childContextTypes != `object` && console.error(`%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().`, o5), a5 = t5.stateNode, a5.props = r5, a5.state = t5.memoizedState, a5.refs = {}, pa(t5), o5 = n5.contextType, a5.context = typeof o5 == `object` && o5 ? mi(o5) : L1, a5.state === r5 && (o5 = _e2(n5) || `Component`, i22.has(o5) || (i22.add(o5), console.error(`%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.`, o5))), t5.mode & V1 && pv.recordLegacyContextWarning(t5, a5), pv.recordUnsafeLifecycleWarnings(t5, a5), a5.state = t5.memoizedState, o5 = n5.getDerivedStateFromProps, typeof o5 == `function` && (gs(t5, n5, o5, r5), a5.state = t5.memoizedState), typeof n5.getDerivedStateFromProps == `function` || typeof a5.getSnapshotBeforeUpdate == `function` || typeof a5.UNSAFE_componentWillMount != `function` && typeof a5.componentWillMount != `function` || (o5 = a5.state, typeof a5.componentWillMount == `function` && a5.componentWillMount(), typeof a5.UNSAFE_componentWillMount == `function` && a5.UNSAFE_componentWillMount(), o5 !== a5.state && (console.error(`%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.`, S2(t5) || `Component`), u2.enqueueReplaceState(a5, a5.state, null)), ba(t5, r5, a5, i5), ya(), a5.state = t5.memoizedState), typeof a5.componentDidMount == `function` && (t5.flags |= 4194308), (t5.mode & H1) !== W && (t5.flags |= 268435456), a5 = true;
        } else if (e5 === null) {
          a5 = t5.stateNode;
          var d5 = t5.memoizedProps;
          c5 = ys(n5, d5), a5.props = c5;
          var f5 = a5.context;
          l5 = n5.contextType, o5 = L1, typeof l5 == `object` && l5 && (o5 = mi(l5)), u5 = n5.getDerivedStateFromProps, l5 = typeof u5 == `function` || typeof a5.getSnapshotBeforeUpdate == `function`, d5 = t5.pendingProps !== d5, l5 || typeof a5.UNSAFE_componentWillReceiveProps != `function` && typeof a5.componentWillReceiveProps != `function` || (d5 || f5 !== o5) && vs(t5, a5, r5, o5), uy = false;
          var p5 = t5.memoizedState;
          a5.state = p5, ba(t5, r5, a5, i5), ya(), f5 = t5.memoizedState, d5 || p5 !== f5 || uy ? (typeof u5 == `function` && (gs(t5, n5, u5, r5), f5 = t5.memoizedState), (c5 = uy || _s(t5, n5, c5, r5, p5, f5, o5)) ? (l5 || typeof a5.UNSAFE_componentWillMount != `function` && typeof a5.componentWillMount != `function` || (typeof a5.componentWillMount == `function` && a5.componentWillMount(), typeof a5.UNSAFE_componentWillMount == `function` && a5.UNSAFE_componentWillMount()), typeof a5.componentDidMount == `function` && (t5.flags |= 4194308), (t5.mode & H1) !== W && (t5.flags |= 268435456)) : (typeof a5.componentDidMount == `function` && (t5.flags |= 4194308), (t5.mode & H1) !== W && (t5.flags |= 268435456), t5.memoizedProps = r5, t5.memoizedState = f5), a5.props = r5, a5.state = f5, a5.context = o5, a5 = c5) : (typeof a5.componentDidMount == `function` && (t5.flags |= 4194308), (t5.mode & H1) !== W && (t5.flags |= 268435456), a5 = false);
        } else {
          a5 = t5.stateNode, ma(e5, t5), o5 = t5.memoizedProps, l5 = ys(n5, o5), a5.props = l5, u5 = t5.pendingProps, p5 = a5.context, f5 = n5.contextType, c5 = L1, typeof f5 == `object` && f5 && (c5 = mi(f5)), d5 = n5.getDerivedStateFromProps, (f5 = typeof d5 == `function` || typeof a5.getSnapshotBeforeUpdate == `function`) || typeof a5.UNSAFE_componentWillReceiveProps != `function` && typeof a5.componentWillReceiveProps != `function` || (o5 !== u5 || p5 !== c5) && vs(t5, a5, r5, c5), uy = false, p5 = t5.memoizedState, a5.state = p5, ba(t5, r5, a5, i5), ya();
          var m5 = t5.memoizedState;
          o5 !== u5 || p5 !== m5 || uy || e5 !== null && e5.dependencies !== null && fi(e5.dependencies) ? (typeof d5 == `function` && (gs(t5, n5, d5, r5), m5 = t5.memoizedState), (l5 = uy || _s(t5, n5, l5, r5, p5, m5, c5) || e5 !== null && e5.dependencies !== null && fi(e5.dependencies)) ? (f5 || typeof a5.UNSAFE_componentWillUpdate != `function` && typeof a5.componentWillUpdate != `function` || (typeof a5.componentWillUpdate == `function` && a5.componentWillUpdate(r5, m5, c5), typeof a5.UNSAFE_componentWillUpdate == `function` && a5.UNSAFE_componentWillUpdate(r5, m5, c5)), typeof a5.componentDidUpdate == `function` && (t5.flags |= 4), typeof a5.getSnapshotBeforeUpdate == `function` && (t5.flags |= 1024)) : (typeof a5.componentDidUpdate != `function` || o5 === e5.memoizedProps && p5 === e5.memoizedState || (t5.flags |= 4), typeof a5.getSnapshotBeforeUpdate != `function` || o5 === e5.memoizedProps && p5 === e5.memoizedState || (t5.flags |= 1024), t5.memoizedProps = r5, t5.memoizedState = m5), a5.props = r5, a5.state = m5, a5.context = c5, a5 = l5) : (typeof a5.componentDidUpdate != `function` || o5 === e5.memoizedProps && p5 === e5.memoizedState || (t5.flags |= 4), typeof a5.getSnapshotBeforeUpdate != `function` || o5 === e5.memoizedProps && p5 === e5.memoizedState || (t5.flags |= 1024), a5 = false);
        }
        if (c5 = a5, zs(e5, t5), o5 = !!(t5.flags & 128), c5 || o5) {
          if (c5 = t5.stateNode, Le2(t5), o5 && typeof n5.getDerivedStateFromError != `function`) n5 = null, D0 = -1;
          else if (n5 = Dv(c5), t5.mode & V1) {
            D2(true);
            try {
              Dv(c5);
            } finally {
              D2(false);
            }
          }
          t5.flags |= 1, e5 !== null && o5 ? (t5.child = iy(t5, e5.child, null, i5), t5.child = iy(t5, null, n5, i5)) : ks(e5, t5, n5, i5), t5.memoizedState = c5.state, e5 = t5.child;
        } else e5 = ic(e5, t5, i5);
        return i5 = t5.stateNode, a5 && i5.props !== r5 && (y22 || console.error("It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.", S2(t5) || `a component`), y22 = true), e5;
      }
      function Us(e5, t5, n5, r5) {
        return ni(), t5.flags |= 256, ks(e5, t5, n5, r5), t5.child;
      }
      function Ws(e5, t5) {
        t5 && t5.childContextTypes && console.error(`childContextTypes cannot be defined on a function component.
  %s.childContextTypes = ...`, t5.displayName || t5.name || `Component`), typeof t5.getDerivedStateFromProps == `function` && (e5 = _e2(t5) || `Unknown`, v22[e5] || (console.error(`%s: Function components do not support getDerivedStateFromProps.`, e5), v22[e5] = true)), typeof t5.contextType == `object` && t5.contextType !== null && (t5 = _e2(t5) || `Unknown`, g22[t5] || (console.error(`%s: Function components do not support contextType.`, t5), g22[t5] = true));
      }
      function Gs(e5) {
        return { baseLanes: e5, cachePool: Ki() };
      }
      function Ks(e5, t5, n5) {
        return e5 = e5 === null ? 0 : e5.childLanes & ~n5, t5 && (e5 |= P4), e5;
      }
      function qs(e5, t5, n5) {
        var r5 = t5.pendingProps;
        o2(t5) && (t5.flags |= 128);
        var i5 = false, a5 = !!(t5.flags & 128), s5;
        if ((s5 = a5) || (s5 = e5 !== null && e5.memoizedState === null ? false : (by.current & yy) !== 0), s5 && (i5 = true, t5.flags &= -129), s5 = !!(t5.flags & 32), t5.flags &= -33, e5 === null) {
          if (K) {
            if (i5 ? Da(t5) : Aa(t5), (e5 = n0) ? (n5 = $f(e5, o0), n5 = n5 !== null && n5.data !== r6 ? n5 : null, n5 !== null && (s5 = { dehydrated: n5, treeContext: Kr(), retryLane: 536870912, hydrationErrors: null }, t5.memoizedState = s5, s5 = zr(n5), s5.return = t5, t5.child = s5, t0 = t5, n0 = null)) : n5 = null, n5 === null) throw Zr(t5, e5), Qr(t5);
            return t5.lanes = tp(n5) ? 32 : 536870912, null;
          }
          return a5 = r5.children, r5 = r5.fallback, i5 ? (Aa(t5), i5 = t5.mode, a5 = Ys({ mode: `hidden`, children: a5 }, i5), r5 = Lr(r5, i5, n5, null), a5.return = t5, r5.return = t5, a5.sibling = r5, t5.child = a5, r5 = t5.child, r5.memoizedState = Gs(n5), r5.childLanes = Ks(e5, s5, n5), t5.memoizedState = C22, Ps(null, r5)) : (Da(t5), Js(t5, a5));
        }
        var c5 = e5.memoizedState;
        if (c5 !== null) {
          var l5 = c5.dehydrated;
          if (l5 !== null) return Zs(e5, t5, a5, s5, r5, l5, c5, n5);
        }
        return i5 ? (Aa(t5), i5 = r5.fallback, a5 = t5.mode, c5 = e5.child, l5 = c5.sibling, r5 = Nr(c5, { mode: `hidden`, children: r5.children }), r5.subtreeFlags = c5.subtreeFlags & 1206910976, l5 === null ? (i5 = Lr(i5, a5, n5, null), i5.flags |= 2) : i5 = Nr(l5, i5), i5.return = t5, r5.return = t5, r5.sibling = i5, t5.child = r5, Ps(null, r5), r5 = t5.child, i5 = e5.child.memoizedState, i5 === null ? i5 = Gs(n5) : (a5 = i5.cachePool, a5 === null ? a5 = Ki() : (c5 = _0._currentValue, a5 = a5.parent === c5 ? a5 : { parent: c5, pool: c5 }), i5 = { baseLanes: i5.baseLanes | n5, cachePool: a5 }), r5.memoizedState = i5, r5.childLanes = Ks(e5, s5, n5), t5.memoizedState = C22, Ps(e5.child, r5)) : (c5 !== null && (n5 & 62914560) === n5 && (n5 & e5.lanes) !== 0 && pu(t5), Da(t5), n5 = e5.child, e5 = n5.sibling, n5 = Nr(n5, { mode: `visible`, children: r5.children }), n5.return = t5, n5.sibling = null, e5 !== null && (s5 = t5.deletions, s5 === null ? (t5.deletions = [e5], t5.flags |= 16) : s5.push(e5)), t5.child = n5, t5.memoizedState = null, n5);
      }
      function Js(e5, t5) {
        return t5 = Ys({ mode: `visible`, children: t5 }, e5.mode), t5.return = e5, e5.child = t5;
      }
      function Ys(e5, t5) {
        return e5 = g2(22, e5, null, t5), e5.lanes = 0, e5;
      }
      function Xs(e5, t5, n5) {
        return iy(t5, e5.child, null, n5), e5 = Js(t5, t5.pendingProps.children), e5.flags |= 2, t5.memoizedState = null, e5;
      }
      function Zs(e5, t5, n5, r5, i5, a5, o5, s5) {
        if (n5) {
          if (t5.flags & 256) return Da(t5), t5.flags &= -257, Xs(e5, t5, s5);
          if (t5.memoizedState !== null) return Aa(t5), t5.child = e5.child, t5.flags |= 128, null;
          Aa(t5);
          var c5 = i5.fallback, l5 = t5.mode, u5 = Ys({ mode: `visible`, children: i5.children }, l5);
          return c5 = Lr(c5, l5, s5, null), c5.flags |= 2, u5.return = t5, c5.return = t5, u5.sibling = c5, t5.child = u5, iy(t5, e5.child, null, s5), c5 = t5.child, c5.memoizedState = Gs(s5), c5.childLanes = Ks(e5, r5, s5), t5.memoizedState = C22, Ps(null, c5);
        }
        if (Da(t5), Xr(), s5 & 536870912 && pu(t5), tp(a5)) {
          if (r5 = a5.nextSibling && a5.nextSibling.dataset, r5) {
            c5 = r5.dgst;
            var d5 = r5.msg;
            l5 = r5.stck, u5 = r5.cstck;
          }
          return a5 = d5, o5 = c5, i5 = l5, r5 = u5, c5 = o5, l5 = a5, u5 = i5, i5 = r5, c5 !== Cv && (r5 = Error(l5 || `The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering.`), r5.stack = u5 || ``, r5.digest = c5, c5 = i5 === void 0 ? null : i5, l5 = { value: r5, source: null, stack: c5 }, typeof c5 == `string` && G1.set(r5, l5), ii(l5)), Xs(e5, t5, s5);
        }
        if (m2 || di(e5, t5, s5, false), r5 = (s5 & e5.childLanes) !== 0, m2 || r5) {
          if (my.current !== null) return Xs(e5, t5, s5);
          if (r5 = p4, r5 !== null && (c5 = $e2(r5, s5), c5 !== 0 && c5 !== o5.retryLane)) throw o5.retryLane = c5, wr(e5, c5), eu(r5, e5, c5), p22;
          return ep(a5) || mu(), Xs(e5, t5, s5);
        }
        return ep(a5) ? (t5.flags |= 192, t5.child = e5.child, null) : (e5 = o5.treeContext, n0 = rp(a5.nextSibling), t0 = t5, K = true, a0 = null, r0 = false, i0 = null, o0 = false, e5 !== null && qr(t5, e5), t5 = Js(t5, i5.children), t5.flags |= 134221824, t5);
      }
      function Qs(e5, t5, n5) {
        e5.lanes |= t5;
        var r5 = e5.alternate;
        r5 !== null && (r5.lanes |= t5), li(e5.return, t5, n5);
      }
      function $s(e5) {
        for (var t5 = null; e5 !== null; ) {
          var n5 = e5.alternate;
          n5 !== null && Pa(n5) === null && (t5 = e5), e5 = e5.sibling;
        }
        return t5;
      }
      function ec(e5, t5, n5, r5, i5, a5) {
        var o5 = e5.memoizedState;
        o5 === null ? e5.memoizedState = { isBackwards: t5, rendering: null, renderingStartTime: 0, last: r5, tail: n5, tailMode: i5, treeForkCount: a5 } : (o5.isBackwards = t5, o5.rendering = null, o5.renderingStartTime = 0, o5.last = r5, o5.tail = n5, o5.tailMode = i5, o5.treeForkCount = a5);
      }
      function tc(e5) {
        var t5 = e5.child;
        for (e5.child = null; t5 !== null; ) {
          var n5 = t5.sibling;
          t5.sibling = e5.child, e5.child = t5, t5 = n5;
        }
      }
      function nc(e5, t5, n5) {
        var r5 = t5.pendingProps, i5 = r5.revealOrder, a5 = r5.tail, o5 = r5.children, s5 = by.current;
        if (t5.flags & 128) return Ma(t5, s5), null;
        if ((r5 = (s5 & yy) !== 0) ? (s5 = s5 & vy | yy, t5.flags |= 128) : s5 &= vy, Ma(t5, s5), s5 = i5 ?? `null`, i5 != null && i5 !== `forwards` && i5 !== `backwards` && i5 !== `unstable_legacy-backwards` && i5 !== `together` && i5 !== `independent` && !b22[s5]) {
          if (b22[s5] = true, typeof i5 == `string`) switch (i5.toLowerCase()) {
            case `together`:
            case `forwards`:
            case `backwards`:
            case `independent`:
              console.error(`"%s" is not a valid value for revealOrder on <SuspenseList />. Use lowercase "%s" instead.`, i5, i5.toLowerCase());
              break;
            case `forward`:
            case `backward`:
              console.error(`"%s" is not a valid value for revealOrder on <SuspenseList />. React uses the -s suffix in the spelling. Use "%ss" instead.`, i5, i5.toLowerCase());
              break;
            default:
              console.error(`"%s" is not a supported revealOrder on <SuspenseList />. Did you mean "independent", "together", "forwards" or "backwards"?`, i5);
          }
          else console.error(`%s is not a supported value for revealOrder on <SuspenseList />. Did you mean "independent", "together", "forwards" or "backwards"?`, i5);
        }
        s5 = a5 ?? `null`, x22[s5] || a5 == null || (a5 !== `visible` && a5 !== `collapsed` && a5 !== `hidden` ? (x22[s5] = true, console.error(`"%s" is not a supported value for tail on <SuspenseList />. Did you mean "visible", "collapsed" or "hidden"?`, a5)) : i5 != null && i5 !== `forwards` && i5 !== `backwards` && i5 !== `unstable_legacy-backwards` && (x22[s5] = true, console.error(`<SuspenseList tail="%s" /> is only valid if revealOrder is "forwards" (default) or "backwards". Did you mean to specify revealOrder="forwards"?`, a5)));
        e: if ((i5 == null || i5 === `forwards` || i5 === `backwards` || i5 === `unstable_legacy-backwards`) && o5 != null && false !== o5) {
          if (Gm(o5)) {
            for (s5 = 0; s5 < o5.length; s5++) if (!fa(o5[s5], s5)) break e;
          } else if (s5 = ge2(o5), typeof s5 == `function`) {
            if (s5 = s5.call(o5)) for (var c5 = s5.next(), l5 = 0; !c5.done; c5 = s5.next()) {
              if (!fa(c5.value, l5)) break e;
              l5++;
            }
          } else console.error(`A single row was passed to a <SuspenseList revealOrder="%s" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?`, i5);
        }
        if (i5 === `backwards` && e5 !== null ? (tc(e5), ks(e5, t5, o5, n5), tc(e5)) : ks(e5, t5, o5, n5), K ? (Jr(), o5 = Y1) : o5 = 0, !r5 && e5 !== null && e5.flags & 128) e: for (e5 = t5.child; e5 !== null; ) {
          if (e5.tag === 13) e5.memoizedState !== null && Qs(e5, n5, t5);
          else if (e5.tag === 19) Qs(e5, n5, t5);
          else if (e5.child !== null) {
            e5.child.return = e5, e5 = e5.child;
            continue;
          }
          if (e5 === t5) break;
          for (; e5.sibling === null; ) {
            if (e5.return === null || e5.return === t5) break e;
            e5 = e5.return;
          }
          e5.sibling.return = e5.return, e5 = e5.sibling;
        }
        switch (i5) {
          case `backwards`:
            n5 = $s(t5.child), n5 === null ? (i5 = t5.child, t5.child = null) : (i5 = n5.sibling, n5.sibling = null, tc(t5)), ec(t5, true, i5, null, a5, o5);
            break;
          case `unstable_legacy-backwards`:
            for (n5 = null, i5 = t5.child, t5.child = null; i5 !== null; ) {
              if (e5 = i5.alternate, e5 !== null && Pa(e5) === null) {
                t5.child = i5;
                break;
              }
              e5 = i5.sibling, i5.sibling = n5, n5 = i5, i5 = e5;
            }
            ec(t5, true, n5, null, a5, o5);
            break;
          case `together`:
            ec(t5, false, null, null, void 0, o5);
            break;
          case `independent`:
            t5.memoizedState = null;
            break;
          default:
            n5 = $s(t5.child), n5 === null ? (i5 = t5.child, t5.child = null) : (i5 = n5.sibling, n5.sibling = null), ec(t5, false, i5, n5, a5, o5);
        }
        return t5.child;
      }
      function rc(e5, t5, n5) {
        var r5 = t5.type, i5 = t5.pendingProps, a5 = i5.value;
        return `value` in i5 || w22 || (w22 = true, console.error("The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?")), si(t5, r5, a5), ks(e5, t5, i5.children, n5), t5.child;
      }
      function ic(e5, t5, n5) {
        if (e5 !== null && (t5.dependencies = e5.dependencies), D0 = -1, j4 |= t5.lanes, (n5 & t5.childLanes) === 0) {
          if (e5 !== null) {
            if (di(e5, t5, n5, false), (n5 & t5.childLanes) === 0) return null;
          } else return null;
        }
        if (e5 !== null && t5.child !== e5.child) throw Error(`Resuming work not yet implemented.`);
        if (t5.child !== null) {
          for (e5 = t5.child, n5 = Nr(e5, e5.pendingProps), t5.child = n5, n5.return = t5; e5.sibling !== null; ) e5 = e5.sibling, n5 = n5.sibling = Nr(e5, e5.pendingProps), n5.return = t5;
          n5.sibling = null;
        }
        return t5.child;
      }
      function ac(e5, t5) {
        return (e5.lanes & t5) !== 0 || (e5 = e5.dependencies, !!(e5 !== null && fi(e5)));
      }
      function oc(e5, t5, n5) {
        switch (t5.tag) {
          case 3:
            Se2(t5, t5.stateNode.containerInfo), si(t5, _0, e5.memoizedState.cache), ni();
            break;
          case 27:
          case 5:
            Te2(t5);
            break;
          case 4:
            Se2(t5, t5.stateNode.containerInfo);
            break;
          case 10:
            si(t5, t5.type, t5.memoizedProps.value);
            break;
          case 12:
            (n5 & t5.childLanes) !== 0 && (t5.flags |= 4), t5.flags |= 2048;
            var r5 = t5.stateNode;
            r5.effectDuration = -0, r5.passiveEffectDuration = -0;
            break;
          case 31:
            if (t5.memoizedState !== null) return t5.flags |= 128, Oa(t5), null;
            break;
          case 13:
            if (r5 = t5.memoizedState, r5 !== null) {
              if (r5.dehydrated !== null) return Da(t5), t5.flags |= 128, null;
              r5 = di(e5, t5, n5, false);
              var i5 = t5.child.childLanes;
              return r5 || (n5 & i5) !== 0 ? qs(e5, t5, n5) : (Da(t5), e5 = ic(e5, t5, n5), e5 === null ? null : e5.sibling);
            }
            Da(t5);
            break;
          case 19:
            if (t5.flags & 128) return nc(e5, t5, n5);
            if (i5 = !!(e5.flags & 128), r5 = (n5 & t5.childLanes) !== 0, r5 ||= (di(e5, t5, n5, false), (n5 & t5.childLanes) !== 0), i5) {
              if (r5) return nc(e5, t5, n5);
              t5.flags |= 128;
            }
            if (i5 = t5.memoizedState, i5 !== null && (i5.rendering = null, i5.tail = null, i5.lastEffect = null), Ma(t5, by.current), r5) break;
            return null;
          case 22:
            return t5.lanes = 0, Ns(e5, t5, n5, t5.pendingProps);
          case 24:
            si(t5, _0, e5.memoizedState.cache);
        }
        return ic(e5, t5, n5);
      }
      function sc(e5, t5, n5) {
        if (t5._debugNeedsRemount && e5 !== null) {
          n5 = Fr(Dr(t5.elementType), t5.key, t5.pendingProps, t5._debugOwner || null, t5.mode, t5.lanes), n5._debugStack = t5._debugStack, n5._debugTask = t5._debugTask;
          var r5 = t5.return;
          if (r5 === null) throw Error(`Cannot swap the root fiber.`);
          if (e5.alternate = null, t5.alternate = null, n5.index = t5.index, n5.sibling = t5.sibling, n5.return = t5.return, n5.ref = t5.ref, n5._debugInfo = t5._debugInfo, t5 === r5.child) r5.child = n5;
          else {
            var i5 = r5.child;
            if (i5 === null) throw Error(`Expected parent to have a child.`);
            for (; i5.sibling !== t5; ) if (i5 = i5.sibling, i5 === null) throw Error(`Expected to find the previous sibling.`);
            i5.sibling = n5;
          }
          return t5 = r5.deletions, t5 === null ? (r5.deletions = [e5], r5.flags |= 16) : t5.push(e5), n5.flags |= 134217730, n5;
        }
        if (e5 !== null) {
          if (e5.memoizedProps !== t5.pendingProps || t5.type !== e5.type) m2 = true;
          else {
            if (!ac(e5, n5) && !(t5.flags & 128)) return m2 = false, oc(e5, t5, n5);
            m2 = !!(e5.flags & 131072);
          }
        } else m2 = false, (r5 = K) && (Jr(), r5 = !!(t5.flags & 1048576)), r5 && (r5 = t5.index, Jr(), Ur(t5, Y1, r5));
        switch (t5.lanes = 0, t5.tag) {
          case 16:
            e: if (r5 = t5.pendingProps, e5 = Xi(t5.elementType), e5 = Dr(e5), t5.type = e5, typeof e5 == `function`) Mr(e5) ? (r5 = ys(e5, r5), t5.tag = 1, t5 = Hs(null, t5, e5, r5, n5)) : (t5.tag = 0, Ws(t5, e5), t5 = Bs(null, t5, e5, r5, n5));
            else {
              if (e5 != null) {
                if (i5 = e5.$$typeof, i5 === Nm) {
                  t5.tag = 11, t5 = As(null, t5, e5, r5, n5);
                  break e;
                }
                if (i5 === Im) {
                  t5.tag = 14, t5 = js(null, t5, e5, r5, n5);
                  break e;
                }
                if (i5 === Mm) {
                  t5.tag = 10, t5.type = e5, t5 = rc(null, t5, n5);
                  break e;
                }
              }
              throw t5 = ``, typeof e5 == `object` && e5 && e5.$$typeof === Lm && (t5 = ` Did you wrap a component in React.lazy() more than once?`), n5 = _e2(e5) || e5, Error(`Element type is invalid. Received a promise that resolves to: ` + n5 + `. Lazy element type must resolve to a class or function.` + t5);
            }
            return t5;
          case 0:
            return Bs(e5, t5, t5.type, t5.pendingProps, n5);
          case 1:
            return r5 = t5.type, i5 = ys(r5, t5.pendingProps), Hs(e5, t5, r5, i5, n5);
          case 3:
            e: {
              if (Se2(t5, t5.stateNode.containerInfo), e5 === null) throw Error(`Should have a current fiber. This is a bug in React.`);
              r5 = t5.pendingProps;
              var a5 = t5.memoizedState;
              i5 = a5.element, ma(e5, t5), ba(t5, r5, null, n5);
              var o5 = t5.memoizedState;
              if (r5 = o5.cache, si(t5, _0, r5), r5 !== a5.cache && ui(t5, [_0], n5, true), ya(), r5 = o5.element, a5.isDehydrated) {
                if (a5 = { element: r5, isDehydrated: false, cache: o5.cache }, t5.updateQueue.baseState = a5, t5.memoizedState = a5, t5.flags & 256) {
                  t5 = Us(e5, t5, r5, n5);
                  break e;
                }
                if (r5 !== i5) {
                  i5 = Vr(Error(`This root received an early update, before anything was able hydrate. Switched the entire root to client rendering.`), t5), ii(i5), t5 = Us(e5, t5, r5, n5);
                  break e;
                }
                for (e5 = t5.stateNode.containerInfo, e5 = e5.nodeType === 9 ? e5.body : e5.nodeName === `HTML` ? e5.ownerDocument.body : e5, n0 = rp(e5.firstChild), t0 = t5, K = true, a0 = null, r0 = false, i0 = null, o0 = true, n5 = ay(t5, null, r5, n5), t5.child = n5; n5; ) n5.flags = n5.flags & -3 | 134221824, n5 = n5.sibling;
              } else {
                if (ni(), r5 === i5) {
                  t5 = ic(e5, t5, n5);
                  break e;
                }
                ks(e5, t5, r5, n5);
              }
              t5 = t5.child;
            }
            return t5;
          case 26:
            return zs(e5, t5), e5 === null ? (n5 = yp(t5.type, null, t5.pendingProps, null)) ? t5.memoizedState = n5 : K || (t5.stateNode = Jd(t5.type, t5.pendingProps, xe2($m.current), t5)) : t5.memoizedState = yp(t5.type, e5.memoizedProps, t5.pendingProps, e5.memoizedState), null;
          case 27:
            return Te2(t5), e5 === null && K && (r5 = xe2($m.current), i5 = we2(), r5 = t5.stateNode = pp(t5.type, t5.pendingProps, r5, i5, false), r0 || (i5 = Vd(r5, t5.type, t5.pendingProps, i5), i5 !== null && (Yr(t5, 0).serverProps = i5)), t0 = t5, o0 = true, i5 = n0, cf(t5.type) ? (F6 = i5, n0 = rp(r5.firstChild)) : n0 = i5), ks(e5, t5, t5.pendingProps.children, n5), zs(e5, t5), e5 === null && (t5.flags |= 4194304), t5.child;
          case 5:
            return e5 === null && K && (a5 = we2(), r5 = en(t5.type, a5.ancestorInfo), i5 = n0, (o5 = !i5) || (o5 = Zf(i5, t5.type, t5.pendingProps, o0), o5 === null ? a5 = false : (t5.stateNode = o5, r0 || (a5 = Vd(o5, t5.type, t5.pendingProps, a5), a5 !== null && (Yr(t5, 0).serverProps = a5)), t0 = t5, n0 = rp(o5.firstChild), o0 = false, a5 = true), o5 = !a5), o5 && (r5 && Zr(t5, i5), Qr(t5))), Te2(t5), i5 = t5.type, a5 = t5.pendingProps, o5 = e5 === null ? null : e5.memoizedProps, r5 = a5.children, Xd(i5, a5) ? r5 = null : o5 !== null && Xd(i5, o5) && (t5.flags |= 32), t5.memoizedState !== null && (i5 = za(e5, t5, Ha, null, null, n5), $6._currentValue = i5), zs(e5, t5), ks(e5, t5, r5, n5), t5.child;
          case 6:
            return e5 === null && K && (n5 = t5.pendingProps, e5 = we2(), r5 = e5.ancestorInfo.current, n5 = r5 == null || tn(n5, r5.tag, e5.ancestorInfo.implicitRootScope), e5 = n0, (r5 = !e5) || (r5 = Qf(e5, t5.pendingProps, o0), r5 === null ? r5 = false : (t5.stateNode = r5, t0 = t5, n0 = null, r5 = true), r5 = !r5), r5 && (n5 && Zr(t5, e5), Qr(t5))), null;
          case 13:
            return qs(e5, t5, n5);
          case 4:
            return Se2(t5, t5.stateNode.containerInfo), r5 = t5.pendingProps, e5 === null ? t5.child = iy(t5, null, r5, n5) : ks(e5, t5, r5, n5), t5.child;
          case 11:
            return As(e5, t5, t5.type, t5.pendingProps, n5);
          case 7:
            return r5 = t5.pendingProps, zs(e5, t5), ks(e5, t5, r5, n5), t5.child;
          case 8:
            return ks(e5, t5, t5.pendingProps.children, n5), t5.child;
          case 12:
            return t5.flags |= 4, t5.flags |= 2048, r5 = t5.stateNode, r5.effectDuration = -0, r5.passiveEffectDuration = -0, ks(e5, t5, t5.pendingProps.children, n5), t5.child;
          case 10:
            return rc(e5, t5, n5);
          case 9:
            return i5 = t5.type._context, r5 = t5.pendingProps.children, typeof r5 != `function` && console.error(`A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it.`), pi(t5), i5 = mi(i5), r5 = Tv(r5, i5, void 0), t5.flags |= 1, ks(e5, t5, r5, n5), t5.child;
          case 14:
            return js(e5, t5, t5.type, t5.pendingProps, n5);
          case 15:
            return Ms(e5, t5, t5.type, t5.pendingProps, n5);
          case 19:
            return nc(e5, t5, n5);
          case 31:
            return Rs(e5, t5, n5);
          case 22:
            return Ns(e5, t5, n5, t5.pendingProps);
          case 24:
            return pi(t5), r5 = mi(_0), e5 === null ? (i5 = Wi(), i5 === null && (i5 = p4, a5 = _i(), i5.pooledCache = a5, vi(a5), a5 !== null && (i5.pooledCacheLanes |= n5), i5 = a5), t5.memoizedState = { parent: r5, cache: i5 }, pa(t5), si(t5, _0, i5)) : ((e5.lanes & n5) !== 0 && (ma(e5, t5), ba(t5, null, null, n5), ya()), i5 = e5.memoizedState, a5 = t5.memoizedState, i5.parent === r5 ? (r5 = a5.cache, si(t5, _0, r5), r5 !== i5.cache && ui(t5, [_0], n5, true)) : (i5 = { parent: r5, cache: r5 }, t5.memoizedState = i5, t5.lanes === 0 && (t5.memoizedState = t5.updateQueue.baseState = i5), si(t5, _0, r5))), ks(e5, t5, t5.pendingProps.children, n5), t5.child;
          case 30:
            return t5.stateNode === null && (t5.stateNode = { autoName: null, paired: null, clones: null, ref: null }), r5 = t5.pendingProps, r5.name != null && r5.name !== `auto` ? t5.flags |= e5 === null ? 18882560 : 18874368 : K && Wr(t5), r5.className !== void 0 && (i5 = typeof r5.className == `string` ? JSON.stringify(r5.className) : `{...}`, S22[i5] || (S22[i5] = true, console.error(`<ViewTransition> doesn't accept a "className" prop. It has been renamed to "default".
-   <ViewTransition className=%s>
+   <ViewTransition default=%s>`, i5, i5))), e5 !== null && e5.memoizedProps.name !== r5.name ? t5.flags |= 4194816 : zs(e5, t5), ks(e5, t5, r5.children, n5), t5.child;
          case 29:
            throw t5.pendingProps;
        }
        throw Error(`Unknown unit of work tag (` + t5.tag + `). This error is likely caused by a bug in React. Please file an issue.`);
      }
      function cc(e5) {
        e5.flags |= 4;
      }
      function lc(e5, t5, n5, r5, i5) {
        var a5;
        if ((a5 = (e5.mode & U1) !== W) && (a5 = n5 === null ? Pp(t5, r5) : Pp(t5, r5) && (r5.src !== n5.src || r5.srcSet !== n5.srcSet)), a5) {
          if (e5.flags |= 16777216, (i5 & 335544128) === i5) {
            if (e5.stateNode.complete) e5.flags |= 8192;
            else if (uu()) e5.flags |= 8192;
            else throw Yv = Gv, Uv;
          }
        } else e5.flags &= -16777217;
      }
      function uc(e5, t5) {
        if (t5.type !== `stylesheet` || (t5.state.loading & B6) !== I6) e5.flags &= -16777217;
        else if (e5.flags |= 16777216, !Fp(t5)) {
          if (uu()) e5.flags |= 8192;
          else throw Yv = Gv, Uv;
        }
      }
      function dc(e5, t5) {
        t5 !== null && (e5.flags |= 4), e5.flags & 16384 && (t5 = e5.tag === 22 ? 536870912 : Ye2(), e5.lanes |= t5, F4 |= t5);
      }
      function fc(e5, t5) {
        if (!K) switch (e5.tailMode) {
          case `visible`:
            break;
          case `collapsed`:
            for (var n5 = e5.tail, r5 = null; n5 !== null; ) n5.alternate !== null && (r5 = n5), n5 = n5.sibling;
            r5 === null ? t5 || e5.tail === null ? e5.tail = null : e5.tail.sibling = null : r5.sibling = null;
            break;
          default:
            for (t5 = e5.tail, n5 = null; t5 !== null; ) t5.alternate !== null && (n5 = t5), t5 = t5.sibling;
            n5 === null ? e5.tail = null : n5.sibling = null;
        }
      }
      function pc(e5) {
        var t5 = e5.alternate !== null && e5.alternate.child === e5.child, n5 = 0, r5 = 0;
        if (t5) {
          if ((e5.mode & G) !== W) {
            for (var i5 = e5.selfBaseDuration, a5 = e5.child; a5 !== null; ) n5 |= a5.lanes | a5.childLanes, r5 |= a5.subtreeFlags & 1206910976, r5 |= a5.flags & 1206910976, i5 += a5.treeBaseDuration, a5 = a5.sibling;
            e5.treeBaseDuration = i5;
          } else for (i5 = e5.child; i5 !== null; ) n5 |= i5.lanes | i5.childLanes, r5 |= i5.subtreeFlags & 1206910976, r5 |= i5.flags & 1206910976, i5.return = e5, i5 = i5.sibling;
        } else if ((e5.mode & G) !== W) {
          i5 = e5.actualDuration, a5 = e5.selfBaseDuration;
          for (var o5 = e5.child; o5 !== null; ) n5 |= o5.lanes | o5.childLanes, r5 |= o5.subtreeFlags, r5 |= o5.flags, i5 += o5.actualDuration, a5 += o5.treeBaseDuration, o5 = o5.sibling;
          e5.actualDuration = i5, e5.treeBaseDuration = a5;
        } else for (i5 = e5.child; i5 !== null; ) n5 |= i5.lanes | i5.childLanes, r5 |= i5.subtreeFlags, r5 |= i5.flags, i5.return = e5, i5 = i5.sibling;
        return e5.subtreeFlags |= r5, e5.childLanes = n5, t5;
      }
      function mc(e5, t5, n5) {
        var r5 = t5.pendingProps;
        switch (Gr(t5), t5.tag) {
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
          case 1:
            return pc(t5), null;
          case 3:
            return n5 = t5.stateNode, r5 = null, e5 !== null && (r5 = e5.memoizedState.cache), t5.memoizedState.cache !== r5 && (t5.flags |= 2048), ci(_0, t5), Ce2(t5), n5.pendingContext && (n5.context = n5.pendingContext, n5.pendingContext = null), (e5 === null || e5.child === null) && (ti(t5) ? (ai(), cc(t5)) : e5 === null || e5.memoizedState.isDehydrated && !(t5.flags & 256) || (t5.flags |= 1024, ri())), pc(t5), null;
          case 26:
            var i5 = t5.type, a5 = t5.memoizedState;
            return e5 === null ? (cc(t5), a5 === null ? (pc(t5), lc(t5, i5, null, r5, n5)) : (pc(t5), uc(t5, a5))) : a5 ? a5 === e5.memoizedState ? (pc(t5), t5.flags &= -16777217) : (cc(t5), pc(t5), uc(t5, a5)) : (e5 = e5.memoizedProps, e5 !== r5 && cc(t5), pc(t5), lc(t5, i5, e5, r5, n5)), null;
          case 27:
            if (Ee2(t5), n5 = xe2($m.current), i5 = t5.type, e5 !== null && t5.stateNode != null) e5.memoizedProps !== r5 && cc(t5);
            else {
              if (!r5) {
                if (t5.stateNode === null) throw Error(`We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.`);
                return pc(t5), t5.subtreeFlags &= -33554433, null;
              }
              e5 = we2(), ti(t5) ? $r(t5, e5) : (e5 = pp(i5, r5, n5, e5, true), t5.stateNode = e5, cc(t5));
            }
            return pc(t5), t5.subtreeFlags &= -33554433, null;
          case 5:
            if (Ee2(t5), i5 = t5.type, e5 !== null && t5.stateNode != null) e5.memoizedProps !== r5 && cc(t5);
            else {
              if (!r5) {
                if (t5.stateNode === null) throw Error(`We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.`);
                return pc(t5), t5.subtreeFlags &= -33554433, null;
              }
              var o5 = we2();
              if (ti(t5)) $r(t5, o5);
              else {
                switch (a5 = xe2($m.current), en(i5, o5.ancestorInfo), o5 = o5.context, a5 = Gd(a5), o5) {
                  case v6:
                    a5 = a5.createElementNS(Ig, i5);
                    break;
                  case y6:
                    a5 = a5.createElementNS(Fg, i5);
                    break;
                  default:
                    switch (i5) {
                      case `svg`:
                        a5 = a5.createElementNS(Ig, i5);
                        break;
                      case `math`:
                        a5 = a5.createElementNS(Fg, i5);
                        break;
                      case `script`:
                        a5 = a5.createElement(`div`), S6 || Yd(r5) || (console.error(`Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template).`), S6 = true), a5.innerHTML = `<script><\/script>`, a5 = a5.removeChild(a5.firstChild);
                        break;
                      case `select`:
                        a5 = typeof r5.is == `string` ? a5.createElement(`select`, { is: r5.is }) : a5.createElement(`select`), r5.multiple ? a5.multiple = true : r5.size && (a5.size = r5.size);
                        break;
                      default:
                        a5 = typeof r5.is == `string` ? a5.createElement(i5, { is: r5.is }) : a5.createElement(i5), i5.indexOf(`-`) === -1 && (i5 !== i5.toLowerCase() && console.error(`<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.`, i5), Object.prototype.toString.call(a5) !== `[object HTMLUnknownElement]` || hh.call(C6, i5) || (C6[i5] = true, console.error(`The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.`, i5)));
                    }
                }
                a5[Wh] = t5, a5[Gh] = r5;
                e: for (o5 = t5.child; o5 !== null; ) {
                  if (o5.tag === 5 || o5.tag === 6) a5.appendChild(o5.stateNode);
                  else if (o5.tag !== 4 && o5.tag !== 27 && o5.child !== null) {
                    o5.child.return = o5, o5 = o5.child;
                    continue;
                  }
                  if (o5 === t5) break;
                  for (; o5.sibling === null; ) {
                    if (o5.return === null || o5.return === t5) break e;
                    o5 = o5.return;
                  }
                  o5.sibling.return = o5.return, o5 = o5.sibling;
                }
                switch (t5.stateNode = a5, jd(a5, i5, r5), i5) {
                  case `button`:
                  case `input`:
                  case `select`:
                  case `textarea`:
                    r5 = !!r5.autoFocus;
                    break;
                  case `img`:
                    r5 = true;
                    break;
                  default:
                    r5 = false;
                }
                r5 && cc(t5);
              }
            }
            return pc(t5), t5.subtreeFlags &= -33554433, lc(t5, t5.type, e5 === null ? null : e5.memoizedProps, t5.pendingProps, n5), null;
          case 6:
            if (e5 && t5.stateNode != null) e5.memoizedProps !== r5 && cc(t5);
            else {
              if (typeof r5 != `string` && t5.stateNode === null) throw Error(`We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.`);
              if (e5 = xe2($m.current), n5 = we2(), ti(t5)) {
                if (e5 = t5.stateNode, n5 = t5.memoizedProps, i5 = !r0, r5 = null, a5 = t0, a5 !== null) switch (a5.tag) {
                  case 3:
                    i5 && (i5 = ap(e5, n5, r5), i5 !== null && (Yr(t5, 0).serverProps = i5));
                    break;
                  case 27:
                  case 5:
                    r5 = a5.memoizedProps, i5 && (i5 = ap(e5, n5, r5), i5 !== null && (Yr(t5, 0).serverProps = i5));
                }
                e5[Wh] = t5, e5 = !!(e5.nodeValue === n5 || r5 !== null && true === r5.suppressHydrationWarning || Od(e5.nodeValue, n5)), e5 || Qr(t5, true);
              } else i5 = n5.ancestorInfo.current, i5 != null && tn(r5, i5.tag, n5.ancestorInfo.implicitRootScope), e5 = Gd(e5).createTextNode(r5), e5[Wh] = t5, t5.stateNode = e5;
            }
            return pc(t5), null;
          case 31:
            if (n5 = t5.memoizedState, e5 === null || e5.memoizedState !== null) {
              if (r5 = ti(t5), n5 !== null) {
                if (e5 === null) {
                  if (!r5) throw Error(`A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.`);
                  if (e5 = t5.memoizedState, e5 = e5 === null ? null : e5.dehydrated, !e5) throw Error(`Expected to have a hydrated activity instance. This error is likely caused by a bug in React. Please file an issue.`);
                  e5[Wh] = t5, pc(t5), (t5.mode & G) !== W && n5 !== null && (e5 = t5.child, e5 !== null && (t5.treeBaseDuration -= e5.treeBaseDuration));
                } else ai(), ni(), !(t5.flags & 128) && (n5 = t5.memoizedState = null), t5.flags |= 4, pc(t5), (t5.mode & G) !== W && n5 !== null && (e5 = t5.child, e5 !== null && (t5.treeBaseDuration -= e5.treeBaseDuration));
                e5 = false;
              } else n5 = ri(), e5 !== null && e5.memoizedState !== null && (e5.memoizedState.hydrationErrors = n5), e5 = true;
              if (!e5) return t5.flags & 256 ? (ja(t5), t5) : (ja(t5), null);
              if (t5.flags & 128) throw Error(`Client rendering an Activity suspended it again. This is a bug in React.`);
            }
            return pc(t5), null;
          case 13:
            if (r5 = t5.memoizedState, e5 === null || e5.memoizedState !== null && e5.memoizedState.dehydrated !== null) {
              if (i5 = r5, a5 = ti(t5), i5 !== null && i5.dehydrated !== null) {
                if (e5 === null) {
                  if (!a5) throw Error(`A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.`);
                  if (a5 = t5.memoizedState, a5 = a5 === null ? null : a5.dehydrated, !a5) throw Error(`Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.`);
                  a5[Wh] = t5, pc(t5), (t5.mode & G) !== W && i5 !== null && (i5 = t5.child, i5 !== null && (t5.treeBaseDuration -= i5.treeBaseDuration));
                } else ai(), ni(), !(t5.flags & 128) && (i5 = t5.memoizedState = null), t5.flags |= 4, pc(t5), (t5.mode & G) !== W && i5 !== null && (i5 = t5.child, i5 !== null && (t5.treeBaseDuration -= i5.treeBaseDuration));
                i5 = false;
              } else i5 = ri(), e5 !== null && e5.memoizedState !== null && (e5.memoizedState.hydrationErrors = i5), i5 = true;
              if (!i5) return t5.flags & 256 ? (ja(t5), t5) : (ja(t5), null);
            }
            return ja(t5), t5.flags & 128 ? (t5.lanes = n5, (t5.mode & G) !== W && Bi(t5), t5) : (n5 = r5 !== null, e5 = e5 !== null && e5.memoizedState !== null, n5 && (r5 = t5.child, i5 = null, r5.alternate !== null && r5.alternate.memoizedState !== null && r5.alternate.memoizedState.cachePool !== null && (i5 = r5.alternate.memoizedState.cachePool.pool), a5 = null, r5.memoizedState !== null && r5.memoizedState.cachePool !== null && (a5 = r5.memoizedState.cachePool.pool), a5 !== i5 && (r5.flags |= 2048)), n5 !== e5 && n5 && (t5.child.flags |= 8192), dc(t5, t5.updateQueue), pc(t5), (t5.mode & G) !== W && n5 && (e5 = t5.child, e5 !== null && (t5.treeBaseDuration -= e5.treeBaseDuration)), null);
          case 4:
            return Ce2(t5), e5 === null && pd(t5.stateNode.containerInfo), t5.flags |= 67108864, pc(t5), null;
          case 10:
            return ci(t5.type, t5), pc(t5), null;
          case 19:
            if (Na(t5), r5 = t5.memoizedState, r5 === null) return pc(t5), null;
            if (i5 = !!(t5.flags & 128), a5 = r5.rendering, a5 === null) {
              if (i5) fc(r5, false);
              else {
                if (A4 !== a4 || e5 !== null && e5.flags & 128) for (e5 = t5.child; e5 !== null; ) {
                  if (a5 = Pa(e5), a5 !== null) {
                    for (t5.flags |= 128, fc(r5, false), e5 = a5.updateQueue, t5.updateQueue = e5, dc(t5, e5), t5.subtreeFlags = 0, e5 = n5, n5 = t5.child; n5 !== null; ) Pr(n5, e5), n5 = n5.sibling;
                    return Ma(t5, by.current & vy | yy), K && Hr(t5, r5.treeForkCount), t5.child;
                  }
                  e5 = e5.sibling;
                }
                r5.tail !== null && bh() > H4 && (t5.flags |= 128, i5 = true, fc(r5, false), t5.lanes = 4194304);
              }
            } else {
              if (!i5) {
                if (e5 = Pa(a5), e5 !== null) {
                  if (t5.flags |= 128, i5 = true, e5 = e5.updateQueue, t5.updateQueue = e5, dc(t5, e5), fc(r5, true), r5.tail === null && r5.tailMode !== `collapsed` && r5.tailMode !== `visible` && !a5.alternate && !K) return pc(t5), null;
                } else 2 * bh() - r5.renderingStartTime > H4 && n5 !== 536870912 && (t5.flags |= 128, i5 = true, fc(r5, false), t5.lanes = 4194304);
              }
              r5.isBackwards ? (a5.sibling = t5.child, t5.child = a5) : (e5 = r5.last, e5 === null ? t5.child = a5 : e5.sibling = a5, r5.last = a5);
            }
            if (r5.tail !== null) {
              e5 = r5.tail;
              e: {
                for (n5 = e5; n5 !== null; ) {
                  if (n5.alternate !== null) {
                    n5 = false;
                    break e;
                  }
                  n5 = n5.sibling;
                }
                n5 = true;
              }
              return r5.rendering = e5, r5.tail = e5.sibling, r5.renderingStartTime = bh(), e5.sibling = null, a5 = by.current, a5 = i5 ? a5 & vy | yy : a5 & vy, r5.tailMode === `visible` || r5.tailMode === `collapsed` || !n5 || K ? Ma(t5, a5) : (n5 = a5, be2(gy, t5, t5), be2(by, n5, t5), _y === null && (_y = t5)), K && Hr(t5, r5.treeForkCount), e5;
            }
            return pc(t5), null;
          case 22:
          case 23:
            return ja(t5), Ea(t5), r5 = t5.memoizedState !== null, e5 === null ? r5 && (t5.flags |= 8192) : e5.memoizedState !== null !== r5 && (t5.flags |= 8192), r5 ? n5 & 536870912 && !(t5.flags & 128) && (pc(t5), t5.subtreeFlags & 6 && (t5.flags |= 8192)) : pc(t5), n5 = t5.updateQueue, n5 !== null && dc(t5, n5.retryQueue), n5 = null, e5 !== null && e5.memoizedState !== null && e5.memoizedState.cachePool !== null && (n5 = e5.memoizedState.cachePool.pool), r5 = null, t5.memoizedState !== null && t5.memoizedState.cachePool !== null && (r5 = t5.memoizedState.cachePool.pool), r5 !== n5 && (t5.flags |= 2048), e5 !== null && C2(fv, t5), null;
          case 24:
            return n5 = null, e5 !== null && (n5 = e5.memoizedState.cache), t5.memoizedState.cache !== n5 && (t5.flags |= 2048), ci(_0, t5), pc(t5), null;
          case 25:
            return null;
          case 30:
            return t5.flags |= 33554432, pc(t5), null;
        }
        throw Error(`Unknown unit of work tag (` + t5.tag + `). This error is likely caused by a bug in React. Please file an issue.`);
      }
      function hc(e5, t5) {
        switch (Gr(t5), t5.tag) {
          case 1:
            return e5 = t5.flags, e5 & 65536 ? (t5.flags = e5 & -65537 | 128, (t5.mode & G) !== W && Bi(t5), t5) : null;
          case 3:
            return ci(_0, t5), Ce2(t5), e5 = t5.flags, e5 & 65536 && !(e5 & 128) ? (t5.flags = e5 & -65537 | 128, t5) : null;
          case 26:
          case 27:
          case 5:
            return Ee2(t5), null;
          case 31:
            if (t5.memoizedState !== null) {
              if (ja(t5), t5.alternate === null) throw Error(`Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.`);
              ni();
            }
            return e5 = t5.flags, e5 & 65536 ? (t5.flags = e5 & -65537 | 128, (t5.mode & G) !== W && Bi(t5), t5) : null;
          case 13:
            if (ja(t5), e5 = t5.memoizedState, e5 !== null && e5.dehydrated !== null) {
              if (t5.alternate === null) throw Error(`Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.`);
              ni();
            }
            return e5 = t5.flags, e5 & 65536 ? (t5.flags = e5 & -65537 | 128, (t5.mode & G) !== W && Bi(t5), t5) : null;
          case 19:
            return Na(t5), e5 = t5.flags, e5 & 65536 ? (t5.flags = e5 & -65537 | 128, e5 = t5.memoizedState, e5 !== null && (e5.rendering = null, e5.tail = null), t5.flags |= 4, t5) : null;
          case 4:
            return Ce2(t5), null;
          case 10:
            return ci(t5.type, t5), null;
          case 22:
          case 23:
            return ja(t5), Ea(t5), e5 !== null && C2(fv, t5), e5 = t5.flags, e5 & 65536 ? (t5.flags = e5 & -65537 | 128, (t5.mode & G) !== W && Bi(t5), t5) : null;
          case 24:
            return ci(_0, t5), null;
          default:
            return null;
        }
      }
      function gc(e5, t5) {
        switch (Gr(t5), t5.tag) {
          case 3:
            ci(_0, t5), Ce2(t5);
            break;
          case 26:
          case 27:
          case 5:
            Ee2(t5);
            break;
          case 4:
            Ce2(t5);
            break;
          case 31:
            t5.memoizedState !== null && ja(t5);
            break;
          case 13:
            ja(t5);
            break;
          case 19:
            Na(t5);
            break;
          case 10:
            ci(t5.type, t5);
            break;
          case 22:
          case 23:
            ja(t5), Ea(t5), e5 !== null && C2(fv, t5);
            break;
          case 24:
            ci(_0, t5);
        }
      }
      function _c(e5) {
        return (e5.mode & G) !== W;
      }
      function vc(e5, t5) {
        _c(e5) ? (zi(), bc(t5, e5), Li()) : bc(t5, e5);
      }
      function yc(e5, t5, n5) {
        _c(e5) ? (zi(), xc(n5, e5, t5), Li()) : xc(n5, e5, t5);
      }
      function bc(e5, t5) {
        try {
          var n5 = t5.updateQueue, r5 = n5 === null ? null : n5.lastEffect;
          if (r5 !== null) {
            var i5 = r5.next;
            n5 = i5;
            do {
              if ((n5.tag & e5) === e5 && (r5 = void 0, (e5 & Cy) !== xy && (T3 = true), r5 = T2(t5, Lv, n5), (e5 & Cy) !== xy && (T3 = false), r5 !== void 0 && typeof r5 != `function`)) {
                var a5 = void 0;
                a5 = (n5.tag & wy) === 0 ? (n5.tag & Cy) === 0 ? `useEffect` : `useInsertionEffect` : `useLayoutEffect`;
                var o5 = void 0;
                o5 = r5 === null ? ` You returned null. If your effect does not require clean up, return undefined (or nothing).` : typeof r5.then == `function` ? `

It looks like you wrote ` + a5 + `(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:

` + a5 + `(() => {
  async function fetchData() {
    // You can await here
    const response = await MyAPI.getData(someId);
    // ...
  }
  fetchData();
}, [someId]); // Or [] if effect doesn't need props or state

Learn more about data fetching with Hooks: https://react.dev/link/hooks-data-fetching` : ` You returned: ` + r5, T2(t5, function(e7, t7) {
                  console.error(`%s must not return anything besides a function, which is used for clean-up.%s`, e7, t7);
                }, a5, o5);
              }
              n5 = n5.next;
            } while (n5 !== i5);
          }
        } catch (e7) {
          zu(t5, t5.return, e7);
        }
      }
      function xc(e5, t5, n5) {
        try {
          var r5 = t5.updateQueue, i5 = r5 === null ? null : r5.lastEffect;
          if (i5 !== null) {
            var a5 = i5.next;
            r5 = a5;
            do {
              if ((r5.tag & e5) === e5) {
                var o5 = r5.inst, s5 = o5.destroy;
                s5 !== void 0 && (o5.destroy = void 0, (e5 & Cy) !== xy && (T3 = true), i5 = t5, T2(i5, zv, i5, n5, s5), (e5 & Cy) !== xy && (T3 = false));
              }
              r5 = r5.next;
            } while (r5 !== a5);
          }
        } catch (e7) {
          zu(t5, t5.return, e7);
        }
      }
      function Sc(e5, t5) {
        _c(e5) ? (zi(), bc(t5, e5), Li()) : bc(t5, e5);
      }
      function Cc(e5, t5, n5) {
        _c(e5) ? (zi(), xc(n5, e5, t5), Li()) : xc(n5, e5, t5);
      }
      function wc(e5) {
        var t5 = e5.updateQueue;
        if (t5 !== null) {
          var n5 = e5.stateNode;
          e5.type.defaultProps || `ref` in e5.memoizedProps || y22 || (n5.props !== e5.memoizedProps && console.error("Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", S2(e5) || `instance`), n5.state !== e5.memoizedState && console.error("Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", S2(e5) || `instance`));
          try {
            T2(e5, Ca, t5, n5);
          } catch (t7) {
            zu(e5, e5.return, t7);
          }
        }
      }
      function Tc(e5, t5, n5) {
        return e5.getSnapshotBeforeUpdate(t5, n5);
      }
      function Ec(e5, t5) {
        var n5 = t5.memoizedProps, r5 = t5.memoizedState;
        t5 = e5.stateNode, e5.type.defaultProps || `ref` in e5.memoizedProps || y22 || (t5.props !== e5.memoizedProps && console.error("Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", S2(e5) || `instance`), t5.state !== e5.memoizedState && console.error("Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", S2(e5) || `instance`));
        try {
          var i5 = ys(e5.type, n5), a5 = T2(e5, Tc, t5, i5, r5);
          n5 = T22, a5 !== void 0 || n5.has(e5.type) || (n5.add(e5.type), T2(e5, function() {
            console.error(`%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.`, S2(e5));
          })), t5.__reactInternalSnapshotBeforeUpdate = a5;
        } catch (t7) {
          zu(e5, e5.return, t7);
        }
      }
      function Dc(e5, t5, n5) {
        n5.props = ys(e5.type, e5.memoizedProps), n5.state = e5.memoizedState, _c(e5) ? (zi(), T2(e5, Fv, e5, t5, n5), Li()) : T2(e5, Fv, e5, t5, n5);
      }
      function Oc(e5) {
        var t5 = e5.ref;
        if (t5 !== null) {
          switch (e5.tag) {
            case 26:
            case 27:
            case 5:
              var n5 = e5.stateNode;
              break;
            case 30:
              n5 = e5.stateNode;
              var r5 = er(e5.memoizedProps, n5);
              (n5.ref === null || n5.ref.name !== r5) && (n5.ref = Af(r5)), n5 = n5.ref;
              break;
            case 7:
              e5.stateNode === null && (n5 = new jf(e5), ae2(e5, Kf, n5), e5.stateNode = n5), n5 = e5.stateNode;
              break;
            default:
              n5 = e5.stateNode;
          }
          if (typeof t5 == `function`) {
            if (_c(e5)) try {
              zi(), e5.refCleanup = t5(n5);
            } finally {
              Li();
            }
            else e5.refCleanup = t5(n5);
          } else typeof t5 == `string` ? console.error(`String refs are no longer supported.`) : t5.hasOwnProperty(`current`) || console.error(`Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().`, S2(e5)), t5.current = n5;
        }
      }
      function kc(e5, t5) {
        try {
          T2(e5, Oc, e5);
        } catch (n5) {
          zu(e5, t5, n5);
        }
      }
      function Ac(e5, t5) {
        var n5 = e5.ref, r5 = e5.refCleanup;
        if (n5 !== null) {
          if (typeof r5 == `function`) try {
            if (_c(e5)) try {
              zi(), T2(e5, r5);
            } finally {
              Li(e5);
            }
            else T2(e5, r5);
          } catch (n7) {
            zu(e5, t5, n7);
          } finally {
            e5.refCleanup = null, e5 = e5.alternate, e5 != null && (e5.refCleanup = null);
          }
          else if (typeof n5 == `function`) try {
            if (_c(e5)) try {
              zi(), T2(e5, n5, null);
            } finally {
              Li(e5);
            }
            else T2(e5, n5, null);
          } catch (n7) {
            zu(e5, t5, n7);
          }
          else n5.current = null;
        }
      }
      function jc(e5, t5, n5, r5) {
        var i5 = e5.memoizedProps, a5 = i5.id, o5 = i5.onCommit;
        i5 = i5.onRender, t5 = t5 === null ? `mount` : `update`, av && (t5 = `nested-update`), typeof i5 == `function` && i5(a5, t5, e5.actualDuration, e5.treeBaseDuration, e5.actualStartTime, n5), typeof o5 == `function` && o5(a5, t5, r5, n5);
      }
      function Mc(e5, t5, n5, r5) {
        var i5 = e5.memoizedProps;
        e5 = i5.id, i5 = i5.onPostCommit, t5 = t5 === null ? `mount` : `update`, av && (t5 = `nested-update`), typeof i5 == `function` && i5(e5, t5, r5, n5);
      }
      function Nc(e5, t5) {
        if ((e5.tag === 5 || e5.tag === 27 || e5.tag === 6) && e5.alternate === null && t5 !== null) for (var n5 = 0; n5 < t5.length; n5++) Jf(e5.stateNode, t5[n5]);
      }
      function Pc(e5) {
        for (var t5 = e5.return; t5 !== null && (Lc(t5) && Jf(e5.stateNode, t5.stateNode), !Ic(t5)); ) t5 = t5.return;
      }
      function Fc(e5) {
        for (var t5 = e5.return; t5 !== null && (Lc(t5) && Yf(e5.stateNode, t5.stateNode), !Ic(t5)); ) t5 = t5.return;
      }
      function Ic(e5) {
        return e5.tag === 5 || e5.tag === 3 || e5.tag === 27;
      }
      function Lc(e5) {
        return e5 && e5.tag === 7 && e5.stateNode !== null;
      }
      function Rc(e5) {
        var t5 = e5.type, n5 = e5.memoizedProps, r5 = e5.stateNode;
        try {
          T2(e5, tf, r5, t5, n5, e5);
        } catch (t7) {
          zu(e5, e5.return, t7);
        }
      }
      function zc(e5, t5, n5) {
        try {
          T2(e5, rf, e5.stateNode, e5.type, n5, t5, e5);
        } catch (t7) {
          zu(e5, e5.return, t7);
        }
      }
      function Bc(e5) {
        return e5.tag === 5 || e5.tag === 3 || e5.tag === 26 || e5.tag === 27 && cf(e5.type) || e5.tag === 4;
      }
      function Vc(e5) {
        e: for (; ; ) {
          for (; e5.sibling === null; ) {
            if (e5.return === null || Bc(e5.return)) return null;
            e5 = e5.return;
          }
          for (e5.sibling.return = e5.return, e5 = e5.sibling; e5.tag !== 5 && e5.tag !== 6 && e5.tag !== 18; ) {
            if (e5.tag === 27 && cf(e5.type) || e5.flags & 2 || e5.child === null || e5.tag === 4) continue e;
            e5.child.return = e5, e5 = e5.child;
          }
          if (!(e5.flags & 2)) return e5.stateNode;
        }
      }
      function Hc(e5, t5, n5, r5) {
        var i5 = e5.tag;
        if (i5 === 5 || i5 === 6) i5 = e5.stateNode, t5 ? (sf(n5), (n5.nodeType === 9 ? n5.body : n5.nodeName === `HTML` ? n5.ownerDocument.body : n5).insertBefore(i5, t5)) : (sf(n5), t5 = n5.nodeType === 9 ? n5.body : n5.nodeName === `HTML` ? n5.ownerDocument.body : n5, t5.appendChild(i5), i5 = n5._reactRootContainer, i5 != null || t5.onclick !== null || (t5.onclick = mn)), Nc(e5, r5), og = true;
        else if (i5 !== 4 && (i5 === 27 && (Nc(e5, r5), r5 = null, cf(e5.type) && (n5 = e5.stateNode, t5 = null)), e5 = e5.child, e5 !== null)) for (Hc(e5, t5, n5, r5), e5 = e5.sibling; e5 !== null; ) Hc(e5, t5, n5, r5), e5 = e5.sibling;
      }
      function Uc(e5, t5, n5, r5) {
        var i5 = e5.tag;
        if (i5 === 5 || i5 === 6) i5 = e5.stateNode, t5 ? n5.insertBefore(i5, t5) : n5.appendChild(i5), Nc(e5, r5), og = true;
        else if (i5 !== 4 && (i5 === 27 && (Nc(e5, r5), r5 = null, cf(e5.type) && (n5 = e5.stateNode)), e5 = e5.child, e5 !== null)) for (Uc(e5, t5, n5, r5), e5 = e5.sibling; e5 !== null; ) Uc(e5, t5, n5, r5), e5 = e5.sibling;
      }
      function Wc(e5) {
        for (var t5, n5 = e5.return; n5 !== null; ) {
          if (Bc(n5)) {
            t5 = n5;
            break;
          }
          n5 = n5.return;
        }
        n5 = null;
        for (var r5 = e5.return; r5 !== null; ) {
          if (Lc(r5)) {
            var i5 = r5.stateNode;
            n5 === null ? n5 = [i5] : n5.push(i5);
          }
          if (Ic(r5)) break;
          r5 = r5.return;
        }
        if (t5 == null) throw Error(`Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.`);
        switch (t5.tag) {
          case 27:
            t5 = t5.stateNode, r5 = Vc(e5), Uc(e5, r5, t5, n5);
            break;
          case 5:
            r5 = t5.stateNode, t5.flags & 32 && (af(r5), t5.flags &= -33), t5 = Vc(e5), Uc(e5, t5, r5, n5);
            break;
          case 3:
          case 4:
            t5 = t5.stateNode.containerInfo, r5 = Vc(e5), Hc(e5, r5, t5, n5);
            break;
          default:
            throw Error(`Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.`);
        }
      }
      function Gc(e5) {
        var t5 = e5.stateNode, n5 = e5.memoizedProps;
        try {
          T2(e5, mp, e5.type, n5, t5, e5);
        } catch (t7) {
          zu(e5, e5.return, t7);
        }
      }
      function Kc(e5) {
        (e5.tag === 30 || e5.subtreeFlags & 33554432) && (E22 = true);
      }
      function qc() {
        var e5 = O22;
        return O22 = null, e5;
      }
      function Jc(e5, t5, n5, r5, i5) {
        return k22 = 0, (t5 = Yc(e5.child, t5, n5, r5, i5)) && e5._debugTask != null && nv === null && (nv = e5._debugTask), t5;
      }
      function Yc(e5, t5, n5, r5, i5) {
        for (var a5 = false; e5 !== null; ) {
          if (e5.tag === 5) {
            var o5 = e5.stateNode;
            if (r5 !== null) {
              var s5 = Cf(o5);
              r5.push(s5), s5.view && (a5 = true);
            } else a5 || Cf(o5).view && (a5 = true);
            E22 = true, bf(o5, k22 === 0 ? t5 : t5 + `_` + k22, n5), k22++;
          } else e5.tag === 22 && e5.memoizedState !== null || e5.tag === 30 && i5 || Yc(e5.child, t5, n5, r5, i5) && (a5 = true);
          e5 = e5.sibling;
        }
        return a5;
      }
      function Xc(e5, t5) {
        for (; e5 !== null; ) e5.tag === 5 ? xf(e5.stateNode, e5.memoizedProps) : e5.tag === 22 && e5.memoizedState !== null || e5.tag === 30 && t5 || Xc(e5.child, t5), e5 = e5.sibling;
      }
      function Zc(e5) {
        if (e5.subtreeFlags & 18874368) for (e5 = e5.child; e5 !== null; ) {
          if ((e5.tag !== 22 || e5.memoizedState === null) && (Zc(e5), e5.tag === 30 && e5.flags & 18874368 && e5.stateNode.paired)) {
            var t5 = e5.memoizedProps;
            if (t5.name == null || t5.name === `auto`) throw Error(`Found a pair with an auto name. This is a bug in React.`);
            var n5 = t5.name;
            t5 = nr(t5.default, t5.share), t5 !== `none` && (Jc(e5, n5, t5, null, false) || Xc(e5.child, false));
          }
          e5 = e5.sibling;
        }
      }
      function Qc(e5, t5) {
        if (e5.tag === 30) {
          var n5 = e5.stateNode, r5 = e5.memoizedProps, i5 = er(r5, n5), a5 = nr(r5.default, n5.paired ? r5.share : r5.enter);
          a5 === `none` ? Zc(e5) : Jc(e5, i5, a5, null, false) ? (Zc(e5), n5.paired || t5 || $l(e5, r5.onEnter)) : Xc(e5.child, false);
        } else if (e5.subtreeFlags & 33554432) for (e5 = e5.child; e5 !== null; ) Qc(e5, t5), e5 = e5.sibling;
        else Zc(e5);
      }
      function $c(e5) {
        if (D22 !== null && D22.size !== 0) {
          var t5 = D22;
          if (e5.subtreeFlags & 18874368) for (e5 = e5.child; e5 !== null; ) {
            if (e5.tag !== 22 || e5.memoizedState === null) {
              if (e5.tag === 30 && e5.flags & 18874368) {
                var n5 = e5.memoizedProps, r5 = n5.name;
                if (r5 != null && r5 !== `auto`) {
                  var i5 = t5.get(r5);
                  if (i5 !== void 0) {
                    var a5 = nr(n5.default, n5.share);
                    if (a5 !== `none` && (Jc(e5, r5, a5, null, false) ? (a5 = e5.stateNode, i5.paired = a5, a5.paired = i5, $l(e5, n5.onShare)) : Xc(e5.child, false)), t5.delete(r5), t5.size === 0) break;
                  }
                }
              }
              $c(e5);
            }
            e5 = e5.sibling;
          }
        }
      }
      function el(e5) {
        if (e5.tag === 30) {
          var t5 = e5.memoizedProps, n5 = er(t5, e5.stateNode), r5 = D22 === null ? void 0 : D22.get(n5), i5 = nr(t5.default, r5 === void 0 ? t5.exit : t5.share);
          i5 !== `none` && (Jc(e5, n5, i5, null, false) ? r5 === void 0 ? $l(e5, t5.onExit) : (i5 = e5.stateNode, r5.paired = i5, i5.paired = r5, D22.delete(n5), $l(e5, t5.onShare)) : Xc(e5.child, false)), D22 !== null && $c(e5);
        } else if (e5.subtreeFlags & 33554432) for (e5 = e5.child; e5 !== null; ) el(e5), e5 = e5.sibling;
        else D22 !== null && $c(e5);
      }
      function tl(e5) {
        for (e5 = e5.child; e5 !== null; ) {
          if (e5.tag === 30) {
            var t5 = e5.memoizedProps, n5 = er(t5, e5.stateNode);
            t5 = nr(t5.default, t5.update), e5.flags &= -5, t5 !== `none` && Jc(e5, n5, t5, e5.memoizedState = [], false);
          } else e5.subtreeFlags & 33554432 && tl(e5);
          e5 = e5.sibling;
        }
      }
      function nl(e5) {
        if (e5.subtreeFlags & 18874368) for (e5 = e5.child; e5 !== null; ) {
          if (e5.tag !== 22 || e5.memoizedState === null) {
            if (e5.tag === 30 && e5.flags & 18874368) {
              var t5 = e5.stateNode;
              t5.paired !== null && (t5.paired = null, Xc(e5.child, false));
            }
            nl(e5);
          }
          e5 = e5.sibling;
        }
      }
      function rl(e5) {
        if (e5.tag === 30) e5.stateNode.paired = null, Xc(e5.child, false), nl(e5);
        else if (e5.subtreeFlags & 33554432) for (e5 = e5.child; e5 !== null; ) rl(e5), e5 = e5.sibling;
        else nl(e5);
      }
      function il(e5) {
        for (e5 = e5.child; e5 !== null; ) e5.tag === 30 ? Xc(e5.child, false) : e5.subtreeFlags & 33554432 && il(e5), e5 = e5.sibling;
      }
      function al(e5, t5, n5, r5, i5, a5, o5) {
        for (var s5 = false; t5 !== null; ) {
          if (t5.tag === 5) {
            var c5 = t5.stateNode;
            if (a5 !== null && k22 < a5.length) {
              var l5 = a5[k22], u5 = Cf(c5);
              (l5.view || u5.view) && (s5 = true);
              var d5;
              if (d5 = !(e5.flags & 4)) {
                if (u5.clip) d5 = true;
                else {
                  d5 = l5.rect;
                  var f5 = u5.rect;
                  d5 = d5.y !== f5.y || d5.x !== f5.x || d5.height !== f5.height || d5.width !== f5.width;
                }
              }
              d5 && (e5.flags |= 4), u5.abs ? u5 = !l5.abs : (l5 = l5.rect, u5 = u5.rect, u5 = l5.height !== u5.height || l5.width !== u5.width), u5 && (e5.flags |= 32);
            } else e5.flags |= 32;
            e5.flags & 4 && bf(c5, k22 === 0 ? n5 : n5 + `_` + k22, i5), s5 && e5.flags & 4 || (O22 === null && (O22 = []), O22.push(c5, k22 === 0 ? r5 : r5 + `_` + k22, t5.memoizedProps)), k22++;
          } else (t5.tag !== 22 || t5.memoizedState === null) && (t5.tag === 30 && o5 ? e5.flags |= t5.flags & 32 : al(e5, t5.child, n5, r5, i5, a5, o5) && (s5 = true));
          t5 = t5.sibling;
        }
        return s5;
      }
      function ol(e5, t5) {
        for (e5 = e5.child; e5 !== null; ) {
          if (e5.tag === 30) {
            var n5 = e5.memoizedProps, r5 = e5.stateNode, i5 = er(n5, r5), a5 = nr(n5.default, n5.update);
            if (t5) {
              r5 = r5.clones;
              var o5 = r5 === null ? null : r5.map(wf);
            } else o5 = e5.memoizedState, e5.memoizedState = null;
            r5 = e5;
            var s5 = e5.child, c5 = i5;
            k22 = 0, a5 = al(r5, s5, c5, i5, a5, o5, false), e5.flags & 4 && a5 && (t5 || $l(e5, n5.onUpdate));
          } else e5.subtreeFlags & 33554432 && ol(e5, t5);
          e5 = e5.sibling;
        }
      }
      function sl(e5) {
        var t5 = e5.memoizedProps.name;
        if (t5 != null && t5 !== `auto`) {
          var n5 = A22.get(t5);
          if (n5 !== void 0) {
            if (n5 !== e5 && n5 !== e5.alternate && !j22[t5]) {
              j22[t5] = true;
              var r5 = JSON.stringify(t5);
              T2(e5, function() {
                console.error(`There are two <ViewTransition name=%s> components with the same name mounted at the same time. This is not supported and will cause View Transitions to error. Try to use a more unique name e.g. by using a namespace prefix and adding the id of an item to the name.`, r5);
              }), T2(n5, function() {
                console.error(`The existing <ViewTransition name=%s> duplicate has this stack trace.`, r5);
              });
            }
          } else A22.set(t5, e5);
        }
      }
      function cl(e5) {
        var t5 = e5.memoizedProps.name;
        if (t5 != null && t5 !== `auto`) {
          var n5 = A22.get(t5);
          n5 === void 0 || n5 !== e5 && n5 !== e5.alternate || A22.delete(t5);
        }
      }
      function ll(e5, t5) {
        return t5.tag === 31 ? (t5 = t5.memoizedState, e5.memoizedState !== null && t5 === null) : t5.tag === 13 ? (e5 = e5.memoizedState, t5 = t5.memoizedState, e5 !== null && e5.dehydrated !== null && (t5 === null || t5.dehydrated === null)) : t5.tag === 3 && e5.memoizedState.isDehydrated && !(t5.flags & 256);
      }
      function ul(e5, t5, n5) {
        if (e5 = e5.containerInfo, b6 = gb, e5 = Jn(e5), Yn(e5)) {
          if (`selectionStart` in e5) var r5 = { start: e5.selectionStart, end: e5.selectionEnd };
          else e: {
            r5 = (r5 = e5.ownerDocument) && r5.defaultView || window;
            var i5 = r5.getSelection && r5.getSelection();
            if (i5 && i5.rangeCount !== 0) {
              r5 = i5.anchorNode;
              var a5 = i5.anchorOffset, o5 = i5.focusNode;
              i5 = i5.focusOffset;
              try {
                r5.nodeType, o5.nodeType;
              } catch {
                r5 = null;
                break e;
              }
              var s5 = 0, c5 = -1, l5 = -1, u5 = 0, d5 = 0, f5 = e5, p5 = null;
              t: for (; ; ) {
                for (var m5; f5 !== r5 || a5 !== 0 && f5.nodeType !== 3 || (c5 = s5 + a5), f5 !== o5 || i5 !== 0 && f5.nodeType !== 3 || (l5 = s5 + i5), f5.nodeType === 3 && (s5 += f5.nodeValue.length), (m5 = f5.firstChild) !== null; ) p5 = f5, f5 = m5;
                for (; ; ) {
                  if (f5 === e5) break t;
                  if (p5 === r5 && ++u5 === a5 && (c5 = s5), p5 === o5 && ++d5 === i5 && (l5 = s5), (m5 = f5.nextSibling) !== null) break;
                  f5 = p5, p5 = f5.parentNode;
                }
                f5 = m5;
              }
              r5 = c5 === -1 || l5 === -1 ? null : { start: c5, end: l5 };
            } else r5 = null;
          }
          r5 ||= { start: 0, end: 0 };
        } else r5 = null;
        for (x6 = { focusedElem: e5, selectionRange: r5 }, gb = false, n5 = (n5 & 335544064) === n5, B2 = t5, t5 = n5 ? 9270 : 1024; B2 !== null; ) {
          if (e5 = B2, n5 && (r5 = e5.deletions, r5 !== null)) for (a5 = 0; a5 < r5.length; a5++) n5 && el(r5[a5]);
          if (e5.alternate === null && e5.flags & 2) n5 && Kc(e5), dl(n5);
          else {
            if (e5.tag === 22) {
              if (r5 = e5.alternate, e5.memoizedState !== null) {
                r5 !== null && r5.memoizedState === null && n5 && el(r5), dl(n5);
                continue;
              }
              if (r5 !== null && r5.memoizedState !== null) {
                n5 && Kc(e5), dl(n5);
                continue;
              }
            }
            r5 = e5.child, (e5.subtreeFlags & t5) !== 0 && r5 !== null ? (r5.return = e5, B2 = r5) : (n5 && tl(e5), dl(n5));
          }
        }
        D22 = null;
      }
      function dl(e5) {
        for (; B2 !== null; ) {
          var t5 = B2, n5 = t5, r5 = e5, i5 = n5.alternate, a5 = n5.flags;
          switch (n5.tag) {
            case 0:
            case 11:
            case 15:
              break;
            case 1:
              a5 & 1024 && i5 !== null && Ec(n5, i5);
              break;
            case 3:
              if (a5 & 1024) {
                if (r5 = n5.stateNode.containerInfo, n5 = r5.nodeType, n5 === 9) Xf(r5);
                else if (n5 === 1) switch (r5.nodeName) {
                  case `HEAD`:
                  case `HTML`:
                  case `BODY`:
                    Xf(r5);
                    break;
                  default:
                    r5.textContent = ``;
                }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            case 30:
              r5 && i5 !== null && (r5 = i5, i5 = n5, n5 = er(r5.memoizedProps, r5.stateNode), i5 = i5.memoizedProps, i5 = nr(i5.default, i5.update), i5 !== `none` && Jc(r5, n5, i5, r5.memoizedState = [], true));
              break;
            default:
              if (a5 & 1024) throw Error(`This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.`);
          }
          if (r5 = t5.sibling, r5 !== null) {
            r5.return = t5.return, B2 = r5;
            break;
          }
          B2 = t5.return;
        }
      }
      function fl(e5, t5, n5) {
        var r5 = Oi(), i5 = Ai(), a5 = Mi(), o5 = Ni(), s5 = n5.flags;
        switch (n5.tag) {
          case 0:
          case 11:
          case 15:
            kl(e5, n5), s5 & 4 && vc(n5, wy | Sy);
            break;
          case 1:
            if (kl(e5, n5), s5 & 4) {
              if (e5 = n5.stateNode, t5 === null) n5.type.defaultProps || `ref` in n5.memoizedProps || y22 || (e5.props !== n5.memoizedProps && console.error("Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", S2(n5) || `instance`), e5.state !== n5.memoizedState && console.error("Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", S2(n5) || `instance`)), _c(n5) ? (zi(), T2(n5, kv, n5, e5), Li()) : T2(n5, kv, n5, e5);
              else {
                var c5 = ys(n5.type, t5.memoizedProps);
                t5 = t5.memoizedState, n5.type.defaultProps || `ref` in n5.memoizedProps || y22 || (e5.props !== n5.memoizedProps && console.error("Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", S2(n5) || `instance`), e5.state !== n5.memoizedState && console.error("Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", S2(n5) || `instance`)), _c(n5) ? (zi(), T2(n5, jv, n5, e5, c5, t5, e5.__reactInternalSnapshotBeforeUpdate), Li()) : T2(n5, jv, n5, e5, c5, t5, e5.__reactInternalSnapshotBeforeUpdate);
              }
            }
            s5 & 64 && wc(n5), s5 & 512 && kc(n5, n5.return);
            break;
          case 3:
            if (t5 = wi(), kl(e5, n5), s5 & 64 && (s5 = n5.updateQueue, s5 !== null)) {
              if (c5 = null, n5.child !== null) switch (n5.child.tag) {
                case 27:
                case 5:
                case 1:
                  c5 = n5.child.stateNode;
              }
              try {
                T2(n5, Ca, s5, c5);
              } catch (e7) {
                zu(n5, n5.return, e7);
              }
            }
            e5.effectDuration += Ti(t5);
            break;
          case 27:
            t5 === null && s5 & 4 && Gc(n5);
          case 26:
          case 5:
            if (kl(e5, n5), t5 === null) {
              if (s5 & 4) Rc(n5);
              else if (s5 & 64) {
                e5 = n5.type, t5 = n5.memoizedProps, c5 = n5.stateNode;
                try {
                  T2(n5, nf, c5, e5, t5, n5);
                } catch (e7) {
                  zu(n5, n5.return, e7);
                }
              }
            }
            s5 & 512 && kc(n5, n5.return);
            break;
          case 12:
            if (s5 & 4) {
              s5 = wi(), kl(e5, n5), e5 = n5.stateNode, e5.effectDuration += Ei(s5);
              try {
                T2(n5, jc, n5, t5, w0, e5.effectDuration);
              } catch (e7) {
                zu(n5, n5.return, e7);
              }
            } else kl(e5, n5);
            break;
          case 31:
            kl(e5, n5), s5 & 4 && yl(e5, n5);
            break;
          case 13:
            kl(e5, n5), s5 & 4 && bl(e5, n5), s5 & 64 && (e5 = n5.memoizedState, e5 !== null && (e5 = e5.dehydrated, e5 !== null && (s5 = Uu.bind(null, n5), np(e5, s5))));
            break;
          case 22:
            if (s5 = n5.memoizedState !== null || F22, !s5) {
              var l5 = t5 !== null && t5.memoizedState !== null || I22;
              t5 = F22, c5 = I22, F22 = s5, (I22 = l5) && !c5 ? (s5 = P22, n5.subtreeFlags & 8772 && (s5 |= N22), Nl(e5, n5, s5), (n5.mode & G) !== W && 0 <= q && 0 <= J && 0.05 < J - q && ur(n5, q, J)) : kl(e5, n5), F22 = t5, I22 = c5;
            }
            break;
          case 30:
            s5 & 18874368 && sl(n5), kl(e5, n5), s5 & 512 && kc(n5, n5.return);
            break;
          case 7:
            s5 & 512 && kc(n5, n5.return);
          default:
            kl(e5, n5);
        }
        (n5.mode & G) !== W && 0 <= q && 0 <= J && ((j0 || 0.05 < k0) && pr(n5, q, J, k0, A0), n5.alternate === null && n5.return !== null && n5.return.alternate !== null && 0.05 < J - q && (ll(n5.return.alternate, n5.return) || lr(n5, q, J, `Mount`))), ki(r5), ji(i5), A0 = a5, j0 = o5;
      }
      function pl(e5, t5) {
        for (e5 = e5.child; e5 !== null; ) ml(e5, t5), e5 = e5.sibling;
      }
      function ml(e5, t5) {
        switch (e5.tag) {
          case 5:
          case 26:
            try {
              var n5 = e5.stateNode;
              t5 ? T2(e5, mf, n5) : T2(e5, _f, e5.stateNode, e5.memoizedProps);
            } catch (t7) {
              zu(e5, e5.return, t7);
            }
            hl(e5, t5);
            break;
          case 6:
            try {
              var r5 = e5.stateNode;
              t5 ? T2(e5, hf, r5) : T2(e5, vf, r5, e5.memoizedProps), og = true;
            } catch (t7) {
              zu(e5, e5.return, t7);
            }
            break;
          case 18:
            try {
              var i5 = e5.stateNode;
              t5 ? T2(e5, pf, i5) : T2(e5, gf, e5.stateNode);
            } catch (t7) {
              zu(e5, e5.return, t7);
            }
            break;
          case 22:
          case 23:
            e5.memoizedState === null && pl(e5, t5);
            break;
          default:
            pl(e5, t5);
        }
      }
      function hl(e5, t5) {
        if (e5.subtreeFlags & 67108864) for (e5 = e5.child; e5 !== null; ) {
          e: {
            var n5 = e5, r5 = t5;
            switch (n5.tag) {
              case 4:
                ml(n5, r5);
                break e;
              case 22:
                n5.memoizedState === null && hl(n5, r5);
                break e;
              default:
                hl(n5, r5);
            }
          }
          e5 = e5.sibling;
        }
      }
      function gl(e5) {
        var t5 = e5.alternate;
        t5 !== null && (e5.alternate = null, gl(t5)), e5.child = null, e5.deletions = null, e5.sibling = null, e5.tag === 5 && (t5 = e5.stateNode, t5 !== null && P2(t5)), e5.stateNode = null, e5._debugOwner = null, e5.return = null, e5.dependencies = null, e5.memoizedProps = null, e5.memoizedState = null, e5.pendingProps = null, e5.stateNode = null, e5.updateQueue = null;
      }
      function _l(e5, t5, n5) {
        for (n5 = n5.child; n5 !== null; ) vl(e5, t5, n5), n5 = n5.sibling;
      }
      function vl(e5, t5, n5) {
        if (Ah && typeof Ah.onCommitFiberUnmount == `function`) try {
          Ah.onCommitFiberUnmount(kh, n5);
        } catch (e7) {
          jh || (jh = true, console.error(`React instrumentation encountered an error: %o`, e7));
        }
        var r5 = Oi(), i5 = Ai(), a5 = Mi(), o5 = Ni();
        switch (n5.tag) {
          case 26:
            I22 || Ac(n5, t5), _l(e5, t5, n5), n5.memoizedState ? n5.memoizedState.count-- : n5.stateNode && !I22 && (e5 = n5.stateNode, e5.parentNode.removeChild(e5));
            break;
          case 27:
            I22 || Ac(n5, t5), Fc(n5);
            var s5 = q2, c5 = J2;
            cf(n5.type) && (q2 = n5.stateNode, J2 = false), _l(e5, t5, n5), T2(n5, hp, n5.stateNode, n5.type, n5.memoizedProps), q2 = s5, J2 = c5;
            break;
          case 5:
            I22 || Ac(n5, t5), Fc(n5);
          case 6:
            if (n5.tag === 6 && Fc(n5), s5 = q2, c5 = J2, q2 = null, _l(e5, t5, n5), q2 = s5, J2 = c5, q2 !== null) {
              if (J2) try {
                T2(n5, uf, q2, n5.stateNode), og = true;
              } catch (e7) {
                zu(n5, t5, e7);
              }
              else try {
                T2(n5, lf, q2, n5.stateNode), og = true;
              } catch (e7) {
                zu(n5, t5, e7);
              }
            }
            break;
          case 18:
            q2 !== null && (J2 ? (e5 = q2, df(e5.nodeType === 9 ? e5.body : e5.nodeName === `HTML` ? e5.ownerDocument.body : e5, n5.stateNode), hm(e5)) : df(q2, n5.stateNode));
            break;
          case 4:
            s5 = q2, c5 = J2, q2 = n5.stateNode.containerInfo, J2 = true, _l(e5, t5, n5), q2 = s5, J2 = c5;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            xc(Cy, n5, t5), I22 || yc(n5, t5, wy), _l(e5, t5, n5);
            break;
          case 1:
            I22 || (Ac(n5, t5), s5 = n5.stateNode, typeof s5.componentWillUnmount == `function` && Dc(n5, t5, s5)), _l(e5, t5, n5);
            break;
          case 21:
            _l(e5, t5, n5);
            break;
          case 22:
            I22 = (s5 = I22) || n5.memoizedState !== null, _l(e5, t5, n5), I22 = s5;
            break;
          case 30:
            n5.flags & 18874368 && cl(n5), Ac(n5, t5), _l(e5, t5, n5);
            break;
          case 7:
            I22 || Ac(n5, t5), _l(e5, t5, n5);
            break;
          default:
            _l(e5, t5, n5);
        }
        (n5.mode & G) !== W && 0 <= q && 0 <= J && (j0 || 0.05 < k0) && pr(n5, q, J, k0, A0), ki(r5), ji(i5), A0 = a5, j0 = o5;
      }
      function yl(e5, t5) {
        if (t5.memoizedState === null && (e5 = t5.alternate, e5 !== null && (e5 = e5.memoizedState, e5 !== null))) {
          e5 = e5.dehydrated;
          try {
            T2(t5, lp, e5);
          } catch (e7) {
            zu(t5, t5.return, e7);
          }
        }
      }
      function bl(e5, t5) {
        if (t5.memoizedState === null && (e5 = t5.alternate, e5 !== null && (e5 = e5.memoizedState, e5 !== null && (e5 = e5.dehydrated, e5 !== null)))) try {
          T2(t5, up, e5);
        } catch (e7) {
          zu(t5, t5.return, e7);
        }
      }
      function xl(e5) {
        switch (e5.tag) {
          case 31:
          case 13:
          case 19:
            var t5 = e5.stateNode;
            return t5 === null && (t5 = e5.stateNode = new z2()), t5;
          case 22:
            return e5 = e5.stateNode, t5 = e5._retryCache, t5 === null && (t5 = e5._retryCache = new z2()), t5;
          default:
            throw Error(`Unexpected Suspense handler tag (` + e5.tag + `). This is a bug in React.`);
        }
      }
      function Sl(e5, t5) {
        var n5 = xl(e5);
        t5.forEach(function(t7) {
          if (!n5.has(t7)) {
            if (n5.add(t7), Mh) {
              if (V2 !== null && H2 !== null) Yu(H2, V2);
              else throw Error(`Expected finished root and lanes to be set. This is a bug in React.`);
            }
            var r5 = Wu.bind(null, e5, t7);
            t7.then(r5, r5);
          }
        });
      }
      function Cl(e5, t5, n5) {
        var r5 = t5.deletions;
        if (r5 !== null) for (var i5 = 0; i5 < r5.length; i5++) {
          var a5 = e5, o5 = t5, s5 = r5[i5], c5 = Oi(), l5 = o5;
          e: for (; l5 !== null; ) {
            switch (l5.tag) {
              case 27:
                if (cf(l5.type)) {
                  q2 = l5.stateNode, J2 = false;
                  break e;
                }
                break;
              case 5:
                q2 = l5.stateNode, J2 = false;
                break e;
              case 3:
              case 4:
                q2 = l5.stateNode.containerInfo, J2 = true;
                break e;
            }
            l5 = l5.return;
          }
          if (q2 === null) throw Error(`Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.`);
          vl(a5, o5, s5), q2 = null, J2 = false, (s5.mode & G) !== W && 0 <= q && 0 <= J && 0.05 < J - q && lr(s5, q, J, `Unmount`), ki(c5), a5 = s5, o5 = a5.alternate, o5 !== null && (o5.return = null), a5.return = null;
        }
        if (t5.subtreeFlags & 13886) for (t5 = t5.child; t5 !== null; ) wl(t5, e5, n5), t5 = t5.sibling;
      }
      function wl(e5, t5, n5) {
        var r5 = Oi(), i5 = Ai(), a5 = Mi(), o5 = Ni(), s5 = e5.alternate, c5 = e5.flags;
        switch (e5.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            if (c5 & 4 && (s5 = e5.updateQueue, s5 = s5 === null ? null : s5.events, s5 !== null)) for (var l5 = 0; l5 < s5.length; l5++) {
              var u5 = s5[l5];
              u5.ref.impl = u5.nextImpl;
            }
            Cl(t5, e5, n5), Tl(e5), c5 & 4 && (xc(Cy | Sy, e5, e5.return), bc(Cy | Sy, e5), yc(e5, e5.return, wy | Sy));
            break;
          case 1:
            Cl(t5, e5, n5), Tl(e5), c5 & 512 && (I22 || s5 === null || Ac(s5, s5.return)), c5 & 64 && F22 && (t5 = e5.updateQueue, t5 !== null && (n5 = t5.callbacks, n5 !== null && (c5 = t5.shared.hiddenCallbacks, t5.shared.hiddenCallbacks = c5 === null ? n5 : c5.concat(n5))));
            break;
          case 26:
            if (l5 = Y2, Cl(t5, e5, n5), Tl(e5), c5 & 512 && (I22 || s5 === null || Ac(s5, s5.return)), c5 & 4) {
              if (c5 = s5 === null ? null : s5.memoizedState, n5 = e5.memoizedState, s5 === null) {
                if (n5 === null) {
                  if (e5.stateNode === null) {
                    if (F22) e5.stateNode = Jd(e5.type, e5.memoizedProps, t5.containerInfo, e5);
                    else {
                      e: {
                        t5 = e5.type, n5 = e5.memoizedProps, c5 = l5.ownerDocument || l5;
                        t: switch (t5) {
                          case `title`:
                            s5 = c5.getElementsByTagName(`title`)[0], (!s5 || s5[Zh] || s5[Wh] || s5.namespaceURI === Ig || s5.hasAttribute(`itemprop`)) && (s5 = c5.createElement(t5), c5.head.insertBefore(s5, c5.querySelector(`head > title`))), jd(s5, t5, n5), s5[Wh] = e5, ot2(s5), t5 = s5;
                            break e;
                          case `link`:
                            if (l5 = jp(`link`, `href`, c5).get(t5 + (n5.href || ``))) {
                              for (u5 = 0; u5 < l5.length; u5++) if (s5 = l5[u5], s5.getAttribute(`href`) === (n5.href == null || n5.href === `` ? null : n5.href) && s5.getAttribute(`rel`) === (n5.rel == null ? null : n5.rel) && s5.getAttribute(`title`) === (n5.title == null ? null : n5.title) && s5.getAttribute(`crossorigin`) === (n5.crossOrigin == null ? null : n5.crossOrigin)) {
                                l5.splice(u5, 1);
                                break t;
                              }
                            }
                            s5 = c5.createElement(t5), jd(s5, t5, n5), c5.head.appendChild(s5);
                            break;
                          case `meta`:
                            if (l5 = jp(`meta`, `content`, c5).get(t5 + (n5.content || ``))) {
                              for (u5 = 0; u5 < l5.length; u5++) if (s5 = l5[u5], Ve2(n5.content, `content`), s5.getAttribute(`content`) === (n5.content == null ? null : `` + n5.content) && s5.getAttribute(`name`) === (n5.name == null ? null : n5.name) && s5.getAttribute(`property`) === (n5.property == null ? null : n5.property) && s5.getAttribute(`http-equiv`) === (n5.httpEquiv == null ? null : n5.httpEquiv) && s5.getAttribute(`charset`) === (n5.charSet == null ? null : n5.charSet)) {
                                l5.splice(u5, 1);
                                break t;
                              }
                            }
                            s5 = c5.createElement(t5), jd(s5, t5, n5), c5.head.appendChild(s5);
                            break;
                          default:
                            throw Error(`getNodesForType encountered a type it did not expect: "` + t5 + `". This is a bug in React.`);
                        }
                        s5[Wh] = e5, ot2(s5), t5 = s5;
                      }
                      e5.stateNode = t5;
                    }
                  } else F22 || Mp(l5, e5.type, e5.stateNode);
                } else e5.stateNode = Dp(l5, n5, e5.memoizedProps);
              } else c5 === n5 ? n5 === null && e5.stateNode !== null && zc(e5, e5.memoizedProps, s5.memoizedProps) : (c5 === null ? (t5 = s5.stateNode, t5 === null || I22 || t5.parentNode.removeChild(t5)) : c5.count--, n5 === null ? F22 || Mp(l5, e5.type, e5.stateNode) : Dp(l5, n5, e5.memoizedProps));
            }
            break;
          case 27:
            Cl(t5, e5, n5), Tl(e5), c5 & 512 && (I22 || s5 === null || Ac(s5, s5.return)), s5 !== null && c5 & 4 && zc(e5, e5.memoizedProps, s5.memoizedProps);
            break;
          case 5:
            if (l5 = L2, L2 = false, Cl(t5, e5, n5), L2 = l5, Tl(e5), c5 & 512 && (I22 || s5 === null || Ac(s5, s5.return)), e5.flags & 32) {
              t5 = e5.stateNode;
              try {
                T2(e5, af, t5), og = true;
              } catch (t7) {
                zu(e5, e5.return, t7);
              }
            }
            c5 & 4 && e5.stateNode != null && (t5 = e5.memoizedProps, zc(e5, t5, s5 === null ? t5 : s5.memoizedProps)), c5 & 1024 && (R2 = true, e5.type !== `form` && console.error(`Unexpected host component type. Expected a form. This is a bug in React.`));
            break;
          case 6:
            if (Cl(t5, e5, n5), Tl(e5), c5 & 4) {
              if (e5.stateNode === null) throw Error(`This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.`);
              t5 = e5.memoizedProps, n5 = s5 === null ? t5 : s5.memoizedProps, c5 = e5.stateNode;
              try {
                T2(e5, of, c5, n5, t5), og = true;
              } catch (t7) {
                zu(e5, e5.return, t7);
              }
            }
            break;
          case 3:
            if (l5 = wi(), og = false, G6 = null, u5 = Y2, Y2 = _p(t5.containerInfo), Cl(t5, e5, n5), Y2 = u5, Tl(e5), c5 & 4 && s5 !== null && s5.memoizedState.isDehydrated) try {
              T2(e5, cp, t5.containerInfo);
            } catch (t7) {
              zu(e5, e5.return, t7);
            }
            R2 && (R2 = false, El(e5)), t5.effectDuration += Ti(l5), og = false;
            break;
          case 4:
            c5 = L2, L2 = F22, s5 = dt2(), l5 = Y2, Y2 = _p(e5.stateNode.containerInfo), Cl(t5, e5, n5), Tl(e5), Y2 = l5, og && W2 && (G2 = true), og = s5, L2 = c5;
            break;
          case 12:
            c5 = wi(), Cl(t5, e5, n5), Tl(e5), e5.stateNode.effectDuration += Ei(c5);
            break;
          case 31:
            Cl(t5, e5, n5), Tl(e5), c5 & 4 && (t5 = e5.updateQueue, t5 !== null && (e5.updateQueue = null, Sl(e5, t5)));
            break;
          case 13:
            Cl(t5, e5, n5), Tl(e5), e5.child.flags & 8192 && e5.memoizedState !== null != (s5 !== null && s5.memoizedState !== null) && (z4 = bh()), c5 & 4 && (t5 = e5.updateQueue, t5 !== null && (e5.updateQueue = null, Sl(e5, t5)));
            break;
          case 22:
            l5 = e5.memoizedState !== null, u5 = s5 !== null && s5.memoizedState !== null;
            var d5 = F22, f5 = I22, p5 = L2;
            F22 = d5 || l5, L2 = p5 || l5, I22 = f5 || u5, Cl(t5, e5, n5), I22 = f5, L2 = p5, F22 = d5, u5 && !l5 && !d5 && !f5 && (e5.mode & G) !== W && 0 <= q && 0 <= J && 0.05 < J - q && ur(e5, q, J), Tl(e5), c5 & 8192 && (t5 = e5.stateNode, t5._visibility = l5 ? t5._visibility & ~M1 : t5._visibility | M1, !l5 || s5 === null || u5 || F22 || I22 || (t5 = P22, n5 = u5 || I22, s5 = F22, u5 = I22, F22 = l5 || F22, I22 = n5, jl(e5, t5), (e5.mode & G) !== W && 0 <= q && 0 <= J && 0.05 < J - q && lr(e5, q, J, `Disconnect`), F22 = s5, I22 = u5), !l5 && L2 || pl(e5, l5)), c5 & 4 && (t5 = e5.updateQueue, t5 !== null && (n5 = t5.retryQueue, n5 !== null && (t5.retryQueue = null, Sl(e5, n5))));
            break;
          case 19:
            Cl(t5, e5, n5), Tl(e5), c5 & 4 && (t5 = e5.updateQueue, t5 !== null && (e5.updateQueue = null, Sl(e5, t5)));
            break;
          case 30:
            c5 & 512 && (I22 || s5 === null || Ac(s5, s5.return)), c5 = dt2(), l5 = W2, u5 = (n5 & 335544064) === n5, d5 = e5.memoizedProps, W2 = u5 && nr(d5.default, d5.update) !== `none`, Cl(t5, e5, n5), Tl(e5), u5 && s5 !== null && og && (e5.flags |= 4), W2 = l5, og = c5;
            break;
          case 21:
            break;
          case 7:
            c5 & 512 && (I22 || s5 === null || Ac(s5, s5.return)), s5 && s5.stateNode !== null && (s5.stateNode._fragmentFiber = e5);
          default:
            Cl(t5, e5, n5), Tl(e5);
        }
        (e5.mode & G) !== W && 0 <= q && 0 <= J && ((j0 || 0.05 < k0) && pr(e5, q, J, k0, A0), e5.alternate === null && e5.return !== null && e5.return.alternate !== null && 0.05 < J - q && (ll(e5.return.alternate, e5.return) || lr(e5, q, J, `Mount`))), ki(r5), ji(i5), A0 = a5, j0 = o5;
      }
      function Tl(e5) {
        var t5 = e5.flags;
        if (t5 & 2) {
          try {
            T2(e5, Wc, e5);
          } catch (t7) {
            zu(e5, e5.return, t7);
          }
          e5.flags &= -3;
        }
        t5 & 4096 && (e5.flags &= -4097);
      }
      function El(e5) {
        if (e5.subtreeFlags & 1024) for (e5 = e5.child; e5 !== null; ) {
          var t5 = e5;
          El(t5), t5.tag === 5 && t5.flags & 1024 && (t5 = t5.stateNode, gb = true, t5.reset(), gb = false), e5 = e5.sibling;
        }
      }
      function Dl(e5, t5) {
        if (t5.subtreeFlags & 9270) for (t5 = t5.child; t5 !== null; ) Ol(t5, e5), t5 = t5.sibling;
        else ol(t5, false);
      }
      function Ol(e5, t5) {
        var n5 = e5.alternate;
        if (n5 === null) Qc(e5, false);
        else switch (e5.tag) {
          case 3:
            if (K2 = U2 = false, qc(), Dl(t5, e5), !U2 && !G2) {
              if (e5 = O22, e5 !== null) for (var r5 = 0; r5 < e5.length; r5 += 3) {
                n5 = e5[r5];
                var i5 = e5[r5 + 1];
                xf(n5, e5[r5 + 2]), n5 = n5.ownerDocument.documentElement, n5 !== null && n5.animate({ opacity: [0, 0], pointerEvents: [`none`, `none`] }, { duration: 0, fill: `forwards`, pseudoElement: `::view-transition-group(` + i5 + `)` });
              }
              e5 = t5.containerInfo, e5 = e5.nodeType === 9 ? e5.documentElement : e5.ownerDocument.documentElement, e5 !== null && e5.style.viewTransitionName === `` && (e5.style.viewTransitionName = `none`, e5.animate({ opacity: [0, 0], pointerEvents: [`none`, `none`] }, { duration: 0, fill: `forwards`, pseudoElement: `::view-transition-group(root)` }), e5.animate({ width: [0, 0], height: [0, 0] }, { duration: 0, fill: `forwards`, pseudoElement: `::view-transition` })), K2 = true;
            }
            O22 = null;
            break;
          case 5:
            Dl(t5, e5);
            break;
          case 4:
            r5 = U2, U2 = false, Dl(t5, e5), U2 && (G2 = true), U2 = r5;
            break;
          case 22:
            e5.memoizedState === null && (n5.memoizedState === null ? Dl(t5, e5) : Qc(e5, false));
            break;
          case 30:
            r5 = U2, i5 = qc(), U2 = false, Dl(t5, e5), U2 && (e5.flags |= 4);
            var a5 = e5.memoizedProps, o5 = e5.stateNode;
            t5 = er(a5, o5), o5 = er(n5.memoizedProps, o5);
            var s5 = nr(a5.default, a5.update);
            s5 === `none` ? t5 = false : (a5 = n5.memoizedState, n5.memoizedState = null, n5 = e5.child, k22 = 0, t5 = al(e5, n5, t5, o5, s5, a5, true), k22 !== (a5 === null ? 0 : a5.length) && (e5.flags |= 32)), e5.flags & 4 && t5 ? ($l(e5, e5.memoizedProps.onUpdate), O22 = i5) : i5 !== null && (i5.push.apply(i5, O22), O22 = i5), U2 = e5.flags & 32 ? true : r5;
            break;
          default:
            Dl(t5, e5);
        }
      }
      function kl(e5, t5) {
        if (t5.subtreeFlags & 8772) for (t5 = t5.child; t5 !== null; ) fl(e5, t5.alternate, t5), t5 = t5.sibling;
      }
      function Al(e5, t5) {
        var n5 = Oi(), r5 = Ai(), i5 = Mi(), a5 = Ni();
        switch (e5.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            yc(e5, e5.return, wy), jl(e5, t5);
            break;
          case 1:
            Ac(e5, e5.return);
            var o5 = e5.stateNode;
            typeof o5.componentWillUnmount == `function` && Dc(e5, e5.return, o5), jl(e5, t5);
            break;
          case 27:
            (t5 & P22) !== M22 && T2(e5, hp, e5.stateNode, e5.type, e5.memoizedProps);
          case 5:
            Ac(e5, e5.return), e5.tag !== 5 && e5.tag !== 27 || Fc(e5), jl(e5, t5);
            break;
          case 6:
            Fc(e5);
            break;
          case 26:
            Ac(e5, e5.return), o5 = e5.stateNode, e5.memoizedState !== null || o5 === null || I22 || o5.parentNode.removeChild(o5), jl(e5, t5);
            break;
          case 22:
            e5.memoizedState === null && jl(e5, t5);
            break;
          case 30:
            e5.flags & 18874368 && cl(e5), Ac(e5, e5.return), jl(e5, t5);
            break;
          case 7:
            Ac(e5, e5.return);
          default:
            jl(e5, t5);
        }
        (e5.mode & G) !== W && 0 <= q && 0 <= J && (j0 || 0.05 < k0) && pr(e5, q, J, k0, A0), ki(n5), ji(r5), A0 = i5, j0 = a5;
      }
      function jl(e5, t5) {
        for (e5 = e5.child; e5 !== null; ) Al(e5, t5), e5 = e5.sibling;
      }
      function Ml(e5, t5, n5, r5) {
        var i5 = Oi(), a5 = Ai(), o5 = Mi(), s5 = Ni(), c5 = n5.flags, l5 = (r5 & N22) !== M22;
        switch (n5.tag) {
          case 0:
          case 11:
          case 15:
            Nl(e5, n5, r5), vc(n5, wy);
            break;
          case 1:
            if (Nl(e5, n5, r5), t5 = n5.stateNode, typeof t5.componentDidMount == `function` && T2(n5, kv, n5, t5), t5 = n5.updateQueue, t5 !== null) {
              e5 = n5.stateNode;
              try {
                T2(n5, Sa, t5, e5);
              } catch (e7) {
                zu(n5, n5.return, e7);
              }
            }
            l5 && c5 & 64 && wc(n5), kc(n5, n5.return);
            break;
          case 27:
            (r5 & P22) !== M22 && Gc(n5);
          case 5:
            n5.tag !== 5 && n5.tag !== 27 || Pc(n5), Nl(e5, n5, r5), l5 && t5 === null && c5 & 4 && Rc(n5), kc(n5, n5.return);
            break;
          case 6:
            Pc(n5);
            break;
          case 26:
            var u5 = n5.stateNode;
            n5.memoizedState !== null || u5 === null || F22 || Mp(_p(u5.ownerDocument), n5.type, u5), Nl(e5, n5, r5), l5 && t5 === null && c5 & 4 && Rc(n5), kc(n5, n5.return);
            break;
          case 12:
            if (l5 && c5 & 4) {
              c5 = wi(), Nl(e5, n5, r5), l5 = n5.stateNode, l5.effectDuration += Ei(c5);
              try {
                T2(n5, jc, n5, t5, w0, l5.effectDuration);
              } catch (e7) {
                zu(n5, n5.return, e7);
              }
            } else Nl(e5, n5, r5);
            break;
          case 31:
            Nl(e5, n5, r5), l5 && c5 & 4 && yl(e5, n5);
            break;
          case 13:
            Nl(e5, n5, r5), l5 && c5 & 4 && bl(e5, n5);
            break;
          case 22:
            n5.memoizedState === null && Nl(e5, n5, r5), kc(n5, n5.return);
            break;
          case 30:
            Nl(e5, n5, r5), c5 & 18874368 && sl(n5), kc(n5, n5.return);
            break;
          case 7:
            kc(n5, n5.return);
          default:
            Nl(e5, n5, r5);
        }
        (n5.mode & G) !== W && 0 <= q && 0 <= J && (j0 || 0.05 < k0) && pr(n5, q, J, k0, A0), ki(i5), ji(a5), A0 = o5, j0 = s5;
      }
      function Nl(e5, t5, n5) {
        for (n5 = t5.subtreeFlags & 8772 ? n5 : n5 & ~N22, t5 = t5.child; t5 !== null; ) Ml(e5, t5.alternate, t5, n5), t5 = t5.sibling;
      }
      function Pl(e5, t5) {
        var n5 = null;
        e5 !== null && e5.memoizedState !== null && e5.memoizedState.cachePool !== null && (n5 = e5.memoizedState.cachePool.pool), e5 = null, t5.memoizedState !== null && t5.memoizedState.cachePool !== null && (e5 = t5.memoizedState.cachePool.pool), e5 !== n5 && (e5 != null && vi(e5), n5 != null && yi(n5));
      }
      function Fl(e5, t5) {
        e5 = null, t5.alternate !== null && (e5 = t5.alternate.memoizedState.cache), t5 = t5.memoizedState.cache, t5 !== e5 && (vi(t5), e5 != null && yi(e5));
      }
      function Il(e5, t5, n5, r5, i5) {
        var a5 = (n5 & 335544064) === n5;
        if (t5.subtreeFlags & (a5 ? 10262 : 10256) || t5.actualDuration !== 0 && (t5.alternate === null || t5.alternate.child !== t5.child)) for (t5 = t5.child; t5 !== null; ) a5 = t5.sibling, Ll(e5, t5, n5, r5, a5 === null ? i5 : a5.actualStartTime), t5 = a5;
        else a5 && il(t5);
      }
      function Ll(e5, t5, n5, r5, i5) {
        var a5 = Oi(), o5 = Ai(), s5 = Mi(), c5 = Ni(), l5 = E1, u5 = (n5 & 335544064) === n5;
        u5 && t5.alternate === null && t5.return !== null && t5.return.alternate !== null && rl(t5);
        var d5 = t5.flags;
        switch (t5.tag) {
          case 0:
          case 11:
          case 15:
            (t5.mode & G) !== W && 0 < t5.actualStartTime && t5.flags & 1 && dr(t5, t5.actualStartTime, i5, X2, n5), Il(e5, t5, n5, r5, i5), d5 & 2048 && Sc(t5, Ty | Sy);
            break;
          case 1:
            (t5.mode & G) !== W && 0 < t5.actualStartTime && (t5.flags & 128 ? fr(t5, t5.actualStartTime, i5, []) : t5.flags & 1 && dr(t5, t5.actualStartTime, i5, X2, n5)), Il(e5, t5, n5, r5, i5);
            break;
          case 3:
            var f5 = wi(), p5 = X2;
            X2 = t5.alternate !== null && t5.alternate.memoizedState.isDehydrated && !(t5.flags & 256), Il(e5, t5, n5, r5, i5), X2 = p5, u5 && K2 && (n5 = e5.containerInfo, n5 = n5.nodeType === 9 ? n5.body : n5.nodeName === `HTML` ? n5.ownerDocument.body : n5, n5.style.viewTransitionName === `root` && (n5.style.viewTransitionName = ``), n5 = n5.ownerDocument.documentElement, n5 !== null && n5.style.viewTransitionName === `none` && (n5.style.viewTransitionName = ``)), d5 & 2048 && (n5 = null, t5.alternate !== null && (n5 = t5.alternate.memoizedState.cache), r5 = t5.memoizedState.cache, r5 !== n5 && (vi(r5), n5 != null && yi(n5))), e5.passiveEffectDuration += Ti(f5);
            break;
          case 12:
            if (d5 & 2048) {
              d5 = wi(), Il(e5, t5, n5, r5, i5), e5 = t5.stateNode, e5.passiveEffectDuration += Ei(d5);
              try {
                T2(t5, Mc, t5, t5.alternate, w0, e5.passiveEffectDuration);
              } catch (e7) {
                zu(t5, t5.return, e7);
              }
            } else Il(e5, t5, n5, r5, i5);
            break;
          case 31:
            d5 = X2, f5 = t5.alternate === null ? null : t5.alternate.memoizedState, u5 = t5.memoizedState, f5 !== null && u5 === null ? (u5 = t5.deletions, u5 !== null && 0 < u5.length && u5[0].tag === 18 ? (X2 = false, f5 = f5.hydrationErrors, f5 !== null && fr(t5, t5.actualStartTime, i5, f5)) : X2 = true) : X2 = false, Il(e5, t5, n5, r5, i5), X2 = d5;
            break;
          case 13:
            d5 = X2, f5 = t5.alternate === null ? null : t5.alternate.memoizedState, u5 = t5.memoizedState, f5 === null || f5.dehydrated === null || u5 !== null && u5.dehydrated !== null ? X2 = false : (u5 = t5.deletions, u5 !== null && 0 < u5.length && u5[0].tag === 18 ? (X2 = false, f5 = f5.hydrationErrors, f5 !== null && fr(t5, t5.actualStartTime, i5, f5)) : X2 = true), Il(e5, t5, n5, r5, i5), X2 = d5;
            break;
          case 23:
            break;
          case 22:
            p5 = t5.stateNode, f5 = t5.alternate, t5.memoizedState === null ? (u5 && f5 !== null && f5.memoizedState !== null && rl(t5), p5._visibility & N1 ? Il(e5, t5, n5, r5, i5) : (p5._visibility |= N1, Rl(e5, t5, n5, r5, !!(t5.subtreeFlags & 10256) || t5.actualDuration !== 0 && (t5.alternate === null || t5.alternate.child !== t5.child), i5), (t5.mode & G) === W || X2 || (e5 = t5.actualStartTime, 0 <= e5 && 0.05 < i5 - e5 && ur(t5, e5, i5), 0 <= q && 0 <= J && 0.05 < J - q && ur(t5, q, J)))) : (u5 && f5 !== null && f5.memoizedState === null && rl(f5), p5._visibility & N1 ? Il(e5, t5, n5, r5, i5) : Bl(e5, t5, n5, r5, i5)), d5 & 2048 && Pl(f5, t5);
            break;
          case 24:
            Il(e5, t5, n5, r5, i5), d5 & 2048 && Fl(t5.alternate, t5);
            break;
          case 30:
            u5 && (d5 = t5.alternate, d5 !== null && (Xc(d5.child, true), Xc(t5.child, true))), Il(e5, t5, n5, r5, i5);
            break;
          default:
            Il(e5, t5, n5, r5, i5);
        }
        (t5.mode & G) !== W && ((e5 = !X2 && t5.alternate === null && t5.return !== null && t5.return.alternate !== null) && (n5 = t5.actualStartTime, 0 <= n5 && 0.05 < i5 - n5 && lr(t5, n5, i5, `Mount`)), 0 <= q && 0 <= J && ((j0 || 0.05 < k0) && pr(t5, q, J, k0, A0), e5 && 0.05 < J - q && lr(t5, q, J, `Mount`))), ki(a5), ji(o5), A0 = s5, j0 = c5, E1 = l5;
      }
      function Rl(e5, t5, n5, r5, i5, a5) {
        for (i5 &&= !!(t5.subtreeFlags & 10256) || t5.actualDuration !== 0 && (t5.alternate === null || t5.alternate.child !== t5.child), t5 = t5.child; t5 !== null; ) {
          var o5 = t5.sibling;
          zl(e5, t5, n5, r5, i5, o5 === null ? a5 : o5.actualStartTime), t5 = o5;
        }
      }
      function zl(e5, t5, n5, r5, i5, a5) {
        var o5 = Oi(), s5 = Ai(), c5 = Mi(), l5 = Ni(), u5 = E1;
        i5 && (t5.mode & G) !== W && 0 < t5.actualStartTime && t5.flags & 1 && dr(t5, t5.actualStartTime, a5, X2, n5);
        var d5 = t5.flags;
        switch (t5.tag) {
          case 0:
          case 11:
          case 15:
            Rl(e5, t5, n5, r5, i5, a5), Sc(t5, Ty);
            break;
          case 23:
            break;
          case 22:
            var f5 = t5.stateNode;
            t5.memoizedState === null ? (f5._visibility |= N1, Rl(e5, t5, n5, r5, i5, a5)) : f5._visibility & N1 ? Rl(e5, t5, n5, r5, i5, a5) : Bl(e5, t5, n5, r5, a5), i5 && d5 & 2048 && Pl(t5.alternate, t5);
            break;
          case 24:
            Rl(e5, t5, n5, r5, i5, a5), i5 && d5 & 2048 && Fl(t5.alternate, t5);
            break;
          default:
            Rl(e5, t5, n5, r5, i5, a5);
        }
        (t5.mode & G) !== W && 0 <= q && 0 <= J && (j0 || 0.05 < k0) && pr(t5, q, J, k0, A0), ki(o5), ji(s5), A0 = c5, j0 = l5, E1 = u5;
      }
      function Bl(e5, t5, n5, r5, i5) {
        if (t5.subtreeFlags & 10256 || t5.actualDuration !== 0 && (t5.alternate === null || t5.alternate.child !== t5.child)) for (var a5 = t5.child; a5 !== null; ) {
          t5 = a5.sibling;
          var o5 = e5, s5 = n5, c5 = r5, l5 = t5 === null ? i5 : t5.actualStartTime, u5 = E1;
          (a5.mode & G) !== W && 0 < a5.actualStartTime && a5.flags & 1 && dr(a5, a5.actualStartTime, l5, X2, s5);
          var d5 = a5.flags;
          switch (a5.tag) {
            case 22:
              Bl(o5, a5, s5, c5, l5), d5 & 2048 && Pl(a5.alternate, a5);
              break;
            case 24:
              Bl(o5, a5, s5, c5, l5), d5 & 2048 && Fl(a5.alternate, a5);
              break;
            default:
              Bl(o5, a5, s5, c5, l5);
          }
          E1 = u5, a5 = t5;
        }
      }
      function Vl(e5, t5, n5) {
        if (e5.subtreeFlags & Z2) for (e5 = e5.child; e5 !== null; ) Hl(e5, t5, n5), e5 = e5.sibling;
      }
      function Hl(e5, t5, n5) {
        switch (e5.tag) {
          case 26:
            Vl(e5, t5, n5), e5.flags & Z2 && (e5.memoizedState === null ? (e5 = e5.stateNode, (t5 & 335544128) === t5 && Lp(n5, e5)) : Rp(n5, Y2, e5.memoizedState, e5.memoizedProps));
            break;
          case 5:
            Vl(e5, t5, n5), e5.flags & Z2 && (e5 = e5.stateNode, (t5 & 335544128) === t5 && Lp(n5, e5));
            break;
          case 3:
          case 4:
            var r5 = Y2;
            Y2 = _p(e5.stateNode.containerInfo), Vl(e5, t5, n5), Y2 = r5;
            break;
          case 22:
            e5.memoizedState === null && (r5 = e5.alternate, r5 !== null && r5.memoizedState !== null ? (r5 = Z2, Z2 = 16777216, Vl(e5, t5, n5), Z2 = r5) : Vl(e5, t5, n5));
            break;
          case 30:
            if ((e5.flags & Z2) !== 0 && (r5 = e5.memoizedProps.name, r5 != null && r5 !== `auto`)) {
              var i5 = e5.stateNode;
              i5.paired = null, D22 === null && (D22 = /* @__PURE__ */ new Map()), D22.set(r5, i5);
            }
            Vl(e5, t5, n5);
            break;
          default:
            Vl(e5, t5, n5);
        }
      }
      function Ul(e5) {
        var t5 = e5.alternate;
        if (t5 !== null && (e5 = t5.child, e5 !== null)) {
          t5.child = null;
          do
            t5 = e5.sibling, e5.sibling = null, e5 = t5;
          while (e5 !== null);
        }
      }
      function Wl(e5) {
        var t5 = e5.deletions;
        if (e5.flags & 16) {
          if (t5 !== null) for (var n5 = 0; n5 < t5.length; n5++) {
            var r5 = t5[n5], i5 = Oi();
            B2 = r5, Jl(r5, e5), (r5.mode & G) !== W && 0 <= q && 0 <= J && 0.05 < J - q && lr(r5, q, J, `Unmount`), ki(i5);
          }
          Ul(e5);
        }
        if (e5.subtreeFlags & 10256) for (e5 = e5.child; e5 !== null; ) Gl(e5), e5 = e5.sibling;
      }
      function Gl(e5) {
        var t5 = Oi(), n5 = Ai(), r5 = Mi(), i5 = Ni();
        switch (e5.tag) {
          case 0:
          case 11:
          case 15:
            Wl(e5), e5.flags & 2048 && Cc(e5, e5.return, Ty | Sy);
            break;
          case 3:
            var a5 = wi();
            Wl(e5), e5.stateNode.passiveEffectDuration += Ti(a5);
            break;
          case 12:
            a5 = wi(), Wl(e5), e5.stateNode.passiveEffectDuration += Ei(a5);
            break;
          case 22:
            a5 = e5.stateNode, e5.memoizedState !== null && a5._visibility & N1 && (e5.return === null || e5.return.tag !== 13) ? (a5._visibility &= ~N1, Kl(e5), (e5.mode & G) !== W && 0 <= q && 0 <= J && 0.05 < J - q && lr(e5, q, J, `Disconnect`)) : Wl(e5);
            break;
          default:
            Wl(e5);
        }
        (e5.mode & G) !== W && 0 <= q && 0 <= J && (j0 || 0.05 < k0) && pr(e5, q, J, k0, A0), ki(t5), ji(n5), j0 = i5, A0 = r5;
      }
      function Kl(e5) {
        var t5 = e5.deletions;
        if (e5.flags & 16) {
          if (t5 !== null) for (var n5 = 0; n5 < t5.length; n5++) {
            var r5 = t5[n5], i5 = Oi();
            B2 = r5, Jl(r5, e5), (r5.mode & G) !== W && 0 <= q && 0 <= J && 0.05 < J - q && lr(r5, q, J, `Unmount`), ki(i5);
          }
          Ul(e5);
        }
        for (e5 = e5.child; e5 !== null; ) ql(e5), e5 = e5.sibling;
      }
      function ql(e5) {
        var t5 = Oi(), n5 = Ai(), r5 = Mi(), i5 = Ni();
        switch (e5.tag) {
          case 0:
          case 11:
          case 15:
            Cc(e5, e5.return, Ty), Kl(e5);
            break;
          case 22:
            var a5 = e5.stateNode;
            a5._visibility & N1 && (a5._visibility &= ~N1, Kl(e5));
            break;
          default:
            Kl(e5);
        }
        (e5.mode & G) !== W && 0 <= q && 0 <= J && (j0 || 0.05 < k0) && pr(e5, q, J, k0, A0), ki(t5), ji(n5), j0 = i5, A0 = r5;
      }
      function Jl(e5, t5) {
        for (; B2 !== null; ) {
          var n5 = B2, r5 = n5, i5 = t5, a5 = Oi(), o5 = Ai(), s5 = Mi(), c5 = Ni();
          switch (r5.tag) {
            case 0:
            case 11:
            case 15:
              Cc(r5, i5, Ty);
              break;
            case 23:
            case 22:
              r5.memoizedState !== null && r5.memoizedState.cachePool !== null && (i5 = r5.memoizedState.cachePool.pool, i5 != null && vi(i5));
              break;
            case 24:
              yi(r5.memoizedState.cache);
          }
          if ((r5.mode & G) !== W && 0 <= q && 0 <= J && (j0 || 0.05 < k0) && pr(r5, q, J, k0, A0), ki(a5), ji(o5), j0 = c5, A0 = s5, r5 = n5.child, r5 !== null) r5.return = n5, B2 = r5;
          else for (n5 = e5; B2 !== null; ) {
            if (r5 = B2, a5 = r5.sibling, o5 = r5.return, gl(r5), r5 === n5) {
              B2 = null;
              break;
            }
            if (a5 !== null) {
              a5.return = o5, B2 = a5;
              break;
            }
            B2 = o5;
          }
        }
      }
      function Yl() {
        e4.forEach(function(e5) {
          return e5();
        });
      }
      function Xl() {
        var e5 = typeof IS_REACT_ACT_ENVIRONMENT < `u` ? IS_REACT_ACT_ENVIRONMENT : void 0;
        return e5 || V.actQueue === null || console.error(`The current testing environment is not configured to support act(...)`), e5;
      }
      function Zl(e5) {
        if ((f4 & r4) !== n4 && $ !== 0) return $ & -$;
        var t5 = V.T;
        return t5 === null ? (e5 = N2(), e5 === zh && (Kv = null), e5) : (t5._updatedFibers ||= /* @__PURE__ */ new Set(), t5._updatedFibers.add(e5), Kv !== null && N2() === zh && (Kv = null), sd());
      }
      function Ql() {
        if (P4 === 0) {
          if (!($ & 536870912) || K) {
            var e5 = Lh;
            Lh <<= 1, !(Lh & 3932160) && (Lh = 262144), P4 = e5;
          } else P4 = 536870912;
        }
        return e5 = gy.current, e5 !== null && (e5.flags |= 32), P4;
      }
      function $l(e5, t5) {
        if (t5 != null) {
          var n5 = e5.stateNode, r5 = n5.ref;
          r5 === null && (r5 = n5.ref = Af(er(e5.memoizedProps, n5))), f3 === null && (f3 = []), f3.push(t5.bind(null, r5));
        }
      }
      function eu(e5, t5, n5) {
        if (T3 && console.error(`useInsertionEffect must not schedule updates.`), b3 && (x3 = true), (e5 === p4 && (w4 === g4 || w4 === C4) || e5.cancelPendingCommit !== null) && (cu(e5, 0), iu(e5, $, P4, false)), Xe2(e5, n5), (f4 & r4) !== n4 && e5 === p4) {
          if (mh) switch (t5.tag) {
            case 0:
            case 11:
            case 15:
              e5 = Q && S2(Q) || `Unknown`, k3.has(e5) || (k3.add(e5), t5 = S2(t5) || `Unknown`, console.error("Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://react.dev/link/setstate-in-render", t5, e5, e5));
              break;
            case 1:
              O3 ||= (console.error("Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."), true);
          }
        } else Mh && et2(e5, t5, n5), Zu(t5), e5 === p4 && ((f4 & r4) === n4 && (M4 |= n5), A4 === l4 && iu(e5, $, P4, false)), Qu(e5);
      }
      function tu(e5, t5, n5) {
        if ((f4 & (r4 | i4)) !== n4) throw Error(`Should not already be working.`);
        if ($ !== 0 && Q !== null) {
          var r5 = Q, i5 = bh();
          switch (rv) {
            case _4:
            case g4:
              var a5 = iv;
              w1 && ((r5 = r5._debugTask) ? r5.run(console.timeStamp.bind(console, `Suspended`, a5, i5, T1, void 0, `primary-light`)) : console.timeStamp(`Suspended`, a5, i5, T1, void 0, `primary-light`));
              break;
            case C4:
              a5 = iv, w1 && ((r5 = r5._debugTask) ? r5.run(console.timeStamp.bind(console, `Action`, a5, i5, T1, void 0, `primary-light`)) : console.timeStamp(`Action`, a5, i5, T1, void 0, `primary-light`));
              break;
            default:
              w1 && (r5 = i5 - iv, 3 > r5 || console.timeStamp(`Blocked`, iv, i5, T1, void 0, 5 > r5 ? `primary-light` : 10 > r5 ? `primary` : 100 > r5 ? `primary-dark` : `error`));
          }
        }
        a5 = (n5 = !n5 && !(t5 & 127) && (t5 & e5.expiredLanes) === 0 || qe2(e5, t5)) ? _u(e5, t5) : hu(e5, t5, true);
        var o5 = n5;
        do {
          if (a5 === a4) {
            D4 && !n5 && iu(e5, t5, 0, false), t5 = w4, iv = y0(), rv = t5;
            break;
          }
          if (r5 = bh(), i5 = e5.current.alternate, o5 && !ru(i5)) cr(t5), i5 = C0, a5 = r5, !w1 || a5 <= i5 || (G4 ? G4.run(console.timeStamp.bind(console, `Teared Render`, i5, a5, U, H, `error`)) : console.timeStamp(`Teared Render`, i5, a5, U, H, `error`)), su(t5, r5), a5 = hu(e5, t5, false), o5 = false;
          else {
            if (a5 === s4) {
              if (o5 = t5, e5.errorRecoveryDisabledLanes & o5) var s5 = 0;
              else s5 = e5.pendingLanes & -536870913, s5 = s5 === 0 ? s5 & 536870912 ? 536870912 : 0 : s5;
              if (s5 !== 0) {
                cr(t5), gr(C0, r5, t5, G4), su(t5, r5), t5 = s5;
                e: {
                  r5 = e5, a5 = o5, o5 = I4;
                  var c5 = r5.current.memoizedState.isDehydrated;
                  if (c5 && (cu(r5, s5).flags |= 256), s5 = hu(r5, s5, false), s5 !== s4 && s5 !== u4) {
                    if (O4 && !c5) {
                      r5.errorRecoveryDisabledLanes |= a5, M4 |= a5, a5 = l4;
                      break e;
                    }
                    r5 = L4, L4 = o5, r5 !== null && (L4 === null ? L4 = r5 : L4.push.apply(L4, r5));
                  }
                  a5 = s5;
                }
                if (o5 = false, a5 !== s4) continue;
                r5 = bh();
              }
            }
            if (a5 === o4) {
              cr(t5), gr(C0, r5, t5, G4), su(t5, r5), cu(e5, 0), iu(e5, t5, 0, true);
              break;
            }
            e: {
              switch (n5 = e5, a5) {
                case a4:
                case o4:
                  throw Error(`Root did not complete. This is a bug in React.`);
                case l4:
                  if ((t5 & 4194048) !== t5 && (t5 & 62914560) !== t5) break;
                case u4:
                  cr(t5), mr(C0, r5, t5, G4), su(t5, r5), i5 = t5, i5 & 127 ? V0 = r5 : i5 & 4194048 && (Q0 = r5), iu(n5, t5, P4, !E4);
                  break e;
                case s4:
                  L4 = null;
                  break;
                case c4:
                case d4:
                  break;
                default:
                  throw Error(`Unknown root exit status.`);
              }
              if (V.actQueue !== null) Tu(n5, i5, t5, L4, W4, R4, P4, M4, F4, E4, a5, null, null, C0, r5);
              else {
                if ((t5 & 62914560) === t5 && (o5 = z4 + V4 - bh(), 10 < o5)) {
                  if (iu(n5, t5, P4, !E4), Ke2(n5, 0, true) !== 0) break e;
                  o3 = t5, n5.timeoutHandle = E6(nu.bind(null, n5, i5, L4, W4, R4, t5, P4, M4, F4, E4, a5, `Throttled`, C0, r5), o5);
                  break e;
                }
                nu(n5, i5, L4, W4, R4, t5, P4, M4, F4, E4, a5, null, C0, r5);
              }
            }
            break;
          }
        } while (1);
        Qu(e5);
      }
      function nu(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u5, d5, f5, p5) {
        e5.timeoutHandle = O6;
        var m5 = t5.subtreeFlags, h5 = (a5 & 335544064) === a5, g5 = null;
        (h5 || m5 & 8192 || (m5 & 16785408) == 16785408) && (g5 = { stylesheets: null, count: 0, imgCount: 0, imgBytes: 0, suspenseyImages: [], waitingForImages: true, waitingForViewTransition: false, unsuspend: mn }, D22 = null, Hl(t5, a5, g5), h5 && (m5 = g5, h5 = e5.containerInfo, h5 = (h5.nodeType === 9 ? h5 : h5.ownerDocument).__reactViewTransition, h5 != null && (m5.count++, m5.waitingForViewTransition = true, m5 = Vp.bind(m5), h5.finished.then(m5, m5))), m5 = (a5 & 62914560) === a5 ? z4 - bh() : (a5 & 4194048) === a5 ? B4 - bh() : 0, m5 = zp(g5, m5), m5 !== null) ? (o3 = a5, e5.cancelPendingCommit = m5(Tu.bind(null, e5, t5, a5, n5, r5, i5, o5, s5, c5, l5, u5, g5, g5.waitingForViewTransition ? `Waiting for the previous Animation` : 0 < g5.count ? 0 < g5.imgCount ? `Suspended on CSS and Images` : `Suspended on CSS` : g5.imgCount === 1 ? `Suspended on an Image` : 0 < g5.imgCount ? `Suspended on Images` : null, f5, p5)), iu(e5, a5, o5, !l5)) : Tu(e5, t5, a5, n5, r5, i5, o5, s5, c5, l5, u5, g5, d5, f5, p5);
      }
      function ru(e5) {
        for (var t5 = e5; ; ) {
          var n5 = t5.tag;
          if ((n5 === 0 || n5 === 11 || n5 === 15) && t5.flags & 16384 && (n5 = t5.updateQueue, n5 !== null && (n5 = n5.stores, n5 !== null))) for (var r5 = 0; r5 < n5.length; r5++) {
            var i5 = n5[r5], a5 = i5.getSnapshot;
            i5 = i5.value;
            try {
              if (!G_(a5(), i5)) return false;
            } catch {
              return false;
            }
          }
          if (n5 = t5.child, t5.subtreeFlags & 16384 && n5 !== null) n5.return = t5, t5 = n5;
          else {
            if (t5 === e5) break;
            for (; t5.sibling === null; ) {
              if (t5.return === null || t5.return === e5) return true;
              t5 = t5.return;
            }
            t5.sibling.return = t5.return, t5 = t5.sibling;
          }
        }
        return true;
      }
      function iu(e5, t5, n5, r5) {
        t5 = Je2(e5, t5), t5 &= ~N4, t5 &= ~M4, e5.suspendedLanes |= t5, e5.pingedLanes &= ~t5, r5 && (e5.warmLanes |= t5), r5 = e5.expirationTimes;
        for (var i5 = t5; 0 < i5; ) {
          var a5 = 31 - Nh(i5), o5 = 1 << a5;
          r5[a5] = -1, i5 &= ~o5;
        }
        n5 !== 0 && Qe2(e5, n5, t5);
      }
      function au() {
        return (f4 & (r4 | i4)) !== n4 || ($u(0, false), false);
      }
      function ou() {
        if (Q !== null) {
          if (w4 === m4) var e5 = Q.return;
          else e5 = Q, oi(), Ga(e5), Zv = null, Qv = 0, e5 = Q;
          for (; e5 !== null; ) gc(e5.alternate, e5), e5 = e5.return;
          Q = null;
        }
      }
      function su(e5, t5) {
        e5 & 127 && (M0 = t5), e5 & 4194048 && (H0 = t5), e5 & 62914560 && ($0 = t5), e5 & 2080374784 && (ev = t5);
      }
      function cu(e5, t5) {
        w1 && (console.timeStamp(`Blocking Track`, 3e-3, 3e-3, `Blocking`, H, `primary-light`), console.timeStamp(`Transition Track`, 3e-3, 3e-3, `Transition`, H, `primary-light`), console.timeStamp(`Suspense Track`, 3e-3, 3e-3, `Suspense`, H, `primary-light`), console.timeStamp(`Idle Track`, 3e-3, 3e-3, `Idle`, H, `primary-light`));
        var n5 = C0;
        if (C0 = y0(), $ !== 0 && 0 < n5) {
          if (cr($), A4 === c4 || A4 === l4) mr(n5, C0, t5, G4);
          else {
            var r5 = C0, i5 = G4;
            if (w1 && !(r5 <= n5)) {
              var a5 = (t5 & 738197653) === t5 ? `tertiary-dark` : `primary-dark`, o5 = (t5 & 536870912) === t5 ? `Prewarm` : (t5 & 201326741) === t5 ? `Interrupted Hydration` : `Interrupted Render`;
              i5 ? i5.run(console.timeStamp.bind(console, o5, n5, r5, U, H, a5)) : console.timeStamp(o5, n5, r5, U, H, a5);
            }
          }
          su($, C0);
        }
        if (n5 = G4, G4 = null, t5 & 127) {
          G4 = P0, i5 = 0 <= N0 && N0 < M0 ? M0 : N0, r5 = 0 <= R0 && R0 < M0 ? M0 : R0, a5 = 0 <= r5 ? r5 : 0 <= i5 ? i5 : C0, 0 <= V0 ? (cr(2), hr(V0, a5, t5, n5)) : tv & 127 && (cr(2), br(M0, a5, nv)), n5 = i5;
          var s5 = r5, c5 = z0, l5 = 0 < B0, u5 = F0 === x0, d5 = F0 === S0;
          if (i5 = C0, r5 = P0, a5 = I0, o5 = L0, w1) {
            if (U = `Blocking`, 0 < n5 ? n5 > i5 && (n5 = i5) : n5 = i5, 0 < s5 ? s5 > n5 && (s5 = n5) : s5 = n5, c5 !== null && n5 > s5) {
              var f5 = l5 ? `secondary-light` : `warning`;
              r5 ? r5.run(console.timeStamp.bind(console, l5 ? `Consecutive` : `Event: ` + c5, s5, n5, U, H, f5)) : console.timeStamp(l5 ? `Consecutive` : `Event: ` + c5, s5, n5, U, H, f5);
            }
            i5 > n5 && (s5 = u5 ? `error` : (t5 & 738197653) === t5 ? `tertiary-light` : `primary-light`, u5 = d5 ? `Promise Resolved` : u5 ? `Cascading Update` : 5 < i5 - n5 ? `Update Blocked` : `Update`, d5 = [], o5 != null && d5.push([`Component name`, o5]), a5 != null && d5.push([`Method name`, a5]), n5 = { start: n5, end: i5, detail: { devtools: { properties: d5, track: U, trackGroup: H, color: s5 } } }, r5 ? r5.run(performance.measure.bind(performance, u5, n5)) : performance.measure(u5, n5), performance.clearMeasures(u5));
          }
          N0 = -1.1, F0 = 0, L0 = I0 = null, V0 = -1.1, B0 = R0, R0 = -1.1, M0 = y0();
        }
        return t5 & 4194048 && (G4 = K0, i5 = 0 <= U0 && U0 < H0 ? H0 : U0, n5 = 0 <= W0 && W0 < H0 ? H0 : W0, r5 = 0 <= Y0 && Y0 < H0 ? H0 : Y0, a5 = 0 <= r5 ? r5 : 0 <= n5 ? n5 : C0, 0 <= Q0 ? (cr(256), hr(Q0, a5, t5, G4)) : tv & 4194048 && (cr(256), br(H0, a5, nv)), d5 = r5, s5 = X0, c5 = 0 < Z0, l5 = G0 === S0, a5 = C0, r5 = K0, o5 = q0, u5 = J0, w1 && (U = `Transition`, 0 < n5 ? n5 > a5 && (n5 = a5) : n5 = a5, 0 < i5 ? i5 > n5 && (i5 = n5) : i5 = n5, 0 < d5 ? d5 > i5 && (d5 = i5) : d5 = i5, i5 > d5 && s5 !== null && (f5 = c5 ? `secondary-light` : `warning`, r5 ? r5.run(console.timeStamp.bind(console, c5 ? `Consecutive` : `Event: ` + s5, d5, i5, U, H, f5)) : console.timeStamp(c5 ? `Consecutive` : `Event: ` + s5, d5, i5, U, H, f5)), n5 > i5 && (r5 ? r5.run(console.timeStamp.bind(console, `Action`, i5, n5, U, H, `primary-dark`)) : console.timeStamp(`Action`, i5, n5, U, H, `primary-dark`)), a5 > n5 && (i5 = l5 ? `Promise Resolved` : 5 < a5 - n5 ? `Update Blocked` : `Update`, d5 = [], u5 != null && d5.push([`Component name`, u5]), o5 != null && d5.push([`Method name`, o5]), n5 = { start: n5, end: a5, detail: { devtools: { properties: d5, track: U, trackGroup: H, color: `primary-light` } } }, r5 ? r5.run(performance.measure.bind(performance, i5, n5)) : performance.measure(i5, n5), performance.clearMeasures(i5))), W0 = U0 = -1.1, G0 = 0, Q0 = -1.1, Z0 = Y0, Y0 = -1.1, H0 = y0()), t5 & 62914560 && tv & 62914560 && (cr(4194304), br($0, C0, nv)), t5 & 2080374784 && tv & 2080374784 && (cr(268435456), br(ev, C0, nv)), n5 = e5.timeoutHandle, n5 !== O6 && (e5.timeoutHandle = O6, D6(n5)), n5 = e5.cancelPendingCommit, n5 !== null && (e5.cancelPendingCommit = null, n5()), o3 = 0, ou(), p4 = e5, Q = n5 = Nr(e5.current, null), $ = t5, w4 = m4, T4 = null, E4 = false, D4 = qe2(e5, t5), O4 = false, A4 = a4, F4 = P4 = N4 = M4 = j4 = 0, L4 = I4 = null, R4 = false, k4 = Je2(e5, t5), xr(), e5 = f1(), 1e3 < e5 - u1 && (V.recentlyCreatedOwnerStacks = 0, u1 = e5), pv.discardPendingWarnings(), n5;
      }
      function lu(e5, t5) {
        X = null, V.H = Gy, V.getCurrentStack = null, mh = false, ph = null, t5 === Hv || t5 === Wv ? (t5 = Zi(), w4 = _4) : t5 === Uv ? (t5 = Zi(), w4 = v4) : w4 = t5 === p22 ? S4 : typeof t5 == `object` && t5 && typeof t5.then == `function` ? b4 : h4, T4 = t5;
        var n5 = Q;
        n5 === null ? (A4 = o4, Cs(e5, Vr(t5, e5.current))) : n5.mode & G && Fi(n5);
      }
      function uu() {
        var e5 = gy.current;
        return e5 === null ? true : ($ & 4194048) === $ ? _y === null : ($ & 62914560) === $ || $ & 536870912 ? e5 === _y : false;
      }
      function du() {
        var e5 = V.H;
        return V.H = Gy, e5 === null ? Gy : e5;
      }
      function fu() {
        var e5 = V.A;
        return V.A = Q2, e5;
      }
      function pu(e5) {
        G4 === null && (G4 = e5._debugTask == null ? null : e5._debugTask);
      }
      function mu() {
        A4 = l4, E4 || ($ & 4194048) !== $ && gy.current !== null || (D4 = true), !(j4 & 134217727) && !(M4 & 134217727) || p4 === null || iu(p4, $, P4, false);
      }
      function hu(e5, t5, n5) {
        var r5 = f4;
        f4 |= r4;
        var i5 = du(), a5 = fu();
        if (p4 !== e5 || $ !== t5) {
          if (Mh) {
            var o5 = e5.memoizedUpdaters;
            0 < o5.size && (Yu(e5, $), o5.clear()), M2(e5, t5);
          }
          W4 = null, cu(e5, t5);
        }
        t5 = false, o5 = A4;
        e: do
          try {
            if (w4 !== m4 && Q !== null) {
              var s5 = Q, c5 = T4;
              switch (w4) {
                case S4:
                  ou(), o5 = u4;
                  break e;
                case _4:
                case g4:
                case C4:
                case b4:
                  gy.current === null && (t5 = true);
                  var l5 = w4;
                  if (w4 = m4, T4 = null, Su(e5, s5, c5, l5), n5 && D4) {
                    o5 = a4;
                    break e;
                  }
                  break;
                default:
                  l5 = w4, w4 = m4, T4 = null, Su(e5, s5, c5, l5);
              }
            }
            gu(), o5 = A4;
            break;
          } catch (t7) {
            lu(e5, t7);
          }
        while (1);
        return t5 && e5.shellSuspendCounter++, oi(), f4 = r5, V.H = i5, V.A = a5, Q === null && (p4 = null, $ = 0, xr()), o5;
      }
      function gu() {
        for (; Q !== null; ) yu(Q);
      }
      function _u(e5, t5) {
        var n5 = f4;
        f4 |= r4;
        var r5 = du(), i5 = fu();
        if (p4 !== e5 || $ !== t5) {
          if (Mh) {
            var a5 = e5.memoizedUpdaters;
            0 < a5.size && (Yu(e5, $), a5.clear()), M2(e5, t5);
          }
          W4 = null, H4 = bh() + U4, cu(e5, t5);
        } else D4 = qe2(e5, t5);
        e: do
          try {
            if (w4 !== m4 && Q !== null) t: switch (t5 = Q, a5 = T4, w4) {
              case h4:
                w4 = m4, T4 = null, Su(e5, t5, a5, h4);
                break;
              case g4:
              case C4:
                if (Ji(a5)) {
                  w4 = m4, T4 = null, bu(t5);
                  break;
                }
                t5 = function() {
                  w4 !== g4 && w4 !== C4 || p4 !== e5 || (w4 = x4), Qu(e5);
                }, a5.then(t5, t5);
                break e;
              case _4:
                w4 = x4;
                break e;
              case v4:
                w4 = y4;
                break e;
              case x4:
                Ji(a5) ? (w4 = m4, T4 = null, bu(t5)) : (w4 = m4, T4 = null, Su(e5, t5, a5, x4));
                break;
              case y4:
                var o5 = null;
                switch (Q.tag) {
                  case 26:
                    o5 = Q.memoizedState;
                  case 5:
                  case 27:
                    var s5 = Q;
                    if (o5 ? Fp(o5) : s5.stateNode.complete) {
                      w4 = m4, T4 = null;
                      var c5 = s5.sibling;
                      if (c5 !== null) Q = c5;
                      else {
                        var l5 = s5.return;
                        l5 === null ? Q = null : (Q = l5, Cu(l5));
                      }
                      break t;
                    }
                    break;
                  default:
                    console.error(`Unexpected type of fiber triggered a suspensey commit. This is a bug in React.`);
                }
                w4 = m4, T4 = null, Su(e5, t5, a5, y4);
                break;
              case b4:
                w4 = m4, T4 = null, Su(e5, t5, a5, b4);
                break;
              case S4:
                ou(), A4 = u4;
                break e;
              default:
                throw Error(`Unexpected SuspendedReason. This is a bug in React.`);
            }
            V.actQueue === null ? vu() : gu();
            break;
          } catch (t7) {
            lu(e5, t7);
          }
        while (1);
        return oi(), V.H = r5, V.A = i5, f4 = n5, Q === null ? (p4 = null, $ = 0, xr(), A4) : a4;
      }
      function vu() {
        for (; Q !== null && !vh(); ) yu(Q);
      }
      function yu(e5) {
        var t5 = e5.alternate;
        (e5.mode & G) === W ? t5 = T2(e5, sc, t5, e5, k4) : (Pi(e5), t5 = T2(e5, sc, t5, e5, k4), Fi(e5)), e5.memoizedProps = e5.pendingProps, t5 === null ? Cu(e5) : Q = t5;
      }
      function bu(e5) {
        var t5 = T2(e5, xu, e5);
        e5.memoizedProps = e5.pendingProps, t5 === null ? Cu(e5) : Q = t5;
      }
      function xu(e5) {
        var t5 = e5.alternate, n5 = (e5.mode & G) !== W;
        switch (n5 && Pi(e5), e5.tag) {
          case 15:
          case 0:
            t5 = Vs(t5, e5, e5.pendingProps, e5.type, void 0, $);
            break;
          case 11:
            t5 = Vs(t5, e5, e5.pendingProps, e5.type.render, e5.ref, $);
            break;
          case 5:
            Ga(e5);
            var r5 = e5;
            r5 === t0 && (K ? (ei(r5), r5.tag === 5 && r5.stateNode != null && (n0 = r5.stateNode)) : (ei(r5), K = true));
          default:
            gc(t5, e5), e5 = Q = Pr(e5, k4), t5 = sc(t5, e5, k4);
        }
        return n5 && Fi(e5), t5;
      }
      function Su(e5, t5, n5, r5) {
        oi(), Ga(t5), Zv = null, Qv = 0;
        var i5 = t5.return;
        try {
          if (Os(e5, i5, t5, n5, $)) {
            A4 = o4, Cs(e5, Vr(n5, e5.current)), Q = null;
            return;
          }
        } catch (t7) {
          if (i5 !== null) throw Q = i5, t7;
          A4 = o4, Cs(e5, Vr(n5, e5.current)), Q = null;
          return;
        }
        t5.flags & 32768 ? (K || r5 === h4 ? e5 = true : D4 || $ & 536870912 ? e5 = false : (E4 = e5 = true, (r5 === g4 || r5 === C4 || r5 === _4 || r5 === b4) && (r5 = gy.current, r5 !== null && r5.tag === 13 && (r5.flags |= 16384))), wu(t5, e5)) : Cu(t5);
      }
      function Cu(e5) {
        var t5 = e5;
        do {
          if (t5.flags & 32768) {
            wu(t5, E4);
            return;
          }
          var n5 = t5.alternate;
          if (e5 = t5.return, Pi(t5), n5 = T2(t5, mc, n5, t5, k4), (t5.mode & G) !== W && Ii(t5), n5 !== null) {
            Q = n5;
            return;
          }
          if (t5 = t5.sibling, t5 !== null) {
            Q = t5;
            return;
          }
          Q = t5 = e5;
        } while (t5 !== null);
        A4 === a4 && (A4 = d4);
      }
      function wu(e5, t5) {
        do {
          var n5 = hc(e5.alternate, e5);
          if (n5 !== null) {
            n5.flags &= 32767, Q = n5;
            return;
          }
          if ((e5.mode & G) !== W) {
            Ii(e5), n5 = e5.actualDuration;
            for (var r5 = e5.child; r5 !== null; ) n5 += r5.actualDuration, r5 = r5.sibling;
            e5.actualDuration = n5;
          }
          if (n5 = e5.return, n5 !== null && (n5.flags |= 32768, n5.subtreeFlags = 0, n5.deletions = null), !t5 && (e5 = e5.sibling, e5 !== null)) {
            Q = e5;
            return;
          }
          Q = e5 = n5;
        } while (e5 !== null);
        A4 = u4, Q = null;
      }
      function Tu(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u5, d5, f5, p5, m5) {
        e5.cancelPendingCommit = null;
        do
          Iu();
        while (r3 !== Z4);
        if (pv.flushLegacyContextWarning(), pv.flushPendingUnsafeLifecycleWarnings(), (f4 & (r4 | i4)) !== n4) throw Error(`Should not already be working.`);
        if (cr(n5), u5 === s4) gr(p5, m5, n5, G4);
        else if (r5 !== null) {
          if (l5 = t5 !== null && t5.alternate !== null && t5.alternate.memoizedState.isDehydrated && !!(t5.flags & 256), a5 = G4, w1 && !(m5 <= p5)) {
            u5 = [];
            for (var h5 = 0; h5 < r5.length; h5++) {
              var g5 = r5[h5].value;
              u5.push([`Recoverable Error`, typeof g5 == `object` && g5 && typeof g5.message == `string` ? String(g5.message) : String(g5)]);
            }
            p5 = { start: p5, end: m5, detail: { devtools: { color: `primary-dark`, track: U, trackGroup: H, tooltipText: l5 ? `Hydration Failed` : `Recovered after Error`, properties: u5 } } }, a5 ? a5.run(performance.measure.bind(performance, `Recovered`, p5)) : performance.measure(`Recovered`, p5), performance.clearMeasures(`Recovered`);
          }
        } else a5 = G4, !w1 || m5 <= p5 || (l5 = (n5 & 738197653) === n5 ? `tertiary-dark` : `primary-dark`, u5 = (n5 & 536870912) === n5 ? `Prepared` : (n5 & 201326741) === n5 ? `Hydrated` : `Render`, a5 ? a5.run(console.timeStamp.bind(console, u5, p5, m5, U, H, l5)) : console.timeStamp(u5, p5, m5, U, H, l5));
        if (t5 !== null) {
          if (n5 === 0 && console.error(`finishedLanes should not be empty during a commit. This is a bug in React.`), t5 === e5.current) throw Error(`Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.`);
          e5 === p4 && (Q = p4 = null, $ = 0), a3 = t5, i3 = e5, o3 = n5, l3 = i5, u3 = r5, c3 = m5, m3 = f5, h3 = q4, g3 = null, Eu(e5, t5, n5, o5, s5, c5, d5, f5, m5);
        }
      }
      function Eu(e5, t5, n5, r5, i5, a5, o5, s5, c5) {
        var l5 = t5.lanes | t5.childLanes;
        if (s3 = l5, l5 |= I1, Ze2(e5, n5, l5, r5, i5, a5), f3 = null, (n5 & 335544064) === n5 ? (p3 = xi(e5), r5 = 10262) : (p3 = null, r5 = 10256), t5.actualDuration !== 0 || (t5.subtreeFlags & r5) !== 0 || (t5.flags & r5) !== 0 ? (e5.callbackNode = null, e5.callbackPriority = 0, Xu(wh, function() {
          return T6 = window.event, h3 === q4 && (h3 = Y4), Lu(), null;
        })) : (e5.callbackNode = null, e5.callbackPriority = 0), E0 = null, w0 = y0(), s5 !== null && _r(c5, w0, s5, G4), E22 = false, s5 = !!(t5.flags & 13878), t5.subtreeFlags & 13878 || s5) {
          s5 = V.T, V.T = null, c5 = Km.p, Km.p = zh, r5 = f4, f4 |= i4;
          try {
            ul(e5, t5, n5);
          } finally {
            f4 = r5, Km.p = c5, V.T = s5;
          }
        }
        r3 = Q4, E22 ? (tv |= n5, nv = null, d3 = Of(o5, e5.containerInfo, p3, ju, Mu, Au, Nu, Lu, Du, Ou, ku.bind(null, n5))) : (ju(), Mu(), Nu());
      }
      function Du(e5) {
        r3 !== Z4 && (0, i3.onRecoverableError)(e5, Pu(null));
      }
      function Ou(e5) {
        T0 = y0(), yr(m3 === null ? c3 : w0, T0, E0, h3 === J4, G4), m3 = g3 = e5;
      }
      function ku(e5) {
        if ((tv & e5) !== 0) {
          var t5 = nv;
          tv &= ~e5, nv = null, e5 & 4194048 && !($ & 4194048) && !(o3 & 4194048) && (cr(256), br(H0, bh(), t5)), e5 & 62914560 && !($ & 62914560) && !(o3 & 62914560) && (cr(4194304), br($0, bh(), t5)), e5 & 2080374784 && !($ & 2080374784) && !(o3 & 2080374784) && (cr(268435456), br(ev, bh(), t5));
        }
      }
      function Au() {
        r3 === e3 && (r3 = Z4, Ol(a3, i3), r3 = t3);
      }
      function ju() {
        if (r3 === Q4) {
          r3 = Z4;
          var e5 = i3, t5 = a3, n5 = o3, r5 = !!(t5.flags & 13878);
          if (t5.subtreeFlags & 13878 || r5) {
            r5 = V.T, V.T = null;
            var i5 = Km.p;
            Km.p = zh;
            var a5 = f4;
            f4 |= i4;
            try {
              V2 = n5, H2 = e5, W2 = G2 = false, Di(), wl(t5, e5, n5), H2 = V2 = null, n5 = x6;
              var o5 = Jn(e5.containerInfo), s5 = n5.focusedElem, c5 = n5.selectionRange;
              if (o5 !== s5 && s5 && s5.ownerDocument && qn(s5.ownerDocument.documentElement, s5)) {
                if (c5 !== null && Yn(s5)) {
                  var l5 = c5.start, u5 = c5.end;
                  if (u5 === void 0 && (u5 = l5), `selectionStart` in s5) s5.selectionStart = l5, s5.selectionEnd = Math.min(u5, s5.value.length);
                  else {
                    var d5 = s5.ownerDocument || document, f5 = d5 && d5.defaultView || window;
                    if (f5.getSelection) {
                      var p5 = f5.getSelection(), m5 = s5.textContent.length, h5 = Math.min(c5.start, m5), g5 = c5.end === void 0 ? h5 : Math.min(c5.end, m5);
                      !p5.extend && h5 > g5 && (o5 = g5, g5 = h5, h5 = o5);
                      var _5 = Kn(s5, h5), v5 = Kn(s5, g5);
                      if (_5 && v5 && (p5.rangeCount !== 1 || p5.anchorNode !== _5.node || p5.anchorOffset !== _5.offset || p5.focusNode !== v5.node || p5.focusOffset !== v5.offset)) {
                        var y5 = d5.createRange();
                        y5.setStart(_5.node, _5.offset), p5.removeAllRanges(), h5 > g5 ? (p5.addRange(y5), p5.extend(v5.node, v5.offset)) : (y5.setEnd(v5.node, v5.offset), p5.addRange(y5));
                      }
                    }
                  }
                }
                for (d5 = [], p5 = s5; p5 = p5.parentNode; ) p5.nodeType === 1 && d5.push({ element: p5, left: p5.scrollLeft, top: p5.scrollTop });
                for (typeof s5.focus == `function` && s5.focus(), s5 = 0; s5 < d5.length; s5++) {
                  var b5 = d5[s5];
                  b5.element.scrollLeft = b5.left, b5.element.scrollTop = b5.top;
                }
              }
              gb = !!b6, x6 = b6 = null;
            } finally {
              f4 = a5, Km.p = i5, V.T = r5;
            }
          }
          e5.current = t5, r3 = $4;
        }
      }
      function Mu() {
        if (r3 === $4) {
          r3 = Z4;
          var e5 = g3;
          if (e5 !== null) {
            w0 = y0();
            var t5 = T0, n5 = w0;
            !w1 || n5 <= t5 || (nv ? nv.run(console.timeStamp.bind(console, e5, t5, n5, U, H, `secondary-light`)) : console.timeStamp(e5, t5, n5, U, H, `secondary-light`));
          }
          e5 = i3, t5 = a3, n5 = o3;
          var r5 = !!(t5.flags & 8772);
          if (t5.subtreeFlags & 8772 || r5) {
            r5 = V.T, V.T = null;
            var i5 = Km.p;
            Km.p = zh;
            var a5 = f4;
            f4 |= i4;
            try {
              V2 = n5, H2 = e5, Di(), fl(e5, t5.alternate, t5), H2 = V2 = null;
            } finally {
              f4 = a5, Km.p = i5, V.T = r5;
            }
          }
          e5 = c3, t5 = m3, T0 = y0(), yr(t5 === null ? e5 : w0, T0, E0, h3 === J4, G4), r3 = e3;
        }
      }
      function Nu() {
        if (r3 === t3 || r3 === e3) {
          if (r3 === t3) {
            var e5 = T0;
            T0 = y0();
            var t5 = T0, n5 = h3 === J4;
            !w1 || t5 <= e5 || (nv ? nv.run(console.timeStamp.bind(console, n5 ? `Interrupted View Transition` : `Starting Animation`, e5, t5, U, H, n5 ? `error` : `secondary-light`)) : console.timeStamp(n5 ? `Interrupted View Transition` : `Starting Animation`, e5, t5, U, H, n5 ? ` error` : `secondary-light`)), h3 !== J4 && (h3 = X4);
          }
          r3 = Z4, e5 = d3, d3 = null, yh(), t5 = i3;
          var r5 = a3;
          n5 = o3;
          var i5 = u3, a5 = (n5 & 335544064) === n5 ? 10262 : 10256;
          (a5 = r5.actualDuration !== 0 || (r5.subtreeFlags & a5) !== 0 || (r5.flags & a5) !== 0) ? r3 = n3 : (r3 = Z4, a3 = i3 = null, Fu(t5, t5.pendingLanes), C3 = 0, w3 = null);
          var o5 = t5.pendingLanes;
          if (o5 === 0 && (K4 = null), a5 || qu(t5), o5 = tt2(n5), r5 = r5.stateNode, Ah && typeof Ah.onCommitFiberRoot == `function`) try {
            var s5 = (r5.current.flags & 128) == 128;
            switch (o5) {
              case zh:
                var c5 = Sh;
                break;
              case Bh:
                c5 = Ch;
                break;
              case Vh:
                c5 = wh;
                break;
              case Hh:
                c5 = Eh;
                break;
              default:
                c5 = wh;
            }
            Ah.onCommitFiberRoot(kh, r5, c5, s5);
          } catch (e7) {
            jh || (jh = true, console.error(`React instrumentation encountered an error: %o`, e7));
          }
          if (Mh && t5.memoizedUpdaters.clear(), Yl(), i5 !== null) {
            s5 = V.T, c5 = Km.p, Km.p = zh, V.T = null;
            try {
              var l5 = t5.onRecoverableError;
              for (r5 = 0; r5 < i5.length; r5++) {
                var u5 = i5[r5], d5 = Pu(u5.stack);
                T2(u5.source, l5, u5.value, d5);
              }
            } finally {
              V.T = s5, Km.p = c5;
            }
          }
          if (l5 = f3, u5 = p3, p3 = null, l5 !== null && (f3 = null, u5 === null && (u5 = []), e5 !== null)) for (d5 = 0; d5 < l5.length; d5++) i5 = (0, l5[d5])(u5), i5 !== void 0 && e5.finished.finally(i5);
          o3 & 3 && Iu(), Qu(t5), o5 = t5.pendingLanes, n5 & 261930 && o5 & 42 ? (ov = true, t5 === y3 ? v3++ : (v3 = 0, y3 = t5)) : (v3 = 0, y3 = null), a5 || su(n5, T0), $u(0, false);
        }
      }
      function Pu(e5) {
        return e5 = { componentStack: e5 }, Object.defineProperty(e5, "digest", { get: function() {
          console.error(`You are accessing "digest" from the errorInfo object passed to onRecoverableError. This property is no longer provided as part of errorInfo but can be accessed as a property of the Error instance itself.`);
        } }), e5;
      }
      function Fu(e5, t5) {
        (e5.pooledCacheLanes &= t5) === 0 && (t5 = e5.pooledCache, t5 != null && (e5.pooledCache = null, yi(t5)));
      }
      function Iu() {
        return d3 !== null && (d3.skipTransition(), E3 || (E3 = true, console.warn(`A flushSync update cancelled a View Transition because it was called while the View Transition was still preparing. To preserve the synchronous semantics, React had to skip the View Transition. If you can, try to avoid flushSync() in a scenario that's likely to interfere.`)), d3 = null, h3 = J4), ju(), Mu(), Nu(), Lu();
      }
      function Lu() {
        if (r3 !== n3) return false;
        var e5 = i3, t5 = s3;
        s3 = 0;
        var n5 = tt2(o3), r5 = Vh === 0 || Vh > n5 ? Vh : n5;
        n5 = V.T;
        var i5 = Km.p;
        try {
          Km.p = r5, V.T = null;
          var a5 = l3;
          l3 = null, r5 = i3;
          var o5 = o3;
          if (r3 = Z4, a3 = i3 = null, o3 = 0, (f4 & (r4 | i4)) !== n4) throw Error(`Cannot flush passive effects while already rendering.`);
          cr(o5), b3 = true, x3 = false;
          var s5 = 0;
          if (E0 = null, s5 = bh(), h3 === X4) br(T0, s5, nv);
          else {
            var c5 = T0, l5 = s5, u5 = h3 === Y4;
            !w1 || l5 <= c5 || (G4 ? G4.run(console.timeStamp.bind(console, u5 ? `Waiting for Paint` : `Waiting`, c5, l5, U, H, `secondary-light`)) : console.timeStamp(u5 ? `Waiting for Paint` : `Waiting`, c5, l5, U, H, `secondary-light`));
          }
          c5 = f4, f4 |= i4;
          var d5 = r5.current;
          Di(), Gl(d5);
          var f5 = r5.current;
          d5 = c3, Di(), Ll(r5, f5, o5, a5, d5), qu(r5), f4 = c5;
          var p5 = bh();
          if (f5 = s5, d5 = G4, E0 === null ? !w1 || p5 <= f5 || (d5 ? d5.run(console.timeStamp.bind(console, `Remaining Effects`, f5, p5, U, H, `secondary-dark`)) : console.timeStamp(`Remaining Effects`, f5, p5, U, H, `secondary-dark`)) : vr(f5, p5, E0, true, d5), su(o5, p5), $u(0, false), x3 ? r5 === w3 ? C3++ : (C3 = 0, w3 = r5) : C3 = 0, x3 = b3 = false, Ah && typeof Ah.onPostCommitFiberRoot == `function`) try {
            Ah.onPostCommitFiberRoot(kh, r5);
          } catch (e7) {
            jh || (jh = true, console.error(`React instrumentation encountered an error: %o`, e7));
          }
          var m5 = r5.current.stateNode;
          return m5.effectDuration = 0, m5.passiveEffectDuration = 0, true;
        } finally {
          Km.p = i5, V.T = n5, Fu(e5, t5);
        }
      }
      function Ru(e5, t5, n5) {
        t5 = Vr(n5, t5), Ri(t5), t5 = Ts(e5.stateNode, t5, 2), e5 = ga(e5, t5, 2), e5 !== null && (Xe2(e5, 2), Qu(e5));
      }
      function zu(e5, t5, n5) {
        if (T3 = false, e5.tag === 3) Ru(e5, e5, n5);
        else {
          for (; t5 !== null; ) {
            if (t5.tag === 3) {
              Ru(t5, e5, n5);
              return;
            }
            if (t5.tag === 1) {
              var r5 = t5.stateNode;
              if (typeof t5.type.getDerivedStateFromError == `function` || typeof r5.componentDidCatch == `function` && (K4 === null || !K4.has(r5))) {
                e5 = Vr(n5, e5), Ri(e5), n5 = Es(2), r5 = ga(t5, n5, 2), r5 !== null && (Ds(n5, r5, t5, e5), Xe2(r5, 2), Qu(r5));
                return;
              }
            }
            t5 = t5.return;
          }
          console.error(`Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Potential causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.

Error message:

%s`, n5);
        }
      }
      function Bu(e5, t5, n5) {
        var r5 = e5.pingCache;
        if (r5 === null) {
          r5 = e5.pingCache = new t4();
          var i5 = /* @__PURE__ */ new Set();
          r5.set(t5, i5);
        } else i5 = r5.get(t5), i5 === void 0 && (i5 = /* @__PURE__ */ new Set(), r5.set(t5, i5));
        i5.has(n5) || (O4 = true, i5.add(n5), r5 = Vu.bind(null, e5, t5, n5), Mh && Yu(e5, n5), t5.then(r5, r5));
      }
      function Vu(e5, t5, n5) {
        var r5 = e5.pingCache;
        r5 !== null && r5.delete(t5), e5.pingedLanes |= e5.suspendedLanes & n5, e5.warmLanes &= ~n5, n5 & 127 ? 0 > N0 && (M0 = N0 = y0(), P0 = b0(`Promise Resolved`), F0 = S0) : n5 & 4194048 && 0 > W0 && (H0 = W0 = y0(), K0 = b0(`Promise Resolved`), G0 = S0), Xl() && V.actQueue === null && console.error(`A suspended resource finished loading inside a test, but the event was not wrapped in act(...).

When testing, code that resolves suspended data should be wrapped into act(...):

act(() => {
  /* finish loading suspended data */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act`), p4 === e5 && ($ & n5) === n5 && ((A4 === l4 || A4 === c4 && ($ & 62914560) === $ && bh() - z4 < V4) && (f4 & r4) === n4 ? cu(e5, 0) : N4 |= n5, F4 === $ && (F4 = 0)), Qu(e5);
      }
      function Hu(e5, t5) {
        t5 === 0 && (t5 = Ye2()), e5 = wr(e5, t5), e5 !== null && (Xe2(e5, t5), Qu(e5));
      }
      function Uu(e5) {
        var t5 = e5.memoizedState, n5 = 0;
        t5 !== null && (n5 = t5.retryLane), Hu(e5, n5);
      }
      function Wu(e5, t5) {
        var n5 = 0;
        switch (e5.tag) {
          case 31:
          case 13:
            var r5 = e5.stateNode, i5 = e5.memoizedState;
            i5 !== null && (n5 = i5.retryLane);
            break;
          case 19:
            r5 = e5.stateNode;
            break;
          case 22:
            r5 = e5.stateNode._retryCache;
            break;
          default:
            throw Error(`Pinged unknown suspense boundary type. This is probably a bug in React.`);
        }
        r5 !== null && r5.delete(t5), Hu(e5, n5);
      }
      function Gu(e5, t5, n5) {
        if (t5.subtreeFlags & 134225920) for (t5 = t5.child; t5 !== null; ) {
          var r5 = e5, i5 = t5, a5 = i5.type === km;
          a5 = n5 || a5, i5.tag === 22 ? i5.memoizedState === null && (a5 && i5.flags & 134225920 ? T2(i5, Ku, r5, i5) : i5.subtreeFlags & 134217728 && T2(i5, Gu, r5, i5, a5)) : i5.flags & 134217728 ? a5 && T2(i5, Ku, r5, i5) : Gu(r5, i5, a5), t5 = t5.sibling;
        }
      }
      function Ku(e5, t5) {
        D2(true);
        try {
          Al(t5, M22), ql(t5), Ml(e5, t5.alternate, t5, M22), zl(e5, t5, 0, null, false, 0);
        } finally {
          D2(false);
        }
      }
      function qu(e5) {
        var t5 = true;
        e5.current.mode & (V1 | H1) || (t5 = false), Gu(e5, e5.current, t5);
      }
      function Ju(e5) {
        if ((f4 & r4) === n4) {
          var t5 = e5.tag;
          if (t5 === 3 || t5 === 1 || t5 === 0 || t5 === 11 || t5 === 14 || t5 === 15) {
            if (t5 = S2(e5) || `ReactComponent`, D3 !== null) {
              if (D3.has(t5)) return;
              D3.add(t5);
            } else D3 = /* @__PURE__ */ new Set([t5]);
            T2(e5, function() {
              console.error(`Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously tries to update the component. Move this work to useEffect instead.`);
            });
          }
        }
      }
      function Yu(e5, t5) {
        Mh && e5.memoizedUpdaters.forEach(function(n5) {
          et2(e5, n5, t5);
        });
      }
      function Xu(e5, t5) {
        var n5 = V.actQueue;
        return n5 === null ? gh(e5, t5) : (n5.push(t5), A3);
      }
      function Zu(e5) {
        Xl() && V.actQueue === null && T2(e5, function() {
          console.error(`An update to %s inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act`, S2(e5));
        });
      }
      function Qu(e5) {
        e5 !== M3 && e5.next === null && (M3 === null ? j3 = M3 = e5 : M3 = M3.next = e5), F3 = true, V.actQueue === null ? N3 || (N3 = true, od()) : P3 || (P3 = true, od());
      }
      function $u(e5, t5) {
        if (!I3 && F3) {
          I3 = true;
          do
            for (var n5 = false, r5 = j3; r5 !== null; ) {
              if (!t5) {
                if (e5 !== 0) {
                  var i5 = r5.pendingLanes;
                  if (i5 === 0) var a5 = 0;
                  else {
                    var o5 = r5.suspendedLanes, s5 = r5.pingedLanes;
                    a5 = (1 << 31 - Nh(42 | e5) + 1) - 1, a5 &= i5 & ~(o5 & ~s5), a5 = a5 & 201326741 ? a5 & 201326741 | 1 : a5 ? a5 | 2 : 0;
                  }
                  a5 !== 0 && (n5 = true, id(r5, a5));
                } else a5 = $, a5 = Ke2(r5, r5 === p4 ? a5 : 0, r5.cancelPendingCommit !== null || r5.timeoutHandle !== O6), !(a5 & 3) || qe2(r5, a5) || (n5 = true, id(r5, a5));
              }
              r5 = r5.next;
            }
          while (n5);
          I3 = false;
        }
      }
      function ed() {
        T6 = window.event, td();
      }
      function td() {
        F3 = P3 = N3 = false;
        var e5 = 0;
        L3 !== 0 && Zd() && (e5 = L3);
        for (var t5 = bh(), n5 = null, r5 = j3; r5 !== null; ) {
          var i5 = r5.next, a5 = nd(r5, t5);
          a5 === 0 ? (r5.next = null, n5 === null ? j3 = i5 : n5.next = i5, i5 === null && (M3 = n5)) : (n5 = r5, (e5 !== 0 || a5 & 3) && (F3 = true)), r5 = i5;
        }
        r3 !== Z4 && r3 !== n3 || $u(e5, false), L3 !== 0 && (L3 = 0);
      }
      function nd(e5, t5) {
        for (var n5 = e5.suspendedLanes, r5 = e5.pingedLanes, i5 = e5.expirationTimes, a5 = e5.pendingLanes & -62914561; 0 < a5; ) {
          var o5 = 31 - Nh(a5), s5 = 1 << o5, c5 = i5[o5];
          c5 === -1 ? ((s5 & n5) === 0 || (s5 & r5) !== 0) && (i5[o5] = O2(s5, t5)) : c5 <= t5 && (e5.expiredLanes |= s5), a5 &= ~s5;
        }
        if (t5 = p4, n5 = $, n5 = Ke2(e5, e5 === t5 ? n5 : 0, e5.cancelPendingCommit !== null || e5.timeoutHandle !== O6), r5 = e5.callbackNode, n5 === 0 || e5 === t5 && (w4 === g4 || w4 === C4) || e5.cancelPendingCommit !== null) return r5 !== null && ad(r5), e5.callbackNode = null, e5.callbackPriority = 0;
        if (!(n5 & 3) || qe2(e5, n5)) {
          if (t5 = n5 & -n5, t5 !== e5.callbackPriority || V.actQueue !== null && r5 !== R3) ad(r5);
          else return t5;
          switch (tt2(n5)) {
            case zh:
            case Bh:
              n5 = Ch;
              break;
            case Vh:
              n5 = wh;
              break;
            case Hh:
              n5 = Eh;
              break;
            default:
              n5 = wh;
          }
          return r5 = rd.bind(null, e5), V.actQueue === null ? n5 = gh(n5, r5) : (V.actQueue.push(r5), n5 = R3), e5.callbackPriority = t5, e5.callbackNode = n5, t5;
        }
        return r5 !== null && ad(r5), e5.callbackPriority = 2, e5.callbackNode = null, 2;
      }
      function rd(e5, t5) {
        if (ov = av = false, T6 = window.event, r3 !== Z4 && r3 !== n3) return e5.callbackNode = null, e5.callbackPriority = 0, null;
        var n5 = e5.callbackNode;
        if (h3 === q4 && (h3 = Y4), Iu() && e5.callbackNode !== n5) return null;
        var r5 = $;
        return r5 = Ke2(e5, e5 === p4 ? r5 : 0, e5.cancelPendingCommit !== null || e5.timeoutHandle !== O6), r5 === 0 ? null : (tu(e5, r5, t5), nd(e5, bh()), e5.callbackNode != null && e5.callbackNode === n5 ? rd.bind(null, e5) : null);
      }
      function id(e5, t5) {
        if (Iu()) return null;
        av = ov, ov = false, tu(e5, t5, true);
      }
      function ad(e5) {
        e5 !== R3 && e5 !== null && _h(e5);
      }
      function od() {
        V.actQueue !== null && V.actQueue.push(function() {
          return td(), null;
        }), j6(function() {
          (f4 & (r4 | i4)) === n4 ? td() : gh(Sh, ed);
        });
      }
      function sd() {
        if (L3 === 0) {
          var e5 = lv;
          e5 === 0 && (e5 = Ih, Ih <<= 1, !(Ih & 261888) && (Ih = 256)), L3 = e5;
        }
        return L3;
      }
      function cd(e5) {
        return e5 == null || typeof e5 == `symbol` || typeof e5 == `boolean` ? null : typeof e5 == `function` ? e5 : (Ve2(e5, `action`), pn(e5));
      }
      function ld(e5, t5, n5, r5, i5) {
        if (t5 === `submit` && n5 && n5.stateNode === i5) {
          var a5 = cd((i5[Gh] || null).action), o5 = r5.submitter;
          o5 && (t5 = (t5 = o5[Gh] || null) ? cd(t5.formAction) : o5.getAttribute(`formAction`), t5 !== null && (a5 = t5, o5 = null));
          var s5 = new s_(`action`, `action`, null, r5, i5);
          e5.push({ event: s5, listeners: [{ instance: null, listener: function() {
            if (r5.defaultPrevented) {
              if (L3 !== 0) {
                var e7 = new FormData(i5, o5), t7 = { pending: true, data: e7, method: i5.method, action: a5 };
                Object.freeze(t7), Qo(n5, t7, null, e7);
              }
            } else typeof a5 == `function` && (s5.preventDefault(), e7 = new FormData(i5, o5), t7 = { pending: true, data: e7, method: i5.method, action: a5 }, Object.freeze(t7), Qo(n5, t7, a5, e7));
          }, currentTarget: i5 }] });
        }
      }
      function ud(e5, t5, n5) {
        e5.currentTarget = n5;
        try {
          t5(e5);
        } catch (e7) {
          m1(e7);
        }
        e5.currentTarget = null;
      }
      function dd(e5, t5) {
        t5 = !!(t5 & 4);
        for (var n5 = 0; n5 < e5.length; n5++) {
          var r5 = e5[n5];
          e: {
            var i5 = void 0, a5 = r5.event;
            if (r5 = r5.listeners, t5) for (var o5 = r5.length - 1; 0 <= o5; o5--) {
              var s5 = r5[o5], c5 = s5.instance, l5 = s5.currentTarget;
              if (s5 = s5.listener, c5 !== i5 && a5.isPropagationStopped()) break e;
              c5 === null ? ud(a5, s5, l5) : T2(c5, ud, a5, s5, l5), i5 = c5;
            }
            else for (o5 = 0; o5 < r5.length; o5++) {
              if (s5 = r5[o5], c5 = s5.instance, l5 = s5.currentTarget, s5 = s5.listener, c5 !== i5 && a5.isPropagationStopped()) break e;
              c5 === null ? ud(a5, s5, l5) : T2(c5, ud, a5, s5, l5), i5 = c5;
            }
          }
        }
      }
      function z(e5, t5) {
        B3.has(e5) || console.error(`Did not expect a listenToNonDelegatedEvent() call for "%s". This is a bug in React. Please file an issue.`, e5);
        var n5 = t5[qh];
        n5 === void 0 && (n5 = t5[qh] = /* @__PURE__ */ new Set());
        var r5 = e5 + `__bubble`;
        n5.has(r5) || (md(t5, e5, 2, false), n5.add(r5));
      }
      function fd(e5, t5, n5) {
        B3.has(e5) && !t5 && console.error(`Did not expect a listenToNativeEvent() call for "%s" in the bubble phase. This is a bug in React. Please file an issue.`, e5);
        var r5 = 0;
        t5 && (r5 |= 4), md(n5, e5, r5, t5);
      }
      function pd(e5) {
        if (!e5[V3]) {
          e5[V3] = true, $h.forEach(function(t7) {
            t7 !== `selectionchange` && (B3.has(t7) || fd(t7, false, e5), fd(t7, true, e5));
          });
          var t5 = e5.nodeType === 9 ? e5 : e5.ownerDocument;
          t5 === null || t5[V3] || (t5[V3] = true, fd(`selectionchange`, false, t5));
        }
      }
      function md(e5, t5, n5, r5) {
        switch (am(t5)) {
          case zh:
            var i5 = em;
            break;
          case Bh:
            i5 = tm;
            break;
          default:
            i5 = nm;
        }
        n5 = i5.bind(null, t5, n5, e5), i5 = void 0, !t_ || t5 !== `touchstart` && t5 !== `touchmove` && t5 !== `wheel` || (i5 = true), r5 ? i5 === void 0 ? e5.addEventListener(t5, n5, true) : e5.addEventListener(t5, n5, { capture: true, passive: i5 }) : i5 === void 0 ? e5.addEventListener(t5, n5, false) : e5.addEventListener(t5, n5, { passive: i5 });
      }
      function hd(e5, t5, n5, r5, i5) {
        var a5 = r5;
        if (!(t5 & 1) && !(t5 & 2) && r5 !== null) e: for (; ; ) {
          if (r5 === null) return;
          var o5 = r5.tag;
          if (o5 === 3 || o5 === 4) {
            var s5 = r5.stateNode.containerInfo;
            if (s5 === i5) break;
            if (o5 === 4) for (o5 = r5.return; o5 !== null; ) {
              var c5 = o5.tag;
              if ((c5 === 3 || c5 === 4) && o5.stateNode.containerInfo === i5) return;
              o5 = o5.return;
            }
            for (; s5 !== null; ) {
              if (o5 = rt2(s5), o5 === null) return;
              if (c5 = o5.tag, c5 === 5 || c5 === 6 || c5 === 26 || c5 === 27) {
                r5 = a5 = o5;
                continue e;
              }
              s5 = s5.parentNode;
            }
          }
          r5 = r5.return;
        }
        _n(function() {
          var r7 = a5, i7 = hn(n5), o7 = [];
          e: {
            var s7 = s1.get(e5);
            if (s7 !== void 0) {
              var c7 = s_, l5 = e5;
              switch (e5) {
                case `keypress`:
                  if (bn(n5) === 0) break e;
                case `keydown`:
                case `keyup`:
                  c7 = w_;
                  break;
                case `focusin`:
                  l5 = `focus`, c7 = g_;
                  break;
                case `focusout`:
                  l5 = `blur`, c7 = g_;
                  break;
                case `beforeblur`:
                case `afterblur`:
                  c7 = g_;
                  break;
                case `click`:
                  if (n5.button === 2) break e;
                case `auxclick`:
                case `dblclick`:
                case `mousedown`:
                case `mousemove`:
                case `mouseup`:
                case `mouseout`:
                case `mouseover`:
                case `contextmenu`:
                  c7 = m_;
                  break;
                case `drag`:
                case `dragend`:
                case `dragenter`:
                case `dragexit`:
                case `dragleave`:
                case `dragover`:
                case `dragstart`:
                case `drop`:
                  c7 = h_;
                  break;
                case `touchcancel`:
                case `touchend`:
                case `touchmove`:
                case `touchstart`:
                  c7 = D_;
                  break;
                case e1:
                case t1:
                case n1:
                  c7 = __;
                  break;
                case o1:
                  c7 = O_;
                  break;
                case `scroll`:
                case `scrollend`:
                  c7 = l_;
                  break;
                case `wheel`:
                  c7 = k_;
                  break;
                case `copy`:
                case `cut`:
                case `paste`:
                  c7 = v_;
                  break;
                case `gotpointercapture`:
                case `lostpointercapture`:
                case `pointercancel`:
                case `pointerdown`:
                case `pointermove`:
                case `pointerout`:
                case `pointerover`:
                case `pointerup`:
                  c7 = T_;
                  break;
                case `submit`:
                  c7 = E_;
                  break;
                case `toggle`:
                case `beforetoggle`:
                  c7 = A_;
              }
              var u5 = !!(t5 & 4), d5 = !u5 && (e5 === `scroll` || e5 === `scrollend`), f5 = u5 ? s7 === null ? null : s7 + `Capture` : s7;
              u5 = [];
              for (var p5 = r7, m5; p5 !== null; ) {
                var h5 = p5;
                if (m5 = h5.stateNode, h5 = h5.tag, h5 !== 5 && h5 !== 26 && h5 !== 27 || m5 === null || f5 === null || (h5 = vn(p5, f5), h5 != null && u5.push(gd(p5, h5, m5))), d5) break;
                p5 = p5.return;
              }
              0 < u5.length && (s7 = new c7(s7, l5, null, n5, i7), o7.push({ event: s7, listeners: u5 }));
            }
          }
          if (!(t5 & 7)) {
            e: {
              if (c7 = e5 === `mouseover` || e5 === `pointerover`, s7 = e5 === `mouseout` || e5 === `pointerout`, c7 && n5 !== Xg && (l5 = n5.relatedTarget || n5.fromElement) && (rt2(l5) || l5[Kh])) break e;
              (s7 || c7) && (l5 = i7.window === i7 ? i7 : (c7 = i7.ownerDocument) ? c7.defaultView || c7.parentWindow : window, s7 ? (c7 = n5.relatedTarget || n5.toElement, s7 = r7, c7 = c7 ? rt2(c7) : null, c7 !== null && (d5 = ee2(c7), u5 = c7.tag, c7 !== d5 || u5 !== 5 && u5 !== 27 && u5 !== 6) && (c7 = null)) : (s7 = null, c7 = r7), s7 !== c7 && (u5 = m_, h5 = `onMouseLeave`, f5 = `onMouseEnter`, p5 = `mouse`, (e5 === `pointerout` || e5 === `pointerover`) && (u5 = T_, h5 = `onPointerLeave`, f5 = `onPointerEnter`, p5 = `pointer`), d5 = s7 == null ? l5 : it2(s7), m5 = c7 == null ? l5 : it2(c7), l5 = new u5(h5, p5 + `leave`, s7, n5, i7), l5.target = d5, l5.relatedTarget = m5, h5 = null, rt2(i7) === r7 && (u5 = new u5(f5, p5 + `enter`, c7, n5, i7), u5.target = m5, u5.relatedTarget = d5, h5 = u5), d5 = h5, u5 = s7 && c7 ? he2(s7, c7, vd) : null, s7 !== null && yd(o7, l5, s7, u5, false), c7 !== null && d5 !== null && yd(o7, d5, c7, u5, true)));
            }
            e: {
              if (s7 = r7 ? it2(r7) : window, c7 = s7.nodeName && s7.nodeName.toLowerCase(), c7 === `select` || c7 === `input` && s7.type === `file`) var g5 = Fn;
              else if (An(s7)) {
                if (W_) g5 = Vn;
                else {
                  g5 = zn;
                  var _5 = Rn;
                }
              } else c7 = s7.nodeName, !c7 || c7.toLowerCase() !== `input` || s7.type !== `checkbox` && s7.type !== `radio` ? r7 && sn(r7.elementType) && (g5 = Fn) : g5 = Bn;
              if (g5 &&= g5(e5, r7)) {
                Mn(o7, g5, n5, i7);
                break e;
              }
              _5 && _5(e5, s7, r7);
            }
            switch (_5 = r7 ? it2(r7) : window, e5) {
              case `focusin`:
                (An(_5) || _5.contentEditable === `true`) && (q_ = _5, J_ = r7, Y_ = null);
                break;
              case `focusout`:
                Y_ = J_ = q_ = null;
                break;
              case `mousedown`:
                X_ = true;
                break;
              case `contextmenu`:
              case `mouseup`:
              case `dragend`:
                X_ = false, Xn(o7, n5, i7);
                break;
              case `selectionchange`:
                if (K_) break;
              case `keydown`:
              case `keyup`:
                Xn(o7, n5, i7);
            }
            var v5;
            if (N_) e: {
              switch (e5) {
                case `compositionstart`:
                  var y5 = `onCompositionStart`;
                  break e;
                case `compositionend`:
                  y5 = `onCompositionEnd`;
                  break e;
                case `compositionupdate`:
                  y5 = `onCompositionUpdate`;
                  break e;
              }
              y5 = void 0;
            }
            else B_ ? En(e5, n5) && (y5 = `onCompositionEnd`) : e5 === `keydown` && n5.keyCode === M_ && (y5 = `onCompositionStart`);
            y5 && (I_ && n5.locale !== `ko` && (B_ || y5 !== `onCompositionStart` ? y5 === `onCompositionEnd` && B_ && (v5 = yn()) : (r_ = i7, i_ = `value` in r_ ? r_.value : r_.textContent, B_ = true)), _5 = _d(r7, y5), 0 < _5.length && (y5 = new y_(y5, e5, null, n5, i7), o7.push({ event: y5, listeners: _5 }), v5 ? y5.data = v5 : (v5 = Dn(n5), v5 !== null && (y5.data = v5)))), (v5 = F_ ? On(e5, n5) : kn(e5, n5)) && (y5 = _d(r7, `onBeforeInput`), 0 < y5.length && (_5 = new b_(`onBeforeInput`, `beforeinput`, null, n5, i7), o7.push({ event: _5, listeners: y5 }), _5.data = v5)), ld(o7, e5, r7, n5, i7);
          }
          dd(o7, t5);
        });
      }
      function gd(e5, t5, n5) {
        return { instance: e5, listener: t5, currentTarget: n5 };
      }
      function _d(e5, t5) {
        for (var n5 = t5 + `Capture`, r5 = []; e5 !== null; ) {
          var i5 = e5, a5 = i5.stateNode;
          if (i5 = i5.tag, i5 !== 5 && i5 !== 26 && i5 !== 27 || a5 === null || (i5 = vn(e5, n5), i5 != null && r5.unshift(gd(e5, i5, a5)), i5 = vn(e5, t5), i5 != null && r5.push(gd(e5, i5, a5))), e5.tag === 3) return r5;
          e5 = e5.return;
        }
        return [];
      }
      function vd(e5) {
        if (e5 === null) return null;
        do
          e5 = e5.return;
        while (e5 && e5.tag !== 5 && e5.tag !== 27);
        return e5 || null;
      }
      function yd(e5, t5, n5, r5, i5) {
        for (var a5 = t5._reactName, o5 = []; n5 !== null && n5 !== r5; ) {
          var s5 = n5, c5 = s5.alternate, l5 = s5.stateNode;
          if (s5 = s5.tag, c5 !== null && c5 === r5) break;
          s5 !== 5 && s5 !== 26 && s5 !== 27 || l5 === null || (c5 = l5, i5 ? (l5 = vn(n5, a5), l5 != null && o5.unshift(gd(n5, l5, c5))) : i5 || (l5 = vn(n5, a5), l5 != null && o5.push(gd(n5, l5, c5)))), n5 = n5.return;
        }
        o5.length !== 0 && e5.push({ event: t5, listeners: o5 });
      }
      function bd(e5, t5) {
        un(e5, t5), e5 !== `input` && e5 !== `textarea` && e5 !== `select` || t5 == null || t5.value !== null || Ug || (Ug = true, e5 === `select` && t5.multiple ? console.error("`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.", e5) : console.error("`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.", e5));
        var n5 = { registrationNameDependencies: eg, possibleRegistrationNames: tg };
        sn(e5) || typeof t5.is == `string` || fn(e5, t5, n5), t5.contentEditable && !t5.suppressContentEditableWarning && t5.children != null && console.error("A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional.");
      }
      function xd(e5, t5, n5, r5) {
        t5 !== n5 && (n5 = Dd(n5), Dd(t5) !== n5 && (r5[e5] = t5));
      }
      function Sd(e5) {
        return !!(e5.getAttribute(`vt-share`) || e5.getAttribute(`vt-exit`) || e5.getAttribute(`vt-enter`) || e5.getAttribute(`vt-update`));
      }
      function Cd(e5) {
        if (!Sd(e5)) return false;
        var t5 = e5.getAttribute(`vt-name`);
        return e5 = e5.style[`view-transition-name`], t5 ? t5 === e5 : e5.startsWith(`_T_`);
      }
      function wd(e5, t5, n5) {
        t5.forEach(function(t7) {
          t7 === `style` ? e5.getAttribute(t7) !== `` && (t7 = e5.style, (t7.length === 1 && t7[0] === `view-transition-name` || t7.length === 2 && t7[0] === `view-transition-class` && t7[1] === `view-transition-name`) && Cd(e5) || (n5.style = Pd(e5))) : n5[Nd(t7)] = e5.getAttribute(t7);
        });
      }
      function Td(e5, t5) {
        false === t5 ? console.error("Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", e5, e5, e5) : console.error("Expected `%s` listener to be a function, instead got a value of `%s` type.", e5, typeof t5);
      }
      function Ed(e5, t5) {
        return e5 = e5.namespaceURI === Fg || e5.namespaceURI === Ig ? e5.ownerDocument.createElementNS(e5.namespaceURI, e5.tagName) : e5.ownerDocument.createElement(e5.tagName), e5.innerHTML = t5, e5.innerHTML;
      }
      function Dd(e5) {
        return ze2(e5) && (console.error(`The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before using it here.`, Re2(e5)), Be2(e5)), (typeof e5 == `string` ? e5 : `` + e5).replace(X3, `
`).replace(Z3, ``);
      }
      function Od(e5, t5) {
        return t5 = Dd(t5), Dd(e5) === t5;
      }
      function kd(e5, t5, n5, r5, i5, a5) {
        switch (n5) {
          case `children`:
            if (typeof r5 == `string`) tn(r5, t5, false), t5 === `body` || t5 === `textarea` && r5 === `` || nn(e5, r5);
            else if (typeof r5 == `number` || typeof r5 == `bigint`) tn(`` + r5, t5, false), t5 !== `body` && nn(e5, `` + r5);
            else return;
            break;
          case `className`:
            mt(e5, `class`, r5);
            break;
          case `tabIndex`:
            mt(e5, `tabindex`, r5);
            break;
          case `dir`:
          case `role`:
          case `viewBox`:
          case `width`:
          case `height`:
            mt(e5, n5, r5);
            break;
          case `style`:
            on(e5, r5, a5);
            return;
          case `data`:
            if (t5 !== `object`) {
              mt(e5, `data`, r5);
              break;
            }
          case `src`:
          case `href`:
            if (r5 === `` && (t5 !== `a` || n5 !== `href`)) {
              console.error(n5 === `src` ? `An empty string ("") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string.` : `An empty string ("") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.`, n5, n5), e5.removeAttribute(n5);
              break;
            }
            if (r5 == null || typeof r5 == `function` || typeof r5 == `symbol` || typeof r5 == `boolean`) {
              e5.removeAttribute(n5);
              break;
            }
            Ve2(r5, n5), r5 = pn(r5), e5.setAttribute(n5, r5);
            break;
          case `action`:
          case `formAction`:
            if (r5 != null && (t5 === `form` ? n5 === `formAction` ? console.error(`You can only pass the formAction prop to <input> or <button>. Use the action prop on <form>.`) : typeof r5 == `function` && (i5.encType == null && i5.method == null || q3 || (q3 = true, console.error(`Cannot specify a encType or method for a form that specifies a function as the action. React provides those automatically. They will get overridden.`)), i5.target == null || K3 || (K3 = true, console.error(`Cannot specify a target for a form that specifies a function as the action. The function will always be executed in the same window.`))) : t5 === `input` || t5 === `button` ? n5 === `action` ? console.error(`You can only pass the action prop to <form>. Use the formAction prop on <input> or <button>.`) : t5 !== `input` || i5.type === `submit` || i5.type === `image` || W3 ? t5 !== `button` || i5.type == null || i5.type === `submit` || W3 ? typeof r5 == `function` && (i5.name == null || G3 || (G3 = true, console.error(`Cannot specify a "name" prop for a button that specifies a function as a formAction. React needs it to encode which action should be invoked. It will get overridden.`)), i5.formEncType == null && i5.formMethod == null || q3 || (q3 = true, console.error(`Cannot specify a formEncType or formMethod for a button that specifies a function as a formAction. React provides those automatically. They will get overridden.`)), i5.formTarget == null || K3 || (K3 = true, console.error(`Cannot specify a formTarget for a button that specifies a function as a formAction. The function will always be executed in the same window.`))) : (W3 = true, console.error(`A button can only specify a formAction along with type="submit" or no type.`)) : (W3 = true, console.error(`An input can only specify a formAction along with type="submit" or type="image".`)) : console.error(n5 === `action` ? `You can only pass the action prop to <form>.` : `You can only pass the formAction prop to <input> or <button>.`)), typeof r5 == `function`) {
              e5.setAttribute(n5, `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);
              break;
            }
            if (typeof a5 == `function` && (n5 === `formAction` ? (t5 !== `input` && kd(e5, t5, `name`, i5.name, i5, null), kd(e5, t5, `formEncType`, i5.formEncType, i5, null), kd(e5, t5, `formMethod`, i5.formMethod, i5, null), kd(e5, t5, `formTarget`, i5.formTarget, i5, null)) : (kd(e5, t5, `encType`, i5.encType, i5, null), kd(e5, t5, `method`, i5.method, i5, null), kd(e5, t5, `target`, i5.target, i5, null))), r5 == null || typeof r5 == `symbol` || typeof r5 == `boolean`) {
              e5.removeAttribute(n5);
              break;
            }
            Ve2(r5, n5), r5 = pn(r5), e5.setAttribute(n5, r5);
            break;
          case `onClick`:
            r5 != null && (typeof r5 != `function` && Td(n5, r5), e5.onclick = mn);
            return;
          case `onScroll`:
            r5 != null && (typeof r5 != `function` && Td(n5, r5), z(`scroll`, e5));
            return;
          case `onScrollEnd`:
            r5 != null && (typeof r5 != `function` && Td(n5, r5), z(`scrollend`, e5));
            return;
          case `dangerouslySetInnerHTML`:
            if (r5 != null) {
              if (typeof r5 != `object` || !(`__html` in r5)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
              if (n5 = r5.__html, n5 != null) {
                if (i5.children != null) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
                a5?.__html !== n5 && (e5.innerHTML = n5);
              }
            }
            break;
          case `multiple`:
            e5.multiple = r5 && typeof r5 != `function` && typeof r5 != `symbol`;
            break;
          case `muted`:
            e5.muted = r5 && typeof r5 != `function` && typeof r5 != `symbol`;
            break;
          case `suppressContentEditableWarning`:
          case `suppressHydrationWarning`:
          case `defaultValue`:
          case `defaultChecked`:
          case `innerHTML`:
          case `ref`:
          case `autoFocus`:
            break;
          case `xlinkHref`:
            if (r5 == null || typeof r5 == `function` || typeof r5 == `boolean` || typeof r5 == `symbol`) {
              e5.removeAttribute(`xlink:href`);
              break;
            }
            Ve2(r5, n5), n5 = pn(r5), e5.setAttributeNS(Q3, `xlink:href`, n5);
            break;
          case `contentEditable`:
          case `spellCheck`:
          case `draggable`:
          case `value`:
          case `autoReverse`:
          case `externalResourcesRequired`:
          case `focusable`:
          case `preserveAlpha`:
            r5 != null && typeof r5 != `function` && typeof r5 != `symbol` ? (Ve2(r5, n5), e5.setAttribute(n5, r5)) : e5.removeAttribute(n5);
            break;
          case `inert`:
            r5 !== `` || Y3[n5] || (Y3[n5] = true, console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", n5));
          case `allowFullScreen`:
          case `async`:
          case `autoPlay`:
          case `controls`:
          case `credentialless`:
          case `default`:
          case `defer`:
          case `disabled`:
          case `disablePictureInPicture`:
          case `disableRemotePlayback`:
          case `formNoValidate`:
          case `hidden`:
          case `loop`:
          case `noModule`:
          case `noValidate`:
          case `open`:
          case `playsInline`:
          case `readOnly`:
          case `required`:
          case `reversed`:
          case `scoped`:
          case `seamless`:
          case `itemScope`:
            r5 && typeof r5 != `function` && typeof r5 != `symbol` ? e5.setAttribute(n5, ``) : e5.removeAttribute(n5);
            break;
          case `capture`:
          case `download`:
            true === r5 ? e5.setAttribute(n5, ``) : false !== r5 && r5 != null && typeof r5 != `function` && typeof r5 != `symbol` ? (Ve2(r5, n5), e5.setAttribute(n5, r5)) : e5.removeAttribute(n5);
            break;
          case `cols`:
          case `rows`:
          case `size`:
          case `span`:
            r5 != null && typeof r5 != `function` && typeof r5 != `symbol` && !isNaN(r5) && 1 <= r5 ? (Ve2(r5, n5), e5.setAttribute(n5, r5)) : e5.removeAttribute(n5);
            break;
          case `rowSpan`:
          case `start`:
            r5 == null || typeof r5 == `function` || typeof r5 == `symbol` || isNaN(r5) ? e5.removeAttribute(n5) : (Ve2(r5, n5), e5.setAttribute(n5, r5));
            break;
          case `popover`:
            z(`beforetoggle`, e5), z(`toggle`, e5), pt2(e5, `popover`, r5);
            break;
          case `xlinkActuate`:
            ht(e5, Q3, `xlink:actuate`, r5);
            break;
          case `xlinkArcrole`:
            ht(e5, Q3, `xlink:arcrole`, r5);
            break;
          case `xlinkRole`:
            ht(e5, Q3, `xlink:role`, r5);
            break;
          case `xlinkShow`:
            ht(e5, Q3, `xlink:show`, r5);
            break;
          case `xlinkTitle`:
            ht(e5, Q3, `xlink:title`, r5);
            break;
          case `xlinkType`:
            ht(e5, Q3, `xlink:type`, r5);
            break;
          case `xmlBase`:
            ht(e5, $3, `xml:base`, r5);
            break;
          case `xmlLang`:
            ht(e5, $3, `xml:lang`, r5);
            break;
          case `xmlSpace`:
            ht(e5, $3, `xml:space`, r5);
            break;
          case `is`:
            a5 != null && console.error(`Cannot update the "is" prop after it has been initialized.`), pt2(e5, `is`, r5);
            break;
          case `innerText`:
          case `textContent`:
            return;
          case `popoverTarget`:
            J3 || typeof r5 != `object` || !r5 || (J3 = true, console.error("The `popoverTarget` prop expects the ID of an Element as a string. Received %s instead.", r5));
          default:
            if (!(2 < n5.length) || n5[0] !== `o` && n5[0] !== `O` || n5[1] !== `n` && n5[1] !== `N`) n5 = cn(n5), pt2(e5, n5, r5);
            else {
              eg.hasOwnProperty(n5) && r5 != null && typeof r5 != `function` && Td(n5, r5);
              return;
            }
        }
        og = true;
      }
      function Ad(e5, t5, n5, r5, i5, a5) {
        switch (n5) {
          case `style`:
            on(e5, r5, a5);
            return;
          case `dangerouslySetInnerHTML`:
            if (r5 != null) {
              if (typeof r5 != `object` || !(`__html` in r5)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
              if (n5 = r5.__html, n5 != null) {
                if (i5.children != null) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
                a5?.__html !== n5 && (e5.innerHTML = n5);
              }
            }
            break;
          case `children`:
            if (typeof r5 == `string`) nn(e5, r5);
            else if (typeof r5 == `number` || typeof r5 == `bigint`) nn(e5, `` + r5);
            else return;
            break;
          case `onScroll`:
            r5 != null && (typeof r5 != `function` && Td(n5, r5), z(`scroll`, e5));
            return;
          case `onScrollEnd`:
            r5 != null && (typeof r5 != `function` && Td(n5, r5), z(`scrollend`, e5));
            return;
          case `onClick`:
            r5 != null && (typeof r5 != `function` && Td(n5, r5), e5.onclick = mn);
            return;
          case `suppressContentEditableWarning`:
          case `suppressHydrationWarning`:
          case `innerHTML`:
          case `ref`:
          case `innerText`:
          case `textContent`:
            return;
          default:
            if (eg.hasOwnProperty(n5)) r5 != null && typeof r5 != `function` && Td(n5, r5);
            else e: {
              if (n5[0] === `o` && n5[1] === `n` && (i5 = n5.endsWith(`Capture`), a5 = n5.slice(2, i5 ? n5.length - 7 : void 0), t5 = e5[Gh] || null, t5 = t5 == null ? null : t5[n5], typeof t5 == `function` && e5.removeEventListener(a5, t5, i5), typeof r5 == `function`)) {
                typeof t5 != `function` && t5 !== null && (n5 in e5 ? e5[n5] = null : e5.hasAttribute(n5) && e5.removeAttribute(n5)), e5.addEventListener(a5, r5, i5);
                break e;
              }
              og = true, n5 in e5 ? e5[n5] = r5 : true === r5 ? e5.setAttribute(n5, ``) : pt2(e5, n5, r5);
            }
            return;
        }
        og = true;
      }
      function jd(e5, t5, n5) {
        switch (bd(t5, n5), t5) {
          case `div`:
          case `span`:
          case `svg`:
          case `path`:
          case `a`:
          case `g`:
          case `p`:
          case `li`:
            break;
          case `img`:
            z(`error`, e5), z(`load`, e5);
            var r5 = false, i5 = false, a5;
            for (a5 in n5) if (n5.hasOwnProperty(a5)) {
              var o5 = n5[a5];
              if (o5 != null) switch (a5) {
                case `src`:
                  r5 = true;
                  break;
                case `srcSet`:
                  i5 = true;
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  throw Error(t5 + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
                default:
                  kd(e5, t5, a5, o5, n5, null);
              }
            }
            i5 && kd(e5, t5, `srcSet`, n5.srcSet, n5, null), r5 && kd(e5, t5, `src`, n5.src, n5, null);
            return;
          case `input`:
            lt2(`input`, n5), z(`invalid`, e5);
            var s5 = a5 = o5 = i5 = null, c5 = null, l5 = null;
            for (r5 in n5) if (n5.hasOwnProperty(r5)) {
              var u5 = n5[r5];
              if (u5 != null) switch (r5) {
                case `name`:
                  i5 = u5;
                  break;
                case `type`:
                  o5 = u5;
                  break;
                case `checked`:
                  c5 = u5;
                  break;
                case `defaultChecked`:
                  l5 = u5;
                  break;
                case `value`:
                  a5 = u5;
                  break;
                case `defaultValue`:
                  s5 = u5;
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (u5 != null) throw Error(t5 + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
                  break;
                default:
                  kd(e5, t5, r5, u5, n5, null);
              }
            }
            St(e5, n5), wt(e5, a5, s5, c5, l5, o5, i5, false);
            return;
          case `select`:
            for (i5 in lt2(`select`, n5), z(`invalid`, e5), r5 = o5 = a5 = null, n5) if (n5.hasOwnProperty(i5) && (s5 = n5[i5], s5 != null)) switch (i5) {
              case `value`:
                a5 = s5;
                break;
              case `defaultValue`:
                o5 = s5;
                break;
              case `multiple`:
                r5 = s5;
              default:
                kd(e5, t5, i5, s5, n5, null);
            }
            kt(e5, n5), t5 = a5, n5 = o5, e5.multiple = !!r5, t5 == null ? n5 != null && Ot(e5, !!r5, n5, true) : Ot(e5, !!r5, t5, false);
            return;
          case `textarea`:
            for (o5 in lt2(`textarea`, n5), z(`invalid`, e5), a5 = i5 = r5 = null, n5) if (n5.hasOwnProperty(o5) && (s5 = n5[o5], s5 != null)) switch (o5) {
              case `value`:
                r5 = s5;
                break;
              case `defaultValue`:
                i5 = s5;
                break;
              case `children`:
                a5 = s5;
                break;
              case `dangerouslySetInnerHTML`:
                if (s5 != null) throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
                break;
              default:
                kd(e5, t5, o5, s5, n5, null);
            }
            At(e5, n5), Mt(e5, r5, i5, a5);
            return;
          case `option`:
            for (c5 in Et(e5, n5), n5) n5.hasOwnProperty(c5) && (r5 = n5[c5], r5 != null) && (c5 === `selected` ? e5.selected = r5 && typeof r5 != `function` && typeof r5 != `symbol` : kd(e5, t5, c5, r5, n5, null));
            return;
          case `dialog`:
            z(`beforetoggle`, e5), z(`toggle`, e5), z(`cancel`, e5), z(`close`, e5);
            break;
          case `iframe`:
          case `object`:
            z(`load`, e5);
            break;
          case `video`:
          case `audio`:
            for (r5 = 0; r5 < z3.length; r5++) z(z3[r5], e5);
            break;
          case `image`:
            z(`error`, e5), z(`load`, e5);
            break;
          case `details`:
            z(`toggle`, e5);
            break;
          case `embed`:
          case `source`:
          case `link`:
            z(`error`, e5), z(`load`, e5);
          case `area`:
          case `base`:
          case `br`:
          case `col`:
          case `hr`:
          case `keygen`:
          case `meta`:
          case `param`:
          case `track`:
          case `wbr`:
          case `menuitem`:
            for (l5 in n5) if (n5.hasOwnProperty(l5) && (r5 = n5[l5], r5 != null)) switch (l5) {
              case `children`:
              case `dangerouslySetInnerHTML`:
                throw Error(t5 + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
              default:
                kd(e5, t5, l5, r5, n5, null);
            }
            return;
          default:
            if (sn(t5)) {
              for (u5 in n5) n5.hasOwnProperty(u5) && (r5 = n5[u5], r5 !== void 0 && Ad(e5, t5, u5, r5, n5, void 0));
              return;
            }
        }
        for (s5 in n5) n5.hasOwnProperty(s5) && (r5 = n5[s5], r5 != null && kd(e5, t5, s5, r5, n5, null));
      }
      function Md(e5, t5, n5, r5) {
        switch (bd(t5, r5), t5) {
          case `div`:
          case `span`:
          case `svg`:
          case `path`:
          case `a`:
          case `g`:
          case `p`:
          case `li`:
            break;
          case `input`:
            var i5 = null, a5 = null, o5 = null, s5 = null, c5 = null, l5 = null, u5 = null;
            for (p5 in n5) {
              var d5 = n5[p5];
              if (n5.hasOwnProperty(p5) && d5 != null) switch (p5) {
                case `checked`:
                case `value`:
                  break;
                case `defaultValue`:
                  c5 = d5;
                default:
                  r5.hasOwnProperty(p5) || kd(e5, t5, p5, null, r5, d5);
              }
            }
            for (var f5 in r5) {
              var p5 = r5[f5];
              if (d5 = n5[f5], r5.hasOwnProperty(f5) && (p5 != null || d5 != null)) switch (f5) {
                case `type`:
                  p5 !== d5 && (og = true), a5 = p5;
                  break;
                case `name`:
                  p5 !== d5 && (og = true), i5 = p5;
                  break;
                case `checked`:
                  p5 !== d5 && (og = true), l5 = p5;
                  break;
                case `defaultChecked`:
                  p5 !== d5 && (og = true), u5 = p5;
                  break;
                case `value`:
                  p5 !== d5 && (og = true), o5 = p5;
                  break;
                case `defaultValue`:
                  p5 !== d5 && (og = true), s5 = p5;
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (p5 != null) throw Error(t5 + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
                  break;
                default:
                  p5 !== d5 && kd(e5, t5, f5, p5, r5, d5);
              }
            }
            t5 = n5.type === `checkbox` || n5.type === `radio` ? n5.checked != null : n5.value != null, r5 = r5.type === `checkbox` || r5.type === `radio` ? r5.checked != null : r5.value != null, t5 || !r5 || U3 || (console.error(`A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components`), U3 = true), !t5 || r5 || H3 || (console.error(`A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components`), H3 = true), Ct(e5, o5, s5, c5, l5, u5, a5, i5);
            return;
          case `select`:
            for (a5 in p5 = o5 = s5 = f5 = null, n5) if (c5 = n5[a5], n5.hasOwnProperty(a5) && c5 != null) switch (a5) {
              case `value`:
                break;
              case `multiple`:
                p5 = c5;
              default:
                r5.hasOwnProperty(a5) || kd(e5, t5, a5, null, r5, c5);
            }
            for (i5 in r5) if (a5 = r5[i5], c5 = n5[i5], r5.hasOwnProperty(i5) && (a5 != null || c5 != null)) switch (i5) {
              case `value`:
                a5 !== c5 && (og = true), f5 = a5;
                break;
              case `defaultValue`:
                a5 !== c5 && (og = true), s5 = a5;
                break;
              case `multiple`:
                a5 !== c5 && (og = true), o5 = a5;
              default:
                a5 !== c5 && kd(e5, t5, i5, a5, r5, c5);
            }
            r5 = s5, t5 = o5, n5 = p5, f5 == null ? !!n5 != !!t5 && (r5 == null ? Ot(e5, !!t5, t5 ? [] : ``, false) : Ot(e5, !!t5, r5, true)) : Ot(e5, !!t5, f5, false);
            return;
          case `textarea`:
            for (s5 in p5 = f5 = null, n5) if (i5 = n5[s5], n5.hasOwnProperty(s5) && i5 != null && !r5.hasOwnProperty(s5)) switch (s5) {
              case `value`:
              case `children`:
                break;
              default:
                kd(e5, t5, s5, null, r5, i5);
            }
            for (o5 in r5) if (i5 = r5[o5], a5 = n5[o5], r5.hasOwnProperty(o5) && (i5 != null || a5 != null)) switch (o5) {
              case `value`:
                i5 !== a5 && (og = true), f5 = i5;
                break;
              case `defaultValue`:
                i5 !== a5 && (og = true), p5 = i5;
                break;
              case `children`:
                break;
              case `dangerouslySetInnerHTML`:
                if (i5 != null) throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
                break;
              default:
                i5 !== a5 && kd(e5, t5, o5, i5, r5, a5);
            }
            jt(e5, f5, p5);
            return;
          case `option`:
            for (var m5 in n5) f5 = n5[m5], n5.hasOwnProperty(m5) && f5 != null && !r5.hasOwnProperty(m5) && (m5 === `selected` ? e5.selected = false : kd(e5, t5, m5, null, r5, f5));
            for (c5 in r5) f5 = r5[c5], p5 = n5[c5], r5.hasOwnProperty(c5) && f5 !== p5 && (f5 != null || p5 != null) && (c5 === `selected` ? (f5 !== p5 && (og = true), e5.selected = f5 && typeof f5 != `function` && typeof f5 != `symbol`) : kd(e5, t5, c5, f5, r5, p5));
            return;
          case `img`:
          case `link`:
          case `area`:
          case `base`:
          case `br`:
          case `col`:
          case `embed`:
          case `hr`:
          case `keygen`:
          case `meta`:
          case `param`:
          case `source`:
          case `track`:
          case `wbr`:
          case `menuitem`:
            for (var h5 in n5) f5 = n5[h5], n5.hasOwnProperty(h5) && f5 != null && !r5.hasOwnProperty(h5) && kd(e5, t5, h5, null, r5, f5);
            for (l5 in r5) if (f5 = r5[l5], p5 = n5[l5], r5.hasOwnProperty(l5) && f5 !== p5 && (f5 != null || p5 != null)) switch (l5) {
              case `children`:
              case `dangerouslySetInnerHTML`:
                if (f5 != null) throw Error(t5 + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
                break;
              default:
                kd(e5, t5, l5, f5, r5, p5);
            }
            return;
          default:
            if (sn(t5)) {
              for (var g5 in n5) f5 = n5[g5], n5.hasOwnProperty(g5) && f5 !== void 0 && !r5.hasOwnProperty(g5) && Ad(e5, t5, g5, void 0, r5, f5);
              for (u5 in r5) f5 = r5[u5], p5 = n5[u5], !r5.hasOwnProperty(u5) || f5 === p5 || f5 === void 0 && p5 === void 0 || Ad(e5, t5, u5, f5, r5, p5);
              return;
            }
        }
        for (var _5 in n5) f5 = n5[_5], n5.hasOwnProperty(_5) && f5 != null && !r5.hasOwnProperty(_5) && kd(e5, t5, _5, null, r5, f5);
        for (d5 in r5) f5 = r5[d5], p5 = n5[d5], !r5.hasOwnProperty(d5) || f5 === p5 || f5 == null && p5 == null || kd(e5, t5, d5, f5, r5, p5);
      }
      function Nd(e5) {
        switch (e5) {
          case `class`:
            return `className`;
          case `for`:
            return `htmlFor`;
          default:
            return e5;
        }
      }
      function Pd(e5) {
        for (var t5 = {}, n5 = e5.style, r5 = 0; r5 < n5.length; r5++) {
          var i5 = n5[r5];
          i5 === `view-transition-name` && Cd(e5) || (t5[i5] = n5.getPropertyValue(i5));
        }
        return t5;
      }
      function Fd(e5, t5, n5) {
        if (t5 != null && typeof t5 != `object`) console.error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
        else {
          var r5, i5 = r5 = ``, a5;
          for (a5 in t5) if (t5.hasOwnProperty(a5)) {
            var o5 = t5[a5];
            o5 != null && typeof o5 != `boolean` && o5 !== `` && (a5.indexOf(`--`) === 0 ? (E2(o5, a5), r5 += i5 + a5 + `:` + (`` + o5).trim()) : typeof o5 != `number` || o5 === 0 || Pg.has(a5) ? (E2(o5, a5), r5 += i5 + a5.replace(wg, `-$1`).toLowerCase().replace(Tg, `-ms-`) + `:` + (`` + o5).trim()) : r5 += i5 + a5.replace(wg, `-$1`).toLowerCase().replace(Tg, `-ms-`) + `:` + o5 + `px`, i5 = `;`);
          }
          r5 ||= null, t5 = e5.getAttribute(`style`), t5 !== r5 && (r5 = Dd(r5), t5 = Dd(t5), t5 === r5 || t5[t5.length - 1] === `;` && Sd(e5) || (n5.style = Pd(e5)));
        }
      }
      function Id(e5, t5, n5, r5, i5, a5) {
        if (i5.delete(n5), e5 = e5.getAttribute(n5), e5 === null) switch (typeof r5) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            return;
        }
        else if (r5 != null) switch (typeof r5) {
          case `function`:
          case `symbol`:
          case `boolean`:
            break;
          default:
            if (Ve2(r5, t5), e5 === `` + r5) return;
        }
        xd(t5, e5, r5, a5);
      }
      function Ld(e5, t5, n5, r5, i5, a5) {
        if (i5.delete(n5), e5 = e5.getAttribute(n5), e5 === null) {
          switch (typeof r5) {
            case `function`:
            case `symbol`:
              return;
          }
          if (!r5) return;
        } else switch (typeof r5) {
          case `function`:
          case `symbol`:
            break;
          default:
            if (r5) return;
        }
        xd(t5, e5, r5, a5);
      }
      function Rd(e5, t5, n5, r5, i5, a5) {
        if (i5.delete(n5), e5 = e5.getAttribute(n5), e5 === null) switch (typeof r5) {
          case `undefined`:
          case `function`:
          case `symbol`:
            return;
        }
        else if (r5 != null) switch (typeof r5) {
          case `function`:
          case `symbol`:
            break;
          default:
            if (Ve2(r5, n5), e5 === `` + r5) return;
        }
        xd(t5, e5, r5, a5);
      }
      function zd(e5, t5, n5, r5, i5, a5) {
        if (i5.delete(n5), e5 = e5.getAttribute(n5), e5 === null) switch (typeof r5) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            return;
          default:
            if (isNaN(r5)) return;
        }
        else if (r5 != null) switch (typeof r5) {
          case `function`:
          case `symbol`:
          case `boolean`:
            break;
          default:
            if (!isNaN(r5) && (Ve2(r5, t5), e5 === `` + r5)) return;
        }
        xd(t5, e5, r5, a5);
      }
      function Bd(e5, t5, n5, r5, i5, a5) {
        if (i5.delete(n5), e5 = e5.getAttribute(n5), e5 === null) switch (typeof r5) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            return;
        }
        else if (r5 != null) switch (typeof r5) {
          case `function`:
          case `symbol`:
          case `boolean`:
            break;
          default:
            if (Ve2(r5, t5), n5 = pn(`` + r5), e5 === n5) return;
        }
        xd(t5, e5, r5, a5);
      }
      function Vd(e5, t5, n5, r5) {
        for (var i5 = {}, a5 = /* @__PURE__ */ new Set(), o5 = e5.attributes, s5 = 0; s5 < o5.length; s5++) switch (o5[s5].name.toLowerCase()) {
          case `value`:
          case `checked`:
          case `selected`:
          case `vt-name`:
          case `vt-update`:
          case `vt-enter`:
          case `vt-exit`:
          case `vt-share`:
          case `vt-parent-enter`:
          case `vt-parent-exit`:
            break;
          default:
            a5.add(o5[s5].name);
        }
        if (sn(t5)) {
          for (var c5 in n5) if (n5.hasOwnProperty(c5)) {
            var l5 = n5[c5];
            if (l5 != null) {
              if (eg.hasOwnProperty(c5)) typeof l5 != `function` && Td(c5, l5);
              else if (true !== n5.suppressHydrationWarning) switch (c5) {
                case `children`:
                  typeof l5 != `string` && typeof l5 != `number` || xd(`children`, e5.textContent, l5, i5);
                  continue;
                case `suppressContentEditableWarning`:
                case `suppressHydrationWarning`:
                case `defaultValue`:
                case `defaultChecked`:
                case `innerHTML`:
                case `ref`:
                  continue;
                case `dangerouslySetInnerHTML`:
                  o5 = e5.innerHTML, l5 = l5 ? l5.__html : void 0, l5 != null && (l5 = Ed(e5, l5), xd(c5, o5, l5, i5));
                  continue;
                case `style`:
                  a5.delete(c5), Fd(e5, l5, i5);
                  continue;
                case `offsetParent`:
                case `offsetTop`:
                case `offsetLeft`:
                case `offsetWidth`:
                case `offsetHeight`:
                case `isContentEditable`:
                case `outerText`:
                case `outerHTML`:
                  a5.delete(c5.toLowerCase()), console.error("Assignment to read-only property will result in a no-op: `%s`", c5);
                  continue;
                case `className`:
                  a5.delete(`class`), o5 = ft2(e5, `class`, l5), xd(`className`, o5, l5, i5);
                  continue;
                default:
                  r5.context === _6 && t5 !== `svg` && t5 !== `math` ? a5.delete(c5.toLowerCase()) : a5.delete(c5), o5 = ft2(e5, c5, l5), xd(c5, o5, l5, i5);
              }
            }
          }
        } else for (l5 in n5) if (n5.hasOwnProperty(l5) && (c5 = n5[l5], c5 != null)) {
          if (eg.hasOwnProperty(l5)) typeof c5 != `function` && Td(l5, c5);
          else if (true !== n5.suppressHydrationWarning) switch (l5) {
            case `children`:
              typeof c5 != `string` && typeof c5 != `number` || xd(`children`, e5.textContent, c5, i5);
              continue;
            case `suppressContentEditableWarning`:
            case `suppressHydrationWarning`:
            case `value`:
            case `checked`:
            case `selected`:
            case `defaultValue`:
            case `defaultChecked`:
            case `innerHTML`:
            case `ref`:
              continue;
            case `dangerouslySetInnerHTML`:
              o5 = e5.innerHTML, c5 = c5 ? c5.__html : void 0, c5 != null && (c5 = Ed(e5, c5), o5 !== c5 && (i5[l5] = { __html: o5 }));
              continue;
            case `className`:
              Id(e5, l5, `class`, c5, a5, i5);
              continue;
            case `tabIndex`:
              Id(e5, l5, `tabindex`, c5, a5, i5);
              continue;
            case `style`:
              a5.delete(l5), Fd(e5, c5, i5);
              continue;
            case `multiple`:
              a5.delete(l5), xd(l5, e5.multiple, c5, i5);
              continue;
            case `muted`:
              a5.delete(l5), xd(l5, e5.muted, c5, i5);
              continue;
            case `autoFocus`:
              a5.delete(`autofocus`), xd(l5, e5.autofocus, c5, i5);
              continue;
            case `data`:
              if (t5 !== `object`) {
                a5.delete(l5), o5 = e5.getAttribute(`data`), xd(l5, o5, c5, i5);
                continue;
              }
            case `src`:
            case `href`:
              if (!(c5 !== `` || t5 === `a` && l5 === `href` || t5 === `object` && l5 === `data`)) {
                console.error(l5 === `src` ? `An empty string ("") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string.` : `An empty string ("") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.`, l5, l5);
                continue;
              }
              Bd(e5, l5, l5, c5, a5, i5);
              continue;
            case `action`:
            case `formAction`:
              if (o5 = e5.getAttribute(l5), typeof c5 == `function`) {
                a5.delete(l5.toLowerCase()), l5 === `formAction` ? (a5.delete(`name`), a5.delete(`formenctype`), a5.delete(`formmethod`), a5.delete(`formtarget`)) : (a5.delete(`enctype`), a5.delete(`method`), a5.delete(`target`));
                continue;
              }
              if (o5 === t6) {
                a5.delete(l5.toLowerCase()), xd(l5, `function`, c5, i5);
                continue;
              }
              Bd(e5, l5, l5.toLowerCase(), c5, a5, i5);
              continue;
            case `xlinkHref`:
              Bd(e5, l5, `xlink:href`, c5, a5, i5);
              continue;
            case `contentEditable`:
              Rd(e5, l5, `contenteditable`, c5, a5, i5);
              continue;
            case `spellCheck`:
              Rd(e5, l5, `spellcheck`, c5, a5, i5);
              continue;
            case `draggable`:
            case `autoReverse`:
            case `externalResourcesRequired`:
            case `focusable`:
            case `preserveAlpha`:
              Rd(e5, l5, l5, c5, a5, i5);
              continue;
            case `allowFullScreen`:
            case `async`:
            case `autoPlay`:
            case `controls`:
            case `credentialless`:
            case `default`:
            case `defer`:
            case `disabled`:
            case `disablePictureInPicture`:
            case `disableRemotePlayback`:
            case `formNoValidate`:
            case `hidden`:
            case `loop`:
            case `noModule`:
            case `noValidate`:
            case `open`:
            case `playsInline`:
            case `readOnly`:
            case `required`:
            case `reversed`:
            case `scoped`:
            case `seamless`:
            case `itemScope`:
              Ld(e5, l5, l5.toLowerCase(), c5, a5, i5);
              continue;
            case `capture`:
            case `download`:
              e: {
                s5 = e5;
                var u5 = o5 = l5, d5 = i5;
                if (a5.delete(u5), s5 = s5.getAttribute(u5), s5 === null) switch (typeof c5) {
                  case `undefined`:
                  case `function`:
                  case `symbol`:
                    break e;
                  default:
                    if (false === c5) break e;
                }
                else if (c5 != null) switch (typeof c5) {
                  case `function`:
                  case `symbol`:
                    break;
                  case `boolean`:
                    if (true === c5 && s5 === ``) break e;
                    break;
                  default:
                    if (Ve2(c5, o5), s5 === `` + c5) break e;
                }
                xd(o5, s5, c5, d5);
              }
              continue;
            case `cols`:
            case `rows`:
            case `size`:
            case `span`:
              e: {
                if (s5 = e5, u5 = o5 = l5, d5 = i5, a5.delete(u5), s5 = s5.getAttribute(u5), s5 === null) switch (typeof c5) {
                  case `undefined`:
                  case `function`:
                  case `symbol`:
                  case `boolean`:
                    break e;
                  default:
                    if (isNaN(c5) || 1 > c5) break e;
                }
                else if (c5 != null) switch (typeof c5) {
                  case `function`:
                  case `symbol`:
                  case `boolean`:
                    break;
                  default:
                    if (!(isNaN(c5) || 1 > c5) && (Ve2(c5, o5), s5 === `` + c5)) break e;
                }
                xd(o5, s5, c5, d5);
              }
              continue;
            case `rowSpan`:
              zd(e5, l5, `rowspan`, c5, a5, i5);
              continue;
            case `start`:
              zd(e5, l5, l5, c5, a5, i5);
              continue;
            case `xHeight`:
              Id(e5, l5, `x-height`, c5, a5, i5);
              continue;
            case `xlinkActuate`:
              Id(e5, l5, `xlink:actuate`, c5, a5, i5);
              continue;
            case `xlinkArcrole`:
              Id(e5, l5, `xlink:arcrole`, c5, a5, i5);
              continue;
            case `xlinkRole`:
              Id(e5, l5, `xlink:role`, c5, a5, i5);
              continue;
            case `xlinkShow`:
              Id(e5, l5, `xlink:show`, c5, a5, i5);
              continue;
            case `xlinkTitle`:
              Id(e5, l5, `xlink:title`, c5, a5, i5);
              continue;
            case `xlinkType`:
              Id(e5, l5, `xlink:type`, c5, a5, i5);
              continue;
            case `xmlBase`:
              Id(e5, l5, `xml:base`, c5, a5, i5);
              continue;
            case `xmlLang`:
              Id(e5, l5, `xml:lang`, c5, a5, i5);
              continue;
            case `xmlSpace`:
              Id(e5, l5, `xml:space`, c5, a5, i5);
              continue;
            case `inert`:
              c5 !== `` || Y3[l5] || (Y3[l5] = true, console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", l5)), Ld(e5, l5, l5, c5, a5, i5);
              continue;
            default:
              if (!(2 < l5.length) || l5[0] !== `o` && l5[0] !== `O` || l5[1] !== `n` && l5[1] !== `N`) {
                s5 = cn(l5), o5 = false, r5.context === _6 && t5 !== `svg` && t5 !== `math` ? a5.delete(s5.toLowerCase()) : (u5 = l5.toLowerCase(), u5 = Rg.hasOwnProperty(u5) && Rg[u5] || null, u5 !== null && u5 !== l5 && (o5 = true, a5.delete(u5)), a5.delete(s5));
                e: if (u5 = e5, d5 = s5, s5 = c5, ut2(d5)) {
                  if (u5.hasAttribute(d5)) u5 = d5.toLowerCase() === `nonce` ? u5.nonce : u5.getAttribute(d5), Ve2(s5, d5), s5 = u5 === `` + s5 ? s5 : u5;
                  else {
                    switch (typeof s5) {
                      case `function`:
                      case `symbol`:
                        break e;
                      case `boolean`:
                        if (u5 = d5.toLowerCase().slice(0, 5), u5 !== `data-` && u5 !== `aria-`) break e;
                    }
                    s5 = s5 === void 0 ? void 0 : null;
                  }
                } else s5 = void 0;
                o5 || xd(l5, s5, c5, i5);
              }
          }
        }
        return 0 < a5.size && true !== n5.suppressHydrationWarning && wd(e5, a5, i5), Object.keys(i5).length === 0 ? null : i5;
      }
      function Hd(e5, t5) {
        switch (e5.length) {
          case 0:
            return ``;
          case 1:
            return e5[0];
          case 2:
            return e5[0] + ` ` + t5 + ` ` + e5[1];
          default:
            return e5.slice(0, -1).join(`, `) + `, ` + t5 + ` ` + e5[e5.length - 1];
        }
      }
      function Ud(e5) {
        switch (e5) {
          case `css`:
          case `script`:
          case `font`:
          case `img`:
          case `image`:
          case `input`:
          case `link`:
            return true;
          default:
            return false;
        }
      }
      function Wd() {
        if (typeof performance.getEntriesByType == `function`) {
          for (var e5 = 0, t5 = 0, n5 = performance.getEntriesByType(`resource`), r5 = 0; r5 < n5.length; r5++) {
            var i5 = n5[r5], a5 = i5.transferSize, o5 = i5.initiatorType, s5 = i5.duration;
            if (a5 && s5 && Ud(o5)) {
              for (o5 = 0, s5 = i5.responseEnd, r5 += 1; r5 < n5.length; r5++) {
                var c5 = n5[r5], l5 = c5.startTime;
                if (l5 > s5) break;
                var u5 = c5.transferSize, d5 = c5.initiatorType;
                u5 && Ud(d5) && (c5 = c5.responseEnd, o5 += u5 * (c5 < s5 ? 1 : (s5 - l5) / (c5 - l5)));
              }
              if (--r5, t5 += 8 * (a5 + o5) / (i5.duration / 1e3), e5++, 10 < e5) break;
            }
          }
          if (0 < e5) return t5 / e5 / 1e6;
        }
        return navigator.connection && (e5 = navigator.connection.downlink, typeof e5 == `number`) ? e5 : 5;
      }
      function Gd(e5) {
        return e5.nodeType === 9 ? e5 : e5.ownerDocument;
      }
      function Kd(e5) {
        switch (e5) {
          case Ig:
            return v6;
          case Fg:
            return y6;
          default:
            return _6;
        }
      }
      function qd(e5, t5) {
        if (e5 === _6) switch (t5) {
          case `svg`:
            return v6;
          case `math`:
            return y6;
          default:
            return _6;
        }
        return e5 === v6 && t5 === `foreignObject` ? _6 : e5;
      }
      function Jd(e5, t5, n5, r5) {
        return n5 = Gd(n5).createElement(e5), n5[Wh] = r5, n5[Gh] = t5, jd(n5, e5, t5), ot2(n5), n5;
      }
      function Yd(e5) {
        if (e5 = e5.type, typeof e5 != `string` || e5 === `` || (e5 = e5.toLowerCase(), e5 === `module` || e5 === `importmap` || e5 === `speculationrules`)) return false;
        switch (e5) {
          case `application/ecmascript`:
          case `application/javascript`:
          case `application/x-ecmascript`:
          case `application/x-javascript`:
          case `text/ecmascript`:
          case `text/javascript`:
          case `text/javascript1.0`:
          case `text/javascript1.1`:
          case `text/javascript1.2`:
          case `text/javascript1.3`:
          case `text/javascript1.4`:
          case `text/javascript1.5`:
          case `text/jscript`:
          case `text/livescript`:
          case `text/x-ecmascript`:
          case `text/x-javascript`:
            return false;
        }
        return true;
      }
      function Xd(e5, t5) {
        return e5 === `textarea` || e5 === `noscript` || typeof t5.children == `string` || typeof t5.children == `number` || typeof t5.children == `bigint` || typeof t5.dangerouslySetInnerHTML == `object` && t5.dangerouslySetInnerHTML !== null && t5.dangerouslySetInnerHTML.__html != null;
      }
      function Zd() {
        var e5 = window.event;
        return e5 && e5.type === `popstate` ? e5 !== w6 && (w6 = e5, true) : (w6 = null, false);
      }
      function Qd() {
        var e5 = window.event;
        return e5 && e5 !== T6 ? e5.type : null;
      }
      function $d() {
        var e5 = window.event;
        return e5 && e5 !== T6 ? e5.timeStamp : -1.1;
      }
      function ef(e5) {
        setTimeout(function() {
          throw e5;
        });
      }
      function tf(e5, t5, n5) {
        switch (t5) {
          case `button`:
          case `input`:
          case `select`:
          case `textarea`:
            n5.autoFocus && e5.focus();
            break;
          case `img`:
            n5.src ? e5.src = n5.src : n5.srcSet && (e5.srcset = n5.srcSet);
        }
      }
      function nf() {
      }
      function rf(e5, t5, n5, r5) {
        Md(e5, t5, n5, r5), e5[Gh] = r5;
      }
      function af(e5) {
        nn(e5, ``);
      }
      function of(e5, t5, n5) {
        e5.nodeValue = n5;
      }
      function sf(e5) {
        if (!e5.__reactWarnedAboutChildrenConflict) {
          var t5 = e5[Gh] || null;
          if (t5 !== null) {
            var n5 = F2(e5);
            n5 !== null && (typeof t5.children == `string` || typeof t5.children == `number` ? (e5.__reactWarnedAboutChildrenConflict = true, T2(n5, function() {
              console.error('Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets "children" text content using React. It should be a leaf with no children. Otherwise it\'s ambiguous which children should be used.');
            })) : t5.dangerouslySetInnerHTML != null && (e5.__reactWarnedAboutChildrenConflict = true, T2(n5, function() {
              console.error('Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets "dangerouslySetInnerHTML" using React. It should be a leaf with no children. Otherwise it\'s ambiguous which children should be used.');
            })));
          }
        }
      }
      function cf(e5) {
        return e5 === `head`;
      }
      function lf(e5, t5) {
        e5.removeChild(t5);
      }
      function uf(e5, t5) {
        (e5.nodeType === 9 ? e5.body : e5.nodeName === `HTML` ? e5.ownerDocument.body : e5).removeChild(t5);
      }
      function df(e5, t5) {
        var n5 = t5, r5 = 0;
        do {
          var i5 = n5.nextSibling;
          if (e5.removeChild(n5), i5 && i5.nodeType === 8) {
            if (n5 = i5.data, n5 === o6 || n5 === i6) {
              if (r5 === 0) {
                e5.removeChild(i5), hm(t5);
                return;
              }
              r5--;
            } else if (n5 === a6 || n5 === s6 || n5 === c6 || n5 === l6 || n5 === r6) r5++;
            else if (n5 === u6) gp(e5.ownerDocument.documentElement);
            else if (n5 === f6) {
              n5 = e5.ownerDocument.head, gp(n5);
              for (var a5 = n5.firstChild; a5; ) {
                var o5 = a5.nextSibling, s5 = a5.nodeName;
                a5[Zh] || s5 === `SCRIPT` || s5 === `STYLE` || s5 === `LINK` && a5.rel.toLowerCase() === `stylesheet` || n5.removeChild(a5), a5 = o5;
              }
            } else n5 === d6 && gp(e5.ownerDocument.body);
          }
          n5 = i5;
        } while (n5);
        hm(t5);
      }
      function ff(e5, t5) {
        var n5 = e5;
        e5 = 0;
        do {
          var r5 = n5.nextSibling;
          if (n5.nodeType === 1 ? t5 ? (n5._stashedDisplay = n5.style.display, n5.style.display = `none`) : (n5.style.display = n5._stashedDisplay || ``, n5.getAttribute(`style`) === `` && n5.removeAttribute(`style`)) : n5.nodeType === 3 && (t5 ? (n5._stashedText = n5.nodeValue, n5.nodeValue = ``) : n5.nodeValue = n5._stashedText || ``), r5 && r5.nodeType === 8) {
            if (n5 = r5.data, n5 === o6) {
              if (e5 === 0) break;
              e5--;
            } else n5 !== a6 && n5 !== s6 && n5 !== c6 && n5 !== l6 || e5++;
          }
          n5 = r5;
        } while (n5);
      }
      function pf(e5) {
        ff(e5, true);
      }
      function mf(e5) {
        e5 = e5.style, typeof e5.setProperty == `function` ? e5.setProperty(`display`, `none`, `important`) : e5.display = `none`;
      }
      function hf(e5) {
        e5.nodeValue = ``;
      }
      function gf(e5) {
        ff(e5, false);
      }
      function _f(e5, t5) {
        t5 = t5[g6], t5 = t5 != null && t5.hasOwnProperty(`display`) ? t5.display : null, e5.style.display = t5 == null || typeof t5 == `boolean` ? `` : (`` + t5).trim();
      }
      function vf(e5, t5) {
        e5.nodeValue = t5;
      }
      function yf(e5) {
        for (var t5 = e5.firstChild; t5 != null; ) {
          if (t5.nodeType === 1 && getComputedStyle(t5).display === `block`) {
            T2(F2(t5) || F2(e5), function(e7, t7) {
              console.error(`You're about to start a <ViewTransition> around a display: inline element <%s>, which itself has a display: block element <%s> inside it. This might trigger a bug in Safari which causes the View Transition to be skipped with a duplicate name error.
https://bugs.webkit.org/show_bug.cgi?id=290923`, e7.toLocaleLowerCase(), t7.toLocaleLowerCase());
            }, e5.tagName, t5.tagName);
            break;
          }
          if (t5.firstChild != null) t5 = t5.firstChild;
          else {
            if (t5 === e5) break;
            for (; t5.nextSibling == null && t5.parentNode != null && t5.parentNode !== e5; ) t5 = t5.parentNode;
            t5 = t5.nextSibling;
          }
        }
      }
      function bf(e5, t5, n5) {
        if (t5 = CSS.escape(t5) === t5 ? t5 : `r-` + btoa(t5).replace(/=/g, ``), e5.style.viewTransitionName = t5, n5 != null && (e5.style.viewTransitionClass = n5), n5 = getComputedStyle(e5), n5.display === `inline`) {
          if (t5 = e5.getClientRects(), t5.length === 1) var r5 = 1;
          else for (var i5 = r5 = 0; i5 < t5.length; i5++) {
            var a5 = t5[i5];
            0 < a5.width && 0 < a5.height && r5++;
          }
          r5 === 1 ? (e5 = e5.style, e5.display = t5.length === 1 ? `inline-block` : `block`, e5.marginTop = `-` + n5.paddingTop, e5.marginBottom = `-` + n5.paddingBottom) : yf(e5);
        }
      }
      function xf(e5, t5) {
        e5 = e5.style, t5 = t5[g6];
        var n5 = t5 == null ? null : t5.hasOwnProperty(`viewTransitionName`) ? t5.viewTransitionName : t5.hasOwnProperty(`view-transition-name`) ? t5[`view-transition-name`] : null;
        e5.viewTransitionName = n5 == null || typeof n5 == `boolean` ? `` : (`` + n5).trim(), n5 = t5 == null ? null : t5.hasOwnProperty(`viewTransitionClass`) ? t5.viewTransitionClass : t5.hasOwnProperty(`view-transition-class`) ? t5[`view-transition-class`] : null, e5.viewTransitionClass = n5 == null || typeof n5 == `boolean` ? `` : (`` + n5).trim(), e5.display === `inline-block` && (t5 == null ? e5.display = e5.margin = `` : (n5 = t5.display, e5.display = n5 == null || typeof n5 == `boolean` ? `` : n5, n5 = t5.margin, n5 == null ? (n5 = t5.hasOwnProperty(`marginTop`) ? t5.marginTop : t5[`margin-top`], e5.marginTop = n5 == null || typeof n5 == `boolean` ? `` : n5, t5 = t5.hasOwnProperty(`marginBottom`) ? t5.marginBottom : t5[`margin-bottom`], e5.marginBottom = t5 == null || typeof t5 == `boolean` ? `` : t5) : e5.margin = n5));
      }
      function Sf(e5, t5, n5) {
        return n5 = n5.ownerDocument.defaultView, { rect: e5, abs: t5.position === `absolute` || t5.position === `fixed`, clip: t5.clipPath !== `none` || t5.overflow !== `visible` || t5.filter !== `none` || t5.mask !== `none` || t5.mask !== `none` || t5.borderRadius !== `0px`, view: 0 <= e5.bottom && 0 <= e5.right && e5.top <= n5.innerHeight && e5.left <= n5.innerWidth };
      }
      function Cf(e5) {
        return Sf(e5.getBoundingClientRect(), getComputedStyle(e5), e5);
      }
      function wf(e5) {
        var t5 = e5.getBoundingClientRect();
        t5 = new DOMRect(t5.x + 2e4, t5.y + 2e4, t5.width, t5.height);
        var n5 = getComputedStyle(e5);
        return Sf(t5, n5, e5);
      }
      function Tf(e5, t5) {
        if (typeof e5 == `object` && e5) switch (e5.name) {
          case `TimeoutError`:
            return Error(`A ViewTransition timed out because a Navigation stalled. This can happen if a Navigation is blocked on React itself. Such as if it's resolved inside useEffect. This can be solved by moving the resolution to useLayoutEffect.`, { cause: e5 });
          case `AbortError`:
            return t5 ? null : Error(`A ViewTransition was aborted early. This might be because you have other View Transition libraries on the page and only one can run at a time. To avoid this, use only React's built-in <ViewTransition> to coordinate.`, { cause: e5 });
          case `InvalidStateError`:
            if (e5.message === `View transition was skipped because document visibility state is hidden.` || e5.message === `Skipping view transition because document visibility state has become hidden.` || e5.message === `Skipping view transition because viewport size changed.` || e5.message === `Transition was aborted because of invalid state`) return null;
        }
        return e5;
      }
      function Ef(e5) {
        return e5.documentElement.clientHeight;
      }
      function Df(e5) {
        this.addEventListener(`load`, e5), this.addEventListener(`error`, e5);
      }
      function Of(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u5) {
        var d5 = t5.nodeType === 9 ? t5 : t5.ownerDocument;
        try {
          var f5 = d5.startViewTransition({ update: function() {
            var t7 = d5.defaultView, n7 = t7.navigation && t7.navigation.transition, o7 = d5.fonts.status;
            r5();
            var s7 = [];
            if (o7 === `loaded` && (Ef(d5), d5.fonts.status === `loading` && s7.push(d5.fonts.ready)), o7 = s7.length, e5 !== null) for (var c7 = e5.suspenseyImages, u7 = 0, f7 = 0; f7 < c7.length; f7++) {
              var p7 = c7[f7];
              if (!p7.complete) {
                var m5 = p7.getBoundingClientRect();
                if (0 < m5.bottom && 0 < m5.right && m5.top < t7.innerHeight && m5.left < t7.innerWidth) {
                  if (u7 += Ip(p7), u7 > Y6) {
                    s7.length = o7;
                    break;
                  }
                  p7 = new Promise(Df.bind(p7)), s7.push(p7);
                }
              }
            }
            if (0 < s7.length) return l5(0 < o7 ? s7.length > o7 ? `Waiting on Fonts and Images` : `Waiting on Fonts` : `Waiting on Images`), t7 = Promise.race([Promise.all(s7), new Promise(function(e7) {
              return setTimeout(e7, M6);
            })]).then(i5, i5), (n7 ? Promise.allSettled([n7.finished, t7]) : t7).then(a5, a5);
            if (i5(), n7) return n7.finished.then(a5, a5);
            a5();
          }, types: n5 });
          d5.__reactViewTransition = f5;
          var p5 = [];
          return f5.ready.then(function() {
            for (var e7 = d5.documentElement.getAnimations({ subtree: true }), t7 = 0; t7 < e7.length; t7++) {
              var n7 = e7[t7], r7 = n7.effect, i7 = r7.pseudoElement;
              if (i7 != null && i7.startsWith(`::view-transition`)) {
                p5.push(n7), n7 = r7.getKeyframes();
                for (var a7 = i7 = void 0, s7 = true, c7 = 0; c7 < n7.length; c7++) {
                  var l7 = n7[c7], u7 = l7.width;
                  if (i7 === void 0) i7 = u7;
                  else if (i7 !== u7) {
                    s7 = false;
                    break;
                  }
                  if (u7 = l7.height, a7 === void 0) a7 = u7;
                  else if (a7 !== u7) {
                    s7 = false;
                    break;
                  }
                  delete l7.width, delete l7.height, l7.transform === `none` && delete l7.transform;
                }
                s7 && i7 !== void 0 && a7 !== void 0 && (r7.setKeyframes(n7), s7 = getComputedStyle(r7.target, r7.pseudoElement), s7.width !== i7 || s7.height !== a7) && (s7 = n7[0], s7.width = i7, s7.height = a7, s7 = n7[n7.length - 1], s7.width = i7, s7.height = a7, r7.setKeyframes(n7));
              }
            }
            o5();
          }, function(e7) {
            d5.__reactViewTransition === f5 && (d5.__reactViewTransition = null);
            try {
              e7 = Tf(e7, false), e7 !== null && c5(e7);
            } finally {
              r5(), i5(), o5(), u5();
            }
          }), f5.finished.finally(function() {
            for (var e7 = 0; e7 < p5.length; e7++) p5[e7].cancel();
            d5.__reactViewTransition === f5 && (d5.__reactViewTransition = null), u5(), s5();
          }), f5;
        } catch {
          return r5(), i5(), u5(), o5(), null;
        }
      }
      function kf(e5, t5) {
        this._scope = document.documentElement, this._selector = `::view-transition-` + e5 + `(` + t5 + `)`;
      }
      function Af(e5) {
        return { name: e5, group: new kf(`group`, e5), imagePair: new kf(`image-pair`, e5), old: new kf(`old`, e5), new: new kf(`new`, e5) };
      }
      function jf(e5) {
        this._fragmentFiber = e5, this._observers = this._eventListeners = null;
      }
      function Mf(e5, t5, n5, r5) {
        return de2(e5).addEventListener(t5, n5, r5), false;
      }
      function Nf(e5, t5, n5, r5) {
        return de2(e5).removeEventListener(t5, n5, r5), false;
      }
      function Pf(e5) {
        return e5 != null && typeof e5 != `boolean` && (true === e5.once || e5.signal instanceof AbortSignal) ? { capture: e5.capture, passive: e5.passive } : e5;
      }
      function Ff(e5) {
        return e5 == null ? `c=0` : typeof e5 == `boolean` ? `c=` + (e5 ? `1` : `0`) : `c=` + (e5.capture ? `1` : `0`);
      }
      function If(e5, t5, n5, r5) {
        if (e5.length === 0) return -1;
        r5 = Ff(r5);
        for (var i5 = 0; i5 < e5.length; i5++) {
          var a5 = e5[i5];
          if (a5.type === t5 && a5.listener === n5 && Ff(a5.optionsOrUseCapture) === r5) return i5;
        }
        return -1;
      }
      function Lf(e5, t5) {
        return e5.tag !== 6 && (e5 = de2(e5), dp(e5, t5));
      }
      function Rf(e5, t5) {
        return t5.push(e5), false;
      }
      function zf(e5, t5) {
        return e5.tag !== 6 && (e5 = de2(e5), e5 === t5 || e5.contains(t5) ? (t5.blur(), true) : false);
      }
      function Bf(e5, t5) {
        return e5.tag === 6 || (e5 = de2(e5), t5.observe(e5)), false;
      }
      function Vf(e5, t5) {
        return e5.tag === 6 || (e5 = de2(e5), t5.unobserve(e5)), false;
      }
      function Hf(e5, t5, n5) {
        N6.push({ fragmentInstance: e5, observer: t5, instance: n5 }), P6 || (P6 = true, fp(function() {
          P6 = false;
          var e7 = N6;
          N6 = [];
          for (var t7 = 0; t7 < e7.length; t7++) {
            var n7 = e7[t7];
            n7.observer.unobserve(n7.instance);
          }
        }));
      }
      function Uf(e5, t5) {
        if (e5.tag === 6) {
          e5 = e5.stateNode;
          var n5 = e5.ownerDocument.createRange();
          n5.selectNodeContents(e5), t5.push.apply(t5, n5.getClientRects());
        } else e5 = de2(e5), t5.push.apply(t5, e5.getClientRects());
        return false;
      }
      function Wf(e5, t5, n5, r5, i5) {
        var a5 = rt2(i5);
        if (e5 & Node.DOCUMENT_POSITION_CONTAINED_BY) {
          if (n5 = !!a5) e: {
            for (; a5 !== null; ) {
              if (a5.tag === 7 && (a5 === t5 || a5.alternate === t5)) {
                n5 = true;
                break e;
              }
              a5 = a5.return;
            }
            n5 = false;
          }
          return n5;
        }
        if (e5 & Node.DOCUMENT_POSITION_CONTAINS) {
          if (a5 === null) return a5 = i5.ownerDocument, i5 === a5 || i5 === a5.documentElement || i5 === a5.body;
          e: {
            for (a5 = t5, t5 = se2(t5); a5 !== null; ) {
              if (!(a5.tag !== 5 && a5.tag !== 3 && a5.tag !== 27 || a5 !== t5 && a5.alternate !== t5)) {
                a5 = true;
                break e;
              }
              a5 = a5.return;
            }
            a5 = false;
          }
          return a5;
        }
        return e5 & Node.DOCUMENT_POSITION_PRECEDING ? ((t5 = !!a5) && !(t5 = a5 === n5) && (t5 = he2(n5, a5, me2), t5 === null ? t5 = false : (oe2(t5, true, fe2, a5, n5), a5 = Cm, Cm = null, t5 = a5 !== null)), t5) : e5 & Node.DOCUMENT_POSITION_FOLLOWING ? ((t5 = !!a5) && !(t5 = a5 === r5) && (t5 = he2(r5, a5, me2), t5 === null ? t5 = false : (oe2(t5, true, pe2, a5, r5), a5 = Cm, wm = Cm = null, t5 = a5 !== null)), t5) : false;
      }
      function Gf(e5, t5) {
        var n5 = e5.ownerDocument.createRange();
        n5.selectNodeContents(e5), e5 = n5.getBoundingClientRect(), window.scrollTo(window.scrollX + e5.left, t5 ? window.scrollY + e5.top : window.scrollY + e5.bottom - window.innerHeight);
      }
      function Kf(e5, t5) {
        return e5 = de2(e5), qf(e5, t5), false;
      }
      function qf(e5, t5) {
        e5.reactFragments ??= /* @__PURE__ */ new Set(), e5.reactFragments.add(t5);
      }
      function Jf(e5, t5) {
        var n5 = t5._eventListeners;
        if (n5 !== null) for (var r5 = 0; r5 < n5.length; r5++) {
          var i5 = n5[r5];
          e5.addEventListener(i5.type, i5.attachedListener, Pf(i5.optionsOrUseCapture));
        }
        e5.nodeType !== 3 && (n5 = t5._observers, n5 !== null && n5.forEach(function(n7) {
          for (var r7 = 0, i7 = 0; i7 < N6.length; i7++) {
            var a5 = N6[i7];
            (a5.fragmentInstance !== t5 || a5.observer !== n7 || a5.instance !== e5) && (N6[r7++] = a5);
          }
          N6.length = r7, n7.observe(e5);
        }), qf(e5, t5));
      }
      function Yf(e5, t5) {
        var n5 = t5._eventListeners;
        if (n5 !== null) for (var r5 = 0; r5 < n5.length; r5++) {
          var i5 = n5[r5];
          e5.removeEventListener(i5.type, i5.attachedListener, Pf(i5.optionsOrUseCapture));
        }
        e5.nodeType !== 3 && (n5 = t5._observers, n5 !== null && n5.forEach(function(n7) {
          typeof n7.rootMargin == `string` ? Hf(t5, n7, e5) : n7.unobserve(e5);
        }), e5.reactFragments != null && e5.reactFragments.delete(t5));
      }
      function Xf(e5) {
        var t5 = e5.firstChild;
        for (t5 && t5.nodeType === 10 && (t5 = t5.nextSibling); t5; ) {
          var n5 = t5;
          switch (t5 = t5.nextSibling, n5.nodeName) {
            case `HTML`:
            case `HEAD`:
            case `BODY`:
              Xf(n5), P2(n5);
              continue;
            case `SCRIPT`:
            case `STYLE`:
              continue;
            case `LINK`:
              if (n5.rel.toLowerCase() === `stylesheet`) continue;
          }
          e5.removeChild(n5);
        }
      }
      function Zf(e5, t5, n5, r5) {
        for (; e5.nodeType === 1; ) {
          var i5 = n5;
          if (e5.nodeName.toLowerCase() !== t5.toLowerCase()) {
            if (!r5 && (e5.nodeName !== `INPUT` || e5.type !== `hidden`)) break;
          } else if (!r5) {
            if (t5 === `input` && e5.type === `hidden`) {
              Ve2(i5.name, `name`);
              var a5 = i5.name == null ? null : `` + i5.name;
              if (i5.type === `hidden` && e5.getAttribute(`name`) === a5) return e5;
            } else return e5;
          } else if (!e5[Zh]) switch (t5) {
            case `meta`:
              if (!e5.hasAttribute(`itemprop`)) break;
              return e5;
            case `link`:
              if (a5 = e5.getAttribute(`rel`), a5 === `stylesheet` && e5.hasAttribute(`data-precedence`) || a5 !== i5.rel || e5.getAttribute(`href`) !== (i5.href == null || i5.href === `` ? null : i5.href) || e5.getAttribute(`crossorigin`) !== (i5.crossOrigin == null ? null : i5.crossOrigin) || e5.getAttribute(`title`) !== (i5.title == null ? null : i5.title)) break;
              return e5;
            case `style`:
              if (e5.hasAttribute(`data-precedence`)) break;
              return e5;
            case `script`:
              if (a5 = e5.getAttribute(`src`), (a5 !== (i5.src == null ? null : i5.src) || e5.getAttribute(`type`) !== (i5.type == null ? null : i5.type) || e5.getAttribute(`crossorigin`) !== (i5.crossOrigin == null ? null : i5.crossOrigin)) && a5 && e5.hasAttribute(`async`) && !e5.hasAttribute(`itemprop`)) break;
              return e5;
            default:
              return e5;
          }
          if (e5 = rp(e5.nextSibling), e5 === null) break;
        }
        return null;
      }
      function Qf(e5, t5, n5) {
        if (t5 === ``) return null;
        for (; e5.nodeType !== 3; ) if ((e5.nodeType !== 1 || e5.nodeName !== `INPUT` || e5.type !== `hidden`) && !n5 || (e5 = rp(e5.nextSibling), e5 === null)) return null;
        return e5;
      }
      function $f(e5, t5) {
        for (; e5.nodeType !== 8; ) if ((e5.nodeType !== 1 || e5.nodeName !== `INPUT` || e5.type !== `hidden`) && !t5 || (e5 = rp(e5.nextSibling), e5 === null)) return null;
        return e5;
      }
      function ep(e5) {
        return e5.data === s6 || e5.data === c6;
      }
      function tp(e5) {
        return e5.data === l6 || e5.data === s6 && e5.ownerDocument.readyState !== h6;
      }
      function np(e5, t5) {
        var n5 = e5.ownerDocument;
        if (e5.data === c6) e5._reactRetry = t5;
        else if (e5.data !== s6 || n5.readyState !== h6) t5();
        else {
          var r5 = function() {
            t5(), n5.removeEventListener(`DOMContentLoaded`, r5);
          };
          n5.addEventListener(`DOMContentLoaded`, r5), e5._reactRetry = r5;
        }
      }
      function rp(e5) {
        for (; e5 != null; e5 = e5.nextSibling) {
          var t5 = e5.nodeType;
          if (t5 === 1 || t5 === 3) break;
          if (t5 === 8) {
            if (t5 = e5.data, t5 === a6 || t5 === l6 || t5 === s6 || t5 === c6 || t5 === r6 || t5 === p6 || t5 === m6) break;
            if (t5 === o6 || t5 === i6) return null;
          }
        }
        return e5;
      }
      function ip(e5) {
        if (e5.nodeType === 1) {
          for (var t5 = e5.nodeName.toLowerCase(), n5 = {}, r5 = e5.attributes, i5 = 0; i5 < r5.length; i5++) {
            var a5 = r5[i5];
            n5[Nd(a5.name)] = a5.name.toLowerCase() === `style` ? Pd(e5) : a5.value;
          }
          return { type: t5, props: n5 };
        }
        return e5.nodeType === 8 ? e5.data === r6 ? { type: `Activity`, props: {} } : { type: `Suspense`, props: {} } : e5.nodeValue;
      }
      function ap(e5, t5, n5) {
        return n5 === null || true !== n5[n6] ? (e5.nodeValue === t5 ? e5 = null : (t5 = Dd(t5), e5 = Dd(e5.nodeValue) === t5 ? null : e5.nodeValue), e5) : null;
      }
      function op(e5) {
        e5 = e5.nextSibling;
        for (var t5 = 0; e5; ) {
          if (e5.nodeType === 8) {
            var n5 = e5.data;
            if (n5 === o6 || n5 === i6) {
              if (t5 === 0) return rp(e5.nextSibling);
              t5--;
            } else n5 !== a6 && n5 !== l6 && n5 !== s6 && n5 !== c6 && n5 !== r6 || t5++;
          }
          e5 = e5.nextSibling;
        }
        return null;
      }
      function sp(e5) {
        e5 = e5.previousSibling;
        for (var t5 = 0; e5; ) {
          if (e5.nodeType === 8) {
            var n5 = e5.data;
            if (n5 === a6 || n5 === l6 || n5 === s6 || n5 === c6 || n5 === r6) {
              if (t5 === 0) return e5;
              t5--;
            } else n5 !== o6 && n5 !== i6 || t5++;
          }
          e5 = e5.previousSibling;
        }
        return null;
      }
      function cp(e5) {
        hm(e5);
      }
      function lp(e5) {
        hm(e5);
      }
      function up(e5) {
        hm(e5);
      }
      function dp(e5, t5) {
        function n5() {
          r5 = true;
        }
        if (e5.ownerDocument.activeElement === e5) return true;
        var r5 = false;
        try {
          e5.ownerDocument.addEventListener(`focus`, n5, true), (e5.focus || HTMLElement.prototype.focus).call(e5, t5);
        } finally {
          e5.ownerDocument.removeEventListener(`focus`, n5, true);
        }
        return r5;
      }
      function fp(e5) {
        A6(function() {
          A6(function(t5) {
            return e5(t5);
          });
        });
      }
      function pp(e5, t5, n5, r5, i5) {
        switch (i5 && en(e5, r5.ancestorInfo), t5 = Gd(n5), e5) {
          case `html`:
            if (e5 = t5.documentElement, !e5) throw Error(`React expected an <html> element (document.documentElement) to exist in the Document but one was not found. React never removes the documentElement for any Document it renders into so the cause is likely in some other script running on this page.`);
            return e5;
          case `head`:
            if (e5 = t5.head, !e5) throw Error(`React expected a <head> element (document.head) to exist in the Document but one was not found. React never removes the head for any Document it renders into so the cause is likely in some other script running on this page.`);
            return e5;
          case `body`:
            if (e5 = t5.body, !e5) throw Error(`React expected a <body> element (document.body) to exist in the Document but one was not found. React never removes the body for any Document it renders into so the cause is likely in some other script running on this page.`);
            return e5;
          default:
            throw Error(`resolveSingletonInstance was called with an element type that is not supported. This is a bug in React.`);
        }
      }
      function mp(e5, t5, n5, r5) {
        if (!n5[Kh] && F2(n5)) {
          var i5 = n5.tagName.toLowerCase();
          console.error(`You are mounting a new %s component when a previous one has not first unmounted. It is an error to render more than one %s component at a time and attributes and children of these components will likely fail in unpredictable ways. Please only render a single instance of <%s> and if you need to mount a new one, ensure any previous ones have unmounted first.`, i5, i5, i5);
        }
        switch (e5) {
          case `html`:
          case `head`:
          case `body`:
            break;
          default:
            console.error(`acquireSingletonInstance was called with an element type that is not supported. This is a bug in React.`);
        }
        for (i5 = n5.attributes; i5.length; ) n5.removeAttributeNode(i5[0]);
        jd(n5, e5, t5), n5[Wh] = r5, n5[Gh] = t5;
      }
      function hp(e5, t5, n5) {
        for (var r5 in n5) {
          var i5 = n5[r5];
          n5.hasOwnProperty(r5) && i5 != null && kd(e5, t5, r5, null, e6, i5);
        }
        n5.dangerouslySetInnerHTML != null && (e5.textContent = ``), e5.onclick === mn && (e5.onclick = null), P2(e5);
      }
      function gp(e5) {
        for (var t5 = e5.attributes; t5.length; ) e5.removeAttributeNode(t5[0]);
        P2(e5);
      }
      function _p(e5) {
        if (typeof e5.getRootNode == `function`) {
          var t5 = e5.getRootNode();
          if (t5.nodeType === 9 || t5.nodeType === 11) return t5;
        }
        return e5.nodeType === 9 ? e5 : e5.ownerDocument;
      }
      function vp(e5, t5, n5) {
        var r5 = W6;
        if (r5 && typeof t5 == `string` && t5) {
          var i5 = xt(t5);
          i5 = `link[rel="` + e5 + `"][href="` + i5 + `"]`, typeof n5 == `string` && (i5 += `[crossorigin="` + n5 + `"]`), H6.has(i5) || (H6.add(i5), e5 = { rel: e5, crossOrigin: n5, href: t5 }, r5.querySelector(i5) === null && (t5 = r5.createElement(`link`), jd(t5, `link`, e5), ot2(t5), r5.head.appendChild(t5)));
        }
      }
      function yp(e5, t5, n5, r5) {
        var i5 = (i5 = $m.current) ? _p(i5) : null;
        if (!i5) throw Error(`"resourceRoot" was expected to exist. This is a bug in React.`);
        switch (e5) {
          case `meta`:
          case `title`:
            return null;
          case `style`:
            return typeof n5.precedence == `string` && typeof n5.href == `string` ? (n5 = xp(n5.href), t5 = at2(i5).hoistableStyles, r5 = t5.get(n5), r5 || (r5 = { type: `style`, instance: null, count: 0, state: null }, t5.set(n5, r5)), r5) : { type: `void`, instance: null, count: 0, state: null };
          case `link`:
            if (n5.rel === `stylesheet` && typeof n5.href == `string` && typeof n5.precedence == `string`) {
              e5 = xp(n5.href);
              var a5 = at2(i5).hoistableStyles, o5 = a5.get(e5);
              if (o5 || (i5 = i5.ownerDocument || i5, o5 = { type: `stylesheet`, instance: null, count: 0, state: { loading: I6, preload: null } }, a5.set(e5, o5), (a5 = i5.querySelector(Sp(e5))) ? a5._p || (o5.instance = a5, o5.state.loading = L6 | B6) : (a5 = V6.get(e5), a5 || (a5 = { rel: `preload`, as: `style`, href: n5.href, crossOrigin: n5.crossOrigin, integrity: n5.integrity, media: n5.media, hrefLang: n5.hrefLang, referrerPolicy: n5.referrerPolicy }, V6.set(e5, a5)), wp(i5, e5, a5, o5.state))), t5 && r5 === null) throw n5 = `

  - ` + bp(t5) + `
  + ` + bp(n5), Error("Expected <link> not to update to be updated to a stylesheet with precedence. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n5);
              return o5;
            }
            if (t5 && r5 !== null) throw n5 = `

  - ` + bp(t5) + `
  + ` + bp(n5), Error("Expected stylesheet with precedence to not be updated to a different kind of <link>. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n5);
            return null;
          case `script`:
            return t5 = n5.async, n5 = n5.src, typeof n5 == `string` && t5 && typeof t5 != `function` && typeof t5 != `symbol` ? (n5 = Tp(n5), t5 = at2(i5).hoistableScripts, r5 = t5.get(n5), r5 || (r5 = { type: `script`, instance: null, count: 0, state: null }, t5.set(n5, r5)), r5) : { type: `void`, instance: null, count: 0, state: null };
          default:
            throw Error(`getResource encountered a type it did not expect: "` + e5 + `". this is a bug in React.`);
        }
      }
      function bp(e5) {
        var t5 = 0, n5 = `<link`;
        return typeof e5.rel == `string` ? (t5++, n5 += ` rel="` + e5.rel + `"`) : hh.call(e5, `rel`) && (t5++, n5 += ` rel="` + (e5.rel === null ? `null` : `invalid type ` + typeof e5.rel) + `"`), typeof e5.href == `string` ? (t5++, n5 += ` href="` + e5.href + `"`) : hh.call(e5, `href`) && (t5++, n5 += ` href="` + (e5.href === null ? `null` : `invalid type ` + typeof e5.href) + `"`), typeof e5.precedence == `string` ? (t5++, n5 += ` precedence="` + e5.precedence + `"`) : hh.call(e5, `precedence`) && (t5++, n5 += ` precedence={` + (e5.precedence === null ? `null` : `invalid type ` + typeof e5.precedence) + `}`), Object.getOwnPropertyNames(e5).length > t5 && (n5 += ` ...`), n5 + ` />`;
      }
      function xp(e5) {
        return `href="` + xt(e5) + `"`;
      }
      function Sp(e5) {
        return `link[rel="stylesheet"][` + e5 + `]`;
      }
      function Cp(e5) {
        return B({}, e5, { "data-precedence": e5.precedence, precedence: null });
      }
      function wp(e5, t5, n5, r5) {
        if (t5 = e5.querySelector(`link[rel="preload"][as="style"][` + t5 + `]`)) {
          if (true !== t5[Qh]) {
            r5.loading = L6;
            return;
          }
        } else t5 = e5.createElement(`link`), t5[Qh] = true, t5.onload = t5.onerror = I2.bind(null, t5), jd(t5, `link`, n5), ot2(t5), e5.head.appendChild(t5);
        r5.preload = t5, t5.addEventListener(`load`, function() {
          return r5.loading |= L6;
        }), t5.addEventListener(`error`, function() {
          return r5.loading |= R6;
        });
      }
      function Tp(e5) {
        return `[src="` + xt(e5) + `"]`;
      }
      function Ep(e5) {
        return `script[async]` + e5;
      }
      function Dp(e5, t5, n5) {
        if (t5.count++, t5.instance === null) switch (t5.type) {
          case `style`:
            var r5 = e5.querySelector(`style[data-href~="` + xt(n5.href) + `"]`);
            if (r5) return t5.instance = r5, ot2(r5), r5;
            var i5 = B({}, n5, { "data-href": n5.href, "data-precedence": n5.precedence, href: null, precedence: null });
            return r5 = (e5.ownerDocument || e5).createElement(`style`), ot2(r5), jd(r5, `style`, i5), Op(r5, n5.precedence, e5), t5.instance = r5;
          case `stylesheet`:
            i5 = xp(n5.href);
            var a5 = e5.querySelector(Sp(i5));
            if (a5) return t5.state.loading |= B6, t5.instance = a5, ot2(a5), a5;
            r5 = Cp(n5), (i5 = V6.get(i5)) && kp(r5, i5), a5 = (e5.ownerDocument || e5).createElement(`link`), ot2(a5);
            var o5 = a5;
            return o5._p = new Promise(function(e7, t7) {
              o5.onload = e7, o5.onerror = t7;
            }), jd(a5, `link`, r5), t5.state.loading |= B6, Op(a5, n5.precedence, e5), t5.instance = a5;
          case `script`:
            return a5 = Tp(n5.src), (i5 = e5.querySelector(Ep(a5))) ? (t5.instance = i5, ot2(i5), i5) : (r5 = n5, (i5 = V6.get(a5)) && (r5 = B({}, n5), Ap(r5, i5)), e5 = e5.ownerDocument || e5, i5 = e5.createElement(`script`), ot2(i5), jd(i5, `link`, r5), e5.head.appendChild(i5), t5.instance = i5);
          case `void`:
            return null;
          default:
            throw Error(`acquireResource encountered a resource type it did not expect: "` + t5.type + `". this is a bug in React.`);
        }
        else t5.type === `stylesheet` && (t5.state.loading & B6) === I6 && (r5 = t5.instance, t5.state.loading |= B6, Op(r5, n5.precedence, e5));
        return t5.instance;
      }
      function Op(e5, t5, n5) {
        for (var r5 = n5.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`), i5 = r5.length ? r5[r5.length - 1] : null, a5 = i5, o5 = 0; o5 < r5.length; o5++) {
          var s5 = r5[o5];
          if (s5.dataset.precedence === t5) a5 = s5;
          else if (a5 !== i5) break;
        }
        a5 ? a5.parentNode.insertBefore(e5, a5.nextSibling) : (t5 = n5.nodeType === 9 ? n5.head : n5, t5.insertBefore(e5, t5.firstChild));
      }
      function kp(e5, t5) {
        e5.crossOrigin ??= t5.crossOrigin, e5.referrerPolicy ??= t5.referrerPolicy, e5.title ??= t5.title;
      }
      function Ap(e5, t5) {
        e5.crossOrigin ??= t5.crossOrigin, e5.referrerPolicy ??= t5.referrerPolicy, e5.integrity ??= t5.integrity;
      }
      function jp(e5, t5, n5) {
        if (G6 === null) {
          var r5 = /* @__PURE__ */ new Map(), i5 = G6 = /* @__PURE__ */ new Map();
          i5.set(n5, r5);
        } else i5 = G6, r5 = i5.get(n5), r5 || (r5 = /* @__PURE__ */ new Map(), i5.set(n5, r5));
        if (r5.has(e5)) return r5;
        for (r5.set(e5, null), n5 = n5.getElementsByTagName(e5), i5 = 0; i5 < n5.length; i5++) {
          var a5 = n5[i5];
          if (!(a5[Zh] || a5[Wh] || e5 === `link` && a5.getAttribute(`rel`) === `stylesheet`) && a5.namespaceURI !== Ig) {
            var o5 = a5.getAttribute(t5) || ``;
            o5 = e5 + o5;
            var s5 = r5.get(o5);
            s5 ? s5.push(a5) : r5.set(o5, [a5]);
          }
        }
        return r5;
      }
      function Mp(e5, t5, n5) {
        e5 = e5.ownerDocument || e5, e5.head.insertBefore(n5, t5 === `title` ? e5.querySelector(`head > title`) : null);
      }
      function Np(e5, t5, n5) {
        var r5 = !n5.ancestorInfo.containerTagInScope;
        if (n5.context === v6 || t5.itemProp != null) return !r5 || t5.itemProp == null || e5 !== `meta` && e5 !== `title` && e5 !== `style` && e5 !== `link` && e5 !== `script` || console.error("Cannot render a <%s> outside the main document if it has an `itemProp` prop. `itemProp` suggests the tag belongs to an `itemScope` which can appear anywhere in the DOM. If you were intending for React to hoist this <%s> remove the `itemProp` prop. Otherwise, try moving this tag into the <head> or <body> of the Document.", e5, e5), false;
        switch (e5) {
          case `meta`:
          case `title`:
            return true;
          case `style`:
            if (typeof t5.precedence != `string` || typeof t5.href != `string` || t5.href === ``) {
              r5 && console.error('Cannot render a <style> outside the main document without knowing its precedence and a unique href key. React can hoist and deduplicate <style> tags if you provide a `precedence` prop along with an `href` prop that does not conflict with the `href` values used in any other hoisted <style> or <link rel="stylesheet" ...> tags.  Note that hoisting <style> tags is considered an advanced feature that most will not use directly. Consider moving the <style> tag to the <head> or consider adding a `precedence="default"` and `href="some unique resource identifier"`.');
              break;
            }
            return true;
          case `link`:
            if (typeof t5.rel != `string` || typeof t5.href != `string` || t5.href === `` || t5.onLoad || t5.onError) {
              if (t5.rel === `stylesheet` && typeof t5.precedence == `string`) {
                e5 = t5.href;
                var i5 = t5.onError, a5 = t5.disabled;
                n5 = [], t5.onLoad && n5.push("`onLoad`"), i5 && n5.push("`onError`"), a5 != null && n5.push("`disabled`"), i5 = Hd(n5, `and`), i5 += n5.length === 1 ? ` prop` : ` props`, a5 = n5.length === 1 ? `an ` + i5 : `the ` + i5, n5.length && console.error('React encountered a <link rel="stylesheet" href="%s" ... /> with a `precedence` prop that also included %s. The presence of loading and error handlers indicates an intent to manage the stylesheet loading state from your from your Component code and React will not hoist or deduplicate this stylesheet. If your intent was to have React hoist and deduplciate this stylesheet using the `precedence` prop remove the %s, otherwise remove the `precedence` prop.', e5, a5, i5);
              }
              r5 && (typeof t5.rel != `string` || typeof t5.href != `string` || t5.href === `` ? console.error("Cannot render a <link> outside the main document without a `rel` and `href` prop. Try adding a `rel` and/or `href` prop to this <link> or moving the link into the <head> tag") : (t5.onError || t5.onLoad) && console.error(`Cannot render a <link> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>.`));
              break;
            }
            return t5.rel !== `stylesheet` || (e5 = t5.precedence, t5 = t5.disabled, typeof e5 != `string` && r5 && console.error(`Cannot render a <link rel="stylesheet" /> outside the main document without knowing its precedence. Consider adding precedence="default" or moving it into the root <head> tag.`), typeof e5 == `string` && t5 == null);
          case `script`:
            if (e5 = t5.async && typeof t5.async != `function` && typeof t5.async != `symbol`, !e5 || t5.onLoad || t5.onError || !t5.src || typeof t5.src != `string`) {
              r5 && (e5 ? t5.onLoad || t5.onError ? console.error(`Cannot render a <script> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>.`) : console.error("Cannot render a <script> outside the main document without `async={true}` and a non-empty `src` prop. Ensure there is a valid `src` and either make the script async or move it into the root <head> tag or somewhere in the <body>.") : console.error(`Cannot render a sync or defer <script> outside the main document without knowing its order. Try adding async="" or moving it into the root <head> tag.`));
              break;
            }
            return true;
          case `noscript`:
          case `template`:
            r5 && console.error(`Cannot render <%s> outside the main document. Try moving it into the root <head> tag.`, e5);
        }
        return false;
      }
      function Pp(e5, t5) {
        return e5 === `img` && t5.src != null && t5.src !== `` && t5.onLoad == null && t5.loading !== `lazy`;
      }
      function Fp(e5) {
        return e5.type !== `stylesheet` || (e5.state.loading & z6) !== I6;
      }
      function Ip(e5) {
        return (e5.width || 100) * (e5.height || 100) * (typeof devicePixelRatio == `number` ? devicePixelRatio : 1) * 0.25;
      }
      function Lp(e5, t5) {
        typeof t5.decode == `function` && (e5.imgCount++, t5.complete || (e5.imgBytes += Ip(t5), e5.suspenseyImages.push(t5)), e5 = Hp.bind(e5), t5.decode().then(e5, e5));
      }
      function Rp(e5, t5, n5, r5) {
        if (n5.type === `stylesheet` && (typeof r5.media != `string` || false !== matchMedia(r5.media).matches) && (n5.state.loading & B6) === I6) {
          if (n5.instance === null) {
            var i5 = xp(r5.href), a5 = t5.querySelector(Sp(i5));
            if (a5) {
              t5 = a5._p, typeof t5 == `object` && t5 && typeof t5.then == `function` && (e5.count++, e5 = Vp.bind(e5), t5.then(e5, e5)), n5.state.loading |= B6, n5.instance = a5, ot2(a5);
              return;
            }
            a5 = t5.ownerDocument || t5, r5 = Cp(r5), (i5 = V6.get(i5)) && kp(r5, i5), a5 = a5.createElement(`link`), ot2(a5);
            var o5 = a5;
            o5._p = new Promise(function(e7, t7) {
              o5.onload = e7, o5.onerror = t7;
            }), jd(a5, `link`, r5), n5.instance = a5;
          }
          e5.stylesheets === null && (e5.stylesheets = /* @__PURE__ */ new Map()), e5.stylesheets.set(n5, t5), (t5 = n5.state.preload) && (n5.state.loading & z6) === I6 && (e5.count++, n5 = Vp.bind(e5), t5.addEventListener(`load`, n5), t5.addEventListener(`error`, n5));
        }
      }
      function zp(e5, t5) {
        return e5.stylesheets && e5.count === 0 && Up(e5, e5.stylesheets), 0 < e5.count || 0 < e5.imgCount ? function(n5) {
          var r5 = setTimeout(function() {
            if (e5.stylesheets && Up(e5, e5.stylesheets), e5.unsuspend) {
              var t7 = e5.unsuspend;
              e5.unsuspend = null, t7();
            }
          }, K6 + t5);
          0 < e5.imgBytes && Y6 === 0 && (Y6 = 125 * Wd() * J6);
          var i5 = setTimeout(function() {
            if (e5.waitingForImages = false, e5.count === 0 && (e5.stylesheets && Up(e5, e5.stylesheets), e5.unsuspend)) {
              var t7 = e5.unsuspend;
              e5.unsuspend = null, t7();
            }
          }, (e5.imgBytes > Y6 ? 50 : q6) + t5);
          return e5.unsuspend = n5, function() {
            e5.unsuspend = null, clearTimeout(r5), clearTimeout(i5);
          };
        } : null;
      }
      function Bp(e5) {
        if (e5.count === 0 && (e5.imgCount === 0 || !e5.waitingForImages)) {
          if (e5.stylesheets) Up(e5, e5.stylesheets);
          else if (e5.unsuspend) {
            var t5 = e5.unsuspend;
            e5.unsuspend = null, t5();
          }
        }
      }
      function Vp() {
        this.count--, Bp(this);
      }
      function Hp() {
        this.imgCount--, Bp(this);
      }
      function Up(e5, t5) {
        e5.stylesheets = null, e5.unsuspend !== null && (e5.count++, Z6 = /* @__PURE__ */ new Map(), t5.forEach(Wp, e5), Z6 = null, Vp.call(e5));
      }
      function Wp(e5, t5) {
        if (!(t5.state.loading & B6)) {
          var n5 = Z6.get(e5);
          if (n5) var r5 = n5.get(X6);
          else {
            n5 = /* @__PURE__ */ new Map(), Z6.set(e5, n5);
            for (var i5 = e5.querySelectorAll(`link[data-precedence],style[data-precedence]`), a5 = 0; a5 < i5.length; a5++) {
              var o5 = i5[a5];
              (o5.nodeName === `LINK` || o5.getAttribute(`media`) !== `not all`) && (n5.set(o5.dataset.precedence, o5), r5 = o5);
            }
            r5 && n5.set(X6, r5);
          }
          i5 = t5.instance, o5 = i5.getAttribute(`data-precedence`), a5 = n5.get(o5) || r5, a5 === r5 && n5.set(X6, i5), n5.set(o5, i5), this.count++, r5 = Vp.bind(this), i5.addEventListener(`load`, r5), i5.addEventListener(`error`, r5), a5 ? a5.parentNode.insertBefore(i5, a5.nextSibling) : (e5 = e5.nodeType === 9 ? e5.head : e5, e5.insertBefore(i5, e5.firstChild)), t5.state.loading |= B6;
        }
      }
      function Gp(e5, t5, n5, r5, i5, a5, o5, s5, c5) {
        for (this.tag = 1, this.containerInfo = e5, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = O6, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = k2(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = k2(0), this.hiddenUpdates = k2(null), this.identifierPrefix = r5, this.onUncaughtError = i5, this.onCaughtError = a5, this.onRecoverableError = o5, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c5, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map(), this.passiveEffectDuration = this.effectDuration = -0, this.memoizedUpdaters = /* @__PURE__ */ new Set(), e5 = this.pendingUpdatersLaneMap = [], t5 = 0; 31 > t5; t5++) e5.push(/* @__PURE__ */ new Set());
        this._debugRootType = n5 ? `hydrateRoot()` : `createRoot()`;
      }
      function Kp(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u5, d5) {
        return e5 = new Gp(e5, t5, n5, o5, c5, l5, u5, d5, s5), t5 = B1, true === a5 && (t5 |= V1 | H1), t5 |= G, a5 = g2(3, null, null, t5), e5.current = a5, a5.stateNode = e5, t5 = _i(), vi(t5), e5.pooledCache = t5, vi(t5), a5.memoizedState = { element: r5, isDehydrated: n5, cache: t5 }, pa(a5), e5;
      }
      function qp(e5) {
        return e5 ? (e5 = L1, e5) : L1;
      }
      function Jp(e5, t5, n5, r5, i5, a5) {
        if (Ah && typeof Ah.onScheduleFiberRoot == `function`) try {
          Ah.onScheduleFiberRoot(kh, r5, n5);
        } catch (e7) {
          jh || (jh = true, console.error(`React instrumentation encountered an error: %o`, e7));
        }
        i5 = qp(i5), r5.context === null ? r5.context = i5 : r5.pendingContext = i5, mh && ph !== null && !ab && (ab = true, console.error(`Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.

Check the render method of %s.`, S2(ph) || `Unknown`)), r5 = ha(t5), r5.payload = { element: n5 }, a5 = a5 === void 0 ? null : a5, a5 !== null && (typeof a5 != `function` && console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", a5), r5.callback = a5), n5 = ga(e5, r5, t5), n5 !== null && (Si(t5, `root.render()`, null), eu(n5, e5, t5), _a(n5, e5, t5));
      }
      function Yp(e5, t5) {
        if (e5 = e5.memoizedState, e5 !== null && e5.dehydrated !== null) {
          var n5 = e5.retryLane;
          e5.retryLane = n5 !== 0 && n5 < t5 ? n5 : t5;
        }
      }
      function Xp(e5, t5) {
        Yp(e5, t5), (e5 = e5.alternate) && Yp(e5, t5);
      }
      function Zp(e5) {
        if (e5.tag === 13 || e5.tag === 31) {
          var t5 = wr(e5, 67108864);
          t5 !== null && eu(t5, e5, 67108864), Xp(e5, 67108864);
        }
      }
      function Qp(e5) {
        if (e5.tag === 13 || e5.tag === 31) {
          var t5 = Zl(e5);
          t5 = j2(t5);
          var n5 = wr(e5, t5);
          n5 !== null && eu(n5, e5, t5), Xp(e5, t5);
        }
      }
      function $p() {
        return ph;
      }
      function em(e5, t5, n5, r5) {
        var i5 = V.T;
        V.T = null;
        var a5 = Km.p;
        try {
          Km.p = zh, nm(e5, t5, n5, r5);
        } finally {
          Km.p = a5, V.T = i5;
        }
      }
      function tm(e5, t5, n5, r5) {
        var i5 = V.T;
        V.T = null;
        var a5 = Km.p;
        try {
          Km.p = Bh, nm(e5, t5, n5, r5);
        } finally {
          Km.p = a5, V.T = i5;
        }
      }
      function nm(e5, t5, n5, r5) {
        if (gb) {
          var i5 = rm(r5);
          if (i5 === null) hd(e5, t5, r5, _b, n5), om(e5, r5);
          else if (cm(i5, e5, t5, n5, r5)) r5.stopPropagation();
          else if (om(e5, r5), t5 & 4 && -1 < Tb.indexOf(e5)) {
            for (; i5 !== null; ) {
              var a5 = F2(i5);
              if (a5 !== null) switch (a5.tag) {
                case 3:
                  if (a5 = a5.stateNode, a5.current.memoizedState.isDehydrated) {
                    var o5 = Ge2(a5.pendingLanes);
                    if (o5 !== 0) {
                      var s5 = a5;
                      for (s5.pendingLanes |= 2, s5.entangledLanes |= 2; o5; ) {
                        var c5 = 1 << 31 - Nh(o5);
                        s5.entanglements[1] |= c5, o5 &= ~c5;
                      }
                      Qu(a5), (f4 & (r4 | i4)) === n4 && (H4 = bh() + U4, $u(0, false));
                    }
                  }
                  break;
                case 31:
                case 13:
                  s5 = wr(a5, 2), s5 !== null && eu(s5, a5, 2), au(), Xp(a5, 2);
              }
              if (a5 = rm(r5), a5 === null && hd(e5, t5, r5, _b, n5), a5 === i5) break;
              i5 = a5;
            }
            i5 !== null && r5.stopPropagation();
          } else hd(e5, t5, r5, null, n5);
        }
      }
      function rm(e5) {
        return e5 = hn(e5), im(e5);
      }
      function im(e5) {
        if (_b = null, e5 = rt2(e5), e5 !== null) {
          var t5 = ee2(e5);
          if (t5 === null) e5 = null;
          else {
            var n5 = t5.tag;
            if (n5 === 13) {
              if (e5 = te2(t5), e5 !== null) return e5;
              e5 = null;
            } else if (n5 === 31) {
              if (e5 = ne2(t5), e5 !== null) return e5;
              e5 = null;
            } else if (n5 === 3) {
              if (t5.stateNode.current.memoizedState.isDehydrated) return t5.tag === 3 ? t5.stateNode.containerInfo : null;
              e5 = null;
            } else t5 !== e5 && (e5 = null);
          }
        }
        return _b = e5, null;
      }
      function am(e5) {
        switch (e5) {
          case `beforetoggle`:
          case `cancel`:
          case `click`:
          case `close`:
          case `contextmenu`:
          case `copy`:
          case `cut`:
          case `auxclick`:
          case `dblclick`:
          case `dragend`:
          case `dragstart`:
          case `drop`:
          case `focusin`:
          case `focusout`:
          case `input`:
          case `invalid`:
          case `keydown`:
          case `keypress`:
          case `keyup`:
          case `mousedown`:
          case `mouseup`:
          case `paste`:
          case `pause`:
          case `play`:
          case `pointercancel`:
          case `pointerdown`:
          case `pointerup`:
          case `ratechange`:
          case `reset`:
          case `seeked`:
          case `submit`:
          case `toggle`:
          case `touchcancel`:
          case `touchend`:
          case `touchstart`:
          case `volumechange`:
          case `change`:
          case `selectionchange`:
          case `textInput`:
          case `compositionstart`:
          case `compositionend`:
          case `compositionupdate`:
          case `beforeblur`:
          case `afterblur`:
          case `beforeinput`:
          case `blur`:
          case `fullscreenchange`:
          case `fullscreenerror`:
          case `focus`:
          case `hashchange`:
          case `popstate`:
          case `select`:
          case `selectstart`:
            return zh;
          case `drag`:
          case `dragenter`:
          case `dragexit`:
          case `dragleave`:
          case `dragover`:
          case `mousemove`:
          case `mouseout`:
          case `mouseover`:
          case `pointermove`:
          case `pointerout`:
          case `pointerover`:
          case `resize`:
          case `scroll`:
          case `touchmove`:
          case `wheel`:
          case `mouseenter`:
          case `mouseleave`:
          case `pointerenter`:
          case `pointerleave`:
            return Bh;
          case `message`:
            switch (xh()) {
              case Sh:
                return zh;
              case Ch:
                return Bh;
              case wh:
              case Th:
                return Vh;
              case Eh:
                return Hh;
              default:
                return Vh;
            }
          default:
            return Vh;
        }
      }
      function om(e5, t5) {
        switch (e5) {
          case `focusin`:
          case `focusout`:
            yb = null;
            break;
          case `dragenter`:
          case `dragleave`:
            bb = null;
            break;
          case `mouseover`:
          case `mouseout`:
            xb = null;
            break;
          case `pointerover`:
          case `pointerout`:
            Sb.delete(t5.pointerId);
            break;
          case `gotpointercapture`:
          case `lostpointercapture`:
            Cb.delete(t5.pointerId);
        }
      }
      function sm(e5, t5, n5, r5, i5, a5) {
        return e5 === null || e5.nativeEvent !== a5 ? (e5 = { blockedOn: t5, domEventName: n5, eventSystemFlags: r5, nativeEvent: a5, targetContainers: [i5] }, t5 !== null && (t5 = F2(t5), t5 !== null && Zp(t5)), e5) : (e5.eventSystemFlags |= r5, t5 = e5.targetContainers, i5 !== null && t5.indexOf(i5) === -1 && t5.push(i5), e5);
      }
      function cm(e5, t5, n5, r5, i5) {
        switch (t5) {
          case `focusin`:
            return yb = sm(yb, e5, t5, n5, r5, i5), true;
          case `dragenter`:
            return bb = sm(bb, e5, t5, n5, r5, i5), true;
          case `mouseover`:
            return xb = sm(xb, e5, t5, n5, r5, i5), true;
          case `pointerover`:
            var a5 = i5.pointerId;
            return Sb.set(a5, sm(Sb.get(a5) || null, e5, t5, n5, r5, i5)), true;
          case `gotpointercapture`:
            return a5 = i5.pointerId, Cb.set(a5, sm(Cb.get(a5) || null, e5, t5, n5, r5, i5)), true;
        }
        return false;
      }
      function lm(e5) {
        var t5 = rt2(e5.target);
        if (t5 !== null) {
          var n5 = ee2(t5);
          if (n5 !== null) {
            if (t5 = n5.tag, t5 === 13) {
              if (t5 = te2(n5), t5 !== null) {
                e5.blockedOn = t5, nt2(e5.priority, function() {
                  Qp(n5);
                });
                return;
              }
            } else if (t5 === 31) {
              if (t5 = ne2(n5), t5 !== null) {
                e5.blockedOn = t5, nt2(e5.priority, function() {
                  Qp(n5);
                });
                return;
              }
            } else if (t5 === 3 && n5.stateNode.current.memoizedState.isDehydrated) {
              e5.blockedOn = n5.tag === 3 ? n5.stateNode.containerInfo : null;
              return;
            }
          }
        }
        e5.blockedOn = null;
      }
      function um(e5) {
        if (e5.blockedOn !== null) return false;
        for (var t5 = e5.targetContainers; 0 < t5.length; ) {
          var n5 = rm(e5.nativeEvent);
          if (n5 === null) {
            n5 = e5.nativeEvent;
            var r5 = new n5.constructor(n5.type, n5), i5 = r5;
            Xg !== null && console.error(`Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue.`), Xg = i5, n5.target.dispatchEvent(r5), Xg === null && console.error(`Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue.`), Xg = null;
          } else return t5 = F2(n5), t5 !== null && Zp(t5), e5.blockedOn = n5, false;
          t5.shift();
        }
        return true;
      }
      function dm(e5, t5, n5) {
        um(e5) && n5.delete(t5);
      }
      function fm() {
        vb = false, yb !== null && um(yb) && (yb = null), bb !== null && um(bb) && (bb = null), xb !== null && um(xb) && (xb = null), Sb.forEach(dm), Cb.forEach(dm);
      }
      function pm(e5, t5) {
        e5.blockedOn === t5 && (e5.blockedOn = null, vb || (vb = true, bm.unstable_scheduleCallback(bm.unstable_NormalPriority, fm)));
      }
      function mm(e5) {
        Eb !== e5 && (Eb = e5, bm.unstable_scheduleCallback(bm.unstable_NormalPriority, function() {
          Eb === e5 && (Eb = null);
          for (var t5 = 0; t5 < e5.length; t5 += 3) {
            var n5 = e5[t5], r5 = e5[t5 + 1], i5 = e5[t5 + 2];
            if (typeof r5 != `function`) {
              if (im(r5 || n5) === null) continue;
              break;
            }
            var a5 = F2(n5);
            a5 !== null && (e5.splice(t5, 3), t5 -= 3, n5 = { pending: true, data: i5, method: n5.method, action: r5 }, Object.freeze(n5), Qo(a5, n5, r5, i5));
          }
        }));
      }
      function hm(e5) {
        function t5(t7) {
          return pm(t7, e5);
        }
        yb !== null && pm(yb, e5), bb !== null && pm(bb, e5), xb !== null && pm(xb, e5), Sb.forEach(t5), Cb.forEach(t5);
        for (var n5 = 0; n5 < wb.length; n5++) {
          var r5 = wb[n5];
          r5.blockedOn === e5 && (r5.blockedOn = null);
        }
        for (; 0 < wb.length && (n5 = wb[0], n5.blockedOn === null); ) lm(n5), n5.blockedOn === null && wb.shift();
        if (n5 = (e5.ownerDocument || e5).$$reactFormReplay, n5 != null) for (r5 = 0; r5 < n5.length; r5 += 3) {
          var i5 = n5[r5], a5 = n5[r5 + 1], o5 = i5[Gh] || null;
          if (typeof a5 == `function`) o5 || mm(n5);
          else if (o5) {
            var s5 = null;
            if (a5 && a5.hasAttribute(`formAction`)) {
              if (i5 = a5, o5 = a5[Gh] || null) s5 = o5.formAction;
              else if (im(i5) !== null) continue;
            } else s5 = o5.action;
            typeof s5 == `function` ? n5[r5 + 1] = s5 : (n5.splice(r5, 3), r5 -= 3), mm(n5);
          }
        }
      }
      function gm() {
        function e5(e7) {
          e7.canIntercept && e7.info === `react-transition` && e7.intercept({ handler: function() {
            return new Promise(function(e8) {
              return i5 = e8;
            });
          }, focusReset: `manual`, scroll: `manual` });
        }
        function t5() {
          i5 !== null && (i5(), i5 = null), r5 || setTimeout(n5, 20);
        }
        function n5() {
          if (!r5 && !navigation.transition) {
            var e7 = navigation.currentEntry;
            e7 && e7.url != null && navigation.navigate(e7.url, { state: e7.getState(), info: `react-transition`, history: `replace` });
          }
        }
        if (typeof navigation == `object`) {
          var r5 = false, i5 = null;
          return navigation.addEventListener(`navigate`, e5), navigation.addEventListener(`navigatesuccess`, t5), navigation.addEventListener(`navigateerror`, t5), setTimeout(n5, 100), function() {
            r5 = true, navigation.removeEventListener(`navigate`, e5), navigation.removeEventListener(`navigatesuccess`, t5), navigation.removeEventListener(`navigateerror`, t5), i5 !== null && (i5(), i5 = null);
          };
        }
      }
      function _m(e5) {
        this._internalRoot = e5;
      }
      function vm(e5) {
        this._internalRoot = e5;
      }
      function ym(e5) {
        e5[Kh] && (e5._reactRootContainer ? console.error(`You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported.`) : console.error(`You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it.`));
      }
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == `function` && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
      var bm = u(), xm = f(), Sm = m(), Cm = null, wm = null, B = Object.assign, Tm = Symbol.for(`react.element`), Em = Symbol.for(`react.transitional.element`), Dm = Symbol.for(`react.portal`), Om = Symbol.for(`react.fragment`), km = Symbol.for(`react.strict_mode`), Am = Symbol.for(`react.profiler`), jm = Symbol.for(`react.consumer`), Mm = Symbol.for(`react.context`), Nm = Symbol.for(`react.forward_ref`), Pm = Symbol.for(`react.suspense`), Fm = Symbol.for(`react.suspense_list`), Im = Symbol.for(`react.memo`), Lm = Symbol.for(`react.lazy`), Rm = Symbol.for(`react.activity`), zm = Symbol.for(`react.legacy_hidden`), Bm = Symbol.for(`react.memo_cache_sentinel`), Vm = Symbol.for(`react.view_transition`), Hm = Symbol.for(`react.recoverable`), Um = Symbol.iterator, Wm = Symbol.for(`react.client.reference`), Gm = Array.isArray, V = xm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Km = Sm.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, qm = Object.freeze({ pending: false, data: null, method: null, action: null }), Jm = [], Ym = [], Xm = -1, Zm = ye2(null), Qm = ye2(null), $m = ye2(null), eh = ye2(null), th = 0, nh, rh, ih, ah, oh, sh, ch;
      De2.__reactDisabledLog = true;
      var lh, uh, dh = false, fh = new (typeof WeakMap == `function` ? WeakMap : Map)(), ph = null, mh = false, hh = Object.prototype.hasOwnProperty, gh = bm.unstable_scheduleCallback, _h = bm.unstable_cancelCallback, vh = bm.unstable_shouldYield, yh = bm.unstable_requestPaint, bh = bm.unstable_now, xh = bm.unstable_getCurrentPriorityLevel, Sh = bm.unstable_ImmediatePriority, Ch = bm.unstable_UserBlockingPriority, wh = bm.unstable_NormalPriority, Th = bm.unstable_LowPriority, Eh = bm.unstable_IdlePriority, Dh = bm.log, Oh = bm.unstable_setDisableYieldValue, kh = null, Ah = null, jh = false, Mh = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`, Nh = Math.clz32 ? Math.clz32 : We2, Ph = Math.log, Fh = Math.LN2, Ih = 256, Lh = 262144, Rh = 4194304, zh = 2, Bh = 8, Vh = 32, Hh = 268435456, Uh = Math.random().toString(36).slice(2), Wh = `__reactFiber$` + Uh, Gh = `__reactProps$` + Uh, Kh = `__reactContainer$` + Uh, qh = `__reactEvents$` + Uh, Jh = `__reactListeners$` + Uh, Yh = `__reactHandles$` + Uh, Xh = `__reactResources$` + Uh, Zh = `__reactMarker$` + Uh, Qh = `__reactLoad$` + Uh, $h = /* @__PURE__ */ new Set(), eg = {}, tg = {}, ng = { button: true, checkbox: true, image: true, hidden: true, radio: true, reset: true, submit: true }, rg = RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`), ig = {}, ag = {}, og = false, sg = /[\n"\\]/g, cg = false, lg = false, ug = false, dg = false, fg = false, pg = false, mg = [`value`, `defaultValue`], hg = false, gg = /["'&<>\n\t]|^\s|\s$/, _g = `address applet area article aside base basefont bgsound blockquote body br button caption center col colgroup dd details dir div dl dt embed fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hgroup hr html iframe img input isindex li link listing main marquee menu menuitem meta nav noembed noframes noscript object ol p param plaintext pre script section select source style summary table tbody td template textarea tfoot th thead title tr track ul wbr xmp`.split(` `), vg = `applet caption html table td th marquee object select template foreignObject desc title`.split(` `), yg = vg.concat([`button`]), bg = `dd dt li option optgroup p rp rt`.split(` `), xg = { current: null, formTag: null, aTagInScope: null, buttonTagInScope: null, nobrTagInScope: null, pTagInButtonScope: null, listItemTagAutoclosing: null, dlItemTagAutoclosing: null, containerTagInScope: null, implicitRootScope: false }, Sg = {}, Cg = { animation: `animationDelay animationDirection animationDuration animationFillMode animationIterationCount animationName animationPlayState animationTimingFunction`.split(` `), background: `backgroundAttachment backgroundClip backgroundColor backgroundImage backgroundOrigin backgroundPositionX backgroundPositionY backgroundRepeat backgroundSize`.split(` `), backgroundPosition: [`backgroundPositionX`, `backgroundPositionY`], border: `borderBottomColor borderBottomStyle borderBottomWidth borderImageOutset borderImageRepeat borderImageSlice borderImageSource borderImageWidth borderLeftColor borderLeftStyle borderLeftWidth borderRightColor borderRightStyle borderRightWidth borderTopColor borderTopStyle borderTopWidth`.split(` `), borderBlock: `borderBlockEndColor borderBlockEndStyle borderBlockEndWidth borderBlockStartColor borderBlockStartStyle borderBlockStartWidth`.split(` `), borderBlockColor: [`borderBlockEndColor`, `borderBlockStartColor`], borderBlockEnd: [`borderBlockEndColor`, `borderBlockEndStyle`, `borderBlockEndWidth`], borderBlockStart: [`borderBlockStartColor`, `borderBlockStartStyle`, `borderBlockStartWidth`], borderBlockStyle: [`borderBlockEndStyle`, `borderBlockStartStyle`], borderBlockWidth: [`borderBlockEndWidth`, `borderBlockStartWidth`], borderBottom: [`borderBottomColor`, `borderBottomStyle`, `borderBottomWidth`], borderColor: [`borderBottomColor`, `borderLeftColor`, `borderRightColor`, `borderTopColor`], borderImage: [`borderImageOutset`, `borderImageRepeat`, `borderImageSlice`, `borderImageSource`, `borderImageWidth`], borderInline: `borderInlineEndColor borderInlineEndStyle borderInlineEndWidth borderInlineStartColor borderInlineStartStyle borderInlineStartWidth`.split(` `), borderInlineColor: [`borderInlineEndColor`, `borderInlineStartColor`], borderInlineEnd: [`borderInlineEndColor`, `borderInlineEndStyle`, `borderInlineEndWidth`], borderInlineStart: [`borderInlineStartColor`, `borderInlineStartStyle`, `borderInlineStartWidth`], borderInlineStyle: [`borderInlineEndStyle`, `borderInlineStartStyle`], borderInlineWidth: [`borderInlineEndWidth`, `borderInlineStartWidth`], borderLeft: [`borderLeftColor`, `borderLeftStyle`, `borderLeftWidth`], borderRadius: [`borderBottomLeftRadius`, `borderBottomRightRadius`, `borderTopLeftRadius`, `borderTopRightRadius`], borderRight: [`borderRightColor`, `borderRightStyle`, `borderRightWidth`], borderStyle: [`borderBottomStyle`, `borderLeftStyle`, `borderRightStyle`, `borderTopStyle`], borderTop: [`borderTopColor`, `borderTopStyle`, `borderTopWidth`], borderWidth: [`borderBottomWidth`, `borderLeftWidth`, `borderRightWidth`, `borderTopWidth`], colorAdjust: [`printColorAdjust`], columnRule: [`columnRuleColor`, `columnRuleStyle`, `columnRuleWidth`], columns: [`columnCount`, `columnWidth`], containIntrinsicSize: [`containIntrinsicHeight`, `containIntrinsicWidth`], container: [`containerName`, `containerType`], flex: [`flexBasis`, `flexGrow`, `flexShrink`], flexFlow: [`flexDirection`, `flexWrap`], font: `fontFamily fontFeatureSettings fontKerning fontLanguageOverride fontSize fontSizeAdjust fontStretch fontStyle fontVariant fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition fontWeight lineHeight`.split(` `), fontSynthesis: [`fontSynthesisPosition`, `fontSynthesisSmallCaps`, `fontSynthesisStyle`, `fontSynthesisWeight`], fontVariant: `fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition`.split(` `), gap: [`columnGap`, `rowGap`], grid: `gridAutoColumns gridAutoFlow gridAutoRows gridTemplateAreas gridTemplateColumns gridTemplateRows`.split(` `), gridArea: [`gridColumnEnd`, `gridColumnStart`, `gridRowEnd`, `gridRowStart`], gridColumn: [`gridColumnEnd`, `gridColumnStart`], gridColumnGap: [`columnGap`], gridGap: [`columnGap`, `rowGap`], gridRow: [`gridRowEnd`, `gridRowStart`], gridRowGap: [`rowGap`], gridTemplate: [`gridTemplateAreas`, `gridTemplateColumns`, `gridTemplateRows`], inset: [`bottom`, `left`, `right`, `top`], insetBlock: [`insetBlockEnd`, `insetBlockStart`], insetInline: [`insetInlineEnd`, `insetInlineStart`], listStyle: [`listStyleImage`, `listStylePosition`, `listStyleType`], margin: [`marginBottom`, `marginLeft`, `marginRight`, `marginTop`], marginBlock: [`marginBlockEnd`, `marginBlockStart`], marginInline: [`marginInlineEnd`, `marginInlineStart`], marker: [`markerEnd`, `markerMid`, `markerStart`], mask: `maskClip maskComposite maskImage maskMode maskOrigin maskPositionX maskPositionY maskRepeat maskSize`.split(` `), maskPosition: [`maskPositionX`, `maskPositionY`], offset: [`offsetAnchor`, `offsetDistance`, `offsetPath`, `offsetPosition`, `offsetRotate`], outline: [`outlineColor`, `outlineStyle`, `outlineWidth`], overflow: [`overflowX`, `overflowY`], overscrollBehavior: [`overscrollBehaviorX`, `overscrollBehaviorY`], padding: [`paddingBottom`, `paddingLeft`, `paddingRight`, `paddingTop`], paddingBlock: [`paddingBlockEnd`, `paddingBlockStart`], paddingInline: [`paddingInlineEnd`, `paddingInlineStart`], pageBreakAfter: [`breakAfter`], pageBreakBefore: [`breakBefore`], pageBreakInside: [`breakInside`], placeContent: [`alignContent`, `justifyContent`], placeItems: [`alignItems`, `justifyItems`], placeSelf: [`alignSelf`, `justifySelf`], scrollMargin: [`scrollMarginBottom`, `scrollMarginLeft`, `scrollMarginRight`, `scrollMarginTop`], scrollMarginBlock: [`scrollMarginBlockEnd`, `scrollMarginBlockStart`], scrollMarginInline: [`scrollMarginInlineEnd`, `scrollMarginInlineStart`], scrollPadding: [`scrollPaddingBottom`, `scrollPaddingLeft`, `scrollPaddingRight`, `scrollPaddingTop`], scrollPaddingBlock: [`scrollPaddingBlockEnd`, `scrollPaddingBlockStart`], scrollPaddingInline: [`scrollPaddingInlineEnd`, `scrollPaddingInlineStart`], textDecoration: [`textDecorationColor`, `textDecorationLine`, `textDecorationStyle`, `textDecorationThickness`], textEmphasis: [`textEmphasisColor`, `textEmphasisStyle`], textWrap: [`textWrapMode`, `textWrapStyle`], transition: [`transitionBehavior`, `transitionDelay`, `transitionDuration`, `transitionProperty`, `transitionTimingFunction`], verticalAlign: [`alignmentBaseline`, `baselineShift`, `baselineSource`], whiteSpace: [`textWrapMode`, `whiteSpaceCollapse`], wordWrap: [`overflowWrap`] }, wg = /([A-Z])/g, Tg = /^ms-/, Eg = /^(?:webkit|moz|o)[A-Z]/, Dg = /^-ms-/, Og = /-(.)/g, kg = /;\s*$/, Ag = {}, jg = {}, Mg = false, Ng = false, Pg = new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `)), Fg = `http://www.w3.org/1998/Math/MathML`, Ig = `http://www.w3.org/2000/svg`, Lg = /* @__PURE__ */ new Map([[`acceptCharset`, `accept-charset`], [`htmlFor`, `for`], [`httpEquiv`, `http-equiv`], [`crossOrigin`, `crossorigin`], [`accentHeight`, `accent-height`], [`alignmentBaseline`, `alignment-baseline`], [`arabicForm`, `arabic-form`], [`baselineShift`, `baseline-shift`], [`capHeight`, `cap-height`], [`clipPath`, `clip-path`], [`clipRule`, `clip-rule`], [`colorInterpolation`, `color-interpolation`], [`colorInterpolationFilters`, `color-interpolation-filters`], [`colorProfile`, `color-profile`], [`colorRendering`, `color-rendering`], [`dominantBaseline`, `dominant-baseline`], [`enableBackground`, `enable-background`], [`fillOpacity`, `fill-opacity`], [`fillRule`, `fill-rule`], [`floodColor`, `flood-color`], [`floodOpacity`, `flood-opacity`], [`fontFamily`, `font-family`], [`fontSize`, `font-size`], [`fontSizeAdjust`, `font-size-adjust`], [`fontStretch`, `font-stretch`], [`fontStyle`, `font-style`], [`fontVariant`, `font-variant`], [`fontWeight`, `font-weight`], [`glyphName`, `glyph-name`], [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`], [`glyphOrientationVertical`, `glyph-orientation-vertical`], [`horizAdvX`, `horiz-adv-x`], [`horizOriginX`, `horiz-origin-x`], [`imageRendering`, `image-rendering`], [`letterSpacing`, `letter-spacing`], [`lightingColor`, `lighting-color`], [`markerEnd`, `marker-end`], [`markerMid`, `marker-mid`], [`markerStart`, `marker-start`], [`maskType`, `mask-type`], [`overlinePosition`, `overline-position`], [`overlineThickness`, `overline-thickness`], [`paintOrder`, `paint-order`], [`panose-1`, `panose-1`], [`pointerEvents`, `pointer-events`], [`renderingIntent`, `rendering-intent`], [`shapeRendering`, `shape-rendering`], [`stopColor`, `stop-color`], [`stopOpacity`, `stop-opacity`], [`strikethroughPosition`, `strikethrough-position`], [`strikethroughThickness`, `strikethrough-thickness`], [`strokeDasharray`, `stroke-dasharray`], [`strokeDashoffset`, `stroke-dashoffset`], [`strokeLinecap`, `stroke-linecap`], [`strokeLinejoin`, `stroke-linejoin`], [`strokeMiterlimit`, `stroke-miterlimit`], [`strokeOpacity`, `stroke-opacity`], [`strokeWidth`, `stroke-width`], [`textAnchor`, `text-anchor`], [`textDecoration`, `text-decoration`], [`textRendering`, `text-rendering`], [`transformOrigin`, `transform-origin`], [`underlinePosition`, `underline-position`], [`underlineThickness`, `underline-thickness`], [`unicodeBidi`, `unicode-bidi`], [`unicodeRange`, `unicode-range`], [`unitsPerEm`, `units-per-em`], [`vAlphabetic`, `v-alphabetic`], [`vHanging`, `v-hanging`], [`vIdeographic`, `v-ideographic`], [`vMathematical`, `v-mathematical`], [`vectorEffect`, `vector-effect`], [`vertAdvY`, `vert-adv-y`], [`vertOriginX`, `vert-origin-x`], [`vertOriginY`, `vert-origin-y`], [`wordSpacing`, `word-spacing`], [`writingMode`, `writing-mode`], [`xmlnsXlink`, `xmlns:xlink`], [`xHeight`, `x-height`]]), Rg = { accept: `accept`, acceptcharset: `acceptCharset`, "accept-charset": `acceptCharset`, accesskey: `accessKey`, action: `action`, allowfullscreen: `allowFullScreen`, alt: `alt`, as: `as`, async: `async`, autocapitalize: `autoCapitalize`, autocomplete: `autoComplete`, autocorrect: `autoCorrect`, autofocus: `autoFocus`, autoplay: `autoPlay`, autosave: `autoSave`, capture: `capture`, cellpadding: `cellPadding`, cellspacing: `cellSpacing`, challenge: `challenge`, charset: `charSet`, checked: `checked`, children: `children`, cite: `cite`, class: `className`, classid: `classID`, classname: `className`, cols: `cols`, colspan: `colSpan`, content: `content`, contenteditable: `contentEditable`, contextmenu: `contextMenu`, controls: `controls`, controlslist: `controlsList`, coords: `coords`, credentialless: `credentialless`, crossorigin: `crossOrigin`, dangerouslysetinnerhtml: `dangerouslySetInnerHTML`, data: `data`, datetime: `dateTime`, default: `default`, defaultchecked: `defaultChecked`, defaultvalue: `defaultValue`, defer: `defer`, dir: `dir`, disabled: `disabled`, disablepictureinpicture: `disablePictureInPicture`, disableremoteplayback: `disableRemotePlayback`, download: `download`, draggable: `draggable`, enctype: `encType`, enterkeyhint: `enterKeyHint`, fetchpriority: `fetchPriority`, for: `htmlFor`, form: `form`, formmethod: `formMethod`, formaction: `formAction`, formenctype: `formEncType`, formnovalidate: `formNoValidate`, formtarget: `formTarget`, frameborder: `frameBorder`, headers: `headers`, height: `height`, hidden: `hidden`, high: `high`, href: `href`, hreflang: `hrefLang`, htmlfor: `htmlFor`, httpequiv: `httpEquiv`, "http-equiv": `httpEquiv`, icon: `icon`, id: `id`, imagesizes: `imageSizes`, imagesrcset: `imageSrcSet`, inert: `inert`, innerhtml: `innerHTML`, inputmode: `inputMode`, integrity: `integrity`, is: `is`, itemid: `itemID`, itemprop: `itemProp`, itemref: `itemRef`, itemscope: `itemScope`, itemtype: `itemType`, keyparams: `keyParams`, keytype: `keyType`, kind: `kind`, label: `label`, lang: `lang`, list: `list`, loop: `loop`, low: `low`, manifest: `manifest`, marginwidth: `marginWidth`, marginheight: `marginHeight`, max: `max`, maxlength: `maxLength`, media: `media`, mediagroup: `mediaGroup`, method: `method`, min: `min`, minlength: `minLength`, multiple: `multiple`, muted: `muted`, name: `name`, nomodule: `noModule`, nonce: `nonce`, novalidate: `noValidate`, open: `open`, optimum: `optimum`, pattern: `pattern`, placeholder: `placeholder`, playsinline: `playsInline`, poster: `poster`, preload: `preload`, profile: `profile`, radiogroup: `radioGroup`, readonly: `readOnly`, referrerpolicy: `referrerPolicy`, rel: `rel`, required: `required`, reversed: `reversed`, role: `role`, rows: `rows`, rowspan: `rowSpan`, sandbox: `sandbox`, scope: `scope`, scoped: `scoped`, scrolling: `scrolling`, seamless: `seamless`, selected: `selected`, shape: `shape`, size: `size`, sizes: `sizes`, span: `span`, spellcheck: `spellCheck`, src: `src`, srcdoc: `srcDoc`, srclang: `srcLang`, srcset: `srcSet`, start: `start`, step: `step`, style: `style`, summary: `summary`, tabindex: `tabIndex`, target: `target`, title: `title`, type: `type`, usemap: `useMap`, value: `value`, width: `width`, wmode: `wmode`, wrap: `wrap`, about: `about`, accentheight: `accentHeight`, "accent-height": `accentHeight`, accumulate: `accumulate`, additive: `additive`, alignmentbaseline: `alignmentBaseline`, "alignment-baseline": `alignmentBaseline`, allowreorder: `allowReorder`, alphabetic: `alphabetic`, amplitude: `amplitude`, arabicform: `arabicForm`, "arabic-form": `arabicForm`, ascent: `ascent`, attributename: `attributeName`, attributetype: `attributeType`, autoreverse: `autoReverse`, azimuth: `azimuth`, basefrequency: `baseFrequency`, baselineshift: `baselineShift`, "baseline-shift": `baselineShift`, baseprofile: `baseProfile`, bbox: `bbox`, begin: `begin`, bias: `bias`, by: `by`, calcmode: `calcMode`, capheight: `capHeight`, "cap-height": `capHeight`, clip: `clip`, clippath: `clipPath`, "clip-path": `clipPath`, clippathunits: `clipPathUnits`, cliprule: `clipRule`, "clip-rule": `clipRule`, color: `color`, colorinterpolation: `colorInterpolation`, "color-interpolation": `colorInterpolation`, colorinterpolationfilters: `colorInterpolationFilters`, "color-interpolation-filters": `colorInterpolationFilters`, colorprofile: `colorProfile`, "color-profile": `colorProfile`, colorrendering: `colorRendering`, "color-rendering": `colorRendering`, contentscripttype: `contentScriptType`, contentstyletype: `contentStyleType`, cursor: `cursor`, cx: `cx`, cy: `cy`, d: `d`, datatype: `datatype`, decelerate: `decelerate`, descent: `descent`, diffuseconstant: `diffuseConstant`, direction: `direction`, display: `display`, divisor: `divisor`, dominantbaseline: `dominantBaseline`, "dominant-baseline": `dominantBaseline`, dur: `dur`, dx: `dx`, dy: `dy`, edgemode: `edgeMode`, elevation: `elevation`, enablebackground: `enableBackground`, "enable-background": `enableBackground`, end: `end`, exponent: `exponent`, externalresourcesrequired: `externalResourcesRequired`, fill: `fill`, fillopacity: `fillOpacity`, "fill-opacity": `fillOpacity`, fillrule: `fillRule`, "fill-rule": `fillRule`, filter: `filter`, filterres: `filterRes`, filterunits: `filterUnits`, floodopacity: `floodOpacity`, "flood-opacity": `floodOpacity`, floodcolor: `floodColor`, "flood-color": `floodColor`, focusable: `focusable`, fontfamily: `fontFamily`, "font-family": `fontFamily`, fontsize: `fontSize`, "font-size": `fontSize`, fontsizeadjust: `fontSizeAdjust`, "font-size-adjust": `fontSizeAdjust`, fontstretch: `fontStretch`, "font-stretch": `fontStretch`, fontstyle: `fontStyle`, "font-style": `fontStyle`, fontvariant: `fontVariant`, "font-variant": `fontVariant`, fontweight: `fontWeight`, "font-weight": `fontWeight`, format: `format`, from: `from`, fx: `fx`, fy: `fy`, g1: `g1`, g2: `g2`, glyphname: `glyphName`, "glyph-name": `glyphName`, glyphorientationhorizontal: `glyphOrientationHorizontal`, "glyph-orientation-horizontal": `glyphOrientationHorizontal`, glyphorientationvertical: `glyphOrientationVertical`, "glyph-orientation-vertical": `glyphOrientationVertical`, glyphref: `glyphRef`, gradienttransform: `gradientTransform`, gradientunits: `gradientUnits`, hanging: `hanging`, horizadvx: `horizAdvX`, "horiz-adv-x": `horizAdvX`, horizoriginx: `horizOriginX`, "horiz-origin-x": `horizOriginX`, ideographic: `ideographic`, imagerendering: `imageRendering`, "image-rendering": `imageRendering`, in2: `in2`, in: `in`, inlist: `inlist`, intercept: `intercept`, k1: `k1`, k2: `k2`, k3: `k3`, k4: `k4`, k: `k`, kernelmatrix: `kernelMatrix`, kernelunitlength: `kernelUnitLength`, kerning: `kerning`, keypoints: `keyPoints`, keysplines: `keySplines`, keytimes: `keyTimes`, lengthadjust: `lengthAdjust`, letterspacing: `letterSpacing`, "letter-spacing": `letterSpacing`, lightingcolor: `lightingColor`, "lighting-color": `lightingColor`, limitingconeangle: `limitingConeAngle`, local: `local`, markerend: `markerEnd`, "marker-end": `markerEnd`, markerheight: `markerHeight`, markermid: `markerMid`, "marker-mid": `markerMid`, markerstart: `markerStart`, "marker-start": `markerStart`, markerunits: `markerUnits`, markerwidth: `markerWidth`, mask: `mask`, maskcontentunits: `maskContentUnits`, masktype: `maskType`, maskunits: `maskUnits`, mathematical: `mathematical`, mode: `mode`, numoctaves: `numOctaves`, offset: `offset`, opacity: `opacity`, operator: `operator`, order: `order`, orient: `orient`, orientation: `orientation`, origin: `origin`, overflow: `overflow`, overlineposition: `overlinePosition`, "overline-position": `overlinePosition`, overlinethickness: `overlineThickness`, "overline-thickness": `overlineThickness`, paintorder: `paintOrder`, "paint-order": `paintOrder`, panose1: `panose1`, "panose-1": `panose1`, pathlength: `pathLength`, patterncontentunits: `patternContentUnits`, patterntransform: `patternTransform`, patternunits: `patternUnits`, pointerevents: `pointerEvents`, "pointer-events": `pointerEvents`, points: `points`, pointsatx: `pointsAtX`, pointsaty: `pointsAtY`, pointsatz: `pointsAtZ`, popover: `popover`, popovertarget: `popoverTarget`, popovertargetaction: `popoverTargetAction`, prefix: `prefix`, preservealpha: `preserveAlpha`, preserveaspectratio: `preserveAspectRatio`, primitiveunits: `primitiveUnits`, property: `property`, r: `r`, radius: `radius`, refx: `refX`, refy: `refY`, renderingintent: `renderingIntent`, "rendering-intent": `renderingIntent`, repeatcount: `repeatCount`, repeatdur: `repeatDur`, requiredextensions: `requiredExtensions`, requiredfeatures: `requiredFeatures`, resource: `resource`, restart: `restart`, result: `result`, results: `results`, rotate: `rotate`, rx: `rx`, ry: `ry`, scale: `scale`, security: `security`, seed: `seed`, shaperendering: `shapeRendering`, "shape-rendering": `shapeRendering`, slope: `slope`, spacing: `spacing`, specularconstant: `specularConstant`, specularexponent: `specularExponent`, speed: `speed`, spreadmethod: `spreadMethod`, startoffset: `startOffset`, stddeviation: `stdDeviation`, stemh: `stemh`, stemv: `stemv`, stitchtiles: `stitchTiles`, stopcolor: `stopColor`, "stop-color": `stopColor`, stopopacity: `stopOpacity`, "stop-opacity": `stopOpacity`, strikethroughposition: `strikethroughPosition`, "strikethrough-position": `strikethroughPosition`, strikethroughthickness: `strikethroughThickness`, "strikethrough-thickness": `strikethroughThickness`, string: `string`, stroke: `stroke`, strokedasharray: `strokeDasharray`, "stroke-dasharray": `strokeDasharray`, strokedashoffset: `strokeDashoffset`, "stroke-dashoffset": `strokeDashoffset`, strokelinecap: `strokeLinecap`, "stroke-linecap": `strokeLinecap`, strokelinejoin: `strokeLinejoin`, "stroke-linejoin": `strokeLinejoin`, strokemiterlimit: `strokeMiterlimit`, "stroke-miterlimit": `strokeMiterlimit`, strokewidth: `strokeWidth`, "stroke-width": `strokeWidth`, strokeopacity: `strokeOpacity`, "stroke-opacity": `strokeOpacity`, suppresscontenteditablewarning: `suppressContentEditableWarning`, suppresshydrationwarning: `suppressHydrationWarning`, surfacescale: `surfaceScale`, systemlanguage: `systemLanguage`, tablevalues: `tableValues`, targetx: `targetX`, targety: `targetY`, textanchor: `textAnchor`, "text-anchor": `textAnchor`, textdecoration: `textDecoration`, "text-decoration": `textDecoration`, textlength: `textLength`, textrendering: `textRendering`, "text-rendering": `textRendering`, to: `to`, transform: `transform`, transformorigin: `transformOrigin`, "transform-origin": `transformOrigin`, typeof: `typeof`, u1: `u1`, u2: `u2`, underlineposition: `underlinePosition`, "underline-position": `underlinePosition`, underlinethickness: `underlineThickness`, "underline-thickness": `underlineThickness`, unicode: `unicode`, unicodebidi: `unicodeBidi`, "unicode-bidi": `unicodeBidi`, unicoderange: `unicodeRange`, "unicode-range": `unicodeRange`, unitsperem: `unitsPerEm`, "units-per-em": `unitsPerEm`, unselectable: `unselectable`, valphabetic: `vAlphabetic`, "v-alphabetic": `vAlphabetic`, values: `values`, vectoreffect: `vectorEffect`, "vector-effect": `vectorEffect`, version: `version`, vertadvy: `vertAdvY`, "vert-adv-y": `vertAdvY`, vertoriginx: `vertOriginX`, "vert-origin-x": `vertOriginX`, vertoriginy: `vertOriginY`, "vert-origin-y": `vertOriginY`, vhanging: `vHanging`, "v-hanging": `vHanging`, videographic: `vIdeographic`, "v-ideographic": `vIdeographic`, viewbox: `viewBox`, viewtarget: `viewTarget`, visibility: `visibility`, vmathematical: `vMathematical`, "v-mathematical": `vMathematical`, vocab: `vocab`, widths: `widths`, wordspacing: `wordSpacing`, "word-spacing": `wordSpacing`, writingmode: `writingMode`, "writing-mode": `writingMode`, x1: `x1`, x2: `x2`, x: `x`, xchannelselector: `xChannelSelector`, xheight: `xHeight`, "x-height": `xHeight`, xlinkactuate: `xlinkActuate`, "xlink:actuate": `xlinkActuate`, xlinkarcrole: `xlinkArcrole`, "xlink:arcrole": `xlinkArcrole`, xlinkhref: `xlinkHref`, "xlink:href": `xlinkHref`, xlinkrole: `xlinkRole`, "xlink:role": `xlinkRole`, xlinkshow: `xlinkShow`, "xlink:show": `xlinkShow`, xlinktitle: `xlinkTitle`, "xlink:title": `xlinkTitle`, xlinktype: `xlinkType`, "xlink:type": `xlinkType`, xmlbase: `xmlBase`, "xml:base": `xmlBase`, xmllang: `xmlLang`, "xml:lang": `xmlLang`, xmlns: `xmlns`, "xml:space": `xmlSpace`, xmlnsxlink: `xmlnsXlink`, "xmlns:xlink": `xmlnsXlink`, xmlspace: `xmlSpace`, y1: `y1`, y2: `y2`, y: `y`, ychannelselector: `yChannelSelector`, z: `z`, zoomandpan: `zoomAndPan` }, zg = { "aria-current": 0, "aria-description": 0, "aria-details": 0, "aria-disabled": 0, "aria-hidden": 0, "aria-invalid": 0, "aria-keyshortcuts": 0, "aria-label": 0, "aria-roledescription": 0, "aria-autocomplete": 0, "aria-checked": 0, "aria-expanded": 0, "aria-haspopup": 0, "aria-level": 0, "aria-modal": 0, "aria-multiline": 0, "aria-multiselectable": 0, "aria-orientation": 0, "aria-placeholder": 0, "aria-pressed": 0, "aria-readonly": 0, "aria-required": 0, "aria-selected": 0, "aria-sort": 0, "aria-valuemax": 0, "aria-valuemin": 0, "aria-valuenow": 0, "aria-valuetext": 0, "aria-atomic": 0, "aria-busy": 0, "aria-live": 0, "aria-relevant": 0, "aria-dropeffect": 0, "aria-grabbed": 0, "aria-activedescendant": 0, "aria-colcount": 0, "aria-colindex": 0, "aria-colspan": 0, "aria-controls": 0, "aria-describedby": 0, "aria-errormessage": 0, "aria-flowto": 0, "aria-labelledby": 0, "aria-owns": 0, "aria-posinset": 0, "aria-rowcount": 0, "aria-rowindex": 0, "aria-rowspan": 0, "aria-setsize": 0, "aria-braillelabel": 0, "aria-brailleroledescription": 0, "aria-colindextext": 0, "aria-rowindextext": 0 }, Bg = {}, Vg = RegExp(`^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`), Hg = RegExp(`^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`), Ug = false, Wg = {}, Gg = /^on./, Kg = /^on[^A-Z]/, qg = RegExp(`^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`), Jg = RegExp(`^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`), Yg = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i, Xg = null, Zg = null, Qg = null, $g = false, e_ = typeof window < `u` && window.document !== void 0 && window.document.createElement !== void 0, t_ = false;
      if (e_) try {
        var n_ = {};
        Object.defineProperty(n_, "passive", { get: function() {
          t_ = true;
        } }), window.addEventListener(`test`, n_, n_), window.removeEventListener(`test`, n_, n_);
      } catch {
        t_ = false;
      }
      var r_ = null, i_ = null, a_ = null, o_ = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e5) {
        return e5.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 }, s_ = Cn(o_), c_ = B({}, o_, { view: 0, detail: 0 }), l_ = Cn(c_), u_, d_, f_, p_ = B({}, c_, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Tn, button: 0, buttons: 0, relatedTarget: function(e5) {
        return e5.relatedTarget === void 0 ? e5.fromElement === e5.srcElement ? e5.toElement : e5.fromElement : e5.relatedTarget;
      }, movementX: function(e5) {
        return `movementX` in e5 ? e5.movementX : (e5 !== f_ && (f_ && e5.type === `mousemove` ? (u_ = e5.screenX - f_.screenX, d_ = e5.screenY - f_.screenY) : d_ = u_ = 0, f_ = e5), u_);
      }, movementY: function(e5) {
        return `movementY` in e5 ? e5.movementY : d_;
      } }), m_ = Cn(p_), h_ = Cn(B({}, p_, { dataTransfer: 0 })), g_ = Cn(B({}, c_, { relatedTarget: 0 })), __ = Cn(B({}, o_, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })), v_ = Cn(B({}, o_, { clipboardData: function(e5) {
        return `clipboardData` in e5 ? e5.clipboardData : window.clipboardData;
      } })), y_ = Cn(B({}, o_, { data: 0 })), b_ = y_, x_ = { Esc: `Escape`, Spacebar: ` `, Left: `ArrowLeft`, Up: `ArrowUp`, Right: `ArrowRight`, Down: `ArrowDown`, Del: `Delete`, Win: `OS`, Menu: `ContextMenu`, Apps: `ContextMenu`, Scroll: `ScrollLock`, MozPrintableKey: `Unidentified` }, S_ = { 8: `Backspace`, 9: `Tab`, 12: `Clear`, 13: `Enter`, 16: `Shift`, 17: `Control`, 18: `Alt`, 19: `Pause`, 20: `CapsLock`, 27: `Escape`, 32: ` `, 33: `PageUp`, 34: `PageDown`, 35: `End`, 36: `Home`, 37: `ArrowLeft`, 38: `ArrowUp`, 39: `ArrowRight`, 40: `ArrowDown`, 45: `Insert`, 46: `Delete`, 112: `F1`, 113: `F2`, 114: `F3`, 115: `F4`, 116: `F5`, 117: `F6`, 118: `F7`, 119: `F8`, 120: `F9`, 121: `F10`, 122: `F11`, 123: `F12`, 144: `NumLock`, 145: `ScrollLock`, 224: `Meta` }, C_ = { Alt: `altKey`, Control: `ctrlKey`, Meta: `metaKey`, Shift: `shiftKey` }, w_ = Cn(B({}, c_, { key: function(e5) {
        if (e5.key) {
          var t5 = x_[e5.key] || e5.key;
          if (t5 !== `Unidentified`) return t5;
        }
        return e5.type === `keypress` ? (e5 = bn(e5), e5 === 13 ? `Enter` : String.fromCharCode(e5)) : e5.type === `keydown` || e5.type === `keyup` ? S_[e5.keyCode] || `Unidentified` : ``;
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Tn, charCode: function(e5) {
        return e5.type === `keypress` ? bn(e5) : 0;
      }, keyCode: function(e5) {
        return e5.type === `keydown` || e5.type === `keyup` ? e5.keyCode : 0;
      }, which: function(e5) {
        return e5.type === `keypress` ? bn(e5) : e5.type === `keydown` || e5.type === `keyup` ? e5.keyCode : 0;
      } })), T_ = Cn(B({}, p_, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 })), E_ = Cn(B({}, o_, { submitter: 0 })), D_ = Cn(B({}, c_, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Tn })), O_ = Cn(B({}, o_, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })), k_ = Cn(B({}, p_, { deltaX: function(e5) {
        return `deltaX` in e5 ? e5.deltaX : `wheelDeltaX` in e5 ? -e5.wheelDeltaX : 0;
      }, deltaY: function(e5) {
        return `deltaY` in e5 ? e5.deltaY : `wheelDeltaY` in e5 ? -e5.wheelDeltaY : `wheelDelta` in e5 ? -e5.wheelDelta : 0;
      }, deltaZ: 0, deltaMode: 0 })), A_ = Cn(B({}, o_, { newState: 0, oldState: 0, source: 0 })), j_ = [9, 13, 27, 32], M_ = 229, N_ = e_ && `CompositionEvent` in window, P_ = null;
      e_ && `documentMode` in document && (P_ = document.documentMode);
      var F_ = e_ && `TextEvent` in window && !P_, I_ = e_ && (!N_ || P_ && 8 < P_ && 11 >= P_), L_ = 32, R_ = String.fromCharCode(L_), z_ = false, B_ = false, V_ = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true }, H_ = null, U_ = null, W_ = false;
      e_ && (W_ = jn(`input`) && (!document.documentMode || 9 < document.documentMode));
      var G_ = typeof Object.is == `function` ? Object.is : Hn, K_ = e_ && `documentMode` in document && 11 >= document.documentMode, q_ = null, J_ = null, Y_ = null, X_ = false, Z_ = { animationend: Zn(`Animation`, `AnimationEnd`), animationiteration: Zn(`Animation`, `AnimationIteration`), animationstart: Zn(`Animation`, `AnimationStart`), transitionrun: Zn(`Transition`, `TransitionRun`), transitionstart: Zn(`Transition`, `TransitionStart`), transitioncancel: Zn(`Transition`, `TransitionCancel`), transitionend: Zn(`Transition`, `TransitionEnd`) }, Q_ = {}, $_ = {};
      e_ && ($_ = document.createElement(`div`).style, `AnimationEvent` in window || (delete Z_.animationend.animation, delete Z_.animationiteration.animation, delete Z_.animationstart.animation), `TransitionEvent` in window || delete Z_.transitionend.transition);
      var e1 = Qn(`animationend`), t1 = Qn(`animationiteration`), n1 = Qn(`animationstart`), r1 = Qn(`transitionrun`), i1 = Qn(`transitionstart`), a1 = Qn(`transitioncancel`), o1 = Qn(`transitionend`), s1 = /* @__PURE__ */ new Map(), c1 = `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);
      c1.push(`scrollEnd`);
      var l1 = 0, u1 = 0;
      if (typeof performance == `object` && typeof performance.now == `function`) var d1 = performance, f1 = function() {
        return d1.now();
      };
      else {
        var p1 = Date;
        f1 = function() {
          return p1.now();
        };
      }
      var m1 = typeof reportError == `function` ? reportError : function(e5) {
        if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
          var t5 = new window.ErrorEvent(`error`, { bubbles: true, cancelable: true, message: typeof e5 == `object` && e5 && typeof e5.message == `string` ? String(e5.message) : String(e5), error: e5 });
          if (!window.dispatchEvent(t5)) return;
        } else if (typeof process == `object` && typeof process.emit == `function`) {
          process.emit(`uncaughtException`, e5);
          return;
        }
        console.error(e5);
      }, h1 = `This object has been omitted by React in the console log to avoid sending too much data from the server. Try logging smaller or more specific objects.`, g1 = 0, _1 = 1, v1 = 2, y1 = 3, b1 = 100, x1 = `-\xA0`, S1 = `+\xA0`, C1 = `\u2007\xA0`, w1 = typeof console < `u` && typeof console.timeStamp == `function` && typeof performance < `u` && typeof performance.measure == `function`, T1 = `Components \u269B`, H = `Scheduler \u269B`, U = `Blocking`, E1 = false, D1 = { color: `primary`, properties: null, tooltipText: ``, track: T1 }, O1 = { start: -0, end: -0, detail: { devtools: D1 } }, k1 = [`Changed Props`, ``], A1 = `This component received deeply equal props. It might benefit from useMemo or the React Compiler in its owner.`, j1 = [`Changed Props`, A1], M1 = 1, N1 = 2, P1 = [], F1 = 0, I1 = 0, L1 = {};
      Object.freeze(L1);
      var R1 = null, z1 = null, W = 0, B1 = 1, G = 2, V1 = 8, H1 = 16, U1 = 32, W1 = false;
      try {
        Object.preventExtensions({});
      } catch {
        W1 = true;
      }
      var G1 = /* @__PURE__ */ new WeakMap(), K1 = [], q1 = 0, J1 = null, Y1 = 0, X1 = [], Z1 = 0, Q1 = null, $1 = 1, e0 = ``, t0 = null, n0 = null, K = false, r0 = false, i0 = null, a0 = null, o0 = false, s0 = Error(`Hydration Mismatch Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React.`), c0 = ye2(null), l0 = ye2(null), u0 = {}, d0 = null, f0 = null, p0 = false, m0 = typeof AbortController < `u` ? AbortController : function() {
        var e5 = [], t5 = this.signal = { aborted: false, addEventListener: function(t7, n5) {
          e5.push(n5);
        } };
        this.abort = function() {
          t5.aborted = true, e5.forEach(function(e7) {
            return e7();
          });
        };
      }, h0 = bm.unstable_scheduleCallback, g0 = bm.unstable_NormalPriority, _0 = { $$typeof: Mm, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0, _currentRenderer: null, _currentRenderer2: null }, v0 = null, y0 = bm.unstable_now, b0 = console.createTask ? console.createTask : function() {
        return null;
      }, x0 = 1, S0 = 2, C0 = -0, w0 = -0, T0 = -0, E0 = null, D0 = -1.1, O0 = -0, k0 = -0, q = -1.1, J = -1.1, A0 = null, j0 = false, M0 = -0, N0 = -1.1, P0 = null, F0 = 0, I0 = null, L0 = null, R0 = -1.1, z0 = null, B0 = -1.1, V0 = -1.1, H0 = -0, U0 = -1.1, W0 = -1.1, G0 = 0, K0 = null, q0 = null, J0 = null, Y0 = -1.1, X0 = null, Z0 = -1.1, Q0 = -1.1, $0 = -0, ev = -0, tv = 0, nv = null, rv = 0, iv = -1.1, av = false, ov = false, sv = null, cv = 0, lv = 0, uv = null, dv = V.S;
      V.S = function(e5, t5) {
        if (B4 = bh(), typeof t5 == `object` && t5 && typeof t5.then == `function`) {
          if (0 > U0 && 0 > W0) {
            U0 = y0();
            var n5 = $d(), r5 = Qd();
            (n5 !== Z0 || r5 !== X0) && (Z0 = -1.1), Y0 = n5, X0 = r5;
          }
          Vi(e5, t5);
        }
        if (v0 !== null) for (n5 = j3; n5 !== null; ) bi(n5, v0), n5 = n5.next;
        if (n5 = e5.types, n5 !== null) {
          for (r5 = j3; r5 !== null; ) bi(r5, n5), r5 = r5.next;
          if (lv !== 0) {
            r5 = v0, r5 === null && (r5 = v0 = []);
            for (var i5 = 0; i5 < n5.length; i5++) {
              var a5 = n5[i5];
              r5.indexOf(a5) === -1 && r5.push(a5);
            }
          }
        }
        dv !== null && dv(e5, t5);
      };
      var fv = ye2(null), pv = { recordUnsafeLifecycleWarnings: function() {
      }, flushPendingUnsafeLifecycleWarnings: function() {
      }, recordLegacyContextWarning: function() {
      }, flushLegacyContextWarning: function() {
      }, discardPendingWarnings: function() {
      } }, mv = [], hv = [], gv = [], _v = [], vv = [], yv = [], bv = /* @__PURE__ */ new Set();
      pv.recordUnsafeLifecycleWarnings = function(e5, t5) {
        bv.has(e5.type) || (typeof t5.componentWillMount == `function` && true !== t5.componentWillMount.__suppressDeprecationWarning && mv.push(e5), e5.mode & V1 && typeof t5.UNSAFE_componentWillMount == `function` && hv.push(e5), typeof t5.componentWillReceiveProps == `function` && true !== t5.componentWillReceiveProps.__suppressDeprecationWarning && gv.push(e5), e5.mode & V1 && typeof t5.UNSAFE_componentWillReceiveProps == `function` && _v.push(e5), typeof t5.componentWillUpdate == `function` && true !== t5.componentWillUpdate.__suppressDeprecationWarning && vv.push(e5), e5.mode & V1 && typeof t5.UNSAFE_componentWillUpdate == `function` && yv.push(e5));
      }, pv.flushPendingUnsafeLifecycleWarnings = function() {
        var e5 = /* @__PURE__ */ new Set();
        0 < mv.length && (mv.forEach(function(t7) {
          e5.add(S2(t7) || `Component`), bv.add(t7.type);
        }), mv = []);
        var t5 = /* @__PURE__ */ new Set();
        0 < hv.length && (hv.forEach(function(e7) {
          t5.add(S2(e7) || `Component`), bv.add(e7.type);
        }), hv = []);
        var n5 = /* @__PURE__ */ new Set();
        0 < gv.length && (gv.forEach(function(e7) {
          n5.add(S2(e7) || `Component`), bv.add(e7.type);
        }), gv = []);
        var r5 = /* @__PURE__ */ new Set();
        0 < _v.length && (_v.forEach(function(e7) {
          r5.add(S2(e7) || `Component`), bv.add(e7.type);
        }), _v = []);
        var i5 = /* @__PURE__ */ new Set();
        0 < vv.length && (vv.forEach(function(e7) {
          i5.add(S2(e7) || `Component`), bv.add(e7.type);
        }), vv = []);
        var a5 = /* @__PURE__ */ new Set();
        if (0 < yv.length && (yv.forEach(function(e7) {
          a5.add(S2(e7) || `Component`), bv.add(e7.type);
        }), yv = []), 0 < t5.size) {
          var o5 = h2(t5);
          console.error(`Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.

Please update the following components: %s`, o5);
        }
        0 < r5.size && (o5 = h2(r5), console.error(`Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state

Please update the following components: %s`, o5)), 0 < a5.size && (o5 = h2(a5), console.error(`Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.

Please update the following components: %s`, o5)), 0 < e5.size && (o5 = h2(e5), console.warn(`componentWillMount has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.
* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, o5)), 0 < n5.size && (o5 = h2(n5), console.warn(`componentWillReceiveProps has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state
* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, o5)), 0 < i5.size && (o5 = h2(i5), console.warn(`componentWillUpdate has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, o5));
      };
      var xv = /* @__PURE__ */ new Map(), Sv = /* @__PURE__ */ new Set();
      pv.recordLegacyContextWarning = function(e5, t5) {
        for (var n5 = null, r5 = e5; r5 !== null; ) r5.mode & V1 && (n5 = r5), r5 = r5.return;
        n5 === null ? console.error(`Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue.`) : !Sv.has(e5.type) && (r5 = xv.get(n5), e5.type.contextTypes != null || e5.type.childContextTypes != null || t5 !== null && typeof t5.getChildContext == `function`) && (r5 === void 0 && (r5 = [], xv.set(n5, r5)), r5.push(e5));
      }, pv.flushLegacyContextWarning = function() {
        xv.forEach(function(e5) {
          if (e5.length !== 0) {
            var t5 = e5[0], n5 = /* @__PURE__ */ new Set();
            e5.forEach(function(e7) {
              n5.add(S2(e7) || `Component`), Sv.add(e7.type);
            });
            var r5 = h2(n5);
            T2(t5, function() {
              console.error(`Legacy context API has been detected within a strict-mode tree.

The old API will be supported in all 16.x releases, but applications using it should migrate to the new version.

Please update the following components: %s

Learn more about this warning here: https://react.dev/link/legacy-context`, r5);
            });
          }
        });
      }, pv.discardPendingWarnings = function() {
        mv = [], hv = [], gv = [], _v = [], vv = [], yv = [], xv = /* @__PURE__ */ new Map();
      };
      var Cv = ``, wv = { react_stack_bottom_frame: function(e5, t5, n5) {
        var r5 = mh;
        mh = true;
        try {
          return e5(t5, n5);
        } finally {
          mh = r5;
        }
      } }, Tv = wv.react_stack_bottom_frame.bind(wv), Ev = { react_stack_bottom_frame: function(e5) {
        var t5 = mh;
        mh = true;
        try {
          return e5.render();
        } finally {
          mh = t5;
        }
      } }, Dv = Ev.react_stack_bottom_frame.bind(Ev), Ov = { react_stack_bottom_frame: function(e5, t5) {
        try {
          t5.componentDidMount();
        } catch (t7) {
          zu(e5, e5.return, t7);
        }
      } }, kv = Ov.react_stack_bottom_frame.bind(Ov), Av = { react_stack_bottom_frame: function(e5, t5, n5, r5, i5) {
        try {
          t5.componentDidUpdate(n5, r5, i5);
        } catch (t7) {
          zu(e5, e5.return, t7);
        }
      } }, jv = Av.react_stack_bottom_frame.bind(Av), Mv = { react_stack_bottom_frame: function(e5, t5) {
        var n5 = t5.stack;
        e5.componentDidCatch(t5.value, { componentStack: n5 === null ? `` : n5 });
      } }, Nv = Mv.react_stack_bottom_frame.bind(Mv), Pv = { react_stack_bottom_frame: function(e5, t5, n5) {
        try {
          n5.componentWillUnmount();
        } catch (n7) {
          zu(e5, t5, n7);
        }
      } }, Fv = Pv.react_stack_bottom_frame.bind(Pv), Iv = { react_stack_bottom_frame: function(e5) {
        var t5 = e5.create;
        return e5 = e5.inst, t5 = t5(), e5.destroy = t5;
      } }, Lv = Iv.react_stack_bottom_frame.bind(Iv), Rv = { react_stack_bottom_frame: function(e5, t5, n5) {
        try {
          n5();
        } catch (n7) {
          zu(e5, t5, n7);
        }
      } }, zv = Rv.react_stack_bottom_frame.bind(Rv), Bv = { react_stack_bottom_frame: function(e5) {
        return (0, e5._init)(e5._payload);
      } }, Vv = Bv.react_stack_bottom_frame.bind(Bv), Hv = Error("Suspense Exception: This is not a real error! It's an implementation detail of `use` to interrupt the current render. You must either rethrow it immediately, or move the `use` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary, or call the promise's `.catch` method and pass the result to `use`."), Uv = Error(`Suspense Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React.`), Wv = Error("Suspense Exception: This is not a real error! It's an implementation detail of `useActionState` to interrupt the current render. You must either rethrow it immediately, or move the `useActionState` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary."), Gv = { then: function() {
        console.error(`Internal React error: A listener was unexpectedly attached to a "noop" thenable. This is a bug in React. Please file an issue.`);
      } }, Kv = null, qv = null, Jv = false, Yv = null, Xv = false, Zv = null, Qv = 0, Y = null, $v, ey = $v = false, ty = {}, ny = {}, ry = {};
      p2 = function(e5, t5, n5) {
        if (typeof n5 == `object` && n5 && n5._store && (!n5._store.validated && n5.key == null || n5._store.validated === 2)) {
          if (typeof n5._store != `object`) throw Error(`React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue.`);
          n5._store.validated = 1;
          var r5 = S2(e5), i5 = r5 || `null`;
          if (!ty[i5]) {
            ty[i5] = true, n5 = n5._owner, e5 = e5._debugOwner;
            var a5 = ``;
            e5 && typeof e5.tag == `number` && (i5 = S2(e5)) && (a5 = `

Check the render method of \`` + i5 + "`."), a5 || r5 && (a5 = `

Check the top-level render call using <` + r5 + `>.`);
            var o5 = ``;
            n5 != null && e5 !== n5 && (r5 = null, typeof n5.tag == `number` ? r5 = S2(n5) : typeof n5.name == `string` && (r5 = n5.name), r5 && (o5 = ` It was passed a child from ` + r5 + `.`)), T2(t5, function() {
              console.error(`Each child in a list should have a unique "key" prop.%s%s See https://react.dev/link/warning-keys for more information.`, a5, o5);
            });
          }
        }
      };
      var iy = da(true), ay = da(false), oy = 0, sy = 1, cy = 2, ly = 3, uy = false, dy = false, fy = null, py = false, my = ye2(null), hy = ye2(0), gy = ye2(null), _y = null, vy = 1, yy = 2, by = ye2(0), xy = 0, Sy = 1, Cy = 2, wy = 4, Ty = 8, Ey, Dy = /* @__PURE__ */ new Set(), Oy = /* @__PURE__ */ new Set(), ky = /* @__PURE__ */ new Set(), Ay = /* @__PURE__ */ new Set(), jy = 0, X = null, My = null, Ny = null, Py = false, Fy = false, Iy = false, Ly = 0, Ry = 0, zy = null, By = 0, Vy = 25, Z = null, Hy = null, Uy = -1, Wy = false, Gy = { readContext: mi, use: Xa, useCallback: La, useContext: La, useEffect: La, useImperativeHandle: La, useLayoutEffect: La, useInsertionEffect: La, useMemo: La, useReducer: La, useRef: La, useState: La, useDebugValue: La, useDeferredValue: La, useTransition: La, useSyncExternalStore: La, useId: La, useHostTransitionStatus: La, useFormState: La, useActionState: La, useOptimistic: La, useMemoCache: La, useCacheRefresh: La, useEffectEvent: La }, Ky = null, qy = null, Jy = null, Yy = null, Xy = null, Zy = null, Qy = null;
      Ky = { readContext: function(e5) {
        return mi(e5);
      }, use: Xa, useCallback: function(e5, t5) {
        return Z = `useCallback`, L(), Fa(t5), Vo(e5, t5);
      }, useContext: function(e5) {
        return Z = `useContext`, L(), mi(e5);
      }, useEffect: function(e5, t5) {
        return Z = `useEffect`, L(), Fa(t5), No(e5, t5);
      }, useImperativeHandle: function(e5, t5, n5) {
        return Z = `useImperativeHandle`, L(), Fa(n5), zo(e5, t5, n5);
      }, useInsertionEffect: function(e5, t5) {
        Z = `useInsertionEffect`, L(), Fa(t5), jo(4, Cy, e5, t5);
      }, useLayoutEffect: function(e5, t5) {
        return Z = `useLayoutEffect`, L(), Fa(t5), Lo(e5, t5);
      }, useMemo: function(e5, t5) {
        Z = `useMemo`, L(), Fa(t5);
        var n5 = V.H;
        V.H = Xy;
        try {
          return Uo(e5, t5);
        } finally {
          V.H = n5;
        }
      }, useReducer: function(e5, t5, n5) {
        Z = `useReducer`, L();
        var r5 = V.H;
        V.H = Xy;
        try {
          return $a(e5, t5, n5);
        } finally {
          V.H = r5;
        }
      }, useRef: function(e5) {
        return Z = `useRef`, L(), Ao(e5);
      }, useState: function(e5) {
        Z = `useState`, L();
        var t5 = V.H;
        V.H = Xy;
        try {
          return fo(e5);
        } finally {
          V.H = t5;
        }
      }, useDebugValue: function() {
        Z = `useDebugValue`, L();
      }, useDeferredValue: function(e5, t5) {
        return Z = `useDeferredValue`, L(), Go(e5, t5);
      }, useTransition: function() {
        return Z = `useTransition`, L(), ts();
      }, useSyncExternalStore: function(e5, t5, n5) {
        return Z = `useSyncExternalStore`, L(), ro(e5, t5, n5);
      }, useId: function() {
        return Z = `useId`, L(), as();
      }, useFormState: function(e5, t5) {
        return Z = `useFormState`, L(), Ia(), wo(e5, t5);
      }, useActionState: function(e5, t5) {
        return Z = `useActionState`, L(), wo(e5, t5);
      }, useOptimistic: function(e5) {
        return Z = `useOptimistic`, L(), po(e5);
      }, useHostTransitionStatus: is, useMemoCache: Za, useCacheRefresh: function() {
        return Z = `useCacheRefresh`, L(), os();
      }, useEffectEvent: function(e5) {
        return Z = `useEffectEvent`, L(), Fo(e5);
      } }, qy = { readContext: function(e5) {
        return mi(e5);
      }, use: Xa, useCallback: function(e5, t5) {
        return Z = `useCallback`, R(), Vo(e5, t5);
      }, useContext: function(e5) {
        return Z = `useContext`, R(), mi(e5);
      }, useEffect: function(e5, t5) {
        return Z = `useEffect`, R(), No(e5, t5);
      }, useImperativeHandle: function(e5, t5, n5) {
        return Z = `useImperativeHandle`, R(), zo(e5, t5, n5);
      }, useInsertionEffect: function(e5, t5) {
        Z = `useInsertionEffect`, R(), jo(4, Cy, e5, t5);
      }, useLayoutEffect: function(e5, t5) {
        return Z = `useLayoutEffect`, R(), Lo(e5, t5);
      }, useMemo: function(e5, t5) {
        Z = `useMemo`, R();
        var n5 = V.H;
        V.H = Xy;
        try {
          return Uo(e5, t5);
        } finally {
          V.H = n5;
        }
      }, useReducer: function(e5, t5, n5) {
        Z = `useReducer`, R();
        var r5 = V.H;
        V.H = Xy;
        try {
          return $a(e5, t5, n5);
        } finally {
          V.H = r5;
        }
      }, useRef: function(e5) {
        return Z = `useRef`, R(), Ao(e5);
      }, useState: function(e5) {
        Z = `useState`, R();
        var t5 = V.H;
        V.H = Xy;
        try {
          return fo(e5);
        } finally {
          V.H = t5;
        }
      }, useDebugValue: function() {
        Z = `useDebugValue`, R();
      }, useDeferredValue: function(e5, t5) {
        return Z = `useDeferredValue`, R(), Go(e5, t5);
      }, useTransition: function() {
        return Z = `useTransition`, R(), ts();
      }, useSyncExternalStore: function(e5, t5, n5) {
        return Z = `useSyncExternalStore`, R(), ro(e5, t5, n5);
      }, useId: function() {
        return Z = `useId`, R(), as();
      }, useActionState: function(e5, t5) {
        return Z = `useActionState`, R(), wo(e5, t5);
      }, useFormState: function(e5, t5) {
        return Z = `useFormState`, R(), Ia(), wo(e5, t5);
      }, useOptimistic: function(e5) {
        return Z = `useOptimistic`, R(), po(e5);
      }, useHostTransitionStatus: is, useMemoCache: Za, useCacheRefresh: function() {
        return Z = `useCacheRefresh`, R(), os();
      }, useEffectEvent: function(e5) {
        return Z = `useEffectEvent`, R(), Fo(e5);
      } }, Jy = { readContext: function(e5) {
        return mi(e5);
      }, use: Xa, useCallback: function(e5, t5) {
        return Z = `useCallback`, R(), Ho(e5, t5);
      }, useContext: function(e5) {
        return Z = `useContext`, R(), mi(e5);
      }, useEffect: function(e5, t5) {
        Z = `useEffect`, R(), Mo(2048, Ty, e5, t5);
      }, useImperativeHandle: function(e5, t5, n5) {
        return Z = `useImperativeHandle`, R(), Bo(e5, t5, n5);
      }, useInsertionEffect: function(e5, t5) {
        return Z = `useInsertionEffect`, R(), Mo(4, Cy, e5, t5);
      }, useLayoutEffect: function(e5, t5) {
        return Z = `useLayoutEffect`, R(), Mo(4, wy, e5, t5);
      }, useMemo: function(e5, t5) {
        Z = `useMemo`, R();
        var n5 = V.H;
        V.H = Zy;
        try {
          return Wo(e5, t5);
        } finally {
          V.H = n5;
        }
      }, useReducer: function(e5, t5, n5) {
        Z = `useReducer`, R();
        var r5 = V.H;
        V.H = Zy;
        try {
          return eo(e5, t5, n5);
        } finally {
          V.H = r5;
        }
      }, useRef: function() {
        return Z = `useRef`, R(), qa().memoizedState;
      }, useState: function() {
        Z = `useState`, R();
        var e5 = V.H;
        V.H = Zy;
        try {
          return eo(Qa);
        } finally {
          V.H = e5;
        }
      }, useDebugValue: function() {
        Z = `useDebugValue`, R();
      }, useDeferredValue: function(e5, t5) {
        return Z = `useDeferredValue`, R(), Ko(e5, t5);
      }, useTransition: function() {
        return Z = `useTransition`, R(), ns();
      }, useSyncExternalStore: function(e5, t5, n5) {
        return Z = `useSyncExternalStore`, R(), io(e5, t5, n5);
      }, useId: function() {
        return Z = `useId`, R(), qa().memoizedState;
      }, useFormState: function(e5) {
        return Z = `useFormState`, R(), Ia(), To(e5);
      }, useActionState: function(e5) {
        return Z = `useActionState`, R(), To(e5);
      }, useOptimistic: function(e5, t5) {
        return Z = `useOptimistic`, R(), mo(e5, t5);
      }, useHostTransitionStatus: is, useMemoCache: Za, useCacheRefresh: function() {
        return Z = `useCacheRefresh`, R(), qa().memoizedState;
      }, useEffectEvent: function(e5) {
        return Z = `useEffectEvent`, R(), Io(e5);
      } }, Yy = { readContext: function(e5) {
        return mi(e5);
      }, use: Xa, useCallback: function(e5, t5) {
        return Z = `useCallback`, R(), Ho(e5, t5);
      }, useContext: function(e5) {
        return Z = `useContext`, R(), mi(e5);
      }, useEffect: function(e5, t5) {
        Z = `useEffect`, R(), Mo(2048, Ty, e5, t5);
      }, useImperativeHandle: function(e5, t5, n5) {
        return Z = `useImperativeHandle`, R(), Bo(e5, t5, n5);
      }, useInsertionEffect: function(e5, t5) {
        return Z = `useInsertionEffect`, R(), Mo(4, Cy, e5, t5);
      }, useLayoutEffect: function(e5, t5) {
        return Z = `useLayoutEffect`, R(), Mo(4, wy, e5, t5);
      }, useMemo: function(e5, t5) {
        Z = `useMemo`, R();
        var n5 = V.H;
        V.H = Qy;
        try {
          return Wo(e5, t5);
        } finally {
          V.H = n5;
        }
      }, useReducer: function(e5, t5, n5) {
        Z = `useReducer`, R();
        var r5 = V.H;
        V.H = Qy;
        try {
          return no(e5, t5, n5);
        } finally {
          V.H = r5;
        }
      }, useRef: function() {
        return Z = `useRef`, R(), qa().memoizedState;
      }, useState: function() {
        Z = `useState`, R();
        var e5 = V.H;
        V.H = Qy;
        try {
          return no(Qa);
        } finally {
          V.H = e5;
        }
      }, useDebugValue: function() {
        Z = `useDebugValue`, R();
      }, useDeferredValue: function(e5, t5) {
        return Z = `useDeferredValue`, R(), qo(e5, t5);
      }, useTransition: function() {
        return Z = `useTransition`, R(), rs();
      }, useSyncExternalStore: function(e5, t5, n5) {
        return Z = `useSyncExternalStore`, R(), io(e5, t5, n5);
      }, useId: function() {
        return Z = `useId`, R(), qa().memoizedState;
      }, useFormState: function(e5) {
        return Z = `useFormState`, R(), Ia(), Oo(e5);
      }, useActionState: function(e5) {
        return Z = `useActionState`, R(), Oo(e5);
      }, useOptimistic: function(e5, t5) {
        return Z = `useOptimistic`, R(), go(e5, t5);
      }, useHostTransitionStatus: is, useMemoCache: Za, useCacheRefresh: function() {
        return Z = `useCacheRefresh`, R(), qa().memoizedState;
      }, useEffectEvent: function(e5) {
        return Z = `useEffectEvent`, R(), Io(e5);
      } }, Xy = { readContext: function(e5) {
        return l2(), mi(e5);
      }, use: function(e5) {
        return c2(), Xa(e5);
      }, useCallback: function(e5, t5) {
        return Z = `useCallback`, c2(), L(), Vo(e5, t5);
      }, useContext: function(e5) {
        return Z = `useContext`, c2(), L(), mi(e5);
      }, useEffect: function(e5, t5) {
        return Z = `useEffect`, c2(), L(), No(e5, t5);
      }, useImperativeHandle: function(e5, t5, n5) {
        return Z = `useImperativeHandle`, c2(), L(), zo(e5, t5, n5);
      }, useInsertionEffect: function(e5, t5) {
        Z = `useInsertionEffect`, c2(), L(), jo(4, Cy, e5, t5);
      }, useLayoutEffect: function(e5, t5) {
        return Z = `useLayoutEffect`, c2(), L(), Lo(e5, t5);
      }, useMemo: function(e5, t5) {
        Z = `useMemo`, c2(), L();
        var n5 = V.H;
        V.H = Xy;
        try {
          return Uo(e5, t5);
        } finally {
          V.H = n5;
        }
      }, useReducer: function(e5, t5, n5) {
        Z = `useReducer`, c2(), L();
        var r5 = V.H;
        V.H = Xy;
        try {
          return $a(e5, t5, n5);
        } finally {
          V.H = r5;
        }
      }, useRef: function(e5) {
        return Z = `useRef`, c2(), L(), Ao(e5);
      }, useState: function(e5) {
        Z = `useState`, c2(), L();
        var t5 = V.H;
        V.H = Xy;
        try {
          return fo(e5);
        } finally {
          V.H = t5;
        }
      }, useDebugValue: function() {
        Z = `useDebugValue`, c2(), L();
      }, useDeferredValue: function(e5, t5) {
        return Z = `useDeferredValue`, c2(), L(), Go(e5, t5);
      }, useTransition: function() {
        return Z = `useTransition`, c2(), L(), ts();
      }, useSyncExternalStore: function(e5, t5, n5) {
        return Z = `useSyncExternalStore`, c2(), L(), ro(e5, t5, n5);
      }, useId: function() {
        return Z = `useId`, c2(), L(), as();
      }, useFormState: function(e5, t5) {
        return Z = `useFormState`, c2(), L(), wo(e5, t5);
      }, useActionState: function(e5, t5) {
        return Z = `useActionState`, c2(), L(), wo(e5, t5);
      }, useOptimistic: function(e5) {
        return Z = `useOptimistic`, c2(), L(), po(e5);
      }, useMemoCache: function(e5) {
        return c2(), Za(e5);
      }, useHostTransitionStatus: is, useCacheRefresh: function() {
        return Z = `useCacheRefresh`, L(), os();
      }, useEffectEvent: function(e5) {
        return Z = `useEffectEvent`, c2(), L(), Fo(e5);
      } }, Zy = { readContext: function(e5) {
        return l2(), mi(e5);
      }, use: function(e5) {
        return c2(), Xa(e5);
      }, useCallback: function(e5, t5) {
        return Z = `useCallback`, c2(), R(), Ho(e5, t5);
      }, useContext: function(e5) {
        return Z = `useContext`, c2(), R(), mi(e5);
      }, useEffect: function(e5, t5) {
        Z = `useEffect`, c2(), R(), Mo(2048, Ty, e5, t5);
      }, useImperativeHandle: function(e5, t5, n5) {
        return Z = `useImperativeHandle`, c2(), R(), Bo(e5, t5, n5);
      }, useInsertionEffect: function(e5, t5) {
        return Z = `useInsertionEffect`, c2(), R(), Mo(4, Cy, e5, t5);
      }, useLayoutEffect: function(e5, t5) {
        return Z = `useLayoutEffect`, c2(), R(), Mo(4, wy, e5, t5);
      }, useMemo: function(e5, t5) {
        Z = `useMemo`, c2(), R();
        var n5 = V.H;
        V.H = Zy;
        try {
          return Wo(e5, t5);
        } finally {
          V.H = n5;
        }
      }, useReducer: function(e5, t5, n5) {
        Z = `useReducer`, c2(), R();
        var r5 = V.H;
        V.H = Zy;
        try {
          return eo(e5, t5, n5);
        } finally {
          V.H = r5;
        }
      }, useRef: function() {
        return Z = `useRef`, c2(), R(), qa().memoizedState;
      }, useState: function() {
        Z = `useState`, c2(), R();
        var e5 = V.H;
        V.H = Zy;
        try {
          return eo(Qa);
        } finally {
          V.H = e5;
        }
      }, useDebugValue: function() {
        Z = `useDebugValue`, c2(), R();
      }, useDeferredValue: function(e5, t5) {
        return Z = `useDeferredValue`, c2(), R(), Ko(e5, t5);
      }, useTransition: function() {
        return Z = `useTransition`, c2(), R(), ns();
      }, useSyncExternalStore: function(e5, t5, n5) {
        return Z = `useSyncExternalStore`, c2(), R(), io(e5, t5, n5);
      }, useId: function() {
        return Z = `useId`, c2(), R(), qa().memoizedState;
      }, useFormState: function(e5) {
        return Z = `useFormState`, c2(), R(), To(e5);
      }, useActionState: function(e5) {
        return Z = `useActionState`, c2(), R(), To(e5);
      }, useOptimistic: function(e5, t5) {
        return Z = `useOptimistic`, c2(), R(), mo(e5, t5);
      }, useMemoCache: function(e5) {
        return c2(), Za(e5);
      }, useHostTransitionStatus: is, useCacheRefresh: function() {
        return Z = `useCacheRefresh`, R(), qa().memoizedState;
      }, useEffectEvent: function(e5) {
        return Z = `useEffectEvent`, c2(), R(), Io(e5);
      } }, Qy = { readContext: function(e5) {
        return l2(), mi(e5);
      }, use: function(e5) {
        return c2(), Xa(e5);
      }, useCallback: function(e5, t5) {
        return Z = `useCallback`, c2(), R(), Ho(e5, t5);
      }, useContext: function(e5) {
        return Z = `useContext`, c2(), R(), mi(e5);
      }, useEffect: function(e5, t5) {
        Z = `useEffect`, c2(), R(), Mo(2048, Ty, e5, t5);
      }, useImperativeHandle: function(e5, t5, n5) {
        return Z = `useImperativeHandle`, c2(), R(), Bo(e5, t5, n5);
      }, useInsertionEffect: function(e5, t5) {
        return Z = `useInsertionEffect`, c2(), R(), Mo(4, Cy, e5, t5);
      }, useLayoutEffect: function(e5, t5) {
        return Z = `useLayoutEffect`, c2(), R(), Mo(4, wy, e5, t5);
      }, useMemo: function(e5, t5) {
        Z = `useMemo`, c2(), R();
        var n5 = V.H;
        V.H = Zy;
        try {
          return Wo(e5, t5);
        } finally {
          V.H = n5;
        }
      }, useReducer: function(e5, t5, n5) {
        Z = `useReducer`, c2(), R();
        var r5 = V.H;
        V.H = Zy;
        try {
          return no(e5, t5, n5);
        } finally {
          V.H = r5;
        }
      }, useRef: function() {
        return Z = `useRef`, c2(), R(), qa().memoizedState;
      }, useState: function() {
        Z = `useState`, c2(), R();
        var e5 = V.H;
        V.H = Zy;
        try {
          return no(Qa);
        } finally {
          V.H = e5;
        }
      }, useDebugValue: function() {
        Z = `useDebugValue`, c2(), R();
      }, useDeferredValue: function(e5, t5) {
        return Z = `useDeferredValue`, c2(), R(), qo(e5, t5);
      }, useTransition: function() {
        return Z = `useTransition`, c2(), R(), rs();
      }, useSyncExternalStore: function(e5, t5, n5) {
        return Z = `useSyncExternalStore`, c2(), R(), io(e5, t5, n5);
      }, useId: function() {
        return Z = `useId`, c2(), R(), qa().memoizedState;
      }, useFormState: function(e5) {
        return Z = `useFormState`, c2(), R(), Oo(e5);
      }, useActionState: function(e5) {
        return Z = `useActionState`, c2(), R(), Oo(e5);
      }, useOptimistic: function(e5, t5) {
        return Z = `useOptimistic`, c2(), R(), go(e5, t5);
      }, useMemoCache: function(e5) {
        return c2(), Za(e5);
      }, useHostTransitionStatus: is, useCacheRefresh: function() {
        return Z = `useCacheRefresh`, R(), qa().memoizedState;
      }, useEffectEvent: function(e5) {
        return Z = `useEffectEvent`, c2(), R(), Io(e5);
      } };
      var $y = {}, e22 = /* @__PURE__ */ new Set(), t22 = /* @__PURE__ */ new Set(), n22 = /* @__PURE__ */ new Set(), r22 = /* @__PURE__ */ new Set(), i22 = /* @__PURE__ */ new Set(), a22 = /* @__PURE__ */ new Set(), o22 = /* @__PURE__ */ new Set(), s22 = /* @__PURE__ */ new Set(), c22 = /* @__PURE__ */ new Set(), l22 = /* @__PURE__ */ new Set();
      Object.freeze($y);
      var u2 = { enqueueSetState: function(e5, t5, n5) {
        e5 = e5._reactInternals;
        var r5 = Zl(e5), i5 = ha(r5);
        i5.payload = t5, n5 != null && (hs(n5), i5.callback = n5), t5 = ga(e5, i5, r5), t5 !== null && (Si(r5, `this.setState()`, e5), eu(t5, e5, r5), _a(t5, e5, r5));
      }, enqueueReplaceState: function(e5, t5, n5) {
        e5 = e5._reactInternals;
        var r5 = Zl(e5), i5 = ha(r5);
        i5.tag = sy, i5.payload = t5, n5 != null && (hs(n5), i5.callback = n5), t5 = ga(e5, i5, r5), t5 !== null && (Si(r5, `this.replaceState()`, e5), eu(t5, e5, r5), _a(t5, e5, r5));
      }, enqueueForceUpdate: function(e5, t5) {
        e5 = e5._reactInternals;
        var n5 = Zl(e5), r5 = ha(n5);
        r5.tag = cy, t5 != null && (hs(t5), r5.callback = t5), t5 = ga(e5, r5, n5), t5 !== null && (Si(n5, `this.forceUpdate()`, e5), eu(t5, e5, n5), _a(t5, e5, n5));
      } }, d22 = null, f2 = null, p22 = Error(`This is not a real error. It's an implementation detail of React's selective hydration feature. If this leaks into userspace, it's a bug in React. Please file an issue.`), m2 = false, h22 = {}, g22 = {}, _22 = {}, v22 = {}, y22 = false, b22 = {}, x22 = {}, S22 = {}, C22 = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null }, w22 = false, T22 = null;
      T22 = /* @__PURE__ */ new Set();
      var E22 = false, D22 = null, O22 = null, k22 = 0, A22 = /* @__PURE__ */ new Map(), j22 = {}, M22 = 0, N22 = 1, P22 = 2, F22 = false, I22 = false, L2 = false, R2 = false, z2 = typeof WeakSet == `function` ? WeakSet : Set, B2 = null, V2 = null, H2 = null, U2 = false, W2 = false, G2 = false, K2 = false, q2 = null, J2 = false, Y2 = null, X2 = false, Z2 = 8192, Q2 = { getCacheForType: function(e5) {
        var t5 = mi(_0), n5 = t5.data.get(e5);
        return n5 === void 0 && (n5 = e5(), t5.data.set(e5, n5)), n5;
      }, cacheSignal: function() {
        return mi(_0).controller.signal;
      }, getOwner: function() {
        return ph;
      } };
      if (typeof Symbol == `function` && Symbol.for) {
        var $2 = Symbol.for;
        $2(`selector.component`), $2(`selector.has_pseudo_class`), $2(`selector.role`), $2(`selector.test_id`), $2(`selector.text`);
      }
      var e4 = [], t4 = typeof WeakMap == `function` ? WeakMap : Map, n4 = 0, r4 = 2, i4 = 4, a4 = 0, o4 = 1, s4 = 2, c4 = 3, l4 = 4, u4 = 6, d4 = 5, f4 = n4, p4 = null, Q = null, $ = 0, m4 = 0, h4 = 1, g4 = 2, _4 = 3, v4 = 4, y4 = 5, b4 = 6, x4 = 7, S4 = 8, C4 = 9, w4 = m4, T4 = null, E4 = false, D4 = false, O4 = false, k4 = 0, A4 = a4, j4 = 0, M4 = 0, N4 = 0, P4 = 0, F4 = 0, I4 = null, L4 = null, R4 = false, z4 = 0, B4 = 0, V4 = 300, H4 = 1 / 0, U4 = 500, W4 = null, G4 = null, K4 = null, q4 = 0, J4 = 1, Y4 = 2, X4 = 3, Z4 = 0, Q4 = 1, $4 = 2, e3 = 3, t3 = 4, n3 = 5, r3 = 0, i3 = null, a3 = null, o3 = 0, s3 = 0, c3 = -0, l3 = null, u3 = null, d3 = null, f3 = null, p3 = null, m3 = null, h3 = q4, g3 = null, _3 = 50, v3 = 0, y3 = null, b3 = false, x3 = false, S3 = 50, C3 = 0, w3 = null, T3 = false, E3 = false, D3 = null, O3 = false, k3 = /* @__PURE__ */ new Set(), A3 = {}, j3 = null, M3 = null, N3 = false, P3 = false, F3 = false, I3 = false, L3 = 0, R3 = {};
      (function() {
        for (var e5 = 0; e5 < c1.length; e5++) {
          var t5 = c1[e5], n5 = t5.toLowerCase();
          t5 = t5[0].toUpperCase() + t5.slice(1), $n(n5, `on` + t5);
        }
        $n(e1, `onAnimationEnd`), $n(t1, `onAnimationIteration`), $n(n1, `onAnimationStart`), $n(`dblclick`, `onDoubleClick`), $n(`focusin`, `onFocus`), $n(`focusout`, `onBlur`), $n(r1, `onTransitionRun`), $n(i1, `onTransitionStart`), $n(a1, `onTransitionCancel`), $n(o1, `onTransitionEnd`);
      })(), ct2(`onMouseEnter`, [`mouseout`, `mouseover`]), ct2(`onMouseLeave`, [`mouseout`, `mouseover`]), ct2(`onPointerEnter`, [`pointerout`, `pointerover`]), ct2(`onPointerLeave`, [`pointerout`, `pointerover`]), st2(`onChange`, `change click focusin focusout input keydown keyup selectionchange`.split(` `)), st2(`onSelect`, `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)), st2(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]), st2(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)), st2(`onCompositionStart`, `compositionstart focusout keydown keypress keyup mousedown`.split(` `)), st2(`onCompositionUpdate`, `compositionupdate focusout keydown keypress keyup mousedown`.split(` `));
      var z3 = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `), B3 = new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(z3)), V3 = `_reactListening` + Math.random().toString(36).slice(2), H3 = false, U3 = false, W3 = false, G3 = false, K3 = false, q3 = false, J3 = false, Y3 = {}, X3 = /\r\n?/g, Z3 = /\u0000|\uFFFD/g, Q3 = `http://www.w3.org/1999/xlink`, $3 = `http://www.w3.org/XML/1998/namespace`, e6 = {}, t6 = `javascript:throw new Error('React form unexpectedly submitted.')`, n6 = `suppressHydrationWarning`, r6 = `&`, i6 = `/&`, a6 = `$`, o6 = `/$`, s6 = `$?`, c6 = `$~`, l6 = `$!`, u6 = `html`, d6 = `body`, f6 = `head`, p6 = `F!`, m6 = `F`, h6 = `loading`, g6 = `style`, _6 = 0, v6 = 1, y6 = 2, b6 = null, x6 = null, S6 = false, C6 = { dialog: true, webview: true }, w6 = null, T6 = void 0, E6 = typeof setTimeout == `function` ? setTimeout : void 0, D6 = typeof clearTimeout == `function` ? clearTimeout : void 0, O6 = -1, k6 = typeof Promise == `function` ? Promise : void 0, A6 = typeof requestAnimationFrame == `function` ? requestAnimationFrame : E6, j6 = typeof queueMicrotask == `function` ? queueMicrotask : k6 === void 0 ? E6 : function(e5) {
        return k6.resolve(null).then(e5).catch(ef);
      }, M6 = 500;
      kf.prototype.animate = function(e5, t5) {
        return t5 = typeof t5 == `number` ? { duration: t5 } : B({}, t5), t5.pseudoElement = this._selector, this._scope.animate(e5, t5);
      }, kf.prototype.getAnimations = function() {
        for (var e5 = this._scope, t5 = this._selector, n5 = e5.getAnimations({ subtree: true }), r5 = [], i5 = 0; i5 < n5.length; i5++) {
          var a5 = n5[i5].effect;
          a5 !== null && a5.target === e5 && a5.pseudoElement === t5 && r5.push(n5[i5]);
        }
        return r5;
      }, kf.prototype.getComputedStyle = function() {
        return getComputedStyle(this._scope, this._selector);
      }, jf.prototype.addEventListener = function(e5, t5, n5) {
        var r5 = null, i5 = null;
        if (!(n5 != null && typeof n5 != `boolean` && (r5 = n5.signal || null, r5 !== null && r5.aborted))) {
          this._eventListeners === null && (this._eventListeners = []);
          var a5 = this._eventListeners;
          if (If(a5, e5, t5, n5) === -1) {
            var o5 = this, s5 = t5;
            n5 != null && typeof n5 != `boolean` && true === n5.once && (s5 = function(r7) {
              o5.removeEventListener(e5, t5, n5), typeof t5 == `function` ? t5.call(this, r7) : t5.handleEvent(r7);
            }), r5 !== null && (i5 = o5.removeEventListener.bind(o5, e5, t5, n5), r5.addEventListener(`abort`, i5, { once: true }), i5 = r5.removeEventListener.bind(r5, `abort`, i5)), r5 = Pf(n5), a5.push({ type: e5, listener: t5, optionsOrUseCapture: n5, attachedListener: s5, cleanup: i5 }), ae2(this._fragmentFiber, Mf, e5, s5, r5);
          }
          this._eventListeners = a5;
        }
      }, jf.prototype.removeEventListener = function(e5, t5, n5) {
        var r5 = this._eventListeners;
        if (r5 !== null && (t5 = If(r5, e5, t5, n5), t5 !== -1)) {
          var i5 = r5[t5];
          n5 = i5.attachedListener;
          var a5 = i5.cleanup;
          i5 = Pf(i5.optionsOrUseCapture), ae2(this._fragmentFiber, Nf, e5, n5, i5), r5.splice(t5, 1), a5 !== null && a5();
        }
      }, jf.prototype.dispatchEvent = function(e5) {
        var t5 = se2(this._fragmentFiber);
        if (t5 === null) return true;
        t5 = de2(t5);
        var n5 = this._eventListeners;
        if (n5 !== null && 0 < n5.length || !e5.bubbles) {
          var r5 = t5.nodeType === 9 ? t5.createComment(``) : document.createTextNode(``);
          if (n5) for (var i5 = 0; i5 < n5.length; i5++) {
            var a5 = n5[i5];
            r5.addEventListener(a5.type, a5.attachedListener, Pf(a5.optionsOrUseCapture));
          }
          if (t5.appendChild(r5), e5 = r5.dispatchEvent(e5), n5) for (i5 = 0; i5 < n5.length; i5++) a5 = n5[i5], r5.removeEventListener(a5.type, a5.attachedListener, Pf(a5.optionsOrUseCapture));
          return t5.removeChild(r5), e5;
        }
        return t5.dispatchEvent(e5);
      }, jf.prototype.focus = function(e5) {
        oe2(this._fragmentFiber.child, true, Lf, e5, void 0, void 0);
      }, jf.prototype.focusLast = function(e5) {
        var t5 = [];
        oe2(this._fragmentFiber.child, true, Rf, t5, void 0, void 0);
        for (var n5 = t5.length - 1; 0 <= n5 && !Lf(t5[n5], e5); n5--) ;
      }, jf.prototype.blur = function() {
        var e5 = se2(this._fragmentFiber);
        e5 !== null && (e5 = de2(e5), e5 = Gd(e5).activeElement, e5 !== null && ae2(this._fragmentFiber, zf, e5));
      }, jf.prototype.observeUsing = function(e5) {
        var t5 = false, n5 = false;
        ae2(this._fragmentFiber, function(e7) {
          if (e7.tag === 6) t5 = true;
          else return n5 = true;
          return false;
        }), t5 && !n5 && console.error(`observeUsing() was called on a FragmentInstance with only text children. Observers do not work on text nodes.`), this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e5), ae2(this._fragmentFiber, Bf, e5);
      }, jf.prototype.unobserveUsing = function(e5) {
        var t5 = this._observers;
        if (t5 !== null && t5.has(e5)) {
          t5.delete(e5), ae2(this._fragmentFiber, Vf, e5);
          for (var n5 = t5 = 0; n5 < N6.length; n5++) {
            var r5 = N6[n5];
            r5.fragmentInstance === this && r5.observer === e5 ? e5.unobserve(r5.instance) : N6[t5++] = r5;
          }
          N6.length = t5;
        } else console.error(`You are calling unobserveUsing() with an observer that is not being observed with this fragment instance. First attach the observer with observeUsing()`);
      };
      var N6 = [], P6 = false;
      jf.prototype.getClientRects = function() {
        var e5 = [];
        return ae2(this._fragmentFiber, Uf, e5), e5;
      }, jf.prototype.getRootNode = function(e5) {
        var t5 = se2(this._fragmentFiber);
        return t5 === null ? this : de2(t5).getRootNode(e5);
      }, jf.prototype.compareDocumentPosition = function(e5) {
        var t5 = se2(this._fragmentFiber);
        if (t5 === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        var n5 = [];
        ae2(this._fragmentFiber, Rf, n5);
        var r5 = de2(t5);
        if (n5.length === 0) {
          if (t5 = r5, ce2(this._fragmentFiber)) {
            e: {
              for (n5 = this._fragmentFiber.return; n5 !== null; ) {
                if (n5.tag === 4) {
                  n5 = n5.stateNode.containerInfo;
                  break e;
                }
                if (n5.tag === 3 || n5.tag === 5 || n5.tag === 27) break;
                n5 = n5.return;
              }
              n5 = null;
            }
            n5 != null && (t5 = n5);
          }
          n5 = this._fragmentFiber;
          var i5 = r5 = t5.compareDocumentPosition(e5);
          return t5 === e5 ? i5 = Node.DOCUMENT_POSITION_CONTAINS : r5 & Node.DOCUMENT_POSITION_CONTAINED_BY && (n5 = le2(n5)[1], n5 === null ? i5 = Node.DOCUMENT_POSITION_PRECEDING : (e5 = de2(n5).compareDocumentPosition(e5), i5 = e5 === 0 || e5 & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i5 |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
        }
        t5 = de2(n5[0]), i5 = de2(n5[n5.length - 1]);
        var a5 = ce2(this._fragmentFiber) ? t5.parentElement : r5;
        if (a5 == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        r5 = a5.compareDocumentPosition(t5) & Node.DOCUMENT_POSITION_CONTAINED_BY, a5 = a5.compareDocumentPosition(i5) & Node.DOCUMENT_POSITION_CONTAINED_BY;
        var o5 = t5.compareDocumentPosition(e5), s5 = i5.compareDocumentPosition(e5), c5 = o5 & Node.DOCUMENT_POSITION_CONTAINED_BY || s5 & Node.DOCUMENT_POSITION_CONTAINED_BY;
        return s5 = r5 && a5 && o5 & Node.DOCUMENT_POSITION_FOLLOWING && s5 & Node.DOCUMENT_POSITION_PRECEDING, t5 = r5 && t5 === e5 || a5 && i5 === e5 || c5 || s5 ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r5 && t5 === e5 || !a5 && i5 === e5 ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o5, t5 & Node.DOCUMENT_POSITION_DISCONNECTED || t5 & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Wf(t5, this._fragmentFiber, n5[0], n5[n5.length - 1], e5) ? t5 : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
      }, jf.prototype.scrollIntoView = function(e5) {
        if (typeof e5 == `object`) throw Error(`FragmentInstance.scrollIntoView() does not support scrollIntoViewOptions. Use the alignToTop boolean instead.`);
        var t5 = [];
        ae2(this._fragmentFiber, Rf, t5);
        var n5 = false !== e5;
        if (t5.length === 0) {
          var r5 = le2(this._fragmentFiber);
          if (r5 = n5 ? r5[1] || r5[0] || se2(this._fragmentFiber) : r5[0] || r5[1], r5 === null) return;
          if (r5.tag === 6) {
            e5 = de2(r5), Gf(e5, n5);
            return;
          }
          if (r5 = de2(r5), r5.nodeType !== 9) {
            if (r5.nodeType === 11) {
              n5 = `host` in r5 ? r5.host : null, n5 === null ? console.warn(`You are attempting to scroll a FragmentInstance that is only mounted inside a detached DocumentFragment. No scroll was performed.`) : n5.scrollIntoView(e5);
              return;
            }
            r5.scrollIntoView(e5);
          }
        }
        for (r5 = n5 ? t5.length - 1 : 0; r5 !== (n5 ? -1 : t5.length); ) {
          var i5 = t5[r5];
          i5.tag === 6 ? (i5 = de2(i5), Gf(i5, n5)) : de2(i5).scrollIntoView(e5), r5 += n5 ? -1 : 1;
        }
      };
      var F6 = null, I6 = 0, L6 = 1, R6 = 2, z6 = 3, B6 = 4, V6 = /* @__PURE__ */ new Map(), H6 = /* @__PURE__ */ new Set(), U6 = Km.d;
      Km.d = { f: function() {
        var e5 = U6.f(), t5 = au();
        return e5 || t5;
      }, r: function(e5) {
        var t5 = F2(e5);
        t5 !== null && t5.tag === 5 && t5.type === `form` ? es(t5) : U6.r(e5);
      }, D: function(e5) {
        U6.D(e5), vp(`dns-prefetch`, e5, null);
      }, C: function(e5, t5) {
        U6.C(e5, t5), vp(`preconnect`, e5, t5);
      }, L: function(e5, t5, n5) {
        U6.L(e5, t5, n5);
        var r5 = W6;
        if (r5 && e5 && t5) {
          var i5 = `link[rel="preload"][as="` + xt(t5) + `"]`;
          t5 === `image` && n5 && n5.imageSrcSet ? (i5 += `[imagesrcset="` + xt(n5.imageSrcSet) + `"]`, typeof n5.imageSizes == `string` && (i5 += `[imagesizes="` + xt(n5.imageSizes) + `"]`)) : i5 += `[href="` + xt(e5) + `"]`;
          var a5 = i5;
          switch (t5) {
            case `style`:
              a5 = xp(e5);
              break;
            case `script`:
              a5 = Tp(e5);
          }
          if (!(V6.has(a5) || (e5 = B({ rel: `preload`, href: t5 === `image` && n5 && n5.imageSrcSet ? void 0 : e5, as: t5 }, n5), V6.set(a5, e5), r5.querySelector(i5) !== null || t5 === `style` && r5.querySelector(Sp(a5)) || t5 === `script` && r5.querySelector(Ep(a5))))) {
            var o5 = r5.createElement(`link`);
            jd(o5, `link`, e5), t5 === `style` && (o5[Qh] = true, o5.onload = o5.onerror = function() {
              I2(o5);
            }), ot2(o5), r5.head.appendChild(o5);
          }
        }
      }, m: function(e5, t5) {
        U6.m(e5, t5);
        var n5 = W6;
        if (n5 && e5) {
          var r5 = t5 && typeof t5.as == `string` ? t5.as : `script`, i5 = `link[rel="modulepreload"][as="` + xt(r5) + `"][href="` + xt(e5) + `"]`, a5 = i5;
          switch (r5) {
            case `audioworklet`:
            case `paintworklet`:
            case `serviceworker`:
            case `sharedworker`:
            case `worker`:
            case `script`:
              a5 = Tp(e5);
          }
          if (!V6.has(a5) && (e5 = B({ rel: `modulepreload`, href: e5 }, t5), V6.set(a5, e5), n5.querySelector(i5) === null)) {
            switch (r5) {
              case `audioworklet`:
              case `paintworklet`:
              case `serviceworker`:
              case `sharedworker`:
              case `worker`:
              case `script`:
                if (n5.querySelector(Ep(a5))) return;
            }
            r5 = n5.createElement(`link`), jd(r5, `link`, e5), ot2(r5), n5.head.appendChild(r5);
          }
        }
      }, X: function(e5, t5) {
        U6.X(e5, t5);
        var n5 = W6;
        if (n5 && e5) {
          var r5 = at2(n5).hoistableScripts, i5 = Tp(e5), a5 = r5.get(i5);
          a5 || (a5 = n5.querySelector(Ep(i5)), a5 || (e5 = B({ src: e5, async: true }, t5), (t5 = V6.get(i5)) && Ap(e5, t5), a5 = n5.createElement(`script`), ot2(a5), jd(a5, `link`, e5), n5.head.appendChild(a5)), a5 = { type: `script`, instance: a5, count: 1, state: null }, r5.set(i5, a5));
        }
      }, S: function(e5, t5, n5) {
        U6.S(e5, t5, n5);
        var r5 = W6;
        if (r5 && e5) {
          var i5 = at2(r5).hoistableStyles, a5 = xp(e5);
          t5 ||= `default`;
          var o5 = i5.get(a5);
          if (!o5) {
            var s5 = { loading: I6, preload: null };
            if (o5 = r5.querySelector(Sp(a5))) s5.loading = L6 | B6;
            else {
              e5 = B({ rel: `stylesheet`, href: e5, "data-precedence": t5 }, n5), (n5 = V6.get(a5)) && kp(e5, n5);
              var c5 = o5 = r5.createElement(`link`);
              ot2(c5), jd(c5, `link`, e5), c5._p = new Promise(function(e7, t7) {
                c5.onload = e7, c5.onerror = t7;
              }), c5.addEventListener(`load`, function() {
                s5.loading |= L6;
              }), c5.addEventListener(`error`, function() {
                s5.loading |= R6;
              }), s5.loading |= B6, Op(o5, t5, r5);
            }
            o5 = { type: `stylesheet`, instance: o5, count: 1, state: s5 }, i5.set(a5, o5);
          }
        }
      }, M: function(e5, t5) {
        U6.M(e5, t5);
        var n5 = W6;
        if (n5 && e5) {
          var r5 = at2(n5).hoistableScripts, i5 = Tp(e5), a5 = r5.get(i5);
          a5 || (a5 = n5.querySelector(Ep(i5)), a5 || (e5 = B({ src: e5, async: true, type: `module` }, t5), (t5 = V6.get(i5)) && Ap(e5, t5), a5 = n5.createElement(`script`), ot2(a5), jd(a5, `link`, e5), n5.head.appendChild(a5)), a5 = { type: `script`, instance: a5, count: 1, state: null }, r5.set(i5, a5));
        }
      } };
      var W6 = typeof document > `u` ? null : document, G6 = null, K6 = 6e4, q6 = 800, J6 = 500, Y6 = 0, X6 = null, Z6 = null, Q6 = qm, $6 = { $$typeof: Mm, Provider: null, Consumer: null, _currentValue: Q6, _currentValue2: Q6, _threadCount: 0 }, eb = `%c%s%c`, tb = `background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px`, nb = ``, rb = ` `, ib = Function.prototype.bind, ab = false, ob = null, sb = null, cb = null, lb = null, ub = null, db = null, fb = null, pb = null, mb = null, hb = null;
      ob = function(e5, r5, i5, a5) {
        r5 = t2(e5, r5), r5 !== null && (i5 = n2(r5.memoizedState, i5, 0, a5), r5.memoizedState = i5, r5.baseState = i5, e5.memoizedProps = B({}, e5.memoizedProps), i5 = wr(e5, 2), i5 !== null && eu(i5, e5, 2));
      }, sb = function(e5, n5, r5) {
        n5 = t2(e5, n5), n5 !== null && (r5 = a2(n5.memoizedState, r5, 0), n5.memoizedState = r5, n5.baseState = r5, e5.memoizedProps = B({}, e5.memoizedProps), r5 = wr(e5, 2), r5 !== null && eu(r5, e5, 2));
      }, cb = function(e5, n5, i5, a5) {
        n5 = t2(e5, n5), n5 !== null && (i5 = r2(n5.memoizedState, i5, a5), n5.memoizedState = i5, n5.baseState = i5, e5.memoizedProps = B({}, e5.memoizedProps), i5 = wr(e5, 2), i5 !== null && eu(i5, e5, 2));
      }, lb = function(e5, t5, r5) {
        e5.pendingProps = n2(e5.memoizedProps, t5, 0, r5), e5.alternate && (e5.alternate.pendingProps = e5.pendingProps), t5 = wr(e5, 2), t5 !== null && eu(t5, e5, 2);
      }, ub = function(e5, t5) {
        e5.pendingProps = a2(e5.memoizedProps, t5, 0), e5.alternate && (e5.alternate.pendingProps = e5.pendingProps), t5 = wr(e5, 2), t5 !== null && eu(t5, e5, 2);
      }, db = function(e5, t5, n5) {
        e5.pendingProps = r2(e5.memoizedProps, t5, n5), e5.alternate && (e5.alternate.pendingProps = e5.pendingProps), t5 = wr(e5, 2), t5 !== null && eu(t5, e5, 2);
      }, fb = function(e5) {
        var t5 = wr(e5, 2);
        t5 !== null && eu(t5, e5, 2);
      }, pb = function(e5) {
        var t5 = Ye2(), n5 = wr(e5, t5);
        n5 !== null && eu(n5, e5, t5);
      }, mb = function(e5) {
        s2 = e5;
      }, hb = function(e5) {
        o2 = e5;
      };
      var gb = true, _b = null, vb = false, yb = null, bb = null, xb = null, Sb = /* @__PURE__ */ new Map(), Cb = /* @__PURE__ */ new Map(), wb = [], Tb = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `), Eb = null;
      if (vm.prototype.render = _m.prototype.render = function(e5) {
        var t5 = this._internalRoot;
        if (t5 === null) throw Error(`Cannot update an unmounted root.`);
        var n5 = arguments;
        typeof n5[1] == `function` ? console.error(`does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().`) : b2(n5[1]) ? console.error(`You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root.`) : n5[1] !== void 0 && console.error(`You passed a second argument to root.render(...) but it only accepts one argument.`), n5 = e5;
        var r5 = t5.current;
        Jp(r5, Zl(r5), n5, t5, null, null);
      }, vm.prototype.unmount = _m.prototype.unmount = function() {
        var e5 = arguments;
        if (typeof e5[0] == `function` && console.error(`does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().`), e5 = this._internalRoot, e5 !== null) {
          this._internalRoot = null;
          var t5 = e5.containerInfo;
          (f4 & (r4 | i4)) !== n4 && console.error(`Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition.`), Jp(e5.current, 2, null, e5, null, null), au(), t5[Kh] = null;
        }
      }, vm.prototype.unstable_scheduleHydration = function(e5) {
        if (e5) {
          var t5 = N2();
          e5 = { blockedOn: null, target: e5, priority: t5 };
          for (var n5 = 0; n5 < wb.length && t5 !== 0 && t5 < wb[n5].priority; n5++) ;
          wb.splice(n5, 0, e5), n5 === 0 && lm(e5);
        }
      }, (function() {
        var e5 = xm.version;
        if (e5 !== `19.3.1`) throw Error(`Incompatible React versions: The "react" and "react-dom" packages must have the exact same version. Instead got:
  - react:      ` + (e5 + `
  - react-dom:  19.3.1
Learn more: https://react.dev/warnings/version-mismatch`));
      })(), typeof Map == `function` && Map.prototype != null && typeof Map.prototype.forEach == `function` && typeof Set == `function` && Set.prototype != null && typeof Set.prototype.clear == `function` && typeof Set.prototype.forEach == `function` || console.error(`React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://react.dev/link/react-polyfills`), Km.findDOMNode = function(e5) {
        var t5 = e5._reactInternals;
        if (t5 === void 0) throw typeof e5.render == `function` ? Error(`Unable to find node on an unmounted component.`) : (e5 = Object.keys(e5).join(`,`), Error(`Argument appears to not be a ReactComponent. Keys: ` + e5));
        return e5 = x2(t5), e5 = e5 === null ? null : ie2(e5), e5 = e5 === null ? null : e5.stateNode, e5;
      }, !(function() {
        var e5 = { bundleType: 1, version: `19.3.1`, rendererPackageName: `react-dom`, currentDispatcherRef: V, reconcilerVersion: `19.3.1` };
        return e5.overrideHookState = ob, e5.overrideHookStateDeletePath = sb, e5.overrideHookStateRenamePath = cb, e5.overrideProps = lb, e5.overridePropsDeletePath = ub, e5.overridePropsRenamePath = db, e5.scheduleUpdate = fb, e5.scheduleRetry = pb, e5.setErrorHandler = mb, e5.setSuspenseHandler = hb, e5.scheduleRefresh = v2, e5.scheduleRoot = _2, e5.setRefreshHandler = y2, e5.getCurrentFiber = $p, Ue2(e5);
      })() && e_ && window.top === window.self && (-1 < navigator.userAgent.indexOf(`Chrome`) && navigator.userAgent.indexOf(`Edge`) === -1 || -1 < navigator.userAgent.indexOf(`Firefox`))) {
        var Db = window.location.protocol;
        /^(https?|file):$/.test(Db) && console.info(`%cDownload the React DevTools for a better development experience: https://react.dev/link/react-devtools` + (Db === `file:` ? `
You might need to use a local HTTP server (instead of file://): https://react.dev/link/react-devtools-faq` : ``), `font-weight:bold`);
      }
      e2.createRoot = function(e5, t5) {
        if (!b2(e5)) throw Error(`Target container is not a DOM element.`);
        ym(e5);
        var n5 = false, r5 = ``, i5 = bs, a5 = xs, o5 = Ss;
        return t5 != null && (t5.hydrate ? console.warn(`hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead.`) : typeof t5 == `object` && t5 && t5.$$typeof === Em && console.error(`You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:

  let root = createRoot(domContainer);
  root.render(<App />);`), true === t5.unstable_strictMode && (n5 = true), t5.identifierPrefix !== void 0 && (r5 = t5.identifierPrefix), t5.onUncaughtError !== void 0 && (i5 = t5.onUncaughtError), t5.onCaughtError !== void 0 && (a5 = t5.onCaughtError), t5.onRecoverableError !== void 0 && (o5 = t5.onRecoverableError)), t5 = Kp(e5, 1, false, null, null, n5, r5, null, i5, a5, o5, gm), e5[Kh] = t5.current, pd(e5), new _m(t5);
      }, e2.hydrateRoot = function(e5, t5, n5) {
        if (!b2(e5)) throw Error(`Target container is not a DOM element.`);
        ym(e5), t5 === void 0 && console.error(`Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)`);
        var r5 = false, i5 = ``, a5 = bs, o5 = xs, s5 = Ss, c5 = null;
        return n5 != null && (true === n5.unstable_strictMode && (r5 = true), n5.identifierPrefix !== void 0 && (i5 = n5.identifierPrefix), n5.onUncaughtError !== void 0 && (a5 = n5.onUncaughtError), n5.onCaughtError !== void 0 && (o5 = n5.onCaughtError), n5.onRecoverableError !== void 0 && (s5 = n5.onRecoverableError), n5.formState !== void 0 && (c5 = n5.formState)), t5 = Kp(e5, 1, true, t5, n5 ?? null, r5, i5, c5, a5, o5, s5, gm), t5.context = qp(null), n5 = t5.current, r5 = Zl(n5), r5 = j2(r5), i5 = ha(r5), i5.callback = null, ga(n5, i5, r5), Si(r5, `hydrateRoot()`, null), n5 = r5, t5.current.lanes = n5, Xe2(t5, n5), Qu(t5), e5[Kh] = t5.current, pd(e5), new vm(t5);
      }, e2.version = `19.3.1`, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == `function` && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
    })();
  }));
  var g = o(((e2, t2) => {
    t2.exports = h();
  }));
  var _ = c(f());
  var v = g();
  var y = [{ id: `burgers`, name: { en: `Burgers & Sandwiches`, ar: `\u0627\u0644\u0628\u0631\u062C\u0631 \u0648\u0627\u0644\u0633\u0627\u0646\u062F\u0648\u062A\u0634\u0627\u062A` }, subtitle: { en: `200g beef burgers, crispy chicken & seafood \xB7 served with fries & coleslaw`, ar: `\u0628\u0631\u062C\u0631 \u0644\u062D\u0645 \u0662\u0660\u0660 \u062C\u0645\u060C \u062A\u0634\u064A\u0643\u0646 \u0643\u0631\u0633\u0628\u064A \u0648\u0633\u064A \u0641\u0648\u062F \xB7 \u062A\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648` } }, { id: `pizza`, name: { en: `Pizza`, ar: `\u0627\u0644\u0628\u064A\u062A\u0632\u0627` }, subtitle: { en: `Cheese lovers, meat, chicken, seafood & special pizzas`, ar: `\u0639\u0634\u0627\u0642 \u0627\u0644\u062C\u0628\u0646\u060C \u0627\u0644\u0644\u062D\u0648\u0645\u060C \u0627\u0644\u062F\u062C\u0627\u062C\u060C \u0627\u0644\u0645\u0623\u0643\u0648\u0644\u0627\u062A \u0627\u0644\u0628\u062D\u0631\u064A\u0629\u060C \u0648\u0627\u0644\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u062E\u0627\u0635\u0629` } }, { id: `pasta`, name: { en: `Pasta & Tawagen`, ar: `\u0627\u0644\u0628\u0627\u0633\u062A\u0627 \u0648\u0627\u0644\u0637\u0648\u0627\u062C\u0646` }, subtitle: { en: `Signature P&B casseroles served with garlic mozzarella bread`, ar: `\u0637\u0648\u0627\u062C\u0646 P&B \u0627\u0644\u0645\u0645\u064A\u0632\u0629 \u062A\u0642\u062F\u0645 \u0645\u0639 \u062E\u0628\u0632\u0646\u0627 \u0627\u0644\u0637\u0627\u0632\u062C \u0628\u0627\u0644\u062B\u0648\u0645 \u0648\u0627\u0644\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627` } }, { id: `appetizers`, name: { en: `Appetizers & Fries`, ar: `\u0627\u0644\u0645\u0642\u0628\u0644\u0627\u062A \u0648\u0627\u0644\u0628\u0637\u0627\u0637\u0633` }, subtitle: { en: `French fries, cheddar fries, mozzarella sticks, onion rings & coleslaw`, ar: `\u0628\u0637\u0627\u0637\u0633 \u0645\u062D\u0645\u0631\u0629\u060C \u0628\u0637\u0627\u0637\u0633 \u0634\u064A\u062F\u0631\u060C \u0623\u0635\u0627\u0628\u0639 \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627\u060C \u062D\u0644\u0642\u0627\u062A \u0628\u0635\u0644 \u0648\u0643\u0648\u0644 \u0633\u0644\u0648` } }, { id: `sauces`, name: { en: `Sauces`, ar: `\u0627\u0644\u0635\u0648\u0635\u0627\u062A` }, subtitle: { en: `Signature P&B sauce, ranch, cheddar, BBQ & more`, ar: `\u0635\u0648\u0635 P&B\u060C \u0631\u0627\u0646\u0634\u060C \u0634\u064A\u062F\u0631\u060C \u0628\u0627\u0631\u0628\u0643\u064A\u0648 \u0648\u0627\u0644\u0645\u0632\u064A\u062F` } }, { id: `waffles`, name: { en: `Waffles`, ar: `\u0627\u0644\u0648\u0627\u0641\u0644` }, subtitle: { en: `Chocolate, fruit, Lotus & signature P&B waffles`, ar: `\u0648\u0627\u0641\u0644 \u0634\u064A\u0643\u0648\u0644\u0627\u062A\u0629\u060C \u0641\u0648\u0627\u0643\u0647\u060C \u0644\u0648\u062A\u0633 \u0648\u0648\u0627\u0641\u0644 P&B` } }, { id: `drinks`, name: { en: `Drinks`, ar: `\u0627\u0644\u0645\u0634\u0631\u0648\u0628\u0627\u062A` }, subtitle: { en: `Soft drinks & mineral water`, ar: `\u0645\u0634\u0631\u0648\u0628\u0627\u062A \u063A\u0627\u0632\u064A\u0629 \u0648\u0645\u064A\u0627\u0647 \u0645\u0639\u062F\u0646\u064A\u0629` } }];
  var b = [{ id: `sauce-pb`, label: { en: `Add P&B Sauce`, ar: `\u0625\u0636\u0627\u0641\u0629 \u0635\u0648\u0635 P&B` }, price: 10 }, { id: `sauce-cheddar`, label: { en: `Add Cheddar Sauce`, ar: `\u0625\u0636\u0627\u0641\u0629 \u0635\u0648\u0635 \u0634\u064A\u062F\u0631` }, price: 10 }, { id: `sauce-ranch`, label: { en: `Add Ranch Sauce`, ar: `\u0625\u0636\u0627\u0641\u0629 \u0635\u0648\u0635 \u0631\u0627\u0646\u0634` }, price: 10 }, { id: `sauce-bbq`, label: { en: `Add BBQ Sauce`, ar: `\u0625\u0636\u0627\u0641\u0629 \u0635\u0648\u0635 \u0628\u0627\u0631\u0628\u0643\u064A\u0648` }, price: 10 }, { id: `sauce-thousand`, label: { en: `Add Thousand Island`, ar: `\u0625\u0636\u0627\u0641\u0629 \u0635\u0648\u0635 \u062B\u0627\u0648\u0632\u0646\u062F \u0623\u064A\u0644\u0627\u0646\u062F` }, price: 10 }, { id: `sauce-honey-mustard`, label: { en: `Add Honey Mustard`, ar: `\u0625\u0636\u0627\u0641\u0629 \u0645\u0633\u0637\u0631\u062F\u0629 \u0628\u0627\u0644\u0639\u0633\u0644` }, price: 10 }, { id: `sauce-sweet-chili`, label: { en: `Add Sweet Chili`, ar: `\u0625\u0636\u0627\u0641\u0629 \u0635\u0648\u0635 \u0633\u0648\u064A\u062A \u0634\u064A\u0644\u064A` }, price: 10 }];
  function ee(e2, t2, n2) {
    return [{ id: `small`, label: { en: `Small (${e2} EGP)`, ar: `\u0635\u063A\u064A\u0631 (${e2} \u062C.\u0645)` }, priceDelta: 0 }, { id: `medium`, label: { en: `Medium (${t2} EGP)`, ar: `\u0648\u0633\u0637 (${t2} \u062C.\u0645)` }, priceDelta: t2 - e2 }, { id: `large`, label: { en: `Large (${n2} EGP)`, ar: `\u0643\u0628\u064A\u0631 (${n2} \u062C.\u0645)` }, priceDelta: n2 - e2 }];
  }
  var te = [{ id: `large`, label: { en: `Large Only`, ar: `\u062D\u062C\u0645 \u0643\u0628\u064A\u0631 \u0641\u0642\u0637` }, priceDelta: 0 }];
  var ne = `./src/assets/images/menu_burgers_1795843038387.jpg`;
  var re = `./src/assets/images/menu_crispy_chicken_1795843731987.jpg`;
  var x = `./src/assets/images/menu_pizza_1795843039028.jpg`;
  var ie = `./src/assets/images/menu_pizza_burger_1795843039777.jpg`;
  var ae = `./src/assets/images/menu_pasta_tawagen_1795843731145.jpg`;
  var oe = `./src/assets/images/menu_french_fries_1795843729983.jpg`;
  var se = `./src/assets/images/menu_cheddar_fries_1795843039728.jpg`;
  var ce = `./src/assets/images/menu_mozzarella_onion_1795843730165.jpg`;
  var le = `./src/assets/images/menu_sauces_1795843731865.jpg`;
  var ue = `./src/assets/images/menu_waffles_1795843039764.jpg`;
  var de = `./src/assets/images/menu_drinks_1795843732840.jpg`;
  var fe = [{ id: `classic-burger`, categoryId: `burgers`, subGroup: { en: `200g Beef Burger`, ar: `\u0628\u0631\u062C\u0631 \u0627\u0644\u0644\u062D\u0645 \u0662\u0660\u0660 \u062C\u0631\u0627\u0645` }, name: { en: `Classic Burger`, ar: `\u0643\u0644\u0627\u0633\u064A\u0643 \u0628\u0631\u062C\u0631` }, description: { en: `200g grilled beef burger patty, cheddar slice, onion, tomato & iceberg lettuce. Served with fries and coleslaw.`, ar: `\u0642\u0637\u0639\u0629 \u0628\u0631\u062C\u0631 \u0645\u0634\u0648\u064A\u0629 \u0662\u0660\u0660 \u062C\u0645\u060C \u0634\u0631\u064A\u062D\u0629 \u0634\u064A\u062F\u0631\u060C \u0628\u0635\u0644\u060C \u0637\u0645\u0627\u0637\u0645\u060C \u0648\u0643\u0627\u0628\u0648\u062A\u0634\u0627. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: ne, price: 90, options: [], extras: b, isVerifiedPopular: false }, { id: `burger-pizza`, categoryId: `burgers`, subGroup: { en: `200g Beef Burger`, ar: `\u0628\u0631\u062C\u0631 \u0627\u0644\u0644\u062D\u0645 \u0662\u0660\u0660 \u062C\u0631\u0627\u0645` }, name: { en: `Burger Pizza Sandwich`, ar: `\u0628\u0631\u062C\u0631 \u0628\u064A\u062A\u0632\u0627` }, description: { en: `200g grilled beef burger patty, grilled mozzarella cheese & pepperoni. Served with fries and coleslaw.`, ar: `\u0642\u0637\u0639\u0629 \u0628\u0631\u062C\u0631 \u0645\u0634\u0648\u064A\u0629\u060C \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627 \u0645\u0634\u0648\u064A\u0629\u060C \u0648\u0628\u064A\u0628\u0631\u0648\u0646\u064A. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: ie, price: 100, options: [], extras: b, isVerifiedPopular: true }, { id: `las-vegas-burger`, categoryId: `burgers`, subGroup: { en: `200g Beef Burger`, ar: `\u0628\u0631\u062C\u0631 \u0627\u0644\u0644\u062D\u0645 \u0662\u0660\u0660 \u062C\u0631\u0627\u0645` }, name: { en: `Las Vegas Burger`, ar: `\u0644\u0627\u0633 \u0641\u064A\u062C\u0627\u0633` }, description: { en: `200g grilled beef burger patty with cheddar slice and double layered topping. Served with fries and coleslaw.`, ar: `\u0642\u0637\u0639\u0629 \u0628\u0631\u062C\u0631 \u0645\u0634\u0648\u064A\u0629\u060C \u0634\u0631\u064A\u062D\u0629 \u0634\u064A\u062F\u0631\u060C \u0648\u0634\u0631\u064A\u062D\u062A\u064A\u0646. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: ne, price: 100, options: [], extras: b, isVerifiedPopular: false }, { id: `american-burger`, categoryId: `burgers`, subGroup: { en: `200g Beef Burger`, ar: `\u0628\u0631\u062C\u0631 \u0627\u0644\u0644\u062D\u0645 \u0662\u0660\u0660 \u062C\u0631\u0627\u0645` }, name: { en: `American Burger`, ar: `\u0623\u0645\u0631\u064A\u0643\u0627\u0646 \u0628\u0631\u062C\u0631` }, description: { en: `200g grilled beef burger patty, two American cheese slices & pickled cucumber. Served with fries and coleslaw.`, ar: `\u0642\u0637\u0639\u0629 \u0628\u0631\u062C\u0631 \u0645\u0634\u0648\u064A\u0629\u060C \u0634\u0631\u064A\u062D\u062A\u064A\u0646 \u062C\u0628\u0646\u0629 \u0623\u0645\u0631\u064A\u0643\u064A\u060C \u0648\u062E\u064A\u0627\u0631 \u0645\u062E\u0644\u0644. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: ne, price: 90, options: [], extras: b, isVerifiedPopular: false }, { id: `mexican-burger`, categoryId: `burgers`, subGroup: { en: `200g Beef Burger`, ar: `\u0628\u0631\u062C\u0631 \u0627\u0644\u0644\u062D\u0645 \u0662\u0660\u0660 \u062C\u0631\u0627\u0645` }, name: { en: `Mexican Burger`, ar: `\u0645\u0643\u0633\u064A\u0643\u0627\u0646 \u0628\u0631\u062C\u0631` }, description: { en: `200g grilled burger patty, cheddar slice, hot dog slices, grilled onion & tomato slices with BBQ sauce. Served with fries and coleslaw.`, ar: `\u0642\u0637\u0639\u0629 \u0628\u0631\u062C\u0631 \u0645\u0634\u0648\u064A\u0629\u060C \u0634\u0631\u064A\u062D\u0629 \u0634\u064A\u062F\u0631\u060C \u0634\u0631\u0627\u0626\u062D \u0627\u0644\u0647\u0648\u062A \u062F\u0648\u062C \u0645\u0639 \u0634\u0631\u0627\u0626\u062D \u0627\u0644\u0628\u0635\u0644 \u0648\u0627\u0644\u0637\u0645\u0627\u0637\u0645 \u0627\u0644\u0645\u0634\u0648\u064A\u0629 \u0645\u0639 \u0635\u0648\u0635 \u0627\u0644\u0628\u0627\u0631\u0628\u0643\u064A\u0648. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: ne, price: 100, options: [], extras: b, isVerifiedPopular: false }, { id: `denmark-burger`, categoryId: `burgers`, subGroup: { en: `200g Beef Burger`, ar: `\u0628\u0631\u062C\u0631 \u0627\u0644\u0644\u062D\u0645 \u0662\u0660\u0660 \u062C\u0631\u0627\u0645` }, name: { en: `Denmark Burger`, ar: `\u062F\u064A\u0646\u0645\u0627\u0631\u0643 \u0628\u0631\u062C\u0631` }, description: { en: `200g grilled beef burger patty, cheddar slice, Roquefort cheese & hot jalape\xF1o slices. Served with fries and coleslaw.`, ar: `\u0642\u0637\u0639\u0629 \u0628\u0631\u062C\u0631 \u0645\u0634\u0648\u064A\u0629\u060C \u0634\u0631\u064A\u062D\u0629 \u0634\u064A\u062F\u0631\u060C \u062C\u0628\u0646\u0629 \u0631\u064A\u0643\u0641\u0648\u0631\u062F\u060C \u0648\u0634\u0631\u0627\u0626\u062D \u0627\u0644\u0647\u0627\u0644\u0628\u064A\u0646\u0648 \u0627\u0644\u062D\u0627\u0631. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: ne, price: 100, options: [], extras: b, isVerifiedPopular: false }, { id: `cheese-sticks-burger`, categoryId: `burgers`, subGroup: { en: `200g Beef Burger`, ar: `\u0628\u0631\u062C\u0631 \u0627\u0644\u0644\u062D\u0645 \u0662\u0660\u0660 \u062C\u0631\u0627\u0645` }, name: { en: `Cheese Sticks Burger`, ar: `\u062A\u0634\u064A\u0632 \u0627\u0633\u062A\u064A\u0643\u0633 \u0628\u0631\u062C\u0631` }, description: { en: `200g grilled beef burger patty, cheddar slice, beef bacon & mozzarella sticks. Served with fries and coleslaw.`, ar: `\u0642\u0637\u0639\u0629 \u0628\u0631\u062C\u0631 \u0645\u0634\u0648\u064A\u0629\u060C \u0634\u0631\u064A\u062D\u0629 \u0634\u064A\u062F\u0631\u060C \u0628\u064A\u0641 \u0628\u064A\u0643\u0648\u0646\u060C \u0648\u0623\u0635\u0627\u0628\u0639 \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: ne, price: 100, options: [], extras: b, isVerifiedPopular: false }, { id: `onion-rings-burger`, categoryId: `burgers`, subGroup: { en: `200g Beef Burger`, ar: `\u0628\u0631\u062C\u0631 \u0627\u0644\u0644\u062D\u0645 \u0662\u0660\u0660 \u062C\u0631\u0627\u0645` }, name: { en: `Onion Rings Burger`, ar: `\u0623\u0648\u0646\u064A\u0648\u0646 \u0631\u064A\u0646\u062C\u0632 \u0628\u0631\u062C\u0631` }, description: { en: `200g grilled beef burger patty, cheddar slice & crispy fried onion rings. Served with fries and coleslaw.`, ar: `\u0642\u0637\u0639\u0629 \u0628\u0631\u062C\u0631 \u0645\u0634\u0648\u064A\u0629\u060C \u0634\u0631\u064A\u062D\u0629 \u0634\u064A\u062F\u0631\u060C \u0648\u062D\u0644\u0642\u0627\u062A \u0628\u0635\u0644 \u0645\u0642\u0644\u064A\u0629. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: ne, price: 100, options: [], extras: b, isVerifiedPopular: false }, { id: `double-burger`, categoryId: `burgers`, subGroup: { en: `200g Beef Burger`, ar: `\u0628\u0631\u062C\u0631 \u0627\u0644\u0644\u062D\u0645 \u0662\u0660\u0660 \u062C\u0631\u0627\u0645` }, name: { en: `Double Burger`, ar: `\u062F\u0628\u0644 \u0628\u0631\u062C\u0631` }, description: { en: `Two grilled beef burger patties, two cheddar slices, iceberg lettuce, pickled cucumber & onion. Served with fries and coleslaw.`, ar: `\u0642\u0637\u0639\u062A\u064A\u0646 \u0645\u0646 \u0627\u0644\u0628\u0631\u062C\u0631 \u0627\u0644\u0645\u0634\u0648\u064A\u060C \u0634\u0631\u064A\u062D\u062A\u064A\u0646 \u0634\u064A\u062F\u0631\u060C \u0643\u0627\u0628\u0648\u062A\u0634\u0627\u060C \u062E\u064A\u0627\u0631 \u0645\u062E\u0644\u0644\u060C \u0648\u0628\u0635\u0644. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: ne, price: 130, options: [], extras: b, isVerifiedPopular: true }, { id: `bacon-mushroom-man`, categoryId: `burgers`, subGroup: { en: `200g Beef Burger`, ar: `\u0628\u0631\u062C\u0631 \u0627\u0644\u0644\u062D\u0645 \u0662\u0660\u0660 \u062C\u0631\u0627\u0645` }, name: { en: `Bacon Mushroom Man`, ar: `\u0628\u064A\u0643\u0648\u0646 \u0645\u0634\u0631\u0648\u0645 \u0645\u0627\u0646` }, description: { en: `200g grilled beef burger patty, cheddar slice & beef bacon with saut\xE9ed mushrooms. Served with fries and coleslaw.`, ar: `\u0642\u0637\u0639\u0629 \u0628\u0631\u062C\u0631 \u0645\u0634\u0648\u064A\u0629\u060C \u0634\u0631\u064A\u062D\u0629 \u0634\u064A\u062F\u0631\u060C \u0648\u0628\u064A\u0641 \u0628\u064A\u0643\u0648\u0646 \u0645\u0639 \u0645\u0634\u0631\u0648\u0645 \u0633\u0648\u062A\u064A\u0647. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: ne, price: 100, options: [], extras: b, isVerifiedPopular: false }, { id: `chicken-hot-spicy`, categoryId: `burgers`, subGroup: { en: `Crispy Chicken`, ar: `\u062A\u0634\u064A\u0643\u0646 \u0643\u0631\u0633\u0628\u064A` }, name: { en: `Chicken Hot & Spicy`, ar: `\u062A\u0634\u064A\u0643\u0646 \u0647\u0648\u062A & \u0633\u0628\u0627\u064A\u0633\u064A` }, description: { en: `Spicy crispy chicken breast, grilled bacon, mozzarella, iceberg lettuce & jalape\xF1o. Served with fries and coleslaw.`, ar: `\u0635\u062F\u0648\u0631 \u062F\u062C\u0627\u062C \u0643\u0631\u0633\u0628\u064A \u062D\u0627\u0631\u060C \u0628\u064A\u0643\u0648\u0646 \u0645\u0634\u0648\u064A\u060C \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627\u060C \u0643\u0627\u0628\u0648\u062A\u0634\u0627\u060C \u0648\u0647\u0627\u0644\u0628\u064A\u0646\u0648. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: re, price: 100, options: [], extras: b, isVerifiedPopular: false }, { id: `chicken-turk`, categoryId: `burgers`, subGroup: { en: `Crispy Chicken`, ar: `\u062A\u0634\u064A\u0643\u0646 \u0643\u0631\u0633\u0628\u064A` }, name: { en: `Chicken Turk`, ar: `\u062A\u0634\u064A\u0643\u0646 \u062A\u0631\u0643` }, description: { en: `Crispy chicken breast, smoked turkey, cheddar slice & iceberg lettuce. Served with fries and coleslaw.`, ar: `\u0635\u062F\u0648\u0631 \u062F\u062C\u0627\u062C \u0643\u0631\u0633\u0628\u064A\u060C \u062A\u0631\u0643\u064A \u0645\u062F\u062E\u0646\u060C \u0634\u0631\u064A\u062D\u0629 \u0634\u064A\u062F\u0631\u060C \u0648\u0643\u0627\u0628\u0648\u062A\u0634\u0627. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: re, price: 100, options: [], extras: b, isVerifiedPopular: false }, { id: `chicken-classic`, categoryId: `burgers`, subGroup: { en: `Crispy Chicken`, ar: `\u062A\u0634\u064A\u0643\u0646 \u0643\u0631\u0633\u0628\u064A` }, name: { en: `Chicken Classic`, ar: `\u062A\u0634\u064A\u0643\u0646 \u0643\u0644\u0627\u0633\u064A\u0643` }, description: { en: `Crispy chicken breast, cheddar slice, iceberg lettuce, tomato & pickled cucumber. Served with fries and coleslaw.`, ar: `\u0635\u062F\u0648\u0631 \u062F\u062C\u0627\u062C \u0643\u0631\u0633\u0628\u064A\u060C \u0634\u0631\u064A\u062D\u0629 \u0634\u064A\u062F\u0631\u060C \u0643\u0627\u0628\u0648\u062A\u0634\u0627\u060C \u0637\u0645\u0627\u0637\u0645\u060C \u0648\u062E\u064A\u0627\u0631 \u0645\u062E\u0644\u0644. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: re, price: 90, options: [], extras: b, isVerifiedPopular: false }, { id: `chicken-chicago`, categoryId: `burgers`, subGroup: { en: `Crispy Chicken`, ar: `\u062A\u0634\u064A\u0643\u0646 \u0643\u0631\u0633\u0628\u064A` }, name: { en: `Chicken Chicago`, ar: `\u062A\u0634\u064A\u0643\u0646 \u0634\u064A\u0643\u0627\u063A\u0648` }, description: { en: `Crispy chicken breast, chicken sausage, mozzarella, iceberg lettuce & pickled cucumber. Served with fries and coleslaw.`, ar: `\u0635\u062F\u0648\u0631 \u062F\u062C\u0627\u062C \u0643\u0631\u0633\u0628\u064A\u060C \u0633\u062C\u0642 \u062F\u062C\u0627\u062C\u060C \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627\u060C \u0643\u0627\u0628\u0648\u062A\u0634\u0627\u060C \u0648\u062E\u064A\u0627\u0631 \u0645\u062E\u0644\u0644. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: re, price: 100, options: [], extras: b, isVerifiedPopular: false }, { id: `chicken-mexicano`, categoryId: `burgers`, subGroup: { en: `Crispy Chicken`, ar: `\u062A\u0634\u064A\u0643\u0646 \u0643\u0631\u0633\u0628\u064A` }, name: { en: `Chicken Mexicano`, ar: `\u062A\u0634\u064A\u0643\u0646 \u0645\u0643\u0633\u064A\u0643\u0627\u0646\u0648` }, description: { en: `Fried hot dog pieces, cheddar slice, iceberg lettuce & BBQ sauce. Served with fries and coleslaw.`, ar: `\u0642\u0637\u0639 \u0647\u0648\u062A \u062F\u0648\u062C \u0645\u0642\u0644\u064A\u060C \u0634\u0631\u064A\u062D\u0629 \u0634\u064A\u062F\u0631\u060C \u0643\u0627\u0628\u0648\u062A\u0634\u0627\u060C \u0648\u0635\u0648\u0635 \u0628\u0627\u0631\u0628\u0643\u064A\u0648. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: re, price: 100, options: [], extras: b, isVerifiedPopular: false }, { id: `shrimp-sandwich`, categoryId: `burgers`, subGroup: { en: `Seafood Sandwiches`, ar: `\u0633\u064A \u0641\u0648\u062F` }, name: { en: `Shrimp Sandwich`, ar: `\u0633\u0627\u0646\u062F\u0648\u062A\u0634 \u062C\u0645\u0628\u0631\u064A` }, description: { en: `Crispy shrimp, cheddar slice, iceberg lettuce, pickled cucumber & ranch sauce. Served with fries and coleslaw.`, ar: `\u062C\u0645\u0628\u0631\u064A \u0643\u0631\u0633\u0628\u064A\u060C \u0634\u0631\u064A\u062D\u0629 \u0634\u064A\u062F\u0631\u060C \u0643\u0627\u0628\u0648\u062A\u0634\u0627\u060C \u062E\u064A\u0627\u0631 \u0645\u062E\u0644\u0644\u060C \u0648\u0635\u0648\u0635 \u0631\u0627\u0646\u0634. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: re, price: 100, options: [], extras: b, isVerifiedPopular: false }, { id: `magnum-seafood`, categoryId: `burgers`, subGroup: { en: `Seafood Sandwiches`, ar: `\u0633\u064A \u0641\u0648\u062F` }, name: { en: `Magnum Seafood Sandwich`, ar: `\u0645\u0627\u062C\u0646\u0645` }, description: { en: `Crispy shrimp, grilled crab sticks, iceberg lettuce, mozzarella & jalape\xF1o. Served with fries and coleslaw.`, ar: `\u062C\u0645\u0628\u0631\u064A \u0643\u0631\u0633\u0628\u064A\u060C \u0623\u0635\u0627\u0628\u0639 \u0643\u0627\u0628\u0648\u0631\u064A\u0627 \u0645\u0634\u0648\u064A\u0629\u060C \u0643\u0627\u0628\u0648\u062A\u0634\u0627\u060C \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627\u060C \u0648\u0647\u0627\u0644\u0628\u064A\u0646\u0648. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648.` }, image: re, price: 120, options: [], extras: b, isVerifiedPopular: false }, { id: `margherita-pizza`, categoryId: `pizza`, subGroup: { en: `Cheese Lovers`, ar: `\u0639\u0634\u0627\u0642 \u0627\u0644\u062C\u0628\u0646` }, name: { en: `Margherita Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0645\u0627\u0631\u062C\u0631\u064A\u062A\u0627` }, description: { en: `Mozzarella cheese & Italian pizza sauce.`, ar: `\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627\u060C \u0635\u0648\u0635 \u0627\u0644\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A.` }, image: x, price: 60, options: ee(60, 80, 120), extras: b, isVerifiedPopular: false }, { id: `cheese-sticks-pizza`, categoryId: `pizza`, subGroup: { en: `Cheese Lovers`, ar: `\u0639\u0634\u0627\u0642 \u0627\u0644\u062C\u0628\u0646` }, name: { en: `Cheese Sticks Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u062A\u0634\u064A\u0632 \u0633\u062A\u064A\u0643\u0633` }, description: { en: `Mozzarella cheese, Roumy cheese & mozzarella sticks.`, ar: `\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627\u060C \u0631\u0648\u0645\u064A\u060C \u0648\u0635\u0648\u0627\u0628\u0639 \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627.` }, image: x, price: 70, options: ee(70, 100, 140), extras: b, isVerifiedPopular: false }, { id: `six-cheese-pizza`, categoryId: `pizza`, subGroup: { en: `Cheese Lovers`, ar: `\u0639\u0634\u0627\u0642 \u0627\u0644\u062C\u0628\u0646` }, name: { en: `6 Cheese Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 6 \u062A\u0634\u064A\u0632` }, description: { en: `Gouda, cheddar, Kiri, mozzarella, Roquefort & parmesan cheeses.`, ar: `\u062C\u0648\u062F\u0629\u060C \u0634\u064A\u062F\u0631\u060C \u0643\u064A\u0631\u064A\u060C \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627\u060C \u0631\u064A\u0643\u0641\u0648\u0631\u062F\u060C \u0648\u0628\u0627\u0631\u0645\u064A\u0632\u0627\u0646.` }, image: x, price: 80, options: ee(80, 110, 160), extras: b, isVerifiedPopular: true }, { id: `pb-beef-pizza`, categoryId: `pizza`, subGroup: { en: `Meat Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u0644\u062D\u0648\u0645` }, name: { en: `P&B Beef Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0628\u064A\u0641 P&B` }, description: { en: `Pepperoni, Italian sausage, smoked veal, green pepper, mushroom & olives.`, ar: `\u0628\u064A\u0628\u0631\u0648\u0646\u064A\u060C \u0633\u062C\u0642 \u0625\u064A\u0637\u0627\u0644\u064A\u060C \u0644\u062D\u0645 \u0628\u062A\u0644\u0648 \u0645\u062F\u062E\u0646\u060C \u0641\u0644\u0641\u0644 \u0623\u062E\u0636\u0631\u060C \u0645\u0634\u0631\u0648\u0645\u060C \u0648\u0632\u064A\u062A\u0648\u0646.` }, image: x, price: 80, options: ee(80, 110, 160), extras: b, isVerifiedPopular: true }, { id: `little-italy-pizza`, categoryId: `pizza`, subGroup: { en: `Meat Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u0644\u062D\u0648\u0645` }, name: { en: `Little Italy Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0644\u064A\u062A\u0644 \u0625\u064A\u0637\u0627\u0644\u064A` }, description: { en: `Pepperoni, hot dog, onion & olives.`, ar: `\u0628\u064A\u0628\u0631\u0648\u0646\u064A\u060C \u0647\u0648\u062A \u062F\u0648\u062C\u060C \u0628\u0635\u0644\u060C \u0648\u0632\u064A\u062A\u0648\u0646.` }, image: x, price: 75, options: ee(75, 100, 145), extras: b, isVerifiedPopular: false }, { id: `hot-spicy-pizza`, categoryId: `pizza`, subGroup: { en: `Meat Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u0644\u062D\u0648\u0645` }, name: { en: `Hot & Spicy Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0647\u0648\u062A \u0623\u0646\u062F \u0633\u0628\u0627\u064A\u0633\u064A` }, description: { en: `Italian sausage, tomato, onion, green pepper & jalape\xF1o.`, ar: `\u0633\u062C\u0642 \u0625\u064A\u0637\u0627\u0644\u064A\u060C \u0637\u0645\u0627\u0637\u0645\u060C \u0628\u0635\u0644\u060C \u0641\u0644\u0641\u0644 \u0623\u062E\u0636\u0631\u060C \u0648\u0647\u0627\u0644\u0628\u064A\u0646\u0648.` }, image: x, price: 70, options: ee(70, 95, 140), extras: b, isVerifiedPopular: false }, { id: `pepperoni-pizza`, categoryId: `pizza`, subGroup: { en: `Meat Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u0644\u062D\u0648\u0645` }, name: { en: `Pepperoni Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0628\u064A\u0628\u0631\u0648\u0646\u064A` }, description: { en: `Extra pepperoni slices topped with extra mozzarella cheese.`, ar: `\u0643\u0645\u064A\u0629 \u0623\u0643\u062B\u0631 \u0645\u0646 \u0627\u0644\u0628\u064A\u0628\u0631\u0648\u0646\u064A \u0645\u0639 \u0643\u0645\u064A\u0629 \u0625\u0636\u0627\u0641\u064A\u0629 \u0645\u0646 \u0627\u0644\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627.` }, image: x, price: 75, options: ee(75, 100, 145), extras: b, isVerifiedPopular: false }, { id: `chicken-pizza`, categoryId: `pizza`, subGroup: { en: `Chicken Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u062F\u062C\u0627\u062C` }, name: { en: `Chicken Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u062A\u0634\u064A\u0643\u0646` }, description: { en: `Grilled chicken, chicken sausage, smoked turkey, onion, green pepper, mushroom & olives.`, ar: `\u062F\u062C\u0627\u062C \u0645\u0634\u0648\u064A\u060C \u0633\u062C\u0642 \u062F\u062C\u0627\u062C\u060C \u0631\u0648\u0645\u064A \u0645\u062F\u062E\u0646\u060C \u0628\u0635\u0644\u060C \u0641\u0644\u0641\u0644 \u0623\u062E\u0636\u0631\u060C \u0645\u0634\u0631\u0648\u0645\u060C \u0648\u0632\u064A\u062A\u0648\u0646.` }, image: x, price: 80, options: ee(80, 110, 160), extras: b, isVerifiedPopular: false }, { id: `chicken-bbq-pizza`, categoryId: `pizza`, subGroup: { en: `Chicken Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u062F\u062C\u0627\u062C` }, name: { en: `Chicken BBQ Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u062A\u0634\u064A\u0643\u0646 \u0628\u0627\u0631\u0628\u0643\u064A\u0648` }, description: { en: `Grilled chicken, mushroom & BBQ sauce.`, ar: `\u062F\u062C\u0627\u062C \u0645\u0634\u0648\u064A\u060C \u0645\u0634\u0631\u0648\u0645\u060C \u0648\u0635\u0648\u0635 \u0628\u0627\u0631\u0628\u0643\u064A\u0648.` }, image: x, price: 70, options: ee(70, 100, 140), extras: b, isVerifiedPopular: false }, { id: `chicken-ranch-pizza`, categoryId: `pizza`, subGroup: { en: `Chicken Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u062F\u062C\u0627\u062C` }, name: { en: `Chicken Ranch Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u062A\u0634\u064A\u0643\u0646 \u0631\u0627\u0646\u0634` }, description: { en: `Grilled chicken, tomato, mushroom & ranch sauce.`, ar: `\u062F\u062C\u0627\u062C \u0645\u0634\u0648\u064A\u060C \u0637\u0645\u0627\u0637\u0645\u060C \u0645\u0634\u0631\u0648\u0645\u060C \u0648\u0635\u0648\u0635 \u0627\u0644\u0631\u0627\u0646\u0634.` }, image: x, price: 75, options: ee(75, 105, 145), extras: b, isVerifiedPopular: true }, { id: `sea-ranch-pizza`, categoryId: `pizza`, subGroup: { en: `Seafood Pizza`, ar: `\u0627\u0644\u0645\u0623\u0643\u0648\u0644\u0627\u062A \u0627\u0644\u0628\u062D\u0631\u064A\u0629` }, name: { en: `Sea Ranch Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0633\u064A \u0631\u0627\u0646\u0634` }, description: { en: `Shrimp, crab sticks, olives, green pepper & ranch sauce.`, ar: `\u062C\u0645\u0628\u0631\u064A\u060C \u0623\u0635\u0627\u0628\u0639 \u0643\u0627\u0628\u0648\u0631\u064A\u0627\u060C \u0632\u064A\u062A\u0648\u0646\u060C \u0641\u0644\u0641\u0644 \u0623\u062E\u0636\u0631\u060C \u0648\u0635\u0648\u0635 \u0631\u0627\u0646\u0634.` }, image: x, price: 90, options: ee(90, 125, 170), extras: b, isVerifiedPopular: false }, { id: `shrimp-pizza`, categoryId: `pizza`, subGroup: { en: `Seafood Pizza`, ar: `\u0627\u0644\u0645\u0623\u0643\u0648\u0644\u0627\u062A \u0627\u0644\u0628\u062D\u0631\u064A\u0629` }, name: { en: `Shrimp Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u062C\u0645\u0628\u0631\u064A` }, description: { en: `Shrimp, olives & green pepper.`, ar: `\u062C\u0645\u0628\u0631\u064A\u060C \u0632\u064A\u062A\u0648\u0646\u060C \u0648\u0641\u0644\u0641\u0644 \u0623\u062E\u0636\u0631.` }, image: x, price: 80, options: ee(80, 115, 160), extras: b, isVerifiedPopular: false }, { id: `tuna-pizza`, categoryId: `pizza`, subGroup: { en: `Seafood Pizza`, ar: `\u0627\u0644\u0645\u0623\u0643\u0648\u0644\u0627\u062A \u0627\u0644\u0628\u062D\u0631\u064A\u0629` }, name: { en: `Tuna Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u062A\u0648\u0646\u0629` }, description: { en: `Tuna slices, onion & olives.`, ar: `\u0634\u0631\u0627\u0626\u062D \u062A\u0648\u0646\u0629\u060C \u0628\u0635\u0644\u060C \u0648\u0632\u064A\u062A\u0648\u0646.` }, image: x, price: 70, options: ee(70, 105, 150), extras: b, isVerifiedPopular: false }, { id: `mexican-pizza`, categoryId: `pizza`, subGroup: { en: `Special Pizza`, ar: `\u0627\u0644\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u062E\u0627\u0635\u0629` }, name: { en: `Mexican Pizza`, ar: `\u0627\u0644\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u0645\u0643\u0633\u064A\u0643\u064A\u0629` }, description: { en: `Grilled chicken, hot dog, tomato, onion & jalape\xF1o pepper.`, ar: `\u062F\u062C\u0627\u062C \u0645\u0634\u0648\u064A\u060C \u0647\u0648\u062A \u062F\u0648\u062C\u060C \u0637\u0645\u0627\u0637\u0645\u060C \u0628\u0635\u0644\u060C \u0648\u0641\u0644\u0641\u0644 \u0647\u0627\u0644\u0628\u064A\u0646\u0648.` }, image: x, price: 75, options: ee(75, 105, 150), extras: b, isVerifiedPopular: false }, { id: `buffalo-chicken-poppers-pizza`, categoryId: `pizza`, subGroup: { en: `Special Pizza`, ar: `\u0627\u0644\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u062E\u0627\u0635\u0629` }, name: { en: `Buffalo Chicken Poppers Pizza`, ar: `\u0628\u0627\u0641\u0644\u0648 \u062A\u0634\u064A\u0643\u0646 \u0628\u0648\u0628\u0631\u0632` }, description: { en: `Crispy chicken breast bites, beef bacon, onion with ranch or BBQ sauce.`, ar: `\u0642\u0637\u0639 \u0635\u062F\u0648\u0631 \u0641\u0631\u0627\u062E \u0643\u0631\u0633\u0628\u064A\u060C \u0628\u064A\u0641 \u0628\u064A\u0643\u0648\u0646\u060C \u0628\u0635\u0644\u060C \u0648\u0635\u0648\u0635 \u0631\u0627\u0646\u0634 \u0623\u0648 \u0635\u0648\u0635 \u0628\u0627\u0631\u0628\u0643\u064A\u0648.` }, image: x, price: 80, options: ee(80, 110, 150), extras: b, isVerifiedPopular: false }, { id: `smoked-pizza`, categoryId: `pizza`, subGroup: { en: `Special Pizza`, ar: `\u0627\u0644\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u062E\u0627\u0635\u0629` }, name: { en: `Smoked Pizza`, ar: `\u0633\u0645\u0648\u0643\u062F \u0628\u064A\u062A\u0632\u0627` }, description: { en: `Smoked veal, smoked turkey, onion, gouda, cheddar & smoked mayonnaise.`, ar: `\u0644\u062D\u0645 \u0628\u062A\u0644\u0648 \u0645\u062F\u062E\u0646\u060C \u062A\u0631\u0643\u064A \u0645\u062F\u062E\u0646\u060C \u0628\u0635\u0644\u060C \u062C\u0628\u0646\u0629 \u062C\u0648\u062F\u0629\u060C \u062C\u0628\u0646\u0629 \u0634\u064A\u062F\u0631\u060C \u0648\u0645\u0627\u064A\u0648\u0646\u064A\u0632 \u0645\u062F\u062E\u0646.` }, image: x, price: 75, options: ee(75, 105, 145), extras: b, isVerifiedPopular: false }, { id: `cheese-onion-burger-pizza`, categoryId: `pizza`, subGroup: { en: `Special Pizza`, ar: `\u0627\u0644\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u062E\u0627\u0635\u0629` }, name: { en: `Cheese Onion Burger Pizza`, ar: `\u062A\u0634\u064A\u0632 \u0623\u0648\u0646\u064A\u0648\u0646 \u0628\u0631\u062C\u0631` }, description: { en: `Sliced grilled burger, fried onion rings, mozzarella, cheddar & burger sauce.`, ar: `\u0628\u0631\u062C\u0631 \u0645\u0634\u0648\u064A \u0634\u0631\u0627\u0626\u062D\u060C \u062D\u0644\u0642\u0627\u062A \u0628\u0635\u0644 \u0645\u0642\u0644\u064A\u0629\u060C \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627\u060C \u0634\u064A\u062F\u0631\u060C \u0648\u0635\u0648\u0635 \u0628\u0631\u062C\u0631.` }, image: x, price: 80, options: ee(80, 110, 150), extras: b, isVerifiedPopular: false }, { id: `garden-special-pizza`, categoryId: `pizza`, subGroup: { en: `Special Pizza`, ar: `\u0627\u0644\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u062E\u0627\u0635\u0629` }, name: { en: `Garden Special Pizza`, ar: `\u062C\u0627\u0631\u062F\u0646 \u0633\u0628\u064A\u0634\u064A\u0627\u0644` }, description: { en: `Tomato, onion, green pepper, fresh mushroom & olives.`, ar: `\u0637\u0645\u0627\u0637\u0645\u060C \u0628\u0635\u0644\u060C \u0641\u0644\u0641\u0644 \u0623\u062E\u0636\u0631\u060C \u0645\u0634\u0631\u0648\u0645 \u0637\u0627\u0632\u062C\u060C \u0648\u0632\u064A\u062A\u0648\u0646.` }, image: x, price: 65, options: ee(65, 90, 130), extras: b, isVerifiedPopular: false }, { id: `pizza-3x3`, categoryId: `pizza`, subGroup: { en: `Special Pizza`, ar: `\u0627\u0644\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u062E\u0627\u0635\u0629` }, name: { en: `3\xD73 Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 3*3` }, description: { en: `3 pizza flavors in 1 large pizza: Beef, Chicken & Cheese.`, ar: `\u0663 \u0623\u0646\u0648\u0627\u0639 \u0628\u064A\u062A\u0632\u0627 \u0641\u064A \u0628\u064A\u062A\u0632\u0627 \u0648\u0627\u062D\u062F\u0629 (\u0628\u064A\u0641 - \u062A\u0634\u064A\u0643\u0646 - \u062A\u0634\u064A\u0632). \u062D\u062C\u0645 \u0643\u0628\u064A\u0631 \u0641\u0642\u0637.` }, image: x, price: 180, options: te, extras: b, isVerifiedPopular: false }, { id: `pizza-4x4`, categoryId: `pizza`, subGroup: { en: `Special Pizza`, ar: `\u0627\u0644\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u062E\u0627\u0635\u0629` }, name: { en: `4\xD74 Pizza`, ar: `\u0628\u064A\u062A\u0632\u0627 4*4` }, description: { en: `4 pizza flavors in 1 large pizza \u2014 choose your pizza from each section.`, ar: `\u0664 \u0623\u0646\u0648\u0627\u0639 \u0628\u064A\u062A\u0632\u0627 \u0641\u064A \u0628\u064A\u062A\u0632\u0627 \u0648\u0627\u062D\u062F\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u0643 \u0646\u0648\u0639 \u0627\u0644\u0628\u064A\u062A\u0632\u0627 \u0645\u0646 \u0643\u0644 \u0642\u0633\u0645). \u062D\u062C\u0645 \u0643\u0628\u064A\u0631 \u0641\u0642\u0637.` }, image: x, price: 200, options: te, extras: b, isVerifiedPopular: false }, { id: `pasta-chicken`, categoryId: `pasta`, subGroup: { en: `Signature P&B Tawagen`, ar: `\u0637\u0648\u0627\u062C\u0646 P&B \u0627\u0644\u0645\u0645\u064A\u0632\u0629` }, name: { en: `Chicken Pasta Tawagen`, ar: `\u0637\u0627\u062C\u0646 \u0628\u0627\u0633\u062A\u0627 \u062A\u0634\u064A\u0643\u0646` }, description: { en: `Penne, grilled chicken slices, Alfredo sauce, fresh mushrooms, Kiri cheese, creamy sauce, mozzarella & parmesan. Served with fresh garlic mozzarella bread.`, ar: `\u0628\u0646\u0627\u060C \u0634\u0631\u0627\u0626\u062D \u0627\u0644\u062F\u062C\u0627\u062C \u0627\u0644\u0645\u0634\u0648\u064A\u060C \u0635\u0648\u0635 \u0627\u0644\u0641\u0631\u064A\u062F\u0648\u060C \u0634\u0631\u0627\u0626\u062D \u0627\u0644\u0645\u0634\u0631\u0648\u0645 \u0627\u0644\u0637\u0627\u0632\u062C\u060C \u0642\u0637\u0639 \u062C\u0628\u0646 \u0643\u064A\u0631\u064A\u060C \u0635\u0648\u0635 \u0643\u0631\u064A\u0645\u064A\u060C \u0645\u0639 \u0625\u0636\u0627\u0641\u0629 \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627 \u0648\u0628\u0627\u0631\u0645\u064A\u0632\u0627\u0646. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u062E\u0628\u0632\u0646\u0627 \u0627\u0644\u0637\u0627\u0632\u062C \u0628\u0627\u0644\u062B\u0648\u0645 \u0648\u0632\u064A\u062A \u0627\u0644\u0632\u064A\u062A\u0648\u0646 \u0648\u0627\u0644\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627.` }, image: ae, illustrationType: `pasta`, price: 100, options: [], extras: b, isVerifiedPopular: false }, { id: `pasta-beef`, categoryId: `pasta`, subGroup: { en: `Signature P&B Tawagen`, ar: `\u0637\u0648\u0627\u062C\u0646 P&B \u0627\u0644\u0645\u0645\u064A\u0632\u0629` }, name: { en: `Beef Pasta Tawagen`, ar: `\u0637\u0627\u062C\u0646 \u0628\u0627\u0633\u062A\u0627 \u0628\u064A\u0641` }, description: { en: `Penne, oriental sausage, pastrami, Napolitan sauce, pepperoni, Kiri cheese, mozzarella & parmesan. Served with garlic mozzarella bread.`, ar: `\u0628\u0646\u0627\u060C \u0633\u062C\u0642 \u0634\u0631\u0642\u064A\u060C \u0628\u0633\u0637\u0631\u0645\u0629\u060C \u0635\u0648\u0635 \u0627\u0644\u0646\u0627\u0628\u0648\u0644\u062A\u0627\u0646\u060C \u0628\u064A\u0628\u0631\u0648\u0646\u064A\u060C \u0642\u0637\u0639 \u0643\u064A\u0631\u064A\u060C \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627 \u0648\u0628\u0627\u0631\u0645\u064A\u0632\u0627\u0646. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u062E\u0628\u0632\u0646\u0627 \u0627\u0644\u0637\u0627\u0632\u062C \u0628\u0627\u0644\u062B\u0648\u0645 \u0648\u0632\u064A\u062A \u0627\u0644\u0632\u064A\u062A\u0648\u0646 \u0648\u0627\u0644\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627.` }, image: ae, illustrationType: `pasta`, price: 100, options: [], extras: b, isVerifiedPopular: false }, { id: `pasta-cheese`, categoryId: `pasta`, subGroup: { en: `Signature P&B Tawagen`, ar: `\u0637\u0648\u0627\u062C\u0646 P&B \u0627\u0644\u0645\u0645\u064A\u0632\u0629` }, name: { en: `Cheese Pasta Tawagen`, ar: `\u0637\u0627\u062C\u0646 \u0628\u0627\u0633\u062A\u0627 \u062A\u0634\u064A\u0632` }, description: { en: `Penne, Alfredo & creamy cheese sauce, mozzarella sticks pieces, Kiri, Roquefort, cheddar & mozzarella. Served with garlic mozzarella bread.`, ar: `\u0628\u0646\u0627\u060C \u0635\u0648\u0635 \u0627\u0644\u0623\u0644\u0641\u0631\u064A\u062F\u0648 \u0645\u0639 \u0635\u0648\u0635 \u0627\u0644\u062C\u0628\u0646\u0629 \u0627\u0644\u0643\u0631\u064A\u0645\u064A\u060C \u0642\u0637\u0639 \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627 \u0633\u062A\u064A\u0643\u0633\u060C \u0643\u064A\u0631\u064A\u060C \u0631\u064A\u0643\u0641\u0648\u0631\u062F\u060C \u0634\u064A\u062F\u0631\u060C \u0648\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u062E\u0628\u0632\u0646\u0627 \u0627\u0644\u0637\u0627\u0632\u062C \u0628\u0627\u0644\u062B\u0648\u0645 \u0648\u0632\u064A\u062A \u0627\u0644\u0632\u064A\u062A\u0648\u0646 \u0648\u0627\u0644\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627.` }, image: ae, illustrationType: `pasta`, price: 100, options: [], extras: b, isVerifiedPopular: false }, { id: `pasta-seafood`, categoryId: `pasta`, subGroup: { en: `Signature P&B Tawagen`, ar: `\u0637\u0648\u0627\u062C\u0646 P&B \u0627\u0644\u0645\u0645\u064A\u0632\u0629` }, name: { en: `Seafood Pasta Tawagen`, ar: `\u0637\u0627\u062C\u0646 \u0628\u0627\u0633\u062A\u0627 \u0633\u064A \u0641\u0648\u062F` }, description: { en: `Spaghetti, large seasoned shrimp, crab sticks, Alfredo sauce, colored peppers, olives, mozzarella & parmesan. Served with garlic mozzarella bread.`, ar: `\u0633\u0628\u0627\u062C\u062A\u064A\u060C \u062C\u0645\u0628\u0631\u064A \u0643\u0628\u064A\u0631 \u0645\u062A\u0628\u0644\u060C \u0623\u0635\u0627\u0628\u0639 \u0643\u0627\u0628\u0648\u0631\u064A\u0627\u060C \u0635\u0648\u0635 \u0627\u0644\u0623\u0644\u0641\u0631\u064A\u062F\u0648\u060C \u0641\u0644\u0641\u0644 \u0623\u0644\u0648\u0627\u0646\u060C \u0632\u064A\u062A\u0648\u0646\u060C \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627 \u0648\u0628\u0627\u0631\u0645\u064A\u0632\u0627\u0646. \u064A\u064F\u0642\u062F\u0645 \u0645\u0639 \u062E\u0628\u0632\u0646\u0627 \u0627\u0644\u0637\u0627\u0632\u062C \u0628\u0627\u0644\u062B\u0648\u0645 \u0648\u0632\u064A\u062A \u0627\u0644\u0632\u064A\u062A\u0648\u0646 \u0648\u0627\u0644\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627.` }, image: ae, illustrationType: `pasta`, price: 130, options: [], extras: b, isVerifiedPopular: false }, { id: `lasagna`, categoryId: `pasta`, subGroup: { en: `Signature P&B Tawagen`, ar: `\u0637\u0648\u0627\u062C\u0646 P&B \u0627\u0644\u0645\u0645\u064A\u0632\u0629` }, name: { en: `Lasagna`, ar: `\u0644\u0627\u0632\u0627\u0646\u064A\u0627` }, description: { en: `Lasagna pasta sheets, Bolognese sauce, creamy sauce, mozzarella, parmesan & Kiri cheese. Served with garlic mozzarella bread.`, ar: `\u0634\u0631\u0627\u0626\u062D \u0644\u0627\u0632\u0627\u0646\u064A\u0627\u060C \u0635\u0648\u0635 \u0627\u0644\u0628\u0644\u0648\u0646\u064A\u0632\u060C \u0635\u0648\u0635 \u0643\u0631\u064A\u0645\u064A\u060C \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627\u060C \u0628\u0627\u0631\u0645\u064A\u0632\u0627\u0646\u060C \u0648\u0643\u064A\u0631\u064A. \u062A\u064F\u0642\u062F\u0645 \u0645\u0639 \u062E\u0628\u0632\u0646\u0627 \u0627\u0644\u0637\u0627\u0632\u062C \u0628\u0627\u0644\u062B\u0648\u0645 \u0648\u0632\u064A\u062A \u0627\u0644\u0632\u064A\u062A\u0648\u0646 \u0648\u0627\u0644\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627.` }, image: ae, illustrationType: `pasta`, price: 120, options: [], extras: b, isVerifiedPopular: false }, { id: `coleslaw`, categoryId: `appetizers`, name: { en: `Coleslaw`, ar: `\u0643\u0648\u0644 \u0633\u0644\u0648` }, description: { en: `Fresh creamy coleslaw salad.`, ar: `\u0633\u0644\u0637\u0629 \u0643\u0648\u0644 \u0633\u0644\u0648 \u0637\u0627\u0632\u062C\u0629.` }, image: oe, illustrationType: `fries`, price: 25, options: [], extras: [], isVerifiedPopular: false }, { id: `french-fries`, categoryId: `appetizers`, name: { en: `French Fries`, ar: `\u0628\u0637\u0627\u0637\u0633 \u0645\u062D\u0645\u0631\u0629` }, description: { en: `Classic golden crispy French fries.`, ar: `\u0628\u0637\u0627\u0637\u0633 \u0645\u062D\u0645\u0631\u0629 \u0630\u0647\u0628\u064A\u0629 \u0645\u0642\u0631\u0645\u0634\u0629.` }, image: oe, illustrationType: `fries`, price: 25, options: [], extras: b, isVerifiedPopular: false }, { id: `cheddar-fries`, categoryId: `appetizers`, name: { en: `Cheddar Fries`, ar: `\u0628\u0637\u0627\u0637\u0633 \u0628\u0635\u0648\u0635 \u0627\u0644\u0634\u064A\u062F\u0631` }, description: { en: `Crispy French fries topped with warm cheddar cheese sauce.`, ar: `\u0628\u0637\u0627\u0637\u0633 \u0645\u062D\u0645\u0631\u0629 \u0645\u0642\u0631\u0645\u0634\u0629 \u0645\u0639 \u0635\u0648\u0635 \u0627\u0644\u0634\u064A\u062F\u0631 \u0627\u0644\u062F\u0627\u0641\u0626.` }, image: se, price: 30, options: [], extras: b, isVerifiedPopular: true }, { id: `friskies-fries`, categoryId: `appetizers`, name: { en: `Friskies Fries`, ar: `\u0628\u0637\u0627\u0637\u0633 \u0641\u0631\u064A\u0633\u0643\u0627\u0633` }, description: { en: `Seasoned crispy Friskies-cut potatoes.`, ar: `\u0628\u0637\u0627\u0637\u0633 \u0641\u0631\u064A\u0633\u0643\u0627\u0633 \u0645\u062A\u0628\u0644\u0629 \u0648\u0645\u0642\u0631\u0645\u0634\u0629.` }, image: se, price: 30, options: [], extras: b, isVerifiedPopular: false }, { id: `garlic-mozzarella-bread`, categoryId: `appetizers`, name: { en: `Garlic Mozzarella Bread`, ar: `\u062E\u0628\u0632 \u0628\u0627\u0644\u062B\u0648\u0645 \u0648\u0627\u0644\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627` }, description: { en: `Fresh baked garlic bread topped with melted mozzarella cheese.`, ar: `\u062E\u0628\u0632 \u0637\u0627\u0632\u062C \u0628\u0627\u0644\u062B\u0648\u0645 \u0645\u063A\u0637\u0649 \u0628\u062C\u0628\u0646\u0629 \u0627\u0644\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627 \u0627\u0644\u0630\u0627\u0626\u0628\u0629.` }, image: ce, illustrationType: `mozzarella`, price: 30, options: [], extras: b, isVerifiedPopular: false }, { id: `onion-rings`, categoryId: `appetizers`, name: { en: `Onion Rings`, ar: `\u062D\u0644\u0642\u0627\u062A \u0627\u0644\u0628\u0635\u0644` }, description: { en: `Golden crispy breaded onion rings.`, ar: `\u062D\u0644\u0642\u0627\u062A \u0628\u0635\u0644 \u0645\u0642\u0631\u0645\u0634\u0629.` }, image: ce, illustrationType: `fries`, price: 30, options: [], extras: b, isVerifiedPopular: false }, { id: `mozzarella-sticks`, categoryId: `appetizers`, name: { en: `Mozzarella Sticks`, ar: `\u0623\u0635\u0627\u0628\u0639 \u0627\u0644\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627` }, description: { en: `Crispy breaded mozzarella cheese sticks.`, ar: `\u0623\u0635\u0627\u0628\u0639 \u062C\u0628\u0646\u0629 \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627 \u0645\u0642\u0631\u0645\u0634\u0629.` }, image: ce, illustrationType: `mozzarella`, price: 35, options: [], extras: b, isVerifiedPopular: false }, { id: `sauce-ketchup-mayo-mustard`, categoryId: `sauces`, name: { en: `Ketchup / Mayo / Mustard`, ar: `\u0643\u0627\u062A\u0634\u0628 / \u0645\u0627\u064A\u0648\u0646\u064A\u0632 / \u0645\u0633\u0637\u0631\u062F\u0629` }, description: { en: `Classic dip cup (specify preference in notes).`, ar: `\u0639\u0644\u0628\u0629 \u0635\u0648\u0635 \u0643\u0644\u0627\u0633\u064A\u0643 (\u062D\u062F\u062F \u0627\u062E\u062A\u064A\u0627\u0631\u0643 \u0641\u064A \u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0627\u062A).` }, image: le, illustrationType: `sauces`, price: 10, options: [], extras: [], isVerifiedPopular: false }, { id: `sauce-bbq-cup`, categoryId: `sauces`, name: { en: `BBQ Sauce`, ar: `\u0635\u0648\u0635 \u0628\u0627\u0631\u0628\u0643\u064A\u0648` }, description: { en: `Smoky barbecue dip cup.`, ar: `\u0635\u0648\u0635 \u0628\u0627\u0631\u0628\u0643\u064A\u0648 \u0645\u062F\u062E\u0646.` }, image: le, illustrationType: `sauces`, price: 10, options: [], extras: [], isVerifiedPopular: false }, { id: `sauce-ranch-cup`, categoryId: `sauces`, name: { en: `Ranch Sauce`, ar: `\u0635\u0648\u0635 \u0631\u0627\u0646\u0634` }, description: { en: `Creamy herb ranch dip cup.`, ar: `\u0635\u0648\u0635 \u0631\u0627\u0646\u0634 \u0643\u0631\u064A\u0645\u064A.` }, image: le, illustrationType: `sauces`, price: 10, options: [], extras: [], isVerifiedPopular: false }, { id: `sauce-cheddar-cup`, categoryId: `sauces`, name: { en: `Cheddar Sauce`, ar: `\u0635\u0648\u0635 \u0634\u064A\u062F\u0631` }, description: { en: `Rich melted cheddar cheese dip cup.`, ar: `\u0635\u0648\u0635 \u062C\u0628\u0646\u0629 \u0634\u064A\u062F\u0631.` }, image: le, illustrationType: `sauces`, price: 10, options: [], extras: [], isVerifiedPopular: false }, { id: `sauce-thousand-island-cup`, categoryId: `sauces`, name: { en: `Thousand Island Sauce`, ar: `\u0635\u0648\u0635 \u062B\u0627\u0648\u0632\u0646\u062F \u0623\u064A\u0644\u0627\u0646\u062F` }, description: { en: `Classic Thousand Island dip cup.`, ar: `\u0635\u0648\u0635 \u062B\u0627\u0648\u0632\u0646\u062F \u0623\u064A\u0644\u0627\u0646\u062F.` }, image: le, illustrationType: `sauces`, price: 10, options: [], extras: [], isVerifiedPopular: false }, { id: `sauce-honey-mustard-cup`, categoryId: `sauces`, name: { en: `Honey Mustard Sauce`, ar: `\u0635\u0648\u0635 \u0645\u0633\u0637\u0631\u062F\u0629 \u0628\u0627\u0644\u0639\u0633\u0644` }, description: { en: `Sweet & tangy honey mustard dip cup.`, ar: `\u0635\u0648\u0635 \u0645\u0633\u0637\u0631\u062F\u0629 \u0628\u0627\u0644\u0639\u0633\u0644.` }, image: le, illustrationType: `sauces`, price: 10, options: [], extras: [], isVerifiedPopular: false }, { id: `sauce-pb-cup`, categoryId: `sauces`, name: { en: `P&B Signature Sauce`, ar: `\u0635\u0648\u0635 P&B` }, description: { en: `House signature P&B sauce.`, ar: `\u0635\u0648\u0635 \u0628\u064A\u062A\u0632\u0627 \u0622\u0646\u062F \u0628\u0631\u062C\u0631 \u0627\u0644\u062E\u0627\u0635.` }, image: le, illustrationType: `sauces`, price: 10, options: [], extras: [], isVerifiedPopular: false }, { id: `sauce-sweet-chili-cup`, categoryId: `sauces`, name: { en: `Sweet Chili Sauce`, ar: `\u0635\u0648\u0635 \u0633\u0648\u064A\u062A \u0634\u064A\u0644\u064A` }, description: { en: `Sweet and spicy chili dip cup.`, ar: `\u0635\u0648\u0635 \u0633\u0648\u064A\u062A \u0634\u064A\u0644\u064A.` }, image: le, illustrationType: `sauces`, price: 10, options: [], extras: [], isVerifiedPopular: false }, { id: `waffle-chocolate`, categoryId: `waffles`, name: { en: `Chocolate Waffle`, ar: `\u0648\u0627\u0641\u0644 \u0634\u064A\u0643\u0648\u0644\u0627\u062A\u0629` }, description: { en: `Freshly baked waffle topped with rich chocolate sauce.`, ar: `\u0648\u0627\u0641\u0644 \u0637\u0627\u0632\u062C \u0645\u0639 \u0635\u0648\u0635 \u0627\u0644\u0634\u064A\u0643\u0648\u0644\u0627\u062A\u0629 \u0627\u0644\u063A\u0646\u064A.` }, image: ue, price: 35, options: [], extras: [], isVerifiedPopular: false }, { id: `waffle-fruit`, categoryId: `waffles`, name: { en: `Fruit Waffle`, ar: `\u0648\u0627\u0641\u0644 \u0641\u0648\u0627\u0643\u0647` }, description: { en: `Freshly baked waffle served with assorted fruits.`, ar: `\u0648\u0627\u0641\u0644 \u0637\u0627\u0632\u062C \u0645\u0639 \u062A\u0634\u0643\u064A\u0644\u0629 \u0641\u0648\u0627\u0643\u0647.` }, image: ue, price: 45, options: [], extras: [], isVerifiedPopular: false }, { id: `waffle-pb`, categoryId: `waffles`, name: { en: `P&B Special Waffle`, ar: `\u0648\u0627\u0641\u0644 P&B` }, description: { en: `Signature Pizza and Burger loaded waffle.`, ar: `\u0648\u0627\u0641\u0644 P&B \u0627\u0644\u0645\u0645\u064A\u0632 \u0628\u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062A \u0627\u0644\u062E\u0627\u0635\u0629.` }, image: ue, price: 60, options: [], extras: [], isVerifiedPopular: false }, { id: `waffle-lotus`, categoryId: `waffles`, name: { en: `Lotus Waffle`, ar: `\u0648\u0627\u0641\u0644 \u0644\u0648\u062A\u0633` }, description: { en: `Freshly baked waffle topped with Lotus Biscoff spread.`, ar: `\u0648\u0627\u0641\u0644 \u0637\u0627\u0632\u062C \u0645\u0639 \u0635\u0648\u0635 \u0648\u0628\u0633\u0643\u0648\u064A\u062A \u0627\u0644\u0644\u0648\u062A\u0633.` }, image: ue, price: 40, options: [], extras: [], isVerifiedPopular: false }, { id: `soft-drink-can`, categoryId: `drinks`, name: { en: `Pepsi / 7Up / Mirinda`, ar: `\u0628\u064A\u0628\u0633\u064A / \u0633\u0641\u0646 \u0623\u0628 / \u0645\u064A\u0631\u0646\u062F\u0627` }, description: { en: `Chilled soft drink can (specify flavor in notes).`, ar: `\u0645\u0634\u0631\u0648\u0628 \u063A\u0627\u0632\u064A \u0628\u0627\u0631\u062F (\u062D\u062F\u062F \u0627\u0644\u0646\u0648\u0639 \u0641\u064A \u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0627\u062A).` }, image: de, illustrationType: `drinks`, price: 10, options: [], extras: [], isVerifiedPopular: false }, { id: `pepsi-1l`, categoryId: `drinks`, name: { en: `Pepsi 1 Liter`, ar: `\u0628\u064A\u0628\u0633\u064A \u0644\u062A\u0631` }, description: { en: `1 Liter chilled Pepsi bottle.`, ar: `\u0632\u062C\u0627\u062C\u0629 \u0628\u064A\u0628\u0633\u064A \u0661 \u0644\u062A\u0631 \u0628\u0627\u0631\u062F\u0629.` }, image: de, illustrationType: `drinks`, price: 20, options: [], extras: [], isVerifiedPopular: false }, { id: `water-small`, categoryId: `drinks`, name: { en: `Small Mineral Water`, ar: `\u0645\u064A\u0627\u0647 \u0635\u063A\u064A\u0631\u0629` }, description: { en: `Small bottled mineral water.`, ar: `\u0632\u062C\u0627\u062C\u0629 \u0645\u064A\u0627\u0647 \u0645\u0639\u062F\u0646\u064A\u0629 \u0635\u063A\u064A\u0631\u0629.` }, image: de, illustrationType: `drinks`, price: 7, options: [], extras: [], isVerifiedPopular: false }];
  var pe = [{ id: `agouza-main`, name: { en: `Agouza / Mohandessin Branch`, ar: `\u0641\u0631\u0639 \u0627\u0644\u0639\u062C\u0648\u0632\u0629 / \u0627\u0644\u0645\u0647\u0646\u062F\u0633\u064A\u0646` }, address: { en: `6 Omaret El Petrol, Ahmed Orabi Street, Agouza / Mohandessin, Giza, Egypt`, ar: `\u0666 \u0639\u0645\u0627\u0631\u0627\u062A \u0627\u0644\u0628\u062A\u0631\u0648\u0644\u060C \u0634\u0627\u0631\u0639 \u0623\u062D\u0645\u062F \u0639\u0631\u0627\u0628\u064A - \u0627\u0644\u0645\u0647\u0646\u062F\u0633\u064A\u0646\u060C \u0627\u0644\u0639\u062C\u0648\u0632\u0629\u060C \u0627\u0644\u062C\u064A\u0632\u0629\u060C \u0645\u0635\u0631` }, phone: `01060904010`, secondaryPhone: `01152599571`, verifiedWhatsAppNumber: `201060904010`, workingHours: null, deliveryAreas: null, deliveryFeeNote: null, coordinates: { lat: 30.0675041, lng: 31.2056338 }, googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=30.0675041,31.2056338`, isVerified: true }];
  var me = (e2) => e2.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase();
  var he = (e2) => e2.replace(/^([A-Z])|[\s-_]+(\w)/g, (e3, t2, n2) => n2 ? n2.toUpperCase() : t2.toLowerCase());
  var ge = (e2) => {
    let t2 = he(e2);
    return t2.charAt(0).toUpperCase() + t2.slice(1);
  };
  var _e = (...e2) => e2.filter((e3, t2, n2) => !!e3 && e3.trim() !== `` && n2.indexOf(e3) === t2).join(` `).trim();
  var ve = (e2) => {
    for (let t2 in e2) if (t2.startsWith(`aria-`) || t2 === `role` || t2 === `title`) return true;
  };
  var S = { xmlns: `http://www.w3.org/2000/svg`, width: 24, height: 24, viewBox: `0 0 24 24`, fill: `none`, stroke: `currentColor`, strokeWidth: 2, strokeLinecap: `round`, strokeLinejoin: `round` };
  var ye = (0, _.forwardRef)(({ color: e2 = `currentColor`, size: t2 = 24, strokeWidth: n2 = 2, absoluteStrokeWidth: r2, className: i2 = ``, children: a2, iconNode: o2, ...s2 }, c2) => (0, _.createElement)(`svg`, { ref: c2, ...S, width: t2, height: t2, stroke: e2, strokeWidth: r2 ? Number(n2) * 24 / Number(t2) : n2, className: _e(`lucide`, i2), ...!a2 && !ve(s2) && { "aria-hidden": `true` }, ...s2 }, [...o2.map(([e3, t3]) => (0, _.createElement)(e3, t3)), ...Array.isArray(a2) ? a2 : [a2]]));
  var C = (e2, t2) => {
    let n2 = (0, _.forwardRef)(({ className: n3, ...r2 }, i2) => (0, _.createElement)(ye, { ref: i2, iconNode: t2, className: _e(`lucide-${me(ge(e2))}`, `lucide-${e2}`, n3), ...r2 }));
    return n2.displayName = ge(e2), n2;
  };
  var be = C(`arrow-left`, [[`path`, { d: `m12 19-7-7 7-7`, key: `1l729n` }], [`path`, { d: `M19 12H5`, key: `x3x0zl` }]]);
  var xe = C(`arrow-right`, [[`path`, { d: `M5 12h14`, key: `1ays0h` }], [`path`, { d: `m12 5 7 7-7 7`, key: `xquz4c` }]]);
  var Se = C(`check`, [[`path`, { d: `M20 6 9 17l-5-5`, key: `1gmf2c` }]]);
  var Ce = C(`circle-alert`, [[`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }], [`line`, { x1: `12`, x2: `12`, y1: `8`, y2: `12`, key: `1pkeuh` }], [`line`, { x1: `12`, x2: `12.01`, y1: `16`, y2: `16`, key: `4dfq90` }]]);
  var we = C(`clock`, [[`path`, { d: `M12 6v6l4 2`, key: `mmk7yg` }], [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }]]);
  var Te = C(`copy`, [[`rect`, { width: `14`, height: `14`, x: `8`, y: `8`, rx: `2`, ry: `2`, key: `17jyea` }], [`path`, { d: `M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`, key: `zix9uf` }]]);
  var Ee = C(`external-link`, [[`path`, { d: `M15 3h6v6`, key: `1q9fwt` }], [`path`, { d: `M10 14 21 3`, key: `gplh6r` }], [`path`, { d: `M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`, key: `a6xqqp` }]]);
  var De = C(`globe`, [[`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }], [`path`, { d: `M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`, key: `13o1zl` }], [`path`, { d: `M2 12h20`, key: `9i4pu4` }]]);
  var Oe = C(`map-pin`, [[`path`, { d: `M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`, key: `1r0f0z` }], [`circle`, { cx: `12`, cy: `10`, r: `3`, key: `ilqhr7` }]]);
  var ke = C(`menu`, [[`path`, { d: `M4 5h16`, key: `1tepv9` }], [`path`, { d: `M4 12h16`, key: `1lakjw` }], [`path`, { d: `M4 19h16`, key: `1djgab` }]]);
  var Ae = C(`message-circle`, [[`path`, { d: `M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719`, key: `1sd12s` }]]);
  var je = C(`minus`, [[`path`, { d: `M5 12h14`, key: `1ays0h` }]]);
  var Me = C(`phone`, [[`path`, { d: `M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`, key: `9njp5v` }]]);
  var Ne = C(`plus`, [[`path`, { d: `M5 12h14`, key: `1ays0h` }], [`path`, { d: `M12 5v14`, key: `s699le` }]]);
  var Pe = C(`search`, [[`path`, { d: `m21 21-4.34-4.34`, key: `14j7rj` }], [`circle`, { cx: `11`, cy: `11`, r: `8`, key: `4ej97u` }]]);
  var w = C(`shield-check`, [[`path`, { d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`, key: `oel41y` }], [`path`, { d: `m9 12 2 2 4-4`, key: `dzmm74` }]]);
  var Fe = C(`shopping-bag`, [[`path`, { d: `M16 10a4 4 0 0 1-8 0`, key: `1ltviw` }], [`path`, { d: `M3.103 6.034h17.794`, key: `awc11p` }], [`path`, { d: `M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z`, key: `o988cm` }]]);
  var Ie = C(`star`, [[`path`, { d: `M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z`, key: `r04s7s` }]]);
  var T = C(`trash-2`, [[`path`, { d: `M10 11v6`, key: `nco0om` }], [`path`, { d: `M14 11v6`, key: `outv1u` }], [`path`, { d: `M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`, key: `miytrc` }], [`path`, { d: `M3 6h18`, key: `d0wm0j` }], [`path`, { d: `M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`, key: `e791ji` }]]);
  var Le = C(`truck`, [[`path`, { d: `M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2`, key: `wrbu53` }], [`path`, { d: `M15 18H9`, key: `1lyqi6` }], [`path`, { d: `M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14`, key: `lysw3i` }], [`circle`, { cx: `17`, cy: `18`, r: `2`, key: `332jqn` }], [`circle`, { cx: `7`, cy: `18`, r: `2`, key: `19iecd` }]]);
  var Re = C(`utensils`, [[`path`, { d: `M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2`, key: `cjf0a3` }], [`path`, { d: `M7 2v20`, key: `1473qp` }], [`path`, { d: `M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7`, key: `j28e5` }]]);
  var ze = C(`x`, [[`path`, { d: `M18 6 6 18`, key: `1bl5f8` }], [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }]]);
  var Be = { en: { brand: `Pizza and Burger`, nav: { home: `Home`, menu: `Menu`, branches: `Branches`, about: `About`, contact: `Contact` }, actions: { cart: `Cart`, orderNow: `Order Now`, exploreMenu: `Explore Full Menu`, addToCart: `Add to Cart`, addedToCart: `Added to Cart`, viewDetails: `Select & Customize`, backToMenu: `Back to Menu`, proceedToCheckout: `Proceed to Checkout`, openInGoogleMaps: `Open in Google Maps`, callRestaurant: `Call 01060904010`, copyWhatsAppOrder: `Copy Order Message`, copied: `Copied to Clipboard`, sendViaWhatsApp: `Send Order via WhatsApp`, clearCart: `Clear Cart`, remove: `Remove`, switchLang: `\u0627\u0644\u0639\u0631\u0628\u064A\u0629` }, home: { eyebrow: `Agouza / Mohandessin, Giza \xB7 Fresh & Tasty`, heroTitle: `Pizza, 200g Burgers, Pasta Tawagen & Waffles`, heroDesc: `Official menu with confirmed prices from Pizza and Burger at 6 Omaret El Petrol, Ahmed Orabi Street. Browse every category, customize pizza sizes & sauces, and send your order directly on WhatsApp.`, categoriesTitle: `Menu Categories`, categoriesSubtitle: `All 7 categories from our official menu card, complete with confirmed prices in EGP.`, popularNoticeTitle: `Popular Menu Picks`, popularNoticeBody: `Customer favorites across burgers, pizza, and cheddar fries.`, branchSectionTitle: `Agouza / Mohandessin Branch`, branchSectionDesc: `Order via WhatsApp on 01060904010 or call 01060904010 / 01152599571.` }, menu: { title: `Official Menu & Confirmed Prices`, subtitle: `Prices confirmed from our official menu card (EGP). Sandwiches include fries & coleslaw; pasta tawagen include fresh garlic mozzarella bread.`, searchPlaceholder: `Search burgers, pizza, pasta, waffles...`, allCategories: `All`, pricePending: `Price pending confirmation`, tempOldPrice: `Menu price`, egp: `EGP`, fromPrice: `From`, noResults: `No menu items match your search.`, pricesConfirmedNote: `Confirmed menu prices (EGP)` }, product: { categoryLabel: `Category`, priceLabel: `Confirmed Price`, optionsLabel: `Choose Size`, extrasLabel: `Add Sauces (+10 EGP each)`, pendingOptionsNotice: `You can add preparation notes or flavor preferences below before adding to cart.`, notesLabel: `Order / Preparation Notes (Optional)`, notesPlaceholder: `Example: Extra crispy, no onions, or preferred flavor...`, quantityLabel: `Quantity`, unitTotalLabel: `Total` }, cart: { title: `Shopping Cart`, emptyTitle: `Your cart is empty`, emptySubtitle: `Browse our menu to add Burgers, Pizza, Pasta Tawagen, Appetizers, Sauces, Waffles, or Drinks.`, itemTotal: `Order Subtotal`, pendingTotalNotice: `Confirmed menu subtotal shown above. Delivery fees (if applicable) are confirmed by the branch on WhatsApp.`, itemsCount: `items`, notesPrefix: `Note` }, checkout: { title: `WhatsApp Checkout`, subtitle: `Fill in your delivery details below to send your complete itemized order directly to Pizza and Burger on WhatsApp (01060904010).`, customerName: `Customer Name`, customerNamePlaceholder: `Enter your full name`, customerPhone: `Phone Number`, customerPhonePlaceholder: `01xxxxxxxxx`, deliveryAddress: `Delivery Address`, deliveryAddressPlaceholder: `Street, building, floor, apartment (Agouza / Mohandessin / Giza)`, branchSelect: `Select Branch`, orderNotes: `General Order Notes (Optional)`, orderNotesPlaceholder: `Any special delivery instructions or 4x4 pizza flavor selections...`, previewTitle: `Formatted WhatsApp Order Message`, whatsappConfirmedNote: `Official WhatsApp ordering number confirmed: 01060904010. Clicking Send opens WhatsApp with your full itemized order.`, whatsappPendingTitle: `Verified WhatsApp Number Pending Confirmation`, whatsappPendingBody: `A verified WhatsApp ordering number has not yet been confirmed by management.`, confirmationDisclaimer: `Note: Orders are prepared once the restaurant confirms receipt and delivery availability on WhatsApp or phone. Cash on delivery / payment details are confirmed directly with the branch.`, validationError: `Please fill in your name, phone number, and delivery address before sending.`, requestPreparedTitle: `Order Message Ready \u2014 Awaiting Branch Confirmation`, requestPreparedBody: `Your order has been prepared for WhatsApp (01060904010). Please complete sending in WhatsApp or call 01060904010 / 01152599571.` }, branches: { title: `Verified Branch`, subtitle: `Visit or order directly from our Agouza / Mohandessin location on Ahmed Orabi Street.`, verifiedBadge: `Verified Location`, addressLabel: `Address`, phoneLabel: `Phone & WhatsApp`, secondaryPhoneLabel: `Additional Phone`, hoursLabel: `Working Hours`, deliveryLabel: `Delivery Areas & Fees`, coordinatesLabel: `GPS Coordinates`, pendingConfirmation: `Confirm directly with branch on 01060904010`, mapTitle: `Interactive Branch Map`, mapUnavailable: `Interactive map preview requires a configured Google Maps API key. Use the button below to open exact coordinates in Google Maps.` }, about: { title: `About Pizza and Burger`, subtitle: `Fresh & Tasty Fast Food in Agouza / Mohandessin, Giza`, storyP1: `Pizza and Burger is located at 6 Omaret El Petrol, Ahmed Orabi Street, Agouza / Mohandessin, Giza, serving 200g grilled beef burgers, crispy chicken & seafood sandwiches, specialty pizzas, pasta tawagen, appetizers, and waffles.`, storyP2: `All sandwiches are served with French fries and coleslaw, and all pasta tawagen are served with fresh baked bread with garlic, olive oil, and mozzarella.`, ratingTitle: `Published Rating`, ratingDetail: `4.5 / 5 based on 37 Google Maps reviews (verify before final publication)`, accuracyTitle: `Confirmed Menu & Ordering`, accuracyBody: `All 62 menu items, sizes, sauces, and EGP prices on this site are taken directly from our official menu card, with direct WhatsApp ordering to 01060904010.` }, contact: { title: `Contact Us`, subtitle: `Order or reach Pizza and Burger in Agouza / Mohandessin, Giza.`, infoTitle: `Restaurant Contact Details`, whatsappStatusLabel: `WhatsApp Ordering`, whatsappPendingNote: `Pending verification of dedicated WhatsApp number by management.`, hoursNote: `Call 01060904010 or 01152599571 to confirm today\u2019s opening hours.`, socialTitle: `Social Media`, socialPending: `Official social media links remain unpublished until verified by management.` }, footer: { tagline: `Pizza, 200g Burgers, Pasta Tawagen & Waffles \xB7 Agouza, Giza`, quickLinks: `Navigation`, locationTitle: `Location & Contact`, accuracyNote: `Menu prices confirmed in EGP from official menu card.`, mapsNotice: `Map services integrated with Google Maps Platform.`, rights: `\xA9 2026 Pizza and Burger \u2014 Agouza, Giza.` } }, ar: { brand: `\u0628\u064A\u062A\u0632\u0627 \u0622\u0646\u062F \u0628\u0631\u062C\u0631`, nav: { home: `\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629`, menu: `\u0627\u0644\u0645\u0646\u064A\u0648`, branches: `\u0627\u0644\u0641\u0631\u0648\u0639`, about: `\u0645\u0646 \u0646\u062D\u0646`, contact: `\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627` }, actions: { cart: `\u0627\u0644\u0633\u0644\u0629`, orderNow: `\u0627\u0637\u0644\u0628 \u0627\u0644\u0622\u0646`, exploreMenu: `\u062A\u0635\u0641\u062D \u0627\u0644\u0645\u0646\u064A\u0648 \u0627\u0644\u0643\u0627\u0645\u0644`, addToCart: `\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629`, addedToCart: `\u062A\u0645\u062A \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0633\u0644\u0629`, viewDetails: `\u0627\u062E\u062A\u064A\u0627\u0631 \u0648\u062A\u062E\u0635\u064A\u0635`, backToMenu: `\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0645\u0646\u064A\u0648`, proceedToCheckout: `\u0625\u062A\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628`, openInGoogleMaps: `\u0641\u062A\u062D \u0641\u064A \u062E\u0631\u0627\u0626\u0637 \u062C\u0648\u062C\u0644`, callRestaurant: `\u0627\u062A\u0635\u0644 \u0639\u0644\u0649 01060904010`, copyWhatsAppOrder: `\u0646\u0633\u062E \u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0637\u0644\u0628`, copied: `\u062A\u0645 \u0627\u0644\u0646\u0633\u062E`, sendViaWhatsApp: `\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628`, clearCart: `\u0625\u0641\u0631\u0627\u063A \u0627\u0644\u0633\u0644\u0629`, remove: `\u062D\u0630\u0641`, switchLang: `English` }, home: { eyebrow: `\u0627\u0644\u0639\u062C\u0648\u0632\u0629 / \u0627\u0644\u0645\u0647\u0646\u062F\u0633\u064A\u0646\u060C \u0627\u0644\u062C\u064A\u0632\u0629 \xB7 Fresh & Tasty`, heroTitle: `\u0628\u064A\u062A\u0632\u0627\u060C \u0628\u0631\u062C\u0631 \u0662\u0660\u0660 \u062C\u0645\u060C \u0637\u0648\u0627\u062C\u0646 \u0628\u0627\u0633\u062A\u0627 \u0648\u0648\u0627\u0641\u0644`, heroDesc: `\u0627\u0644\u0645\u0646\u064A\u0648 \u0627\u0644\u0643\u0627\u0645\u0644 \u0648\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0645\u0624\u0643\u062F\u0629 \u0644\u0645\u0637\u0639\u0645 \u0628\u064A\u062A\u0632\u0627 \u0622\u0646\u062F \u0628\u0631\u062C\u0631 \u2014 \u0666 \u0639\u0645\u0627\u0631\u0627\u062A \u0627\u0644\u0628\u062A\u0631\u0648\u0644\u060C \u0634\u0627\u0631\u0639 \u0623\u062D\u0645\u062F \u0639\u0631\u0627\u0628\u064A. \u062A\u0635\u0641\u062D \u062C\u0645\u064A\u0639 \u0627\u0644\u0623\u0642\u0633\u0627\u0645\u060C \u0627\u062E\u062A\u0631 \u0627\u0644\u062D\u062C\u0645 \u0648\u0627\u0644\u0635\u0648\u0635\u0627\u062A \u0627\u0644\u0645\u0641\u0636\u0644\u0629\u060C \u0648\u0623\u0631\u0633\u0644 \u0637\u0644\u0628\u0643 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628.`, categoriesTitle: `\u0623\u0642\u0633\u0627\u0645 \u0627\u0644\u0645\u0646\u064A\u0648`, categoriesSubtitle: `\u0627\u0644\u0623\u0642\u0633\u0627\u0645 \u0627\u0644\u0633\u0628\u0639\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u0645\u0646 \u0645\u0646\u064A\u0648 \u0627\u0644\u0645\u0637\u0639\u0645 \u0627\u0644\u0631\u0633\u0645\u064A \u0628\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0645\u0624\u0643\u062F\u0629 \u0628\u0627\u0644\u062C\u0646\u064A\u0647 \u0627\u0644\u0645\u0635\u0631\u064A.`, popularNoticeTitle: `\u0627\u0644\u0623\u0635\u0646\u0627\u0641 \u0627\u0644\u0645\u0645\u064A\u0632\u0629`, popularNoticeBody: `\u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A \u0645\u0645\u064A\u0632\u0629 \u0645\u0646 \u0627\u0644\u0628\u0631\u062C\u0631 \u0648\u0627\u0644\u0628\u064A\u062A\u0632\u0627 \u0648\u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0628\u0627\u0644\u0634\u064A\u062F\u0631.`, branchSectionTitle: `\u0641\u0631\u0639 \u0627\u0644\u0639\u062C\u0648\u0632\u0629 / \u0627\u0644\u0645\u0647\u0646\u062F\u0633\u064A\u0646`, branchSectionDesc: `\u0644\u0644\u0637\u0644\u0628 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0639\u0644\u0649 01060904010 \u0623\u0648 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0639\u0644\u0649 01060904010 / 01152599571.` }, menu: { title: `\u0627\u0644\u0645\u0646\u064A\u0648 \u0627\u0644\u0631\u0633\u0645\u064A \u0648\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0645\u0624\u0643\u062F\u0629`, subtitle: `\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0645\u0624\u0643\u062F\u0629 \u0628\u0627\u0644\u062C\u0646\u064A\u0647 \u0627\u0644\u0645\u0635\u0631\u064A \u062D\u0633\u0628 \u0645\u0646\u064A\u0648 \u0627\u0644\u0645\u0637\u0639\u0645. \u062C\u0645\u064A\u0639 \u0627\u0644\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u062A\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648\u060C \u0648\u062C\u0645\u064A\u0639 \u0627\u0644\u0637\u0648\u0627\u062C\u0646 \u062A\u0642\u062F\u0645 \u0645\u0639 \u062E\u0628\u0632\u0646\u0627 \u0627\u0644\u0637\u0627\u0632\u062C \u0628\u0627\u0644\u062B\u0648\u0645 \u0648\u0632\u064A\u062A \u0627\u0644\u0632\u064A\u062A\u0648\u0646 \u0648\u0627\u0644\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627.`, searchPlaceholder: `\u0627\u0628\u062D\u062B \u0639\u0646 \u0628\u0631\u062C\u0631\u060C \u0628\u064A\u062A\u0632\u0627\u060C \u0637\u0648\u0627\u062C\u0646\u060C \u0648\u0627\u0641\u0644...`, allCategories: `\u0627\u0644\u0643\u0644`, pricePending: `\u0627\u0644\u0633\u0639\u0631 \u0642\u064A\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F`, tempOldPrice: `\u0633\u0639\u0631 \u0627\u0644\u0645\u0646\u064A\u0648`, egp: `\u062C.\u0645`, fromPrice: `\u064A\u0628\u062F\u0623 \u0645\u0646`, noResults: `\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0628\u062D\u062B\u0643.`, pricesConfirmedNote: `\u0623\u0633\u0639\u0627\u0631 \u0645\u0624\u0643\u062F\u0629 \u0645\u0646 \u0627\u0644\u0645\u0646\u064A\u0648 (\u062C.\u0645)` }, product: { categoryLabel: `\u0627\u0644\u0642\u0633\u0645`, priceLabel: `\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0645\u0624\u0643\u062F`, optionsLabel: `\u0627\u062E\u062A\u0631 \u0627\u0644\u062D\u062C\u0645`, extrasLabel: `\u0625\u0636\u0627\u0641\u0629 \u0635\u0648\u0635\u0627\u062A (+\u0661\u0660 \u062C.\u0645 \u0644\u0644\u0635\u0648\u0635)`, pendingOptionsNotice: `\u064A\u0645\u0643\u0646\u0643 \u0643\u062A\u0627\u0628\u0629 \u0623\u064A \u0645\u0644\u0627\u062D\u0638\u0627\u062A \u062E\u0627\u0635\u0629 \u0628\u0627\u0644\u062A\u062D\u0636\u064A\u0631 \u0623\u0648 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0646\u0643\u0647\u0627\u062A \u0623\u062F\u0646\u0627\u0647 \u0642\u0628\u0644 \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0633\u0644\u0629.`, notesLabel: `\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0644\u0637\u0644\u0628 \u0623\u0648 \u0627\u0644\u062A\u062D\u0636\u064A\u0631 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)`, notesPlaceholder: `\u0645\u062B\u0627\u0644: \u0628\u062F\u0648\u0646 \u0628\u0635\u0644\u060C \u0635\u0648\u0635 \u0632\u064A\u0627\u062F\u0629\u060C \u0623\u0648 \u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0646\u0643\u0647\u0627\u062A...`, quantityLabel: `\u0627\u0644\u0643\u0645\u064A\u0629`, unitTotalLabel: `\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A` }, cart: { title: `\u0633\u0644\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062A`, emptyTitle: `\u0633\u0644\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0641\u0627\u0631\u063A\u0629`, emptySubtitle: `\u062A\u0635\u0641\u062D \u0627\u0644\u0645\u0646\u064A\u0648 \u0644\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0628\u0631\u062C\u0631\u060C \u0627\u0644\u0628\u064A\u062A\u0632\u0627\u060C \u0637\u0648\u0627\u062C\u0646 \u0627\u0644\u0628\u0627\u0633\u062A\u0627\u060C \u0627\u0644\u0645\u0642\u0628\u0644\u0627\u062A\u060C \u0627\u0644\u0635\u0648\u0635\u0627\u062A\u060C \u0627\u0644\u0648\u0627\u0641\u0644\u060C \u0623\u0648 \u0627\u0644\u0645\u0634\u0631\u0648\u0628\u0627\u062A.`, itemTotal: `\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0637\u0644\u0628`, pendingTotalNotice: `\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A \u0645\u062D\u0633\u0648\u0628 \u0648\u0641\u0642 \u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0645\u0624\u0643\u062F\u0629 \u0644\u0644\u0645\u0646\u064A\u0648. \u0631\u0633\u0648\u0645 \u0627\u0644\u062A\u0648\u0635\u064A\u0644 (\u0625\u0646 \u0648\u062C\u062F\u062A) \u064A\u062A\u0645 \u062A\u0623\u0643\u064A\u062F\u0647\u0627 \u0645\u0646 \u0627\u0644\u0641\u0631\u0639 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628.`, itemsCount: `\u0639\u0646\u0627\u0635\u0631`, notesPrefix: `\u0645\u0644\u0627\u062D\u0638\u0629` }, checkout: { title: `\u0625\u062A\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628`, subtitle: `\u0623\u062F\u062E\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0623\u062F\u0646\u0627\u0647 \u0644\u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628\u0643 \u0645\u0641\u0635\u0644\u0627\u064B \u0628\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0645\u0628\u0627\u0634\u0631\u0629 \u0625\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628 \u0628\u064A\u062A\u0632\u0627 \u0622\u0646\u062F \u0628\u0631\u062C\u0631 (01060904010).`, customerName: `\u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u064A\u0644`, customerNamePlaceholder: `\u0623\u062F\u062E\u0644 \u0627\u0644\u0627\u0633\u0645 \u0628\u0627\u0644\u0643\u0627\u0645\u0644`, customerPhone: `\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641`, customerPhonePlaceholder: `01xxxxxxxxx`, deliveryAddress: `\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0648\u0635\u064A\u0644`, deliveryAddressPlaceholder: `\u0627\u0644\u0634\u0627\u0631\u0639\u060C \u0631\u0642\u0645 \u0627\u0644\u0639\u0642\u0627\u0631\u060C \u0627\u0644\u062F\u0648\u0631\u060C \u0627\u0644\u0634\u0642\u0629 (\u0627\u0644\u0639\u062C\u0648\u0632\u0629 / \u0627\u0644\u0645\u0647\u0646\u062F\u0633\u064A\u0646 / \u0627\u0644\u062C\u064A\u0632\u0629)`, branchSelect: `\u0627\u062E\u062A\u0631 \u0627\u0644\u0641\u0631\u0639`, orderNotes: `\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0639\u0627\u0645\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)`, orderNotesPlaceholder: `\u0623\u064A \u062A\u0639\u0644\u064A\u0645\u0627\u062A \u0644\u0644\u062A\u0648\u0635\u064A\u0644 \u0623\u0648 \u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A \u0628\u064A\u062A\u0632\u0627 4*4...`, previewTitle: `\u0645\u0639\u0627\u064A\u0646\u0629 \u0631\u0633\u0627\u0644\u0629 \u0637\u0644\u0628 \u0648\u0627\u062A\u0633\u0627\u0628`, whatsappConfirmedNote: `\u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0631\u0633\u0645\u064A \u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0645\u0624\u0643\u062F: 01060904010. \u0628\u0627\u0644\u0636\u063A\u0637 \u0639\u0644\u0649 \u0625\u0631\u0633\u0627\u0644 \u0633\u064A\u062A\u0645 \u0641\u062A\u062D \u0648\u0627\u062A\u0633\u0627\u0628 \u0628\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0637\u0644\u0628 \u0643\u0627\u0645\u0644\u0629.`, whatsappPendingTitle: `\u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0645\u0624\u0643\u062F \u0642\u064A\u062F \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631`, whatsappPendingBody: `\u0644\u0645 \u064A\u062A\u0645 \u062A\u0623\u0643\u064A\u062F \u0631\u0642\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u0631\u0633\u0645\u064A \u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0645\u0646 \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0628\u0639\u062F.`, confirmationDisclaimer: `\u0645\u0644\u0627\u062D\u0638\u0629: \u064A\u0628\u062F\u0623 \u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0637\u0644\u0628 \u0628\u0639\u062F \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0645\u0637\u0639\u0645 \u0644\u0627\u0633\u062A\u0644\u0627\u0645 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0648\u062A\u0648\u0627\u0641\u0631 \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0623\u0648 \u0627\u0644\u0647\u0627\u062A\u0641.`, validationError: `\u064A\u0631\u062C\u0649 \u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0627\u0633\u0645 \u0648\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641 \u0648\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0642\u0628\u0644 \u0627\u0644\u0625\u0631\u0633\u0627\u0644.`, requestPreparedTitle: `\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0637\u0644\u0628 \u062C\u0627\u0647\u0632\u0629 \u2014 \u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0641\u0631\u0639`, requestPreparedBody: `\u062A\u0645 \u062A\u062C\u0647\u064A\u0632 \u062A\u0641\u0627\u0635\u064A\u0644 \u0637\u0644\u0628\u0643 \u0644\u0644\u0625\u0631\u0633\u0627\u0644 \u0625\u0644\u0649 01060904010. \u0623\u0643\u0645\u0644 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0623\u0648 \u0627\u062A\u0635\u0644 \u0639\u0644\u0649 01060904010 / 01152599571.` }, branches: { title: `\u0627\u0644\u0641\u0631\u0639 \u0627\u0644\u0645\u0639\u062A\u0645\u062F`, subtitle: `\u062A\u0641\u0636\u0644\u0648\u0627 \u0628\u0632\u064A\u0627\u0631\u062A\u0646\u0627 \u0623\u0648 \u0627\u0644\u0637\u0644\u0628 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 \u0641\u0631\u0639 \u0627\u0644\u0639\u062C\u0648\u0632\u0629 / \u0627\u0644\u0645\u0647\u0646\u062F\u0633\u064A\u0646 \u0628\u0634\u0627\u0631\u0639 \u0623\u062D\u0645\u062F \u0639\u0631\u0627\u0628\u064A.`, verifiedBadge: `\u0645\u0648\u0642\u0639 \u0645\u0624\u0643\u062F`, addressLabel: `\u0627\u0644\u0639\u0646\u0648\u0627\u0646`, phoneLabel: `\u0627\u0644\u0647\u0627\u062A\u0641 \u0648\u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628`, secondaryPhoneLabel: `\u0647\u0627\u062A\u0641 \u0625\u0636\u0627\u0641\u064A`, hoursLabel: `\u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0639\u0645\u0644`, deliveryLabel: `\u0645\u0646\u0627\u0637\u0642 \u0648\u0631\u0633\u0648\u0645 \u0627\u0644\u062A\u0648\u0635\u064A\u0644`, coordinatesLabel: `\u0627\u0644\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A`, pendingConfirmation: `\u062A\u064F\u0624\u0643\u062F \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0639 \u0627\u0644\u0641\u0631\u0639 \u0639\u0644\u0649 01060904010`, mapTitle: `\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0641\u0631\u0639 \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629`, mapUnavailable: `\u062A\u062A\u0637\u0644\u0628 \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629 \u062A\u0641\u0639\u064A\u0644 \u0645\u0641\u062A\u0627\u062D Google Maps API. \u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0632\u0631 \u0623\u062F\u0646\u0627\u0647 \u0644\u0641\u062A\u062D \u0627\u0644\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A \u0627\u0644\u062F\u0642\u064A\u0642\u0629 \u0641\u064A \u062E\u0631\u0627\u0626\u0637 \u062C\u0648\u062C\u0644.` }, about: { title: `\u0639\u0646 \u0628\u064A\u062A\u0632\u0627 \u0622\u0646\u062F \u0628\u0631\u062C\u0631`, subtitle: `\u0648\u062C\u0628\u0627\u062A \u0633\u0631\u064A\u0639\u0629 \u0645\u0645\u064A\u0632\u0629 \u0641\u064A \u0627\u0644\u0639\u062C\u0648\u0632\u0629 / \u0627\u0644\u0645\u0647\u0646\u062F\u0633\u064A\u0646\u060C \u0627\u0644\u062C\u064A\u0632\u0629`, storyP1: `\u064A\u0642\u0639 \u0645\u0637\u0639\u0645 \u0628\u064A\u062A\u0632\u0627 \u0622\u0646\u062F \u0628\u0631\u062C\u0631 \u0641\u064A \u0666 \u0639\u0645\u0627\u0631\u0627\u062A \u0627\u0644\u0628\u062A\u0631\u0648\u0644\u060C \u0634\u0627\u0631\u0639 \u0623\u062D\u0645\u062F \u0639\u0631\u0627\u0628\u064A\u060C \u0627\u0644\u0639\u062C\u0648\u0632\u0629 / \u0627\u0644\u0645\u0647\u0646\u062F\u0633\u064A\u0646\u060C \u0627\u0644\u062C\u064A\u0632\u0629\u060C \u0648\u064A\u0642\u062F\u0645 \u0628\u0631\u062C\u0631 \u0627\u0644\u0644\u062D\u0645 \u0627\u0644\u0645\u0634\u0648\u064A \u0662\u0660\u0660 \u062C\u0645 \u0648\u0633\u0627\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0627\u0644\u062F\u062C\u0627\u062C \u0627\u0644\u0643\u0631\u0633\u0628\u064A \u0648\u0627\u0644\u0633\u064A \u0641\u0648\u062F \u0648\u0627\u0644\u0628\u064A\u062A\u0632\u0627 \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A\u0629 \u0648\u0627\u0644\u062E\u0627\u0635\u0629 \u0648\u0637\u0648\u0627\u062C\u0646 \u0627\u0644\u0628\u0627\u0633\u062A\u0627 \u0648\u0627\u0644\u0645\u0642\u0628\u0644\u0627\u062A \u0648\u0627\u0644\u0648\u0627\u0641\u0644.`, storyP2: `\u062C\u0645\u064A\u0639 \u0627\u0644\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u062A\u0642\u062F\u0645 \u0645\u0639 \u0627\u0644\u0628\u0637\u0627\u0637\u0633 \u0648\u0627\u0644\u0643\u0648\u0644 \u0633\u0644\u0648\u060C \u0648\u062C\u0645\u064A\u0639 \u0627\u0644\u0637\u0648\u0627\u062C\u0646 \u062A\u0642\u062F\u0645 \u0645\u0639 \u062E\u0628\u0632\u0646\u0627 \u0627\u0644\u0637\u0627\u0632\u062C \u0628\u0627\u0644\u062B\u0648\u0645 \u0648\u0632\u064A\u062A \u0627\u0644\u0632\u064A\u062A\u0648\u0646 \u0648\u0627\u0644\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627.`, ratingTitle: `\u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0645\u0646\u0634\u0648\u0631`, ratingDetail: `\u0664.\u0665 / \u0665 \u0645\u0646 \u0663\u0667 \u0645\u0631\u0627\u062C\u0639\u0629 \u0639\u0644\u0649 \u062E\u0631\u0627\u0626\u0637 \u062C\u0648\u062C\u0644 (\u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0642\u0642 \u0642\u0628\u0644 \u0627\u0644\u0646\u0634\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A)`, accuracyTitle: `\u0645\u0646\u064A\u0648 \u0648\u0623\u0633\u0639\u0627\u0631 \u0645\u0624\u0643\u062F\u0629`, accuracyBody: `\u062C\u0645\u064A\u0639 \u0627\u0644\u0623\u0635\u0646\u0627\u0641 \u0627\u0644\u0640 \u0666\u0662 \u0648\u0627\u0644\u0623\u062D\u062C\u0627\u0645 \u0648\u0627\u0644\u0635\u0648\u0635\u0627\u062A \u0648\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0645\u0623\u062E\u0648\u0630\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 \u0645\u0646\u064A\u0648 \u0627\u0644\u0645\u0637\u0639\u0645 \u0627\u0644\u0631\u0633\u0645\u064A \u0645\u0639 \u062E\u062F\u0645\u0629 \u0627\u0644\u0637\u0644\u0628 \u0627\u0644\u0645\u0628\u0627\u0634\u0631 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 01060904010.` }, contact: { title: `\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627`, subtitle: `\u0627\u0637\u0644\u0628 \u0623\u0648 \u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0628\u064A\u062A\u0632\u0627 \u0622\u0646\u062F \u0628\u0631\u062C\u0631 \u0641\u064A \u0627\u0644\u0639\u062C\u0648\u0632\u0629 / \u0627\u0644\u0645\u0647\u0646\u062F\u0633\u064A\u0646\u060C \u0627\u0644\u062C\u064A\u0632\u0629.`, infoTitle: `\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0648\u0627\u0635\u0644`, whatsappStatusLabel: `\u0627\u0644\u0637\u0644\u0628 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628`, whatsappPendingNote: `\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u0623\u0643\u064A\u062F \u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0631\u0633\u0645\u064A \u0645\u0646 \u0627\u0644\u0625\u062F\u0627\u0631\u0629.`, hoursNote: `\u0627\u062A\u0635\u0644 \u0639\u0644\u0649 01060904010 \u0623\u0648 01152599571 \u0644\u0644\u062A\u0623\u0643\u062F \u0645\u0646 \u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u064A\u0648\u0645\u064A\u0629.`, socialTitle: `\u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u064A`, socialPending: `\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u064A \u0627\u0644\u0631\u0633\u0645\u064A\u0629 \u0628\u0639\u062F \u0648\u062A\u0628\u0642\u0649 \u063A\u064A\u0631 \u0645\u0646\u0634\u0648\u0631\u0629.` }, footer: { tagline: `\u0628\u064A\u062A\u0632\u0627\u060C \u0628\u0631\u062C\u0631 \u0662\u0660\u0660 \u062C\u0645\u060C \u0637\u0648\u0627\u062C\u0646 \u0628\u0627\u0633\u062A\u0627 \u0648\u0648\u0627\u0641\u0644 \xB7 \u0627\u0644\u0639\u062C\u0648\u0632\u0629\u060C \u0627\u0644\u062C\u064A\u0632\u0629`, quickLinks: `\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u0645\u0648\u0642\u0639`, locationTitle: `\u0627\u0644\u0645\u0648\u0642\u0639 \u0648\u0627\u0644\u062A\u0648\u0627\u0635\u0644`, accuracyNote: `\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0645\u0624\u0643\u062F\u0629 \u0628\u0627\u0644\u062C\u0646\u064A\u0647 \u0627\u0644\u0645\u0635\u0631\u064A \u062D\u0633\u0628 \u0645\u0646\u064A\u0648 \u0627\u0644\u0645\u0637\u0639\u0645 \u0627\u0644\u0631\u0633\u0645\u064A.`, mapsNotice: `\u062E\u062F\u0645\u0627\u062A \u0627\u0644\u062E\u0631\u0627\u0626\u0637 \u0645\u062F\u0639\u0648\u0645\u0629 \u0639\u0628\u0631 Google Maps Platform.`, rights: `\xA9 \u0662\u0660\u0662\u0666 \u0628\u064A\u062A\u0632\u0627 \u0622\u0646\u062F \u0628\u0631\u062C\u0631 \u2014 \u0627\u0644\u0639\u062C\u0648\u0632\u0629\u060C \u0627\u0644\u062C\u064A\u0632\u0629.` } } };
  var Ve = o(((e2) => {
    (function() {
      function t2(e3) {
        if (e3 == null) return null;
        if (typeof e3 == `function`) return e3.$$typeof === ce2 ? null : e3.displayName || e3.name || null;
        if (typeof e3 == `string`) return e3;
        switch (e3) {
          case v2:
            return `Fragment`;
          case b2:
            return `Profiler`;
          case y2:
            return `StrictMode`;
          case re2:
            return `Suspense`;
          case x2:
            return `SuspenseList`;
          case oe2:
            return `Activity`;
          case se2:
            return `ViewTransition`;
        }
        if (typeof e3 == `object`) switch (typeof e3.tag == `number` && console.error(`Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.`), e3.$$typeof) {
          case _2:
            return `Portal`;
          case te2:
            return e3.displayName || `Context`;
          case ee2:
            return (e3._context.displayName || `Context`) + `.Consumer`;
          case ne2:
            var n3 = e3.render;
            return e3 = e3.displayName, e3 ||= (e3 = n3.displayName || n3.name || ``, e3 === `` ? `ForwardRef` : `ForwardRef(` + e3 + `)`), e3;
          case ie2:
            return n3 = e3.displayName || null, n3 === null ? t2(e3.type) || `Memo` : n3;
          case ae2:
            n3 = e3._payload, e3 = e3._init;
            try {
              return t2(e3(n3));
            } catch {
            }
        }
        return null;
      }
      function n2(e3) {
        return `` + e3;
      }
      function r2(e3) {
        try {
          n2(e3);
          var t3 = false;
        } catch {
          t3 = true;
        }
        if (t3) {
          t3 = console;
          var r3 = t3.error, i3 = typeof Symbol == `function` && Symbol.toStringTag && e3[Symbol.toStringTag] || e3.constructor.name || `Object`;
          return r3.call(t3, `The provided key is an unsupported type %s. This value must be coerced to a string before using it here.`, i3), n2(e3);
        }
      }
      function i2(e3) {
        if (e3 === v2) return `<>`;
        if (typeof e3 == `object` && e3 && e3.$$typeof === ae2) return `<...>`;
        try {
          var n3 = t2(e3);
          return n3 ? `<` + n3 + `>` : `<...>`;
        } catch {
          return `<...>`;
        }
      }
      function a2() {
        var e3 = le2.A;
        return e3 === null ? null : e3.getOwner();
      }
      function o2() {
        return Error(`react-stack-top-frame`);
      }
      function s2(e3) {
        if (ue2.call(e3, `key`)) {
          var t3 = Object.getOwnPropertyDescriptor(e3, `key`).get;
          if (t3 && t3.isReactWarning) return false;
        }
        return e3.key !== void 0;
      }
      function c2(e3, t3) {
        function n3() {
          pe2 || (pe2 = true, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t3));
        }
        n3.isReactWarning = true, Object.defineProperty(e3, "key", { get: n3, configurable: true });
      }
      function l2() {
        var e3 = t2(this.type);
        return me2[e3] || (me2[e3] = true, console.error(`Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.`)), e3 = this.props.ref, e3 === void 0 ? null : e3;
      }
      function u2(e3, t3, n3, r3, i3, a3) {
        var o3 = n3.ref;
        return e3 = { $$typeof: g2, type: e3, key: t3, props: n3, _owner: r3 }, (o3 === void 0 ? null : o3) === null ? Object.defineProperty(e3, "ref", { enumerable: false, value: null }) : Object.defineProperty(e3, "ref", { enumerable: false, get: l2 }), e3._store = {}, Object.defineProperty(e3._store, "validated", { configurable: false, enumerable: false, writable: true, value: 0 }), Object.defineProperty(e3, "_debugInfo", { configurable: false, enumerable: false, writable: true, value: null }), Object.defineProperty(e3, "_debugStack", { configurable: false, enumerable: false, writable: true, value: i3 }), Object.defineProperty(e3, "_debugTask", { configurable: false, enumerable: false, writable: true, value: a3 }), Object.freeze && (Object.freeze(e3.props), Object.freeze(e3)), e3;
      }
      function d2(e3, n3, i3, o3, l3, d3) {
        var f2 = n3.children;
        if (f2 !== void 0) {
          if (o3) {
            if (de2(f2)) {
              for (o3 = 0; o3 < f2.length; o3++) p2(f2[o3]);
              Object.freeze && Object.freeze(f2);
            } else console.error(`React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.`);
          } else p2(f2);
        }
        if (ue2.call(n3, `key`)) {
          f2 = t2(e3);
          var m3 = Object.keys(n3).filter(function(e4) {
            return e4 !== `key`;
          });
          o3 = 0 < m3.length ? `{key: someKey, ` + m3.join(`: ..., `) + `: ...}` : `{key: someKey}`, _e2[f2 + o3] || (m3 = 0 < m3.length ? `{` + m3.join(`: ..., `) + `: ...}` : `{}`, console.error(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, o3, f2, m3, f2), _e2[f2 + o3] = true);
        }
        if (f2 = null, i3 !== void 0 && (r2(i3), f2 = `` + i3), s2(n3) && (r2(n3.key), f2 = `` + n3.key), `key` in n3) for (var h3 in i3 = {}, n3) h3 !== `key` && (i3[h3] = n3[h3]);
        else i3 = n3;
        return f2 && c2(i3, typeof e3 == `function` ? e3.displayName || e3.name || `Unknown` : e3), u2(e3, f2, i3, a2(), l3, d3);
      }
      function p2(e3) {
        m2(e3) ? e3._store && (e3._store.validated = 1) : typeof e3 == `object` && e3 && e3.$$typeof === ae2 && (e3._payload.status === `fulfilled` ? m2(e3._payload.value) && e3._payload.value._store && (e3._payload.value._store.validated = 1) : e3._store && (e3._store.validated = 1));
      }
      function m2(e3) {
        return typeof e3 == `object` && !!e3 && e3.$$typeof === g2;
      }
      var h2 = f(), g2 = Symbol.for(`react.transitional.element`), _2 = Symbol.for(`react.portal`), v2 = Symbol.for(`react.fragment`), y2 = Symbol.for(`react.strict_mode`), b2 = Symbol.for(`react.profiler`), ee2 = Symbol.for(`react.consumer`), te2 = Symbol.for(`react.context`), ne2 = Symbol.for(`react.forward_ref`), re2 = Symbol.for(`react.suspense`), x2 = Symbol.for(`react.suspense_list`), ie2 = Symbol.for(`react.memo`), ae2 = Symbol.for(`react.lazy`), oe2 = Symbol.for(`react.activity`), se2 = Symbol.for(`react.view_transition`), ce2 = Symbol.for(`react.client.reference`), le2 = h2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ue2 = Object.prototype.hasOwnProperty, de2 = Array.isArray, fe2 = console.createTask ? console.createTask : function() {
        return null;
      };
      h2 = { react_stack_bottom_frame: function(e3) {
        return e3();
      } };
      var pe2, me2 = {}, he2 = h2.react_stack_bottom_frame.bind(h2, o2)(), ge2 = fe2(i2(o2)), _e2 = {};
      e2.Fragment = v2, e2.jsxDEV = function(e3, t3, n3, r3) {
        var a3 = 1e4 > le2.recentlyCreatedOwnerStacks++;
        if (a3) {
          var o3 = Error.stackTraceLimit;
          Error.stackTraceLimit = 10;
          var s3 = Error(`react-stack-top-frame`);
          Error.stackTraceLimit = o3;
        } else s3 = he2;
        return d2(e3, t3, n3, r3, s3, a3 ? fe2(i2(e3)) : ge2);
      };
    })();
  }));
  var E = o(((e2, t2) => {
    t2.exports = Ve();
  }))();
  var He = `/app/applet/src/components/Header.tsx`;
  function Ue({ lang: e2, currentPage: t2, cartCount: n2, onNavigate: r2, onToggleLang: i2, onOpenCart: a2 }) {
    let [o2, s2] = (0, _.useState)(false), c2 = Be[e2], l2 = [{ page: `home`, label: c2.nav.home }, { page: `menu`, label: c2.nav.menu }, { page: `branches`, label: c2.nav.branches }, { page: `about`, label: c2.nav.about }, { page: `contact`, label: c2.nav.contact }], u2 = (e3) => {
      r2(e3), s2(false);
    };
    return (0, E.jsxDEV)(`header`, { className: `sticky top-0 z-40 w-full bg-[#09090B]/95 backdrop-blur-md border-b border-zinc-800/80`, children: [(0, E.jsxDEV)(`div`, { className: `max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8`, children: [(0, E.jsxDEV)(`button`, { type: `button`, onClick: () => u2(`home`), className: `text-lg sm:text-xl font-bold tracking-tight text-white hover:text-red-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded`, children: c2.brand }, void 0, false, { fileName: He, lineNumber: 43, columnNumber: 9 }, this), (0, E.jsxDEV)(`nav`, { "aria-label": `Primary Navigation`, className: `hidden md:flex items-center gap-7`, children: l2.map((e3) => {
      let n3 = t2 === e3.page || e3.page === `menu` && t2 === `product`;
      return (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => u2(e3.page), className: `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${n3 ? `text-white border-red-600` : `text-zinc-400 border-transparent hover:text-white hover:border-zinc-700`}`, children: e3.label }, e3.page, false, { fileName: He, lineNumber: 61, columnNumber: 15 }, this);
    }) }, void 0, false, { fileName: He, lineNumber: 52, columnNumber: 9 }, this), (0, E.jsxDEV)(`div`, { className: `flex items-center gap-3 shrink-0`, children: [(0, E.jsxDEV)(`button`, { type: `button`, onClick: i2, className: `inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded`, "aria-label": e2 === `en` ? `Switch to Arabic` : `\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0644\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629`, children: [(0, E.jsxDEV)(De, { className: `w-3.5 h-3.5 text-zinc-400` }, void 0, false, { fileName: He, lineNumber: 85, columnNumber: 13 }, this), (0, E.jsxDEV)(`span`, { children: c2.actions.switchLang }, void 0, false, { fileName: He, lineNumber: 86, columnNumber: 13 }, this)] }, void 0, true, { fileName: He, lineNumber: 79, columnNumber: 11 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: a2, className: `inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400`, children: [(0, E.jsxDEV)(Fe, { className: `w-4 h-4` }, void 0, false, { fileName: He, lineNumber: 94, columnNumber: 13 }, this), (0, E.jsxDEV)(`span`, { children: c2.actions.cart }, void 0, false, { fileName: He, lineNumber: 95, columnNumber: 13 }, this), (0, E.jsxDEV)(`span`, { className: `tabular-nums`, children: [`(`, n2, `)`] }, void 0, true, { fileName: He, lineNumber: 96, columnNumber: 13 }, this)] }, void 0, true, { fileName: He, lineNumber: 89, columnNumber: 11 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => s2((e3) => !e3), className: `md:hidden p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer`, "aria-label": `Toggle menu`, children: o2 ? (0, E.jsxDEV)(ze, { className: `w-5 h-5` }, void 0, false, { fileName: He, lineNumber: 105, columnNumber: 31 }, this) : (0, E.jsxDEV)(ke, { className: `w-5 h-5` }, void 0, false, { fileName: He, lineNumber: 105, columnNumber: 59 }, this) }, void 0, false, { fileName: He, lineNumber: 99, columnNumber: 11 }, this)] }, void 0, true, { fileName: He, lineNumber: 78, columnNumber: 9 }, this)] }, void 0, true, { fileName: He, lineNumber: 41, columnNumber: 7 }, this), o2 && (0, E.jsxDEV)(`div`, { className: `md:hidden border-t border-zinc-800 bg-[#09090B] px-4 py-3 space-y-1`, children: l2.map((e3) => {
      let n3 = t2 === e3.page;
      return (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => u2(e3.page), className: `w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${n3 ? `bg-red-600/15 text-white` : `text-zinc-400 hover:text-white hover:bg-zinc-900`}`, children: e3.label }, e3.page, false, { fileName: He, lineNumber: 116, columnNumber: 15 }, this);
    }) }, void 0, false, { fileName: He, lineNumber: 112, columnNumber: 9 }, this)] }, void 0, true, { fileName: He, lineNumber: 40, columnNumber: 5 }, this);
  }
  var D = { name: { en: `Pizza and Burger`, ar: `\u0628\u064A\u062A\u0632\u0627 \u0622\u0646\u062F \u0628\u0631\u062C\u0631` }, category: { en: `Fast Food Restaurant`, ar: `\u0645\u0637\u0639\u0645 \u0648\u062C\u0628\u0627\u062A \u0633\u0631\u064A\u0639\u0629` }, specialties: { en: `Pizza, Burgers, Pasta Tawagen & Waffles`, ar: `\u0628\u064A\u062A\u0632\u0627\u060C \u0628\u0631\u062C\u0631\u060C \u0637\u0648\u0627\u062C\u0646 \u0628\u0627\u0633\u062A\u0627\u060C \u0648\u0648\u0627\u0641\u0644` }, knownAddress: { en: `6 Omaret El Petrol, Ahmed Orabi Street, Agouza / Mohandessin, Giza, Egypt`, ar: `\u0666 \u0639\u0645\u0627\u0631\u0627\u062A \u0627\u0644\u0628\u062A\u0631\u0648\u0644\u060C \u0634\u0627\u0631\u0639 \u0623\u062D\u0645\u062F \u0639\u0631\u0627\u0628\u064A - \u0627\u0644\u0645\u0647\u0646\u062F\u0633\u064A\u0646\u060C \u0627\u0644\u0639\u062C\u0648\u0632\u0629\u060C \u0627\u0644\u062C\u064A\u0632\u0629\u060C \u0645\u0635\u0631` }, listedPhone: `01060904010`, secondaryPhone: `01152599571`, verifiedWhatsAppNumber: `201060904010`, publishedRating: { score: 4.5, reviewCount: 37, verifyBeforePublication: true }, workingHours: null, deliveryFee: null, deliveryAreas: null, paymentMethods: null, socialLinks: [], heroImage: `./src/assets/images/hero_pizza_burger_1795843037309.jpg` };
  var We = `/app/applet/src/components/Footer.tsx`;
  function Ge({ lang: e2, onNavigate: t2 }) {
    let n2 = Be[e2];
    return (0, E.jsxDEV)(`footer`, { className: `border-t border-zinc-800/80 bg-[#070709] text-zinc-400`, children: [(0, E.jsxDEV)(`div`, { className: `max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10`, children: [(0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`p`, { className: `text-lg font-bold text-white mb-2`, children: n2.brand }, void 0, false, { fileName: We, lineNumber: 17, columnNumber: 11 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm text-zinc-400 leading-relaxed mb-4`, children: n2.footer.tagline }, void 0, false, { fileName: We, lineNumber: 18, columnNumber: 11 }, this), (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-500 leading-relaxed`, children: n2.footer.accuracyNote }, void 0, false, { fileName: We, lineNumber: 21, columnNumber: 11 }, this)] }, void 0, true, { fileName: We, lineNumber: 16, columnNumber: 9 }, this), (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`p`, { className: `text-sm font-semibold text-white mb-3`, children: n2.footer.quickLinks }, void 0, false, { fileName: We, lineNumber: 27, columnNumber: 11 }, this), (0, E.jsxDEV)(`ul`, { className: `space-y-2 text-sm`, children: [[`home`, n2.nav.home], [`menu`, n2.nav.menu], [`branches`, n2.nav.branches], [`about`, n2.nav.about], [`contact`, n2.nav.contact], [`cart`, n2.actions.cart]].map(([e3, n3]) => (0, E.jsxDEV)(`li`, { children: (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => t2(e3), className: `hover:text-white transition-colors cursor-pointer`, children: n3 }, void 0, false, { fileName: We, lineNumber: 42, columnNumber: 17 }, this) }, e3, false, { fileName: We, lineNumber: 41, columnNumber: 15 }, this)) }, void 0, false, { fileName: We, lineNumber: 30, columnNumber: 11 }, this)] }, void 0, true, { fileName: We, lineNumber: 26, columnNumber: 9 }, this), (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`p`, { className: `text-sm font-semibold text-white mb-3`, children: n2.footer.locationTitle }, void 0, false, { fileName: We, lineNumber: 55, columnNumber: 11 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm text-zinc-300 leading-relaxed mb-2`, children: D.knownAddress[e2] }, void 0, false, { fileName: We, lineNumber: 58, columnNumber: 11 }, this), (0, E.jsxDEV)(`div`, { className: `text-sm mb-3 flex flex-wrap items-center gap-2 tabular-nums`, children: [(0, E.jsxDEV)(`a`, { href: `tel:${D.listedPhone}`, className: `text-red-400 hover:text-red-300 font-medium`, children: D.listedPhone }, void 0, false, { fileName: We, lineNumber: 62, columnNumber: 13 }, this), D.secondaryPhone && (0, E.jsxDEV)(E.Fragment, { children: [(0, E.jsxDEV)(`span`, { className: `text-zinc-600`, children: `/` }, void 0, false, { fileName: We, lineNumber: 70, columnNumber: 17 }, this), (0, E.jsxDEV)(`a`, { href: `tel:${D.secondaryPhone}`, className: `text-zinc-300 hover:text-white font-medium`, children: D.secondaryPhone }, void 0, false, { fileName: We, lineNumber: 71, columnNumber: 17 }, this)] }, void 0, true, { fileName: We, lineNumber: 69, columnNumber: 15 }, this)] }, void 0, true, { fileName: We, lineNumber: 61, columnNumber: 11 }, this), (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-500`, children: n2.footer.mapsNotice }, void 0, false, { fileName: We, lineNumber: 80, columnNumber: 11 }, this)] }, void 0, true, { fileName: We, lineNumber: 54, columnNumber: 9 }, this)] }, void 0, true, { fileName: We, lineNumber: 15, columnNumber: 7 }, this), (0, E.jsxDEV)(`div`, { className: `border-t border-zinc-900 py-5 px-4 sm:px-6`, children: (0, E.jsxDEV)(`div`, { className: `max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500`, children: [(0, E.jsxDEV)(`p`, { children: n2.footer.rights }, void 0, false, { fileName: We, lineNumber: 86, columnNumber: 11 }, this), (0, E.jsxDEV)(`p`, { className: `tabular-nums`, children: `30.0675041, 31.2056338` }, void 0, false, { fileName: We, lineNumber: 87, columnNumber: 11 }, this)] }, void 0, true, { fileName: We, lineNumber: 85, columnNumber: 9 }, this) }, void 0, false, { fileName: We, lineNumber: 84, columnNumber: 7 }, this)] }, void 0, true, { fileName: We, lineNumber: 14, columnNumber: 5 }, this);
  }
  function Ke(e2, t2) {
    if (t2.price === null) return null;
    let n2 = t2.price;
    if (e2.selectedOptionId) {
      let r2 = t2.options.find((t3) => t3.id === e2.selectedOptionId);
      if (r2) {
        if (r2.priceDelta === null) return null;
        n2 += r2.priceDelta;
      }
    }
    for (let r2 of e2.selectedExtraIds) {
      let e3 = t2.extras.find((e4) => e4.id === r2);
      if (e3) {
        if (e3.price === null) return null;
        n2 += e3.price;
      }
    }
    return n2;
  }
  function qe(e2, t2) {
    let n2 = false, r2 = 0;
    for (let i2 of e2) {
      let e3 = t2.find((e4) => e4.id === i2.productId);
      if (!e3) {
        n2 = true;
        continue;
      }
      let a2 = Ke(i2, e3);
      a2 === null ? n2 = true : r2 += a2 * i2.quantity;
    }
    return { hasUnpricedItems: n2, confirmedSubtotal: r2 };
  }
  function Je(e2) {
    let { lang: t2, items: n2, menuItems: r2, orderDetails: i2, branch: a2 } = e2, { hasUnpricedItems: o2, confirmedSubtotal: s2 } = qe(n2, r2), c2 = [];
    return t2 === `ar` ? (c2.push(`\u0637\u0644\u0628 \u062C\u062F\u064A\u062F \u2014 \u0628\u064A\u062A\u0632\u0627 \u0622\u0646\u062F \u0628\u0631\u062C\u0631`), c2.push(`--------------------------------`), c2.push(`\u0627\u0644\u0641\u0631\u0639: ${a2.name.ar} (${a2.address.ar})`), c2.push(``), c2.push(`\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0637\u0644\u0628:`), n2.forEach((e3, t3) => {
      let n3 = r2.find((t4) => t4.id === e3.productId);
      if (!n3) return;
      let i3 = Ke(e3, n3), a3 = i3 === null ? null : i3 * e3.quantity, o3 = a3 === null ? `\u0627\u0644\u0633\u0639\u0631 \u0642\u064A\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F` : `${a3} \u062C.\u0645`;
      if (c2.push(`${t3 + 1}. ${n3.name.ar} \xD7 ${e3.quantity} \u2014 ${o3}`), e3.selectedOptionId) {
        let t4 = n3.options.find((t5) => t5.id === e3.selectedOptionId);
        t4 && c2.push(`   \u2022 \u0627\u0644\u062D\u062C\u0645/\u0627\u0644\u062E\u064A\u0627\u0631: ${t4.label.ar}`);
      }
      if (e3.selectedExtraIds.length > 0) {
        let t4 = e3.selectedExtraIds.map((e4) => n3.extras.find((t5) => t5.id === e4)?.label.ar).filter(Boolean);
        t4.length > 0 && c2.push(`   \u2022 \u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062A: ${t4.join(`\u060C `)}`);
      }
      e3.notes.trim() && c2.push(`   \u2022 \u0645\u0644\u0627\u062D\u0638\u0629: ${e3.notes.trim()}`);
    }), c2.push(``), n2.length > 0 && c2.push(o2 ? `\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A: \u064A\u064F\u062D\u062F\u062F \u0648\u064A\u064F\u0624\u0643\u062F \u0645\u0646 \u0627\u0644\u0645\u0637\u0639\u0645` : `\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0637\u0644\u0628: ${s2} \u062C.\u0645 (\u0642\u0628\u0644 \u0631\u0633\u0648\u0645 \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0625\u0646 \u0648\u062C\u062F\u062A)`), c2.push(``), c2.push(`\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0639\u0645\u064A\u0644:`), c2.push(`\u2022 \u0627\u0644\u0627\u0633\u0645: ${i2.customerName.trim() || `\u063A\u064A\u0631 \u0645\u062D\u062F\u062F`}`), c2.push(`\u2022 \u0627\u0644\u0647\u0627\u062A\u0641: ${i2.customerPhone.trim() || `\u063A\u064A\u0631 \u0645\u062D\u062F\u062F`}`), c2.push(`\u2022 \u0627\u0644\u0639\u0646\u0648\u0627\u0646: ${i2.deliveryAddress.trim() || `\u063A\u064A\u0631 \u0645\u062D\u062F\u062F`}`), i2.orderNotes.trim() && c2.push(`\u2022 \u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0625\u0636\u0627\u0641\u064A\u0629: ${i2.orderNotes.trim()}`), c2.push(``), c2.push(`\u064A\u0631\u062C\u0649 \u062A\u0623\u0643\u064A\u062F \u0627\u0633\u062A\u0644\u0627\u0645 \u0627\u0644\u0637\u0644\u0628 \u0648\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062A\u0648\u0635\u064A\u0644.`)) : (c2.push(`NEW ORDER \u2014 Pizza and Burger`), c2.push(`--------------------------------`), c2.push(`Branch: ${a2.name.en} (${a2.address.en})`), c2.push(``), c2.push(`Order Items:`), n2.forEach((e3, t3) => {
      let n3 = r2.find((t4) => t4.id === e3.productId);
      if (!n3) return;
      let i3 = Ke(e3, n3), a3 = i3 === null ? null : i3 * e3.quantity, o3 = a3 === null ? `Price pending confirmation` : `${a3} EGP`;
      if (c2.push(`${t3 + 1}. ${n3.name.en} x ${e3.quantity} \u2014 ${o3}`), e3.selectedOptionId) {
        let t4 = n3.options.find((t5) => t5.id === e3.selectedOptionId);
        t4 && c2.push(`   - Size/Option: ${t4.label.en}`);
      }
      if (e3.selectedExtraIds.length > 0) {
        let t4 = e3.selectedExtraIds.map((e4) => n3.extras.find((t5) => t5.id === e4)?.label.en).filter(Boolean);
        t4.length > 0 && c2.push(`   - Extras: ${t4.join(`, `)}`);
      }
      e3.notes.trim() && c2.push(`   - Note: ${e3.notes.trim()}`);
    }), c2.push(``), n2.length > 0 && c2.push(o2 ? `Total: Pending restaurant confirmation` : `Order Subtotal: ${s2} EGP (excluding delivery fee, if applicable)`), c2.push(``), c2.push(`Customer Details:`), c2.push(`- Name: ${i2.customerName.trim() || `Not provided`}`), c2.push(`- Phone: ${i2.customerPhone.trim() || `Not provided`}`), c2.push(`- Delivery Address: ${i2.deliveryAddress.trim() || `Not provided`}`), i2.orderNotes.trim() && c2.push(`- Order Notes: ${i2.orderNotes.trim()}`), c2.push(``), c2.push(`Please confirm order receipt and delivery availability.`)), c2.join(`
`);
  }
  var O = `/app/applet/src/components/ProductVisual.tsx`;
  function Ye({ image: e2, illustrationType: t2, alt: n2, className: r2 = `` }) {
    let [i2, a2] = (0, _.useState)(false);
    return e2 && !i2 ? (0, E.jsxDEV)(`img`, { src: e2, alt: n2, referrerPolicy: `no-referrer`, onError: () => a2(true), className: `w-full h-full object-cover ${r2}` }, void 0, false, { fileName: O, lineNumber: 21, columnNumber: 7 }, this) : t2 === `fries` ? (0, E.jsxDEV)(`div`, { className: `w-full h-full flex items-center justify-center bg-gradient-to-br from-[#18181D] via-[#121216] to-[#1D0B0D] relative overflow-hidden ${r2}`, role: `img`, "aria-label": n2, children: [(0, E.jsxDEV)(`div`, { className: `absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(220,38,38,0.14),transparent_65%)]` }, void 0, false, { fileName: O, lineNumber: 38, columnNumber: 9 }, this), (0, E.jsxDEV)(`svg`, { viewBox: `0 0 240 180`, className: `w-44 h-36 relative z-10 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]`, fill: `none`, xmlns: `http://www.w3.org/2000/svg`, children: [(0, E.jsxDEV)(`rect`, { x: `74`, y: `28`, width: `12`, height: `72`, rx: `3`, transform: `rotate(-10 74 28)`, fill: `#F59E0B` }, void 0, false, { fileName: O, lineNumber: 45, columnNumber: 11 }, this), (0, E.jsxDEV)(`rect`, { x: `92`, y: `20`, width: `12`, height: `78`, rx: `3`, transform: `rotate(-4 92 20)`, fill: `#FBBF24` }, void 0, false, { fileName: O, lineNumber: 46, columnNumber: 11 }, this), (0, E.jsxDEV)(`rect`, { x: `112`, y: `18`, width: `13`, height: `82`, rx: `3`, fill: `#F59E0B` }, void 0, false, { fileName: O, lineNumber: 47, columnNumber: 11 }, this), (0, E.jsxDEV)(`rect`, { x: `132`, y: `22`, width: `12`, height: `76`, rx: `3`, transform: `rotate(5 132 22)`, fill: `#FBBF24` }, void 0, false, { fileName: O, lineNumber: 48, columnNumber: 11 }, this), (0, E.jsxDEV)(`rect`, { x: `148`, y: `30`, width: `12`, height: `68`, rx: `3`, transform: `rotate(11 148 30)`, fill: `#D97706` }, void 0, false, { fileName: O, lineNumber: 49, columnNumber: 11 }, this), (0, E.jsxDEV)(`rect`, { x: `102`, y: `34`, width: `11`, height: `65`, rx: `3`, transform: `rotate(-2 102 34)`, fill: `#FCD34D` }, void 0, false, { fileName: O, lineNumber: 50, columnNumber: 11 }, this), (0, E.jsxDEV)(`rect`, { x: `123`, y: `32`, width: `11`, height: `66`, rx: `3`, transform: `rotate(3 123 32)`, fill: `#FDE68A` }, void 0, false, { fileName: O, lineNumber: 51, columnNumber: 11 }, this), (0, E.jsxDEV)(`path`, { d: `M68 82 H172 L156 154 C155 158 151 160 147 160 H93 C89 160 85 158 84 154 L68 82 Z`, fill: `#18181B`, stroke: `#DC2626`, strokeWidth: `2.5` }, void 0, false, { fileName: O, lineNumber: 52, columnNumber: 11 }, this), (0, E.jsxDEV)(`path`, { d: `M74 96 H166`, stroke: `#DC2626`, strokeWidth: `4`, strokeLinecap: `round` }, void 0, false, { fileName: O, lineNumber: 53, columnNumber: 11 }, this), (0, E.jsxDEV)(`circle`, { cx: `120`, cy: `126`, r: `14`, fill: `#DC2626`, fillOpacity: `0.9` }, void 0, false, { fileName: O, lineNumber: 54, columnNumber: 11 }, this), (0, E.jsxDEV)(`path`, { d: `M113 126 H127 M120 119 V133`, stroke: `#FAFAFA`, strokeWidth: `2.2`, strokeLinecap: `round` }, void 0, false, { fileName: O, lineNumber: 55, columnNumber: 11 }, this)] }, void 0, true, { fileName: O, lineNumber: 39, columnNumber: 9 }, this)] }, void 0, true, { fileName: O, lineNumber: 33, columnNumber: 7 }, this) : t2 === `mozzarella` ? (0, E.jsxDEV)(`div`, { className: `w-full h-full flex items-center justify-center bg-gradient-to-br from-[#18181D] via-[#111115] to-[#1D0B0D] relative overflow-hidden ${r2}`, role: `img`, "aria-label": n2, children: [(0, E.jsxDEV)(`div`, { className: `absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(220,38,38,0.16),transparent_65%)]` }, void 0, false, { fileName: O, lineNumber: 68, columnNumber: 9 }, this), (0, E.jsxDEV)(`svg`, { viewBox: `0 0 240 180`, className: `w-44 h-36 relative z-10 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]`, fill: `none`, xmlns: `http://www.w3.org/2000/svg`, children: [(0, E.jsxDEV)(`ellipse`, { cx: `120`, cy: `134`, rx: `84`, ry: `22`, fill: `#18181B`, stroke: `#27272A`, strokeWidth: `2` }, void 0, false, { fileName: O, lineNumber: 75, columnNumber: 11 }, this), (0, E.jsxDEV)(`rect`, { x: `52`, y: `88`, width: `94`, height: `22`, rx: `11`, transform: `rotate(-14 52 88)`, fill: `#D97706`, stroke: `#FBBF24`, strokeWidth: `2` }, void 0, false, { fileName: O, lineNumber: 76, columnNumber: 11 }, this), (0, E.jsxDEV)(`rect`, { x: `74`, y: `102`, width: `96`, height: `22`, rx: `11`, transform: `rotate(-4 74 102)`, fill: `#F59E0B`, stroke: `#FDE68A`, strokeWidth: `2` }, void 0, false, { fileName: O, lineNumber: 77, columnNumber: 11 }, this), (0, E.jsxDEV)(`rect`, { x: `66`, y: `114`, width: `94`, height: `22`, rx: `11`, transform: `rotate(7 66 114)`, fill: `#B45309`, stroke: `#F59E0B`, strokeWidth: `2` }, void 0, false, { fileName: O, lineNumber: 78, columnNumber: 11 }, this), (0, E.jsxDEV)(`path`, { d: `M168 102 C178 102 184 114 176 122 C169 128 160 120 162 112`, fill: `#FEF3C7` }, void 0, false, { fileName: O, lineNumber: 79, columnNumber: 11 }, this), (0, E.jsxDEV)(`path`, { d: `M162 114 H202 L196 138 H168 L162 114 Z`, fill: `#27272A`, stroke: `#52525B`, strokeWidth: `1.5` }, void 0, false, { fileName: O, lineNumber: 80, columnNumber: 11 }, this), (0, E.jsxDEV)(`ellipse`, { cx: `182`, cy: `114`, rx: `20`, ry: `5`, fill: `#DC2626` }, void 0, false, { fileName: O, lineNumber: 81, columnNumber: 11 }, this)] }, void 0, true, { fileName: O, lineNumber: 69, columnNumber: 9 }, this)] }, void 0, true, { fileName: O, lineNumber: 63, columnNumber: 7 }, this) : t2 === `pasta` ? (0, E.jsxDEV)(`div`, { className: `w-full h-full flex items-center justify-center bg-gradient-to-br from-[#18181D] via-[#131115] to-[#200B0E] relative overflow-hidden ${r2}`, role: `img`, "aria-label": n2, children: [(0, E.jsxDEV)(`div`, { className: `absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(220,38,38,0.18),transparent_65%)]` }, void 0, false, { fileName: O, lineNumber: 94, columnNumber: 9 }, this), (0, E.jsxDEV)(`svg`, { viewBox: `0 0 240 180`, className: `w-44 h-36 relative z-10 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]`, fill: `none`, xmlns: `http://www.w3.org/2000/svg`, children: [(0, E.jsxDEV)(`path`, { d: `M46 88 H194 L178 134 C174 146 162 152 148 152 H92 C78 152 66 146 62 134 L46 88 Z`, fill: `#18181B`, stroke: `#DC2626`, strokeWidth: `2.5` }, void 0, false, { fileName: O, lineNumber: 101, columnNumber: 11 }, this), (0, E.jsxDEV)(`ellipse`, { cx: `120`, cy: `88`, rx: `74`, ry: `18`, fill: `#B91C1C` }, void 0, false, { fileName: O, lineNumber: 102, columnNumber: 11 }, this), (0, E.jsxDEV)(`ellipse`, { cx: `120`, cy: `85`, rx: `64`, ry: `13`, fill: `#FDE68A` }, void 0, false, { fileName: O, lineNumber: 103, columnNumber: 11 }, this), (0, E.jsxDEV)(`circle`, { cx: `96`, cy: `84`, r: `9`, fill: `#F59E0B` }, void 0, false, { fileName: O, lineNumber: 104, columnNumber: 11 }, this), (0, E.jsxDEV)(`circle`, { cx: `124`, cy: `88`, r: `10`, fill: `#FBBF24` }, void 0, false, { fileName: O, lineNumber: 105, columnNumber: 11 }, this), (0, E.jsxDEV)(`circle`, { cx: `148`, cy: `82`, r: `8`, fill: `#F59E0B` }, void 0, false, { fileName: O, lineNumber: 106, columnNumber: 11 }, this), (0, E.jsxDEV)(`path`, { d: `M90 54 C88 44 96 40 94 30`, stroke: `#FAFAFA`, strokeOpacity: `0.35`, strokeWidth: `2.5`, strokeLinecap: `round` }, void 0, false, { fileName: O, lineNumber: 107, columnNumber: 11 }, this), (0, E.jsxDEV)(`path`, { d: `M120 50 C118 40 126 36 124 26`, stroke: `#FAFAFA`, strokeOpacity: `0.35`, strokeWidth: `2.5`, strokeLinecap: `round` }, void 0, false, { fileName: O, lineNumber: 108, columnNumber: 11 }, this), (0, E.jsxDEV)(`path`, { d: `M150 54 C148 44 156 40 154 30`, stroke: `#FAFAFA`, strokeOpacity: `0.35`, strokeWidth: `2.5`, strokeLinecap: `round` }, void 0, false, { fileName: O, lineNumber: 109, columnNumber: 11 }, this)] }, void 0, true, { fileName: O, lineNumber: 95, columnNumber: 9 }, this)] }, void 0, true, { fileName: O, lineNumber: 89, columnNumber: 7 }, this) : t2 === `sauces` ? (0, E.jsxDEV)(`div`, { className: `w-full h-full flex items-center justify-center bg-gradient-to-br from-[#18181D] via-[#121216] to-[#200B0E] relative overflow-hidden ${r2}`, role: `img`, "aria-label": n2, children: [(0, E.jsxDEV)(`div`, { className: `absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(220,38,38,0.18),transparent_65%)]` }, void 0, false, { fileName: O, lineNumber: 122, columnNumber: 9 }, this), (0, E.jsxDEV)(`svg`, { viewBox: `0 0 240 180`, className: `w-44 h-36 relative z-10 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]`, fill: `none`, xmlns: `http://www.w3.org/2000/svg`, children: [(0, E.jsxDEV)(`path`, { d: `M52 92 H112 L104 132 H60 L52 92 Z`, fill: `#18181B`, stroke: `#3F3F46`, strokeWidth: `2` }, void 0, false, { fileName: O, lineNumber: 129, columnNumber: 11 }, this), (0, E.jsxDEV)(`ellipse`, { cx: `82`, cy: `92`, rx: `30`, ry: `8`, fill: `#DC2626` }, void 0, false, { fileName: O, lineNumber: 130, columnNumber: 11 }, this), (0, E.jsxDEV)(`path`, { d: `M128 92 H188 L180 132 H136 L128 92 Z`, fill: `#18181B`, stroke: `#3F3F46`, strokeWidth: `2` }, void 0, false, { fileName: O, lineNumber: 131, columnNumber: 11 }, this), (0, E.jsxDEV)(`ellipse`, { cx: `158`, cy: `92`, rx: `30`, ry: `8`, fill: `#F59E0B` }, void 0, false, { fileName: O, lineNumber: 132, columnNumber: 11 }, this), (0, E.jsxDEV)(`path`, { d: `M90 64 H150 L142 104 H98 L90 64 Z`, fill: `#18181B`, stroke: `#DC2626`, strokeWidth: `2` }, void 0, false, { fileName: O, lineNumber: 133, columnNumber: 11 }, this), (0, E.jsxDEV)(`ellipse`, { cx: `120`, cy: `64`, rx: `30`, ry: `8`, fill: `#FAFAFA` }, void 0, false, { fileName: O, lineNumber: 134, columnNumber: 11 }, this)] }, void 0, true, { fileName: O, lineNumber: 123, columnNumber: 9 }, this)] }, void 0, true, { fileName: O, lineNumber: 117, columnNumber: 7 }, this) : t2 === `drinks` ? (0, E.jsxDEV)(`div`, { className: `w-full h-full flex items-center justify-center bg-gradient-to-br from-[#18181D] via-[#111116] to-[#1D0B0D] relative overflow-hidden ${r2}`, role: `img`, "aria-label": n2, children: [(0, E.jsxDEV)(`div`, { className: `absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(220,38,38,0.16),transparent_65%)]` }, void 0, false, { fileName: O, lineNumber: 147, columnNumber: 9 }, this), (0, E.jsxDEV)(`svg`, { viewBox: `0 0 240 180`, className: `w-44 h-36 relative z-10 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]`, fill: `none`, xmlns: `http://www.w3.org/2000/svg`, children: [(0, E.jsxDEV)(`rect`, { x: `86`, y: `46`, width: `52`, height: `96`, rx: `8`, fill: `#18181B`, stroke: `#DC2626`, strokeWidth: `2.5` }, void 0, false, { fileName: O, lineNumber: 154, columnNumber: 11 }, this), (0, E.jsxDEV)(`rect`, { x: `92`, y: `64`, width: `40`, height: `54`, rx: `4`, fill: `#DC2626`, fillOpacity: `0.85` }, void 0, false, { fileName: O, lineNumber: 155, columnNumber: 11 }, this), (0, E.jsxDEV)(`path`, { d: `M88 46 H136 L132 38 H92 L88 46 Z`, fill: `#3F3F46` }, void 0, false, { fileName: O, lineNumber: 156, columnNumber: 11 }, this), (0, E.jsxDEV)(`circle`, { cx: `112`, cy: `91`, r: `11`, fill: `#FAFAFA`, fillOpacity: `0.9` }, void 0, false, { fileName: O, lineNumber: 157, columnNumber: 11 }, this), (0, E.jsxDEV)(`rect`, { x: `148`, y: `68`, width: `28`, height: `74`, rx: `6`, fill: `#18181B`, stroke: `#52525B`, strokeWidth: `2` }, void 0, false, { fileName: O, lineNumber: 158, columnNumber: 11 }, this), (0, E.jsxDEV)(`rect`, { x: `155`, y: `58`, width: `14`, height: `10`, rx: `2`, fill: `#3F3F46` }, void 0, false, { fileName: O, lineNumber: 159, columnNumber: 11 }, this)] }, void 0, true, { fileName: O, lineNumber: 148, columnNumber: 9 }, this)] }, void 0, true, { fileName: O, lineNumber: 142, columnNumber: 7 }, this) : (0, E.jsxDEV)(`div`, { className: `w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#18181D] to-[#0E0E12] text-zinc-400 p-4 ${r2}`, role: `img`, "aria-label": n2, children: [(0, E.jsxDEV)(Re, { className: `w-8 h-8 text-red-500 mb-2` }, void 0, false, { fileName: O, lineNumber: 171, columnNumber: 7 }, this), (0, E.jsxDEV)(`span`, { className: `text-xs font-medium text-zinc-300 text-center`, children: n2 }, void 0, false, { fileName: O, lineNumber: 172, columnNumber: 7 }, this)] }, void 0, true, { fileName: O, lineNumber: 166, columnNumber: 5 }, this);
  }
  var k = `/app/applet/src/components/CartDrawer.tsx`;
  function Xe({ isOpen: e2, lang: t2, items: n2, menuItems: r2, onClose: i2, onUpdateQty: a2, onRemoveItem: o2, onNavigate: s2 }) {
    if (!e2) return null;
    let c2 = Be[t2], { hasUnpricedItems: l2, confirmedSubtotal: u2 } = qe(n2, r2), d2 = n2.reduce((e3, t3) => e3 + t3.quantity, 0);
    return (0, E.jsxDEV)(`div`, { className: `fixed inset-0 z-50 flex justify-end`, children: [(0, E.jsxDEV)(`div`, { className: `fixed inset-0 bg-black/70 backdrop-blur-xs`, onClick: i2, "aria-hidden": `true` }, void 0, false, { fileName: k, lineNumber: 39, columnNumber: 7 }, this), (0, E.jsxDEV)(`aside`, { className: `relative z-10 w-full max-w-md bg-[#111115] border-s border-zinc-800 h-full flex flex-col shadow-2xl`, "aria-label": c2.cart.title, children: [(0, E.jsxDEV)(`div`, { className: `flex items-center justify-between px-6 py-4 border-b border-zinc-800`, children: [(0, E.jsxDEV)(`div`, { className: `flex items-center gap-2.5`, children: [(0, E.jsxDEV)(Fe, { className: `w-5 h-5 text-red-500` }, void 0, false, { fileName: k, lineNumber: 51, columnNumber: 13 }, this), (0, E.jsxDEV)(`h2`, { className: `text-lg font-bold text-white`, children: [c2.cart.title, ` `, (0, E.jsxDEV)(`span`, { className: `text-sm font-normal text-zinc-400 tabular-nums`, children: [`(`, d2, `)`] }, void 0, true, { fileName: k, lineNumber: 54, columnNumber: 15 }, this)] }, void 0, true, { fileName: k, lineNumber: 52, columnNumber: 13 }, this)] }, void 0, true, { fileName: k, lineNumber: 50, columnNumber: 11 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: i2, className: `p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer`, "aria-label": `Close`, children: (0, E.jsxDEV)(ze, { className: `w-5 h-5` }, void 0, false, { fileName: k, lineNumber: 65, columnNumber: 13 }, this) }, void 0, false, { fileName: k, lineNumber: 59, columnNumber: 11 }, this)] }, void 0, true, { fileName: k, lineNumber: 49, columnNumber: 9 }, this), (0, E.jsxDEV)(`div`, { className: `flex-1 overflow-y-auto px-6 py-5 space-y-4`, children: n2.length === 0 ? (0, E.jsxDEV)(`div`, { className: `h-full flex flex-col items-center justify-center text-center py-12`, children: [(0, E.jsxDEV)(`div`, { className: `w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4`, children: (0, E.jsxDEV)(Fe, { className: `w-6 h-6 text-zinc-500` }, void 0, false, { fileName: k, lineNumber: 73, columnNumber: 17 }, this) }, void 0, false, { fileName: k, lineNumber: 72, columnNumber: 15 }, this), (0, E.jsxDEV)(`p`, { className: `text-base font-semibold text-white mb-2`, children: c2.cart.emptyTitle }, void 0, false, { fileName: k, lineNumber: 75, columnNumber: 15 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm text-zinc-400 max-w-xs mb-6`, children: c2.cart.emptySubtitle }, void 0, false, { fileName: k, lineNumber: 78, columnNumber: 15 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => {
      i2(), s2(`menu`);
    }, className: `px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors cursor-pointer`, children: c2.actions.exploreMenu }, void 0, false, { fileName: k, lineNumber: 81, columnNumber: 15 }, this)] }, void 0, true, { fileName: k, lineNumber: 71, columnNumber: 13 }, this) : n2.map((e3) => {
      let n3 = r2.find((t3) => t3.id === e3.productId);
      if (!n3) return null;
      let i3 = Ke(e3, n3), s3 = i3 === null ? null : i3 * e3.quantity, l3 = e3.selectedOptionId ? n3.options.find((t3) => t3.id === e3.selectedOptionId) : void 0, u3 = e3.selectedExtraIds.map((e4) => n3.extras.find((t3) => t3.id === e4)).filter(Boolean);
      return (0, E.jsxDEV)(`div`, { className: `flex gap-4 p-3.5 rounded-xl bg-[#18181D] border border-zinc-800/90`, children: [(0, E.jsxDEV)(`div`, { className: `w-20 h-16 rounded-lg overflow-hidden shrink-0 bg-zinc-900`, children: (0, E.jsxDEV)(Ye, { image: n3.image, illustrationType: n3.illustrationType, alt: n3.name[t2] }, void 0, false, { fileName: k, lineNumber: 115, columnNumber: 21 }, this) }, void 0, false, { fileName: k, lineNumber: 114, columnNumber: 19 }, this), (0, E.jsxDEV)(`div`, { className: `flex-1 min-w-0`, children: [(0, E.jsxDEV)(`div`, { className: `flex items-start justify-between gap-2`, children: [(0, E.jsxDEV)(`h3`, { className: `text-sm font-semibold text-white truncate`, children: n3.name[t2] }, void 0, false, { fileName: k, lineNumber: 124, columnNumber: 23 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => o2(e3.cartItemId), className: `text-zinc-500 hover:text-red-400 transition-colors p-1 cursor-pointer`, "aria-label": c2.actions.remove, children: (0, E.jsxDEV)(T, { className: `w-4 h-4` }, void 0, false, { fileName: k, lineNumber: 133, columnNumber: 25 }, this) }, void 0, false, { fileName: k, lineNumber: 127, columnNumber: 23 }, this)] }, void 0, true, { fileName: k, lineNumber: 123, columnNumber: 21 }, this), l3 && (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-400 mt-0.5`, children: l3.label[t2] }, void 0, false, { fileName: k, lineNumber: 138, columnNumber: 23 }, this), u3.length > 0 && (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-400 mt-0.5`, children: [`+ `, u3.map((e4) => e4.label[t2]).join(`, `)] }, void 0, true, { fileName: k, lineNumber: 144, columnNumber: 23 }, this), (0, E.jsxDEV)(`p`, { className: `text-xs font-semibold text-red-400 mt-1 tabular-nums`, children: s3 === null ? c2.menu.pricePending : `${s3} ${c2.menu.egp}` }, void 0, false, { fileName: k, lineNumber: 149, columnNumber: 21 }, this), e3.notes.trim() && (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-400 mt-1.5 line-clamp-2`, children: [c2.cart.notesPrefix, `: `, e3.notes] }, void 0, true, { fileName: k, lineNumber: 156, columnNumber: 23 }, this), (0, E.jsxDEV)(`div`, { className: `flex items-center gap-2 mt-3`, children: [(0, E.jsxDEV)(`button`, { type: `button`, onClick: () => a2(e3.cartItemId, -1), className: `w-7 h-7 rounded-md bg-zinc-800 hover:bg-zinc-700 text-white flex items-center justify-center transition-colors cursor-pointer`, "aria-label": `Decrease quantity`, children: (0, E.jsxDEV)(je, { className: `w-3.5 h-3.5` }, void 0, false, { fileName: k, lineNumber: 168, columnNumber: 25 }, this) }, void 0, false, { fileName: k, lineNumber: 162, columnNumber: 23 }, this), (0, E.jsxDEV)(`span`, { className: `w-6 text-center text-sm font-semibold text-white tabular-nums`, children: e3.quantity }, void 0, false, { fileName: k, lineNumber: 170, columnNumber: 23 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => a2(e3.cartItemId, 1), className: `w-7 h-7 rounded-md bg-zinc-800 hover:bg-zinc-700 text-white flex items-center justify-center transition-colors cursor-pointer`, "aria-label": `Increase quantity`, children: (0, E.jsxDEV)(Ne, { className: `w-3.5 h-3.5` }, void 0, false, { fileName: k, lineNumber: 179, columnNumber: 25 }, this) }, void 0, false, { fileName: k, lineNumber: 173, columnNumber: 23 }, this)] }, void 0, true, { fileName: k, lineNumber: 161, columnNumber: 21 }, this)] }, void 0, true, { fileName: k, lineNumber: 122, columnNumber: 19 }, this)] }, e3.cartItemId, true, { fileName: k, lineNumber: 110, columnNumber: 17 }, this);
    }) }, void 0, false, { fileName: k, lineNumber: 69, columnNumber: 9 }, this), n2.length > 0 && (0, E.jsxDEV)(`div`, { className: `border-t border-zinc-800 px-6 py-5 bg-[#0D0D11] space-y-4`, children: [(0, E.jsxDEV)(`div`, { className: `flex items-center justify-between text-sm`, children: [(0, E.jsxDEV)(`span`, { className: `text-zinc-400`, children: c2.cart.itemTotal }, void 0, false, { fileName: k, lineNumber: 192, columnNumber: 15 }, this), (0, E.jsxDEV)(`span`, { className: `text-base font-bold text-white tabular-nums`, children: l2 ? c2.menu.pricePending : `${u2} ${c2.menu.egp}` }, void 0, false, { fileName: k, lineNumber: 193, columnNumber: 15 }, this)] }, void 0, true, { fileName: k, lineNumber: 191, columnNumber: 13 }, this), (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-500 leading-relaxed`, children: c2.cart.pendingTotalNotice }, void 0, false, { fileName: k, lineNumber: 199, columnNumber: 13 }, this), (0, E.jsxDEV)(`div`, { className: `grid grid-cols-2 gap-3`, children: [(0, E.jsxDEV)(`button`, { type: `button`, onClick: () => {
      i2(), s2(`cart`);
    }, className: `px-4 py-2.5 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-200 text-sm font-medium transition-colors cursor-pointer`, children: c2.cart.title }, void 0, false, { fileName: k, lineNumber: 203, columnNumber: 15 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => {
      i2(), s2(`checkout`);
    }, className: `px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors cursor-pointer`, children: c2.actions.proceedToCheckout }, void 0, false, { fileName: k, lineNumber: 213, columnNumber: 15 }, this)] }, void 0, true, { fileName: k, lineNumber: 202, columnNumber: 13 }, this)] }, void 0, true, { fileName: k, lineNumber: 190, columnNumber: 11 }, this)] }, void 0, true, { fileName: k, lineNumber: 45, columnNumber: 7 }, this)] }, void 0, true, { fileName: k, lineNumber: 38, columnNumber: 5 }, this);
  }
  var Ze = `/app/applet/src/components/BranchMap.tsx`;
  function Qe({ branch: e2, lang: t2, heightClass: n2 = `h-[380px]` }) {
    let r2 = Be[t2];
    return (0, E.jsxDEV)(`div`, { className: `w-full ${n2} rounded-xl bg-[#141418] border border-zinc-800 flex flex-col items-center justify-center p-6 text-center`, children: [(0, E.jsxDEV)(`div`, { className: `w-12 h-12 rounded-xl bg-red-600/15 border border-red-600/30 flex items-center justify-center mb-4`, children: (0, E.jsxDEV)(Oe, { className: `w-6 h-6 text-red-500` }, void 0, false, { fileName: Ze, lineNumber: 81, columnNumber: 11 }, this) }, void 0, false, { fileName: Ze, lineNumber: 80, columnNumber: 9 }, this), (0, E.jsxDEV)(`h3`, { className: `text-base font-semibold text-white mb-2`, children: e2.name[t2] }, void 0, false, { fileName: Ze, lineNumber: 83, columnNumber: 9 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm text-zinc-400 max-w-md mb-2`, children: e2.address[t2] }, void 0, false, { fileName: Ze, lineNumber: 86, columnNumber: 9 }, this), (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-500 tabular-nums mb-4`, children: [e2.coordinates.lat, `, `, e2.coordinates.lng] }, void 0, true, { fileName: Ze, lineNumber: 89, columnNumber: 9 }, this), (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-500 max-w-md mb-5`, children: r2.branches.mapUnavailable }, void 0, false, { fileName: Ze, lineNumber: 92, columnNumber: 9 }, this), (0, E.jsxDEV)(`a`, { href: e2.googleMapsUrl, target: `_blank`, rel: `noopener noreferrer`, className: `inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-medium transition-colors`, children: [(0, E.jsxDEV)(`span`, { children: r2.actions.openInGoogleMaps }, void 0, false, { fileName: Ze, lineNumber: 101, columnNumber: 11 }, this), (0, E.jsxDEV)(Ee, { className: `w-4 h-4` }, void 0, false, { fileName: Ze, lineNumber: 102, columnNumber: 11 }, this)] }, void 0, true, { fileName: Ze, lineNumber: 95, columnNumber: 9 }, this)] }, void 0, true, { fileName: Ze, lineNumber: 77, columnNumber: 7 }, this);
  }
  var A = `/app/applet/src/pages/HomePage.tsx`;
  function $e({ lang: e2, categories: t2, menuItems: n2, onNavigate: r2, onSelectCategory: i2, onSelectProduct: a2, onQuickAdd: o2 }) {
    let s2 = Be[e2], c2 = pe[0], l2 = e2 === `ar` ? be : xe, u2 = n2.filter((e3) => e3.isVerifiedPopular);
    return (0, E.jsxDEV)(`div`, { className: `space-y-20 pb-20`, children: [(0, E.jsxDEV)(`section`, { className: `relative overflow-hidden border-b border-zinc-800/80 bg-[#09090B]`, children: (0, E.jsxDEV)(`div`, { className: `max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-20`, children: (0, E.jsxDEV)(`div`, { className: `grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch`, children: [(0, E.jsxDEV)(`div`, { className: `lg:col-span-6 flex flex-col justify-center`, children: [(0, E.jsxDEV)(`p`, { className: `text-xs sm:text-sm font-medium text-red-400 mb-3 tracking-wide`, children: s2.home.eyebrow }, void 0, false, { fileName: A, lineNumber: 40, columnNumber: 15 }, this), (0, E.jsxDEV)(`h1`, { className: `text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.12] text-balance mb-5`, children: s2.home.heroTitle }, void 0, false, { fileName: A, lineNumber: 43, columnNumber: 15 }, this), (0, E.jsxDEV)(`p`, { className: `text-base text-zinc-300 leading-relaxed max-w-xl mb-8`, children: s2.home.heroDesc }, void 0, false, { fileName: A, lineNumber: 46, columnNumber: 15 }, this), (0, E.jsxDEV)(`div`, { className: `flex flex-wrap items-center gap-4 mb-10`, children: [(0, E.jsxDEV)(`button`, { type: `button`, onClick: () => r2(`menu`), className: `inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors cursor-pointer`, children: [(0, E.jsxDEV)(`span`, { children: s2.actions.orderNow }, void 0, false, { fileName: A, lineNumber: 56, columnNumber: 19 }, this), (0, E.jsxDEV)(l2, { className: `w-4 h-4` }, void 0, false, { fileName: A, lineNumber: 57, columnNumber: 19 }, this)] }, void 0, true, { fileName: A, lineNumber: 51, columnNumber: 17 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => r2(`branches`), className: `inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-200 hover:text-white text-sm font-medium transition-colors cursor-pointer`, children: [(0, E.jsxDEV)(Oe, { className: `w-4 h-4 text-red-500` }, void 0, false, { fileName: A, lineNumber: 64, columnNumber: 19 }, this), (0, E.jsxDEV)(`span`, { children: s2.nav.branches }, void 0, false, { fileName: A, lineNumber: 65, columnNumber: 19 }, this)] }, void 0, true, { fileName: A, lineNumber: 59, columnNumber: 17 }, this)] }, void 0, true, { fileName: A, lineNumber: 50, columnNumber: 15 }, this), (0, E.jsxDEV)(`div`, { className: `pt-6 border-t border-zinc-800/90 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs sm:text-sm text-zinc-400`, children: [(0, E.jsxDEV)(`div`, { className: `flex items-center gap-1.5 text-zinc-200`, children: [(0, E.jsxDEV)(Ie, { className: `w-4 h-4 text-red-500 fill-red-500 shrink-0` }, void 0, false, { fileName: A, lineNumber: 72, columnNumber: 19 }, this), (0, E.jsxDEV)(`span`, { className: `font-semibold tabular-nums`, children: [D.publishedRating.score, `/5`] }, void 0, true, { fileName: A, lineNumber: 73, columnNumber: 19 }, this), (0, E.jsxDEV)(`span`, { className: `text-zinc-400 tabular-nums`, children: [`(`, D.publishedRating.reviewCount, ` `, e2 === `ar` ? `\u0645\u0631\u0627\u062C\u0639\u0629` : `reviews`, `)`] }, void 0, true, { fileName: A, lineNumber: 76, columnNumber: 19 }, this)] }, void 0, true, { fileName: A, lineNumber: 71, columnNumber: 17 }, this), (0, E.jsxDEV)(`span`, { "aria-hidden": `true`, className: `hidden sm:inline text-zinc-700`, children: `\xB7` }, void 0, false, { fileName: A, lineNumber: 81, columnNumber: 17 }, this), (0, E.jsxDEV)(`a`, { href: `tel:${D.listedPhone}`, className: `inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors tabular-nums`, children: [(0, E.jsxDEV)(Me, { className: `w-3.5 h-3.5 text-red-500` }, void 0, false, { fileName: A, lineNumber: 88, columnNumber: 19 }, this), (0, E.jsxDEV)(`span`, { children: D.listedPhone }, void 0, false, { fileName: A, lineNumber: 89, columnNumber: 19 }, this)] }, void 0, true, { fileName: A, lineNumber: 84, columnNumber: 17 }, this), D.secondaryPhone && (0, E.jsxDEV)(E.Fragment, { children: [(0, E.jsxDEV)(`span`, { "aria-hidden": `true`, className: `text-zinc-700`, children: `/` }, void 0, false, { fileName: A, lineNumber: 93, columnNumber: 21 }, this), (0, E.jsxDEV)(`a`, { href: `tel:${D.secondaryPhone}`, className: `text-zinc-300 hover:text-white transition-colors tabular-nums`, children: D.secondaryPhone }, void 0, false, { fileName: A, lineNumber: 94, columnNumber: 21 }, this)] }, void 0, true, { fileName: A, lineNumber: 92, columnNumber: 19 }, this)] }, void 0, true, { fileName: A, lineNumber: 70, columnNumber: 15 }, this)] }, void 0, true, { fileName: A, lineNumber: 39, columnNumber: 13 }, this), (0, E.jsxDEV)(`div`, { className: `lg:col-span-6`, children: (0, E.jsxDEV)(`div`, { className: `relative h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden bg-[#141418] border border-zinc-800`, children: [(0, E.jsxDEV)(`img`, { src: D.heroImage, alt: D.name[e2], referrerPolicy: `no-referrer`, className: `w-full h-full lg:h-full object-cover` }, void 0, false, { fileName: A, lineNumber: 107, columnNumber: 17 }, this), (0, E.jsxDEV)(`div`, { className: `absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent` }, void 0, false, { fileName: A, lineNumber: 113, columnNumber: 17 }, this), (0, E.jsxDEV)(`div`, { className: `absolute bottom-0 inset-x-0 p-5 sm:p-6 flex items-end justify-between gap-4`, children: (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-300 mb-1`, children: D.specialties[e2] }, void 0, false, { fileName: A, lineNumber: 116, columnNumber: 21 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm font-medium text-white`, children: D.knownAddress[e2] }, void 0, false, { fileName: A, lineNumber: 119, columnNumber: 21 }, this)] }, void 0, true, { fileName: A, lineNumber: 115, columnNumber: 19 }, this) }, void 0, false, { fileName: A, lineNumber: 114, columnNumber: 17 }, this)] }, void 0, true, { fileName: A, lineNumber: 106, columnNumber: 15 }, this) }, void 0, false, { fileName: A, lineNumber: 105, columnNumber: 13 }, this)] }, void 0, true, { fileName: A, lineNumber: 38, columnNumber: 11 }, this) }, void 0, false, { fileName: A, lineNumber: 37, columnNumber: 9 }, this) }, void 0, false, { fileName: A, lineNumber: 36, columnNumber: 7 }, this), (0, E.jsxDEV)(`section`, { className: `max-w-6xl mx-auto px-4 sm:px-6`, children: [(0, E.jsxDEV)(`div`, { className: `flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10`, children: [(0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`h2`, { className: `text-2xl sm:text-3xl font-bold text-white mb-2`, children: s2.home.categoriesTitle }, void 0, false, { fileName: A, lineNumber: 134, columnNumber: 13 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm sm:text-base text-zinc-400 max-w-2xl`, children: s2.home.categoriesSubtitle }, void 0, false, { fileName: A, lineNumber: 137, columnNumber: 13 }, this)] }, void 0, true, { fileName: A, lineNumber: 133, columnNumber: 11 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => {
      i2(`all`), r2(`menu`);
    }, className: `inline-flex items-center gap-2 text-sm font-semibold text-red-400 hover:text-red-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer`, children: [(0, E.jsxDEV)(`span`, { children: s2.actions.exploreMenu }, void 0, false, { fileName: A, lineNumber: 149, columnNumber: 13 }, this), (0, E.jsxDEV)(l2, { className: `w-4 h-4` }, void 0, false, { fileName: A, lineNumber: 150, columnNumber: 13 }, this)] }, void 0, true, { fileName: A, lineNumber: 141, columnNumber: 11 }, this)] }, void 0, true, { fileName: A, lineNumber: 132, columnNumber: 9 }, this), (0, E.jsxDEV)(`div`, { className: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`, children: t2.map((t3) => {
      let a3 = n2.filter((e3) => e3.categoryId === t3.id), o3 = a3[0];
      if (!o3) return null;
      let c3 = a3.map((e3) => e3.price).filter((e3) => e3 !== null), l3 = c3.length > 0 ? Math.min(...c3) : null;
      return (0, E.jsxDEV)(`div`, { className: `group rounded-xl bg-[#131317] border border-zinc-800/90 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5`, children: [(0, E.jsxDEV)(`button`, { type: `button`, onClick: () => {
        i2(t3.id), r2(`menu`);
      }, className: `aspect-[4/3] w-full overflow-hidden bg-[#18181D] text-start cursor-pointer`, children: (0, E.jsxDEV)(Ye, { image: o3.image, illustrationType: o3.illustrationType, alt: t3.name[e2], className: `group-hover:scale-[1.02] transition-transform duration-300` }, void 0, false, { fileName: A, lineNumber: 178, columnNumber: 19 }, this) }, void 0, false, { fileName: A, lineNumber: 170, columnNumber: 17 }, this), (0, E.jsxDEV)(`div`, { className: `p-5 flex-1 flex flex-col justify-between gap-4`, children: [(0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-500 mb-1`, children: [a3.length, ` `, e2 === `ar` ? `\u0635\u0646\u0641` : `items`] }, void 0, true, { fileName: A, lineNumber: 188, columnNumber: 21 }, this), (0, E.jsxDEV)(`h3`, { className: `text-lg font-semibold text-white mb-1.5`, children: t3.name[e2] }, void 0, false, { fileName: A, lineNumber: 191, columnNumber: 21 }, this), (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-400 leading-relaxed mb-2`, children: t3.subtitle[e2] }, void 0, false, { fileName: A, lineNumber: 194, columnNumber: 21 }, this), l3 !== null && (0, E.jsxDEV)(`p`, { className: `text-sm font-semibold text-red-400 tabular-nums`, children: [s2.menu.fromPrice, ` `, l3, ` `, s2.menu.egp] }, void 0, true, { fileName: A, lineNumber: 198, columnNumber: 23 }, this)] }, void 0, true, { fileName: A, lineNumber: 187, columnNumber: 19 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => {
        i2(t3.id), r2(`menu`);
      }, className: `w-full px-4 py-2.5 rounded-lg bg-zinc-800 hover:bg-red-600 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer`, children: s2.actions.exploreMenu }, void 0, false, { fileName: A, lineNumber: 204, columnNumber: 19 }, this)] }, void 0, true, { fileName: A, lineNumber: 186, columnNumber: 17 }, this)] }, t3.id, true, { fileName: A, lineNumber: 166, columnNumber: 15 }, this);
    }) }, void 0, false, { fileName: A, lineNumber: 154, columnNumber: 9 }, this)] }, void 0, true, { fileName: A, lineNumber: 131, columnNumber: 7 }, this), u2.length > 0 && (0, E.jsxDEV)(`section`, { className: `max-w-6xl mx-auto px-4 sm:px-6`, children: [(0, E.jsxDEV)(`div`, { className: `mb-8`, children: [(0, E.jsxDEV)(`h2`, { className: `text-2xl sm:text-3xl font-bold text-white mb-2`, children: s2.home.popularNoticeTitle }, void 0, false, { fileName: A, lineNumber: 225, columnNumber: 13 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm sm:text-base text-zinc-400`, children: s2.home.popularNoticeBody }, void 0, false, { fileName: A, lineNumber: 228, columnNumber: 13 }, this)] }, void 0, true, { fileName: A, lineNumber: 224, columnNumber: 11 }, this), (0, E.jsxDEV)(`div`, { className: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`, children: u2.map((t3) => (0, E.jsxDEV)(`div`, { className: `rounded-xl bg-[#131317] border border-zinc-800/90 overflow-hidden flex flex-col`, children: [(0, E.jsxDEV)(`button`, { type: `button`, onClick: () => a2(t3.id), className: `aspect-[4/3] w-full overflow-hidden bg-[#18181D] cursor-pointer`, children: (0, E.jsxDEV)(Ye, { image: t3.image, illustrationType: t3.illustrationType, alt: t3.name[e2] }, void 0, false, { fileName: A, lineNumber: 244, columnNumber: 19 }, this) }, void 0, false, { fileName: A, lineNumber: 239, columnNumber: 17 }, this), (0, E.jsxDEV)(`div`, { className: `p-5 flex-1 flex flex-col justify-between gap-4`, children: [(0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`h3`, { className: `text-base font-semibold text-white mb-1`, children: t3.name[e2] }, void 0, false, { fileName: A, lineNumber: 252, columnNumber: 21 }, this), (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-400 line-clamp-2 mb-2.5`, children: t3.description[e2] }, void 0, false, { fileName: A, lineNumber: 255, columnNumber: 21 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm font-bold text-red-400 tabular-nums`, children: [t3.options.length > 1 ? `${s2.menu.fromPrice} ` : ``, t3.price, ` `, s2.menu.egp] }, void 0, true, { fileName: A, lineNumber: 258, columnNumber: 21 }, this)] }, void 0, true, { fileName: A, lineNumber: 251, columnNumber: 19 }, this), (0, E.jsxDEV)(`div`, { className: `flex items-center gap-2.5`, children: [(0, E.jsxDEV)(`button`, { type: `button`, onClick: () => o2(t3.id), className: `flex-1 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-semibold transition-colors cursor-pointer`, children: s2.actions.addToCart }, void 0, false, { fileName: A, lineNumber: 264, columnNumber: 21 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => a2(t3.id), className: `px-3.5 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-200 text-xs font-medium transition-colors cursor-pointer`, children: s2.actions.viewDetails }, void 0, false, { fileName: A, lineNumber: 271, columnNumber: 21 }, this)] }, void 0, true, { fileName: A, lineNumber: 263, columnNumber: 19 }, this)] }, void 0, true, { fileName: A, lineNumber: 250, columnNumber: 17 }, this)] }, t3.id, true, { fileName: A, lineNumber: 235, columnNumber: 15 }, this)) }, void 0, false, { fileName: A, lineNumber: 233, columnNumber: 11 }, this)] }, void 0, true, { fileName: A, lineNumber: 223, columnNumber: 9 }, this), (0, E.jsxDEV)(`section`, { className: `max-w-6xl mx-auto px-4 sm:px-6`, children: (0, E.jsxDEV)(`div`, { className: `rounded-2xl bg-[#121216] border border-zinc-800 p-6 sm:p-8 lg:p-10`, children: (0, E.jsxDEV)(`div`, { className: `grid grid-cols-1 lg:grid-cols-12 gap-8 items-center`, children: [(0, E.jsxDEV)(`div`, { className: `lg:col-span-5 space-y-5`, children: [(0, E.jsxDEV)(`h2`, { className: `text-2xl sm:text-3xl font-bold text-white`, children: s2.home.branchSectionTitle }, void 0, false, { fileName: A, lineNumber: 291, columnNumber: 15 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm sm:text-base text-zinc-400 leading-relaxed`, children: s2.home.branchSectionDesc }, void 0, false, { fileName: A, lineNumber: 294, columnNumber: 15 }, this), (0, E.jsxDEV)(`div`, { className: `space-y-3 pt-2 text-sm`, children: [(0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`span`, { className: `text-xs text-zinc-500 block mb-0.5`, children: s2.branches.addressLabel }, void 0, false, { fileName: A, lineNumber: 300, columnNumber: 19 }, this), (0, E.jsxDEV)(`p`, { className: `text-zinc-200 font-medium`, children: c2.address[e2] }, void 0, false, { fileName: A, lineNumber: 303, columnNumber: 19 }, this)] }, void 0, true, { fileName: A, lineNumber: 299, columnNumber: 17 }, this), (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`span`, { className: `text-xs text-zinc-500 block mb-0.5`, children: s2.branches.phoneLabel }, void 0, false, { fileName: A, lineNumber: 308, columnNumber: 19 }, this), (0, E.jsxDEV)(`div`, { className: `flex flex-wrap items-center gap-3 tabular-nums`, children: [(0, E.jsxDEV)(`a`, { href: `tel:${c2.phone}`, className: `text-red-400 hover:text-red-300 font-semibold`, children: c2.phone }, void 0, false, { fileName: A, lineNumber: 312, columnNumber: 21 }, this), c2.secondaryPhone && (0, E.jsxDEV)(E.Fragment, { children: [(0, E.jsxDEV)(`span`, { className: `text-zinc-600`, children: `/` }, void 0, false, { fileName: A, lineNumber: 320, columnNumber: 25 }, this), (0, E.jsxDEV)(`a`, { href: `tel:${c2.secondaryPhone}`, className: `text-zinc-300 hover:text-white font-medium`, children: c2.secondaryPhone }, void 0, false, { fileName: A, lineNumber: 321, columnNumber: 25 }, this)] }, void 0, true, { fileName: A, lineNumber: 319, columnNumber: 23 }, this)] }, void 0, true, { fileName: A, lineNumber: 311, columnNumber: 19 }, this)] }, void 0, true, { fileName: A, lineNumber: 307, columnNumber: 17 }, this)] }, void 0, true, { fileName: A, lineNumber: 298, columnNumber: 15 }, this), (0, E.jsxDEV)(`div`, { className: `flex flex-wrap gap-3 pt-2`, children: [(0, E.jsxDEV)(`a`, { href: c2.googleMapsUrl, target: `_blank`, rel: `noopener noreferrer`, className: `inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors`, children: [(0, E.jsxDEV)(`span`, { children: s2.actions.openInGoogleMaps }, void 0, false, { fileName: A, lineNumber: 340, columnNumber: 19 }, this), (0, E.jsxDEV)(Ee, { className: `w-4 h-4` }, void 0, false, { fileName: A, lineNumber: 341, columnNumber: 19 }, this)] }, void 0, true, { fileName: A, lineNumber: 334, columnNumber: 17 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => r2(`contact`), className: `px-4 py-2.5 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-200 text-sm font-medium transition-colors cursor-pointer`, children: s2.nav.contact }, void 0, false, { fileName: A, lineNumber: 343, columnNumber: 17 }, this)] }, void 0, true, { fileName: A, lineNumber: 333, columnNumber: 15 }, this)] }, void 0, true, { fileName: A, lineNumber: 290, columnNumber: 13 }, this), (0, E.jsxDEV)(`div`, { className: `lg:col-span-7`, children: (0, E.jsxDEV)(Qe, { branch: c2, lang: e2, heightClass: `h-[340px]` }, void 0, false, { fileName: A, lineNumber: 354, columnNumber: 15 }, this) }, void 0, false, { fileName: A, lineNumber: 353, columnNumber: 13 }, this)] }, void 0, true, { fileName: A, lineNumber: 289, columnNumber: 11 }, this) }, void 0, false, { fileName: A, lineNumber: 288, columnNumber: 9 }, this) }, void 0, false, { fileName: A, lineNumber: 287, columnNumber: 7 }, this)] }, void 0, true, { fileName: A, lineNumber: 34, columnNumber: 5 }, this);
  }
  var j = `/app/applet/src/pages/MenuPage.tsx`;
  function et({ lang: e2, categories: t2, menuItems: n2, activeCategory: r2, onChangeCategory: i2, onSelectProduct: a2, onQuickAdd: o2 }) {
    let [s2, c2] = (0, _.useState)(``), [l2, u2] = (0, _.useState)(null), d2 = Be[e2], f2 = n2.filter((e3) => {
      let t3 = r2 === `all` || e3.categoryId === r2, n3 = s2.trim().toLowerCase(), i3 = !n3 || e3.name.en.toLowerCase().includes(n3) || e3.name.ar.toLowerCase().includes(n3) || e3.description.en.toLowerCase().includes(n3) || e3.description.ar.toLowerCase().includes(n3) || e3.subGroup && (e3.subGroup.en.toLowerCase().includes(n3) || e3.subGroup.ar.toLowerCase().includes(n3));
      return t3 && i3;
    }), p2 = (e3) => {
      o2(e3), u2(e3), setTimeout(() => {
        u2((t3) => t3 === e3 ? null : t3);
      }, 1200);
    }, m2 = (e3) => {
      if (e3.price === null) return d2.menu.pricePending;
      if (e3.options.length > 1) {
        let t3 = e3.options.map((t4) => t4.priceDelta === null ? null : e3.price + t4.priceDelta).filter((e4) => e4 !== null);
        if (t3.length > 1) return `${t3.join(` / `)} ${d2.menu.egp}`;
      }
      return `${e3.price} ${d2.menu.egp}`;
    };
    return (0, E.jsxDEV)(`div`, { className: `max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10`, children: [(0, E.jsxDEV)(`div`, { className: `flex flex-col md:flex-row md:items-end justify-between gap-6`, children: [(0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`h1`, { className: `text-3xl sm:text-4xl font-bold text-white mb-2`, children: d2.menu.title }, void 0, false, { fileName: j, lineNumber: 71, columnNumber: 11 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm sm:text-base text-zinc-400 max-w-2xl`, children: d2.menu.subtitle }, void 0, false, { fileName: j, lineNumber: 74, columnNumber: 11 }, this)] }, void 0, true, { fileName: j, lineNumber: 70, columnNumber: 9 }, this), (0, E.jsxDEV)(`div`, { className: `relative w-full md:w-72`, children: [(0, E.jsxDEV)(Pe, { className: `w-4 h-4 text-zinc-500 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none` }, void 0, false, { fileName: j, lineNumber: 80, columnNumber: 11 }, this), (0, E.jsxDEV)(`input`, { type: `search`, value: s2, onChange: (e3) => c2(e3.target.value), placeholder: d2.menu.searchPlaceholder, className: `w-full ps-10 pe-4 py-2.5 rounded-lg bg-[#141418] border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-red-500` }, void 0, false, { fileName: j, lineNumber: 81, columnNumber: 11 }, this)] }, void 0, true, { fileName: j, lineNumber: 79, columnNumber: 9 }, this)] }, void 0, true, { fileName: j, lineNumber: 69, columnNumber: 7 }, this), (0, E.jsxDEV)(`div`, { className: `flex items-center gap-2 overflow-x-auto pb-2`, children: [(0, E.jsxDEV)(`button`, { type: `button`, onClick: () => i2(`all`), className: `px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${r2 === `all` ? `bg-red-600 text-white` : `bg-[#141418] text-zinc-300 hover:text-white border border-zinc-800`}`, children: [d2.menu.allCategories, ` (`, n2.length, `)`] }, void 0, true, { fileName: j, lineNumber: 93, columnNumber: 9 }, this), t2.map((t3) => {
      let a3 = n2.filter((e3) => e3.categoryId === t3.id).length;
      return (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => i2(t3.id), className: `px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${r2 === t3.id ? `bg-red-600 text-white` : `bg-[#141418] text-zinc-300 hover:text-white border border-zinc-800`}`, children: [t3.name[e2], ` (`, a3, `)`] }, t3.id, true, { fileName: j, lineNumber: 108, columnNumber: 13 }, this);
    })] }, void 0, true, { fileName: j, lineNumber: 92, columnNumber: 7 }, this), f2.length === 0 ? (0, E.jsxDEV)(`div`, { className: `py-16 text-center rounded-xl bg-[#131317] border border-zinc-800`, children: (0, E.jsxDEV)(`p`, { className: `text-zinc-400 text-sm`, children: d2.menu.noResults }, void 0, false, { fileName: j, lineNumber: 127, columnNumber: 11 }, this) }, void 0, false, { fileName: j, lineNumber: 126, columnNumber: 9 }, this) : (0, E.jsxDEV)(`div`, { className: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`, children: f2.map((n3) => {
      let r3 = t2.find((e3) => e3.id === n3.categoryId), i3 = l2 === n3.id;
      return (0, E.jsxDEV)(`div`, { className: `rounded-xl bg-[#131317] border border-zinc-800/90 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5`, children: [(0, E.jsxDEV)(`button`, { type: `button`, onClick: () => a2(n3.id), className: `aspect-[4/3] w-full overflow-hidden bg-[#18181D] cursor-pointer`, children: (0, E.jsxDEV)(Ye, { image: n3.image, illustrationType: n3.illustrationType, alt: n3.name[e2] }, void 0, false, { fileName: j, lineNumber: 145, columnNumber: 19 }, this) }, void 0, false, { fileName: j, lineNumber: 140, columnNumber: 17 }, this), (0, E.jsxDEV)(`div`, { className: `p-5 flex-1 flex flex-col justify-between gap-4`, children: [(0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`div`, { className: `flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 mb-1.5`, children: [(0, E.jsxDEV)(`span`, { children: n3.subGroup ? n3.subGroup[e2] : r3?.name[e2] }, void 0, false, { fileName: j, lineNumber: 155, columnNumber: 23 }, this), (0, E.jsxDEV)(`span`, { "aria-hidden": `true`, children: `\xB7` }, void 0, false, { fileName: j, lineNumber: 156, columnNumber: 23 }, this), (0, E.jsxDEV)(`span`, { children: e2 === `en` ? n3.name.ar : n3.name.en }, void 0, false, { fileName: j, lineNumber: 157, columnNumber: 23 }, this)] }, void 0, true, { fileName: j, lineNumber: 154, columnNumber: 21 }, this), (0, E.jsxDEV)(`h2`, { className: `text-lg font-semibold text-white mb-2`, children: n3.name[e2] }, void 0, false, { fileName: j, lineNumber: 162, columnNumber: 21 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm text-zinc-400 leading-relaxed mb-3`, children: n3.description[e2] }, void 0, false, { fileName: j, lineNumber: 165, columnNumber: 21 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm font-bold text-red-400 tabular-nums`, children: m2(n3) }, void 0, false, { fileName: j, lineNumber: 169, columnNumber: 21 }, this)] }, void 0, true, { fileName: j, lineNumber: 153, columnNumber: 19 }, this), (0, E.jsxDEV)(`div`, { className: `flex items-center gap-2.5 pt-2`, children: [(0, E.jsxDEV)(`button`, { type: `button`, onClick: () => p2(n3.id), className: `flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${i3 ? `bg-zinc-800 text-white border border-zinc-600` : `bg-red-600 hover:bg-red-500 text-white`}`, children: i3 ? (0, E.jsxDEV)(E.Fragment, { children: [(0, E.jsxDEV)(Se, { className: `w-4 h-4 text-red-400` }, void 0, false, { fileName: j, lineNumber: 186, columnNumber: 27 }, this), (0, E.jsxDEV)(`span`, { children: d2.actions.addedToCart }, void 0, false, { fileName: j, lineNumber: 187, columnNumber: 27 }, this)] }, void 0, true, { fileName: j, lineNumber: 185, columnNumber: 25 }, this) : (0, E.jsxDEV)(E.Fragment, { children: [(0, E.jsxDEV)(Ne, { className: `w-4 h-4` }, void 0, false, { fileName: j, lineNumber: 191, columnNumber: 27 }, this), (0, E.jsxDEV)(`span`, { children: d2.actions.addToCart }, void 0, false, { fileName: j, lineNumber: 192, columnNumber: 27 }, this)] }, void 0, true, { fileName: j, lineNumber: 190, columnNumber: 25 }, this) }, void 0, false, { fileName: j, lineNumber: 175, columnNumber: 21 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => a2(n3.id), className: `px-3.5 py-2.5 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-200 text-xs sm:text-sm font-medium transition-colors cursor-pointer`, children: d2.actions.viewDetails }, void 0, false, { fileName: j, lineNumber: 197, columnNumber: 21 }, this)] }, void 0, true, { fileName: j, lineNumber: 174, columnNumber: 19 }, this)] }, void 0, true, { fileName: j, lineNumber: 152, columnNumber: 17 }, this)] }, n3.id, true, { fileName: j, lineNumber: 136, columnNumber: 15 }, this);
    }) }, void 0, false, { fileName: j, lineNumber: 130, columnNumber: 9 }, this)] }, void 0, true, { fileName: j, lineNumber: 68, columnNumber: 5 }, this);
  }
  var M = `/app/applet/src/pages/ProductDetailPage.tsx`;
  function tt({ lang: e2, product: t2, category: n2, onBack: r2, onAddToCart: i2 }) {
    let [a2, o2] = (0, _.useState)(1), [s2, c2] = (0, _.useState)(t2.options[0]?.id), [l2, u2] = (0, _.useState)([]), [d2, f2] = (0, _.useState)(``), [p2, m2] = (0, _.useState)(false);
    (0, _.useEffect)(() => {
      o2(1), c2(t2.options[0]?.id), u2([]), f2(``);
    }, [t2.id, t2.options]);
    let h2 = Be[e2], g2 = e2 === `ar` ? xe : be, v2 = (e3) => {
      u2((t3) => t3.includes(e3) ? t3.filter((t4) => t4 !== e3) : [...t3, e3]);
    }, y2 = (() => {
      if (t2.price === null) return null;
      let e3 = t2.price;
      if (s2) {
        let n3 = t2.options.find((e4) => e4.id === s2);
        n3 && n3.priceDelta !== null && (e3 += n3.priceDelta);
      }
      for (let n3 of l2) {
        let r3 = t2.extras.find((e4) => e4.id === n3);
        r3 && r3.price !== null && (e3 += r3.price);
      }
      return e3;
    })(), b2 = y2 === null ? null : y2 * a2;
    return (0, E.jsxDEV)(`div`, { className: `max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14`, children: [(0, E.jsxDEV)(`button`, { type: `button`, onClick: r2, className: `inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors mb-8 cursor-pointer`, children: [(0, E.jsxDEV)(g2, { className: `w-4 h-4` }, void 0, false, { fileName: M, lineNumber: 94, columnNumber: 9 }, this), (0, E.jsxDEV)(`span`, { children: h2.actions.backToMenu }, void 0, false, { fileName: M, lineNumber: 95, columnNumber: 9 }, this)] }, void 0, true, { fileName: M, lineNumber: 89, columnNumber: 7 }, this), (0, E.jsxDEV)(`div`, { className: `grid grid-cols-1 lg:grid-cols-12 gap-10 items-start`, children: [(0, E.jsxDEV)(`div`, { className: `lg:col-span-6 lg:sticky lg:top-24`, children: (0, E.jsxDEV)(`div`, { className: `aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#141418] border border-zinc-800`, children: (0, E.jsxDEV)(Ye, { image: t2.image, illustrationType: t2.illustrationType, alt: t2.name[e2] }, void 0, false, { fileName: M, lineNumber: 102, columnNumber: 13 }, this) }, void 0, false, { fileName: M, lineNumber: 101, columnNumber: 11 }, this) }, void 0, false, { fileName: M, lineNumber: 100, columnNumber: 9 }, this), (0, E.jsxDEV)(`div`, { className: `lg:col-span-6 rounded-2xl bg-[#131317] border border-zinc-800 p-6 sm:p-8 space-y-6`, children: [(0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`div`, { className: `flex flex-wrap items-center gap-2 text-xs text-zinc-400 mb-2`, children: [(0, E.jsxDEV)(`span`, { children: t2.subGroup ? t2.subGroup[e2] : n2?.name[e2] }, void 0, false, { fileName: M, lineNumber: 114, columnNumber: 15 }, this), (0, E.jsxDEV)(`span`, { "aria-hidden": `true`, children: `\xB7` }, void 0, false, { fileName: M, lineNumber: 115, columnNumber: 15 }, this), (0, E.jsxDEV)(`span`, { children: e2 === `en` ? t2.name.ar : t2.name.en }, void 0, false, { fileName: M, lineNumber: 116, columnNumber: 15 }, this)] }, void 0, true, { fileName: M, lineNumber: 113, columnNumber: 13 }, this), (0, E.jsxDEV)(`h1`, { className: `text-2xl sm:text-3xl font-bold text-white mb-3`, children: t2.name[e2] }, void 0, false, { fileName: M, lineNumber: 119, columnNumber: 13 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm sm:text-base text-zinc-300 leading-relaxed`, children: t2.description[e2] }, void 0, false, { fileName: M, lineNumber: 122, columnNumber: 13 }, this)] }, void 0, true, { fileName: M, lineNumber: 112, columnNumber: 11 }, this), (0, E.jsxDEV)(`div`, { className: `pt-4 border-t border-zinc-800 flex items-center justify-between`, children: [(0, E.jsxDEV)(`span`, { className: `text-sm text-zinc-400`, children: h2.product.priceLabel }, void 0, false, { fileName: M, lineNumber: 128, columnNumber: 13 }, this), (0, E.jsxDEV)(`span`, { className: `text-lg font-bold text-red-400 tabular-nums`, children: y2 === null ? h2.menu.pricePending : `${y2} ${h2.menu.egp}` }, void 0, false, { fileName: M, lineNumber: 129, columnNumber: 13 }, this)] }, void 0, true, { fileName: M, lineNumber: 127, columnNumber: 11 }, this), t2.options.length > 0 && (0, E.jsxDEV)(`div`, { className: `space-y-2.5 pt-2`, children: [(0, E.jsxDEV)(`label`, { className: `block text-sm font-medium text-white`, children: h2.product.optionsLabel }, void 0, false, { fileName: M, lineNumber: 139, columnNumber: 15 }, this), (0, E.jsxDEV)(`div`, { className: `flex flex-wrap gap-2`, children: t2.options.map((t3) => (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => c2(t3.id), className: `px-3.5 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer tabular-nums ${s2 === t3.id ? `bg-red-600 border-red-500 text-white` : `bg-[#18181D] border-zinc-700 text-zinc-300 hover:border-zinc-500`}`, children: t3.label[e2] }, t3.id, false, { fileName: M, lineNumber: 144, columnNumber: 19 }, this)) }, void 0, false, { fileName: M, lineNumber: 142, columnNumber: 15 }, this)] }, void 0, true, { fileName: M, lineNumber: 138, columnNumber: 13 }, this), t2.extras.length > 0 && (0, E.jsxDEV)(`div`, { className: `space-y-2.5 pt-2`, children: [(0, E.jsxDEV)(`label`, { className: `block text-sm font-medium text-white`, children: h2.product.extrasLabel }, void 0, false, { fileName: M, lineNumber: 164, columnNumber: 15 }, this), (0, E.jsxDEV)(`div`, { className: `grid grid-cols-1 sm:grid-cols-2 gap-2`, children: t2.extras.map((t3) => {
      let n3 = l2.includes(t3.id);
      return (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => v2(t3.id), className: `flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${n3 ? `bg-red-600/15 border-red-500 text-white` : `bg-[#18181D] border-zinc-800 text-zinc-300 hover:border-zinc-700`}`, children: [(0, E.jsxDEV)(`span`, { className: `truncate`, children: t3.label[e2] }, void 0, false, { fileName: M, lineNumber: 181, columnNumber: 23 }, this), (0, E.jsxDEV)(`span`, { className: `tabular-nums text-xs text-zinc-400 shrink-0 ms-2`, children: t3.price === null ? h2.menu.pricePending : `+${t3.price} ${h2.menu.egp}` }, void 0, false, { fileName: M, lineNumber: 182, columnNumber: 23 }, this)] }, t3.id, true, { fileName: M, lineNumber: 171, columnNumber: 21 }, this);
    }) }, void 0, false, { fileName: M, lineNumber: 167, columnNumber: 15 }, this)] }, void 0, true, { fileName: M, lineNumber: 163, columnNumber: 13 }, this), (0, E.jsxDEV)(`div`, { className: `space-y-2`, children: [(0, E.jsxDEV)(`label`, { htmlFor: `product-notes`, className: `block text-sm font-medium text-white`, children: h2.product.notesLabel }, void 0, false, { fileName: M, lineNumber: 196, columnNumber: 13 }, this), (0, E.jsxDEV)(`textarea`, { id: `product-notes`, rows: 2, value: d2, onChange: (e3) => f2(e3.target.value), placeholder: h2.product.notesPlaceholder, className: `w-full px-3.5 py-2.5 rounded-lg bg-[#18181D] border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-red-500` }, void 0, false, { fileName: M, lineNumber: 202, columnNumber: 13 }, this)] }, void 0, true, { fileName: M, lineNumber: 195, columnNumber: 11 }, this), (0, E.jsxDEV)(`div`, { className: `pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4`, children: [(0, E.jsxDEV)(`div`, { className: `flex items-center justify-between sm:justify-start gap-3 px-3 py-2 rounded-lg bg-[#18181D] border border-zinc-800`, children: [(0, E.jsxDEV)(`span`, { className: `text-xs text-zinc-400 me-2`, children: h2.product.quantityLabel }, void 0, false, { fileName: M, lineNumber: 215, columnNumber: 15 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => o2((e3) => Math.max(1, e3 - 1)), className: `w-8 h-8 rounded-md bg-zinc-800 hover:bg-zinc-700 text-white flex items-center justify-center cursor-pointer`, "aria-label": `Decrease quantity`, children: (0, E.jsxDEV)(je, { className: `w-4 h-4` }, void 0, false, { fileName: M, lineNumber: 224, columnNumber: 17 }, this) }, void 0, false, { fileName: M, lineNumber: 218, columnNumber: 15 }, this), (0, E.jsxDEV)(`span`, { className: `w-8 text-center text-sm font-semibold text-white tabular-nums`, children: a2 }, void 0, false, { fileName: M, lineNumber: 226, columnNumber: 15 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => o2((e3) => e3 + 1), className: `w-8 h-8 rounded-md bg-zinc-800 hover:bg-zinc-700 text-white flex items-center justify-center cursor-pointer`, "aria-label": `Increase quantity`, children: (0, E.jsxDEV)(Ne, { className: `w-4 h-4` }, void 0, false, { fileName: M, lineNumber: 235, columnNumber: 17 }, this) }, void 0, false, { fileName: M, lineNumber: 229, columnNumber: 15 }, this)] }, void 0, true, { fileName: M, lineNumber: 214, columnNumber: 13 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => {
      i2({ productId: t2.id, quantity: a2, selectedOptionId: s2, selectedExtraIds: l2, notes: d2 }), m2(true), setTimeout(() => m2(false), 1500);
    }, className: `flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors cursor-pointer tabular-nums`, children: p2 ? (0, E.jsxDEV)(E.Fragment, { children: [(0, E.jsxDEV)(Se, { className: `w-4 h-4` }, void 0, false, { fileName: M, lineNumber: 246, columnNumber: 19 }, this), (0, E.jsxDEV)(`span`, { children: h2.actions.addedToCart }, void 0, false, { fileName: M, lineNumber: 247, columnNumber: 19 }, this)] }, void 0, true, { fileName: M, lineNumber: 245, columnNumber: 17 }, this) : (0, E.jsxDEV)(`span`, { children: [h2.actions.addToCart, b2 === null ? `` : ` \xB7 ${b2} ${h2.menu.egp}`] }, void 0, true, { fileName: M, lineNumber: 250, columnNumber: 17 }, this) }, void 0, false, { fileName: M, lineNumber: 239, columnNumber: 13 }, this)] }, void 0, true, { fileName: M, lineNumber: 213, columnNumber: 11 }, this)] }, void 0, true, { fileName: M, lineNumber: 111, columnNumber: 9 }, this)] }, void 0, true, { fileName: M, lineNumber: 98, columnNumber: 7 }, this)] }, void 0, true, { fileName: M, lineNumber: 88, columnNumber: 5 }, this);
  }
  var N = `/app/applet/src/pages/CartPage.tsx`;
  function nt({ lang: e2, items: t2, menuItems: n2, onUpdateQty: r2, onRemoveItem: i2, onClearCart: a2, onNavigate: o2 }) {
    let s2 = Be[e2], { hasUnpricedItems: c2, confirmedSubtotal: l2 } = qe(t2, n2), u2 = e2 === `ar` ? be : xe;
    return (0, E.jsxDEV)(`div`, { className: `max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8`, children: [(0, E.jsxDEV)(`div`, { className: `flex flex-wrap items-center justify-between gap-4`, children: [(0, E.jsxDEV)(`h1`, { className: `text-3xl font-bold text-white`, children: s2.cart.title }, void 0, false, { fileName: N, lineNumber: 36, columnNumber: 9 }, this), t2.length > 0 && (0, E.jsxDEV)(`button`, { type: `button`, onClick: a2, className: `text-xs sm:text-sm text-zinc-400 hover:text-red-400 transition-colors cursor-pointer`, children: s2.actions.clearCart }, void 0, false, { fileName: N, lineNumber: 38, columnNumber: 11 }, this)] }, void 0, true, { fileName: N, lineNumber: 35, columnNumber: 7 }, this), t2.length === 0 ? (0, E.jsxDEV)(`div`, { className: `rounded-2xl bg-[#131317] border border-zinc-800 p-12 text-center space-y-4`, children: [(0, E.jsxDEV)(`div`, { className: `w-14 h-14 mx-auto rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center`, children: (0, E.jsxDEV)(Fe, { className: `w-6 h-6 text-zinc-500` }, void 0, false, { fileName: N, lineNumber: 51, columnNumber: 13 }, this) }, void 0, false, { fileName: N, lineNumber: 50, columnNumber: 11 }, this), (0, E.jsxDEV)(`h2`, { className: `text-xl font-semibold text-white`, children: s2.cart.emptyTitle }, void 0, false, { fileName: N, lineNumber: 53, columnNumber: 11 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm text-zinc-400 max-w-md mx-auto`, children: s2.cart.emptySubtitle }, void 0, false, { fileName: N, lineNumber: 54, columnNumber: 11 }, this), (0, E.jsxDEV)(`div`, { className: `pt-2`, children: (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => o2(`menu`), className: `px-6 py-3 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors cursor-pointer`, children: s2.actions.exploreMenu }, void 0, false, { fileName: N, lineNumber: 58, columnNumber: 13 }, this) }, void 0, false, { fileName: N, lineNumber: 57, columnNumber: 11 }, this)] }, void 0, true, { fileName: N, lineNumber: 49, columnNumber: 9 }, this) : (0, E.jsxDEV)(`div`, { className: `grid grid-cols-1 lg:grid-cols-12 gap-8 items-start`, children: [(0, E.jsxDEV)(`div`, { className: `lg:col-span-7 space-y-4`, children: t2.map((t3) => {
      let a3 = n2.find((e3) => e3.id === t3.productId);
      if (!a3) return null;
      let o3 = Ke(t3, a3), c3 = o3 === null ? null : o3 * t3.quantity, l3 = t3.selectedOptionId ? a3.options.find((e3) => e3.id === t3.selectedOptionId) : void 0, u3 = t3.selectedExtraIds.map((e3) => a3.extras.find((t4) => t4.id === e3)).filter(Boolean);
      return (0, E.jsxDEV)(`div`, { className: `flex flex-col sm:flex-row gap-4 p-4 rounded-xl bg-[#131317] border border-zinc-800`, children: [(0, E.jsxDEV)(`div`, { className: `w-full sm:w-28 aspect-[4/3] rounded-lg overflow-hidden bg-zinc-900 shrink-0`, children: (0, E.jsxDEV)(Ye, { image: a3.image, illustrationType: a3.illustrationType, alt: a3.name[e2] }, void 0, false, { fileName: N, lineNumber: 92, columnNumber: 21 }, this) }, void 0, false, { fileName: N, lineNumber: 91, columnNumber: 19 }, this), (0, E.jsxDEV)(`div`, { className: `flex-1 flex flex-col justify-between gap-3`, children: [(0, E.jsxDEV)(`div`, { className: `flex items-start justify-between gap-3`, children: [(0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`h3`, { className: `text-base font-semibold text-white`, children: a3.name[e2] }, void 0, false, { fileName: N, lineNumber: 102, columnNumber: 25 }, this), l3 && (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-400 mt-0.5`, children: l3.label[e2] }, void 0, false, { fileName: N, lineNumber: 106, columnNumber: 27 }, this), u3.length > 0 && (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-400 mt-0.5`, children: [`+ `, u3.map((t4) => t4.label[e2]).join(`, `)] }, void 0, true, { fileName: N, lineNumber: 111, columnNumber: 27 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm font-semibold text-red-400 mt-1 tabular-nums`, children: c3 === null ? s2.menu.pricePending : `${c3} ${s2.menu.egp}` }, void 0, false, { fileName: N, lineNumber: 115, columnNumber: 25 }, this), t3.notes.trim() && (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-400 mt-1.5`, children: [s2.cart.notesPrefix, `: `, t3.notes] }, void 0, true, { fileName: N, lineNumber: 121, columnNumber: 27 }, this)] }, void 0, true, { fileName: N, lineNumber: 101, columnNumber: 23 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => i2(t3.cartItemId), className: `p-1.5 text-zinc-500 hover:text-red-400 transition-colors cursor-pointer`, "aria-label": s2.actions.remove, children: (0, E.jsxDEV)(T, { className: `w-4 h-4` }, void 0, false, { fileName: N, lineNumber: 133, columnNumber: 25 }, this) }, void 0, false, { fileName: N, lineNumber: 127, columnNumber: 23 }, this)] }, void 0, true, { fileName: N, lineNumber: 100, columnNumber: 21 }, this), (0, E.jsxDEV)(`div`, { className: `flex items-center gap-2`, children: [(0, E.jsxDEV)(`button`, { type: `button`, onClick: () => r2(t3.cartItemId, -1), className: `w-8 h-8 rounded-md bg-zinc-800 hover:bg-zinc-700 text-white flex items-center justify-center cursor-pointer`, "aria-label": `Decrease quantity`, children: (0, E.jsxDEV)(je, { className: `w-3.5 h-3.5` }, void 0, false, { fileName: N, lineNumber: 144, columnNumber: 25 }, this) }, void 0, false, { fileName: N, lineNumber: 138, columnNumber: 23 }, this), (0, E.jsxDEV)(`span`, { className: `w-8 text-center text-sm font-semibold text-white tabular-nums`, children: t3.quantity }, void 0, false, { fileName: N, lineNumber: 146, columnNumber: 23 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => r2(t3.cartItemId, 1), className: `w-8 h-8 rounded-md bg-zinc-800 hover:bg-zinc-700 text-white flex items-center justify-center cursor-pointer`, "aria-label": `Increase quantity`, children: (0, E.jsxDEV)(Ne, { className: `w-3.5 h-3.5` }, void 0, false, { fileName: N, lineNumber: 155, columnNumber: 25 }, this) }, void 0, false, { fileName: N, lineNumber: 149, columnNumber: 23 }, this)] }, void 0, true, { fileName: N, lineNumber: 137, columnNumber: 21 }, this)] }, void 0, true, { fileName: N, lineNumber: 99, columnNumber: 19 }, this)] }, t3.cartItemId, true, { fileName: N, lineNumber: 87, columnNumber: 17 }, this);
    }) }, void 0, false, { fileName: N, lineNumber: 69, columnNumber: 11 }, this), (0, E.jsxDEV)(`div`, { className: `lg:col-span-5 rounded-2xl bg-[#131317] border border-zinc-800 p-6 space-y-5`, children: [(0, E.jsxDEV)(`h2`, { className: `text-lg font-bold text-white`, children: s2.cart.itemTotal }, void 0, false, { fileName: N, lineNumber: 165, columnNumber: 13 }, this), (0, E.jsxDEV)(`div`, { className: `flex items-center justify-between text-sm py-3 border-y border-zinc-800`, children: [(0, E.jsxDEV)(`span`, { className: `text-zinc-400`, children: s2.cart.itemTotal }, void 0, false, { fileName: N, lineNumber: 169, columnNumber: 15 }, this), (0, E.jsxDEV)(`span`, { className: `text-lg font-bold text-white tabular-nums`, children: c2 ? s2.menu.pricePending : `${l2} ${s2.menu.egp}` }, void 0, false, { fileName: N, lineNumber: 170, columnNumber: 15 }, this)] }, void 0, true, { fileName: N, lineNumber: 168, columnNumber: 13 }, this), (0, E.jsxDEV)(`p`, { className: `text-xs sm:text-sm text-zinc-400 leading-relaxed`, children: s2.cart.pendingTotalNotice }, void 0, false, { fileName: N, lineNumber: 176, columnNumber: 13 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => o2(`checkout`), className: `w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors cursor-pointer`, children: [(0, E.jsxDEV)(`span`, { children: s2.actions.proceedToCheckout }, void 0, false, { fileName: N, lineNumber: 184, columnNumber: 15 }, this), (0, E.jsxDEV)(u2, { className: `w-4 h-4` }, void 0, false, { fileName: N, lineNumber: 185, columnNumber: 15 }, this)] }, void 0, true, { fileName: N, lineNumber: 179, columnNumber: 13 }, this)] }, void 0, true, { fileName: N, lineNumber: 164, columnNumber: 11 }, this)] }, void 0, true, { fileName: N, lineNumber: 68, columnNumber: 9 }, this)] }, void 0, true, { fileName: N, lineNumber: 34, columnNumber: 5 }, this);
  }
  var P = `/app/applet/src/pages/CheckoutPage.tsx`;
  function rt({ lang: e2, items: t2, menuItems: n2, branches: r2, onNavigate: i2 }) {
    let a2 = Be[e2], [o2, s2] = (0, _.useState)({ customerName: ``, customerPhone: ``, deliveryAddress: ``, branchId: r2[0]?.id ?? `agouza-main`, orderNotes: `` }), [c2, l2] = (0, _.useState)(false), [u2, d2] = (0, _.useState)(false), [f2, p2] = (0, _.useState)(false), m2 = (0, _.useMemo)(() => r2.find((e3) => e3.id === o2.branchId) ?? r2[0], [r2, o2.branchId]), h2 = m2?.verifiedWhatsAppNumber ?? D.verifiedWhatsAppNumber, g2 = (0, _.useMemo)(() => Je({ lang: e2, items: t2, menuItems: n2, orderDetails: o2, branch: m2 }), [e2, t2, n2, o2, m2]), v2 = o2.customerName.trim().length > 0 && o2.customerPhone.trim().length > 0 && o2.deliveryAddress.trim().length > 0, y2 = async () => {
      if (!v2) d2(true);
      else {
        d2(false);
        try {
          await navigator.clipboard.writeText(g2), l2(true), p2(true), setTimeout(() => l2(false), 2e3);
        } catch {
          p2(true);
        }
      }
    }, b2 = h2 ? `https://wa.me/${h2}?text=${encodeURIComponent(g2)}` : null;
    return t2.length === 0 ? (0, E.jsxDEV)(`div`, { className: `max-w-3xl mx-auto px-4 sm:px-6 py-16`, children: (0, E.jsxDEV)(`div`, { className: `rounded-2xl bg-[#131317] border border-zinc-800 p-10 text-center space-y-4`, children: [(0, E.jsxDEV)(`div`, { className: `w-12 h-12 mx-auto rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center`, children: (0, E.jsxDEV)(Fe, { className: `w-6 h-6 text-zinc-500` }, void 0, false, { fileName: P, lineNumber: 88, columnNumber: 13 }, this) }, void 0, false, { fileName: P, lineNumber: 87, columnNumber: 11 }, this), (0, E.jsxDEV)(`h1`, { className: `text-2xl font-bold text-white`, children: a2.cart.emptyTitle }, void 0, false, { fileName: P, lineNumber: 90, columnNumber: 11 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm text-zinc-400`, children: a2.cart.emptySubtitle }, void 0, false, { fileName: P, lineNumber: 91, columnNumber: 11 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => i2(`menu`), className: `px-6 py-3 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors cursor-pointer`, children: a2.actions.exploreMenu }, void 0, false, { fileName: P, lineNumber: 92, columnNumber: 11 }, this)] }, void 0, true, { fileName: P, lineNumber: 86, columnNumber: 9 }, this) }, void 0, false, { fileName: P, lineNumber: 85, columnNumber: 7 }, this) : (0, E.jsxDEV)(`div`, { className: `max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8`, children: [(0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`h1`, { className: `text-3xl font-bold text-white mb-2`, children: a2.checkout.title }, void 0, false, { fileName: P, lineNumber: 107, columnNumber: 9 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm sm:text-base text-zinc-400 max-w-2xl`, children: a2.checkout.subtitle }, void 0, false, { fileName: P, lineNumber: 108, columnNumber: 9 }, this)] }, void 0, true, { fileName: P, lineNumber: 106, columnNumber: 7 }, this), (0, E.jsxDEV)(`div`, { className: `grid grid-cols-1 lg:grid-cols-12 gap-8 items-start`, children: [(0, E.jsxDEV)(`div`, { className: `lg:col-span-6 rounded-2xl bg-[#131317] border border-zinc-800 p-6 sm:p-8 space-y-5`, children: [(0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`label`, { htmlFor: `customer-name`, className: `block text-sm font-medium text-zinc-200 mb-1.5`, children: a2.checkout.customerName }, void 0, false, { fileName: P, lineNumber: 117, columnNumber: 13 }, this), (0, E.jsxDEV)(`input`, { id: `customer-name`, type: `text`, required: true, value: o2.customerName, onChange: (e3) => s2((t3) => ({ ...t3, customerName: e3.target.value })), placeholder: a2.checkout.customerNamePlaceholder, className: `w-full px-3.5 py-2.5 rounded-lg bg-[#18181D] border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-red-500` }, void 0, false, { fileName: P, lineNumber: 123, columnNumber: 13 }, this)] }, void 0, true, { fileName: P, lineNumber: 116, columnNumber: 11 }, this), (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`label`, { htmlFor: `customer-phone`, className: `block text-sm font-medium text-zinc-200 mb-1.5`, children: a2.checkout.customerPhone }, void 0, false, { fileName: P, lineNumber: 140, columnNumber: 13 }, this), (0, E.jsxDEV)(`input`, { id: `customer-phone`, type: `tel`, required: true, value: o2.customerPhone, onChange: (e3) => s2((t3) => ({ ...t3, customerPhone: e3.target.value })), placeholder: a2.checkout.customerPhonePlaceholder, className: `w-full px-3.5 py-2.5 rounded-lg bg-[#18181D] border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-red-500 tabular-nums` }, void 0, false, { fileName: P, lineNumber: 146, columnNumber: 13 }, this)] }, void 0, true, { fileName: P, lineNumber: 139, columnNumber: 11 }, this), (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`label`, { htmlFor: `delivery-address`, className: `block text-sm font-medium text-zinc-200 mb-1.5`, children: a2.checkout.deliveryAddress }, void 0, false, { fileName: P, lineNumber: 163, columnNumber: 13 }, this), (0, E.jsxDEV)(`textarea`, { id: `delivery-address`, rows: 2, required: true, value: o2.deliveryAddress, onChange: (e3) => s2((t3) => ({ ...t3, deliveryAddress: e3.target.value })), placeholder: a2.checkout.deliveryAddressPlaceholder, className: `w-full px-3.5 py-2.5 rounded-lg bg-[#18181D] border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-red-500` }, void 0, false, { fileName: P, lineNumber: 169, columnNumber: 13 }, this)] }, void 0, true, { fileName: P, lineNumber: 162, columnNumber: 11 }, this), (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`label`, { htmlFor: `branch-select`, className: `block text-sm font-medium text-zinc-200 mb-1.5`, children: a2.checkout.branchSelect }, void 0, false, { fileName: P, lineNumber: 186, columnNumber: 13 }, this), (0, E.jsxDEV)(`select`, { id: `branch-select`, value: o2.branchId, onChange: (e3) => s2((t3) => ({ ...t3, branchId: e3.target.value })), className: `w-full px-3.5 py-2.5 rounded-lg bg-[#18181D] border border-zinc-800 text-sm text-white focus:outline-none focus:border-red-500`, children: r2.map((t3) => (0, E.jsxDEV)(`option`, { value: t3.id, children: [t3.name[e2], ` \u2014 `, t3.address[e2]] }, t3.id, true, { fileName: P, lineNumber: 204, columnNumber: 17 }, this)) }, void 0, false, { fileName: P, lineNumber: 192, columnNumber: 13 }, this)] }, void 0, true, { fileName: P, lineNumber: 185, columnNumber: 11 }, this), (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`label`, { htmlFor: `order-notes`, className: `block text-sm font-medium text-zinc-200 mb-1.5`, children: a2.checkout.orderNotes }, void 0, false, { fileName: P, lineNumber: 212, columnNumber: 13 }, this), (0, E.jsxDEV)(`textarea`, { id: `order-notes`, rows: 3, value: o2.orderNotes, onChange: (e3) => s2((t3) => ({ ...t3, orderNotes: e3.target.value })), placeholder: a2.checkout.orderNotesPlaceholder, className: `w-full px-3.5 py-2.5 rounded-lg bg-[#18181D] border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-red-500` }, void 0, false, { fileName: P, lineNumber: 218, columnNumber: 13 }, this)] }, void 0, true, { fileName: P, lineNumber: 211, columnNumber: 11 }, this), u2 && (0, E.jsxDEV)(`div`, { className: `flex items-start gap-2.5 p-3.5 rounded-lg bg-red-950/50 border border-red-800 text-xs sm:text-sm text-red-200`, children: [(0, E.jsxDEV)(Ce, { className: `w-4 h-4 text-red-400 shrink-0 mt-0.5` }, void 0, false, { fileName: P, lineNumber: 235, columnNumber: 15 }, this), (0, E.jsxDEV)(`span`, { children: a2.checkout.validationError }, void 0, false, { fileName: P, lineNumber: 236, columnNumber: 15 }, this)] }, void 0, true, { fileName: P, lineNumber: 234, columnNumber: 13 }, this), (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-400 leading-relaxed pt-2 border-t border-zinc-800`, children: a2.checkout.confirmationDisclaimer }, void 0, false, { fileName: P, lineNumber: 240, columnNumber: 11 }, this)] }, void 0, true, { fileName: P, lineNumber: 115, columnNumber: 9 }, this), (0, E.jsxDEV)(`div`, { className: `lg:col-span-6 space-y-5`, children: [(0, E.jsxDEV)(`div`, { className: `rounded-2xl bg-[#131317] border border-zinc-800 p-6 sm:p-8 space-y-5`, children: [(0, E.jsxDEV)(`h2`, { className: `text-lg font-bold text-white`, children: a2.checkout.previewTitle }, void 0, false, { fileName: P, lineNumber: 248, columnNumber: 13 }, this), (0, E.jsxDEV)(`pre`, { className: `w-full p-4 rounded-xl bg-[#0B0B0E] border border-zinc-800 text-xs sm:text-sm text-zinc-200 whitespace-pre-wrap font-sans leading-relaxed overflow-x-auto`, children: g2 }, void 0, false, { fileName: P, lineNumber: 252, columnNumber: 13 }, this), h2 ? (0, E.jsxDEV)(`div`, { className: `p-4 rounded-xl bg-[#18181D] border border-zinc-700/80`, children: (0, E.jsxDEV)(`p`, { className: `text-xs sm:text-sm text-zinc-300 leading-relaxed`, children: a2.checkout.whatsappConfirmedNote }, void 0, false, { fileName: P, lineNumber: 258, columnNumber: 17 }, this) }, void 0, false, { fileName: P, lineNumber: 257, columnNumber: 15 }, this) : (0, E.jsxDEV)(`div`, { className: `p-4 rounded-xl bg-[#18181D] border border-zinc-700/80 space-y-1.5`, children: [(0, E.jsxDEV)(`p`, { className: `text-xs sm:text-sm font-semibold text-white`, children: a2.checkout.whatsappPendingTitle }, void 0, false, { fileName: P, lineNumber: 264, columnNumber: 17 }, this), (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-400 leading-relaxed`, children: a2.checkout.whatsappPendingBody }, void 0, false, { fileName: P, lineNumber: 267, columnNumber: 17 }, this)] }, void 0, true, { fileName: P, lineNumber: 263, columnNumber: 15 }, this), (0, E.jsxDEV)(`div`, { className: `flex flex-col sm:flex-row gap-3`, children: [b2 && v2 ? (0, E.jsxDEV)(`a`, { href: b2, target: `_blank`, rel: `noopener noreferrer`, onClick: () => {
      d2(false), p2(true);
    }, className: `flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors`, children: [(0, E.jsxDEV)(Ae, { className: `w-4 h-4` }, void 0, false, { fileName: P, lineNumber: 285, columnNumber: 19 }, this), (0, E.jsxDEV)(`span`, { children: a2.actions.sendViaWhatsApp }, void 0, false, { fileName: P, lineNumber: 286, columnNumber: 19 }, this)] }, void 0, true, { fileName: P, lineNumber: 275, columnNumber: 17 }, this) : b2 ? (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => d2(true), className: `flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors cursor-pointer`, children: [(0, E.jsxDEV)(Ae, { className: `w-4 h-4` }, void 0, false, { fileName: P, lineNumber: 294, columnNumber: 19 }, this), (0, E.jsxDEV)(`span`, { children: a2.actions.sendViaWhatsApp }, void 0, false, { fileName: P, lineNumber: 295, columnNumber: 19 }, this)] }, void 0, true, { fileName: P, lineNumber: 289, columnNumber: 17 }, this) : (0, E.jsxDEV)(`button`, { type: `button`, disabled: true, className: `flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-zinc-800 text-zinc-500 text-sm font-medium cursor-not-allowed`, children: [(0, E.jsxDEV)(Ae, { className: `w-4 h-4` }, void 0, false, { fileName: P, lineNumber: 303, columnNumber: 19 }, this), (0, E.jsxDEV)(`span`, { children: a2.actions.sendViaWhatsApp }, void 0, false, { fileName: P, lineNumber: 304, columnNumber: 19 }, this)] }, void 0, true, { fileName: P, lineNumber: 298, columnNumber: 17 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: y2, className: `inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium transition-colors cursor-pointer`, children: c2 ? (0, E.jsxDEV)(E.Fragment, { children: [(0, E.jsxDEV)(Se, { className: `w-4 h-4 text-red-400` }, void 0, false, { fileName: P, lineNumber: 315, columnNumber: 21 }, this), (0, E.jsxDEV)(`span`, { children: a2.actions.copied }, void 0, false, { fileName: P, lineNumber: 316, columnNumber: 21 }, this)] }, void 0, true, { fileName: P, lineNumber: 314, columnNumber: 19 }, this) : (0, E.jsxDEV)(E.Fragment, { children: [(0, E.jsxDEV)(Te, { className: `w-4 h-4` }, void 0, false, { fileName: P, lineNumber: 320, columnNumber: 21 }, this), (0, E.jsxDEV)(`span`, { children: a2.actions.copyWhatsAppOrder }, void 0, false, { fileName: P, lineNumber: 321, columnNumber: 21 }, this)] }, void 0, true, { fileName: P, lineNumber: 319, columnNumber: 19 }, this) }, void 0, false, { fileName: P, lineNumber: 308, columnNumber: 15 }, this)] }, void 0, true, { fileName: P, lineNumber: 273, columnNumber: 13 }, this), (0, E.jsxDEV)(`a`, { href: `tel:${m2.phone}`, className: `w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-200 hover:text-white text-sm font-medium transition-colors`, children: [(0, E.jsxDEV)(Me, { className: `w-4 h-4 text-red-500` }, void 0, false, { fileName: P, lineNumber: 331, columnNumber: 15 }, this), (0, E.jsxDEV)(`span`, { className: `tabular-nums`, children: a2.actions.callRestaurant }, void 0, false, { fileName: P, lineNumber: 332, columnNumber: 15 }, this)] }, void 0, true, { fileName: P, lineNumber: 327, columnNumber: 13 }, this)] }, void 0, true, { fileName: P, lineNumber: 247, columnNumber: 11 }, this), f2 && (0, E.jsxDEV)(`div`, { className: `rounded-xl bg-[#141418] border border-red-700/60 p-5 space-y-1.5`, children: [(0, E.jsxDEV)(`p`, { className: `text-sm font-semibold text-white`, children: a2.checkout.requestPreparedTitle }, void 0, false, { fileName: P, lineNumber: 338, columnNumber: 15 }, this), (0, E.jsxDEV)(`p`, { className: `text-xs sm:text-sm text-zinc-300 leading-relaxed`, children: a2.checkout.requestPreparedBody }, void 0, false, { fileName: P, lineNumber: 341, columnNumber: 15 }, this)] }, void 0, true, { fileName: P, lineNumber: 337, columnNumber: 13 }, this)] }, void 0, true, { fileName: P, lineNumber: 246, columnNumber: 9 }, this)] }, void 0, true, { fileName: P, lineNumber: 113, columnNumber: 7 }, this)] }, void 0, true, { fileName: P, lineNumber: 105, columnNumber: 5 }, this);
  }
  var F = `/app/applet/src/pages/BranchesPage.tsx`;
  function it({ lang: e2, branches: t2 }) {
    let n2 = Be[e2];
    return (0, E.jsxDEV)(`div`, { className: `max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10`, children: [(0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`h1`, { className: `text-3xl sm:text-4xl font-bold text-white mb-2`, children: n2.branches.title }, void 0, false, { fileName: F, lineNumber: 17, columnNumber: 9 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm sm:text-base text-zinc-400 max-w-2xl`, children: n2.branches.subtitle }, void 0, false, { fileName: F, lineNumber: 20, columnNumber: 9 }, this)] }, void 0, true, { fileName: F, lineNumber: 16, columnNumber: 7 }, this), (0, E.jsxDEV)(`div`, { className: `space-y-8`, children: t2.map((t3) => (0, E.jsxDEV)(`div`, { className: `rounded-2xl bg-[#131317] border border-zinc-800 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start`, children: [(0, E.jsxDEV)(`div`, { className: `lg:col-span-5 space-y-5`, children: [(0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`p`, { className: `text-xs font-medium text-red-400 mb-1`, children: n2.branches.verifiedBadge }, void 0, false, { fileName: F, lineNumber: 33, columnNumber: 17 }, this), (0, E.jsxDEV)(`h2`, { className: `text-2xl font-bold text-white`, children: t3.name[e2] }, void 0, false, { fileName: F, lineNumber: 36, columnNumber: 17 }, this)] }, void 0, true, { fileName: F, lineNumber: 32, columnNumber: 15 }, this), (0, E.jsxDEV)(`div`, { className: `space-y-4 text-sm`, children: [(0, E.jsxDEV)(`div`, { className: `flex items-start gap-3`, children: [(0, E.jsxDEV)(Oe, { className: `w-4 h-4 text-red-500 shrink-0 mt-1` }, void 0, false, { fileName: F, lineNumber: 43, columnNumber: 19 }, this), (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`span`, { className: `text-xs text-zinc-500 block mb-0.5`, children: n2.branches.addressLabel }, void 0, false, { fileName: F, lineNumber: 45, columnNumber: 21 }, this), (0, E.jsxDEV)(`p`, { className: `text-zinc-200 leading-relaxed`, children: t3.address[e2] }, void 0, false, { fileName: F, lineNumber: 48, columnNumber: 21 }, this)] }, void 0, true, { fileName: F, lineNumber: 44, columnNumber: 19 }, this)] }, void 0, true, { fileName: F, lineNumber: 42, columnNumber: 17 }, this), (0, E.jsxDEV)(`div`, { className: `flex items-start gap-3`, children: [(0, E.jsxDEV)(Me, { className: `w-4 h-4 text-red-500 shrink-0 mt-1` }, void 0, false, { fileName: F, lineNumber: 55, columnNumber: 19 }, this), (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`span`, { className: `text-xs text-zinc-500 block mb-0.5`, children: n2.branches.phoneLabel }, void 0, false, { fileName: F, lineNumber: 57, columnNumber: 21 }, this), (0, E.jsxDEV)(`div`, { className: `flex flex-wrap items-center gap-2 tabular-nums`, children: [(0, E.jsxDEV)(`a`, { href: `tel:${t3.phone}`, className: `text-white hover:text-red-400 font-semibold`, children: t3.phone }, void 0, false, { fileName: F, lineNumber: 61, columnNumber: 23 }, this), t3.secondaryPhone && (0, E.jsxDEV)(E.Fragment, { children: [(0, E.jsxDEV)(`span`, { className: `text-zinc-600`, children: `/` }, void 0, false, { fileName: F, lineNumber: 69, columnNumber: 27 }, this), (0, E.jsxDEV)(`a`, { href: `tel:${t3.secondaryPhone}`, className: `text-zinc-300 hover:text-white font-semibold`, children: t3.secondaryPhone }, void 0, false, { fileName: F, lineNumber: 70, columnNumber: 27 }, this)] }, void 0, true, { fileName: F, lineNumber: 68, columnNumber: 25 }, this)] }, void 0, true, { fileName: F, lineNumber: 60, columnNumber: 21 }, this)] }, void 0, true, { fileName: F, lineNumber: 56, columnNumber: 19 }, this)] }, void 0, true, { fileName: F, lineNumber: 54, columnNumber: 17 }, this), (0, E.jsxDEV)(`div`, { className: `flex items-start gap-3`, children: [(0, E.jsxDEV)(we, { className: `w-4 h-4 text-zinc-500 shrink-0 mt-1` }, void 0, false, { fileName: F, lineNumber: 83, columnNumber: 19 }, this), (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`span`, { className: `text-xs text-zinc-500 block mb-0.5`, children: n2.branches.hoursLabel }, void 0, false, { fileName: F, lineNumber: 85, columnNumber: 21 }, this), (0, E.jsxDEV)(`p`, { className: `text-zinc-400`, children: t3.workingHours ? t3.workingHours[e2] : n2.branches.pendingConfirmation }, void 0, false, { fileName: F, lineNumber: 88, columnNumber: 21 }, this)] }, void 0, true, { fileName: F, lineNumber: 84, columnNumber: 19 }, this)] }, void 0, true, { fileName: F, lineNumber: 82, columnNumber: 17 }, this), (0, E.jsxDEV)(`div`, { className: `flex items-start gap-3`, children: [(0, E.jsxDEV)(Le, { className: `w-4 h-4 text-zinc-500 shrink-0 mt-1` }, void 0, false, { fileName: F, lineNumber: 97, columnNumber: 19 }, this), (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`span`, { className: `text-xs text-zinc-500 block mb-0.5`, children: n2.branches.deliveryLabel }, void 0, false, { fileName: F, lineNumber: 99, columnNumber: 21 }, this), (0, E.jsxDEV)(`p`, { className: `text-zinc-400`, children: t3.deliveryAreas ? t3.deliveryAreas[e2] : n2.branches.pendingConfirmation }, void 0, false, { fileName: F, lineNumber: 102, columnNumber: 21 }, this)] }, void 0, true, { fileName: F, lineNumber: 98, columnNumber: 19 }, this)] }, void 0, true, { fileName: F, lineNumber: 96, columnNumber: 17 }, this)] }, void 0, true, { fileName: F, lineNumber: 41, columnNumber: 15 }, this), (0, E.jsxDEV)(`div`, { className: `pt-2`, children: [(0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-500 mb-3 tabular-nums`, children: [n2.branches.coordinatesLabel, `: `, t3.coordinates.lat, `,`, ` `, t3.coordinates.lng] }, void 0, true, { fileName: F, lineNumber: 112, columnNumber: 17 }, this), (0, E.jsxDEV)(`a`, { href: t3.googleMapsUrl, target: `_blank`, rel: `noopener noreferrer`, className: `inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors`, children: [(0, E.jsxDEV)(`span`, { children: n2.actions.openInGoogleMaps }, void 0, false, { fileName: F, lineNumber: 122, columnNumber: 19 }, this), (0, E.jsxDEV)(Ee, { className: `w-4 h-4` }, void 0, false, { fileName: F, lineNumber: 123, columnNumber: 19 }, this)] }, void 0, true, { fileName: F, lineNumber: 116, columnNumber: 17 }, this)] }, void 0, true, { fileName: F, lineNumber: 111, columnNumber: 15 }, this)] }, void 0, true, { fileName: F, lineNumber: 31, columnNumber: 13 }, this), (0, E.jsxDEV)(`div`, { className: `lg:col-span-7`, children: (0, E.jsxDEV)(Qe, { branch: t3, lang: e2, heightClass: `h-[380px]` }, void 0, false, { fileName: F, lineNumber: 129, columnNumber: 15 }, this) }, void 0, false, { fileName: F, lineNumber: 128, columnNumber: 13 }, this)] }, t3.id, true, { fileName: F, lineNumber: 27, columnNumber: 11 }, this)) }, void 0, false, { fileName: F, lineNumber: 25, columnNumber: 7 }, this)] }, void 0, true, { fileName: F, lineNumber: 15, columnNumber: 5 }, this);
  }
  var at = `/app/applet/src/pages/AboutPage.tsx`;
  function ot({ lang: e2, onNavigate: t2 }) {
    let n2 = Be[e2];
    return (0, E.jsxDEV)(`div`, { className: `max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10`, children: [(0, E.jsxDEV)(`div`, { className: `space-y-3`, children: [(0, E.jsxDEV)(`h1`, { className: `text-3xl sm:text-4xl font-bold text-white`, children: n2.about.title }, void 0, false, { fileName: at, lineNumber: 17, columnNumber: 9 }, this), (0, E.jsxDEV)(`p`, { className: `text-base text-red-400 font-medium`, children: n2.about.subtitle }, void 0, false, { fileName: at, lineNumber: 20, columnNumber: 9 }, this)] }, void 0, true, { fileName: at, lineNumber: 16, columnNumber: 7 }, this), (0, E.jsxDEV)(`div`, { className: `rounded-2xl overflow-hidden bg-[#131317] border border-zinc-800`, children: [(0, E.jsxDEV)(`div`, { className: `aspect-[16/7] w-full overflow-hidden`, children: (0, E.jsxDEV)(`img`, { src: D.heroImage, alt: D.name[e2], referrerPolicy: `no-referrer`, className: `w-full h-full object-cover` }, void 0, false, { fileName: at, lineNumber: 25, columnNumber: 11 }, this) }, void 0, false, { fileName: at, lineNumber: 24, columnNumber: 9 }, this), (0, E.jsxDEV)(`div`, { className: `p-6 sm:p-10 space-y-5 text-zinc-300 text-base leading-relaxed`, children: [(0, E.jsxDEV)(`p`, { children: n2.about.storyP1 }, void 0, false, { fileName: at, lineNumber: 33, columnNumber: 11 }, this), (0, E.jsxDEV)(`p`, { children: n2.about.storyP2 }, void 0, false, { fileName: at, lineNumber: 34, columnNumber: 11 }, this)] }, void 0, true, { fileName: at, lineNumber: 32, columnNumber: 9 }, this)] }, void 0, true, { fileName: at, lineNumber: 23, columnNumber: 7 }, this), (0, E.jsxDEV)(`div`, { className: `grid grid-cols-1 md:grid-cols-2 gap-6`, children: [(0, E.jsxDEV)(`div`, { className: `rounded-xl bg-[#131317] border border-zinc-800 p-6 space-y-3`, children: [(0, E.jsxDEV)(`div`, { className: `flex items-center gap-2.5 text-white font-semibold`, children: [(0, E.jsxDEV)(Ie, { className: `w-5 h-5 text-red-500 fill-red-500` }, void 0, false, { fileName: at, lineNumber: 41, columnNumber: 13 }, this), (0, E.jsxDEV)(`h2`, { children: n2.about.ratingTitle }, void 0, false, { fileName: at, lineNumber: 42, columnNumber: 13 }, this)] }, void 0, true, { fileName: at, lineNumber: 40, columnNumber: 11 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm text-zinc-300 leading-relaxed tabular-nums`, children: n2.about.ratingDetail }, void 0, false, { fileName: at, lineNumber: 44, columnNumber: 11 }, this)] }, void 0, true, { fileName: at, lineNumber: 39, columnNumber: 9 }, this), (0, E.jsxDEV)(`div`, { className: `rounded-xl bg-[#131317] border border-zinc-800 p-6 space-y-3`, children: [(0, E.jsxDEV)(`div`, { className: `flex items-center gap-2.5 text-white font-semibold`, children: [(0, E.jsxDEV)(w, { className: `w-5 h-5 text-red-500` }, void 0, false, { fileName: at, lineNumber: 51, columnNumber: 13 }, this), (0, E.jsxDEV)(`h2`, { children: n2.about.accuracyTitle }, void 0, false, { fileName: at, lineNumber: 52, columnNumber: 13 }, this)] }, void 0, true, { fileName: at, lineNumber: 50, columnNumber: 11 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm text-zinc-300 leading-relaxed`, children: n2.about.accuracyBody }, void 0, false, { fileName: at, lineNumber: 54, columnNumber: 11 }, this)] }, void 0, true, { fileName: at, lineNumber: 49, columnNumber: 9 }, this)] }, void 0, true, { fileName: at, lineNumber: 38, columnNumber: 7 }, this), (0, E.jsxDEV)(`div`, { className: `flex flex-wrap gap-4 pt-2`, children: [(0, E.jsxDEV)(`button`, { type: `button`, onClick: () => t2(`menu`), className: `px-6 py-3 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors cursor-pointer`, children: n2.actions.exploreMenu }, void 0, false, { fileName: at, lineNumber: 61, columnNumber: 9 }, this), (0, E.jsxDEV)(`button`, { type: `button`, onClick: () => t2(`branches`), className: `inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-200 text-sm font-medium transition-colors cursor-pointer`, children: [(0, E.jsxDEV)(Oe, { className: `w-4 h-4 text-red-500` }, void 0, false, { fileName: at, lineNumber: 73, columnNumber: 11 }, this), (0, E.jsxDEV)(`span`, { children: n2.nav.branches }, void 0, false, { fileName: at, lineNumber: 74, columnNumber: 11 }, this)] }, void 0, true, { fileName: at, lineNumber: 68, columnNumber: 9 }, this)] }, void 0, true, { fileName: at, lineNumber: 60, columnNumber: 7 }, this)] }, void 0, true, { fileName: at, lineNumber: 15, columnNumber: 5 }, this);
  }
  var I = `/app/applet/src/pages/ContactPage.tsx`;
  function st({ lang: e2 }) {
    let t2 = Be[e2], n2 = pe[0];
    return (0, E.jsxDEV)(`div`, { className: `max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10`, children: [(0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`h1`, { className: `text-3xl sm:text-4xl font-bold text-white mb-2`, children: t2.contact.title }, void 0, false, { fileName: I, lineNumber: 19, columnNumber: 9 }, this), (0, E.jsxDEV)(`p`, { className: `text-sm sm:text-base text-zinc-400`, children: t2.contact.subtitle }, void 0, false, { fileName: I, lineNumber: 22, columnNumber: 9 }, this)] }, void 0, true, { fileName: I, lineNumber: 18, columnNumber: 7 }, this), (0, E.jsxDEV)(`div`, { className: `grid grid-cols-1 lg:grid-cols-12 gap-8 items-start`, children: [(0, E.jsxDEV)(`div`, { className: `lg:col-span-5 rounded-2xl bg-[#131317] border border-zinc-800 p-6 sm:p-8 space-y-6`, children: [(0, E.jsxDEV)(`h2`, { className: `text-xl font-bold text-white`, children: t2.contact.infoTitle }, void 0, false, { fileName: I, lineNumber: 27, columnNumber: 11 }, this), (0, E.jsxDEV)(`div`, { className: `space-y-5 text-sm`, children: [(0, E.jsxDEV)(`div`, { className: `flex items-start gap-3`, children: [(0, E.jsxDEV)(Oe, { className: `w-4 h-4 text-red-500 shrink-0 mt-1` }, void 0, false, { fileName: I, lineNumber: 31, columnNumber: 15 }, this), (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`span`, { className: `text-xs text-zinc-500 block mb-0.5`, children: t2.branches.addressLabel }, void 0, false, { fileName: I, lineNumber: 33, columnNumber: 17 }, this), (0, E.jsxDEV)(`p`, { className: `text-zinc-200 leading-relaxed`, children: D.knownAddress[e2] }, void 0, false, { fileName: I, lineNumber: 36, columnNumber: 17 }, this)] }, void 0, true, { fileName: I, lineNumber: 32, columnNumber: 15 }, this)] }, void 0, true, { fileName: I, lineNumber: 30, columnNumber: 13 }, this), (0, E.jsxDEV)(`div`, { className: `flex items-start gap-3`, children: [(0, E.jsxDEV)(Me, { className: `w-4 h-4 text-red-500 shrink-0 mt-1` }, void 0, false, { fileName: I, lineNumber: 43, columnNumber: 15 }, this), (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`span`, { className: `text-xs text-zinc-500 block mb-0.5`, children: t2.branches.phoneLabel }, void 0, false, { fileName: I, lineNumber: 45, columnNumber: 17 }, this), (0, E.jsxDEV)(`div`, { className: `flex flex-wrap items-center gap-2 tabular-nums`, children: [(0, E.jsxDEV)(`a`, { href: `tel:${D.listedPhone}`, className: `text-white hover:text-red-400 font-semibold`, children: D.listedPhone }, void 0, false, { fileName: I, lineNumber: 49, columnNumber: 19 }, this), D.secondaryPhone && (0, E.jsxDEV)(E.Fragment, { children: [(0, E.jsxDEV)(`span`, { className: `text-zinc-600`, children: `/` }, void 0, false, { fileName: I, lineNumber: 57, columnNumber: 23 }, this), (0, E.jsxDEV)(`a`, { href: `tel:${D.secondaryPhone}`, className: `text-zinc-300 hover:text-white font-semibold`, children: D.secondaryPhone }, void 0, false, { fileName: I, lineNumber: 58, columnNumber: 23 }, this)] }, void 0, true, { fileName: I, lineNumber: 56, columnNumber: 21 }, this)] }, void 0, true, { fileName: I, lineNumber: 48, columnNumber: 17 }, this)] }, void 0, true, { fileName: I, lineNumber: 44, columnNumber: 15 }, this)] }, void 0, true, { fileName: I, lineNumber: 42, columnNumber: 13 }, this), (0, E.jsxDEV)(`div`, { className: `flex items-start gap-3`, children: [(0, E.jsxDEV)(Ae, { className: `w-4 h-4 text-red-500 shrink-0 mt-1` }, void 0, false, { fileName: I, lineNumber: 71, columnNumber: 15 }, this), (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`span`, { className: `text-xs text-zinc-500 block mb-0.5`, children: t2.contact.whatsappStatusLabel }, void 0, false, { fileName: I, lineNumber: 73, columnNumber: 17 }, this), D.verifiedWhatsAppNumber ? (0, E.jsxDEV)(`a`, { href: `https://wa.me/${D.verifiedWhatsAppNumber}`, target: `_blank`, rel: `noopener noreferrer`, className: `inline-flex items-center gap-1.5 text-red-400 hover:text-red-300 font-semibold tabular-nums`, children: [(0, E.jsxDEV)(`span`, { children: [D.listedPhone, ` \xB7 `, t2.actions.sendViaWhatsApp] }, void 0, true, { fileName: I, lineNumber: 83, columnNumber: 21 }, this), (0, E.jsxDEV)(Ee, { className: `w-3.5 h-3.5` }, void 0, false, { fileName: I, lineNumber: 84, columnNumber: 21 }, this)] }, void 0, true, { fileName: I, lineNumber: 77, columnNumber: 19 }, this) : (0, E.jsxDEV)(`p`, { className: `text-zinc-400`, children: t2.contact.whatsappPendingNote }, void 0, false, { fileName: I, lineNumber: 87, columnNumber: 19 }, this)] }, void 0, true, { fileName: I, lineNumber: 72, columnNumber: 15 }, this)] }, void 0, true, { fileName: I, lineNumber: 70, columnNumber: 13 }, this), (0, E.jsxDEV)(`div`, { className: `flex items-start gap-3`, children: [(0, E.jsxDEV)(we, { className: `w-4 h-4 text-zinc-500 shrink-0 mt-1` }, void 0, false, { fileName: I, lineNumber: 93, columnNumber: 15 }, this), (0, E.jsxDEV)(`div`, { children: [(0, E.jsxDEV)(`span`, { className: `text-xs text-zinc-500 block mb-0.5`, children: t2.branches.hoursLabel }, void 0, false, { fileName: I, lineNumber: 95, columnNumber: 17 }, this), (0, E.jsxDEV)(`p`, { className: `text-zinc-400`, children: D.workingHours ? D.workingHours[e2] : t2.contact.hoursNote }, void 0, false, { fileName: I, lineNumber: 98, columnNumber: 17 }, this)] }, void 0, true, { fileName: I, lineNumber: 94, columnNumber: 15 }, this)] }, void 0, true, { fileName: I, lineNumber: 92, columnNumber: 13 }, this)] }, void 0, true, { fileName: I, lineNumber: 29, columnNumber: 11 }, this), (0, E.jsxDEV)(`div`, { className: `pt-4 border-t border-zinc-800 space-y-2`, children: [(0, E.jsxDEV)(`h3`, { className: `text-sm font-semibold text-white`, children: t2.contact.socialTitle }, void 0, false, { fileName: I, lineNumber: 108, columnNumber: 13 }, this), (0, E.jsxDEV)(`p`, { className: `text-xs text-zinc-400 leading-relaxed`, children: t2.contact.socialPending }, void 0, false, { fileName: I, lineNumber: 111, columnNumber: 13 }, this)] }, void 0, true, { fileName: I, lineNumber: 107, columnNumber: 11 }, this), (0, E.jsxDEV)(`div`, { className: `flex flex-wrap gap-3 pt-1`, children: [(0, E.jsxDEV)(`a`, { href: `tel:${D.listedPhone}`, className: `flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors`, children: [(0, E.jsxDEV)(Me, { className: `w-4 h-4` }, void 0, false, { fileName: I, lineNumber: 121, columnNumber: 15 }, this), (0, E.jsxDEV)(`span`, { children: t2.actions.callRestaurant }, void 0, false, { fileName: I, lineNumber: 122, columnNumber: 15 }, this)] }, void 0, true, { fileName: I, lineNumber: 117, columnNumber: 13 }, this), (0, E.jsxDEV)(`a`, { href: n2.googleMapsUrl, target: `_blank`, rel: `noopener noreferrer`, className: `inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-200 text-sm font-medium transition-colors`, children: [(0, E.jsxDEV)(`span`, { children: t2.actions.openInGoogleMaps }, void 0, false, { fileName: I, lineNumber: 130, columnNumber: 15 }, this), (0, E.jsxDEV)(Ee, { className: `w-4 h-4` }, void 0, false, { fileName: I, lineNumber: 131, columnNumber: 15 }, this)] }, void 0, true, { fileName: I, lineNumber: 124, columnNumber: 13 }, this)] }, void 0, true, { fileName: I, lineNumber: 116, columnNumber: 11 }, this)] }, void 0, true, { fileName: I, lineNumber: 26, columnNumber: 9 }, this), (0, E.jsxDEV)(`div`, { className: `lg:col-span-7`, children: (0, E.jsxDEV)(Qe, { branch: n2, lang: e2, heightClass: `h-[440px]` }, void 0, false, { fileName: I, lineNumber: 137, columnNumber: 11 }, this) }, void 0, false, { fileName: I, lineNumber: 136, columnNumber: 9 }, this)] }, void 0, true, { fileName: I, lineNumber: 25, columnNumber: 7 }, this)] }, void 0, true, { fileName: I, lineNumber: 17, columnNumber: 5 }, this);
  }
  var ct = `/app/applet/src/App.tsx`;
  var lt = `pizza_burger_cart_v1`;
  var ut = `pizza_burger_lang_v1`;
  function dt() {
    let [e2, t2] = (0, _.useState)(() => {
      try {
        return localStorage.getItem(ut) === `ar` ? `ar` : `en`;
      } catch {
        return `en`;
      }
    }), [n2, r2] = (0, _.useState)(`home`), [i2, a2] = (0, _.useState)(`all`), [o2, s2] = (0, _.useState)(fe[0].id), [c2, l2] = (0, _.useState)(false), [u2, d2] = (0, _.useState)(false), [f2, p2] = (0, _.useState)(() => {
      try {
        let e3 = localStorage.getItem(lt);
        return e3 ? JSON.parse(e3) : [];
      } catch {
        return [];
      }
    });
    (0, _.useEffect)(() => {
      document.documentElement.lang = e2, document.documentElement.dir = e2 === `ar` ? `rtl` : `ltr`;
      try {
        localStorage.setItem(ut, e2);
      } catch {
      }
    }, [e2]), (0, _.useEffect)(() => {
      try {
        localStorage.setItem(lt, JSON.stringify(f2));
      } catch {
      }
    }, [f2]), (0, _.useEffect)(() => {
      let e3 = () => d2(true);
      return window.addEventListener(`gmp-quota-exceeded`, e3), () => window.removeEventListener(`gmp-quota-exceeded`, e3);
    }, []);
    let m2 = (e3) => {
      r2(e3), window.scrollTo({ top: 0, behavior: `smooth` });
    }, h2 = (e3) => {
      s2(e3), m2(`product`);
    }, g2 = (e3) => {
      let t3 = e3.notes.trim(), n3 = [...e3.selectedExtraIds].sort().join(`,`);
      p2((r3) => {
        let i3 = r3.findIndex((r4) => r4.productId === e3.productId && r4.selectedOptionId === e3.selectedOptionId && [...r4.selectedExtraIds].sort().join(`,`) === n3 && r4.notes.trim() === t3);
        if (i3 >= 0) return r3.map((t4, n4) => n4 === i3 ? { ...t4, quantity: t4.quantity + e3.quantity } : t4);
        let a3 = { cartItemId: `${e3.productId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, productId: e3.productId, quantity: e3.quantity, selectedOptionId: e3.selectedOptionId, selectedExtraIds: e3.selectedExtraIds, notes: t3 };
        return [...r3, a3];
      });
    }, v2 = (e3) => {
      let t3 = fe.find((t4) => t4.id === e3);
      g2({ productId: e3, quantity: 1, selectedOptionId: t3?.options[0]?.id, selectedExtraIds: [], notes: `` }), l2(true);
    }, b2 = (e3, t3) => {
      p2((n3) => n3.map((n4) => n4.cartItemId === e3 ? { ...n4, quantity: n4.quantity + t3 } : n4).filter((e4) => e4.quantity > 0));
    }, ee2 = (e3) => {
      p2((t3) => t3.filter((t4) => t4.cartItemId !== e3));
    }, te2 = () => {
      p2([]);
    }, ne2 = f2.reduce((e3, t3) => e3 + t3.quantity, 0), re2 = fe.find((e3) => e3.id === o2) ?? fe[0], x2 = y.find((e3) => e3.id === re2.categoryId);
    return (0, E.jsxDEV)(`div`, { className: `min-h-screen flex flex-col bg-[#09090B] text-zinc-100`, children: [u2 && (0, E.jsxDEV)(`div`, { className: `bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm`, children: (0, E.jsxDEV)(`span`, { children: [`Google Maps Platform quota reached. If you are the app owner, visit`, ` `, (0, E.jsxDEV)(`a`, { href: `https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors`, target: `_blank`, rel: `noopener noreferrer`, className: `underline font-semibold text-amber-950 hover:text-amber-800`, children: `maps developer site` }, void 0, false, { fileName: ct, lineNumber: 172, columnNumber: 13 }, this), ` `, `for instructions to update your account.`] }, void 0, true, { fileName: ct, lineNumber: 170, columnNumber: 11 }, this) }, void 0, false, { fileName: ct, lineNumber: 169, columnNumber: 9 }, this), (0, E.jsxDEV)(Ue, { lang: e2, currentPage: n2, cartCount: ne2, onNavigate: m2, onToggleLang: () => t2((e3) => e3 === `en` ? `ar` : `en`), onOpenCart: () => l2(true) }, void 0, false, { fileName: ct, lineNumber: 185, columnNumber: 7 }, this), (0, E.jsxDEV)(`main`, { className: `flex-1`, children: [n2 === `home` && (0, E.jsxDEV)($e, { lang: e2, categories: y, menuItems: fe, onNavigate: m2, onSelectCategory: a2, onSelectProduct: h2, onQuickAdd: v2 }, void 0, false, { fileName: ct, lineNumber: 196, columnNumber: 11 }, this), n2 === `menu` && (0, E.jsxDEV)(et, { lang: e2, categories: y, menuItems: fe, activeCategory: i2, onChangeCategory: a2, onSelectProduct: h2, onQuickAdd: v2 }, void 0, false, { fileName: ct, lineNumber: 208, columnNumber: 11 }, this), n2 === `product` && (0, E.jsxDEV)(tt, { lang: e2, product: re2, category: x2, onBack: () => m2(`menu`), onAddToCart: (e3) => {
      g2(e3), l2(true);
    } }, void 0, false, { fileName: ct, lineNumber: 220, columnNumber: 11 }, this), n2 === `cart` && (0, E.jsxDEV)(nt, { lang: e2, items: f2, menuItems: fe, onUpdateQty: b2, onRemoveItem: ee2, onClearCart: te2, onNavigate: m2 }, void 0, false, { fileName: ct, lineNumber: 233, columnNumber: 11 }, this), n2 === `checkout` && (0, E.jsxDEV)(rt, { lang: e2, items: f2, menuItems: fe, branches: pe, onNavigate: m2 }, void 0, false, { fileName: ct, lineNumber: 245, columnNumber: 11 }, this), n2 === `branches` && (0, E.jsxDEV)(it, { lang: e2, branches: pe }, void 0, false, { fileName: ct, lineNumber: 255, columnNumber: 11 }, this), n2 === `about` && (0, E.jsxDEV)(ot, { lang: e2, onNavigate: m2 }, void 0, false, { fileName: ct, lineNumber: 259, columnNumber: 11 }, this), n2 === `contact` && (0, E.jsxDEV)(st, { lang: e2 }, void 0, false, { fileName: ct, lineNumber: 262, columnNumber: 39 }, this)] }, void 0, true, { fileName: ct, lineNumber: 194, columnNumber: 7 }, this), (0, E.jsxDEV)(Ge, { lang: e2, onNavigate: m2 }, void 0, false, { fileName: ct, lineNumber: 265, columnNumber: 7 }, this), (0, E.jsxDEV)(Xe, { isOpen: c2, lang: e2, items: f2, menuItems: fe, onClose: () => l2(false), onUpdateQty: b2, onRemoveItem: ee2, onNavigate: m2 }, void 0, false, { fileName: ct, lineNumber: 267, columnNumber: 7 }, this)] }, void 0, true, { fileName: ct, lineNumber: 167, columnNumber: 5 }, this);
  }
  var ft = `/app/applet/src/main.tsx`;
  window.gm_authFailure = () => {
    window.dispatchEvent(new CustomEvent(`gmp-quota-exceeded`));
  };
  var pt = console.error;
  console.error = (...e2) => {
    pt.apply(console, e2);
    let t2 = e2.map((e3) => String(e3)).join(` `);
    (t2.includes(`OverQuotaMapError`) || t2.includes(`QuotaExceededError`)) && window.dispatchEvent(new CustomEvent(`gmp-quota-exceeded`));
  }, (0, v.createRoot)(document.getElementById(`root`)).render((0, E.jsxDEV)(dt, {}, void 0, false, { fileName: ft, lineNumber: 19, columnNumber: 53 }, void 0));
})();
