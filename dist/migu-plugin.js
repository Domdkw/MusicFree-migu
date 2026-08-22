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
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = function __copyProps(to, from, except, desc) {
  if (from && _typeof(from) === "object" || typeof from === "function") {
    var _iterator = _createForOfIteratorHelper(__getOwnPropNames(from)),
      _step;
    try {
      var _loop = function _loop() {
        var key = _step.value;
        if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
          get: function get() {
            return from[key];
          },
          enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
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
  return to;
};
var __toESM = function __toESM(mod, isNodeMode, target) {
  return target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
    value: mod,
    enumerable: true
  }) : target, mod);
};

// plugins/index.ts
var import_axios6 = __toESM(require("axios"));

// node_modules/migu-api-enhanced/dist/chunk-QTK2O5KQ.mjs
var qualityList = ["LQ", "PQ", "HQ", "SQ", "ZQ24", "ZQ32", "Z3D", "3D60"];
var e = encodeURI;
var toneUrl = {
  "LQ": e("\u5168\u66F2\u8BD5\u542C/Mp3_64_22_16"),
  "PQ": e("\u6807\u6E05\u9AD8\u6E05/MP3_128_16_Stero"),
  "HQ": e("\u6807\u6E05\u9AD8\u6E05/MP3_320_16_Stero"),
  "SQ": e("\u6B4C\u66F2\u4E0B\u8F7D/flac"),
  "ZQ24": e("\u6B4C\u66F2\u4E0B\u8F7D/flac_24bit"),
  "ZQ32": e("\u6B4C\u66F2\u4E0B\u8F7D/wav_32bit"),
  "Z3D": e("\u6B4C\u66F2\u4E0B\u8F7D/wav_3d"),
  "3D60": e("\u6B4C\u66F2\u4E0B\u8F7D/wav_3d_60s")
  //3D 60s 试听
};
var toneUrlList = Object.entries(toneUrl);
var toneFormat = {
  "LQ": ".mp3",
  "PQ": ".mp3",
  "HQ": ".mp3",
  "SQ": ".flac",
  "ZQ24": ".flac",
  "ZQ32": ".wav",
  "Z3D": ".wav",
  "3D60": ".wav"
};
function isQuality(quality) {
  return qualityList.includes(quality);
}
function getQuality(url) {
  var tone = "";
  if (!tone) {
    for (var i = 0; i < toneUrlList.length; i++) {
      var _toneUrlList$i = _slicedToArray(toneUrlList[i], 2),
        key = _toneUrlList$i[0],
        value = _toneUrlList$i[1];
      if (url.includes(value)) {
        tone = key;
        break;
      }
    }
  }
  return tone;
}
function changeQuality(url, quality, originalQuality) {
  var splitQuery = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : true;
  var originalTone = isQuality(originalQuality) ? originalQuality : getQuality(url);
  if (splitQuery) {
    url = url.split("?")[0];
  }
  if (!isQuality(quality) || !isQuality(originalTone)) {
    return url;
  } else {
    return url.replace(toneUrl[originalTone], toneUrl[quality]).replace(toneFormat[originalTone], toneFormat[quality]);
  }
}

// node_modules/migu-api-enhanced/dist/chunk-H6YB76CZ.mjs
var import_axios = __toESM(require("axios"), 1);
var _fetch = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(url, init) {
    var method, headersRaw, headers, axiosConfig;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          method = ((init == null ? void 0 : init.method) || "GET").toUpperCase();
          headersRaw = init == null ? void 0 : init.headers;
          headers = {};
          if (headersRaw) {
            if (headersRaw instanceof Headers) {
              headersRaw.forEach(function (value, key) {
                headers[key] = value;
              });
            } else if (Array.isArray(headersRaw)) {
              headersRaw.forEach(function (_ref2) {
                var _ref3 = _slicedToArray(_ref2, 2),
                  key = _ref3[0],
                  value = _ref3[1];
                headers[key] = value;
              });
            } else {
              headers = headersRaw;
            }
          }
          axiosConfig = {
            url: url,
            method: method,
            headers: headers,
            params: init == null ? void 0 : init.params,
            maxRedirects: init == null ? void 0 : init.maxRedirects,
            data: init == null ? void 0 : init.body
          };
          if (init == null ? void 0 : init.signal) {
            axiosConfig.signal = init.signal;
          }
          _context.n = 1;
          return (0, import_axios.default)(axiosConfig);
        case 1:
          return _context.a(2, _context.v);
      }
    }, _callee);
  }));
  return function _fetch(_x, _x2) {
    return _ref.apply(this, arguments);
  };
}();
var h5fetch = /*#__PURE__*/function () {
  var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(url, init) {
    var response;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _context2.n = 1;
          return _fetch(url, init);
        case 1:
          response = _context2.v;
          return _context2.a(2, response.data);
      }
    }, _callee2);
  }));
  return function h5fetch(_x3, _x4) {
    return _ref4.apply(this, arguments);
  };
}();

