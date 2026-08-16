function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var T = Object.create;
var b = Object.defineProperty;
var P = Object.getOwnPropertyDescriptor;
var $ = Object.getOwnPropertyNames;
var A = Object.getPrototypeOf,
  D = Object.prototype.hasOwnProperty;
var E = function E(t, n, e, r) {
  if (n && _typeof(n) == "object" || typeof n == "function") {
    var _iterator = _createForOfIteratorHelper($(n)),
      _step;
    try {
      var _loop = function _loop() {
        var s = _step.value;
        !D.call(t, s) && s !== e && b(t, s, {
          get: function get() {
            return n[s];
          },
          enumerable: !(r = P(n, s)) || r.enumerable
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
  return t;
};
var d = function d(t, n, e) {
  return e = t != null ? T(A(t)) : {}, E(n || !t || !t.__esModule ? b(e, "default", {
    value: t,
    enumerable: !0
  }) : e, t);
};
var g = d(require("axios"));
var y = d(require("axios")),
  w = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(t) {
      var n, e, r, s, a;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (!(t === "")) {
              _context.n = 1;
              break;
            }
            return _context.a(2, {
              error: "contentId is empty!",
              success: !1
            });
          case 1:
            _context.n = 2;
            return y.default.get("https://app.c.nf.migu.cn/resource/song/by-contentids/v2.0?contentId=".concat(t));
          case 2:
            n = _context.v;
            e = n.data.code.toString() || "";
            r = n.data.data || [];
            if (!(e !== "000000")) {
              _context.n = 3;
              break;
            }
            return _context.a(2, {
              success: !1,
              status: n.status,
              error: n.data.info || n.data
            });
          case 3:
            if (!(r.length === 0)) {
              _context.n = 4;
              break;
            }
            return _context.a(2, {
              error: "data.length = 0 !",
              success: !1,
              data: r
            });
          case 4:
            s = r[0].lrcUrl || "";
            if (!(s === "")) {
              _context.n = 5;
              break;
            }
            return _context.a(2, {
              error: "lrcUrl is empty!",
              success: !1,
              data: r
            });
          case 5:
            _context.n = 6;
            return y.default.get(s);
          case 6:
            a = _context.v;
            return _context.a(2, a.status !== 200 ? {
              success: !1,
              status: a.status,
              error: "lrcRes.status !== 200 !",
              data: r
            } : {
              success: !0,
              lrc: a.data || "",
              lrcUrl: s
            });
        }
      }, _callee);
    }));
    return function w(_x) {
      return _ref.apply(this, arguments);
    };
  }();
var L = d(require("axios"));
var M = ["LQ", "PQ", "HQ", "SQ", "ZQ24", "ZQ32", "Z3D", "3D60"],
  u = encodeURI,
  I = {
    LQ: u("\u5168\u66F2\u8BD5\u542C/Mp3_64_22_16"),
    PQ: u("\u6807\u6E05\u9AD8\u6E05/MP3_128_16_Stero"),
    HQ: u("\u6807\u6E05\u9AD8\u6E05/MP3_320_16_Stero"),
    SQ: u("\u6B4C\u66F2\u4E0B\u8F7D/flac"),
    ZQ24: u("\u6B4C\u66F2\u4E0B\u8F7D/flac_24bit"),
    ZQ32: u("\u6B4C\u66F2\u4E0B\u8F7D/wav_32bit"),
    Z3D: u("\u6B4C\u66F2\u4E0B\u8F7D/wav_3d"),
    "3D60": u("\u6B4C\u66F2\u4E0B\u8F7D/wav_3d_60s")
  },
  x = Object.entries(I),
  N = {
    LQ: ".mp3",
    PQ: ".mp3",
    HQ: ".mp3",
    SQ: ".flac",
    ZQ24: ".flac",
    ZQ32: ".wav",
    Z3D: ".wav",
    "3D60": ".wav"
  };
