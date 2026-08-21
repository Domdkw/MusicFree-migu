function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n2 = 0, F = function F() {}; return { s: F, n: function n() { return _n2 >= r.length ? { done: !0 } : { done: !1, value: r[_n2++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var q = Object.create;
var S = Object.defineProperty;
var J = Object.getOwnPropertyDescriptor;
var K = Object.getOwnPropertyNames;
var W = Object.getPrototypeOf,
  X = Object.prototype.hasOwnProperty;
var Z = function Z(e, t, n, a) {
  if (t && _typeof(t) == "object" || typeof t == "function") {
    var _iterator = _createForOfIteratorHelper(K(t)),
      _step;
    try {
      var _loop = function _loop() {
        var r = _step.value;
        !X.call(e, r) && r !== n && S(e, r, {
          get: function get() {
            return t[r];
          },
          enumerable: !(a = J(t, r)) || a.enumerable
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
var f = function f(e, t, n) {
  return n = e != null ? q(W(e)) : {}, Z(t || !e || !e.__esModule ? S(n, "default", {
    value: e,
    enumerable: !0
  }) : n, e);
};
var w = f(require("axios"));
var C = f(require("axios"), 1),
  ae = f(require("axios"), 1),
  O = f(require("axios"), 1),
  ue = f(require("axios"), 1);
var pe = f(require("axios"), 1),
  B = f(require("axios"), 1),
  F = f(require("crypto"), 1),
  ge = f(require("axios"), 1),
  k = f(require("axios"), 1),
  Se = f(require("axios"), 1);
var Y = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(e, t) {
      var n, a, r, s;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            n = ((t == null ? void 0 : t.method) || "GET").toUpperCase(), a = t == null ? void 0 : t.headers, r = {};
            a && (a instanceof Headers ? a.forEach(function (o, c) {
              r[c] = o;
            }) : Array.isArray(a) ? a.forEach(function (_ref2) {
              var _ref3 = _slicedToArray(_ref2, 2),
                o = _ref3[0],
                c = _ref3[1];
              r[o] = c;
            }) : r = a);
            s = {
              url: e,
              method: n,
              headers: r,
              params: t == null ? void 0 : t.params,
              maxRedirects: t == null ? void 0 : t.maxRedirects,
              data: t == null ? void 0 : t.body
            };
            t != null && t.signal && (s.signal = t.signal);
            _context.n = 1;
            return (0, C.default)(s);
          case 1:
            return _context.a(2, _context.v);
        }
      }, _callee);
    }));
    return function Y(_x, _x2) {
      return _ref.apply(this, arguments);
    };
  }(),
  d = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(e, t) {
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return Y(e, t);
          case 1:
            return _context2.a(2, _context2.v.data);
        }
      }, _callee2);
    }));
    return function d(_x3, _x4) {
      return _ref4.apply(this, arguments);
    };
  }();
var A = /*#__PURE__*/function () {
  var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(e) {
    var t,
      n,
      _args3 = arguments;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          t = _args3.length > 1 && _args3[1] !== undefined ? _args3[1] : 1;
          n = _args3.length > 2 && _args3[2] !== undefined ? _args3[2] : 0;
          _context3.n = 1;
          return d("https://app.c.nf.migu.cn/bmw/search/music-list/v1.0?pageNo=".concat(t, "&text=").concat(e, "&typeOrder=").concat(n));
        case 1:
          return _context3.a(2, _context3.v);
      }
    }, _callee3);
  }));
  return function A(_x5) {
    return _ref5.apply(this, arguments);
  };
}();
var x = /*#__PURE__*/function () {
  var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(e) {
    var t,
      n,
      _args4 = arguments;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          t = _args4.length > 1 && _args4[1] !== undefined ? _args4[1] : 1;
          n = _args4.length > 2 && _args4[2] !== undefined ? _args4[2] : 20;
          _context4.n = 1;
          return d("https://app.c.nf.migu.cn/MIGUM3.0/resource/playlist/song/v2.0?pageNo=".concat(t, "&pageSize=").concat(n, "&playlistId=").concat(e));
        case 1:
          return _context4.a(2, _context4.v);
      }
    }, _callee4);
  }));
  return function x(_x6) {
    return _ref6.apply(this, arguments);
  };
}();
var L = /*#__PURE__*/function () {
    var _ref7 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(e) {
      var t,
        a,
        r,
        n,
        _args5 = arguments;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            t = _args5.length > 1 && _args5[1] !== undefined ? _args5[1] : 1;
            _context5.n = 1;
            return d("http://app.c.nf.migu.cn/bmw/singer/album/v1.0?singerId=".concat(e, "&pageNo=").concat(t));
          case 1:
            n = _context5.v;
            return _context5.a(2, ((r = (a = n == null ? void 0 : n.data) == null ? void 0 : a.header) != null && r.nextPageUrl ? n.data.header.hasNext = !0 : n.data.header.hasNext = !1, n));
        }
      }, _callee5);
    }));
    return function L(_x7) {
      return _ref7.apply(this, arguments);
    };
  }(),
  D = /*#__PURE__*/function () {
    var _ref8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            _context6.n = 1;
            return d("https://app.c.nf.migu.cn/pc/bmw/rank/rank-index/v1.0");
          case 1:
            return _context6.a(2, _context6.v);
        }
      }, _callee6);
    }));
    return function D() {
      return _ref8.apply(this, arguments);
    };
  }(),
  E = /*#__PURE__*/function () {
    var _ref9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(e) {
      var t,
        _args7 = arguments;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            t = _args7.length > 1 && _args7[1] !== undefined ? _args7[1] : 1;
            _context7.n = 1;
            return d("http://app.c.nf.migu.cn/bmw/rank/rank-info/v1.0?pageNo=".concat(t, "&rankId=").concat(e));
          case 1:
            return _context7.a(2, _context7.v);
        }
      }, _callee7);
    }));
    return function E(_x8) {
      return _ref9.apply(this, arguments);
    };
  }();