// node_modules/migu-api-enhanced/dist/index.mjs
var import_axios2 = __toESM(require("axios"), 1);
var import_axios3 = __toESM(require("axios"), 1);
var import_axios4 = __toESM(require("axios"), 1);
var import_axios5 = __toESM(require("axios"), 1);
var searchPlaylist = /*#__PURE__*/function () {
  var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(text) {
    var page,
      typeOrder,
      _args3 = arguments;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          page = _args3.length > 1 && _args3[1] !== undefined ? _args3[1] : 1;
          typeOrder = _args3.length > 2 && _args3[2] !== undefined ? _args3[2] : 0;
          _context3.n = 1;
          return h5fetch("https://app.c.nf.migu.cn/bmw/search/music-list/v1.0?pageNo=".concat(page, "&text=").concat(text, "&typeOrder=").concat(typeOrder));
        case 1:
          return _context3.a(2, _context3.v);
      }
    }, _callee3);
  }));
  return function searchPlaylist(_x5) {
    return _ref5.apply(this, arguments);
  };
}();
var getPlaylistSong = /*#__PURE__*/function () {
  var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(playlistId) {
    var page,
      size,
      _args4 = arguments;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          page = _args4.length > 1 && _args4[1] !== undefined ? _args4[1] : 1;
          size = _args4.length > 2 && _args4[2] !== undefined ? _args4[2] : 20;
          _context4.n = 1;
          return h5fetch("https://app.c.nf.migu.cn/MIGUM3.0/resource/playlist/song/v2.0?pageNo=".concat(page, "&pageSize=").concat(size, "&playlistId=").concat(playlistId));
        case 1:
          return _context4.a(2, _context4.v);
      }
    }, _callee4);
  }));
  return function getPlaylistSong(_x6) {
    return _ref6.apply(this, arguments);
  };
}();
var getSingerAlbum = /*#__PURE__*/function () {
  var _ref7 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(singerId) {
    var page,
      _a,
      _b,
      res,
      _args5 = arguments;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          page = _args5.length > 1 && _args5[1] !== undefined ? _args5[1] : 1;
          _context5.n = 1;
          return h5fetch("http://app.c.nf.migu.cn/bmw/singer/album/v1.0?singerId=".concat(singerId, "&pageNo=").concat(page));
        case 1:
          res = _context5.v;
          ((_b = (_a = res == null ? void 0 : res.data) == null ? void 0 : _a.header) == null ? void 0 : _b.nextPageUrl) ? res.data.header.hasNext = true : res.data.header.hasNext = false;
          return _context5.a(2, res);
      }
    }, _callee5);
  }));
  return function getSingerAlbum(_x7) {
    return _ref7.apply(this, arguments);
  };
}();
var getRankIndex = /*#__PURE__*/function () {
  var _ref8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          _context6.n = 1;
          return h5fetch("https://app.c.nf.migu.cn/pc/bmw/rank/rank-index/v1.0");
        case 1:
          return _context6.a(2, _context6.v);
      }
    }, _callee6);
  }));
  return function getRankIndex() {
    return _ref8.apply(this, arguments);
  };
}();
var getRankInfo = /*#__PURE__*/function () {
  var _ref9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(rankId) {
    var page,
      _args7 = arguments;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          page = _args7.length > 1 && _args7[1] !== undefined ? _args7[1] : 1;
          _context7.n = 1;
          return h5fetch("http://app.c.nf.migu.cn/bmw/rank/rank-info/v1.0?pageNo=".concat(page, "&rankId=").concat(rankId));
        case 1:
          return _context7.a(2, _context7.v);
      }
    }, _callee7);
  }));
  return function getRankInfo(_x8) {
    return _ref9.apply(this, arguments);
  };
}();
var getComment = /*#__PURE__*/function () {
  var _ref0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(resourceId) {
    var resourceType,
      size,
      hotCommentStart,
      _args8 = arguments;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          resourceType = _args8.length > 1 && _args8[1] !== undefined ? _args8[1] : 2;
          size = _args8.length > 2 && _args8[2] !== undefined ? _args8[2] : 20;
          hotCommentStart = _args8.length > 3 && _args8[3] !== undefined ? _args8[3] : 0;
          _context8.n = 1;
          return h5fetch("https://u.musicapp.migu.cn/MIGUM3.0/user/comment/stack/v1.0?resourceId=".concat(resourceId, "&resourceType=").concat(resourceType, "&pageSize=").concat(size, "&hotCommentStart=").concat(hotCommentStart, "&platformType=1&commentId=0&queryType=1"));
        case 1:
          return _context8.a(2, _context8.v);
      }
    }, _callee8);
  }));
  return function getComment(_x9) {
    return _ref0.apply(this, arguments);
  };
}();
var getUrlH5V24 = /*#__PURE__*/function () {
  var _ref1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(contentId, copyrightId) {
    var toneFlag,
      _a,
      headers,
      res,
      data,
      _args9 = arguments;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.n) {
        case 0:
          toneFlag = _args9.length > 2 && _args9[2] !== undefined ? _args9[2] : "PQ";
          headers = {
            "birth": "h5page",
            "channel": "014X031",
            "Referer": "https://y.migu.cn/",
            "location-data": "30.6698676660,104.1229614820",
            "location-info": ""
          };
          _context9.n = 1;
          return import_axios3.default.get("https://c.musicapp.migu.cn/strategy/listen-url/h5/v2.4?contentId=".concat(contentId, "&copyrightId=").concat(copyrightId, "&resourceType=2&netType=01&toneFlag=PQ&scene=&lowerQualityContentId=").concat(contentId), {
            headers: headers,
            responseType: "arraybuffer"
          });
        case 1:
          res = _context9.v;
          _context9.n = 2;
          return decryptData2(res.data);
        case 2:
          data = _context9.v;
          if (!(((_a = data == null ? void 0 : data.data) == null ? void 0 : _a.url) === "")) {
            _context9.n = 3;
            break;
          }
          return _context9.a(2, {
            success: false,
            error: "URL \u4E3A\u7A7A"
          });
        case 3:
          data.data.oriUrl = data.data.url || "";
          data.data.url = changeQuality(data.data.url || "", toneFlag, "PQ", true);
          return _context9.a(2, data);
      }
    }, _callee9);
  }));
  return function getUrlH5V24(_x0, _x1) {
    return _ref1.apply(this, arguments);
  };
}();
var SECURE2 = ["Jk8qzuePiJ1qE3mDYhLQ3T73DtDoAhLP"];
function strToUtf8Bytes(e2) {
  return new TextEncoder().encode(e2);
}
function utf8Bytes2str(bytes) {
  var result = [];
  var _iterator2 = _createForOfIteratorHelper(bytes),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var byte = _step2.value;
      if (byte < 16) {
        result.push(String.fromCharCode(byte));
      } else {
        result.push("%");
        result.push(byte.toString(16));
      }
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return decodeURIComponent(result.join(""));
}
function decode(e2, t) {
  if (0 == t.length) return null;
  var n = e2.length;
  if (n < 4) return null;
  if (171 != e2[0] || 205 != e2[1]) return null;
  if (1 != e2[2]) return null;
  for (var r = e2[3], o = strToUtf8Bytes(t), a = o.length, i = new Uint8Array(n - 4), s = 0, c = 4; c < n; c++, s++) i[s] = e2[c] + r - o[s % a];
  return i;
}
var decryptData2 = function decryptData2(ab) {
  var r = decode(new Uint8Array(ab), SECURE2[0]);
  var d = utf8Bytes2str(r);
  return JSON.parse(d);
};
var searchLrc = /*#__PURE__*/function () {
  var _ref10 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(text) {
    var page,
      _args0 = arguments;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.n) {
        case 0:
          page = _args0.length > 1 && _args0[1] !== undefined ? _args0[1] : 1;
          _context0.n = 1;
          return h5fetch("http://app.c.nf.migu.cn/bmw/search/lrc/v1.0?pageNo=".concat(page, "&text=").concat(text));
        case 1:
          return _context0.a(2, _context0.v);
      }
    }, _callee0);
  }));
  return function searchLrc(_x10) {
    return _ref10.apply(this, arguments);
  };
}();
var getLyric = /*#__PURE__*/function () {
  var _ref11 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(contentId) {
    var type,
      types,
      res,
      code,
      data,
      lrc,
      lrcUrl,
      trc,
      trcUrl,
      lrcRes,
      trcRes,
      _args1 = arguments;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.n) {
        case 0:
          type = _args1.length > 1 && _args1[1] !== undefined ? _args1[1] : "lrc";
          if (!(contentId === "")) {
            _context1.n = 1;
            break;
          }
          return _context1.a(2, {
            error: "contentId is empty!",
            success: false
          });
        case 1:
          types = type.split(",");
          if (!(types.length === 0)) {
            _context1.n = 2;
            break;
          }
          return _context1.a(2, {
            error: "types is empty!",
            success: false
          });
        case 2:
          _context1.n = 3;
          return import_axios4.default.get("https://app.u.nf.migu.cn/MIGUM2.0/v1.0/content/resourceinfo.do?resourceId=".concat(contentId, "&resourceType=2"));
        case 3:
          res = _context1.v;
          code = res.data.code.toString() || "";
          data = res.data.resource[0] || {};
          if (!(code !== "000000")) {
            _context1.n = 4;
            break;
          }
          return _context1.a(2, {
            success: false,
            status: res.status,
            error: res.data.info || res.data
          });
        case 4:
          if (!(data.length === 0)) {
            _context1.n = 5;
            break;
          }
          return _context1.a(2, {
            error: "data.length = 0 !",
            success: false,
            data: data
          });
        case 5:
          if (!types.includes("lrc")) {
            _context1.n = 7;
            break;
          }
          lrcUrl = data.lrcUrl || "";
          if (!(lrcUrl !== "")) {
            _context1.n = 7;
            break;
          }
          _context1.n = 6;
          return import_axios4.default.get(lrcUrl);
        case 6:
          lrcRes = _context1.v;
          if (lrcRes.status === 200) {
            lrc = lrcRes.data || "";
          }
        case 7:
          if (!types.includes("trc")) {
            _context1.n = 9;
            break;
          }
          trcUrl = data.trcUrl || "";
          if (!(trcUrl !== "")) {
            _context1.n = 9;
            break;
          }
          _context1.n = 8;
          return import_axios4.default.get(trcUrl);
        case 8:
          trcRes = _context1.v;
          if (trcRes.status === 200) {
            trc = trcRes.data || "";
          }
        case 9:
          return _context1.a(2, {
            success: true,
            lrc: lrc,
            lrcUrl: lrcUrl,
            trc: trc,
            trcUrl: trcUrl
          });
      }
    }, _callee1);
  }));
  return function getLyric(_x11) {
    return _ref11.apply(this, arguments);
  };
}();
var matchPlaylist = /*#__PURE__*/function () {
  var _ref12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(url) {
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.n) {
        case 0:
          url = encodeURIComponent(url);
          _context10.n = 1;
          return h5fetch("http://c.musicapp.migu.cn/v1.0/content/get-import-songList?url=".concat(url));
        case 1:
          return _context10.a(2, _context10.v);
      }
    }, _callee10);
  }));
  return function matchPlaylist(_x12) {
    return _ref12.apply(this, arguments);
  };
}();
var getSquareListByTag = /*#__PURE__*/function () {
  var _ref13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(tagId, page) {
    var _a, _b, _c, _d, _e, res;
    return _regenerator().w(function (_context11) {
      while (1) switch (_context11.n) {
        case 0:
          _context11.n = 1;
          return h5fetch("http://app.c.nf.migu.cn/MIGUM3.0/v1.0/template/musiclistplaza-listbytag?templateVersion=1&tagId=".concat(tagId, "&pageNumber=").concat(page));
        case 1:
          res = _context11.v;
          res.data.contentItemList = ((_c = (_b = (_a = res == null ? void 0 : res.data) == null ? void 0 : _a.contentItemList) == null ? void 0 : _b.itemList) == null ? void 0 : _c.reduce(function (acc, item) {
            if (!item.actionUrl || !item.actionUrl.includes("song-list-info")) {
              return acc;
            }
            item.playlistId = item.actionUrl.split("id=")[1].split("&")[0] || "";
            acc.push(item);
            return acc;
          }, [])) || [];
          res.data.hasNext = res.data.contentItemList.length < 30 ? false : ((_d = res == null ? void 0 : res.data) == null ? void 0 : _d.nextPageUrl) !== void 0 && ((_e = res == null ? void 0 : res.data) == null ? void 0 : _e.nextPageUrl) !== "";
          return _context11.a(2, res);
      }
    }, _callee11);
  }));
  return function getSquareListByTag(_x13, _x14) {
    return _ref13.apply(this, arguments);
  };
}();
var getSquareTag = /*#__PURE__*/function () {
  var _ref14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
    var needMoreTag,
      baseTag,
      moreTag,
      _args12 = arguments;
    return _regenerator().w(function (_context12) {
      while (1) switch (_context12.n) {
        case 0:
          needMoreTag = _args12.length > 0 && _args12[0] !== undefined ? _args12[0] : true;
          _context12.n = 1;
          return h5fetch("https://app.c.nf.migu.cn/pc/bmw/playlist-square/tab/v1.0");
        case 1:
          baseTag = _context12.v;
          if (needMoreTag) {
            _context12.n = 2;
            break;
          }
          return _context12.a(2, baseTag);
        case 2:
          _context12.n = 3;
          return h5fetch("https://app.c.nf.migu.cn/pc/v1.0/template/musiclistplaza-taglist/release");
        case 3:
          moreTag = _context12.v;
          baseTag.data.moreTag = moreTag.data.map(function (item) {
            var _a;
            var title = (_a = item == null ? void 0 : item.header) == null ? void 0 : _a.title;
            var tagList = item == null ? void 0 : item.content.map(function (it) {
              return {
                tagName: it.texts[0],
                tagId: it.texts[1]
              };
            });
            return {
              title: title,
              tagList: tagList
            };
          });
          return _context12.a(2, baseTag);
      }
    }, _callee12);
  }));
  return function getSquareTag() {
    return _ref14.apply(this, arguments);
  };
}();
var getSongInfo = /*#__PURE__*/function () {
  var _ref15 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(contentIds) {
    return _regenerator().w(function (_context13) {
      while (1) switch (_context13.n) {
        case 0:
          contentIds = contentIds.replace(/,/g, "|");
          _context13.n = 1;
          return h5fetch("https://app.c.nf.migu.cn/resource/song/by-contentids/v2.0?contentId=".concat(contentIds));
        case 1:
          return _context13.a(2, _context13.v);
      }
    }, _callee13);
  }));
  return function getSongInfo(_x15) {
    return _ref15.apply(this, arguments);
  };
}();
var getDAlbumSong = /*#__PURE__*/function () {
  var _ref16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(dAlbumId) {
    return _regenerator().w(function (_context14) {
      while (1) switch (_context14.n) {
        case 0:
          _context14.n = 1;
          return h5fetch("https://app.c.nf.migu.cn/MIGUM3.0/resource/dalbum/song/v2.0?dAlbumId=".concat(dAlbumId));
        case 1:
          return _context14.a(2, _context14.v);
      }
    }, _callee14);
  }));
  return function getDAlbumSong(_x16) {
    return _ref16.apply(this, arguments);
  };
}();

