function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var Q = Object.create;
var I = Object.defineProperty;
var j = Object.getOwnPropertyDescriptor;
var B = Object.getOwnPropertyNames;
var V = Object.getPrototypeOf,
  _ = Object.prototype.hasOwnProperty;
var H = function H(e, t, a, r) {
  if (t && _typeof(t) == "object" || typeof t == "function") {
    var _iterator = _createForOfIteratorHelper(B(t)),
      _step;
    try {
      var _loop = function _loop() {
        var n = _step.value;
        !_.call(e, n) && n !== a && I(e, n, {
          get: function get() {
            return t[n];
          },
          enumerable: !(r = j(t, n)) || r.enumerable
        });
      };
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        _loop();
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
  }
  return e;
};
var g = function g(e, t, a) {
  return a = e != null ? Q(V(e)) : {}, H(t || !e || !e.__esModule ? I(a, "default", {
    value: e,
    enumerable: !0
  }) : a, e);
};
var y = g(require("axios"));
var q = ["LQ", "PQ", "HQ", "SQ", "ZQ24", "ZQ32", "Z3D", "3D60"],
  d = encodeURI,
  v = {
    LQ: d("\u5168\u66F2\u8BD5\u542C/Mp3_64_22_16"),
    PQ: d("\u6807\u6E05\u9AD8\u6E05/MP3_128_16_Stero"),
    HQ: d("\u6807\u6E05\u9AD8\u6E05/MP3_320_16_Stero"),
    SQ: d("\u6B4C\u66F2\u4E0B\u8F7D/flac"),
    ZQ24: d("\u6B4C\u66F2\u4E0B\u8F7D/flac_24bit"),
    ZQ32: d("\u6B4C\u66F2\u4E0B\u8F7D/wav_32bit"),
    Z3D: d("\u6B4C\u66F2\u4E0B\u8F7D/wav_3d"),
    "3D60": d("\u6B4C\u66F2\u4E0B\u8F7D/wav_3d_60s")
  },
  k = Object.entries(v),
  b = {
    LQ: ".mp3",
    PQ: ".mp3",
    HQ: ".mp3",
    SQ: ".flac",
    ZQ24: ".flac",
    ZQ32: ".wav",
    Z3D: ".wav",
    "3D60": ".wav"
  };
function f(e) {
  return q.includes(e);
}
function J(e) {
  var t = "";
  if (!t) for (var a = 0; a < k.length; a++) {
    var _k$a = _slicedToArray(k[a], 2),
      r = _k$a[0],
      n = _k$a[1];
    if (e.includes(n)) {
      t = r;
      break;
    }
  }
  return t;
}
function T(e, t, a) {
  var r = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !0;
  var n = f(a) ? a : J(e);
  return r && (e = e.split("?")[0]), !f(t) || !f(n) ? e : e.replace(v[n], v[t]).replace(b[n], b[t]);
}
var S = g(require("axios"), 1);
var z = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(e, t) {
      var a, r, n, s;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            a = ((t == null ? void 0 : t.method) || "GET").toUpperCase(), r = t == null ? void 0 : t.headers, n = {};
            r && (r instanceof Headers ? r.forEach(function (c, o) {
              n[o] = c;
            }) : Array.isArray(r) ? r.forEach(function (_ref2) {
              var _ref3 = _slicedToArray(_ref2, 2),
                c = _ref3[0],
                o = _ref3[1];
              n[c] = o;
            }) : n = r);
            s = {
              url: e,
              method: a,
              headers: n,
              params: t == null ? void 0 : t.params,
              maxRedirects: t == null ? void 0 : t.maxRedirects,
              data: t == null ? void 0 : t.body
            };
            t != null && t.signal && (s.signal = t.signal);
            _context.n = 1;
            return (0, S.default)(s);
          case 1:
            return _context.a(2, _context.v);
        }
      }, _callee);
    }));
    return function z(_x, _x2) {
      return _ref.apply(this, arguments);
    };
  }(),
  p = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(e, t) {
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return z(e, t);
          case 1:
            return _context2.a(2, _context2.v.data);
        }
      }, _callee2);
    }));
    return function p(_x3, _x4) {
      return _ref4.apply(this, arguments);
    };
  }();
var X = g(require("axios"), 1),
  L = g(require("axios"), 1),
  h = g(require("axios"), 1),
  te = g(require("axios"), 1);