var R = /*#__PURE__*/function () {
  var _ref0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(e) {
    var t,
      n,
      a,
      _args8 = arguments;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          t = _args8.length > 1 && _args8[1] !== undefined ? _args8[1] : 2;
          n = _args8.length > 2 && _args8[2] !== undefined ? _args8[2] : 20;
          a = _args8.length > 3 && _args8[3] !== undefined ? _args8[3] : 0;
          _context8.n = 1;
          return d("https://u.musicapp.migu.cn/MIGUM3.0/user/comment/stack/v1.0?resourceId=".concat(e, "&resourceType=").concat(t, "&pageSize=").concat(n, "&hotCommentStart=").concat(a, "&platformType=1&commentId=0&queryType=1"));
        case 1:
          return _context8.a(2, _context8.v);
      }
    }, _callee8);
  }));
  return function R(_x9) {
    return _ref0.apply(this, arguments);
  };
}();
var ee = ["LQ", "PQ", "HQ", "SQ", "ZQ24", "ZQ32", "Z3D", "3D60"],
  y = encodeURI,
  b = {
    LQ: y("\u5168\u66F2\u8BD5\u542C/Mp3_64_22_16"),
    PQ: y("\u6807\u6E05\u9AD8\u6E05/MP3_128_16_Stero"),
    HQ: y("\u6807\u6E05\u9AD8\u6E05/MP3_320_16_Stero"),
    SQ: y("\u6B4C\u66F2\u4E0B\u8F7D/flac"),
    ZQ24: y("\u6B4C\u66F2\u4E0B\u8F7D/flac_24bit"),
    ZQ32: y("\u6B4C\u66F2\u4E0B\u8F7D/wav_32bit"),
    Z3D: y("\u6B4C\u66F2\u4E0B\u8F7D/wav_3d"),
    "3D60": y("\u6B4C\u66F2\u4E0B\u8F7D/wav_3d_60s")
  },
  M = Object.entries(b),
  P = {
    LQ: ".mp3",
    PQ: ".mp3",
    HQ: ".mp3",
    SQ: ".flac",
    ZQ24: ".flac",
    ZQ32: ".wav",
    Z3D: ".wav",
    "3D60": ".wav"
  };
function I(e) {
  return ee.includes(e);
}
function te(e) {
  var t = "";
  if (!t) for (var n = 0; n < M.length; n++) {
    var _M$n = _slicedToArray(M[n], 2),
      a = _M$n[0],
      r = _M$n[1];
    if (e.includes(r)) {
      t = a;
      break;
    }
  }
  return t;
}
function ne(e, t, n) {
  var a = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !0;
  var r = I(n) ? n : te(e);
  return a && (e = e.split("?")[0]), !I(t) || !I(r) ? e : e.replace(b[r], b[t]).replace(P[r], P[t]);
}
var j = /*#__PURE__*/function () {
    var _ref1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(e, t) {
      var n,
        o,
        a,
        r,
        s,
        _args9 = arguments;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.n) {
          case 0:
            n = _args9.length > 2 && _args9[2] !== undefined ? _args9[2] : "PQ";
            a = {
              birth: "h5page",
              channel: "014X031",
              Referer: "https://y.migu.cn/",
              "location-data": "30.6698676660,104.1229614820",
              "location-info": ""
            };
            _context9.n = 1;
            return O.default.get("https://c.musicapp.migu.cn/strategy/listen-url/h5/v2.4?contentId=".concat(e, "&copyrightId=").concat(t, "&resourceType=2&netType=01&toneFlag=PQ&scene=&lowerQualityContentId=").concat(e), {
              headers: a,
              responseType: "arraybuffer"
            });
          case 1:
            r = _context9.v;
            _context9.n = 2;
            return ie(r.data);
          case 2:
            s = _context9.v;
            return _context9.a(2, ((o = s == null ? void 0 : s.data) == null ? void 0 : o.url) === "" ? {
              success: !1,
              error: "URL \u4E3A\u7A7A"
            } : (s.data.oriUrl = s.data.url || "", s.data.url = ne(s.data.url || "", n, "PQ", !0), s));
        }
      }, _callee9);
    }));
    return function j(_x0, _x1) {
      return _ref1.apply(this, arguments);
    };
  }(),
  re = ["Jk8qzuePiJ1qE3mDYhLQ3T73DtDoAhLP"];