function h(t) {
  return M.includes(t);
}
function _(t) {
  var n = "";
  if (!n) for (var e = 0; e < x.length; e++) {
    var _x$e = _slicedToArray(x[e], 2),
      r = _x$e[0],
      s = _x$e[1];
    if (t.includes(s)) {
      n = r;
      break;
    }
  }
  return n;
}
function Q(t, n, e) {
  var r = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !0;
  var s = h(e) ? e : _(t);
  return r && (t = t.split("?")[0]), !h(n) || !h(s) ? t : t.replace(I[s], I[n]).replace(N[s], N[n]);
}
var v = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(t, n) {
      var e,
        i,
        r,
        s,
        a,
        _args2 = arguments;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            e = _args2.length > 2 && _args2[2] !== undefined ? _args2[2] : "PQ";
            r = {
              birth: "h5page",
              channel: "014X031",
              Referer: "https://y.migu.cn/",
              "location-data": "30.6698676660,104.1229614820",
              "location-info": ""
            };
            _context2.n = 1;
            return L.default.get("https://c.musicapp.migu.cn/strategy/listen-url/h5/v2.4?contentId=".concat(t, "&copyrightId=").concat(n, "&resourceType=2&netType=01&toneFlag=PQ&scene=&lowerQualityContentId=").concat(t), {
              headers: r,
              responseType: "arraybuffer"
            });
          case 1:
            s = _context2.v;
            _context2.n = 2;
            return q(s.data);
          case 2:
            a = _context2.v;
            return _context2.a(2, ((i = a == null ? void 0 : a.data) == null ? void 0 : i.url) === "" ? {
              success: !1,
              error: "URL \u4E3A\u7A7A"
            } : (a.data.oriUrl = a.data.url || "", a.data.url = Q(a.data.url || "", e, "PQ", !0), a));
        }
      }, _callee2);
    }));
    return function v(_x2, _x3) {
      return _ref2.apply(this, arguments);
    };
  }(),
  H = ["Jk8qzuePiJ1qE3mDYhLQ3T73DtDoAhLP"];
function Z(t) {
  return new TextEncoder().encode(t);
}
function j(t) {
  var n = [];
  var _iterator2 = _createForOfIteratorHelper(t),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var e = _step2.value;
      e < 16 ? n.push(String.fromCharCode(e)) : (n.push("%"), n.push(e.toString(16)));
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return decodeURIComponent(n.join(""));
}
function F(t, n) {
  if (n.length == 0) return null;
  var e = t.length;
  if (e < 4 || t[0] != 171 || t[1] != 205 || t[2] != 1) return null;
  for (var r = t[3], s = Z(n), a = s.length, i = new Uint8Array(e - 4), o = 0, c = 4; c < e; c++, o++) i[o] = t[c] + r - s[o % a];
  return i;
}
var q = function q(t) {
  var n = F(new Uint8Array(t), H[0]),
    e = j(n);
  return JSON.parse(e);
};
var R = d(require("axios")),
  J = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(t, n) {
      var e, r, s, a;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            e = ((n == null ? void 0 : n.method) || "GET").toUpperCase(), r = n == null ? void 0 : n.headers, s = {};
            r && (r instanceof Headers ? r.forEach(function (i, o) {
              s[o] = i;
            }) : Array.isArray(r) ? r.forEach(function (_ref4) {
              var _ref5 = _slicedToArray(_ref4, 2),
                i = _ref5[0],
                o = _ref5[1];
              s[i] = o;
            }) : s = r);
            a = {
              url: t,
              method: e,
              headers: s,
              params: n == null ? void 0 : n.params,
              maxRedirects: n == null ? void 0 : n.maxRedirects,
              data: n == null ? void 0 : n.body
            };
            n != null && n.signal && (a.signal = n.signal);
            _context3.n = 1;
            return (0, R.default)(a);
          case 1:
            return _context3.a(2, _context3.v);
        }
      }, _callee3);
    }));
    return function J(_x4, _x5) {
      return _ref3.apply(this, arguments);
    };
  }(),
  m = /*#__PURE__*/function () {
    var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(t, n) {
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _context4.n = 1;
            return J(t, n);
          case 1:
            return _context4.a(2, _context4.v.data);
        }
      }, _callee4);
    }));
    return function m(_x6, _x7) {
      return _ref6.apply(this, arguments);
    };
  }();