var $ = /*#__PURE__*/function () {
  var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(e) {
    var t,
      a,
      _args3 = arguments;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          t = _args3.length > 1 && _args3[1] !== undefined ? _args3[1] : 1;
          a = _args3.length > 2 && _args3[2] !== undefined ? _args3[2] : 0;
          _context3.n = 1;
          return p("https://app.c.nf.migu.cn/bmw/search/music-list/v1.0?pageNo=".concat(t, "&text=").concat(e, "&typeOrder=").concat(a));
        case 1:
          return _context3.a(2, _context3.v);
      }
    }, _callee3);
  }));
  return function $(_x5) {
    return _ref5.apply(this, arguments);
  };
}();
var U = /*#__PURE__*/function () {
  var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(e) {
    var t,
      a,
      _args4 = arguments;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          t = _args4.length > 1 && _args4[1] !== undefined ? _args4[1] : 1;
          a = _args4.length > 2 && _args4[2] !== undefined ? _args4[2] : 20;
          _context4.n = 1;
          return p("https://app.c.nf.migu.cn/MIGUM3.0/resource/playlist/song/v2.0?pageNo=".concat(t, "&pageSize=").concat(a, "&playlistId=").concat(e));
        case 1:
          return _context4.a(2, _context4.v);
      }
    }, _callee4);
  }));
  return function U(_x6) {
    return _ref6.apply(this, arguments);
  };
}();
var M = /*#__PURE__*/function () {
    var _ref7 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(e) {
      var t,
        r,
        n,
        a,
        _args5 = arguments;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            t = _args5.length > 1 && _args5[1] !== undefined ? _args5[1] : 1;
            _context5.n = 1;
            return p("http://app.c.nf.migu.cn/bmw/singer/album/v1.0?singerId=".concat(e, "&pageNo=").concat(t));
          case 1:
            a = _context5.v;
            return _context5.a(2, ((n = (r = a == null ? void 0 : a.data) == null ? void 0 : r.header) != null && n.nextPageUrl ? a.data.header.hasNext = !0 : a.data.header.hasNext = !1, a));
        }
      }, _callee5);
    }));
    return function M(_x7) {
      return _ref7.apply(this, arguments);
    };
  }(),
  P = /*#__PURE__*/function () {
    var _ref8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            _context6.n = 1;
            return p("https://app.c.nf.migu.cn/pc/bmw/rank/rank-index/v1.0");
          case 1:
            return _context6.a(2, _context6.v);
        }
      }, _callee6);
    }));
    return function P() {
      return _ref8.apply(this, arguments);
    };
  }(),
  N = /*#__PURE__*/function () {
    var _ref9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(e) {
      var t,
        _args7 = arguments;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            t = _args7.length > 1 && _args7[1] !== undefined ? _args7[1] : 1;
            _context7.n = 1;
            return p("http://app.c.nf.migu.cn/bmw/rank/rank-info/v1.0?pageNo=".concat(t, "&rankId=").concat(e));
          case 1:
            return _context7.a(2, _context7.v);
        }
      }, _callee7);
    }));
    return function N(_x8) {
      return _ref9.apply(this, arguments);
    };
  }();
var C = /*#__PURE__*/function () {
  var _ref0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(e) {
    var t,
      a,
      r,
      _args8 = arguments;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          t = _args8.length > 1 && _args8[1] !== undefined ? _args8[1] : 2;
          a = _args8.length > 2 && _args8[2] !== undefined ? _args8[2] : 20;
          r = _args8.length > 3 && _args8[3] !== undefined ? _args8[3] : 0;
          _context8.n = 1;
          return p("https://u.musicapp.migu.cn/MIGUM3.0/user/comment/stack/v1.0?resourceId=".concat(e, "&resourceType=").concat(t, "&pageSize=").concat(a, "&hotCommentStart=").concat(r, "&platformType=1&commentId=0&queryType=1"));
        case 1:
          return _context8.a(2, _context8.v);
      }
    }, _callee8);
  }));
  return function C(_x9) {
    return _ref0.apply(this, arguments);
  };
}();
var E = /*#__PURE__*/function () {
    var _ref1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(e, t) {
      var a,
        c,
        r,
        n,
        s,
        _args9 = arguments;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.n) {
          case 0:
            a = _args9.length > 2 && _args9[2] !== undefined ? _args9[2] : "PQ";
            r = {
              birth: "h5page",
              channel: "014X031",
              Referer: "https://y.migu.cn/",
              "location-data": "30.6698676660,104.1229614820",
              "location-info": ""
            };
            _context9.n = 1;
            return L.default.get("https://c.musicapp.migu.cn/strategy/listen-url/h5/v2.4?contentId=".concat(e, "&copyrightId=").concat(t, "&resourceType=2&netType=01&toneFlag=PQ&scene=&lowerQualityContentId=").concat(e), {
              headers: r,
              responseType: "arraybuffer"
            });
          case 1:
            n = _context9.v;
            _context9.n = 2;
            return ee(n.data);
          case 2:
            s = _context9.v;
            return _context9.a(2, ((c = s == null ? void 0 : s.data) == null ? void 0 : c.url) === "" ? {
              success: !1,
              error: "URL \u4E3A\u7A7A"
            } : (s.data.oriUrl = s.data.url || "", s.data.url = T(s.data.url || "", a, "PQ", !0), s));
        }
      }, _callee9);
    }));
    return function E(_x0, _x1) {
      return _ref1.apply(this, arguments);
    };
  }(),
  Z = ["Jk8qzuePiJ1qE3mDYhLQ3T73DtDoAhLP"];