// plugins/index.ts
function searchMusic(_x17, _x18) {
  return _searchMusic.apply(this, arguments);
}
function _searchMusic() {
  _searchMusic = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(query, page) {
    var res, data, hasNext, items, list;
    return _regenerator().w(function (_context18) {
      while (1) switch (_context18.n) {
        case 0:
          _context18.n = 1;
          return import_axios6.default.get("http://app.c.nf.migu.cn/bmw/search/song/v1.0?pageNo=".concat(page, "&text=").concat(query));
        case 1:
          res = _context18.v.data;
          data = res.data;
          hasNext = data.hasNext;
          items = data.items;
          list = items.map(function (it) {
            var item = it.song;
            var artistNameList = item.singerList.map(function (t) {
              return t.name;
            });
            item.artistNames = artistNameList.join("/");
            return formatMusicItem(item);
          });
          return _context18.a(2, {
            data: list,
            isEnd: !hasNext
          });
      }
    }, _callee18);
  }));
  return _searchMusic.apply(this, arguments);
}
function formatMusicItem(it) {
  return {
    id: it.contentId,
    title: it.songName,
    artist: it.artistNames,
    album: it.album,
    duration: it.duration,
    artwork: "https://d.musicapp.migu.cn" + it.img3,
    albumId: it.albumId,
    lrc: it.lrcUrl,
    // new
    singerList: it.singerList,
    resourceType: String(it.resourceType),
    mvId: it.mvId,
    ringToneId: it.ringToneId,
    ringCopyrightId: it.ringCopyrightId,
    copyrightId: it.copyrightId,
    playNumDesc: it.playNumDesc
  };
}
function searchPlaylist2(_x19, _x20) {
  return _searchPlaylist.apply(this, arguments);
}
function _searchPlaylist() {
  _searchPlaylist = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(query, page) {
    var res, list;
    return _regenerator().w(function (_context19) {
      while (1) switch (_context19.n) {
        case 0:
          _context19.n = 1;
          return searchPlaylist(query, page);
        case 1:
          res = _context19.v;
          list = res.data.items.map(function (it) {
            var item = it.musicList;
            return {
              id: item.musicListId,
              artist: item.ownerName,
              title: item.title,
              artwork: item.originalImgUrl
            };
          });
          return _context19.a(2, {
            data: list,
            isEnd: !res.data.hasNext
          });
      }
    }, _callee19);
  }));
  return _searchPlaylist.apply(this, arguments);
}
function searchLrc2(_x21, _x22) {
  return _searchLrc.apply(this, arguments);
}
function _searchLrc() {
  _searchLrc = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(query, page) {
    var res, list;
    return _regenerator().w(function (_context20) {
      while (1) switch (_context20.n) {
        case 0:
          _context20.n = 1;
          return searchLrc(query, page);
        case 1:
          res = _context20.v;
          list = res.data.items.map(function (it) {
            var item = it.song;
            var artistNameList = item.singerList.map(function (t) {
              return t.name;
            });
            item.artistNames = artistNameList.join("/");
            return formatMusicItem(item);
          });
          return _context20.a(2, {
            data: list,
            isEnd: !res.data.hasNext
          });
      }
    }, _callee20);
  }));
  return _searchLrc.apply(this, arguments);
}
function searchAlbum(_x23, _x24) {
  return _searchAlbum.apply(this, arguments);
}
function _searchAlbum() {
  _searchAlbum = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(query, page) {
    var res, data, hasNext, items, list;
    return _regenerator().w(function (_context21) {
      while (1) switch (_context21.n) {
        case 0:
          _context21.n = 1;
          return import_axios6.default.get("http://app.c.nf.migu.cn/bmw/search/album/v1.0?pageNo=".concat(page, "&text=").concat(query));
        case 1:
          res = _context21.v.data;
          data = res.data;
          hasNext = data.hasNext;
          items = data.items;
          list = items.map(function (i) {
            var type = Object.keys(i)[0];
            if (type === "album") {
              var item = i.album;
              return formatAlbumItem(item);
            } else if (type === "dalbum") {
              var _item = i.dalbum;
              return {
                id: _item.contentId,
                title: _item.title,
                artist: _item.singer,
                artistId: _item.singerId,
                artwork: _item.imgItems[0].img,
                date: _item.publishDate,
                // new
                resourceType: String(_item.resourceType),
                // need 5
                totalCount: _item.totalCount
              };
            }
          });
          return _context21.a(2, {
            data: list,
            isEnd: !hasNext
          });
      }
    }, _callee21);
  }));
  return _searchAlbum.apply(this, arguments);
}
function formatAlbumItem(it) {
  return {
    id: it.albumId,
    title: it.title,
    artist: it.singer,
    artistId: it.singerId,
    artwork: it.imgItems[0].img,
    date: it.publishDate,
    // new
    resourceType: String(it.resourceType),
    // 2003
    totalCount: it.totalCount
  };
}
function searchSinger(_x25, _x26) {
  return _searchSinger.apply(this, arguments);
}
function _searchSinger() {
  _searchSinger = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(query, page) {
    var res, data, hasNext, items, list;
    return _regenerator().w(function (_context22) {
      while (1) switch (_context22.n) {
        case 0:
          _context22.n = 1;
          return import_axios6.default.get("http://app.c.nf.migu.cn/bmw/search/singer/v2.0?pageNo=".concat(page, "&text=").concat(query));
        case 1:
          res = _context22.v.data;
          data = res.data;
          hasNext = data.hasNext;
          items = data.items;
          list = items.map(function (it) {
            var item = it.singer;
            return formatSingerItem(item);
          });
          return _context22.a(2, {
            data: list,
            isEnd: !hasNext
          });
      }
    }, _callee22);
  }));
  return _searchSinger.apply(this, arguments);
}
function formatSingerItem(it) {
  return {
    id: it.singerId,
    name: it.singer,
    fans: it.followNums,
    description: it.summary,
    //it.detail
    avatar: it.imgs[0].img,
    worksNum: it.songNum,
    //new
    mvNum: it.mvNum,
    albumNum: it.albumNum,
    vrbtNum: it.vrbtNum,
    latestContentId: it.latestContentId,
    columnId: it.columnId,
    videoUserId: it.videoUserId,
    resourceType: it.resourceType
  };
}
function getMediaSource(_x27, _x28) {
  return _getMediaSource.apply(this, arguments);
}
function _getMediaSource() {
  _getMediaSource = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(musicItem, quality) {
    var mgQuality, res, data, _t;
    return _regenerator().w(function (_context23) {
      while (1) switch (_context23.n) {
        case 0:
          mgQuality = "";
          _t = quality;
          _context23.n = _t === "standard" ? 1 : _t === "low" ? 1 : _t === "high" ? 2 : _t === "super" ? 3 : 4;
          break;
        case 1:
          mgQuality = "PQ";
          return _context23.a(3, 5);
        case 2:
          mgQuality = "HQ";
          return _context23.a(3, 5);
        case 3:
          mgQuality = "SQ";
          return _context23.a(3, 5);
        case 4:
          mgQuality = "PQ";
          return _context23.a(3, 5);
        case 5:
          _context23.n = 6;
          return getUrlH5V24(musicItem.id, musicItem.copyrightId || "", mgQuality);
        case 6:
          res = _context23.v;
          data = (res == null ? void 0 : res.data) || {};
          return _context23.a(2, {
            url: (data == null ? void 0 : data.url) || ""
          });
      }
    }, _callee23);
  }));
  return _getMediaSource.apply(this, arguments);
}
function getAlbumSong(_x29, _x30) {
  return _getAlbumSong.apply(this, arguments);
}
function _getAlbumSong() {
  _getAlbumSong = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24(albumItem, page) {
    var _a, res, songList, list;
    return _regenerator().w(function (_context24) {
      while (1) switch (_context24.n) {
        case 0:
          _context24.n = 1;
          return import_axios6.default.get("http://app.c.nf.migu.cn/MIGUM3.0/resource/album/song/v2.0?albumId=".concat(albumItem.id, "&pageNo=").concat(page || 1));
        case 1:
          res = _context24.v.data;
          songList = ((_a = res == null ? void 0 : res.data) == null ? void 0 : _a.songList) || [];
          list = songList.map(function (it) {
            var item = it;
            item.artistNames = item.singerList.map(function (t) {
              return t.name;
            }).join("/");
            return formatAlbumInfoItem(item);
          });
          return _context24.a(2, {
            isEnd: true,
            // 专辑歌曲通常一次性返回
            musicList: list
          });
      }
    }, _callee24);
  }));
  return _getAlbumSong.apply(this, arguments);
}
function formatAlbumInfoItem(it) {
  return {
    id: it.contentId,
    title: it.songName,
    artist: it.artistNames,
    album: it.album,
    duration: it.duration,
    artwork: it.img3,
    albumId: it.albumId,
    lrc: it.lrcUrl,
    // new
    singerList: it.singerList,
    resourceType: String(it.resourceType),
    copyrightId: it.copyrightId
  };
}
function getSingerSong(_x31, _x32) {
  return _getSingerSong.apply(this, arguments);
}
function _getSingerSong() {
  _getSingerSong = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25(artistItem, page) {
    var _a, _b, _c, _d, res, songList, _iterator3, _step3, part, list, _t2;
    return _regenerator().w(function (_context25) {
      while (1) switch (_context25.p = _context25.n) {
        case 0:
          _context25.n = 1;
          return import_axios6.default.get("http://app.c.nf.migu.cn/bmw/singer/song/v1.0?pageNo=".concat(page || 1, "&singerId=").concat(artistItem.id, "&type=1"));
        case 1:
          res = _context25.v.data;
          songList = ((_c = (_b = (_a = res == null ? void 0 : res.data) == null ? void 0 : _a.contents) == null ? void 0 : _b[0]) == null ? void 0 : _c.contents) || [];
          _iterator3 = _createForOfIteratorHelper((_d = res == null ? void 0 : res.data) == null ? void 0 : _d.contents);
          _context25.p = 2;
          _iterator3.s();
        case 3:
          if ((_step3 = _iterator3.n()).done) {
            _context25.n = 5;
            break;
          }
          part = _step3.value;
          if (!((part == null ? void 0 : part.view) === "ZJ-Singer-Song-Scroll")) {
            _context25.n = 4;
            break;
          }
          songList = part.contents;
          return _context25.a(3, 5);
        case 4:
          _context25.n = 3;
          break;
        case 5:
          _context25.n = 7;
          break;
        case 6:
          _context25.p = 6;
          _t2 = _context25.v;
          _iterator3.e(_t2);
        case 7:
          _context25.p = 7;
          _iterator3.f();
          return _context25.f(7);
        case 8:
          if (songList) {
            _context25.n = 9;
            break;
          }
          return _context25.a(2, {
            isEnd: true,
            musicList: []
          });
        case 9:
          list = songList.map(function (it) {
            var songItem = it.songItem;
            songItem.artistNames = songItem.singerList.map(function (t) {
              return t.name;
            }).join("/");
            return formatMusicItem(songItem);
          });
          return _context25.a(2, {
            isEnd: list.length < 20,
            // 假设每页20条
            data: list
          });
      }
    }, _callee25, null, [[2, 6, 7, 8]]);
  }));
  return _getSingerSong.apply(this, arguments);
}
function getSingerAlbum2(_x33, _x34) {
  return _getSingerAlbum.apply(this, arguments);
}
function _getSingerAlbum() {
  _getSingerAlbum = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26(artistItem, page) {
    var _a, _b, res, contents;
    return _regenerator().w(function (_context26) {
      while (1) switch (_context26.n) {
        case 0:
          _context26.n = 1;
          return getSingerAlbum(artistItem.id, page || 1);
        case 1:
          res = _context26.v;
          contents = ((_a = res == null ? void 0 : res.data) == null ? void 0 : _a.contents) || [];
          if (!(contents.length === 0)) {
            _context26.n = 2;
            break;
          }
          return _context26.a(2, {
            isEnd: true,
            data: []
          });
        case 2:
          return _context26.a(2, {
            isEnd: !((_b = res == null ? void 0 : res.data.header) == null ? void 0 : _b.hasNext),
            data: contents.map(function (it) {
              return {
                id: it.resId,
                title: it.txt,
                artist: it.txt2,
                artwork: it.img,
                // new
                resourceType: String(it.resType === "1" ? "5" : "2003")
              };
            })
          });
      }
    }, _callee26);
  }));
  return _getSingerAlbum.apply(this, arguments);
}
function getMusicSheetInfo(_x35, _x36) {
  return _getMusicSheetInfo.apply(this, arguments);
}
function _getMusicSheetInfo() {
  _getMusicSheetInfo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(musicSheetItem, page) {
    var res;
    return _regenerator().w(function (_context27) {
      while (1) switch (_context27.n) {
        case 0:
          _context27.n = 1;
          return getPlaylistSong(musicSheetItem.id, page || 1);
        case 1:
          res = _context27.v;
          if (!res) {
            _context27.n = 2;
            break;
          }
          return _context27.a(2, {
            isEnd: (res == null ? void 0 : res.data.totalCount) - 50 * page <= 0,
            musicList: (res == null ? void 0 : res.data.songList.map(function (it) {
              return formatMusicItem(it);
            })) || []
          });
        case 2:
          return _context27.a(2);
      }
    }, _callee27);
  }));
  return _getMusicSheetInfo.apply(this, arguments);
}
function getLyric2(_x37) {
  return _getLyric.apply(this, arguments);
}
function _getLyric() {
  _getLyric = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28(musicItem) {
    var res;
    return _regenerator().w(function (_context28) {
      while (1) switch (_context28.n) {
        case 0:
          _context28.n = 1;
          return getLyric(musicItem.id, "lrc,trc");
        case 1:
          res = _context28.v;
          if (!res.success) {
            _context28.n = 2;
            break;
          }
          return _context28.a(2, {
            rawLrc: (res == null ? void 0 : res.lrc) || "",
            translation: (res == null ? void 0 : res.trc) || void 0
          });
        case 2:
          return _context28.a(2);
      }
    }, _callee28);
  }));
  return _getLyric.apply(this, arguments);
}
function getTopLists() {
  return _getTopLists.apply(this, arguments);
}
function _getTopLists() {
  _getTopLists = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29() {
    var res;
    return _regenerator().w(function (_context29) {
      while (1) switch (_context29.n) {
        case 0:
          _context29.n = 1;
          return getRankIndex();
        case 1:
          res = _context29.v;
          return _context29.a(2, res.data.contents.map(function (it) {
            var title = it.style;
            var data = it.contents.map(function (t) {
              return {
                title: t.rankName,
                id: t.rankId,
                coverImg: t.imageUrl
              };
            });
            return {
              title: title,
              data: data
            };
          }));
      }
    }, _callee29);
  }));
  return _getTopLists.apply(this, arguments);
}
function getTopListDetail(_x38) {
  return _getTopListDetail.apply(this, arguments);
}
function _getTopListDetail() {
  _getTopListDetail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30(topListItem) {
    var res;
    return _regenerator().w(function (_context30) {
      while (1) switch (_context30.n) {
        case 0:
          _context30.n = 1;
          return getRankInfo(topListItem.id, topListItem.page);
        case 1:
          res = _context30.v;
          if (res) {
            _context30.n = 2;
            break;
          }
          return _context30.a(2, {
            isEnd: true,
            musicList: []
          });
        case 2:
          return _context30.a(2, {
            isEnd: !res.data.hasNextPage,
            musicList: res.data.contents.map(function (it) {
              var song = JSON.parse(it.songData);
              song.artistNames = song.singerList.map(function (t) {
                return t.name;
              }).join("/");
              song.img3 = song.img3.replace("https://d.musicapp.migu.cn", "");
              return formatMusicItem(song);
            }) || []
          });
      }
    }, _callee30);
  }));
  return _getTopListDetail.apply(this, arguments);
}
function getRecommendSheetTags() {
  return _getRecommendSheetTags.apply(this, arguments);
}
function _getRecommendSheetTags() {
  _getRecommendSheetTags = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31() {
    var res, pinned, moreTag;
    return _regenerator().w(function (_context31) {
      while (1) switch (_context31.n) {
        case 0:
          _context31.n = 1;
          return getSquareTag(true);
        case 1:
          res = _context31.v;
          pinned = res.data.contentItemList.map(function (it) {
            return {
              title: it.tagName,
              id: it.tagId
            };
          });
          moreTag = res.data.moreTag.map(function (it) {
            var title = it.title;
            var data = it.tagList.map(function (t) {
              return {
                title: t.tagName,
                id: t.tagId
              };
            });
            return {
              title: title,
              data: data
            };
          });
          return _context31.a(2, {
            pinned: pinned,
            data: moreTag
          });
      }
    }, _callee31);
  }));
  return _getRecommendSheetTags.apply(this, arguments);
}
function getRecommendSheetsByTag(_x39, _x40) {
  return _getRecommendSheetsByTag.apply(this, arguments);
}
function _getRecommendSheetsByTag() {
  _getRecommendSheetsByTag = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32(tagItem, page) {
    var defaultTagId, tags, res;
    return _regenerator().w(function (_context32) {
      while (1) switch (_context32.n) {
        case 0:
          if (tagItem.id) {
            _context32.n = 2;
            break;
          }
          _context32.n = 1;
          return getSquareTag(false);
        case 1:
          tags = _context32.v;
          defaultTagId = tags == null ? void 0 : tags.data.contentItemList[0].tagId;
        case 2:
          _context32.n = 3;
          return getSquareListByTag(tagItem.id || defaultTagId, page || 1);
        case 3:
          res = _context32.v;
          if (res) {
            _context32.n = 4;
            break;
          }
          return _context32.a(2, {
            isEnd: true,
            musicList: []
          });
        case 4:
          return _context32.a(2, {
            isEnd: !res.data.hasNext,
            data: res.data.contentItemList.map(function (it) {
              it.playDesc = it.playNum;
              if (it.playDesc.includes("\u4E07")) {
                it.playNum = Number(it.playDesc.split("\u4E07")[0]) * 1e4;
              } else if (it.playDesc.includes("\u5343")) {
                it.playNum = Number(it.playDesc.split("\u5343")[0]) * 1e3;
              } else {
                it.playNum = Number(it.playDesc);
              }
              return {
                id: it.playlistId,
                title: it.title,
                artwork: it.imageUrl,
                playCount: it.playNum
              };
            }) || []
          });
      }
    }, _callee32);
  }));
  return _getRecommendSheetsByTag.apply(this, arguments);
}
function importMusicSheet(_x41) {
  return _importMusicSheet.apply(this, arguments);
}
function _importMusicSheet() {
  _importMusicSheet = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33(urlLike) {
    var res, contents, resinfo;
    return _regenerator().w(function (_context33) {
      while (1) switch (_context33.n) {
        case 0:
          if (!(!urlLike.startsWith("http://") && !urlLike.startsWith("https://"))) {
            _context33.n = 1;
            break;
          }
          return _context33.a(2, []);
        case 1:
          _context33.n = 2;
          return matchPlaylist(urlLike);
        case 2:
          res = _context33.v;
          if (!(res.data.successCount === 0)) {
            _context33.n = 3;
            break;
          }
          return _context33.a(2, []);
        case 3:
          contents = res.data.haveCopyrightSongs.map(function (it) {
            return it.contentId;
          }).join(",") || "";
          if (contents) {
            _context33.n = 4;
            break;
          }
          return _context33.a(2, []);
        case 4:
          _context33.n = 5;
          return getSongInfo(contents);
        case 5:
          resinfo = _context33.v;
          if (resinfo.data) {
            _context33.n = 6;
            break;
          }
          return _context33.a(2, []);
        case 6:
          return _context33.a(2, resinfo.data.map(function (it) {
            it.artistNames = it.singerList.map(function (t) {
              return t.name;
            }).join("/");
            return formatMusicItem(it);
          }));
      }
    }, _callee33);
  }));
  return _importMusicSheet.apply(this, arguments);
}
function getMusicComments(_x42) {
  return _getMusicComments.apply(this, arguments);
}
function _getMusicComments() {
  _getMusicComments = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34(musicItem) {
    var _a, _b, _c, res, formatCommentItem;
    return _regenerator().w(function (_context34) {
      while (1) switch (_context34.n) {
        case 0:
          formatCommentItem = function _formatCommentItem(it) {
            var _a2;
            return {
              id: it.commentId,
              nickName: it.user.nickName,
              avatar: it.user.middleIcon,
              comment: it.commentInfo,
              like: it.opNumItem.thumbNum,
              replies: ((_a2 = it == null ? void 0 : it.replyComments) == null ? void 0 : _a2.map(function (t) {
                return {
                  id: t.replyId,
                  nickName: t.user.nickName,
                  avatar: t.user.middleIcon,
                  comment: t.replyInfo,
                  like: t.haveThumb
                };
              })) || []
            };
          };
          _context34.n = 1;
          return getComment(musicItem.id, 2, 50);
        case 1:
          res = _context34.v;
          if (res.data.hotComments) {
            _context34.n = 2;
            break;
          }
          return _context34.a(2, {
            isEnd: true,
            data: []
          });
        case 2:
          return _context34.a(2, {
            isEnd: true,
            data: ((_c = res.data.hotComments) == null ? void 0 : _c.map(formatCommentItem).concat((_b = (_a = res == null ? void 0 : res.data) == null ? void 0 : _a.comments) == null ? void 0 : _b.map(formatCommentItem))) || []
          });
      }
    }, _callee34);
  }));
  return _getMusicComments.apply(this, arguments);
}
function getDalbumSong(_x43, _x44) {
  return _getDalbumSong.apply(this, arguments);
}
function _getDalbumSong() {
  _getDalbumSong = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee35(dalbumItem, page) {
    var _a, res;
    return _regenerator().w(function (_context35) {
      while (1) switch (_context35.n) {
        case 0:
          _context35.n = 1;
          return getDAlbumSong(dalbumItem.id);
        case 1:
          res = _context35.v;
          return _context35.a(2, {
            isEnd: true,
            musicList: ((_a = res == null ? void 0 : res.data) == null ? void 0 : _a.songList.map(function (it) {
              it.artistNames = it.singerList.map(function (t) {
                return t.name;
              }).join("/");
              return formatMusicItem(it);
            })) || []
          });
      }
    }, _callee35);
  }));
  return _getDalbumSong.apply(this, arguments);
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
    // 导入歌单浮层上的提示
    importMusicSheet: ["\u82E5\u53EA\u5BFC\u5165\u4E86\u90E8\u5206\u6B4C\u66F2\uFF0C\u4EE3\u8868\u54AA\u5495\u97F3\u4E50\u6CA1\u6709\u6B64\u6B4C\u66F2\u7684\u7248\u6743\uFF0C\u65E0\u6CD5\u64AD\u653E\u3002\u5176\u4ED6\u95EE\u9898\u8BF7\u54A8\u8BE2560952574"]
  },
  search: function search(query, page, type) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15() {
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.n) {
          case 0:
            query = encodeURIComponent(query);
            if (!(type === "music")) {
              _context15.n = 2;
              break;
            }
            _context15.n = 1;
            return searchMusic(query, page);
          case 1:
            return _context15.a(2, _context15.v);
          case 2:
            if (!(type === "album")) {
              _context15.n = 4;
              break;
            }
            _context15.n = 3;
            return searchAlbum(query, page);
          case 3:
            return _context15.a(2, _context15.v);
          case 4:
            if (!(type === "artist")) {
              _context15.n = 6;
              break;
            }
            _context15.n = 5;
            return searchSinger(query, page);
          case 5:
            return _context15.a(2, _context15.v);
          case 6:
            if (!(type === "sheet")) {
              _context15.n = 8;
              break;
            }
            _context15.n = 7;
            return searchPlaylist2(query, page);
          case 7:
            return _context15.a(2, _context15.v);
          case 8:
            if (!(type === "lyric")) {
              _context15.n = 10;
              break;
            }
            _context15.n = 9;
            return searchLrc2(query, page);
          case 9:
            return _context15.a(2, _context15.v);
          case 10:
            return _context15.a(2, {
              data: [],
              isEnd: true
            });
        }
      }, _callee15);
    }))();
  },
  getMediaSource: getMediaSource,
  getAlbumInfo: function getAlbumInfo(albumItem, page) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16() {
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.n) {
          case 0:
            if (!(albumItem.resourceType === "2003")) {
              _context16.n = 2;
              break;
            }
            _context16.n = 1;
            return getAlbumSong(albumItem, page);
          case 1:
            return _context16.a(2, _context16.v);
          case 2:
            if (!(albumItem.resourceType === "5")) {
              _context16.n = 4;
              break;
            }
            _context16.n = 3;
            return getDalbumSong(albumItem, page);
          case 3:
            return _context16.a(2, _context16.v);
          case 4:
            return _context16.a(2);
        }
      }, _callee16);
    }))();
  },
  getArtistWorks: function getArtistWorks(artistItem, page, type) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17() {
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.n) {
          case 0:
            if (!(type === "music")) {
              _context17.n = 2;
              break;
            }
            _context17.n = 1;
            return getSingerSong(artistItem, page);
          case 1:
            return _context17.a(2, _context17.v);
          case 2:
            if (!(type === "album")) {
              _context17.n = 4;
              break;
            }
            _context17.n = 3;
            return getSingerAlbum2(artistItem, page);
          case 3:
            return _context17.a(2, _context17.v);
          case 4:
            return _context17.a(2, {
              isEnd: true,
              data: []
            });
          case 5:
            return _context17.a(2);
        }
      }, _callee17);
    }))();
  },
  getLyric: getLyric2,
  getTopLists: getTopLists,
  getTopListDetail: getTopListDetail,
  getMusicSheetInfo: getMusicSheetInfo,
  getRecommendSheetTags: getRecommendSheetTags,
  getRecommendSheetsByTag: getRecommendSheetsByTag,
  importMusicSheet: importMusicSheet,
  getMusicComments: getMusicComments
};