var k = /*#__PURE__*/function () {
  var _ref7 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          _context5.n = 1;
          return m("https://app.u.nf.migu.cn/bmw/rank/rank-index/v2.0");
        case 1:
          return _context5.a(2, _context5.v);
      }
    }, _callee5);
  }));
  return function k() {
    return _ref7.apply(this, arguments);
  };
}();
var U = /*#__PURE__*/function () {
  var _ref8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(t) {
    var n,
      _args6 = arguments;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          n = _args6.length > 1 && _args6[1] !== undefined ? _args6[1] : 1;
          _context6.n = 1;
          return m("http://app.c.nf.migu.cn/bmw/rank/rank-info/v1.0?pageNo=".concat(n, "&rankId=").concat(t));
        case 1:
          return _context6.a(2, _context6.v);
      }
    }, _callee6);
  }));
  return function U(_x8) {
    return _ref8.apply(this, arguments);
  };
}();
var C = /*#__PURE__*/function () {
  var _ref9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(t) {
    var n,
      e,
      _args7 = arguments;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          n = _args7.length > 1 && _args7[1] !== undefined ? _args7[1] : 1;
          e = _args7.length > 2 && _args7[2] !== undefined ? _args7[2] : 20;
          _context7.n = 1;
          return m("https://app.c.nf.migu.cn/MIGUM3.0/resource/playlist/song/v2.0?pageNo=".concat(n, "&pageSize=").concat(e, "&playlistId=").concat(t));
        case 1:
          return _context7.a(2, _context7.v);
      }
    }, _callee7);
  }));
  return function C(_x9) {
    return _ref9.apply(this, arguments);
  };
}();
function z(_x0, _x1) {
  return _z.apply(this, arguments);
}
function _z() {
  _z = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(t, n) {
    var r, s;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.n) {
        case 0:
          _context9.n = 1;
          return g.default.get("http://app.c.nf.migu.cn/bmw/search/song/v1.0?pageNo=".concat(n, "&text=").concat(t));
        case 1:
          r = _context9.v.data.data;
          s = r.hasNext;
          return _context9.a(2, {
            data: r.items.map(function (o) {
              var c = o.song,
                f = c.singerList.map(function (l) {
                  return l.name;
                });
              return c.artistNames = f.join("/"), p(c);
            }),
            isEnd: !s
          });
      }
    }, _callee9);
  }));
  return _z.apply(this, arguments);
}
function p(t) {
  return {
    id: t.contentId,
    title: t.songName,
    artist: t.artistNames,
    album: t.album,
    duration: t.duration,
    artwork: "https://d.musicapp.migu.cn" + t.img3,
    albumId: t.albumId,
    lrc: t.lrcUrl,
    singerList: t.singerList,
    resourceType: t.resourceType,
    mvId: t.mvId,
    ringToneId: t.ringToneId,
    ringCopyrightId: t.ringCopyrightId,
    copyrightId: t.copyrightId,
    playNumDesc: t.playNumDesc
  };
}
function B(_x10, _x11) {
  return _B.apply(this, arguments);
}
function _B() {
  _B = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(t, n) {
    var r, s;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.n) {
        case 0:
          _context0.n = 1;
          return g.default.get("http://app.c.nf.migu.cn/bmw/search/album/v1.0?pageNo=".concat(n, "&text=").concat(t));
        case 1:
          r = _context0.v.data.data;
          s = r.hasNext;
          return _context0.a(2, {
            data: r.items.filter(function (o) {
              return o.album !== void 0;
            }).map(function (o) {
              var c = o.album;
              return G(c);
            }),
            isEnd: !s
          });
      }
    }, _callee0);
  }));
  return _B.apply(this, arguments);
}
function G(t) {
  return {
    id: t.albumId,
    title: t.title,
    artist: t.singer,
    artistId: t.singerId,
    artwork: t.imgItems[0].img,
    date: t.publishDate,
    resourceType: t.resourceType,
    totalCount: t.totalCount
  };
}
function O(_x12, _x13) {
  return _O.apply(this, arguments);
}
function _O() {
  _O = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(t, n) {
    var r, s;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.n) {
        case 0:
          _context1.n = 1;
          return g.default.get("http://app.c.nf.migu.cn/bmw/search/singer/v2.0?pageNo=".concat(n, "&text=").concat(t));
        case 1:
          r = _context1.v.data.data;
          s = r.hasNext;
          return _context1.a(2, {
            data: r.items.map(function (o) {
              var c = o.singer;
              return V(c);
            }),
            isEnd: !s
          });
      }
    }, _callee1);
  }));
  return _O.apply(this, arguments);
}
function V(t) {
  return {
    id: t.singerId,
    name: t.singer,
    fans: t.followNums,
    description: t.summary,
    avatar: t.imgs[0].img,
    worksNum: t.songNum,
    mvNum: t.mvNum,
    albumNum: t.albumNum,
    vrbtNum: t.vrbtNum,
    latestContentId: t.latestContentId,
    columnId: t.columnId,
    videoUserId: t.videoUserId,
    resourceType: t.resourceType
  };
}
function K(_x14, _x15) {
  return _K.apply(this, arguments);
}
function _K() {
  _K = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(t, n) {
    var e, r, s, _t4;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.n) {
        case 0:
          e = "";
          _t4 = n;
          _context10.n = _t4 === "standard" ? 1 : _t4 === "low" ? 1 : _t4 === "high" ? 2 : _t4 === "super" ? 3 : 4;
          break;
        case 1:
          e = "PQ";
          return _context10.a(3, 5);
        case 2:
          e = "HQ";
          return _context10.a(3, 5);
        case 3:
          e = "SQ";
          return _context10.a(3, 5);
        case 4:
          e = "PQ";
          return _context10.a(3, 5);
        case 5:
          _context10.n = 6;
          return v(t.id, t.copyrightId || "", e);
        case 6:
          r = _context10.v;
          s = (r == null ? void 0 : r.data) || {};
          return _context10.a(2, {
            url: (s == null ? void 0 : s.url) || ""
          });
      }
    }, _callee10);
  }));
  return _K.apply(this, arguments);
}
function W(_x16, _x17) {
  return _W.apply(this, arguments);
}
function _W() {
  _W = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(t, n) {
    var a, e;
    return _regenerator().w(function (_context11) {
      while (1) switch (_context11.n) {
        case 0:
          _context11.n = 1;
          return g.default.get("http://app.c.nf.migu.cn/MIGUM3.0/resource/album/song/v2.0?albumId=".concat(t.id, "&pageNo=").concat(n || 1));
        case 1:
          e = _context11.v.data;
          return _context11.a(2, {
            isEnd: !0,
            musicList: (((a = e == null ? void 0 : e.data) == null ? void 0 : a.songList) || []).map(function (i) {
              var o = i;
              return o.artistNames = o.singerList.map(function (c) {
                return c.name;
              }).join("/"), X(o);
            })
          });
      }
    }, _callee11);
  }));
  return _W.apply(this, arguments);
}
function X(t) {
  return {
    id: t.contentId,
    title: t.songName,
    artist: t.artistNames,
    album: t.album,
    duration: t.duration,
    artwork: t.img3,
    albumId: t.albumId,
    lrc: t.lrcUrl,
    singerList: t.singerList,
    resourceType: t.resourceType,
    copyrightId: t.copyrightId
  };
}
function Y(_x18, _x19, _x20) {
  return _Y.apply(this, arguments);
}
function _Y() {
  _Y = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(t, n, e) {
    var i, o, c, r, a;
    return _regenerator().w(function (_context12) {
      while (1) switch (_context12.n) {
        case 0:
          _context12.n = 1;
          return g.default.get("http://app.c.nf.migu.cn/bmw/singer/song/v1.0?pageNo=".concat(n || 1, "&singerId=").concat(t.id, "&type=1"));
        case 1:
          r = _context12.v.data;
          a = (((c = (o = (i = r == null ? void 0 : r.data) == null ? void 0 : i.contents) == null ? void 0 : o[0]) == null ? void 0 : c.contents) || []).map(function (f) {
            var l = f.songItem;
            return l.artistNames = l.singerList.map(function (S) {
              return S.name;
            }).join("/"), p(l);
          });
          return _context12.a(2, {
            isEnd: a.length < 20,
            data: a
          });
      }
    }, _callee12);
  }));
  return _Y.apply(this, arguments);
}
function tt(_x21, _x22) {
  return _tt.apply(this, arguments);
}
function _tt() {
  _tt = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(t, n) {
    var e;
    return _regenerator().w(function (_context13) {
      while (1) switch (_context13.n) {
        case 0:
          _context13.n = 1;
          return C(t.id, n || 1);
        case 1:
          e = _context13.v;
          if (!e) {
            _context13.n = 2;
            break;
          }
          return _context13.a(2, {
            isEnd: (e == null ? void 0 : e.data.totalCount) - 50 * n <= 0,
            musicList: (e == null ? void 0 : e.data.songList.map(function (r) {
              return p(r);
            })) || []
          });
        case 2:
          return _context13.a(2);
      }
    }, _callee13);
  }));
  return _tt.apply(this, arguments);
}
function nt(_x23) {
  return _nt.apply(this, arguments);
}
function _nt() {
  _nt = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(t) {
    var n;
    return _regenerator().w(function (_context14) {
      while (1) switch (_context14.n) {
        case 0:
          _context14.n = 1;
          return w(t.id);
        case 1:
          n = _context14.v;
          if (!n.success) {
            _context14.n = 2;
            break;
          }
          return _context14.a(2, {
            rawLrc: (n == null ? void 0 : n.lrc) || ""
          });
        case 2:
          return _context14.a(2);
      }
    }, _callee14);
  }));
  return _nt.apply(this, arguments);
}
function et() {
  return _et.apply(this, arguments);
}
function _et() {
  _et = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15() {
    return _regenerator().w(function (_context15) {
      while (1) switch (_context15.n) {
        case 0:
          _context15.n = 1;
          return k();
        case 1:
          return _context15.a(2, _context15.v.data.contents.map(function (n) {
            var e = n.style,
              r = n.contents.map(function (s) {
                return {
                  title: s.rankName,
                  id: s.rankId,
                  coverImg: s.imageUrl
                };
              });
            return {
              title: e,
              data: r
            };
          }));
      }
    }, _callee15);
  }));
  return _et.apply(this, arguments);
}
function rt(_x24) {
  return _rt.apply(this, arguments);
}
function _rt() {
  _rt = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(t) {
    var n;
    return _regenerator().w(function (_context16) {
      while (1) switch (_context16.n) {
        case 0:
          _context16.n = 1;
          return U(t.id, t.page);
        case 1:
          n = _context16.v;
          return _context16.a(2, n ? {
            isEnd: !n.data.hasNextPage,
            musicList: n.data.contents.map(function (e) {
              var r = JSON.parse(e.songData);
              return r.artistNames = r.singerList.map(function (s) {
                return s.name;
              }).join("/"), r.img3 = r.img3.replace("https://d.musicapp.migu.cn", ""), p(r);
            }) || []
          } : {
            isEnd: !0,
            musicList: []
          });
      }
    }, _callee16);
  }));
  return _rt.apply(this, arguments);
}
module.exports = {
  platform: "Migu",
  version: "0.1.1",
  author: "Domdkw",
  primaryKey: ["id", "singerId", "albumId", "copyrightId", "resourceType", "toneFlag", "totalCount"],
  cacheControl: "cache",
  srcUrl: "https://gitee.com/Domdkw/MusicFree-migu/raw/master/dist/migu-plugin.js",
  search: function search(t, n, e) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
      var _t, _t2, _t3;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.n) {
          case 0:
            t = encodeURIComponent(t);
            if (!(e === "music")) {
              _context8.n = 2;
              break;
            }
            _context8.n = 1;
            return z(t, n);
          case 1:
            _t = _context8.v;
            _context8.n = 9;
            break;
          case 2:
            if (!(e === "album")) {
              _context8.n = 4;
              break;
            }
            _context8.n = 3;
            return B(t, n);
          case 3:
            _t2 = _context8.v;
            _context8.n = 8;
            break;
          case 4:
            if (!(e === "artist")) {
              _context8.n = 6;
              break;
            }
            _context8.n = 5;
            return O(t, n);
          case 5:
            _t3 = _context8.v;
            _context8.n = 7;
            break;
          case 6:
            _t3 = {
              data: [],
              isEnd: !0
            };
          case 7:
            _t2 = _t3;
          case 8:
            _t = _t2;
          case 9:
            return _context8.a(2, _t);
        }
      }, _callee8);
    }))();
  },
  getMediaSource: K,
  getAlbumInfo: W,
  getArtistWorks: Y,
  getLyric: nt,
  getTopLists: et,
  getTopListDetail: rt,
  getMusicSheetInfo: tt
};