function se(e) {
  return new TextEncoder().encode(e);
}
function oe(e) {
  var t = [];
  var _iterator2 = _createForOfIteratorHelper(e),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var n = _step2.value;
      n < 16 ? t.push(String.fromCharCode(n)) : (t.push("%"), t.push(n.toString(16)));
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return decodeURIComponent(t.join(""));
}
function ce(e, t) {
  if (t.length == 0) return null;
  var n = e.length;
  if (n < 4 || e[0] != 171 || e[1] != 205 || e[2] != 1) return null;
  for (var a = e[3], r = se(t), s = r.length, o = new Uint8Array(n - 4), c = 0, u = 4; u < n; u++, c++) o[c] = e[u] + a - r[c % s];
  return o;
}
var ie = function ie(e) {
  var t = ce(new Uint8Array(e), re[0]),
    n = oe(t);
  return JSON.parse(n);
};
var g = {
    platform: "iPhone",
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.6 Mobile/15E148 Safari/604.1",
    appVersion: "5.0 (iPhone; CPU iPhone OS 17_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.6 Mobile/15E148 Safari/604.1",
    cookieEnabled: !0,
    empty: null,
    hardwareConcurrency: 6,
    language: "zh-CN",
    plugins: "",
    availWidth: 390,
    availHeight: 844,
    colorDepth: 24,
    timezoneOffset: -480
  },
  qe = {
    optparams: {
      uuid: "",
      msgId: "",
      traceId: "",
      businessType: "10",
      appId: "",
      timestamp: me(),
      isimge: !1,
      expandParams: "",
      userInformations: "",
      CMRequestApi: ""
    },
    randomString: function randomString(e) {
      var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 32;
      var n,
        a = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split(""),
        r = [];
      for (n = 0; n < e; n++) r[n] = a[0 | Math.random() * t];
      return r.join("");
    },
    randomRange: function randomRange(e, t) {
      return Math.floor(Math.random() * (e - t) + t);
    },
    getUA: function getUA() {
      var e = g.userAgent,
        t = [g.platform, e, g.appVersion, g.cookieEnabled, void 0, g.hardwareConcurrency, g.language, g.plugins, g.availWidth, g.availHeight, g.colorDepth, g.timezoneOffset],
        n = t.join("@@"),
        a = e.length > 100 ? e.substring(0, 100) : e;
      return g.platform + "@@" + a + "@@" + de(n);
    },
    uaE: function uaE(e) {
      for (var t, n, a, r, s, o, c, u = "", i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", m = 0; m < e.length;) r = (t = e.charCodeAt(m++)) >> 2, s = (3 & t) << 4 | (n = e.charCodeAt(m++)) >> 4, o = (15 & n) << 2 | (a = e.charCodeAt(m++)) >> 6, c = 63 & a, isNaN(n) ? o = c = 64 : isNaN(a) && (c = 64), u = u + i.charAt(r) + i.charAt(s) + i.charAt(o) + i.charAt(c);
      return u;
    },
    getUserInfo: function getUserInfo() {
      return encodeURIComponent(this.uaE(this.getUA()));
    },
    getSign: function getSign(e, t) {
      var n = this.optparams;
      return n.uuid = this.randomString(32, 32), n.msgId = this.randomString(32, 32), this.optparams = n, e + n.msgId + n.timestamp + n.uuid + t;
    },
    getTokenInfo: function getTokenInfo(e) {
      var _this = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
        var t, n, a, r, s;
        return _regenerator().w(function (_context0) {
          while (1) switch (_context0.n) {
            case 0:
              t = _this.optparams;
              n = {
                version: e.version,
                appId: e.appId,
                openType: e.openType,
                expandParams: e.expandParams,
                isTest: e.isTest,
                sign: e.sign,
                getNetworkType: e.getNetworkType,
                getMsisdnMask: e.getMsisdnMask,
                traceId: t.uuid,
                msgId: t.msgId,
                timestamp: t.timestamp,
                uuid: t.uuid,
                businessType: t.businessType,
                userInformations: _this.getUserInfo()
              };
              _context0.n = 1;
              return B.default.post("https://verify.cmpassport.com/h5/getPreMobile", n, {
                headers: {
                  Referer: "https://passport.migu.cn/",
                  Origin: "https://passport.migu.cn"
                }
              });
            case 1:
              a = _context0.v;
              if (a.data) {
                _context0.n = 2;
                break;
              }
              return _context0.a(2);
            case 2:
              r = a.data, s = (r == null ? void 0 : r.token) || "";
              if (!s) {
                _context0.n = 3;
                break;
              }
              return _context0.a(2, s);
            case 3:
              return _context0.a(2);
          }
        }, _callee0);
      }))();
    }
  };
function me() {
  var e = new Date(),
    n = [e.getFullYear(), e.getMonth() + 1, e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()].map(function (a) {
      return a.toString().padStart(2, "0");
    });
  return n[6] = n[6].toString().padStart(3, "0"), n.join("");
}
function de(e) {
  return F.default.createHash("md5").update(e, "utf-8").digest("hex");
}
var G = /*#__PURE__*/function () {
  var _ref10 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(e) {
    var t,
      _args1 = arguments;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.n) {
        case 0:
          t = _args1.length > 1 && _args1[1] !== undefined ? _args1[1] : 1;
          _context1.n = 1;
          return d("http://app.c.nf.migu.cn/bmw/search/lrc/v1.0?pageNo=".concat(t, "&text=").concat(e));
        case 1:
          return _context1.a(2, _context1.v);
      }
    }, _callee1);
  }));
  return function G(_x10) {
    return _ref10.apply(this, arguments);
  };
}();
var U = 2654435769n,
  $ = 32,
  le = 48;