function W(e) {
  return new TextEncoder().encode(e);
}
function Y(e) {
  var t = [];
  var _iterator2 = _createForOfIteratorHelper(e),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var a = _step2.value;
      a < 16 ? t.push(String.fromCharCode(a)) : (t.push("%"), t.push(a.toString(16)));
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return decodeURIComponent(t.join(""));
}
function K(e, t) {
  if (t.length == 0) return null;
  var a = e.length;
  if (a < 4 || e[0] != 171 || e[1] != 205 || e[2] != 1) return null;
  for (var r = e[3], n = W(t), s = n.length, c = new Uint8Array(a - 4), o = 0, i = 4; i < a; i++, o++) c[o] = e[i] + r - n[o % s];
  return c;
}
var ee = function ee(e) {
  var t = K(new Uint8Array(e), Z[0]),
    a = Y(t);
  return JSON.parse(a);
};
var x = /*#__PURE__*/function () {
  var _ref10 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(e) {
    var t,
      _args0 = arguments;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.n) {
        case 0:
          t = _args0.length > 1 && _args0[1] !== undefined ? _args0[1] : 1;
          _context0.n = 1;
          return p("http://app.c.nf.migu.cn/bmw/search/lrc/v1.0?pageNo=".concat(t, "&text=").concat(e));
        case 1:
          return _context0.a(2, _context0.v);
      }
    }, _callee0);
  }));
  return function x(_x10) {
    return _ref10.apply(this, arguments);
  };
}();
var R = /*#__PURE__*/function () {
  var _ref11 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(e) {
    var t,
      a,
      r,
      n,
      s,
      c,
      o,
      i,
      u,
      m,
      _m,
      _args1 = arguments;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.n) {
        case 0:
          t = _args1.length > 1 && _args1[1] !== undefined ? _args1[1] : "lrc";
          if (!(e === "")) {
            _context1.n = 1;
            break;
          }
          return _context1.a(2, {
            error: "contentId is empty!",
            success: !1
          });
        case 1:
          a = t.split(",");
          if (!(a.length === 0)) {
            _context1.n = 2;
            break;
          }
          return _context1.a(2, {
            error: "types is empty!",
            success: !1
          });
        case 2:
          _context1.n = 3;
          return h.default.get("https://app.u.nf.migu.cn/MIGUM2.0/v1.0/content/resourceinfo.do?resourceId=".concat(e, "&resourceType=2"));
        case 3:
          r = _context1.v;
          n = r.data.code.toString() || "";
          s = r.data.resource[0] || {};
          if (!(n !== "000000")) {
            _context1.n = 4;
            break;
          }
          return _context1.a(2, {
            success: !1,
            status: r.status,
            error: r.data.info || r.data
          });
        case 4:
          if (!(s.length === 0)) {
            _context1.n = 5;
            break;
          }
          return _context1.a(2, {
            error: "data.length = 0 !",
            success: !1,
            data: s
          });
        case 5:
          if (!(a.includes("lrc") && (o = s.lrcUrl || "", o !== ""))) {
            _context1.n = 7;
            break;
          }
          _context1.n = 6;
          return h.default.get(o);
        case 6:
          m = _context1.v;
          m.status === 200 && (c = m.data || "");
        case 7:
          if (!(a.includes("trc") && (u = s.trcUrl || "", u !== ""))) {
            _context1.n = 9;
            break;
          }
          _context1.n = 8;
          return h.default.get(u);
        case 8:
          _m = _context1.v;
          _m.status === 200 && (i = _m.data || "");
        case 9:
          return _context1.a(2, {
            success: !0,
            lrc: c,
            lrcUrl: o,
            trc: i,
            trcUrl: u
          });
      }
    }, _callee1);
  }));
  return function R(_x11) {
    return _ref11.apply(this, arguments);
  };
}();
var D = /*#__PURE__*/function () {
  var _ref12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(e) {
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.n) {
        case 0:
          e = encodeURIComponent(e);
          _context10.n = 1;
          return p("http://c.musicapp.migu.cn/v1.0/content/get-import-songList?url=".concat(e));
        case 1:
          return _context10.a(2, _context10.v);
      }
    }, _callee10);
  }));
  return function D(_x12) {
    return _ref12.apply(this, arguments);
  };
}();
var A = /*#__PURE__*/function () {
  var _ref13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(e, t) {
    var r, n, s, c, o, a;
    return _regenerator().w(function (_context11) {
      while (1) switch (_context11.n) {
        case 0:
          _context11.n = 1;
          return p("http://app.c.nf.migu.cn/MIGUM3.0/v1.0/template/musiclistplaza-listbytag?templateVersion=1&tagId=".concat(e, "&pageNumber=").concat(t));
        case 1:
          a = _context11.v;
          return _context11.a(2, (a.data.contentItemList = ((s = (n = (r = a == null ? void 0 : a.data) == null ? void 0 : r.contentItemList) == null ? void 0 : n.itemList) == null ? void 0 : s.reduce(function (i, u) {
            return !u.actionUrl || !u.actionUrl.includes("song-list-info") || (u.playlistId = u.actionUrl.split("id=")[1].split("&")[0] || "", i.push(u)), i;
          }, [])) || [], a.data.hasNext = a.data.contentItemList.length < 30 ? !1 : ((c = a == null ? void 0 : a.data) == null ? void 0 : c.nextPageUrl) !== void 0 && ((o = a == null ? void 0 : a.data) == null ? void 0 : o.nextPageUrl) !== "", a));
      }
    }, _callee11);
  }));
  return function A(_x13, _x14) {
    return _ref13.apply(this, arguments);
  };
}();
var w = /*#__PURE__*/function () {
    var _ref14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
      var e,
        t,
        a,
        _args12 = arguments;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.n) {
          case 0:
            e = _args12.length > 0 && _args12[0] !== undefined ? _args12[0] : !0;
            _context12.n = 1;
            return p("https://app.c.nf.migu.cn/pc/bmw/playlist-square/tab/v1.0");
          case 1:
            t = _context12.v;
            if (e) {
              _context12.n = 2;
              break;
            }
            return _context12.a(2, t);
          case 2:
            _context12.n = 3;
            return p("https://app.c.nf.migu.cn/pc/v1.0/template/musiclistplaza-taglist/release");
          case 3:
            a = _context12.v;
            return _context12.a(2, (t.data.moreTag = a.data.map(function (r) {
              var c;
              var n = (c = r == null ? void 0 : r.header) == null ? void 0 : c.title,
                s = r == null ? void 0 : r.content.map(function (o) {
                  return {
                    tagName: o.texts[0],
                    tagId: o.texts[1]
                  };
                });
              return {
                title: n,
                tagList: s
              };
            }), t));
        }
      }, _callee12);
    }));
    return function w() {
      return _ref14.apply(this, arguments);
    };
  }(),
  O = /*#__PURE__*/function () {
    var _ref15 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(e) {
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.n) {
          case 0:
            e = e.replace(/,/g, "|");
            _context13.n = 1;
            return p("https://app.c.nf.migu.cn/resource/song/by-contentids/v2.0?contentId=".concat(e));
          case 1:
            return _context13.a(2, _context13.v);
        }
      }, _callee13);
    }));
    return function O(_x15) {
      return _ref15.apply(this, arguments);
    };
  }();
var F = /*#__PURE__*/function () {
  var _ref16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(e) {
    return _regenerator().w(function (_context14) {
      while (1) switch (_context14.n) {
        case 0:
          _context14.n = 1;
          return p("https://app.c.nf.migu.cn/MIGUM3.0/resource/dalbum/song/v2.0?dAlbumId=".concat(e));
        case 1:
          return _context14.a(2, _context14.v);
      }
    }, _callee14);
  }));
  return function F(_x16) {
    return _ref16.apply(this, arguments);
  };
}();
function ae(_x17, _x18) {
  return _ae.apply(this, arguments);
}
function _ae() {
  _ae = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(e, t) {
    var r, n;
    return _regenerator().w(function (_context18) {
      while (1) switch (_context18.n) {
        case 0:
          _context18.n = 1;
          return y.default.get("http://app.c.nf.migu.cn/bmw/search/song/v1.0?pageNo=".concat(t, "&text=").concat(e));
        case 1:
          r = _context18.v.data.data;
          n = r.hasNext;
          return _context18.a(2, {
            data: r.items.map(function (o) {
              var i = o.song,
                u = i.singerList.map(function (m) {
                  return m.name;
                });
              return i.artistNames = u.join("/"), l(i);
            }),
            isEnd: !n
          });
      }
    }, _callee18);
  }));
  return _ae.apply(this, arguments);
}
function l(e) {
  return {
    id: e.contentId,
    title: e.songName,
    artist: e.artistNames,
    album: e.album,
    duration: e.duration,
    artwork: "https://d.musicapp.migu.cn" + e.img3,
    albumId: e.albumId,
    lrc: e.lrcUrl,
    singerList: e.singerList,
    resourceType: String(e.resourceType),
    mvId: e.mvId,
    ringToneId: e.ringToneId,
    ringCopyrightId: e.ringCopyrightId,
    copyrightId: e.copyrightId,
    playNumDesc: e.playNumDesc
  };
}
function ne(_x19, _x20) {
  return _ne.apply(this, arguments);
}
function _ne() {
  _ne = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(e, t) {
    var a;
    return _regenerator().w(function (_context19) {
      while (1) switch (_context19.n) {
        case 0:
          _context19.n = 1;
          return $(e, t);
        case 1:
          a = _context19.v;
          return _context19.a(2, {
            data: a.data.items.map(function (n) {
              var s = n.musicList;
              return {
                id: s.musicListId,
                artist: s.ownerName,
                title: s.title,
                artwork: s.originalImgUrl
              };
            }),
            isEnd: !a.data.hasNext
          });
      }
    }, _callee19);
  }));
  return _ne.apply(this, arguments);
}
function re(_x21, _x22) {
  return _re.apply(this, arguments);
}
function _re() {
  _re = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(e, t) {
    var a;
    return _regenerator().w(function (_context20) {
      while (1) switch (_context20.n) {
        case 0:
          _context20.n = 1;
          return x(e, t);
        case 1:
          a = _context20.v;
          return _context20.a(2, {
            data: a.data.items.map(function (n) {
              var s = n.song,
                c = s.singerList.map(function (o) {
                  return o.name;
                });
              return s.artistNames = c.join("/"), l(s);
            }),
            isEnd: !a.data.hasNext
          });
      }
    }, _callee20);
  }));
  return _re.apply(this, arguments);
}
function se(_x23, _x24) {
  return _se.apply(this, arguments);
}
function _se() {
  _se = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(e, t) {
    var r, n;
    return _regenerator().w(function (_context21) {
      while (1) switch (_context21.n) {
        case 0:
          _context21.n = 1;
          return y.default.get("http://app.c.nf.migu.cn/bmw/search/album/v1.0?pageNo=".concat(t, "&text=").concat(e));
        case 1:
          r = _context21.v.data.data;
          n = r.hasNext;
          return _context21.a(2, {
            data: r.items.map(function (o) {
              var i = Object.keys(o)[0];
              if (i === "album") {
                var u = o.album;
                return ce(u);
              } else if (i === "dalbum") {
                var _u = o.dalbum;
                return {
                  id: _u.contentId,
                  title: _u.title,
                  artist: _u.singer,
                  artistId: _u.singerId,
                  artwork: _u.imgItems[0].img,
                  date: _u.publishDate,
                  resourceType: String(_u.resourceType),
                  totalCount: _u.totalCount
                };
              }
            }),
            isEnd: !n
          });
      }
    }, _callee21);
  }));
  return _se.apply(this, arguments);
}
function ce(e) {
  return {
    id: e.albumId,
    title: e.title,
    artist: e.singer,
    artistId: e.singerId,
    artwork: e.imgItems[0].img,
    date: e.publishDate,
    resourceType: String(e.resourceType),
    totalCount: e.totalCount
  };
}
function oe(_x25, _x26) {
  return _oe.apply(this, arguments);
}
function _oe() {
  _oe = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(e, t) {
    var r, n;
    return _regenerator().w(function (_context22) {
      while (1) switch (_context22.n) {
        case 0:
          _context22.n = 1;
          return y.default.get("http://app.c.nf.migu.cn/bmw/search/singer/v2.0?pageNo=".concat(t, "&text=").concat(e));
        case 1:
          r = _context22.v.data.data;
          n = r.hasNext;
          return _context22.a(2, {
            data: r.items.map(function (o) {
              var i = o.singer;
              return ie(i);
            }),
            isEnd: !n
          });
      }
    }, _callee22);
  }));
  return _oe.apply(this, arguments);
}
function ie(e) {
  return {
    id: e.singerId,
    name: e.singer,
    fans: e.followNums,
    description: e.summary,
    avatar: e.imgs[0].img,
    worksNum: e.songNum,
    mvNum: e.mvNum,
    albumNum: e.albumNum,
    vrbtNum: e.vrbtNum,
    latestContentId: e.latestContentId,
    columnId: e.columnId,
    videoUserId: e.videoUserId,
    resourceType: e.resourceType
  };
}
function ue(_x27, _x28) {
  return _ue.apply(this, arguments);
}
function _ue() {
  _ue = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(e, t) {
    var a, r, n, _t8;
    return _regenerator().w(function (_context23) {
      while (1) switch (_context23.n) {
        case 0:
          a = "";
          _t8 = t;
          _context23.n = _t8 === "standard" ? 1 : _t8 === "low" ? 1 : _t8 === "high" ? 2 : _t8 === "super" ? 3 : 4;
          break;
        case 1:
          a = "PQ";
          return _context23.a(3, 5);
        case 2:
          a = "HQ";
          return _context23.a(3, 5);
        case 3:
          a = "SQ";
          return _context23.a(3, 5);
        case 4:
          a = "PQ";
          return _context23.a(3, 5);
        case 5:
          _context23.n = 6;
          return E(e.id, e.copyrightId || "", a);
        case 6:
          r = _context23.v;
          n = (r == null ? void 0 : r.data) || {};
          return _context23.a(2, {
            url: (n == null ? void 0 : n.url) || ""
          });
      }
    }, _callee23);
  }));
  return _ue.apply(this, arguments);
}
function pe(_x29, _x30) {
  return _pe.apply(this, arguments);
}
function _pe() {
  _pe = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24(e, t) {
    var s, a;
    return _regenerator().w(function (_context24) {
      while (1) switch (_context24.n) {
        case 0:
          _context24.n = 1;
          return y.default.get("http://app.c.nf.migu.cn/MIGUM3.0/resource/album/song/v2.0?albumId=".concat(e.id, "&pageNo=").concat(t || 1));
        case 1:
          a = _context24.v.data;
          return _context24.a(2, {
            isEnd: !0,
            musicList: (((s = a == null ? void 0 : a.data) == null ? void 0 : s.songList) || []).map(function (c) {
              var o = c;
              return o.artistNames = o.singerList.map(function (i) {
                return i.name;
              }).join("/"), me(o);
            })
          });
      }
    }, _callee24);
  }));
  return _pe.apply(this, arguments);
}
function me(e) {
  return {
    id: e.contentId,
    title: e.songName,
    artist: e.artistNames,
    album: e.album,
    duration: e.duration,
    artwork: e.img3,
    albumId: e.albumId,
    lrc: e.lrcUrl,
    singerList: e.singerList,
    resourceType: String(e.resourceType),
    copyrightId: e.copyrightId
  };
}
function de(_x31, _x32) {
  return _de.apply(this, arguments);
}
function _de() {
  _de = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25(e, t) {
    var s, c, o, i, a, r, _iterator3, _step3, u, n, _t9;
    return _regenerator().w(function (_context25) {
      while (1) switch (_context25.p = _context25.n) {
        case 0:
          _context25.n = 1;
          return y.default.get("http://app.c.nf.migu.cn/bmw/singer/song/v1.0?pageNo=".concat(t || 1, "&singerId=").concat(e.id, "&type=1"));
        case 1:
          a = _context25.v.data;
          r = ((o = (c = (s = a == null ? void 0 : a.data) == null ? void 0 : s.contents) == null ? void 0 : c[0]) == null ? void 0 : o.contents) || [];
          _iterator3 = _createForOfIteratorHelper((i = a == null ? void 0 : a.data) == null ? void 0 : i.contents);
          _context25.p = 2;
          _iterator3.s();
        case 3:
          if ((_step3 = _iterator3.n()).done) {
            _context25.n = 5;
            break;
          }
          u = _step3.value;
          if (!((u == null ? void 0 : u.view) === "ZJ-Singer-Song-Scroll")) {
            _context25.n = 4;
            break;
          }
          r = u.contents;
          return _context25.a(3, 5);
        case 4:
          _context25.n = 3;
          break;
        case 5:
          _context25.n = 7;
          break;
        case 6:
          _context25.p = 6;
          _t9 = _context25.v;
          _iterator3.e(_t9);
        case 7:
          _context25.p = 7;
          _iterator3.f();
          return _context25.f(7);
        case 8:
          if (r) {
            _context25.n = 9;
            break;
          }
          return _context25.a(2, {
            isEnd: !0,
            musicList: []
          });
        case 9:
          n = r.map(function (u) {
            var m = u.songItem;
            return m.artistNames = m.singerList.map(function (G) {
              return G.name;
            }).join("/"), l(m);
          });
          return _context25.a(2, {
            isEnd: n.length < 20,
            data: n
          });
      }
    }, _callee25, null, [[2, 6, 7, 8]]);
  }));
  return _de.apply(this, arguments);
}
function le(_x33, _x34) {
  return _le.apply(this, arguments);
}
function _le() {
  _le = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26(e, t) {
    var n, s, a, r;
    return _regenerator().w(function (_context26) {
      while (1) switch (_context26.n) {
        case 0:
          _context26.n = 1;
          return M(e.id, t || 1);
        case 1:
          a = _context26.v;
          r = ((n = a == null ? void 0 : a.data) == null ? void 0 : n.contents) || [];
          return _context26.a(2, r.length === 0 ? {
            isEnd: !0,
            data: []
          } : {
            isEnd: !((s = a == null ? void 0 : a.data.header) != null && s.hasNext),
            data: r.map(function (c) {
              return {
                id: c.resId,
                title: c.txt,
                artist: c.txt2,
                artwork: c.img,
                resourceType: c.resType === "1" ? "5" : "2003"
              };
            })
          });
      }
    }, _callee26);
  }));
  return _le.apply(this, arguments);
}
function ge(_x35, _x36) {
  return _ge.apply(this, arguments);
}
function _ge() {
  _ge = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(e, t) {
    var a;
    return _regenerator().w(function (_context27) {
      while (1) switch (_context27.n) {
        case 0:
          _context27.n = 1;
          return U(e.id, t || 1);
        case 1:
          a = _context27.v;
          if (!a) {
            _context27.n = 2;
            break;
          }
          return _context27.a(2, {
            isEnd: (a == null ? void 0 : a.data.totalCount) - 50 * t <= 0,
            musicList: (a == null ? void 0 : a.data.songList.map(function (r) {
              return l(r);
            })) || []
          });
        case 2:
          return _context27.a(2);
      }
    }, _callee27);
  }));
  return _ge.apply(this, arguments);
}
function ye(_x37) {
  return _ye.apply(this, arguments);
}
function _ye() {
  _ye = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28(e) {
    var t;
    return _regenerator().w(function (_context28) {
      while (1) switch (_context28.n) {
        case 0:
          _context28.n = 1;
          return R(e.id, "lrc,trc");
        case 1:
          t = _context28.v;
          if (!t.success) {
            _context28.n = 2;
            break;
          }
          return _context28.a(2, {
            rawLrc: (t == null ? void 0 : t.lrc) || "",
            translation: (t == null ? void 0 : t.trc) || void 0
          });
        case 2:
          return _context28.a(2);
      }
    }, _callee28);
  }));
  return _ye.apply(this, arguments);
}
function he() {
  return _he.apply(this, arguments);
}
function _he() {
  _he = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29() {
    return _regenerator().w(function (_context29) {
      while (1) switch (_context29.n) {
        case 0:
          _context29.n = 1;
          return P();
        case 1:
          return _context29.a(2, _context29.v.data.contents.map(function (t) {
            var a = t.style,
              r = t.contents.map(function (n) {
                return {
                  title: n.rankName,
                  id: n.rankId,
                  coverImg: n.imageUrl
                };
              });
            return {
              title: a,
              data: r
            };
          }));
      }
    }, _callee29);
  }));
  return _he.apply(this, arguments);
}
function fe(_x38) {
  return _fe.apply(this, arguments);
}
function _fe() {
  _fe = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30(e) {
    var t;
    return _regenerator().w(function (_context30) {
      while (1) switch (_context30.n) {
        case 0:
          _context30.n = 1;
          return N(e.id, e.page);
        case 1:
          t = _context30.v;
          return _context30.a(2, t ? {
            isEnd: !t.data.hasNextPage,
            musicList: t.data.contents.map(function (a) {
              var r = JSON.parse(a.songData);
              return r.artistNames = r.singerList.map(function (n) {
                return n.name;
              }).join("/"), r.img3 = r.img3.replace("https://d.musicapp.migu.cn", ""), l(r);
            }) || []
          } : {
            isEnd: !0,
            musicList: []
          });
      }
    }, _callee30);
  }));
  return _fe.apply(this, arguments);
}
function ve() {
  return _ve.apply(this, arguments);
}
function _ve() {
  _ve = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31() {
    var e, t, a;
    return _regenerator().w(function (_context31) {
      while (1) switch (_context31.n) {
        case 0:
          _context31.n = 1;
          return w(!0);
        case 1:
          e = _context31.v;
          t = e.data.contentItemList.map(function (r) {
            return {
              title: r.tagName,
              id: r.tagId
            };
          });
          a = e.data.moreTag.map(function (r) {
            var n = r.title,
              s = r.tagList.map(function (c) {
                return {
                  title: c.tagName,
                  id: c.tagId
                };
              });
            return {
              title: n,
              data: s
            };
          });
          return _context31.a(2, {
            pinned: t,
            data: a
          });
      }
    }, _callee31);
  }));
  return _ve.apply(this, arguments);
}
function we(_x39, _x40) {
  return _we.apply(this, arguments);
}
function _we() {
  _we = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32(e, t) {
    var a, n, r;
    return _regenerator().w(function (_context32) {
      while (1) switch (_context32.n) {
        case 0:
          if (e.id) {
            _context32.n = 2;
            break;
          }
          _context32.n = 1;
          return w(!1);
        case 1:
          n = _context32.v;
          a = n == null ? void 0 : n.data.contentItemList[0].tagId;
        case 2:
          _context32.n = 3;
          return A(e.id || a, t || 1);
        case 3:
          r = _context32.v;
          return _context32.a(2, r ? {
            isEnd: !r.data.hasNext,
            data: r.data.contentItemList.map(function (n) {
              return n.playDesc = n.playNum, n.playDesc.includes("\u4E07") ? n.playNum = Number(n.playDesc.split("\u4E07")[0]) * 1e4 : n.playDesc.includes("\u5343") ? n.playNum = Number(n.playDesc.split("\u5343")[0]) * 1e3 : n.playNum = Number(n.playDesc), {
                id: n.playlistId,
                title: n.title,
                artwork: n.imageUrl,
                playCount: n.playNum
              };
            }) || []
          } : {
            isEnd: !0,
            musicList: []
          });
      }
    }, _callee32);
  }));
  return _we.apply(this, arguments);
}
function Ie(_x41) {
  return _Ie.apply(this, arguments);
}
function _Ie() {
  _Ie = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33(e) {
    var t, a, r;
    return _regenerator().w(function (_context33) {
      while (1) switch (_context33.n) {
        case 0:
          if (!(!e.startsWith("http://") && !e.startsWith("https://"))) {
            _context33.n = 1;
            break;
          }
          return _context33.a(2, []);
        case 1:
          _context33.n = 2;
          return D(e);
        case 2:
          t = _context33.v;
          if (!(t.data.successCount === 0)) {
            _context33.n = 3;
            break;
          }
          return _context33.a(2, []);
        case 3:
          a = t.data.haveCopyrightSongs.map(function (n) {
            return n.contentId;
          }).join(",") || "";
          if (a) {
            _context33.n = 4;
            break;
          }
          return _context33.a(2, []);
        case 4:
          _context33.n = 5;
          return O(a);
        case 5:
          r = _context33.v;
          return _context33.a(2, r.data ? r.data.map(function (n) {
            return n.artistNames = n.singerList.map(function (s) {
              return s.name;
            }).join("/"), l(n);
          }) : []);
      }
    }, _callee33);
  }));
  return _Ie.apply(this, arguments);
}
function ke(_x42) {
  return _ke.apply(this, arguments);
}
function _ke() {
  _ke = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34(e) {
    var r, n, s, t, a;
    return _regenerator().w(function (_context34) {
      while (1) switch (_context34.n) {
        case 0:
          a = function _a(c) {
            var o;
            return {
              id: c.commentId,
              nickName: c.user.nickName,
              avatar: c.user.middleIcon,
              comment: c.commentInfo,
              like: c.opNumItem.thumbNum,
              replies: ((o = c == null ? void 0 : c.replyComments) == null ? void 0 : o.map(function (i) {
                return {
                  id: i.replyId,
                  nickName: i.user.nickName,
                  avatar: i.user.middleIcon,
                  comment: i.replyInfo,
                  like: i.haveThumb
                };
              })) || []
            };
          };
          _context34.n = 1;
          return C(e.id, 2, 50);
        case 1:
          t = _context34.v;
          if (t.data.hotComments) {
            _context34.n = 2;
            break;
          }
          return _context34.a(2, {
            isEnd: !0,
            data: []
          });
        case 2:
          return _context34.a(2, {
            isEnd: !0,
            data: ((s = t.data.hotComments) == null ? void 0 : s.map(a).concat((n = (r = t == null ? void 0 : t.data) == null ? void 0 : r.comments) == null ? void 0 : n.map(a))) || []
          });
      }
    }, _callee34);
  }));
  return _ke.apply(this, arguments);
}
function be(_x43, _x44) {
  return _be.apply(this, arguments);
}
function _be() {
  _be = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee35(e, t) {
    var r, a;
    return _regenerator().w(function (_context35) {
      while (1) switch (_context35.n) {
        case 0:
          _context35.n = 1;
          return F(e.id);
        case 1:
          a = _context35.v;
          return _context35.a(2, {
            isEnd: !0,
            musicList: ((r = a == null ? void 0 : a.data) == null ? void 0 : r.songList.map(function (n) {
              return n.artistNames = n.singerList.map(function (s) {
                return s.name;
              }).join("/"), l(n);
            })) || []
          });
      }
    }, _callee35);
  }));
  return _be.apply(this, arguments);
}
module.exports = {
  platform: "\u54AA\u5495",
  version: "0.2.4",
  author: "Domdkw",
  primaryKey: ["id", "singerId", "albumId", "copyrightId", "resourceType", "toneFlag", "totalCount"],
  cacheControl: "cache",
  srcUrl: "https://gitee.com/Domdkw/MusicFree-migu/raw/master/dist/migu-plugin.js",
  supportedSearchType: ["music", "album", "sheet", "artist", "lyric"],
  hints: {
    importMusicSheet: ["\u82E5\u53EA\u5BFC\u5165\u4E86\u90E8\u5206\u6B4C\u66F2\uFF0C\u4EE3\u8868\u54AA\u5495\u97F3\u4E50\u6CA1\u6709\u6B64\u6B4C\u66F2\u7684\u7248\u6743\uFF0C\u65E0\u6CD5\u64AD\u653E\u3002\u5176\u4ED6\u95EE\u9898\u8BF7\u54A8\u8BE2560952574"]
  },
  search: function search(e, t, a) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15() {
      var _t, _t2, _t3, _t4, _t5;
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.n) {
          case 0:
            e = encodeURIComponent(e);
            if (!(a === "music")) {
              _context15.n = 2;
              break;
            }
            _context15.n = 1;
            return ae(e, t);
          case 1:
            _t = _context15.v;
            _context15.n = 15;
            break;
          case 2:
            if (!(a === "album")) {
              _context15.n = 4;
              break;
            }
            _context15.n = 3;
            return se(e, t);
          case 3:
            _t2 = _context15.v;
            _context15.n = 14;
            break;
          case 4:
            if (!(a === "artist")) {
              _context15.n = 6;
              break;
            }
            _context15.n = 5;
            return oe(e, t);
          case 5:
            _t3 = _context15.v;
            _context15.n = 13;
            break;
          case 6:
            if (!(a === "sheet")) {
              _context15.n = 8;
              break;
            }
            _context15.n = 7;
            return ne(e, t);
          case 7:
            _t4 = _context15.v;
            _context15.n = 12;
            break;
          case 8:
            if (!(a === "lyric")) {
              _context15.n = 10;
              break;
            }
            _context15.n = 9;
            return re(e, t);
          case 9:
            _t5 = _context15.v;
            _context15.n = 11;
            break;
          case 10:
            _t5 = {
              data: [],
              isEnd: !0
            };
          case 11:
            _t4 = _t5;
          case 12:
            _t3 = _t4;
          case 13:
            _t2 = _t3;
          case 14:
            _t = _t2;
          case 15:
            return _context15.a(2, _t);
        }
      }, _callee15);
    }))();
  },
  getMediaSource: ue,
  getAlbumInfo: function getAlbumInfo(e, t) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16() {
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.n) {
          case 0:
            if (!(e.resourceType === "2003")) {
              _context16.n = 2;
              break;
            }
            _context16.n = 1;
            return pe(e, t);
          case 1:
            return _context16.a(2, _context16.v);
          case 2:
            if (!(e.resourceType === "5")) {
              _context16.n = 4;
              break;
            }
            _context16.n = 3;
            return be(e, t);
          case 3:
            return _context16.a(2, _context16.v);
          case 4:
            return _context16.a(2);
        }
      }, _callee16);
    }))();
  },
  getArtistWorks: function getArtistWorks(e, t, a) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17() {
      var _t6, _t7;
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.n) {
          case 0:
            if (!(a === "music")) {
              _context17.n = 2;
              break;
            }
            _context17.n = 1;
            return de(e, t);
          case 1:
            _t6 = _context17.v;
            _context17.n = 6;
            break;
          case 2:
            if (!(a === "album")) {
              _context17.n = 4;
              break;
            }
            _context17.n = 3;
            return le(e, t);
          case 3:
            _t7 = _context17.v;
            _context17.n = 5;
            break;
          case 4:
            _t7 = {
              isEnd: !0,
              data: []
            };
          case 5:
            _t6 = _t7;
          case 6:
            return _context17.a(2, _t6);
        }
      }, _callee17);
    }))();
  },
  getLyric: ye,
  getTopLists: he,
  getTopListDetail: fe,
  getMusicSheetInfo: ge,
  getRecommendSheetTags: ve,
  getRecommendSheetsByTag: we,
  importMusicSheet: Ie,
  getMusicComments: ke
};