function p(e) {
  var t = 9223372036854775807n,
    n = -9223372036854775808n;
  return e > t ? p(e - (1n << 64n)) : e < n ? p(e + (1n << 64n)) : e;
}
function fe(e) {
  var t = [];
  var _iterator3 = _createForOfIteratorHelper(e),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var n = _step3.value;
      var a = he(n);
      for (var r = 0; r < 8; r++) t.push(a[r]);
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  for (; t[t.length - 1] === le;) t.pop();
  return Buffer.from(t);
}
function he(e) {
  var t = Buffer.alloc(8);
  return t.writeBigInt64LE(e, 0), t;
}
function ye(e, t) {
  var n = e;
  for (; n.length < t;) n += "0";
  return n;
}
function ve(e) {
  var t = Math.floor(e.length / 16),
    n = new Array(t);
  for (var a = 0; a < t; a++) n[a] = p(BigInt("0x" + e.substring(a * 16, a * 16 + 16)));
  return n;
}
function N(e, t) {
  return e.readBigInt64LE(t);
}
function we(e) {
  var t = Buffer.alloc(e.length * 2);
  for (var o = 0; o < e.length; o++) t[o * 2] = e[o], t[o * 2 + 1] = 0;
  var n = (t.length % 8 === 0 ? 0 : 1) + Math.floor(t.length / 8),
    a = new Array(n);
  for (var _o = 0; _o < n - 1; _o++) a[_o] = N(t, _o * 8);
  var r = Buffer.alloc(8),
    s = 0;
  for (var _o2 = (n - 1) * 8; _o2 < t.length; _o2++) r[s] = t[_o2], s++;
  return a[n - 1] = N(r, 0), a;
}
function ke(e, t) {
  var n = e.length;
  if (n >= 1) {
    var a = e[0],
      r = p((6n + BigInt(Math.floor(52 / n))) * U);
    for (;;) {
      var s = r;
      if (s === 0n) break;
      var o = p(3n & s >> 2n),
        c = n;
      for (; c--, c > 0;) {
        var i = e[c - 1],
          m = c;
        a = p(e[m] - p(p(p(a ^ s) + p(i ^ t[Number(p(3n & BigInt(c) ^ o))])) ^ p(p(p(i >> 5n) ^ p(a << 2n)) + p(p(a >> 3n) ^ p(i << 4n))))), e[m] = a;
      }
      var u = e[n - 1];
      a = p(e[0] - p(p(p(t[Number(p(BigInt(c) & 3n ^ o))] ^ u) + p(a ^ s)) ^ p(p(p(u >> 5n) ^ p(a << 2n)) + p(p(a >> 3n) ^ p(u << 4n))))), e[0] = a, r = p(s - U);
    }
  }
  return e;
}
function Ie(e) {
  if (e == null || e.length < $) return e;
  var t = ke(ve(e), we(Buffer.from(ye("karakal@123Qcomyidongtiantianhaoting", $), "utf8")));
  return fe(t).toString("utf16le");
}
function be(e) {
  var t = e.startsWith("(") ? 1 : e.startsWith("[") ? 2 : 0;
  e = e.replace(/[()\[\]]/g, "").trim();
  var n = Number(e.split(",")[0]),
    a = Math.floor(n / 6e4).toString().padStart(2, "0"),
    r = Math.floor(n / 1e3 % 60).toString().padStart(2, "0"),
    s = Math.floor(n % 1e3).toString().padStart(3, "0");
  return t === 1 ? "[".concat(a, ":").concat(r, ".").concat(s, "]") : e;
}
function Te(e) {
  return e.split("\n").reduce(function (a, r, s) {
    if (r = r.trim(), r === "") return a;
    if (!"1234567890".split("").includes(String(r[1]))) return a.push(r), a;
    r = r.replace(/\[[^\]]*\]/g, "");
    var o = 0,
      c = 0,
      u = "";
    for (; o !== -1;) {
      var i = r.indexOf("(", o);
      if (i === -1) break;
      var m = r.indexOf(")", i);
      if (m === -1) break;
      var h = r.substring(i, m + 1),
        l = r.substring(c, i);
      if (l && h) c = m + 1, o = m + 1;else break;
      u += "".concat(be(h)).concat(l);
    }
    return a.push(u + "\n"), a;
  }, []).join("");
}
var Q = /*#__PURE__*/function () {
  var _ref11 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(e) {
    var t,
      n,
      a,
      r,
      s,
      o,
      c,
      u,
      i,
      m,
      h,
      l,
      _l,
      _l2,
      _args10 = arguments;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.n) {
        case 0:
          t = _args10.length > 1 && _args10[1] !== undefined ? _args10[1] : "lrc";
          if (!(e === "")) {
            _context10.n = 1;
            break;
          }
          return _context10.a(2, {
            error: "contentId is empty!",
            success: !1
          });
        case 1:
          n = t.split(",");
          if (!(n.length === 0)) {
            _context10.n = 2;
            break;
          }
          return _context10.a(2, {
            error: "types is empty!",
            success: !1
          });
        case 2:
          _context10.n = 3;
          return k.default.get("https://app.u.nf.migu.cn/MIGUM2.0/v1.0/content/resourceinfo.do?resourceId=".concat(e, "&resourceType=2"));
        case 3:
          a = _context10.v;
          r = a.data.code.toString() || "";
          s = a.data.resource[0] || {};
          if (!(r !== "000000")) {
            _context10.n = 4;
            break;
          }
          return _context10.a(2, {
            success: !1,
            status: a.status,
            error: a.data.info || a.data
          });
        case 4:
          if (!(s.length === 0)) {
            _context10.n = 5;
            break;
          }
          return _context10.a(2, {
            error: "data.length = 0 !",
            success: !1,
            data: s
          });
        case 5:
          if (!(n.includes("lrc") && (c = s.lrcUrl || "", c !== ""))) {
            _context10.n = 7;
            break;
          }
          _context10.n = 6;
          return k.default.get(c);
        case 6:
          l = _context10.v;
          l.status === 200 && (o = l.data || "");
        case 7:
          if (!(n.includes("trc") && (h = s.trcUrl || "", h !== ""))) {
            _context10.n = 9;
            break;
          }
          _context10.n = 8;
          return k.default.get(h);
        case 8:
          _l = _context10.v;
          _l.status === 200 && (m = _l.data || "");
        case 9:
          if (!(n.includes("mrc") && (i = s.mrcUrl || "", i !== ""))) {
            _context10.n = 11;
            break;
          }
          _context10.n = 10;
          return k.default.get(i);
        case 10:
          _l2 = _context10.v;
          _l2.status === 200 && (u = Te(Ie(_l2.data || "")));
        case 11:
          return _context10.a(2, {
            success: !0,
            lrc: o,
            lrcUrl: c,
            mrc: u,
            mrcUrl: i,
            trc: m,
            trcUrl: h
          });
      }
    }, _callee10);
  }));
  return function Q(_x11) {
    return _ref11.apply(this, arguments);
  };
}();
var _ = /*#__PURE__*/function () {
  var _ref12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(e) {
    return _regenerator().w(function (_context11) {
      while (1) switch (_context11.n) {
        case 0:
          e = encodeURIComponent(e);
          _context11.n = 1;
          return d("http://c.musicapp.migu.cn/v1.0/content/get-import-songList?url=".concat(e));
        case 1:
          return _context11.a(2, _context11.v);
      }
    }, _callee11);
  }));
  return function _(_x12) {
    return _ref12.apply(this, arguments);
  };
}();
var H = /*#__PURE__*/function () {
  var _ref13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(e, t) {
    var a, r, s, o, c, n;
    return _regenerator().w(function (_context12) {
      while (1) switch (_context12.n) {
        case 0:
          _context12.n = 1;
          return d("http://app.c.nf.migu.cn/MIGUM3.0/v1.0/template/musiclistplaza-listbytag?templateVersion=1&tagId=".concat(e, "&pageNumber=").concat(t));
        case 1:
          n = _context12.v;
          return _context12.a(2, (n.data.contentItemList = ((s = (r = (a = n == null ? void 0 : n.data) == null ? void 0 : a.contentItemList) == null ? void 0 : r.itemList) == null ? void 0 : s.reduce(function (u, i) {
            return !i.actionUrl || !i.actionUrl.includes("song-list-info") || (i.playlistId = i.actionUrl.split("id=")[1].split("&")[0] || "", u.push(i)), u;
          }, [])) || [], n.data.hasNext = n.data.contentItemList.length < 30 ? !1 : ((o = n == null ? void 0 : n.data) == null ? void 0 : o.nextPageUrl) !== void 0 && ((c = n == null ? void 0 : n.data) == null ? void 0 : c.nextPageUrl) !== "", n));
      }
    }, _callee12);
  }));
  return function H(_x13, _x14) {
    return _ref13.apply(this, arguments);
  };
}();
var T = /*#__PURE__*/function () {
    var _ref14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13() {
      var e,
        t,
        n,
        _args13 = arguments;
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.n) {
          case 0:
            e = _args13.length > 0 && _args13[0] !== undefined ? _args13[0] : !0;
            _context13.n = 1;
            return d("https://app.c.nf.migu.cn/pc/bmw/playlist-square/tab/v1.0");
          case 1:
            t = _context13.v;
            if (e) {
              _context13.n = 2;
              break;
            }
            return _context13.a(2, t);
          case 2:
            _context13.n = 3;
            return d("https://app.c.nf.migu.cn/pc/v1.0/template/musiclistplaza-taglist/release");
          case 3:
            n = _context13.v;
            return _context13.a(2, (t.data.moreTag = n.data.map(function (a) {
              var o;
              var r = (o = a == null ? void 0 : a.header) == null ? void 0 : o.title,
                s = a == null ? void 0 : a.content.map(function (c) {
                  return {
                    tagName: c.texts[0],
                    tagId: c.texts[1]
                  };
                });
              return {
                title: r,
                tagList: s
              };
            }), t));
        }
      }, _callee13);
    }));
    return function T() {
      return _ref14.apply(this, arguments);
    };
  }(),
  V = /*#__PURE__*/function () {
    var _ref15 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(e) {
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.n) {
          case 0:
            e = e.replace(/,/g, "|");
            _context14.n = 1;
            return d("https://app.c.nf.migu.cn/resource/song/by-contentids/v2.0?contentId=".concat(e));
          case 1:
            return _context14.a(2, _context14.v);
        }
      }, _callee14);
    }));
    return function V(_x15) {
      return _ref15.apply(this, arguments);
    };
  }();
var z = /*#__PURE__*/function () {
  var _ref16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(e) {
    return _regenerator().w(function (_context15) {
      while (1) switch (_context15.n) {
        case 0:
          _context15.n = 1;
          return d("https://app.c.nf.migu.cn/MIGUM3.0/resource/dalbum/song/v2.0?dAlbumId=".concat(e));
        case 1:
          return _context15.a(2, _context15.v);
      }
    }, _callee15);
  }));
  return function z(_x16) {
    return _ref16.apply(this, arguments);
  };
}();
function Me(_x17, _x18) {
  return _Me.apply(this, arguments);
}
function _Me() {
  _Me = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(e, t) {
    var a, r;
    return _regenerator().w(function (_context19) {
      while (1) switch (_context19.n) {
        case 0:
          _context19.n = 1;
          return w.default.get("http://app.c.nf.migu.cn/bmw/search/song/v1.0?pageNo=".concat(t, "&text=").concat(e));
        case 1:
          a = _context19.v.data.data;
          r = a.hasNext;
          return _context19.a(2, {
            data: a.items.map(function (c) {
              var u = c.song,
                i = u.singerList.map(function (m) {
                  return m.name;
                });
              return u.artistNames = i.join("/"), v(u);
            }),
            isEnd: !r
          });
      }
    }, _callee19);
  }));
  return _Me.apply(this, arguments);
}
function v(e) {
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
function Pe(_x19, _x20) {
  return _Pe.apply(this, arguments);
}
function _Pe() {
  _Pe = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(e, t) {
    var n;
    return _regenerator().w(function (_context20) {
      while (1) switch (_context20.n) {
        case 0:
          _context20.n = 1;
          return A(e, t);
        case 1:
          n = _context20.v;
          return _context20.a(2, {
            data: n.data.items.map(function (r) {
              var s = r.musicList;
              return {
                id: s.musicListId,
                artist: s.ownerName,
                title: s.title,
                artwork: s.originalImgUrl
              };
            }),
            isEnd: !n.data.hasNext
          });
      }
    }, _callee20);
  }));
  return _Pe.apply(this, arguments);
}
function Ue(_x21, _x22) {
  return _Ue.apply(this, arguments);
}
function _Ue() {
  _Ue = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(e, t) {
    var n;
    return _regenerator().w(function (_context21) {
      while (1) switch (_context21.n) {
        case 0:
          _context21.n = 1;
          return G(e, t);
        case 1:
          n = _context21.v;
          return _context21.a(2, {
            data: n.data.items.map(function (r) {
              var s = r.song,
                o = s.singerList.map(function (c) {
                  return c.name;
                });
              return s.artistNames = o.join("/"), v(s);
            }),
            isEnd: !n.data.hasNext
          });
      }
    }, _callee21);
  }));
  return _Ue.apply(this, arguments);
}
function $e(_x23, _x24) {
  return _$e.apply(this, arguments);
}
function _$e() {
  _$e = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(e, t) {
    var a, r;
    return _regenerator().w(function (_context22) {
      while (1) switch (_context22.n) {
        case 0:
          _context22.n = 1;
          return w.default.get("http://app.c.nf.migu.cn/bmw/search/album/v1.0?pageNo=".concat(t, "&text=").concat(e));
        case 1:
          a = _context22.v.data.data;
          r = a.hasNext;
          return _context22.a(2, {
            data: a.items.map(function (c) {
              var u = Object.keys(c)[0];
              if (u === "album") {
                var i = c.album;
                return Ne(i);
              } else if (u === "dalbum") {
                var _i = c.dalbum;
                return {
                  id: _i.contentId,
                  title: _i.title,
                  artist: _i.singer,
                  artistId: _i.singerId,
                  artwork: _i.imgItems[0].img,
                  date: _i.publishDate,
                  resourceType: String(_i.resourceType),
                  totalCount: _i.totalCount
                };
              }
            }),
            isEnd: !r
          });
      }
    }, _callee22);
  }));
  return _$e.apply(this, arguments);
}
function Ne(e) {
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
function Ce(_x25, _x26) {
  return _Ce.apply(this, arguments);
}
function _Ce() {
  _Ce = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(e, t) {
    var a, r;
    return _regenerator().w(function (_context23) {
      while (1) switch (_context23.n) {
        case 0:
          _context23.n = 1;
          return w.default.get("http://app.c.nf.migu.cn/bmw/search/singer/v2.0?pageNo=".concat(t, "&text=").concat(e));
        case 1:
          a = _context23.v.data.data;
          r = a.hasNext;
          return _context23.a(2, {
            data: a.items.map(function (c) {
              var u = c.singer;
              return Ae(u);
            }),
            isEnd: !r
          });
      }
    }, _callee23);
  }));
  return _Ce.apply(this, arguments);
}
function Ae(e) {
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
function xe(_x27, _x28) {
  return _xe.apply(this, arguments);
}
function _xe() {
  _xe = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24(e, t) {
    var n, a, r, _t8;
    return _regenerator().w(function (_context24) {
      while (1) switch (_context24.n) {
        case 0:
          n = "";
          _t8 = t;
          _context24.n = _t8 === "standard" ? 1 : _t8 === "low" ? 1 : _t8 === "high" ? 2 : _t8 === "super" ? 3 : 4;
          break;
        case 1:
          n = "PQ";
          return _context24.a(3, 5);
        case 2:
          n = "HQ";
          return _context24.a(3, 5);
        case 3:
          n = "SQ";
          return _context24.a(3, 5);
        case 4:
          n = "PQ";
          return _context24.a(3, 5);
        case 5:
          _context24.n = 6;
          return j(e.id, e.copyrightId || "", n);
        case 6:
          a = _context24.v;
          r = (a == null ? void 0 : a.data) || {};
          return _context24.a(2, {
            url: (r == null ? void 0 : r.url) || ""
          });
      }
    }, _callee24);
  }));
  return _xe.apply(this, arguments);
}
function Le(_x29, _x30) {
  return _Le.apply(this, arguments);
}
function _Le() {
  _Le = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25(e, t) {
    var s, n;
    return _regenerator().w(function (_context25) {
      while (1) switch (_context25.n) {
        case 0:
          _context25.n = 1;
          return w.default.get("http://app.c.nf.migu.cn/MIGUM3.0/resource/album/song/v2.0?albumId=".concat(e.id, "&pageNo=").concat(t || 1));
        case 1:
          n = _context25.v.data;
          return _context25.a(2, {
            isEnd: !0,
            musicList: (((s = n == null ? void 0 : n.data) == null ? void 0 : s.songList) || []).map(function (o) {
              var c = o;
              return c.artistNames = c.singerList.map(function (u) {
                return u.name;
              }).join("/"), De(c);
            })
          });
      }
    }, _callee25);
  }));
  return _Le.apply(this, arguments);
}
function De(e) {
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
function Ee(_x31, _x32) {
  return _Ee.apply(this, arguments);
}
function _Ee() {
  _Ee = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26(e, t) {
    var s, o, c, u, n, a, _iterator4, _step4, i, r, _t9;
    return _regenerator().w(function (_context26) {
      while (1) switch (_context26.p = _context26.n) {
        case 0:
          _context26.n = 1;
          return w.default.get("http://app.c.nf.migu.cn/bmw/singer/song/v1.0?pageNo=".concat(t || 1, "&singerId=").concat(e.id, "&type=1"));
        case 1:
          n = _context26.v.data;
          a = ((c = (o = (s = n == null ? void 0 : n.data) == null ? void 0 : s.contents) == null ? void 0 : o[0]) == null ? void 0 : c.contents) || [];
          _iterator4 = _createForOfIteratorHelper((u = n == null ? void 0 : n.data) == null ? void 0 : u.contents);
          _context26.p = 2;
          _iterator4.s();
        case 3:
          if ((_step4 = _iterator4.n()).done) {
            _context26.n = 5;
            break;
          }
          i = _step4.value;
          if (!((i == null ? void 0 : i.view) === "ZJ-Singer-Song-Scroll")) {
            _context26.n = 4;
            break;
          }
          a = i.contents;
          return _context26.a(3, 5);
        case 4:
          _context26.n = 3;
          break;
        case 5:
          _context26.n = 7;
          break;
        case 6:
          _context26.p = 6;
          _t9 = _context26.v;
          _iterator4.e(_t9);
        case 7:
          _context26.p = 7;
          _iterator4.f();
          return _context26.f(7);
        case 8:
          if (a) {
            _context26.n = 9;
            break;
          }
          return _context26.a(2, {
            isEnd: !0,
            musicList: []
          });
        case 9:
          r = a.map(function (i) {
            var m = i.songItem;
            return m.artistNames = m.singerList.map(function (h) {
              return h.name;
            }).join("/"), v(m);
          });
          return _context26.a(2, {
            isEnd: r.length < 20,
            data: r
          });
      }
    }, _callee26, null, [[2, 6, 7, 8]]);
  }));
  return _Ee.apply(this, arguments);
}
function Re(_x33, _x34) {
  return _Re.apply(this, arguments);
}
function _Re() {
  _Re = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(e, t) {
    var r, s, n, a;
    return _regenerator().w(function (_context27) {
      while (1) switch (_context27.n) {
        case 0:
          _context27.n = 1;
          return L(e.id, t || 1);
        case 1:
          n = _context27.v;
          a = ((r = n == null ? void 0 : n.data) == null ? void 0 : r.contents) || [];
          return _context27.a(2, a.length === 0 ? {
            isEnd: !0,
            data: []
          } : {
            isEnd: !((s = n == null ? void 0 : n.data.header) != null && s.hasNext),
            data: a.map(function (o) {
              return {
                id: o.resId,
                title: o.txt,
                artist: o.txt2,
                artwork: o.img,
                resourceType: o.resType === "1" ? "5" : "2003"
              };
            })
          });
      }
    }, _callee27);
  }));
  return _Re.apply(this, arguments);
}
function Oe(_x35, _x36) {
  return _Oe.apply(this, arguments);
}
function _Oe() {
  _Oe = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28(e, t) {
    var n;
    return _regenerator().w(function (_context28) {
      while (1) switch (_context28.n) {
        case 0:
          _context28.n = 1;
          return x(e.id, t || 1);
        case 1:
          n = _context28.v;
          if (!n) {
            _context28.n = 2;
            break;
          }
          return _context28.a(2, {
            isEnd: (n == null ? void 0 : n.data.totalCount) - 50 * t <= 0,
            musicList: (n == null ? void 0 : n.data.songList.map(function (a) {
              return v(a);
            })) || []
          });
        case 2:
          return _context28.a(2);
      }
    }, _callee28);
  }));
  return _Oe.apply(this, arguments);
}
function je(_x37) {
  return _je.apply(this, arguments);
}
function _je() {
  _je = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29(e) {
    var t;
    return _regenerator().w(function (_context29) {
      while (1) switch (_context29.n) {
        case 0:
          _context29.n = 1;
          return Q(e.id, "lrc,trc");
        case 1:
          t = _context29.v;
          if (!t.success) {
            _context29.n = 2;
            break;
          }
          return _context29.a(2, {
            rawLrc: (t == null ? void 0 : t.lrc) || "",
            translation: (t == null ? void 0 : t.trc) || void 0
          });
        case 2:
          return _context29.a(2);
      }
    }, _callee29);
  }));
  return _je.apply(this, arguments);
}
function Be() {
  return _Be.apply(this, arguments);
}
function _Be() {
  _Be = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30() {
    return _regenerator().w(function (_context30) {
      while (1) switch (_context30.n) {
        case 0:
          _context30.n = 1;
          return D();
        case 1:
          return _context30.a(2, _context30.v.data.contents.map(function (t) {
            var n = t.style,
              a = t.contents.map(function (r) {
                return {
                  title: r.rankName,
                  id: r.rankId,
                  coverImg: r.imageUrl
                };
              });
            return {
              title: n,
              data: a
            };
          }));
      }
    }, _callee30);
  }));
  return _Be.apply(this, arguments);
}
function Fe(_x38) {
  return _Fe.apply(this, arguments);
}
function _Fe() {
  _Fe = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31(e) {
    var t;
    return _regenerator().w(function (_context31) {
      while (1) switch (_context31.n) {
        case 0:
          _context31.n = 1;
          return E(e.id, e.page);
        case 1:
          t = _context31.v;
          return _context31.a(2, t ? {
            isEnd: !t.data.hasNextPage,
            musicList: t.data.contents.map(function (n) {
              var a = JSON.parse(n.songData);
              return a.artistNames = a.singerList.map(function (r) {
                return r.name;
              }).join("/"), a.img3 = a.img3.replace("https://d.musicapp.migu.cn", ""), v(a);
            }) || []
          } : {
            isEnd: !0,
            musicList: []
          });
      }
    }, _callee31);
  }));
  return _Fe.apply(this, arguments);
}
function Ge() {
  return _Ge.apply(this, arguments);
}
function _Ge() {
  _Ge = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32() {
    var e, t, n;
    return _regenerator().w(function (_context32) {
      while (1) switch (_context32.n) {
        case 0:
          _context32.n = 1;
          return T(!0);
        case 1:
          e = _context32.v;
          t = e.data.contentItemList.map(function (a) {
            return {
              title: a.tagName,
              id: a.tagId
            };
          });
          n = e.data.moreTag.map(function (a) {
            var r = a.title,
              s = a.tagList.map(function (o) {
                return {
                  title: o.tagName,
                  id: o.tagId
                };
              });
            return {
              title: r,
              data: s
            };
          });
          return _context32.a(2, {
            pinned: t,
            data: n
          });
      }
    }, _callee32);
  }));
  return _Ge.apply(this, arguments);
}
function Qe(_x39, _x40) {
  return _Qe.apply(this, arguments);
}
function _Qe() {
  _Qe = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33(e, t) {
    var n, r, a;
    return _regenerator().w(function (_context33) {
      while (1) switch (_context33.n) {
        case 0:
          if (e.id) {
            _context33.n = 2;
            break;
          }
          _context33.n = 1;
          return T(!1);
        case 1:
          r = _context33.v;
          n = r == null ? void 0 : r.data.contentItemList[0].tagId;
        case 2:
          _context33.n = 3;
          return H(e.id || n, t || 1);
        case 3:
          a = _context33.v;
          return _context33.a(2, a ? {
            isEnd: !a.data.hasNext,
            data: a.data.contentItemList.map(function (r) {
              return r.playDesc = r.playNum, r.playDesc.includes("\u4E07") ? r.playNum = Number(r.playDesc.split("\u4E07")[0]) * 1e4 : r.playDesc.includes("\u5343") ? r.playNum = Number(r.playDesc.split("\u5343")[0]) * 1e3 : r.playNum = Number(r.playDesc), {
                id: r.playlistId,
                title: r.title,
                artwork: r.imageUrl,
                playCount: r.playNum
              };
            }) || []
          } : {
            isEnd: !0,
            musicList: []
          });
      }
    }, _callee33);
  }));
  return _Qe.apply(this, arguments);
}
function _e(_x41) {
  return _e2.apply(this, arguments);
}
function _e2() {
  _e2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34(e) {
    var t, n, a;
    return _regenerator().w(function (_context34) {
      while (1) switch (_context34.n) {
        case 0:
          if (!(!e.startsWith("http://") && !e.startsWith("https://"))) {
            _context34.n = 1;
            break;
          }
          return _context34.a(2, []);
        case 1:
          _context34.n = 2;
          return _(e);
        case 2:
          t = _context34.v;
          if (!(t.data.successCount === 0)) {
            _context34.n = 3;
            break;
          }
          return _context34.a(2, []);
        case 3:
          n = t.data.haveCopyrightSongs.map(function (r) {
            return r.contentId;
          }).join(",") || "";
          if (n) {
            _context34.n = 4;
            break;
          }
          return _context34.a(2, []);
        case 4:
          _context34.n = 5;
          return V(n);
        case 5:
          a = _context34.v;
          return _context34.a(2, a.data ? a.data.map(function (r) {
            return r.artistNames = r.singerList.map(function (s) {
              return s.name;
            }).join("/"), v(r);
          }) : []);
      }
    }, _callee34);
  }));
  return _e2.apply(this, arguments);
}
function He(_x42) {
  return _He.apply(this, arguments);
}
function _He() {
  _He = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee35(e) {
    var a, r, s, t, n;
    return _regenerator().w(function (_context35) {
      while (1) switch (_context35.n) {
        case 0:
          n = function _n(o) {
            var c;
            return {
              id: o.commentId,
              nickName: o.user.nickName,
              avatar: o.user.middleIcon,
              comment: o.commentInfo,
              like: o.opNumItem.thumbNum,
              replies: ((c = o == null ? void 0 : o.replyComments) == null ? void 0 : c.map(function (u) {
                return {
                  id: u.replyId,
                  nickName: u.user.nickName,
                  avatar: u.user.middleIcon,
                  comment: u.replyInfo,
                  like: u.haveThumb
                };
              })) || []
            };
          };
          _context35.n = 1;
          return R(e.id, 2, 50);
        case 1:
          t = _context35.v;
          if (t.data.hotComments) {
            _context35.n = 2;
            break;
          }
          return _context35.a(2, {
            isEnd: !0,
            data: []
          });
        case 2:
          return _context35.a(2, {
            isEnd: !0,
            data: ((s = t.data.hotComments) == null ? void 0 : s.map(n).concat((r = (a = t == null ? void 0 : t.data) == null ? void 0 : a.comments) == null ? void 0 : r.map(n))) || []
          });
      }
    }, _callee35);
  }));
  return _He.apply(this, arguments);
}
function Ve(_x43, _x44) {
  return _Ve.apply(this, arguments);
}
function _Ve() {
  _Ve = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee36(e, t) {
    var a, n;
    return _regenerator().w(function (_context36) {
      while (1) switch (_context36.n) {
        case 0:
          _context36.n = 1;
          return z(e.id);
        case 1:
          n = _context36.v;
          return _context36.a(2, {
            isEnd: !0,
            musicList: ((a = n == null ? void 0 : n.data) == null ? void 0 : a.songList.map(function (r) {
              return r.artistNames = r.singerList.map(function (s) {
                return s.name;
              }).join("/"), v(r);
            })) || []
          });
      }
    }, _callee36);
  }));
  return _Ve.apply(this, arguments);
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
  search: function search(e, t, n) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16() {
      var _t, _t2, _t3, _t4, _t5;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.n) {
          case 0:
            e = encodeURIComponent(e);
            if (!(n === "music")) {
              _context16.n = 2;
              break;
            }
            _context16.n = 1;
            return Me(e, t);
          case 1:
            _t = _context16.v;
            _context16.n = 15;
            break;
          case 2:
            if (!(n === "album")) {
              _context16.n = 4;
              break;
            }
            _context16.n = 3;
            return $e(e, t);
          case 3:
            _t2 = _context16.v;
            _context16.n = 14;
            break;
          case 4:
            if (!(n === "artist")) {
              _context16.n = 6;
              break;
            }
            _context16.n = 5;
            return Ce(e, t);
          case 5:
            _t3 = _context16.v;
            _context16.n = 13;
            break;
          case 6:
            if (!(n === "sheet")) {
              _context16.n = 8;
              break;
            }
            _context16.n = 7;
            return Pe(e, t);
          case 7:
            _t4 = _context16.v;
            _context16.n = 12;
            break;
          case 8:
            if (!(n === "lyric")) {
              _context16.n = 10;
              break;
            }
            _context16.n = 9;
            return Ue(e, t);
          case 9:
            _t5 = _context16.v;
            _context16.n = 11;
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
            return _context16.a(2, _t);
        }
      }, _callee16);
    }))();
  },
  getMediaSource: xe,
  getAlbumInfo: function getAlbumInfo(e, t) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17() {
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.n) {
          case 0:
            if (!(e.resourceType === "2003")) {
              _context17.n = 2;
              break;
            }
            _context17.n = 1;
            return Le(e, t);
          case 1:
            return _context17.a(2, _context17.v);
          case 2:
            if (!(e.resourceType === "5")) {
              _context17.n = 4;
              break;
            }
            _context17.n = 3;
            return Ve(e, t);
          case 3:
            return _context17.a(2, _context17.v);
          case 4:
            return _context17.a(2);
        }
      }, _callee17);
    }))();
  },
  getArtistWorks: function getArtistWorks(e, t, n) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18() {
      var _t6, _t7;
      return _regenerator().w(function (_context18) {
        while (1) switch (_context18.n) {
          case 0:
            if (!(n === "music")) {
              _context18.n = 2;
              break;
            }
            _context18.n = 1;
            return Ee(e, t);
          case 1:
            _t6 = _context18.v;
            _context18.n = 6;
            break;
          case 2:
            if (!(n === "album")) {
              _context18.n = 4;
              break;
            }
            _context18.n = 3;
            return Re(e, t);
          case 3:
            _t7 = _context18.v;
            _context18.n = 5;
            break;
          case 4:
            _t7 = {
              isEnd: !0,
              data: []
            };
          case 5:
            _t6 = _t7;
          case 6:
            return _context18.a(2, _t6);
        }
      }, _callee18);
    }))();
  },
  getLyric: je,
  getTopLists: Be,
  getTopListDetail: Fe,
  getMusicSheetInfo: Oe,
  getRecommendSheetTags: Ge,
  getRecommendSheetsByTag: Qe,
  importMusicSheet: _e,
  getMusicComments: He
};
