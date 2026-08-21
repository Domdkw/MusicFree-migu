function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n3 = 0, F = function F() {}; return { s: F, n: function n() { return _n3 >= r.length ? { done: !0 } : { done: !1, value: r[_n3++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var Se = Object.create;
var Z = Object.defineProperty;
var Te = Object.getOwnPropertyDescriptor;
var Me = Object.getOwnPropertyNames;
var Pe = Object.getPrototypeOf,
  Ue = Object.prototype.hasOwnProperty;
var Ce = function Ce(e, t, n, a) {
  if (t && _typeof(t) == "object" || typeof t == "function") {
    var _iterator = _createForOfIteratorHelper(Me(t)),
      _step;
    try {
      var _loop = function _loop() {
        var r = _step.value;
        !Ue.call(e, r) && r !== n && Z(e, r, {
          get: function get() {
            return t[r];
          },
          enumerable: !(a = Te(t, r)) || a.enumerable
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
var y = function y(e, t, n) {
  return n = e != null ? Se(Pe(e)) : {}, Ce(t || !e || !e.__esModule ? Z(n, "default", {
    value: e,
    enumerable: !0
  }) : n, e);
};
var T = y(require("axios"));
var oe = y(require("axios"), 1),
  pe = y(require("axios"), 1),
  me = y(require("axios"), 1),
  ge = y(require("axios"), 1),
  A = y(require("crypto"), 1),
  O = y(require("axios"), 1),
  x = y(require("axios"), 1),
  de = y(require("crypto"), 1),
  B = y(require("axios"), 1),
  M = y(require("axios"), 1),
  Ie = y(require("axios"), 1),
  be = y(require("crypto"), 1),
  $e = Object.defineProperty,
  se = function se(e, t) {
    for (var n in t) $e(e, n, {
      get: t[n],
      enumerable: !0
    });
  },
  Ne = {};
se(Ne, {
  YDRZ: function YDRZ() {
    return D;
  },
  addFollower: function addFollower() {
    return On;
  },
  addSongToMyList: function addSongToMyList() {
    return yn;
  },
  addUserCollect: function addUserCollect() {
    return sn;
  },
  addUserMyList: function addUserMyList() {
    return mn;
  },
  checkCanListen: function checkCanListen() {
    return et;
  },
  checkToken: function checkToken() {
    return bt;
  },
  deleteCloudMusic: function deleteCloudMusic() {
    return Wn;
  },
  deleteComment: function deleteComment() {
    return aa;
  },
  dislikeSong: function dislikeSong() {
    return un;
  },
  editUserMyList: function editUserMyList() {
    return pn;
  },
  emojiAction: function emojiAction() {
    return zn;
  },
  getActivities: function getActivities() {
    return fa;
  },
  getAiBeanCount: function getAiBeanCount() {
    return ca;
  },
  getAiBeanSignStatus: function getAiBeanSignStatus() {
    return ia;
  },
  getAlbumInfo: function getAlbumInfo() {
    return He;
  },
  getAlbumSong: function getAlbumSong() {
    return qe;
  },
  getCloudDLUrl: function getCloudDLUrl() {
    return pa;
  },
  getCloudUploadUrl: function getCloudUploadUrl() {
    return na;
  },
  getCloudUrl: function getCloudUrl() {
    return Qn;
  },
  getColumnInfo: function getColumnInfo() {
    return hn;
  },
  getComment: function getComment() {
    return Q;
  },
  getConcertComment: function getConcertComment() {
    return Sn;
  },
  getConcertDetail: function getConcertDetail() {
    return bn;
  },
  getConcertInfo: function getConcertInfo() {
    return kn;
  },
  getConcertRecommendMv: function getConcertRecommendMv() {
    return Mn;
  },
  getConcertUrl: function getConcertUrl() {
    return In;
  },
  getDAlbumInfo: function getDAlbumInfo() {
    return ya;
  },
  getDAlbumPay: function getDAlbumPay() {
    return va;
  },
  getDAlbumSong: function getDAlbumSong() {
    return X;
  },
  getDLUrlV1: function getDLUrlV1() {
    return Hn;
  },
  getEmojiNum: function getEmojiNum() {
    return Jn;
  },
  getFollowerList: function getFollowerList() {
    return Rn;
  },
  getFollowingList: function getFollowingList() {
    return En;
  },
  getFollowingVra: function getFollowingVra() {
    return Dn;
  },
  getInteractionMsg: function getInteractionMsg() {
    return Xn;
  },
  getListenFreelySongs: function getListenFreelySongs() {
    return da;
  },
  getListenFreelyTab: function getListenFreelyTab() {
    return ga;
  },
  getListenRank: function getListenRank() {
    return _n;
  },
  getLyric: function getLyric() {
    return z;
  },
  getMVRecommend: function getMVRecommend() {
    return Bt;
  },
  getMvBySong: function getMvBySong() {
    return Pn;
  },
  getMvHls: function getMvHls() {
    return wt;
  },
  getMvInfo: function getMvInfo() {
    return vt;
  },
  getNewCDList: function getNewCDList() {
    return ln;
  },
  getNewSongList: function getNewSongList() {
    return fn;
  },
  getNinanByDate: function getNinanByDate() {
    return Gt;
  },
  getNinanSignInfo: function getNinanSignInfo() {
    return _t;
  },
  getNinanSong: function getNinanSong() {
    return jt;
  },
  getNoticeMsg: function getNoticeMsg() {
    return Zn;
  },
  getOpNum: function getOpNum() {
    return tt;
  },
  getPacmToken: function getPacmToken() {
    return St;
  },
  getPageInfo: function getPageInfo() {
    return An;
  },
  getPageTab: function getPageTab() {
    return Ln;
  },
  getPlaylistInfo: function getPlaylistInfo() {
    return ze;
  },
  getPlaylistSong: function getPlaylistSong() {
    return j;
  },
  getRadioRecommend: function getRadioRecommend() {
    return Ze;
  },
  getRadioRecommendAll: function getRadioRecommendAll() {
    return Qt;
  },
  getRadioSong: function getRadioSong() {
    return dn;
  },
  getRankIndex: function getRankIndex() {
    return V;
  },
  getRankInfo: function getRankInfo() {
    return _;
  },
  getRecommendPlaylist: function getRecommendPlaylist() {
    return We;
  },
  getRedirectUrl: function getRedirectUrl() {
    return Tn;
  },
  getResourceInfo: function getResourceInfo() {
    return Ye;
  },
  getSVideoInfo: function getSVideoInfo() {
    return Ht;
  },
  getSVideoRecommend: function getSVideoRecommend() {
    return xn;
  },
  getSVideoSearchSuggest: function getSVideoSearchSuggest() {
    return zt;
  },
  getSVideoUrl: function getSVideoUrl() {
    return Jt;
  },
  getSVideoUserContent: function getSVideoUserContent() {
    return Kt;
  },
  getSVideoUserInfo: function getSVideoUserInfo() {
    return wn;
  },
  getSceneRecommend: function getSceneRecommend() {
    return Xe;
  },
  getSearchDefault: function getSearchDefault() {
    return Be;
  },
  getSearchHot: function getSearchHot() {
    return Oe;
  },
  getSearchSingerTab: function getSearchSingerTab() {
    return _e;
  },
  getSearchSingerTabList: function getSearchSingerTabList() {
    return Qe;
  },
  getSimilarSongRecommend: function getSimilarSongRecommend() {
    return Dt;
  },
  getSingerAlbum: function getSingerAlbum() {
    return G;
  },
  getSingerIndex: function getSingerIndex() {
    return Je;
  },
  getSingerLetter: function getSingerLetter() {
    return ra;
  },
  getSingerMv: function getSingerMv() {
    return sa;
  },
  getSingerSimilar: function getSingerSimilar() {
    return xt;
  },
  getSingerSong: function getSingerSong() {
    return Ke;
  },
  getSongInfo: function getSongInfo() {
    return W;
  },
  getSquareListByTag: function getSquareListByTag() {
    return K;
  },
  getSquarePage: function getSquarePage() {
    return Ft;
  },
  getSquareRecommend: function getSquareRecommend() {
    return la;
  },
  getSquareTag: function getSquareTag() {
    return R;
  },
  getThumbsMsg: function getThumbsMsg() {
    return Yn;
  },
  getTicketInfo: function getTicketInfo() {
    return Tt;
  },
  getTodayRecommend: function getTodayRecommend() {
    return Ct;
  },
  getUrlH5V24: function getUrlH5V24() {
    return H;
  },
  getUrlM2: function getUrlM2() {
    return qn;
  },
  getUrlV1: function getUrlV1() {
    return nt;
  },
  getUrlV2: function getUrlV2() {
    return at;
  },
  getUserAudioBook: function getUserAudioBook() {
    return Vn;
  },
  getUserBadge: function getUserBadge() {
    return Mt;
  },
  getUserCollectList: function getUserCollectList() {
    return At;
  },
  getUserHeader: function getUserHeader() {
    return $n;
  },
  getUserHeartthrob: function getUserHeartthrob() {
    return Kn;
  },
  getUserHomePage: function getUserHomePage() {
    return Ut;
  },
  getUserMyList: function getUserMyList() {
    return Lt;
  },
  getUserOrdered: function getUserOrdered() {
    return ha;
  },
  getUserPhoneInfo: function getUserPhoneInfo() {
    return ma;
  },
  getUserSongPage: function getUserSongPage() {
    return Nn;
  },
  getVersion: function getVersion() {
    return yt;
  },
  getVipPlaylist: function getVipPlaylist() {
    return Cn;
  },
  getVrbtOpNum: function getVrbtOpNum() {
    return Wt;
  },
  getVrbtUrl: function getVrbtUrl() {
    return Xt;
  },
  isFollowAuthor: function isFollowAuthor() {
    return Un;
  },
  likeSong: function likeSong() {
    return cn;
  },
  loginNP: function loginNP() {
    return It;
  },
  loginOneClick: function loginOneClick() {
    return Et;
  },
  loginPhone: function loginPhone() {
    return Ot;
  },
  loginSim: function loginSim() {
    return Nt;
  },
  logout: function logout() {
    return Fn;
  },
  matchPlaylist: function matchPlaylist() {
    return J;
  },
  queryUserInfo: function queryUserInfo() {
    return Pt;
  },
  redeemAiBean: function redeemAiBean() {
    return ua;
  },
  removeFollower: function removeFollower() {
    return Bn;
  },
  removeSongFromMyList: function removeSongFromMyList() {
    return vn;
  },
  removeUserCollect: function removeUserCollect() {
    return on;
  },
  removeUserMyList: function removeUserMyList() {
    return gn;
  },
  searchAlbum: function searchAlbum() {
    return De;
  },
  searchConcert: function searchConcert() {
    return Ee;
  },
  searchLrc: function searchLrc() {
    return q;
  },
  searchMv: function searchMv() {
    return Fe;
  },
  searchPlaylist: function searchPlaylist() {
    return F;
  },
  searchRbt: function searchRbt() {
    return Ge;
  },
  searchSVideo: function searchSVideo() {
    return qt;
  },
  searchSinger: function searchSinger() {
    return Re;
  },
  searchSong: function searchSong() {
    return xe;
  },
  searchSuggest: function searchSuggest() {
    return je;
  },
  searchTicket: function searchTicket() {
    return Ve;
  },
  shareCommon: function shareCommon() {
    return Gn;
  },
  shareVideo: function shareVideo() {
    return jn;
  },
  signAiBean: function signAiBean() {
    return oa;
  },
  signNinan: function signNinan() {
    return Vt;
  }
});
var Ae = function Ae(e, t) {
    var _iterator2 = _createForOfIteratorHelper(e),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var n = _step2.value;
        var a = "".concat(t, "=");
        if (n.includes(a)) return n.split(";")[0].split("=")[1] || "";
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    return "";
  },
  Le = function Le(e, t) {
    var n = e["set-cookie"];
    if (!n) return "";
    var a = Array.isArray(n) ? n : n.split(",").map(function (r) {
      return r.trim();
    });
    return Ae(a, t);
  },
  ce = /*#__PURE__*/function () {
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
            return (0, oe.default)(s);
          case 1:
            return _context.a(2, _context.v);
        }
      }, _callee);
    }));
    return function ce(_x, _x2) {
      return _ref.apply(this, arguments);
    };
  }(),
  i = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(e, t) {
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return ce(e, t);
          case 1:
            return _context2.a(2, _context2.v.data);
        }
      }, _callee2);
    }));
    return function i(_x3, _x4) {
      return _ref4.apply(this, arguments);
    };
  }(),
  m = /*#__PURE__*/function () {
    var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(e, t) {
      var n, a, r, s, o, _iterator3, _step3, c, u;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            n = t != null && t.cookie ? Object.keys(t.cookie) : [], a = t != null && t.cookie ? Object.entries(t.cookie).map(function (_ref6) {
              var _ref7 = _slicedToArray(_ref6, 2),
                c = _ref7[0],
                u = _ref7[1];
              return "".concat(c, "=").concat(u);
            }).join("; ") : "", r = {};
            t != null && t.headers && (t.headers instanceof Headers ? t.headers.forEach(function (c, u) {
              r[u] = c;
            }) : Array.isArray(t.headers) ? t.headers.forEach(function (_ref8) {
              var _ref9 = _slicedToArray(_ref8, 2),
                c = _ref9[0],
                u = _ref9[1];
              r[c] = u;
            }) : Object.assign(r, t.headers)), a && (r.Cookie = a);
            _context3.n = 1;
            return ce(e, _objectSpread(_objectSpread({}, t), {}, {
              headers: r
            }));
          case 1:
            s = _context3.v;
            o = {};
            _iterator3 = _createForOfIteratorHelper(n);
            try {
              for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                c = _step3.value;
                u = Le(s.headers, c);
                u && (o[c] = u);
              }
            } catch (err) {
              _iterator3.e(err);
            } finally {
              _iterator3.f();
            }
            return _context3.a(2, {
              data: s.data,
              cookies: o
            });
        }
      }, _callee3);
    }));
    return function m(_x5, _x6) {
      return _ref5.apply(this, arguments);
    };
  }(),
  xe = /*#__PURE__*/function () {
    var _ref0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(e) {
      var t,
        _args4 = arguments;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            t = _args4.length > 1 && _args4[1] !== undefined ? _args4[1] : 1;
            _context4.n = 1;
            return i("http://app.c.nf.migu.cn/bmw/search/song/v1.0?pageNo=".concat(t, "&text=").concat(e));
          case 1:
            return _context4.a(2, _context4.v);
        }
      }, _callee4);
    }));
    return function xe(_x7) {
      return _ref0.apply(this, arguments);
    };
  }(),
  F = /*#__PURE__*/function () {
    var _ref1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(e) {
      var t,
        n,
        _args5 = arguments;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            t = _args5.length > 1 && _args5[1] !== undefined ? _args5[1] : 1;
            n = _args5.length > 2 && _args5[2] !== undefined ? _args5[2] : 0;
            _context5.n = 1;
            return i("https://app.c.nf.migu.cn/bmw/search/music-list/v1.0?pageNo=".concat(t, "&text=").concat(e, "&typeOrder=").concat(n));
          case 1:
            return _context5.a(2, _context5.v);
        }
      }, _callee5);
    }));
    return function F(_x8) {
      return _ref1.apply(this, arguments);
    };
  }(),
  De = /*#__PURE__*/function () {
    var _ref10 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(e) {
      var t,
        n,
        _args6 = arguments;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            t = _args6.length > 1 && _args6[1] !== undefined ? _args6[1] : 1;
            n = _args6.length > 2 && _args6[2] !== undefined ? _args6[2] : 0;
            _context6.n = 1;
            return i("http://app.c.nf.migu.cn/bmw/search/album/v1.0?pageNo=".concat(t, "&text=").concat(e, "&typeOrder=").concat(n));
          case 1:
            return _context6.a(2, _context6.v);
        }
      }, _callee6);
    }));
    return function De(_x9) {
      return _ref10.apply(this, arguments);
    };
  }(),
  Re = /*#__PURE__*/function () {
    var _ref11 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(e) {
      var t,
        _args7 = arguments;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            t = _args7.length > 1 && _args7[1] !== undefined ? _args7[1] : 1;
            _context7.n = 1;
            return i("http://app.c.nf.migu.cn/bmw/search/singer/v2.0?pageNo=".concat(t, "&text=").concat(e));
          case 1:
            return _context7.a(2, _context7.v);
        }
      }, _callee7);
    }));
    return function Re(_x0) {
      return _ref11.apply(this, arguments);
    };
  }(),
  Ee = /*#__PURE__*/function () {
    var _ref12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(e) {
      var t,
        _args8 = arguments;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.n) {
          case 0:
            t = _args8.length > 1 && _args8[1] !== undefined ? _args8[1] : 1;
            _context8.n = 1;
            return i("http://app.c.nf.migu.cn/bmw/search/concert/v1.0?pageNo=".concat(t, "&text=").concat(e));
          case 1:
            return _context8.a(2, _context8.v);
        }
      }, _callee8);
    }));
    return function Ee(_x1) {
      return _ref12.apply(this, arguments);
    };
  }(),
  Oe = /*#__PURE__*/function () {
    var _ref13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.n) {
          case 0:
            _context9.n = 1;
            return i("https://app.u.nf.migu.cn/bmw/hot-search/search-rank-list/v1.0");
          case 1:
            return _context9.a(2, _context9.v);
        }
      }, _callee9);
    }));
    return function Oe() {
      return _ref13.apply(this, arguments);
    };
  }(),
  Be = /*#__PURE__*/function () {
    var _ref14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.n) {
          case 0:
            _context0.n = 1;
            return i("http://app.c.nf.migu.cn/column/search/default-text/v3.0?resourceVersion=2");
          case 1:
            return _context0.a(2, _context0.v);
        }
      }, _callee0);
    }));
    return function Be() {
      return _ref14.apply(this, arguments);
    };
  }(),
  Fe = /*#__PURE__*/function () {
    var _ref15 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(e) {
      var t,
        n,
        _args1 = arguments;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.n) {
          case 0:
            t = _args1.length > 1 && _args1[1] !== undefined ? _args1[1] : 1;
            n = _args1.length > 2 && _args1[2] !== undefined ? _args1[2] : 0;
            _context1.n = 1;
            return i("http://app.c.nf.migu.cn/bmw/search/video/v1.0?pageNo=".concat(t, "&text=").concat(e, "&typeOrder=").concat(n));
          case 1:
            return _context1.a(2, _context1.v);
        }
      }, _callee1);
    }));
    return function Fe(_x10) {
      return _ref15.apply(this, arguments);
    };
  }(),
  je = /*#__PURE__*/function () {
    var _ref16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(e) {
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.n) {
          case 0:
            _context10.n = 1;
            return i("http://app.c.nf.migu.cn/bmw/search/suggest/v1.0?text=".concat(e));
          case 1:
            return _context10.a(2, _context10.v);
        }
      }, _callee10);
    }));
    return function je(_x11) {
      return _ref16.apply(this, arguments);
    };
  }(),
  Ge = /*#__PURE__*/function () {
    var _ref17 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(e) {
      var t,
        _args11 = arguments;
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.n) {
          case 0:
            t = _args11.length > 1 && _args11[1] !== undefined ? _args11[1] : 1;
            _context11.n = 1;
            return i("http://app.c.nf.migu.cn/bmw/search/rbt/v1.0?pageNo=".concat(t, "&text=").concat(e));
          case 1:
            return _context11.a(2, _context11.v);
        }
      }, _callee11);
    }));
    return function Ge(_x12) {
      return _ref17.apply(this, arguments);
    };
  }(),
  Ve = /*#__PURE__*/function () {
    var _ref18 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(e) {
      var t,
        _args12 = arguments;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.n) {
          case 0:
            t = _args12.length > 1 && _args12[1] !== undefined ? _args12[1] : 1;
            _context12.n = 1;
            return i("http://app.c.nf.migu.cn/bmw/search/ticket/v1.0?pageNo=".concat(t, "&text=").concat(e));
          case 1:
            return _context12.a(2, _context12.v);
        }
      }, _callee12);
    }));
    return function Ve(_x13) {
      return _ref18.apply(this, arguments);
    };
  }(),
  _e = /*#__PURE__*/function () {
    var _ref19 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13() {
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.n) {
          case 0:
            _context13.n = 1;
            return i("https://app.u.nf.migu.cn/MIGUM3.0/bmw/singer-index/tabs/v2.0");
          case 1:
            return _context13.a(2, _context13.v);
        }
      }, _callee13);
    }));
    return function _e() {
      return _ref19.apply(this, arguments);
    };
  }(),
  Qe = /*#__PURE__*/function () {
    var _ref20 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14() {
      var e,
        _args14 = arguments;
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.n) {
          case 0:
            e = _args14.length > 0 && _args14[0] !== undefined ? _args14[0] : "";
            _context14.n = 1;
            return i("https://app.u.nf.migu.cn/MIGUM3.0/bmw/singer-index/list/v1.0?tab=".concat(e, "&templateVersion=3"));
          case 1:
            return _context14.a(2, _context14.v);
        }
      }, _callee14);
    }));
    return function Qe() {
      return _ref20.apply(this, arguments);
    };
  }(),
  He = /*#__PURE__*/function () {
    var _ref21 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(e) {
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.n) {
          case 0:
            _context15.n = 1;
            return i("http://app.c.nf.migu.cn/MIGUM3.0/resource/album/v2.0?albumId=".concat(e));
          case 1:
            return _context15.a(2, _context15.v);
        }
      }, _callee15);
    }));
    return function He(_x14) {
      return _ref21.apply(this, arguments);
    };
  }(),
  qe = /*#__PURE__*/function () {
    var _ref22 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(e) {
      var t,
        _args16 = arguments;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.n) {
          case 0:
            t = _args16.length > 1 && _args16[1] !== undefined ? _args16[1] : 1;
            _context16.n = 1;
            return i("http://app.c.nf.migu.cn/MIGUM3.0/resource/album/song/v2.0?albumId=".concat(e, "&pageNo=").concat(t));
          case 1:
            return _context16.a(2, _context16.v);
        }
      }, _callee16);
    }));
    return function qe(_x15) {
      return _ref22.apply(this, arguments);
    };
  }(),
  ze = /*#__PURE__*/function () {
    var _ref23 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(e) {
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.n) {
          case 0:
            _context17.n = 1;
            return i("https://app.c.nf.migu.cn/resource/playlist/v2.0?playlistId=".concat(e));
          case 1:
            return _context17.a(2, _context17.v);
        }
      }, _callee17);
    }));
    return function ze(_x16) {
      return _ref23.apply(this, arguments);
    };
  }(),
  j = /*#__PURE__*/function () {
    var _ref24 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(e) {
      var t,
        n,
        _args18 = arguments;
      return _regenerator().w(function (_context18) {
        while (1) switch (_context18.n) {
          case 0:
            t = _args18.length > 1 && _args18[1] !== undefined ? _args18[1] : 1;
            n = _args18.length > 2 && _args18[2] !== undefined ? _args18[2] : 20;
            _context18.n = 1;
            return i("https://app.c.nf.migu.cn/MIGUM3.0/resource/playlist/song/v2.0?pageNo=".concat(t, "&pageSize=").concat(n, "&playlistId=").concat(e));
          case 1:
            return _context18.a(2, _context18.v);
        }
      }, _callee18);
    }));
    return function j(_x17) {
      return _ref24.apply(this, arguments);
    };
  }(),
  Je = /*#__PURE__*/function () {
    var _ref25 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(e) {
      return _regenerator().w(function (_context19) {
        while (1) switch (_context19.n) {
          case 0:
            _context19.n = 1;
            return i("http://app.c.nf.migu.cn/bmw/singer/index/v1.0?singerId=".concat(e));
          case 1:
            return _context19.a(2, _context19.v);
        }
      }, _callee19);
    }));
    return function Je(_x18) {
      return _ref25.apply(this, arguments);
    };
  }(),
  Ke = /*#__PURE__*/function () {
    var _ref26 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(e) {
      var t,
        _args20 = arguments;
      return _regenerator().w(function (_context20) {
        while (1) switch (_context20.n) {
          case 0:
            t = _args20.length > 1 && _args20[1] !== undefined ? _args20[1] : 1;
            _context20.n = 1;
            return i("http://app.c.nf.migu.cn/bmw/singer/song/v1.0?pageNo=".concat(t, "&singerId=").concat(e, "&type=1"));
          case 1:
            return _context20.a(2, _context20.v);
        }
      }, _callee20);
    }));
    return function Ke(_x19) {
      return _ref26.apply(this, arguments);
    };
  }(),
  G = /*#__PURE__*/function () {
    var _ref27 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(e) {
      var t,
        a,
        r,
        n,
        _args21 = arguments;
      return _regenerator().w(function (_context21) {
        while (1) switch (_context21.n) {
          case 0:
            t = _args21.length > 1 && _args21[1] !== undefined ? _args21[1] : 1;
            _context21.n = 1;
            return i("http://app.c.nf.migu.cn/bmw/singer/album/v1.0?singerId=".concat(e, "&pageNo=").concat(t));
          case 1:
            n = _context21.v;
            return _context21.a(2, ((r = (a = n == null ? void 0 : n.data) == null ? void 0 : a.header) != null && r.nextPageUrl ? n.data.header.hasNext = !0 : n.data.header.hasNext = !1, n));
        }
      }, _callee21);
    }));
    return function G(_x20) {
      return _ref27.apply(this, arguments);
    };
  }(),
  V = /*#__PURE__*/function () {
    var _ref28 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22() {
      return _regenerator().w(function (_context22) {
        while (1) switch (_context22.n) {
          case 0:
            _context22.n = 1;
            return i("https://app.c.nf.migu.cn/pc/bmw/rank/rank-index/v1.0");
          case 1:
            return _context22.a(2, _context22.v);
        }
      }, _callee22);
    }));
    return function V() {
      return _ref28.apply(this, arguments);
    };
  }(),
  _ = /*#__PURE__*/function () {
    var _ref29 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(e) {
      var t,
        _args23 = arguments;
      return _regenerator().w(function (_context23) {
        while (1) switch (_context23.n) {
          case 0:
            t = _args23.length > 1 && _args23[1] !== undefined ? _args23[1] : 1;
            _context23.n = 1;
            return i("http://app.c.nf.migu.cn/bmw/rank/rank-info/v1.0?pageNo=".concat(t, "&rankId=").concat(e));
          case 1:
            return _context23.a(2, _context23.v);
        }
      }, _callee23);
    }));
    return function _(_x21) {
      return _ref29.apply(this, arguments);
    };
  }(),
  We = /*#__PURE__*/function () {
    var _ref30 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24() {
      return _regenerator().w(function (_context24) {
        while (1) switch (_context24.n) {
          case 0:
            _context24.n = 1;
            return i("http://app.c.nf.migu.cn/bmw/index-show/recommend-playlist/v3.0");
          case 1:
            return _context24.a(2, _context24.v);
        }
      }, _callee24);
    }));
    return function We() {
      return _ref30.apply(this, arguments);
    };
  }();
function b(e, t) {
  var n,
    a = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split(""),
    r = [];
  if (t = t || a.length, e) for (n = 0; e > n; n++) r[n] = a[0 | Math.random() * t];else {
    var s;
    for (r[8] = r[13] = r[18] = r[23] = "-", r[14] = "4", n = 0; 36 > n; n++) r[n] || (s = 0 | 16 * Math.random(), r[n] = a[n == 19 ? 3 & s | 8 : s]);
  }
  return r.join("");
}
var Xe = /*#__PURE__*/function () {
    var _ref31 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25() {
      var e,
        t,
        n,
        _args25 = arguments;
      return _regenerator().w(function (_context25) {
        while (1) switch (_context25.n) {
          case 0:
            e = _args25.length > 0 && _args25[0] !== undefined ? _args25[0] : "TODAY_RECOMMEND";
            t = _args25.length > 1 && _args25[1] !== undefined ? _args25[1] : 10;
            n = "";
            if (!(e === "PRIVATE_FM")) {
              _context25.n = 1;
              break;
            }
            n = "scene=PRIVATE_FM&algorithm=v1&action=1";
            _context25.n = 3;
            break;
          case 1:
            if (!(e === "TODAY_RECOMMEND")) {
              _context25.n = 2;
              break;
            }
            n = "scene=TODAY_RECOMMEND&action=1&size=".concat(t);
            _context25.n = 3;
            break;
          case 2:
            return _context25.a(2, {
              error: "scene\u53C2\u6570\u9519\u8BEF PRIVATE_FM \u6216 TODAY_RECOMMEND"
            });
          case 3:
            _context25.n = 4;
            return i("https://app.c.nf.migu.cn/pc/resource-dataloader/recommend-song/v1.0?".concat(n), {
              headers: {
                deviceId: b()
              }
            });
          case 4:
            return _context25.a(2, _context25.v);
        }
      }, _callee25);
    }));
    return function Xe() {
      return _ref31.apply(this, arguments);
    };
  }(),
  Ze = /*#__PURE__*/function () {
    var _ref32 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26() {
      var e,
        _args26 = arguments,
        _t2;
      return _regenerator().w(function (_context26) {
        while (1) switch (_context26.n) {
          case 0:
            e = _args26.length > 0 && _args26[0] !== undefined ? _args26[0] : 1;
            if (!(e !== 1 && e !== 2)) {
              _context26.n = 1;
              break;
            }
            _t2 = {
              error: "type must be 1 or 2"
            };
            _context26.n = 3;
            break;
          case 1:
            _context26.n = 2;
            return i("https://app.c.nf.migu.cn/pc/column/music-radio/recommend/song/v2.0?remain=0&actionId=1&type=".concat(e), {
              method: "GET",
              headers: {
                Referer: "https://music.migu.cn/",
                channel: "014X031",
                deviceId: b(),
                recommendstatus: "1"
              }
            });
          case 2:
            _t2 = _context26.v;
          case 3:
            return _context26.a(2, _t2);
        }
      }, _callee26);
    }));
    return function Ze() {
      return _ref32.apply(this, arguments);
    };
  }(),
  Q = /*#__PURE__*/function () {
    var _ref33 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(e) {
      var t,
        n,
        a,
        _args27 = arguments;
      return _regenerator().w(function (_context27) {
        while (1) switch (_context27.n) {
          case 0:
            t = _args27.length > 1 && _args27[1] !== undefined ? _args27[1] : 2;
            n = _args27.length > 2 && _args27[2] !== undefined ? _args27[2] : 20;
            a = _args27.length > 3 && _args27[3] !== undefined ? _args27[3] : 0;
            _context27.n = 1;
            return i("https://u.musicapp.migu.cn/MIGUM3.0/user/comment/stack/v1.0?resourceId=".concat(e, "&resourceType=").concat(t, "&pageSize=").concat(n, "&hotCommentStart=").concat(a, "&platformType=1&commentId=0&queryType=1"));
          case 1:
            return _context27.a(2, _context27.v);
        }
      }, _callee27);
    }));
    return function Q(_x22) {
      return _ref33.apply(this, arguments);
    };
  }(),
  Ye = /*#__PURE__*/function () {
    var _ref34 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28() {
      var e,
        t,
        n,
        _args28 = arguments;
      return _regenerator().w(function (_context28) {
        while (1) switch (_context28.n) {
          case 0:
            e = _args28.length > 0 && _args28[0] !== undefined ? _args28[0] : "";
            t = _args28.length > 1 && _args28[1] !== undefined ? _args28[1] : "";
            n = _args28.length > 2 && _args28[2] !== undefined ? _args28[2] : 2;
            e = e.replace(/,/g, "|");
            t = t.replace(/,/g, "|");
            _context28.n = 1;
            return i("https://app.u.nf.migu.cn/MIGUM2.0/v1.0/content/resourceinfo.do?resourceId=".concat(e, "&copyrightId=").concat(t, "&resourceType=").concat(n));
          case 1:
            return _context28.a(2, _context28.v);
        }
      }, _callee28);
    }));
    return function Ye() {
      return _ref34.apply(this, arguments);
    };
  }(),
  et = /*#__PURE__*/function () {
    var _ref35 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29(e) {
      return _regenerator().w(function (_context29) {
        while (1) switch (_context29.n) {
          case 0:
            _context29.n = 1;
            return i("https://app.c.nf.migu.cn/strategy/pc/can-listen/v1.0", {
              method: "post",
              headers: {
                "Content-Type": "application/json",
                channel: "014X031"
              },
              body: JSON.stringify({
                contentIds: e
              })
            });
          case 1:
            return _context29.a(2, _context29.v);
        }
      }, _callee29);
    }));
    return function et(_x23) {
      return _ref35.apply(this, arguments);
    };
  }(),
  tt = /*#__PURE__*/function () {
    var _ref36 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30(e) {
      return _regenerator().w(function (_context30) {
        while (1) switch (_context30.n) {
          case 0:
            _context30.n = 1;
            return i("https://app.c.nf.migu.cn/opnum/query-optype-v1.0?opType=play&resourceType=2021&ids=".concat(e));
          case 1:
            return _context30.a(2, _context30.v);
        }
      }, _callee30);
    }));
    return function tt(_x24) {
      return _ref36.apply(this, arguments);
    };
  }(),
  ie = ["LQ", "PQ", "HQ", "SQ", "ZQ24", "ZQ32", "Z3D", "3D60"],
  w = encodeURI,
  L = {
    LQ: w("\u5168\u66F2\u8BD5\u542C/Mp3_64_22_16"),
    PQ: w("\u6807\u6E05\u9AD8\u6E05/MP3_128_16_Stero"),
    HQ: w("\u6807\u6E05\u9AD8\u6E05/MP3_320_16_Stero"),
    SQ: w("\u6B4C\u66F2\u4E0B\u8F7D/flac"),
    ZQ24: w("\u6B4C\u66F2\u4E0B\u8F7D/flac_24bit"),
    ZQ32: w("\u6B4C\u66F2\u4E0B\u8F7D/wav_32bit"),
    Z3D: w("\u6B4C\u66F2\u4E0B\u8F7D/wav_3d"),
    "3D60": w("\u6B4C\u66F2\u4E0B\u8F7D/wav_3d_60s")
  },
  Y = Object.entries(L),
  E = {
    LQ: ".mp3",
    PQ: ".mp3",
    HQ: ".mp3",
    SQ: ".flac",
    ZQ24: ".flac",
    ZQ32: ".wav",
    Z3D: ".wav",
    "3D60": ".wav"
  };
function N(e) {
  return ie.includes(e);
}
function ue(e) {
  var t = "";
  if (!t) for (var n = 0; n < Y.length; n++) {
    var _Y$n = _slicedToArray(Y[n], 2),
      a = _Y$n[0],
      r = _Y$n[1];
    if (e.includes(r)) {
      t = a;
      break;
    }
  }
  return t;
}
function C(e, t, n) {
  var a = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !0;
  var r = N(n) ? n : ue(e);
  return a && (e = e.split("?")[0]), !N(t) || !N(r) ? e : e.replace(L[r], L[t]).replace(E[r], E[t]);
}
var nt = /*#__PURE__*/function () {
    var _ref37 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31(e, t) {
      var n,
        a,
        r,
        _args31 = arguments;
      return _regenerator().w(function (_context31) {
        while (1) switch (_context31.n) {
          case 0:
            n = _args31.length > 2 && _args31[2] !== undefined ? _args31[2] : "PQ";
            a = _args31.length > 3 && _args31[3] !== undefined ? _args31[3] : "2";
            _context31.n = 1;
            return i("https://app.c.nf.migu.cn/MIGUM3.0/strategy/pc/listen/v1.0?contentId=".concat(e, "&copyrightId=").concat(t, "&resourceType=").concat(a, "&toneFlag=PQ"), {
              headers: {
                Channel: "014X031"
              }
            });
          case 1:
            r = _context31.v;
            return _context31.a(2, (r.data.oriUrl = r.data.url || "", r.data.url = C(r.data.url || "", n, "PQ", !0), r));
        }
      }, _callee31);
    }));
    return function nt(_x25, _x26) {
      return _ref37.apply(this, arguments);
    };
  }(),
  at = /*#__PURE__*/function () {
    var _ref38 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32(e, t) {
      var n,
        a,
        r,
        s,
        o,
        c,
        _args32 = arguments;
      return _regenerator().w(function (_context32) {
        while (1) switch (_context32.n) {
          case 0:
            n = _args32.length > 2 && _args32[2] !== undefined ? _args32[2] : "PQ";
            a = _args32.length > 3 && _args32[3] !== undefined ? _args32[3] : "";
            r = b();
            s = Date.now();
            o = {
              channel: "014X031",
              subchannel: "014X031",
              pacmtoken: a,
              deviceId: r,
              ua: "Android_migu",
              version: "6.8.8",
              activityId: "MUSIC-WWW",
              birth: "h5page",
              signature: "1",
              timestamp: s.toString(),
              referer: "https://music.migu.cn/"
            };
            _context32.n = 1;
            return pe.default.get("https://app.c.nf.migu.cn/strategy/pc/listen/v2.0?contentId=".concat(e, "&copyrightId=").concat(t, "&scene=&netType=01&resourceType=2&toneFlag=").concat(n), {
              headers: o,
              responseType: "arraybuffer"
            });
          case 1:
            c = _context32.v;
            _context32.n = 2;
            return mt(c.data);
          case 2:
            return _context32.a(2, _context32.v);
        }
      }, _callee32);
    }));
    return function at(_x27, _x28) {
      return _ref38.apply(this, arguments);
    };
  }(),
  rt = "Jk8qzuePiJ1qE3mDYhLQ3T73DtDoAhLP",
  st = 171,
  ot = 205,
  ct = 1;
function it(e) {
  return new TextEncoder().encode(e);
}
function ut(e) {
  return new TextDecoder("utf-8").decode(e);
}
function pt(e, t) {
  if (t.length == 0) return null;
  var n = e.length;
  if (n < 4 || !(e[0] == st && e[1] == ot) || e[2] != ct) return null;
  for (var a = e[3], r = it(t), s = r.length, o = new Uint8Array(n - 4), c = 0, u = 4; u < n; u++, c++) o[c] = e[u] + a - r[c % s];
  return o;
}
function mt(e) {
  var t = e,
    n = rt,
    a = pt(new Uint8Array(t), n),
    r = a ? ut(a) : null;
  try {
    return r ? JSON.parse(r) : null;
  } catch (_unused) {
    return null;
  }
}
var H = /*#__PURE__*/function () {
    var _ref39 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33(e, t) {
      var n,
        o,
        a,
        r,
        s,
        _args33 = arguments;
      return _regenerator().w(function (_context33) {
        while (1) switch (_context33.n) {
          case 0:
            n = _args33.length > 2 && _args33[2] !== undefined ? _args33[2] : "PQ";
            a = {
              birth: "h5page",
              channel: "014X031",
              Referer: "https://y.migu.cn/",
              "location-data": "30.6698676660,104.1229614820",
              "location-info": ""
            };
            _context33.n = 1;
            return me.default.get("https://c.musicapp.migu.cn/strategy/listen-url/h5/v2.4?contentId=".concat(e, "&copyrightId=").concat(t, "&resourceType=2&netType=01&toneFlag=PQ&scene=&lowerQualityContentId=").concat(e), {
              headers: a,
              responseType: "arraybuffer"
            });
          case 1:
            r = _context33.v;
            _context33.n = 2;
            return ht(r.data);
          case 2:
            s = _context33.v;
            return _context33.a(2, ((o = s == null ? void 0 : s.data) == null ? void 0 : o.url) === "" ? {
              success: !1,
              error: "URL \u4E3A\u7A7A"
            } : (s.data.oriUrl = s.data.url || "", s.data.url = C(s.data.url || "", n, "PQ", !0), s));
        }
      }, _callee33);
    }));
    return function H(_x29, _x30) {
      return _ref39.apply(this, arguments);
    };
  }(),
  gt = ["Jk8qzuePiJ1qE3mDYhLQ3T73DtDoAhLP"];
function dt(e) {
  return new TextEncoder().encode(e);
}
function lt(e) {
  var t = [];
  var _iterator4 = _createForOfIteratorHelper(e),
    _step4;
  try {
    for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
      var n = _step4.value;
      n < 16 ? t.push(String.fromCharCode(n)) : (t.push("%"), t.push(n.toString(16)));
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  return decodeURIComponent(t.join(""));
}
function ft(e, t) {
  if (t.length == 0) return null;
  var n = e.length;
  if (n < 4 || e[0] != 171 || e[1] != 205 || e[2] != 1) return null;
  for (var a = e[3], r = dt(t), s = r.length, o = new Uint8Array(n - 4), c = 0, u = 4; u < n; u++, c++) o[c] = e[u] + a - r[c % s];
  return o;
}
var ht = function ht(e) {
    var t = ft(new Uint8Array(e), gt[0]),
      n = lt(t);
    return JSON.parse(n);
  },
  yt = /*#__PURE__*/function () {
    var _ref40 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34() {
      return _regenerator().w(function (_context34) {
        while (1) switch (_context34.n) {
          case 0:
            _context34.n = 1;
            return i("http://app.c.nf.migu.cn/column/client/version/v1.0", {
              headers: {
                ua: "Android_migu",
                version: "0.0.1"
              }
            });
          case 1:
            return _context34.a(2, _context34.v);
        }
      }, _callee34);
    }));
    return function yt() {
      return _ref40.apply(this, arguments);
    };
  }(),
  vt = /*#__PURE__*/function () {
    var _ref41 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee35(e) {
      return _regenerator().w(function (_context35) {
        while (1) switch (_context35.n) {
          case 0:
            e = e.replace(/,/g, "|");
            _context35.n = 1;
            return i("https://c.musicapp.migu.cn/MIGUM2.0/v1.0/content/resourceinfo.do?resourceId=".concat(e, "&resourceType=D&needSimple=01"));
          case 1:
            return _context35.a(2, _context35.v);
        }
      }, _callee35);
    }));
    return function vt(_x31) {
      return _ref41.apply(this, arguments);
    };
  }(),
  wt = /*#__PURE__*/function () {
    var _ref42 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee36(e, t, n, a) {
      var r,
        s,
        _args36 = arguments;
      return _regenerator().w(function (_context36) {
        while (1) switch (_context36.n) {
          case 0:
            r = _args36.length > 4 && _args36[4] !== undefined ? _args36[4] : "050012";
            s = _args36.length > 5 && _args36[5] !== undefined ? _args36[5] : !0;
            n = encodeURIComponent(n);
            _context36.n = 1;
            return i("https://c.musicapp.migu.cn/MIGUM2.0/v1.0/content/mvplayinfo.do?format=".concat(r, "&mvContentId=").concat(e, "&mvCopyrightId=").concat(t, "&needHttps=").concat(s, "&size=").concat(a, "&url=").concat(n), {
              method: "GET",
              headers: {
                Channel: "014021I"
              }
            });
          case 1:
            return _context36.a(2, _context36.v);
        }
      }, _callee36);
    }));
    return function wt(_x32, _x33, _x34, _x35) {
      return _ref42.apply(this, arguments);
    };
  }();
function ee(e) {
  return Buffer.from(e, "hex").toString("base64url");
}
var P = /*#__PURE__*/function () {
    function P() {
      _classCallCheck(this, P);
      _defineProperty(this, "publicKey", null);
    }
    return _createClass(P, [{
      key: "setPublic",
      value: function setPublic(e, t) {
        try {
          var n = {
            kty: "RSA",
            n: ee(e),
            e: ee(t)
          };
          this.publicKey = A.default.createPublicKey({
            key: n,
            format: "jwk"
          });
        } catch (_unused2) {
          this.publicKey = null;
        }
      }
    }, {
      key: "encrypt",
      value: function encrypt(e) {
        if (!this.publicKey) return null;
        try {
          var t = Buffer.from(e, "utf-8");
          return A.default.publicEncrypt({
            key: this.publicKey,
            padding: A.default.constants.RSA_PKCS1_PADDING
          }, t).toString("hex");
        } catch (_unused3) {
          return null;
        }
      }
    }]);
  }(),
  U = /*#__PURE__*/function () {
    var _ref43 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee37() {
      var e, t, n;
      return _regenerator().w(function (_context37) {
        while (1) switch (_context37.n) {
          case 0:
            _context37.n = 1;
            return i("https://passport.migu.cn/password/publickey", {
              method: "POST"
            });
          case 1:
            e = _context37.v;
            t = e.result.publicExponent;
            n = e.result.modulus;
            return _context37.a(2, {
              publicExponent: t,
              modulus: n
            });
        }
      }, _callee37);
    }));
    return function U() {
      return _ref43.apply(this, arguments);
    };
  }();
function I(e) {
  var t = new URLSearchParams();
  for (var _i = 0, _Object$entries = Object.entries(e); _i < _Object$entries.length; _i++) {
    var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
      n = _Object$entries$_i[0],
      a = _Object$entries$_i[1];
    t.append(n, String(a));
  }
  return t.toString();
}
function kt() {
  return Array.from({
    length: 32
  }, function () {
    return Math.floor(Math.random() * 16).toString(16);
  }).join("").toLowerCase();
}
var It = {
    authn: function authn(e, t) {
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee38() {
        var n, a, _ref44, r, s, o, c, u, p, g;
        return _regenerator().w(function (_context38) {
          while (1) switch (_context38.n) {
            case 0:
              n = {
                isAsync: !0,
                enpassword: "",
                captcha: "",
                appType: "0",
                loginID: "",
                relayState: "",
                sourceID: "220029",
                imgcodeType: "1",
                fingerPrint: "",
                fingerPrintDetail: ""
              };
              _context38.n = 1;
              return U();
            case 1:
              a = _context38.v;
              _ref44 = a || {};
              r = _ref44.publicExponent;
              s = _ref44.modulus;
              if (!(!s || !r)) {
                _context38.n = 2;
                break;
              }
              return _context38.a(2, {
                error: "\u83B7\u53D6\u516C\u94A5\u5931\u8D25"
              });
            case 2:
              o = new P();
              o.setPublic(s, r);
              c = o.encrypt(t), u = o.encrypt(e), p = kt();
              n.fingerPrint = p, n.fingerPrintDetail = p, n.enpassword = c || "", n.loginID = u || "";
              g = I(n);
              _context38.n = 3;
              return ge.default.post("https://passport.migu.cn/authn", g, {
                headers: {
                  Host: "passport.migu.cn",
                  "Content-Type": "application/x-www-form-urlencoded",
                  Referer: "https://passport.migu.cn/login",
                  Origin: "https://passport.migu.cn"
                }
              });
            case 3:
              return _context38.a(2, _context38.v.data);
          }
        }, _callee38);
      }))();
    }
  },
  bt = /*#__PURE__*/function () {
    var _ref45 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee39() {
      var e,
        _args39 = arguments;
      return _regenerator().w(function (_context39) {
        while (1) switch (_context39.n) {
          case 0:
            e = _args39.length > 0 && _args39[0] !== undefined ? _args39[0] : "";
            _context39.n = 1;
            return i("https://c.musicapp.migu.cn/mgateway/api/checkPacMtoken", {
              headers: {
                pacmtoken: e
              }
            });
          case 1:
            return _context39.a(2, _context39.v);
        }
      }, _callee39);
    }));
    return function bt() {
      return _ref45.apply(this, arguments);
    };
  }(),
  St = /*#__PURE__*/function () {
    var _ref46 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee40() {
      var e,
        t,
        n,
        a,
        _yield$m,
        r,
        s,
        _args40 = arguments;
      return _regenerator().w(function (_context40) {
        while (1) switch (_context40.n) {
          case 0:
            e = _args40.length > 0 && _args40[0] !== undefined ? _args40[0] : "";
            t = _args40.length > 1 && _args40[1] !== undefined ? _args40[1] : "2";
            n = _args40.length > 2 && _args40[2] !== undefined ? _args40[2] : "220029";
            a = _args40.length > 3 && _args40[3] !== undefined ? _args40[3] : "MUSIC-WWW";
            _context40.n = 1;
            return m("https://c.musicapp.migu.cn/user/h5/token-validate/v3.0?token=".concat(e, "&type=").concat(t, "&sourceId=").concat(n, "&activityId=").concat(a), {
              cookie: {
                idmpauth: "true@passport.migu.cn"
              },
              headers: {
                Origin: "https://music.migu.cn",
                Pragma: "no-cache",
                Referer: "https://music.migu.cn/"
              }
            });
          case 1:
            _yield$m = _context40.v;
            r = _yield$m.data;
            s = _yield$m.cookies;
            return _context40.a(2, {
              pacmToken: s.pacmtoken || "",
              body: r
            });
        }
      }, _callee40);
    }));
    return function St() {
      return _ref46.apply(this, arguments);
    };
  }(),
  Tt = /*#__PURE__*/function () {
    var _ref47 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee41() {
      var e,
        t,
        _args41 = arguments;
      return _regenerator().w(function (_context41) {
        while (1) switch (_context41.n) {
          case 0:
            e = _args41.length > 0 && _args41[0] !== undefined ? _args41[0] : 1;
            t = _args41.length > 1 && _args41[1] !== undefined ? _args41[1] : 20;
            _context41.n = 1;
            return i("https://app.c.nf.migu.cn/MIGUM3.0/v1.0/ticket/home/ticket?pageNum=".concat(e, "&pageCount=").concat(t));
          case 1:
            return _context41.a(2, _context41.v);
        }
      }, _callee41);
    }));
    return function Tt() {
      return _ref47.apply(this, arguments);
    };
  }(),
  Mt = /*#__PURE__*/function () {
    var _ref48 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee42(e) {
      var _yield$m2, t, n;
      return _regenerator().w(function (_context42) {
        while (1) switch (_context42.n) {
          case 0:
            _context42.n = 1;
            return m("https://app.c.nf.migu.cn/pc/open/api/member/icon/v1.0", {
              cookie: {
                pacmtoken: e
              },
              headers: {
                Referer: "https://music.migu.cn/",
                channel: "014X031",
                timestamp: Date.now().toString()
              }
            });
          case 1:
            _yield$m2 = _context42.v;
            t = _yield$m2.data;
            n = _yield$m2.cookies;
            return _context42.a(2, {
              data: t,
              newPacmToken: n.pacmtoken || ""
            });
        }
      }, _callee42);
    }));
    return function Mt(_x36) {
      return _ref48.apply(this, arguments);
    };
  }(),
  Pt = /*#__PURE__*/function () {
    var _ref49 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee43(e) {
      var _yield$m3, t, n;
      return _regenerator().w(function (_context43) {
        while (1) switch (_context43.n) {
          case 0:
            _context43.n = 1;
            return m("https://app.c.nf.migu.cn/pc/user/h5/queryUserInfo/v1.0", {
              cookie: {
                pacmtoken: e
              },
              headers: {
                channel: "014X031",
                Referer: "https://music.migu.cn/"
              }
            });
          case 1:
            _yield$m3 = _context43.v;
            t = _yield$m3.data;
            n = _yield$m3.cookies;
            return _context43.a(2, {
              data: t,
              newPacmToken: n.pacmtoken || ""
            });
        }
      }, _callee43);
    }));
    return function Pt(_x37) {
      return _ref49.apply(this, arguments);
    };
  }(),
  Ut = /*#__PURE__*/function () {
    var _ref50 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee44(e) {
      var _yield$m4, t, n;
      return _regenerator().w(function (_context44) {
        while (1) switch (_context44.n) {
          case 0:
            _context44.n = 1;
            return m("https://app.c.nf.migu.cn/pc/user/home-page/v2.0", {
              cookie: {
                pacmtoken: e
              }
            });
          case 1:
            _yield$m4 = _context44.v;
            t = _yield$m4.data;
            n = _yield$m4.cookies;
            return _context44.a(2, {
              data: t,
              newPacmToken: n.pacmtoken || ""
            });
        }
      }, _callee44);
    }));
    return function Ut(_x38) {
      return _ref50.apply(this, arguments);
    };
  }(),
  Ct = /*#__PURE__*/function () {
    var _ref51 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee45(e) {
      var _yield$m5, t, n;
      return _regenerator().w(function (_context45) {
        while (1) switch (_context45.n) {
          case 0:
            _context45.n = 1;
            return m("https://app.c.nf.migu.cn/pc/v1.0/template/todayRecommendList/release?actionId=1&index=1&templateVersion=5", {
              cookie: {
                pacmtoken: e
              }
            });
          case 1:
            _yield$m5 = _context45.v;
            t = _yield$m5.data;
            n = _yield$m5.cookies;
            return _context45.a(2, {
              data: t,
              newPacmToken: n.pacmtoken || ""
            });
        }
      }, _callee45);
    }));
    return function Ct(_x39) {
      return _ref51.apply(this, arguments);
    };
  }();
function $t() {
  return Array.from({
    length: 32
  }, function () {
    return Math.floor(Math.random() * 16).toString(16);
  }).join("").toLowerCase();
}
var Nt = {
    simSend: function simSend(e) {
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee46() {
        var t, n, _ref52, a, r, s, o, c, u, g, l;
        return _regenerator().w(function (_context46) {
          while (1) switch (_context46.n) {
            case 0:
              t = {
                isAsync: !0,
                sim: "1",
                encMsisdn: "",
                appType: "0",
                relayState: "",
                sourceID: "220029",
                fingerPrint: "",
                fingerPrintDetail: ""
              };
              _context46.n = 1;
              return U();
            case 1:
              n = _context46.v;
              _ref52 = n || {};
              a = _ref52.publicExponent;
              r = _ref52.modulus;
              if (!(!r || !a)) {
                _context46.n = 2;
                break;
              }
              return _context46.a(2, {
                error: "\u83B7\u53D6\u516C\u94A5\u5931\u8D25"
              });
            case 2:
              s = new P();
              s.setPublic(r, a);
              o = s.encrypt(e), c = $t();
              t.fingerPrint = c, t.fingerPrintDetail = c, t.encMsisdn = o || "";
              u = I(t);
              _context46.n = 3;
              return O.default.post("https://passport.migu.cn/api/simauth/send", u, {
                headers: {
                  Host: "passport.migu.cn",
                  "Content-Type": "application/x-www-form-urlencoded",
                  Referer: "https://passport.migu.cn/login",
                  Origin: "https://passport.migu.cn"
                }
              });
            case 3:
              g = _context46.v.data;
              if (!(!g && g.status != "2000")) {
                _context46.n = 4;
                break;
              }
              return _context46.a(2, {
                error: g
              });
            case 4:
              l = g.result.sim_sessionid || "";
              return _context46.a(2, l ? {
                sim_sessionid: l
              } : {
                error: "sim_sessionid e"
              });
          }
        }, _callee46);
      }))();
    },
    simQuery: function simQuery(e) {
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee47() {
        var s, n, r, o, c;
        return _regenerator().w(function (_context47) {
          while (1) switch (_context47.n) {
            case 0:
              n = I({
                isAsync: !0,
                sim_sessionid: e,
                sourceID: "220029"
              });
              _context47.n = 1;
              return O.default.post("https://passport.migu.cn/api/simauth/query", n, {
                method: "POST",
                headers: {
                  Host: "passport.migu.cn",
                  "Content-Type": "application/x-www-form-urlencoded",
                  Referer: "https://passport.migu.cn/login",
                  Origin: "https://passport.migu.cn"
                }
              });
            case 1:
              r = _context47.v.data;
              if (!(r.status == "4071")) {
                _context47.n = 2;
                break;
              }
              return _context47.a(2, {
                error: "waiting",
                body: r
              });
            case 2:
              if (!(r.status == "2000")) {
                _context47.n = 3;
                break;
              }
              o = ((s = r == null ? void 0 : r.result) == null ? void 0 : s.token) || "", c = (r == null ? void 0 : r.status) || "";
              return _context47.a(2, {
                token: o,
                status: c
              });
            case 3:
              return _context47.a(2, {
                error: r.status,
                body: r
              });
            case 4:
              return _context47.a(2);
          }
        }, _callee47);
      }))();
    }
  },
  At = /*#__PURE__*/function () {
    var _ref53 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee48(e) {
      var t,
        n,
        _yield$m6,
        a,
        r,
        _args48 = arguments;
      return _regenerator().w(function (_context48) {
        while (1) switch (_context48.n) {
          case 0:
            t = _args48.length > 1 && _args48[1] !== undefined ? _args48[1] : 1;
            n = _args48.length > 2 && _args48[2] !== undefined ? _args48[2] : 20;
            _context48.n = 1;
            return m("https://app.c.nf.migu.cn/user/h5/user/collection/v1.0?pageNo=".concat(t, "&type=1&OPType=03&pageSize=").concat(n, "&resourceType=2021"), {
              cookie: {
                pacmtoken: e
              }
            });
          case 1:
            _yield$m6 = _context48.v;
            a = _yield$m6.data;
            r = _yield$m6.cookies;
            return _context48.a(2, {
              data: a,
              newPacmToken: r.pacmtoken || ""
            });
        }
      }, _callee48);
    }));
    return function At(_x40) {
      return _ref53.apply(this, arguments);
    };
  }(),
  Lt = /*#__PURE__*/function () {
    var _ref54 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee49(e) {
      var t,
        n,
        a,
        _yield$m7,
        r,
        s,
        _args49 = arguments;
      return _regenerator().w(function (_context49) {
        while (1) switch (_context49.n) {
          case 0:
            t = _args49.length > 1 && _args49[1] !== undefined ? _args49[1] : 0;
            n = _args49.length > 2 && _args49[2] !== undefined ? _args49[2] : 1;
            a = _args49.length > 3 && _args49[3] !== undefined ? _args49[3] : 20;
            _context49.n = 1;
            return m("https://app.c.nf.migu.cn/user/h5/my-music-list/v1.0?queryType=".concat(t, "&pageNo=").concat(n, "&pageSize=").concat(a), {
              cookie: {
                pacmtoken: e
              }
            });
          case 1:
            _yield$m7 = _context49.v;
            r = _yield$m7.data;
            s = _yield$m7.cookies;
            return _context49.a(2, {
              data: r,
              newPacmToken: s.pacmtoken || ""
            });
        }
      }, _callee49);
    }));
    return function Lt(_x41) {
      return _ref54.apply(this, arguments);
    };
  }(),
  xt = /*#__PURE__*/function () {
    var _ref55 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee50(e) {
      return _regenerator().w(function (_context50) {
        while (1) switch (_context50.n) {
          case 0:
            _context50.n = 1;
            return i("https://app.c.nf.migu.cn/bmw/recommend-singer/similar/v1.0?singerId=".concat(e));
          case 1:
            return _context50.a(2, _context50.v);
        }
      }, _callee50);
    }));
    return function xt(_x42) {
      return _ref55.apply(this, arguments);
    };
  }(),
  Dt = /*#__PURE__*/function () {
    var _ref56 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee51() {
      var e,
        _args51 = arguments;
      return _regenerator().w(function (_context51) {
        while (1) switch (_context51.n) {
          case 0:
            e = _args51.length > 0 && _args51[0] !== undefined ? _args51[0] : "";
            _context51.n = 1;
            return i("https://app.c.nf.migu.cn/bmw/recommend-song/similar/v1.0?contentId=".concat(e), {
              method: "GET",
              headers: {
                deviceId: b(),
                recommendstatus: "1"
              }
            });
          case 1:
            return _context51.a(2, _context51.v);
        }
      }, _callee51);
    }));
    return function Dt() {
      return _ref56.apply(this, arguments);
    };
  }(),
  v = {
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
  D = {
    optparams: {
      uuid: "",
      msgId: "",
      traceId: "",
      businessType: "10",
      appId: "",
      timestamp: le(),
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
      var e = v.userAgent,
        t = [v.platform, e, v.appVersion, v.cookieEnabled, void 0, v.hardwareConcurrency, v.language, v.plugins, v.availWidth, v.availHeight, v.colorDepth, v.timezoneOffset],
        n = t.join("@@"),
        a = e.length > 100 ? e.substring(0, 100) : e;
      return v.platform + "@@" + a + "@@" + fe(n);
    },
    uaE: function uaE(e) {
      for (var t, n, a, r, s, o, c, u = "", p = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", g = 0; g < e.length;) r = (t = e.charCodeAt(g++)) >> 2, s = (3 & t) << 4 | (n = e.charCodeAt(g++)) >> 4, o = (15 & n) << 2 | (a = e.charCodeAt(g++)) >> 6, c = 63 & a, isNaN(n) ? o = c = 64 : isNaN(a) && (c = 64), u = u + p.charAt(r) + p.charAt(s) + p.charAt(o) + p.charAt(c);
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
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee52() {
        var t, n, a, r, s;
        return _regenerator().w(function (_context52) {
          while (1) switch (_context52.n) {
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
              _context52.n = 1;
              return x.default.post("https://verify.cmpassport.com/h5/getPreMobile", n, {
                headers: {
                  Referer: "https://passport.migu.cn/",
                  Origin: "https://passport.migu.cn"
                }
              });
            case 1:
              a = _context52.v;
              if (a.data) {
                _context52.n = 2;
                break;
              }
              return _context52.a(2);
            case 2:
              r = a.data, s = (r == null ? void 0 : r.token) || "";
              if (!s) {
                _context52.n = 3;
                break;
              }
              return _context52.a(2, s);
            case 3:
              return _context52.a(2);
          }
        }, _callee52);
      }))();
    }
  };
function le() {
  var e = new Date(),
    n = [e.getFullYear(), e.getMonth() + 1, e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()].map(function (a) {
      return a.toString().padStart(2, "0");
    });
  return n[6] = n[6].toString().padStart(3, "0"), n.join("");
}
function fe(e) {
  return de.default.createHash("md5").update(e, "utf-8").digest("hex");
}
var he = /*#__PURE__*/function () {
    var _ref57 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee53() {
      var k, e, t, n, a, r, s, o, c, u, p, l;
      return _regenerator().w(function (_context53) {
        while (1) switch (_context53.n) {
          case 0:
            e = le(), t = e, n = "220029", a = b(), r = a, s = D.getSign("300012033963", "1.2"), o = s, c = "interfacename=genInternetSign&sourceid=" + n + "&systemtime=" + t + "&msgid=" + r + "&preSign=" + o;
            c = encodeURIComponent(c);
            u = fe(c);
            p = "https://passport.migu.cn/api/genInternetSign?preSign=".concat(s, "&msgid=").concat(a, "&systemtime=").concat(e, "&sourceid=220029&signature=").concat(u);
            _context53.n = 1;
            return x.default.get(p);
          case 1:
            l = _context53.v.data;
            return _context53.a(2, !l || l.status !== 2e3 ? void 0 : ((k = l.result) == null ? void 0 : k.rsaSign) || "");
        }
      }, _callee53);
    }));
    return function he() {
      return _ref57.apply(this, arguments);
    };
  }(),
  ye = /*#__PURE__*/function () {
    var _ref58 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee54(e) {
      var u, p, g, t, n, a, r, s, o, c;
      return _regenerator().w(function (_context54) {
        while (1) switch (_context54.n) {
          case 0:
            t = {
              sourceID: "220029",
              appType: 0,
              relayState: "",
              token: e,
              userInformation: D.getUserInfo(),
              isFirst: 1
            };
            n = I(t);
            _context54.n = 1;
            return x.default.post("https://passport.migu.cn/authn/uniTokenValidate", {
              headers: {
                "content-type": "application/x-www-form-urlencoded; charset=UTF-8"
              }
            });
          case 1:
            a = _context54.v;
            if (a.data) {
              _context54.n = 2;
              break;
            }
            return _context54.a(2, {
              error: "fetch uni e"
            });
          case 2:
            r = a.data, s = ((u = r.status) == null ? void 0 : u.toString()) || "", o = ((p = r.result) == null ? void 0 : p.token) || "", c = ((g = r.result) == null ? void 0 : g.msisdn) || "";
            return _context54.a(2, s !== "2000" ? {
              error: "status e"
            } : {
              token: o,
              msisdn: c,
              status: s
            });
        }
      }, _callee54);
    }));
    return function ye(_x43) {
      return _ref58.apply(this, arguments);
    };
  }(),
  Rt = /*#__PURE__*/function () {
    var _ref59 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee55() {
      var e, t, n, a, r, s;
      return _regenerator().w(function (_context55) {
        while (1) switch (_context55.n) {
          case 0:
            _context55.n = 1;
            return he();
          case 1:
            e = _context55.v;
            if (e) {
              _context55.n = 2;
              break;
            }
            return _context55.a(2, {
              error: "genInternetSign failed"
            });
          case 2:
            _context55.n = 3;
            return D.getTokenInfo({
              version: "1.2",
              appId: "300012033963",
              sign: e,
              openType: "1",
              expandParams: "",
              isTest: !1,
              getNetworkType: "",
              getMsisdnMask: ""
            });
          case 3:
            t = _context55.v;
            if (t) {
              _context55.n = 4;
              break;
            }
            return _context55.a(2, {
              error: "getTokenInfo failed"
            });
          case 4:
            _context55.n = 5;
            return ye(t);
          case 5:
            n = _context55.v;
            if (!("error" in n)) {
              _context55.n = 6;
              break;
            }
            return _context55.a(2, n);
          case 6:
            a = n.token, r = n.msisdn, s = n.status;
            return _context55.a(2, a ? r ? {
              token: a,
              msisdn: r,
              status: s
            } : {
              error: "no msisdn"
            } : {
              error: "no token"
            });
        }
      }, _callee55);
    }));
    return function Rt() {
      return _ref59.apply(this, arguments);
    };
  }(),
  Et = {
    genInternetSign: he,
    getSTToken: ye,
    authn: Rt
  };
function te() {
  return Array.from({
    length: 32
  }, function () {
    return Math.floor(Math.random() * 16).toString(16);
  }).join("").toLowerCase();
}
var Ot = {
    getMsgCode: function getMsgCode(e) {
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee56() {
        var t, n, _n$publicExponent, a, _n$modulus, r, s, o, c;
        return _regenerator().w(function (_context56) {
          while (1) switch (_context56.n) {
            case 0:
              t = {
                isAsync: !0,
                msisdn: "",
                captcha: "",
                sourceID: "220029",
                imgcodeType: "2",
                fingerPrint: "",
                fingerPrintDetail: "",
                _: ""
              };
              _context56.n = 1;
              return U();
            case 1:
              n = _context56.v;
              _n$publicExponent = n.publicExponent;
              a = _n$publicExponent === void 0 ? "" : _n$publicExponent;
              _n$modulus = n.modulus;
              r = _n$modulus === void 0 ? "" : _n$modulus;
              s = new P();
              if (!(s.setPublic(r, a), t.msisdn = s.encrypt(e) || "", !t.msisdn)) {
                _context56.n = 2;
                break;
              }
              return _context56.a(2, {
                error: "encrypt error"
              });
            case 2:
              o = te();
              t.fingerPrint = o, t.fingerPrintDetail = o, t._ = new Date().getTime().toString();
              c = I(t);
              _context56.n = 3;
              return B.default.get("https://passport.migu.cn/login/dynamicpassword?".concat(c), {
                headers: {
                  Host: "passport.migu.cn",
                  Referer: "https://passport.migu.cn/login",
                  Origin: "https://passport.migu.cn"
                }
              });
            case 3:
              return _context56.a(2, _context56.v.data);
          }
        }, _callee56);
      }))();
    },
    authn: function authn(e, t) {
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee57() {
        var n, a, _a$publicExponent, r, _a$modulus, s, o, c, u;
        return _regenerator().w(function (_context57) {
          while (1) switch (_context57.n) {
            case 0:
              n = {
                isAsync: !0,
                msisdn: "",
                dynamicPassword: "",
                captcha: "",
                appType: "",
                securityCode: "7619",
                sourceID: "220029",
                imgcodeType: "2",
                fingerPrint: "",
                fingerPrintDetail: ""
              };
              _context57.n = 1;
              return U();
            case 1:
              a = _context57.v;
              _a$publicExponent = a.publicExponent;
              r = _a$publicExponent === void 0 ? "" : _a$publicExponent;
              _a$modulus = a.modulus;
              s = _a$modulus === void 0 ? "" : _a$modulus;
              o = new P();
              if (!(o.setPublic(s, r), n.msisdn = o.encrypt(e) || "", n.dynamicPassword = o.encrypt(t) || "", !n.msisdn || !n.dynamicPassword)) {
                _context57.n = 2;
                break;
              }
              return _context57.a(2, {
                error: "encrypt error"
              });
            case 2:
              c = te();
              n.fingerPrint = c, n.fingerPrintDetail = c;
              u = I(n);
              _context57.n = 3;
              return B.default.post("https://passport.migu.cn/authn/dynamicpassword", u, {
                headers: {
                  Host: "passport.migu.cn",
                  "Content-Type": "application/x-www-form-urlencoded",
                  Referer: "https://passport.migu.cn/login",
                  Origin: "https://passport.migu.cn"
                }
              });
            case 3:
              return _context57.a(2, _context57.v.data);
          }
        }, _callee57);
      }))();
    }
  },
  Bt = /*#__PURE__*/function () {
    var _ref60 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee58(e) {
      var t,
        _args58 = arguments;
      return _regenerator().w(function (_context58) {
        while (1) switch (_context58.n) {
          case 0:
            t = _args58.length > 1 && _args58[1] !== undefined ? _args58[1] : 1;
            _context58.n = 1;
            return i("https://c.musicapp.migu.cn/MIGUM3.0/v3.0/content/recommend-mv?resourceId=".concat(e, "&pageNumber=").concat(t, "&resourceType=D"));
          case 1:
            return _context58.a(2, _context58.v);
        }
      }, _callee58);
    }));
    return function Bt(_x44) {
      return _ref60.apply(this, arguments);
    };
  }(),
  Ft = /*#__PURE__*/function () {
    var _ref61 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee59() {
      return _regenerator().w(function (_context59) {
        while (1) switch (_context59.n) {
          case 0:
            _context59.n = 1;
            return i("https://app.c.nf.migu.cn/pc/bmw/page-data/playlist-square-recommend/v1.0?templateVersion=2");
          case 1:
            return _context59.a(2, _context59.v);
        }
      }, _callee59);
    }));
    return function Ft() {
      return _ref61.apply(this, arguments);
    };
  }(),
  q = /*#__PURE__*/function () {
    var _ref62 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee60(e) {
      var t,
        _args60 = arguments;
      return _regenerator().w(function (_context60) {
        while (1) switch (_context60.n) {
          case 0:
            t = _args60.length > 1 && _args60[1] !== undefined ? _args60[1] : 1;
            _context60.n = 1;
            return i("http://app.c.nf.migu.cn/bmw/search/lrc/v1.0?pageNo=".concat(t, "&text=").concat(e));
          case 1:
            return _context60.a(2, _context60.v);
        }
      }, _callee60);
    }));
    return function q(_x45) {
      return _ref62.apply(this, arguments);
    };
  }(),
  jt = /*#__PURE__*/function () {
    var _ref63 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee61() {
      return _regenerator().w(function (_context61) {
        while (1) switch (_context61.n) {
          case 0:
            _context61.n = 1;
            return i("https://c.musicapp.migu.cn/MIGUM2.0/column/ninan/song-list/v1.0");
          case 1:
            return _context61.a(2, _context61.v);
        }
      }, _callee61);
    }));
    return function jt() {
      return _ref63.apply(this, arguments);
    };
  }(),
  Gt = /*#__PURE__*/function () {
    var _ref64 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee62(e) {
      return _regenerator().w(function (_context62) {
        while (1) switch (_context62.n) {
          case 0:
            _context62.n = 1;
            return i("https://c.musicapp.migu.cn/MIGUM2.0/v2.0/content/getNinanByDate.do?columnTitle=".concat(e));
          case 1:
            return _context62.a(2, _context62.v);
        }
      }, _callee62);
    }));
    return function Gt(_x46) {
      return _ref64.apply(this, arguments);
    };
  }(),
  Vt = /*#__PURE__*/function () {
    var _ref65 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee63(e) {
      var _yield$m8, t, n;
      return _regenerator().w(function (_context63) {
        while (1) switch (_context63.n) {
          case 0:
            _context63.n = 1;
            return m("http://c.musicapp.migu.cn/MIGUM2.0/v2.0/user/sign-reward", {
              cookie: {
                pacmtoken: e
              },
              headers: {
                "location-data": "30.6698676660,104.1229614820",
                channel: "0146921"
              }
            });
          case 1:
            _yield$m8 = _context63.v;
            t = _yield$m8.data;
            n = _yield$m8.cookies;
            return _context63.a(2, {
              data: t,
              newPacmToken: n.pacmtoken || ""
            });
        }
      }, _callee63);
    }));
    return function Vt(_x47) {
      return _ref65.apply(this, arguments);
    };
  }(),
  _t = /*#__PURE__*/function () {
    var _ref66 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee64(e) {
      var _yield$m9, t, n;
      return _regenerator().w(function (_context64) {
        while (1) switch (_context64.n) {
          case 0:
            _context64.n = 1;
            return m("http://u.musicapp.migu.cn/MIGUM3.0/user/sign-center/v1.0", {
              cookie: {
                pacmtoken: e
              },
              headers: {
                channel: "014021I"
              }
            });
          case 1:
            _yield$m9 = _context64.v;
            t = _yield$m9.data;
            n = _yield$m9.cookies;
            return _context64.a(2, {
              data: t,
              newPacmToken: n.pacmtoken || ""
            });
        }
      }, _callee64);
    }));
    return function _t(_x48) {
      return _ref66.apply(this, arguments);
    };
  }(),
  Qt = /*#__PURE__*/function () {
    var _ref67 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee65() {
      var e,
        _yield$m0,
        t,
        n,
        _args65 = arguments;
      return _regenerator().w(function (_context65) {
        while (1) switch (_context65.n) {
          case 0:
            e = _args65.length > 0 && _args65[0] !== undefined ? _args65[0] : "";
            _context65.n = 1;
            return m("https://app.c.nf.migu.cn/pc/bmw/page-data/music-radio/v1.0?templateVersion=1", {
              cookie: e ? {
                pacmtoken: e
              } : void 0
            });
          case 1:
            _yield$m0 = _context65.v;
            t = _yield$m0.data;
            n = _yield$m0.cookies;
            return _context65.a(2, {
              data: t,
              newPacmToken: n.pacmtoken || ""
            });
        }
      }, _callee65);
    }));
    return function Qt() {
      return _ref67.apply(this, arguments);
    };
  }(),
  Ht = /*#__PURE__*/function () {
    var _ref68 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee66(e) {
      var t;
      return _regenerator().w(function (_context66) {
        while (1) switch (_context66.n) {
          case 0:
            t = e.split(",");
            t.map(function (n) {
              return "6000," + n;
            }).join("|");
            _context66.n = 1;
            return i("https://app.c.nf.migu.cn/resource/video-info/by-id/v1.0?requestParams=".concat(t));
          case 1:
            return _context66.a(2, _context66.v);
        }
      }, _callee66);
    }));
    return function Ht(_x49) {
      return _ref68.apply(this, arguments);
    };
  }(),
  qt = /*#__PURE__*/function () {
    var _ref69 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee67(e) {
      var t,
        _args67 = arguments;
      return _regenerator().w(function (_context67) {
        while (1) switch (_context67.n) {
          case 0:
            t = _args67.length > 1 && _args67[1] !== undefined ? _args67[1] : 1;
            _context67.n = 1;
            return i("https://app.c.nf.migu.cn/bmw/hot-search/search/videos/v1.0?pageIndex=".concat(t, "&text=").concat(e), {
              headers: {
                deviceid: b()
              }
            });
          case 1:
            return _context67.a(2, _context67.v);
        }
      }, _callee67);
    }));
    return function qt(_x50) {
      return _ref69.apply(this, arguments);
    };
  }(),
  zt = /*#__PURE__*/function () {
    var _ref70 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee68(e) {
      return _regenerator().w(function (_context68) {
        while (1) switch (_context68.n) {
          case 0:
            _context68.n = 1;
            return i("https://app.c.nf.migu.cn/resource-dataloader/search-suggest/search/v1.0?text=".concat(e));
          case 1:
            return _context68.a(2, _context68.v);
        }
      }, _callee68);
    }));
    return function zt(_x51) {
      return _ref70.apply(this, arguments);
    };
  }(),
  Jt = /*#__PURE__*/function () {
    var _ref71 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee69(e) {
      var t,
        _args69 = arguments;
      return _regenerator().w(function (_context69) {
        while (1) switch (_context69.n) {
          case 0:
            t = _args69.length > 1 && _args69[1] !== undefined ? _args69[1] : "HQ";
            e = e.replace(/,/g, "|");
            _context69.n = 1;
            return i("https://app.c.nf.migu.cn/strategy/short-video/play/v1.0?contentIds=".concat(e, "&formatType=").concat(t));
          case 1:
            return _context69.a(2, _context69.v);
        }
      }, _callee69);
    }));
    return function Jt(_x52) {
      return _ref71.apply(this, arguments);
    };
  }(),
  Kt = /*#__PURE__*/function () {
    var _ref72 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee70(e) {
      var t,
        _args70 = arguments;
      return _regenerator().w(function (_context70) {
        while (1) switch (_context70.n) {
          case 0:
            t = _args70.length > 1 && _args70[1] !== undefined ? _args70[1] : "";
            _context70.n = 1;
            return i("https://app.c.nf.migu.cn/user/i/user-content-list/v1.0?nextPageId=".concat(t, "&videoUserId=").concat(e));
          case 1:
            return _context70.a(2, _context70.v);
        }
      }, _callee70);
    }));
    return function Kt(_x53) {
      return _ref72.apply(this, arguments);
    };
  }(),
  Wt = /*#__PURE__*/function () {
    var _ref73 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee71(e) {
      return _regenerator().w(function (_context71) {
        while (1) switch (_context71.n) {
          case 0:
            _context71.n = 1;
            return i("https://app.c.nf.migu.cn/resource/vrbt/opnum/v1.0?resourceType=M&contentIds=".concat(e));
          case 1:
            return _context71.a(2, _context71.v);
        }
      }, _callee71);
    }));
    return function Wt(_x54) {
      return _ref73.apply(this, arguments);
    };
  }(),
  Xt = /*#__PURE__*/function () {
    var _ref74 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee72(e) {
      return _regenerator().w(function (_context72) {
        while (1) switch (_context72.n) {
          case 0:
            e = e.replace(/,/g, "|");
            _context72.n = 1;
            return i("https://app.c.nf.migu.cn/strategy/vrbt/play/v1.0?contentIds=".concat(e), {
              headers: {
                channel: "014X031"
              }
            });
          case 1:
            return _context72.a(2, _context72.v);
        }
      }, _callee72);
    }));
    return function Xt(_x55) {
      return _ref74.apply(this, arguments);
    };
  }(),
  ne = 2654435769n,
  ae = 32,
  Zt = 48;
function d(e) {
  var t = 9223372036854775807n,
    n = -9223372036854775808n;
  return e > t ? d(e - (1n << 64n)) : e < n ? d(e + (1n << 64n)) : e;
}
function Yt(e) {
  var t = [];
  var _iterator5 = _createForOfIteratorHelper(e),
    _step5;
  try {
    for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
      var n = _step5.value;
      var a = en(n);
      for (var r = 0; r < 8; r++) t.push(a[r]);
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  for (; t[t.length - 1] === Zt;) t.pop();
  return Buffer.from(t);
}
function en(e) {
  var t = Buffer.alloc(8);
  return t.writeBigInt64LE(e, 0), t;
}
function tn(e, t) {
  var n = e;
  for (; n.length < t;) n += "0";
  return n;
}
function nn(e) {
  var t = Math.floor(e.length / 16),
    n = new Array(t);
  for (var a = 0; a < t; a++) n[a] = d(BigInt("0x" + e.substring(a * 16, a * 16 + 16)));
  return n;
}
function re(e, t) {
  return e.readBigInt64LE(t);
}
function an(e) {
  var t = Buffer.alloc(e.length * 2);
  for (var o = 0; o < e.length; o++) t[o * 2] = e[o], t[o * 2 + 1] = 0;
  var n = (t.length % 8 === 0 ? 0 : 1) + Math.floor(t.length / 8),
    a = new Array(n);
  for (var _o = 0; _o < n - 1; _o++) a[_o] = re(t, _o * 8);
  var r = Buffer.alloc(8),
    s = 0;
  for (var _o2 = (n - 1) * 8; _o2 < t.length; _o2++) r[s] = t[_o2], s++;
  return a[n - 1] = re(r, 0), a;
}
function rn(e, t) {
  var n = e.length;
  if (n >= 1) {
    var a = e[0],
      r = d((6n + BigInt(Math.floor(52 / n))) * ne);
    for (;;) {
      var s = r;
      if (s === 0n) break;
      var o = d(3n & s >> 2n),
        c = n;
      for (; c--, c > 0;) {
        var p = e[c - 1],
          g = c;
        a = d(e[g] - d(d(d(a ^ s) + d(p ^ t[Number(d(3n & BigInt(c) ^ o))])) ^ d(d(d(p >> 5n) ^ d(a << 2n)) + d(d(a >> 3n) ^ d(p << 4n))))), e[g] = a;
      }
      var u = e[n - 1];
      a = d(e[0] - d(d(d(t[Number(d(BigInt(c) & 3n ^ o))] ^ u) + d(a ^ s)) ^ d(d(d(u >> 5n) ^ d(a << 2n)) + d(d(a >> 3n) ^ d(u << 4n))))), e[0] = a, r = d(s - ne);
    }
  }
  return e;
}
function ve(e) {
  if (e == null || e.length < ae) return e;
  var t = rn(nn(e), an(Buffer.from(tn("karakal@123Qcomyidongtiantianhaoting", ae), "utf8")));
  return Yt(t).toString("utf16le");
}
function we(e) {
  var t = e.startsWith("(") ? 1 : e.startsWith("[") ? 2 : 0;
  e = e.replace(/[()\[\]]/g, "").trim();
  var n = Number(e.split(",")[0]),
    a = Math.floor(n / 6e4).toString().padStart(2, "0"),
    r = Math.floor(n / 1e3 % 60).toString().padStart(2, "0"),
    s = Math.floor(n % 1e3).toString().padStart(3, "0");
  return t === 1 ? "[".concat(a, ":").concat(r, ".").concat(s, "]") : e;
}
function ke(e) {
  return e.split("\n").reduce(function (a, r, s) {
    if (r = r.trim(), r === "") return a;
    if (!"1234567890".split("").includes(String(r[1]))) return a.push(r), a;
    r = r.replace(/\[[^\]]*\]/g, "");
    var o = 0,
      c = 0,
      u = "";
    for (; o !== -1;) {
      var p = r.indexOf("(", o);
      if (p === -1) break;
      var g = r.indexOf(")", p);
      if (g === -1) break;
      var l = r.substring(p, g + 1),
        h = r.substring(c, p);
      if (h && l) c = g + 1, o = g + 1;else break;
      u += "".concat(we(l)).concat(h);
    }
    return a.push(u + "\n"), a;
  }, []).join("");
}
var z = /*#__PURE__*/function () {
    var _ref75 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee73(e) {
      var t,
        n,
        a,
        r,
        s,
        o,
        c,
        u,
        p,
        g,
        l,
        h,
        _h,
        _h2,
        _args73 = arguments;
      return _regenerator().w(function (_context73) {
        while (1) switch (_context73.n) {
          case 0:
            t = _args73.length > 1 && _args73[1] !== undefined ? _args73[1] : "lrc";
            if (!(e === "")) {
              _context73.n = 1;
              break;
            }
            return _context73.a(2, {
              error: "contentId is empty!",
              success: !1
            });
          case 1:
            n = t.split(",");
            if (!(n.length === 0)) {
              _context73.n = 2;
              break;
            }
            return _context73.a(2, {
              error: "types is empty!",
              success: !1
            });
          case 2:
            _context73.n = 3;
            return M.default.get("https://app.u.nf.migu.cn/MIGUM2.0/v1.0/content/resourceinfo.do?resourceId=".concat(e, "&resourceType=2"));
          case 3:
            a = _context73.v;
            r = a.data.code.toString() || "";
            s = a.data.resource[0] || {};
            if (!(r !== "000000")) {
              _context73.n = 4;
              break;
            }
            return _context73.a(2, {
              success: !1,
              status: a.status,
              error: a.data.info || a.data
            });
          case 4:
            if (!(s.length === 0)) {
              _context73.n = 5;
              break;
            }
            return _context73.a(2, {
              error: "data.length = 0 !",
              success: !1,
              data: s
            });
          case 5:
            if (!(n.includes("lrc") && (c = s.lrcUrl || "", c !== ""))) {
              _context73.n = 7;
              break;
            }
            _context73.n = 6;
            return M.default.get(c);
          case 6:
            h = _context73.v;
            h.status === 200 && (o = h.data || "");
          case 7:
            if (!(n.includes("trc") && (l = s.trcUrl || "", l !== ""))) {
              _context73.n = 9;
              break;
            }
            _context73.n = 8;
            return M.default.get(l);
          case 8:
            _h = _context73.v;
            _h.status === 200 && (g = _h.data || "");
          case 9:
            if (!(n.includes("mrc") && (p = s.mrcUrl || "", p !== ""))) {
              _context73.n = 11;
              break;
            }
            _context73.n = 10;
            return M.default.get(p);
          case 10:
            _h2 = _context73.v;
            _h2.status === 200 && (u = ke(ve(_h2.data || "")));
          case 11:
            return _context73.a(2, {
              success: !0,
              lrc: o,
              lrcUrl: c,
              mrc: u,
              mrcUrl: p,
              trc: g,
              trcUrl: l
            });
        }
      }, _callee73);
    }));
    return function z(_x56) {
      return _ref75.apply(this, arguments);
    };
  }(),
  sn = /*#__PURE__*/function () {
    var _ref76 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee74(e, t, n, a, r) {
      var s, _yield$m1, o, c;
      return _regenerator().w(function (_context74) {
        while (1) switch (_context74.n) {
          case 0:
            s = {};
            if (!(t === "playlist")) {
              _context74.n = 1;
              break;
            }
            s = {
              outOPType: "03",
              outResourceType: "2021",
              outResourceId: n,
              outResourceName: encodeURIComponent(a || "")
            };
            _context74.n = 4;
            break;
          case 1:
            if (!(t === "comment")) {
              _context74.n = 2;
              break;
            }
            s = {
              outOPType: "08",
              outResourceType: "3002",
              outOwner: r,
              outResourceId: n,
              outResourceName: "%E8%AF%84%E8%AE%BA"
            };
            _context74.n = 4;
            break;
          case 2:
            if (!(t === "album")) {
              _context74.n = 3;
              break;
            }
            s = {
              outOPType: "03",
              outResourceType: "2003",
              outResourceId: n,
              outResourceName: encodeURIComponent(a || "")
            };
            _context74.n = 4;
            break;
          case 3:
            return _context74.a(2, {
              success: !1,
              err: "\u672A\u77E5type\u7C7B\u578B -playlist\u6216comment\u6216album"
            });
          case 4:
            _context74.n = 5;
            return m("https://app.u.nf.migu.cn/MIGUM2.0/v1.0/user/add_collection.do", {
              params: s,
              cookie: {
                pacmtoken: e
              }
            });
          case 5:
            _yield$m1 = _context74.v;
            o = _yield$m1.data;
            c = _yield$m1.cookies;
            return _context74.a(2, {
              data: o,
              newPacmToken: c.pacmtoken || ""
            });
        }
      }, _callee74);
    }));
    return function sn(_x57, _x58, _x59, _x60, _x61) {
      return _ref76.apply(this, arguments);
    };
  }(),
  on = /*#__PURE__*/function () {
    var _ref77 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee75(e, t, n, a) {
      var r, _yield$m10, s, o;
      return _regenerator().w(function (_context75) {
        while (1) switch (_context75.n) {
          case 0:
            r = {};
            if (!(t === "playlist")) {
              _context75.n = 1;
              break;
            }
            r = {
              OPType: "03",
              resourceType: "2021",
              resourceId: n
            };
            _context75.n = 4;
            break;
          case 1:
            if (!(t === "comment")) {
              _context75.n = 2;
              break;
            }
            r = {
              OPType: "08",
              resourceType: "3002",
              outOwner: a,
              resourceId: n
            };
            _context75.n = 4;
            break;
          case 2:
            if (!(t === "album")) {
              _context75.n = 3;
              break;
            }
            r = {
              OPType: "03",
              resourceType: "2003",
              resourceId: n
            };
            _context75.n = 4;
            break;
          case 3:
            return _context75.a(2, {
              success: !1,
              err: "\u672A\u77E5type\u7C7B\u578B -playlist,comment\u6216album"
            });
          case 4:
            _context75.n = 5;
            return m("https://app.u.nf.migu.cn/MIGUM2.0/v1.0/user/del_collection.do", {
              params: r,
              cookie: {
                pacmtoken: e
              }
            });
          case 5:
            _yield$m10 = _context75.v;
            s = _yield$m10.data;
            o = _yield$m10.cookies;
            return _context75.a(2, {
              data: s,
              newPacmToken: o.pacmtoken || ""
            });
        }
      }, _callee75);
    }));
    return function on(_x62, _x63, _x64, _x65) {
      return _ref77.apply(this, arguments);
    };
  }(),
  cn = /*#__PURE__*/function () {
    var _ref78 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee76(e, t) {
      var n, _yield$m11, a, r;
      return _regenerator().w(function (_context76) {
        while (1) switch (_context76.n) {
          case 0:
            n = t.split(",");
            _context76.n = 1;
            return m("https://app.c.nf.migu.cn/pc/user/api/add-music-list-song/v1.0", {
              method: "POST",
              cookie: {
                pacmtoken: e
              },
              body: JSON.stringify({
                contentIds: n
              }),
              headers: {
                "Content-Type": "application/json"
              }
            });
          case 1:
            _yield$m11 = _context76.v;
            a = _yield$m11.data;
            r = _yield$m11.cookies;
            return _context76.a(2, {
              data: a,
              newPacmToken: r.pacmtoken || ""
            });
        }
      }, _callee76);
    }));
    return function cn(_x66, _x67) {
      return _ref78.apply(this, arguments);
    };
  }(),
  un = /*#__PURE__*/function () {
    var _ref79 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee77(e, t) {
      var n, _yield$m12, a, r;
      return _regenerator().w(function (_context77) {
        while (1) switch (_context77.n) {
          case 0:
            n = {
              channel: "23",
              contentId: t,
              songflag: "2"
            };
            _context77.n = 1;
            return m("https://app.c.nf.migu.cn/pc/user/h5-import-musiclist/v1.0", {
              method: "POST",
              cookie: {
                pacmtoken: e
              },
              body: JSON.stringify(n),
              headers: {
                "Content-Type": "application/json"
              }
            });
          case 1:
            _yield$m12 = _context77.v;
            a = _yield$m12.data;
            r = _yield$m12.cookies;
            return _context77.a(2, {
              data: a,
              newPacmToken: r.pacmtoken || ""
            });
        }
      }, _callee77);
    }));
    return function un(_x68, _x69) {
      return _ref79.apply(this, arguments);
    };
  }(),
  pn = /*#__PURE__*/function () {
    var _ref80 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee78(e, t, n) {
      var a, _yield$m13, r, s;
      return _regenerator().w(function (_context78) {
        while (1) switch (_context78.n) {
          case 0:
            a = {
              title: t,
              channel: "23",
              id: n,
              songflag: "0"
            };
            _context78.n = 1;
            return m("https://app.c.nf.migu.cn/pc/user/h5-import-musiclist/v1.0", {
              method: "POST",
              cookie: {
                pacmtoken: e
              },
              body: JSON.stringify(a),
              headers: {
                "Content-Type": "application/json"
              }
            });
          case 1:
            _yield$m13 = _context78.v;
            r = _yield$m13.data;
            s = _yield$m13.cookies;
            return _context78.a(2, {
              data: r,
              newPacmToken: s.pacmtoken || ""
            });
        }
      }, _callee78);
    }));
    return function pn(_x70, _x71, _x72) {
      return _ref80.apply(this, arguments);
    };
  }(),
  mn = /*#__PURE__*/function () {
    var _ref81 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee79(e, t) {
      var n, _yield$m14, a, r;
      return _regenerator().w(function (_context79) {
        while (1) switch (_context79.n) {
          case 0:
            n = {
              title: t,
              channel: "23",
              type: "self_build"
            };
            _context79.n = 1;
            return m("https://app.c.nf.migu.cn/pc/open/api/music-list/add/v2.0", {
              method: "POST",
              cookie: {
                pacmtoken: e
              },
              body: JSON.stringify(n),
              headers: {
                "Content-Type": "application/json"
              }
            });
          case 1:
            _yield$m14 = _context79.v;
            a = _yield$m14.data;
            r = _yield$m14.cookies;
            return _context79.a(2, {
              data: a,
              newPacmToken: r.pacmtoken || ""
            });
        }
      }, _callee79);
    }));
    return function mn(_x73, _x74) {
      return _ref81.apply(this, arguments);
    };
  }(),
  gn = /*#__PURE__*/function () {
    var _ref82 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee80(e, t) {
      var _yield$m15, n, a;
      return _regenerator().w(function (_context80) {
        while (1) switch (_context80.n) {
          case 0:
            _context80.n = 1;
            return m("https://app.c.nf.migu.cn/pc/v1.0/user/deleteMusicList.do?channel=23&id=".concat(t), {
              cookie: {
                pacmtoken: e
              }
            });
          case 1:
            _yield$m15 = _context80.v;
            n = _yield$m15.data;
            a = _yield$m15.cookies;
            return _context80.a(2, {
              data: n,
              newPacmToken: a.pacmtoken || ""
            });
        }
      }, _callee80);
    }));
    return function gn(_x75, _x76) {
      return _ref82.apply(this, arguments);
    };
  }(),
  dn = /*#__PURE__*/function () {
    var _ref83 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee81(e) {
      var t,
        _args81 = arguments;
      return _regenerator().w(function (_context81) {
        while (1) switch (_context81.n) {
          case 0:
            t = _args81.length > 1 && _args81[1] !== undefined ? _args81[1] : 1;
            _context81.n = 1;
            return i("https://app.c.nf.migu.cn/pc/column/music-radio/scene/song/v3.0?remain=0&pageNo=".concat(t, "&actionId=1&radioId=").concat(e));
          case 1:
            return _context81.a(2, _context81.v);
        }
      }, _callee81);
    }));
    return function dn(_x77) {
      return _ref83.apply(this, arguments);
    };
  }(),
  ln = /*#__PURE__*/function () {
    var _ref84 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee82() {
      return _regenerator().w(function (_context82) {
        while (1) switch (_context82.n) {
          case 0:
            _context82.n = 1;
            return i("https://app.c.nf.migu.cn/pc/v1.0/template/get-new-cd-list-header");
          case 1:
            return _context82.a(2, _context82.v);
        }
      }, _callee82);
    }));
    return function ln() {
      return _ref84.apply(this, arguments);
    };
  }(),
  fn = /*#__PURE__*/function () {
    var _ref85 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee83() {
      return _regenerator().w(function (_context83) {
        while (1) switch (_context83.n) {
          case 0:
            _context83.n = 1;
            return i("https://app.c.nf.migu.cn/pc/v1.0/template/get-new-music-list-header");
          case 1:
            return _context83.a(2, _context83.v);
        }
      }, _callee83);
    }));
    return function fn() {
      return _ref85.apply(this, arguments);
    };
  }(),
  hn = /*#__PURE__*/function () {
    var _ref86 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee84(e) {
      return _regenerator().w(function (_context84) {
        while (1) switch (_context84.n) {
          case 0:
            _context84.n = 1;
            return i("https://app.c.nf.migu.cn/column/column-info/h5/v2.0?columnId=".concat(e));
          case 1:
            return _context84.a(2, _context84.v);
        }
      }, _callee84);
    }));
    return function hn(_x78) {
      return _ref86.apply(this, arguments);
    };
  }(),
  yn = /*#__PURE__*/function () {
    var _ref87 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee85(e, t, n) {
      var a, _yield$m16, r, s;
      return _regenerator().w(function (_context85) {
        while (1) switch (_context85.n) {
          case 0:
            a = {
              id: t,
              contentIds: n.split(",")
            };
            _context85.n = 1;
            return m("https://app.c.nf.migu.cn/pc/user/api/add-music-list-song/v1.0", {
              method: "POST",
              cookie: {
                pacmtoken: e
              },
              body: JSON.stringify(a),
              headers: {
                "Content-Type": "application/json"
              }
            });
          case 1:
            _yield$m16 = _context85.v;
            r = _yield$m16.data;
            s = _yield$m16.cookies;
            return _context85.a(2, {
              data: r,
              newPacmToken: s.pacmtoken || ""
            });
        }
      }, _callee85);
    }));
    return function yn(_x79, _x80, _x81) {
      return _ref87.apply(this, arguments);
    };
  }(),
  vn = /*#__PURE__*/function () {
    var _ref88 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee86(e, t, n) {
      var a, _yield$m17, r, s;
      return _regenerator().w(function (_context86) {
        while (1) switch (_context86.n) {
          case 0:
            a = {
              channel: "23",
              songflag: "2",
              contentId: n,
              id: t
            };
            _context86.n = 1;
            return m("https://app.c.nf.migu.cn/pc/user/h5-import-musiclist/v1.0", {
              method: "POST",
              cookie: {
                pacmtoken: e
              },
              body: JSON.stringify(a),
              headers: {
                "Content-Type": "application/json"
              }
            });
          case 1:
            _yield$m17 = _context86.v;
            r = _yield$m17.data;
            s = _yield$m17.cookies;
            return _context86.a(2, {
              data: r,
              newPacmToken: s.pacmtoken || ""
            });
        }
      }, _callee86);
    }));
    return function vn(_x82, _x83, _x84) {
      return _ref88.apply(this, arguments);
    };
  }(),
  wn = /*#__PURE__*/function () {
    var _ref89 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee87(e) {
      var t,
        n,
        a,
        _args87 = arguments;
      return _regenerator().w(function (_context87) {
        while (1) switch (_context87.n) {
          case 0:
            t = _args87.length > 1 && _args87[1] !== undefined ? _args87[1] : "";
            n = _args87.length > 2 && _args87[2] !== undefined ? _args87[2] : "";
            a = "https://app.c.nf.migu.cn/resource/video-user";
            if (!(e === "uid")) {
              _context87.n = 1;
              break;
            }
            a += "/by-uid/v1.0?uid=".concat(t);
            _context87.n = 3;
            break;
          case 1:
            if (!(e === "videoUserId")) {
              _context87.n = 2;
              break;
            }
            a += "/by-id/v1.0?videoUserId=".concat(n);
            _context87.n = 3;
            break;
          case 2:
            return _context87.a(2, {
              error: "Invalid parameter type",
              success: !1
            });
          case 3:
            return _context87.a(2, i(a));
        }
      }, _callee87);
    }));
    return function wn(_x85) {
      return _ref89.apply(this, arguments);
    };
  }(),
  kn = /*#__PURE__*/function () {
    var _ref90 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee88(e) {
      return _regenerator().w(function (_context88) {
        while (1) switch (_context88.n) {
          case 0:
            _context88.n = 1;
            return i("http://c.musicapp.migu.cn/MIGUM2.0/v2.0/content/queryConcertSummary.do?columnId=".concat(e));
          case 1:
            return _context88.a(2, _context88.v);
        }
      }, _callee88);
    }));
    return function kn(_x86) {
      return _ref90.apply(this, arguments);
    };
  }(),
  In = /*#__PURE__*/function () {
    var _ref91 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee89(e, t) {
      var n,
        _args89 = arguments;
      return _regenerator().w(function (_context89) {
        while (1) switch (_context89.n) {
          case 0:
            n = _args89.length > 2 && _args89[2] !== undefined ? _args89[2] : 1;
            _context89.n = 1;
            return i("http://c.musicapp.migu.cn/MIGUM2.0/v2.1/danmaku/liveServerHosts.do?concertId=".concat(e, "&liveId=").concat(t, "&liveType=1&rateLevel=").concat(n), {
              headers: {
                channel: "0146921"
              }
            });
          case 1:
            return _context89.a(2, _context89.v);
        }
      }, _callee89);
    }));
    return function In(_x87, _x88) {
      return _ref91.apply(this, arguments);
    };
  }(),
  bn = /*#__PURE__*/function () {
    var _ref92 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee90(e) {
      return _regenerator().w(function (_context90) {
        while (1) switch (_context90.n) {
          case 0:
            _context90.n = 1;
            return i("https://app.c.nf.migu.cn/MIGUM3.0/v1.0/template/concert-detail/release?columnId=".concat(e, "&templateVersion=10"));
          case 1:
            return _context90.a(2, _context90.v);
        }
      }, _callee90);
    }));
    return function bn(_x89) {
      return _ref92.apply(this, arguments);
    };
  }(),
  Sn = /*#__PURE__*/function () {
    var _ref93 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee91(e) {
      var t,
        n,
        _args91 = arguments;
      return _regenerator().w(function (_context91) {
        while (1) switch (_context91.n) {
          case 0:
            t = _args91.length > 1 && _args91[1] !== undefined ? _args91[1] : 1;
            n = _args91.length > 2 && _args91[2] !== undefined ? _args91[2] : 20;
            _context91.n = 1;
            return i("http://b.musicapp.migu.cn/MIGUM2.0/v1.0/danmaku/danmakuHisListPage.do?page=".concat(t, "&pageSize=").concat(n, "&resourceId=").concat(e));
          case 1:
            return _context91.a(2, _context91.v);
        }
      }, _callee91);
    }));
    return function Sn(_x90) {
      return _ref93.apply(this, arguments);
    };
  }(),
  J = /*#__PURE__*/function () {
    var _ref94 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee92(e) {
      return _regenerator().w(function (_context92) {
        while (1) switch (_context92.n) {
          case 0:
            e = encodeURIComponent(e);
            _context92.n = 1;
            return i("http://c.musicapp.migu.cn/v1.0/content/get-import-songList?url=".concat(e));
          case 1:
            return _context92.a(2, _context92.v);
        }
      }, _callee92);
    }));
    return function J(_x91) {
      return _ref94.apply(this, arguments);
    };
  }(),
  Tn = /*#__PURE__*/function () {
    var _ref95 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee93(e) {
      var t,
        n,
        a,
        _args93 = arguments,
        _t3;
      return _regenerator().w(function (_context93) {
        while (1) switch (_context93.n) {
          case 0:
            t = _args93.length > 1 && _args93[1] !== undefined ? _args93[1] : "PQ";
            n = _args93.length > 2 ? _args93[2] : undefined;
            a = _args93.length > 3 && _args93[3] !== undefined ? _args93[3] : !0;
            if (!(a && (!n || n === "0"))) {
              _context93.n = 1;
              break;
            }
            _t3 = "";
            _context93.n = 3;
            break;
          case 1:
            _context93.n = 2;
            return Ie.default.head(a ? "https://c.musicapp.migu.cn/strategy/listen-song/v2.3" : "https://app.pd.nf.migu.cn/MIGUM2.0/v1.0/content/sub/listenSong.do", {
              maxRedirects: 0,
              params: {
                toneFlag: "PQ",
                copyrightId: n || "0",
                contentId: e,
                resourceType: "2",
                channel: "0146921"
              },
              headers: {
                "User-Agent": "okhttp/3.14.9"
              }
            }).catch(function (r) {
              return r.response;
            }).then(function (r) {
              var _ref96;
              var s, o;
              return (_ref96 = (o = (s = r == null ? void 0 : r.headers) == null ? void 0 : s.location) == null ? void 0 : o.split("?")[0]) !== null && _ref96 !== void 0 ? _ref96 : "";
            }).then(function (r) {
              return C(r, t, "PQ");
            });
          case 2:
            _t3 = _context93.v;
          case 3:
            return _context93.a(2, _t3);
        }
      }, _callee93);
    }));
    return function Tn(_x92) {
      return _ref95.apply(this, arguments);
    };
  }(),
  Mn = /*#__PURE__*/function () {
    var _ref97 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee94(e) {
      return _regenerator().w(function (_context94) {
        while (1) switch (_context94.n) {
          case 0:
            _context94.n = 1;
            return i("https://app.c.nf.migu.cn/v1.0/liveshow/query-mv-detail?concertId=".concat(e));
          case 1:
            return _context94.a(2, _context94.v);
        }
      }, _callee94);
    }));
    return function Mn(_x93) {
      return _ref97.apply(this, arguments);
    };
  }(),
  Pn = /*#__PURE__*/function () {
    var _ref98 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee95(e) {
      return _regenerator().w(function (_context95) {
        while (1) switch (_context95.n) {
          case 0:
            _context95.n = 1;
            return i("https://app.c.nf.migu.cn/MIGUM2.0/strategy/mv-player/video/v1.0?songId=".concat(e), {
              headers: {
                channel: "0146921"
              }
            });
          case 1:
            return _context95.a(2, _context95.v);
        }
      }, _callee95);
    }));
    return function Pn(_x94) {
      return _ref98.apply(this, arguments);
    };
  }(),
  Un = /*#__PURE__*/function () {
    var _ref99 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee96(e, t) {
      var n,
        a,
        r,
        _yield$m18,
        s,
        o,
        _args96 = arguments;
      return _regenerator().w(function (_context96) {
        while (1) switch (_context96.n) {
          case 0:
            n = _args96.length > 2 && _args96[2] !== undefined ? _args96[2] : "singer";
            a = t.split(",");
            if (!(a.length === 0 || n === "" || a.length > 100)) {
              _context96.n = 1;
              break;
            }
            return _context96.a(2, {
              success: !1,
              data: {
                error: "\u4F5C\u8005id\u5217\u8868\u4E0D\u80FD\u4E3A\u7A7A\uFF0C\u4E14\u6700\u591A100\u4E2A"
              },
              newPacmToken: ""
            });
          case 1:
            r = a.map(function (c) {
              return {
                authorId: c,
                authorType: n
              };
            });
            _context96.n = 2;
            return m("https://app.u.nf.migu.cn/user/i/social/is-follow-subscribe/v1.0", {
              method: "POST",
              cookie: {
                pacmtoken: e
              },
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                actionType: 2,
                authors: r
              })
            });
          case 2:
            _yield$m18 = _context96.v;
            s = _yield$m18.data;
            o = _yield$m18.cookies;
            return _context96.a(2, {
              data: s,
              newPacmToken: o.pacmtoken || ""
            });
        }
      }, _callee96);
    }));
    return function Un(_x95, _x96) {
      return _ref99.apply(this, arguments);
    };
  }(),
  Cn = /*#__PURE__*/function () {
    var _ref100 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee97() {
      var e,
        _args97 = arguments;
      return _regenerator().w(function (_context97) {
        while (1) switch (_context97.n) {
          case 0:
            e = _args97.length > 0 && _args97[0] !== undefined ? _args97[0] : 10;
            _context97.n = 1;
            return i("http://app.c.nf.migu.cn/bmw/vip-exclusive/auditions-list/v1.0?pageSize=".concat(e));
          case 1:
            return _context97.a(2, _context97.v);
        }
      }, _callee97);
    }));
    return function Cn() {
      return _ref100.apply(this, arguments);
    };
  }(),
  $n = /*#__PURE__*/function () {
    var _ref101 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee98(e) {
      return _regenerator().w(function (_context98) {
        while (1) switch (_context98.n) {
          case 0:
            _context98.n = 1;
            return i("https://app.c.nf.migu.cn/user/api/my-page-header/v1.0", {
              params: {
                userId: e
              }
            });
          case 1:
            return _context98.a(2, _context98.v);
        }
      }, _callee98);
    }));
    return function $n(_x97) {
      return _ref101.apply(this, arguments);
    };
  }(),
  Nn = /*#__PURE__*/function () {
    var _ref102 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee99(e, t) {
      var _t4;
      return _regenerator().w(function (_context99) {
        while (1) switch (_context99.n) {
          case 0:
            if (!(!e && !t)) {
              _context99.n = 1;
              break;
            }
            _t4 = {
              data: {
                error: "userId or videoUserId is required"
              }
            };
            _context99.n = 3;
            break;
          case 1:
            _context99.n = 2;
            return i("https://app.c.nf.migu.cn/user/api/my-page-music/v1.0", {
              params: {
                userId: e,
                videoUserId: t
              },
              headers: {
                channel: "0146931"
              }
            });
          case 2:
            _t4 = _context99.v;
          case 3:
            return _context99.a(2, _t4);
        }
      }, _callee99);
    }));
    return function Nn(_x98, _x99) {
      return _ref102.apply(this, arguments);
    };
  }(),
  An = /*#__PURE__*/function () {
    var _ref103 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee100(e, t) {
      var n;
      return _regenerator().w(function (_context100) {
        while (1) switch (_context100.n) {
          case 0:
            if (!(!e && !t)) {
              _context100.n = 1;
              break;
            }
            return _context100.a(2, {
              success: !1,
              data: {
                error: "pageId or sceneId is required"
              }
            });
          case 1:
            if (!(e && t)) {
              _context100.n = 2;
              break;
            }
            return _context100.a(2, {
              success: !1,
              data: {
                error: "choose pageId or sceneId to get page info"
              }
            });
          case 2:
            n = "https://app.c.nf.migu.cn/bmw";
            if (!e) {
              _context100.n = 4;
              break;
            }
            _context100.n = 3;
            return i("".concat(n, "/page-info/v1.0?pageId=").concat(e));
          case 3:
            return _context100.a(2, _context100.v);
          case 4:
            if (!t) {
              _context100.n = 6;
              break;
            }
            _context100.n = 5;
            return i("".concat(n, "/page/view/v1.0?columnId=").concat(t));
          case 5:
            return _context100.a(2, _context100.v);
          case 6:
            return _context100.a(2);
        }
      }, _callee100);
    }));
    return function An(_x100, _x101) {
      return _ref103.apply(this, arguments);
    };
  }(),
  Ln = /*#__PURE__*/function () {
    var _ref104 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee101() {
      return _regenerator().w(function (_context101) {
        while (1) switch (_context101.n) {
          case 0:
            _context101.n = 1;
            return i("https://app.c.nf.migu.cn/bmw/music/nav-bar/v1.0");
          case 1:
            return _context101.a(2, _context101.v);
        }
      }, _callee101);
    }));
    return function Ln() {
      return _ref104.apply(this, arguments);
    };
  }(),
  xn = /*#__PURE__*/function () {
    var _ref105 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee102(e) {
      var _yield$m19, t, n;
      return _regenerator().w(function (_context102) {
        while (1) switch (_context102.n) {
          case 0:
            _context102.n = 1;
            return m("https://app.c.nf.migu.cn/resource-dataloader/recommend-video/v2.0", {
              method: "GET",
              cookie: {
                pacmtoken: e
              },
              params: {
                currentScreen: 1,
                scene: "home_selected"
              },
              headers: {
                "Content-Type": "application/json"
              }
            });
          case 1:
            _yield$m19 = _context102.v;
            t = _yield$m19.data;
            n = _yield$m19.cookies;
            return _context102.a(2, {
              data: t,
              newPacmToken: n.pacmtoken || ""
            });
        }
      }, _callee102);
    }));
    return function xn(_x102) {
      return _ref105.apply(this, arguments);
    };
  }(),
  Dn = /*#__PURE__*/function () {
    var _ref106 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee103(e) {
      var t,
        _args103 = arguments;
      return _regenerator().w(function (_context103) {
        while (1) switch (_context103.n) {
          case 0:
            t = _args103.length > 1 && _args103[1] !== undefined ? _args103[1] : 1;
            _context103.n = 1;
            return i("https://app.c.nf.migu.cn/bmw/page-data/vrbt/follow-videouserlist/v2.0", {
              params: {
                offset: t - 1,
                templateVersion: 1,
                uid: e
              }
            });
          case 1:
            return _context103.a(2, _context103.v);
        }
      }, _callee103);
    }));
    return function Dn(_x103) {
      return _ref106.apply(this, arguments);
    };
  }(),
  Rn = /*#__PURE__*/function () {
    var _ref107 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee104(e) {
      var _t5;
      return _regenerator().w(function (_context104) {
        while (1) switch (_context104.n) {
          case 0:
            if (!(e.type === "music")) {
              _context104.n = 2;
              break;
            }
            _context104.n = 1;
            return i("https://app.c.nf.migu.cn/MIGUM2.0/v1.0/user/follower.do", {
              params: {
                pageNo: e.page || 1,
                pageSize: e.size || 20,
                userId: e.userId
              }
            });
          case 1:
            return _context104.a(2, _context104.v);
          case 2:
            if (!(e.type === "vrbt")) {
              _context104.n = 6;
              break;
            }
            if (!(!e.userId && !e.videoUserId)) {
              _context104.n = 3;
              break;
            }
            _t5 = {
              success: !1,
              error: "userId or videoUserId is required"
            };
            _context104.n = 5;
            break;
          case 3:
            _context104.n = 4;
            return i("https://app.c.nf.migu.cn/user/i/social/fans-list/v1.0", {
              params: {
                userId: e.userId,
                videoUserId: e.videoUserId
              }
            });
          case 4:
            _t5 = _context104.v;
          case 5:
            return _context104.a(2, _t5);
          case 6:
            return _context104.a(2);
        }
      }, _callee104);
    }));
    return function Rn(_x104) {
      return _ref107.apply(this, arguments);
    };
  }(),
  En = /*#__PURE__*/function () {
    var _ref108 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee105(e, t) {
      var n,
        a,
        _args105 = arguments,
        _t6,
        _t7;
      return _regenerator().w(function (_context105) {
        while (1) switch (_context105.n) {
          case 0:
            n = _args105.length > 2 && _args105[2] !== undefined ? _args105[2] : 1;
            a = _args105.length > 3 && _args105[3] !== undefined ? _args105[3] : 20;
            if (!e) {
              _context105.n = 4;
              break;
            }
            if (!(t !== "user" && t !== "singer")) {
              _context105.n = 1;
              break;
            }
            _t7 = {
              success: !1,
              error: "type is invalid"
            };
            _context105.n = 3;
            break;
          case 1:
            _context105.n = 2;
            return i("https://app.c.nf.migu.cn/MIGUM2.0/v1.0/user/followingSingers.do", {
              params: {
                pageNo: n,
                pageSize: a,
                userId: e,
                userType: t === "singer" ? "1" : "2"
              }
            });
          case 2:
            _t7 = _context105.v;
          case 3:
            _t6 = _t7;
            _context105.n = 5;
            break;
          case 4:
            _t6 = {
              success: !1,
              error: "userId is required"
            };
          case 5:
            return _context105.a(2, _t6);
        }
      }, _callee105);
    }));
    return function En(_x105, _x106) {
      return _ref108.apply(this, arguments);
    };
  }(),
  On = /*#__PURE__*/function () {
    var _ref109 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee106(e, t) {
      var _yield$m20, n, a;
      return _regenerator().w(function (_context106) {
        while (1) switch (_context106.n) {
          case 0:
            _context106.n = 1;
            return m("https://app.u.nf.migu.cn/user/social/api/add-follow/v1.0", {
              params: {
                followId: t,
                type: "1"
              },
              cookie: {
                pacmtoken: e
              }
            });
          case 1:
            _yield$m20 = _context106.v;
            n = _yield$m20.data;
            a = _yield$m20.cookies;
            return _context106.a(2, {
              data: n,
              newPacmToken: a.pacmtoken || ""
            });
        }
      }, _callee106);
    }));
    return function On(_x107, _x108) {
      return _ref109.apply(this, arguments);
    };
  }(),
  Bn = /*#__PURE__*/function () {
    var _ref110 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee107(e, t) {
      var _yield$m21, n, a;
      return _regenerator().w(function (_context107) {
        while (1) switch (_context107.n) {
          case 0:
            _context107.n = 1;
            return m("https://app.u.nf.migu.cn/user/social/api/delete-follow/v1.0?followId=".concat(t), {
              cookie: {
                pacmtoken: e
              }
            });
          case 1:
            _yield$m21 = _context107.v;
            n = _yield$m21.data;
            a = _yield$m21.cookies;
            return _context107.a(2, {
              data: n,
              newPacmToken: a.pacmtoken || ""
            });
        }
      }, _callee107);
    }));
    return function Bn(_x109, _x110) {
      return _ref110.apply(this, arguments);
    };
  }(),
  Fn = /*#__PURE__*/function () {
    var _ref111 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee108(e) {
      var _yield$m22, t;
      return _regenerator().w(function (_context108) {
        while (1) switch (_context108.n) {
          case 0:
            _context108.n = 1;
            return m("https://c.musicapp.migu.cn/mgateway/api/clearPacMtoken", {
              cookie: {
                pacmtoken: e
              }
            });
          case 1:
            _yield$m22 = _context108.v;
            t = _yield$m22.data;
            return _context108.a(2, t);
        }
      }, _callee108);
    }));
    return function Fn(_x111) {
      return _ref111.apply(this, arguments);
    };
  }(),
  jn = /*#__PURE__*/function () {
    var _ref112 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee109(e, t, n) {
      return _regenerator().w(function (_context109) {
        while (1) switch (_context109.n) {
          case 0:
            _context109.n = 1;
            return i("https://app.c.nf.migu.cn/resource/share-info/v2.0", {
              params: {
                appId: "music",
                contentId: t,
                shareType: e,
                uid: n || void 0
              }
            });
          case 1:
            return _context109.a(2, _context109.v);
        }
      }, _callee109);
    }));
    return function jn(_x112, _x113, _x114) {
      return _ref112.apply(this, arguments);
    };
  }(),
  Gn = /*#__PURE__*/function () {
    var _ref113 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee110(e, t, n, a, r) {
      return _regenerator().w(function (_context110) {
        while (1) switch (_context110.n) {
          case 0:
            _context110.n = 1;
            return i("https://app.c.nf.migu.cn/MIGUM2.0/v1.0/content/shareInfo.do", {
              params: {
                appId: "music",
                resourceType: e,
                contentId: t,
                contentName: n,
                targetUserName: a,
                copyrightId: r || void 0,
                specialType: ["2003", "5"].includes(e) ? "2" : void 0
              }
            });
          case 1:
            return _context110.a(2, _context110.v);
        }
      }, _callee110);
    }));
    return function Gn(_x115, _x116, _x117, _x118, _x119) {
      return _ref113.apply(this, arguments);
    };
  }(),
  Vn = /*#__PURE__*/function () {
    var _ref114 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee111(e) {
      var t,
        n,
        _yield$m23,
        a,
        r,
        _args111 = arguments;
      return _regenerator().w(function (_context111) {
        while (1) switch (_context111.n) {
          case 0:
            t = _args111.length > 1 && _args111[1] !== undefined ? _args111[1] : 10;
            n = _args111.length > 2 && _args111[2] !== undefined ? _args111[2] : 5;
            _context111.n = 1;
            return m("https://pd.musicapp.migu.cn/bmw/audio-book/my-audio-book/v1.0", {
              cookie: {
                pacmtoken: e
              },
              headers: {
                isMock: "00"
              },
              params: {
                recentListenCount: t,
                recommendCount: n
              }
            });
          case 1:
            _yield$m23 = _context111.v;
            a = _yield$m23.data;
            r = _yield$m23.cookies;
            return _context111.a(2, {
              data: a,
              newPacmToken: r.pacmtoken || ""
            });
        }
      }, _callee111);
    }));
    return function Vn(_x120) {
      return _ref114.apply(this, arguments);
    };
  }(),
  _n = /*#__PURE__*/function () {
    var _ref115 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee112(e, t) {
      var _yield$m24, n, a;
      return _regenerator().w(function (_context112) {
        while (1) switch (_context112.n) {
          case 0:
            _context112.n = 1;
            return m("https://app.c.nf.migu.cn/MIGUM3.0/bmw/listen-song/ranking/v1.0", {
              method: "POST",
              cookie: {
                pacmtoken: e
              },
              body: JSON.stringify({
                type: t === "year" ? 2 : 1
              }),
              headers: {
                "Content-Type": "application/json"
              }
            });
          case 1:
            _yield$m24 = _context112.v;
            n = _yield$m24.data;
            a = _yield$m24.cookies;
            return _context112.a(2, {
              data: n,
              newPacmToken: a.pacmtoken || ""
            });
        }
      }, _callee112);
    }));
    return function _n(_x121, _x122) {
      return _ref115.apply(this, arguments);
    };
  }(),
  Qn = /*#__PURE__*/function () {
    var _ref116 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee113(e, t) {
      var n,
        _yield$m25,
        a,
        r,
        _args113 = arguments;
      return _regenerator().w(function (_context113) {
        while (1) switch (_context113.n) {
          case 0:
            n = _args113.length > 2 && _args113[2] !== undefined ? _args113[2] : "PQ";
            _context113.n = 1;
            return m("https://app.c.nf.migu.cn/MIGUM3.0/strategy/cloud/listen-url/v1.0", {
              cookie: {
                pacmtoken: e
              },
              headers: {
                channel: "0146931",
                version: "7.41.13"
              },
              params: {
                contentId: t,
                formatType: n,
                type: "0"
              }
            });
          case 1:
            _yield$m25 = _context113.v;
            a = _yield$m25.data;
            r = _yield$m25.cookies;
            return _context113.a(2, {
              data: a,
              newPacmToken: r.pacmtoken || ""
            });
        }
      }, _callee113);
    }));
    return function Qn(_x123, _x124) {
      return _ref116.apply(this, arguments);
    };
  }(),
  Hn = /*#__PURE__*/function () {
    var _ref117 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee114(e) {
      var t,
        _args114 = arguments;
      return _regenerator().w(function (_context114) {
        while (1) switch (_context114.n) {
          case 0:
            t = _args114.length > 1 && _args114[1] !== undefined ? _args114[1] : "PQ";
            _context114.n = 1;
            return i("https://app.c.nf.migu.cn/MIGUM2.0/strategy/download-url/by-songid/v1.0", {
              headers: {
                channel: "0146931",
                version: "7.41.13"
              },
              params: {
                formatType: t,
                songId: e
              }
            });
          case 1:
            return _context114.a(2, _context114.v);
        }
      }, _callee114);
    }));
    return function Hn(_x125) {
      return _ref117.apply(this, arguments);
    };
  }(),
  qn = /*#__PURE__*/function () {
    var _ref118 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee115(e) {
      var t,
        n,
        a,
        r,
        o,
        c,
        u,
        p,
        g,
        l,
        h,
        s,
        k,
        $,
        f,
        _args115 = arguments;
      return _regenerator().w(function (_context115) {
        while (1) switch (_context115.n) {
          case 0:
            t = _args115.length > 1 && _args115[1] !== undefined ? _args115[1] : "PQ";
            n = _args115.length > 2 ? _args115[2] : undefined;
            a = _args115.length > 3 ? _args115[3] : undefined;
            r = _args115.length > 4 ? _args115[4] : undefined;
            _context115.n = 1;
            return i("https://app.c.nf.migu.cn/MIGUM2.0/v2.1/content/listen-url", {
              params: {
                netType: "01",
                resourceType: "2",
                contentId: e,
                toneFlag: "PQ",
                copyrightId: n || void 0,
                albumId: r || void 0,
                songId: a || void 0
              },
              headers: {
                channel: "0146832",
                version: "7.41.13"
              }
            });
          case 1:
            s = _context115.v;
            if (!(((o = s == null ? void 0 : s.data) == null ? void 0 : o.url) === "")) {
              _context115.n = 2;
              break;
            }
            return _context115.a(2, {
              success: !1,
              error: "URL \u4E3A\u7A7A"
            });
          case 2:
            if (s.data.oriUrl = s.data.url || "", s.data.url = C(s.data.url || "", t, "PQ", !0), (u = (c = s == null ? void 0 : s.data) == null ? void 0 : c.songItem) != null && u.z3dCode) {
              k = "ftp://218.200.160.122:21/", $ = "https://freetyst.nf.migu.cn/", f = s.data.songItem.z3dCode;
              f.url = encodeURI(((p = f == null ? void 0 : f.url) == null ? void 0 : p.replace(k, $)) || ""), f.iosUrl = encodeURI(((g = f == null ? void 0 : f.iosUrl) == null ? void 0 : g.replace(k, $)) || ""), f.androidUrl = encodeURI(((l = f == null ? void 0 : f.androidUrl) == null ? void 0 : l.replace(k, $)) || ""), f.h5Url = encodeURI(((h = f == null ? void 0 : f.h5Url) == null ? void 0 : h.replace(k, $)) || ""), s.data.songItem.z3dCode = f;
            }
            return _context115.a(2, s);
        }
      }, _callee115);
    }));
    return function qn(_x126) {
      return _ref118.apply(this, arguments);
    };
  }(),
  zn = /*#__PURE__*/function () {
    var _ref119 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee116(e, t, n, a) {
      var _yield$m26, r, s;
      return _regenerator().w(function (_context116) {
        while (1) switch (_context116.n) {
          case 0:
            if (!(a !== "add" && a !== "cancel")) {
              _context116.n = 1;
              break;
            }
            return _context116.a(2, {
              data: {
                success: !1,
                error: "action\u5FC5\u987B\u662Fadd\u6216cancel"
              },
              newPacmToken: ""
            });
          case 1:
            _context116.n = 2;
            return m("https://app.c.nf.migu.cn/user/api/resource-react-emoji/add-cancel/v1.0", {
              method: "POST",
              cookie: {
                pacmtoken: e
              },
              body: JSON.stringify({
                resourceId: t,
                resourceType: "2",
                emojiId: n,
                operType: a
              }),
              headers: {
                "Content-Type": "application/json"
              }
            });
          case 2:
            _yield$m26 = _context116.v;
            r = _yield$m26.data;
            s = _yield$m26.cookies;
            return _context116.a(2, {
              data: r,
              newPacmToken: s.pacmtoken || ""
            });
        }
      }, _callee116);
    }));
    return function zn(_x127, _x128, _x129, _x130) {
      return _ref119.apply(this, arguments);
    };
  }(),
  Jn = /*#__PURE__*/function () {
    var _ref120 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee117(e, t) {
      var n, a, _yield$m27, r, s;
      return _regenerator().w(function (_context117) {
        while (1) switch (_context117.n) {
          case 0:
            n = t.split(",");
            if (!(n.length === 0 || n.length > 100)) {
              _context117.n = 1;
              break;
            }
            return _context117.a(2, {
              data: {
                success: !1,
                error: "contentIdList\u957F\u5EA6\u5FC5\u987B\u57281-100\u4E4B\u95F4"
              },
              newPacmToken: ""
            });
          case 1:
            a = n.map(function (o) {
              return {
                emojiNum: 6,
                resourceId: o,
                resourceType: "2"
              };
            });
            _context117.n = 2;
            return m("https://app.c.nf.migu.cn/user/api/resource-module/query/v1.0", {
              method: "POST",
              cookie: e ? {
                pacmtoken: e
              } : void 0,
              body: JSON.stringify({
                resourceModuleQueryParam: a
              }),
              headers: {
                "Content-Type": "application/json"
              }
            });
          case 2:
            _yield$m27 = _context117.v;
            r = _yield$m27.data;
            s = _yield$m27.cookies;
            return _context117.a(2, {
              data: r,
              newPacmToken: e ? s.pacmtoken || "" : void 0
            });
        }
      }, _callee117);
    }));
    return function Jn(_x131, _x132) {
      return _ref120.apply(this, arguments);
    };
  }(),
  Kn = /*#__PURE__*/function () {
    var _ref121 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee118(e, t) {
      var _yield$m28, n, a;
      return _regenerator().w(function (_context118) {
        while (1) switch (_context118.n) {
          case 0:
            if (e) {
              _context118.n = 1;
              break;
            }
            return _context118.a(2, {
              data: {
                success: !1,
                code: "290001",
                info: "\u8BF7\u5148\u767B\u5F55"
              },
              newPacmToken: ""
            });
          case 1:
            _context118.n = 2;
            return m("https://app.c.nf.migu.cn/MIGUM3.0/resource-dataloader/recommend-song-listen/v1.0", {
              cookie: {
                pacmtoken: e
              },
              params: {
                songId: t
              }
            });
          case 2:
            _yield$m28 = _context118.v;
            n = _yield$m28.data;
            a = _yield$m28.cookies;
            return _context118.a(2, {
              data: n,
              newPacmToken: a.pacmtoken || ""
            });
        }
      }, _callee118);
    }));
    return function Kn(_x133, _x134) {
      return _ref121.apply(this, arguments);
    };
  }(),
  Wn = /*#__PURE__*/function () {
    var _ref122 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee119(e, t) {
      var n, a, _yield$m29, r, s;
      return _regenerator().w(function (_context119) {
        while (1) switch (_context119.n) {
          case 0:
            n = t.split(",");
            if (!(n.length === 0 || n.length > 100)) {
              _context119.n = 1;
              break;
            }
            return _context119.a(2, {
              data: {
                success: !1,
                error: "contentIds is empty or more than 100"
              },
              newPacmToken: void 0
            });
          case 1:
            a = n.map(function (o) {
              return {
                contentId: o,
                type: "0"
              };
            });
            _context119.n = 2;
            return m("https://app.c.nf.migu.cn/user/cloud/music/local/v1.0", {
              method: "DELETE",
              body: JSON.stringify(a),
              cookie: {
                pacmtoken: e
              },
              headers: {
                channel: "0146931",
                "Content-Type": "application/json"
              }
            });
          case 2:
            _yield$m29 = _context119.v;
            r = _yield$m29.data;
            s = _yield$m29.cookies;
            return _context119.a(2, {
              data: r,
              newPacmToken: s.pacmtoken || ""
            });
        }
      }, _callee119);
    }));
    return function Wn(_x135, _x136) {
      return _ref122.apply(this, arguments);
    };
  }(),
  Xn = /*#__PURE__*/function () {
    var _ref123 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee120(e, t) {
      var n,
        a,
        _yield$m30,
        r,
        s,
        _args120 = arguments;
      return _regenerator().w(function (_context120) {
        while (1) switch (_context120.n) {
          case 0:
            n = _args120.length > 2 && _args120[2] !== undefined ? _args120[2] : 1;
            a = _args120.length > 3 && _args120[3] !== undefined ? _args120[3] : 10;
            if (["fans", "collection"].includes(t)) {
              _context120.n = 1;
              break;
            }
            return _context120.a(2, {
              data: {
                success: !1,
                error: "type must be fans or collection"
              },
              newPacmToken: void 0
            });
          case 1:
            _context120.n = 2;
            return m("https://app.u.nf.migu.cn/MIGUM2.0/v2.0/user/interaction.do", {
              cookie: {
                pacmtoken: e
              },
              params: {
                type: t === "fans" ? 2 : 1,
                pageNo: n,
                pageSize: a
              }
            });
          case 2:
            _yield$m30 = _context120.v;
            r = _yield$m30.data;
            s = _yield$m30.cookies;
            return _context120.a(2, {
              data: r,
              newPacmToken: s.pacmtoken || ""
            });
        }
      }, _callee120);
    }));
    return function Xn(_x137, _x138) {
      return _ref123.apply(this, arguments);
    };
  }(),
  Zn = /*#__PURE__*/function () {
    var _ref124 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee121(e) {
      var t,
        n,
        _yield$m31,
        a,
        r,
        _args121 = arguments;
      return _regenerator().w(function (_context121) {
        while (1) switch (_context121.n) {
          case 0:
            t = _args121.length > 1 && _args121[1] !== undefined ? _args121[1] : 1;
            n = _args121.length > 2 && _args121[2] !== undefined ? _args121[2] : 10;
            _context121.n = 1;
            return m("https://app.u.nf.migu.cn/MIGUM2.0/v1.0/user/notifies.do", {
              cookie: {
                pacmtoken: e
              },
              params: {
                pageNo: t,
                pageSize: n
              }
            });
          case 1:
            _yield$m31 = _context121.v;
            a = _yield$m31.data;
            r = _yield$m31.cookies;
            return _context121.a(2, {
              data: a,
              newPacmToken: r.pacmtoken || ""
            });
        }
      }, _callee121);
    }));
    return function Zn(_x139) {
      return _ref124.apply(this, arguments);
    };
  }(),
  Yn = /*#__PURE__*/function () {
    var _ref125 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee122(e) {
      var t,
        n,
        _yield$m32,
        a,
        r,
        _args122 = arguments;
      return _regenerator().w(function (_context122) {
        while (1) switch (_context122.n) {
          case 0:
            t = _args122.length > 1 && _args122[1] !== undefined ? _args122[1] : 1;
            n = _args122.length > 2 && _args122[2] !== undefined ? _args122[2] : 10;
            _context122.n = 1;
            return m("https://app.u.nf.migu.cn/MIGUM2.0/v1.0/user/thumbsDetail.do", {
              cookie: {
                pacmtoken: e
              },
              params: {
                pageNo: t,
                pageSize: n
              }
            });
          case 1:
            _yield$m32 = _context122.v;
            a = _yield$m32.data;
            r = _yield$m32.cookies;
            return _context122.a(2, {
              data: a,
              newPacmToken: r.pacmtoken || ""
            });
        }
      }, _callee122);
    }));
    return function Yn(_x140) {
      return _ref125.apply(this, arguments);
    };
  }();
function ea(e) {
  var t = e.name.lastIndexOf(".");
  return t <= 0 ? "" : e.name.substring(t + 1).toLowerCase();
}
function ta(_x141) {
  return _ta.apply(this, arguments);
}
function _ta() {
  _ta = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee147(e) {
    var t, n, _yield$n$read, a, r;
    return _regenerator().w(function (_context147) {
      while (1) switch (_context147.n) {
        case 0:
          t = be.default.createHash("md5"), n = e.stream().getReader();
        case 1:
          _context147.n = 2;
          return n.read();
        case 2:
          _yield$n$read = _context147.v;
          a = _yield$n$read.done;
          r = _yield$n$read.value;
          if (!a) {
            _context147.n = 3;
            break;
          }
          return _context147.a(3, 5);
        case 3:
          t.update(r);
        case 4:
          _context147.n = 1;
          break;
        case 5:
          return _context147.a(2, t.digest("hex"));
      }
    }, _callee147);
  }));
  return _ta.apply(this, arguments);
}
var na = /*#__PURE__*/function () {
    var _ref126 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee123(e, t) {
      var n, a, r, _yield$m33, s, o;
      return _regenerator().w(function (_context123) {
        while (1) switch (_context123.n) {
          case 0:
            n = ea(t);
            if (["mp3", "wav", "flac"].includes(n)) {
              _context123.n = 1;
              break;
            }
            return _context123.a(2, {
              data: {
                success: !1,
                error: "file ext is not supported"
              },
              newPacmToken: void 0
            });
          case 1:
            _context123.n = 2;
            return ta(t);
          case 2:
            a = _context123.v;
            r = t.size;
            _context123.n = 3;
            return m("https://app.c.nf.migu.cn/MIGUM3.0/user/cloud/meta/upload/v1.0", {
              method: "POST",
              body: JSON.stringify([{
                contentId: a,
                contentName: t.name,
                contentSize: r,
                needUpload: !0
              }]),
              cookie: {
                pacmtoken: e
              },
              headers: {
                channel: "0146931",
                "Content-Type": "application/json"
              }
            });
          case 3:
            _yield$m33 = _context123.v;
            s = _yield$m33.data;
            o = _yield$m33.cookies;
            return _context123.a(2, {
              data: s,
              newPacmToken: o.pacmtoken || ""
            });
        }
      }, _callee123);
    }));
    return function na(_x142, _x143) {
      return _ref126.apply(this, arguments);
    };
  }(),
  aa = /*#__PURE__*/function () {
    var _ref127 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee124(e, t) {
      var _yield$m34, n, a;
      return _regenerator().w(function (_context124) {
        while (1) switch (_context124.n) {
          case 0:
            _context124.n = 1;
            return m("https://app.u.nf.migu.cn/MIGUM2.0/v1.0/user/delComment.do", {
              method: "GET",
              params: {
                resourceId: t,
                hasAudited: "false"
              },
              cookie: {
                pacmtoken: e
              },
              headers: {
                channel: "0146891",
                "Content-Type": "application/json"
              }
            });
          case 1:
            _yield$m34 = _context124.v;
            n = _yield$m34.data;
            a = _yield$m34.cookies;
            return _context124.a(2, {
              data: n,
              newPacmToken: a.pacmtoken || ""
            });
        }
      }, _callee124);
    }));
    return function aa(_x144, _x145) {
      return _ref127.apply(this, arguments);
    };
  }(),
  ra = /*#__PURE__*/function () {
    var _ref128 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee125(e, t) {
      return _regenerator().w(function (_context125) {
        while (1) switch (_context125.n) {
          case 0:
            _context125.n = 1;
            return i("https://app.c.nf.migu.cn/user/blog/api/love-letter/query/v1.0?resourceId=".concat(e, "&nextPageId=").concat(t));
          case 1:
            return _context125.a(2, _context125.v);
        }
      }, _callee125);
    }));
    return function ra(_x146, _x147) {
      return _ref128.apply(this, arguments);
    };
  }(),
  sa = /*#__PURE__*/function () {
    var _ref129 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee126(e, t) {
      return _regenerator().w(function (_context126) {
        while (1) switch (_context126.n) {
          case 0:
            _context126.n = 1;
            return i("https://app.c.nf.migu.cn/bmw/singer/video/v1.0?pageNo=".concat(t || 1, "&singerId=").concat(e));
          case 1:
            return _context126.a(2, _context126.v);
        }
      }, _callee126);
    }));
    return function sa(_x148, _x149) {
      return _ref129.apply(this, arguments);
    };
  }(),
  oa = /*#__PURE__*/function () {
    var _ref130 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee127(e) {
      var _yield$m35, t, n;
      return _regenerator().w(function (_context127) {
        while (1) switch (_context127.n) {
          case 0:
            _context127.n = 1;
            return m("https://app.c.nf.migu.cn/act-jbzx/sign", {
              method: "POST",
              cookie: {
                pacmtoken: e
              },
              headers: {
                "location-data": "30.6698676660,104.1229614820",
                channel: "0146921",
                activityId: "MAC_KF_CBH_JBZX",
                Referer: "https://h5.nf.migu.cn"
              }
            });
          case 1:
            _yield$m35 = _context127.v;
            t = _yield$m35.data;
            n = _yield$m35.cookies;
            return _context127.a(2, {
              data: t,
              newPacmToken: n.pacmtoken || ""
            });
        }
      }, _callee127);
    }));
    return function oa(_x150) {
      return _ref130.apply(this, arguments);
    };
  }(),
  ca = /*#__PURE__*/function () {
    var _ref131 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee128(e) {
      var _yield$m36, t, n;
      return _regenerator().w(function (_context128) {
        while (1) switch (_context128.n) {
          case 0:
            _context128.n = 1;
            return m("https://app.c.nf.migu.cn/act-jbzx/ai-bean/query-available", {
              cookie: {
                pacmtoken: e
              },
              headers: {
                activityId: "MAC_KF_CBH_JBZX"
              }
            });
          case 1:
            _yield$m36 = _context128.v;
            t = _yield$m36.data;
            n = _yield$m36.cookies;
            return _context128.a(2, {
              data: t,
              newPacmToken: n.pacmtoken || ""
            });
        }
      }, _callee128);
    }));
    return function ca(_x151) {
      return _ref131.apply(this, arguments);
    };
  }(),
  ia = /*#__PURE__*/function () {
    var _ref132 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee129(e) {
      var _yield$m37, t, n;
      return _regenerator().w(function (_context129) {
        while (1) switch (_context129.n) {
          case 0:
            _context129.n = 1;
            return m("https://app.c.nf.migu.cn/act-jbzx/sign/status", {
              cookie: {
                pacmtoken: e
              },
              headers: {
                channel: "0146921",
                activityId: "MAC_KF_CBH_JBZX"
              }
            });
          case 1:
            _yield$m37 = _context129.v;
            t = _yield$m37.data;
            n = _yield$m37.cookies;
            return _context129.a(2, {
              data: t,
              newPacmToken: n.pacmtoken || ""
            });
        }
      }, _callee129);
    }));
    return function ia(_x152) {
      return _ref132.apply(this, arguments);
    };
  }(),
  ua = /*#__PURE__*/function () {
    var _ref133 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee130(e) {
      var _yield$m38, t, n;
      return _regenerator().w(function (_context130) {
        while (1) switch (_context130.n) {
          case 0:
            _context130.n = 1;
            return m("https://app.c.nf.m-jbzx/member-jbzx/member/redeem", {
              method: "POST",
              cookie: {
                pacmtoken: e
              }
            });
          case 1:
            _yield$m38 = _context130.v;
            t = _yield$m38.data;
            n = _yield$m38.cookies;
            return _context130.a(2, {
              data: t,
              newPacmToken: n.pacmtoken || ""
            });
        }
      }, _callee130);
    }));
    return function ua(_x153) {
      return _ref133.apply(this, arguments);
    };
  }(),
  pa = /*#__PURE__*/function () {
    var _ref134 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee131(e, t) {
      var n,
        _yield$m39,
        a,
        r,
        _args131 = arguments;
      return _regenerator().w(function (_context131) {
        while (1) switch (_context131.n) {
          case 0:
            n = _args131.length > 2 && _args131[2] !== undefined ? _args131[2] : "PQ";
            _context131.n = 1;
            return m("https://app.c.nf.migu.cn/MIGUM3.0/strategy/cloud/download-url/v1.0", {
              cookie: {
                pacmtoken: e
              },
              headers: {
                channel: "0146931",
                version: "7.41.13"
              },
              params: {
                contentId: t,
                formatType: n,
                type: "0"
              }
            });
          case 1:
            _yield$m39 = _context131.v;
            a = _yield$m39.data;
            r = _yield$m39.cookies;
            return _context131.a(2, {
              data: a,
              newPacmToken: r.pacmtoken || ""
            });
        }
      }, _callee131);
    }));
    return function pa(_x154, _x155) {
      return _ref134.apply(this, arguments);
    };
  }(),
  ma = /*#__PURE__*/function () {
    var _ref135 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee132(e) {
      var _yield$m40, t, n;
      return _regenerator().w(function (_context132) {
        while (1) switch (_context132.n) {
          case 0:
            _context132.n = 1;
            return m("https://app.c.nf.migu.cn/MIGUM2.0/v1.0/tone/isrbtuser.do", {
              cookie: {
                pacmtoken: e
              },
              headers: {
                channel: "0146921",
                version: "8.8.0"
              }
            });
          case 1:
            _yield$m40 = _context132.v;
            t = _yield$m40.data;
            n = _yield$m40.cookies;
            return _context132.a(2, {
              data: t,
              newPacmToken: n.pacmtoken || ""
            });
        }
      }, _callee132);
    }));
    return function ma(_x156) {
      return _ref135.apply(this, arguments);
    };
  }(),
  ga = /*#__PURE__*/function () {
    var _ref136 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee133() {
      var e,
        _yield$m41,
        t,
        n,
        _args133 = arguments;
      return _regenerator().w(function (_context133) {
        while (1) switch (_context133.n) {
          case 0:
            e = _args133.length > 0 && _args133[0] !== undefined ? _args133[0] : "";
            _context133.n = 1;
            return m("https://app.c.nf.migu.cn/bmw/page/view/listen-freely/v1.0", {
              cookie: e ? {
                pacmtoken: e
              } : void 0
            });
          case 1:
            _yield$m41 = _context133.v;
            t = _yield$m41.data;
            n = _yield$m41.cookies;
            return _context133.a(2, {
              data: t,
              newPacmToken: n.pacmtoken || void 0
            });
        }
      }, _callee133);
    }));
    return function ga() {
      return _ref136.apply(this, arguments);
    };
  }(),
  da = /*#__PURE__*/function () {
    var _ref137 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee134(e) {
      var t,
        _yield$m42,
        n,
        a,
        _args134 = arguments;
      return _regenerator().w(function (_context134) {
        while (1) switch (_context134.n) {
          case 0:
            t = _args134.length > 1 && _args134[1] !== undefined ? _args134[1] : "701000";
            if (e) {
              _context134.n = 1;
              break;
            }
            return _context134.a(2, {
              data: {
                success: !1,
                code: "290001",
                info: "\u8BF7\u5148\u767B\u5F55"
              },
              newPacmToken: void 0
            });
          case 1:
            _context134.n = 2;
            return m("http://app.c.nf.migu.cn/resource-dataloader/recommend/listen-freely/v2.0?modelId=".concat(t), {
              cookie: {
                pacmtoken: e
              }
            });
          case 2:
            _yield$m42 = _context134.v;
            n = _yield$m42.data;
            a = _yield$m42.cookies;
            return _context134.a(2, {
              data: n,
              newPacmToken: a.pacmtoken || ""
            });
        }
      }, _callee134);
    }));
    return function da(_x157) {
      return _ref137.apply(this, arguments);
    };
  }(),
  K = /*#__PURE__*/function () {
    var _ref138 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee135(e, t) {
      var a, r, s, o, c, n;
      return _regenerator().w(function (_context135) {
        while (1) switch (_context135.n) {
          case 0:
            _context135.n = 1;
            return i("http://app.c.nf.migu.cn/MIGUM3.0/v1.0/template/musiclistplaza-listbytag?templateVersion=1&tagId=".concat(e, "&pageNumber=").concat(t));
          case 1:
            n = _context135.v;
            return _context135.a(2, (n.data.contentItemList = ((s = (r = (a = n == null ? void 0 : n.data) == null ? void 0 : a.contentItemList) == null ? void 0 : r.itemList) == null ? void 0 : s.reduce(function (u, p) {
              return !p.actionUrl || !p.actionUrl.includes("song-list-info") || (p.playlistId = p.actionUrl.split("id=")[1].split("&")[0] || "", u.push(p)), u;
            }, [])) || [], n.data.hasNext = n.data.contentItemList.length < 30 ? !1 : ((o = n == null ? void 0 : n.data) == null ? void 0 : o.nextPageUrl) !== void 0 && ((c = n == null ? void 0 : n.data) == null ? void 0 : c.nextPageUrl) !== "", n));
        }
      }, _callee135);
    }));
    return function K(_x158, _x159) {
      return _ref138.apply(this, arguments);
    };
  }(),
  la = /*#__PURE__*/function () {
    var _ref139 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee136() {
      return _regenerator().w(function (_context136) {
        while (1) switch (_context136.n) {
          case 0:
            _context136.n = 1;
            return i("https://app.c.nf.migu.cn/pc/bmw/playlist-square/recommend-playlist/v1.0?templateVersion=2");
          case 1:
            return _context136.a(2, _context136.v);
        }
      }, _callee136);
    }));
    return function la() {
      return _ref139.apply(this, arguments);
    };
  }(),
  R = /*#__PURE__*/function () {
    var _ref140 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee137() {
      var e,
        t,
        n,
        _args137 = arguments;
      return _regenerator().w(function (_context137) {
        while (1) switch (_context137.n) {
          case 0:
            e = _args137.length > 0 && _args137[0] !== undefined ? _args137[0] : !0;
            _context137.n = 1;
            return i("https://app.c.nf.migu.cn/pc/bmw/playlist-square/tab/v1.0");
          case 1:
            t = _context137.v;
            if (e) {
              _context137.n = 2;
              break;
            }
            return _context137.a(2, t);
          case 2:
            _context137.n = 3;
            return i("https://app.c.nf.migu.cn/pc/v1.0/template/musiclistplaza-taglist/release");
          case 3:
            n = _context137.v;
            return _context137.a(2, (t.data.moreTag = n.data.map(function (a) {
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
      }, _callee137);
    }));
    return function R() {
      return _ref140.apply(this, arguments);
    };
  }(),
  W = /*#__PURE__*/function () {
    var _ref141 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee138(e) {
      return _regenerator().w(function (_context138) {
        while (1) switch (_context138.n) {
          case 0:
            e = e.replace(/,/g, "|");
            _context138.n = 1;
            return i("https://app.c.nf.migu.cn/resource/song/by-contentids/v2.0?contentId=".concat(e));
          case 1:
            return _context138.a(2, _context138.v);
        }
      }, _callee138);
    }));
    return function W(_x160) {
      return _ref141.apply(this, arguments);
    };
  }(),
  fa = /*#__PURE__*/function () {
    var _ref142 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee139() {
      return _regenerator().w(function (_context139) {
        while (1) switch (_context139.n) {
          case 0:
            _context139.n = 1;
            return i("https://app.u.nf.migu.cn/MIGUM3.0/v1.0/template/index-activity/release");
          case 1:
            return _context139.a(2, _context139.v);
        }
      }, _callee139);
    }));
    return function fa() {
      return _ref142.apply(this, arguments);
    };
  }(),
  ha = /*#__PURE__*/function () {
    var _ref143 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee140(e) {
      var _yield$m43, t, n;
      return _regenerator().w(function (_context140) {
        while (1) switch (_context140.n) {
          case 0:
            if (e) {
              _context140.n = 1;
              break;
            }
            return _context140.a(2, {
              data: {
                success: !1,
                code: "290001",
                info: "\u8BF7\u5148\u767B\u5F55"
              },
              newPacmToken: void 0
            });
          case 1:
            _context140.n = 2;
            return m("https://app.c.nf.migu.cn/MIGUM3.0/strategy/song-ordered/v2.0", {
              cookie: {
                pacmtoken: e
              },
              headers: {
                channel: "014X031"
              }
            });
          case 2:
            _yield$m43 = _context140.v;
            t = _yield$m43.data;
            n = _yield$m43.cookies;
            return _context140.a(2, {
              data: t,
              newPacmToken: n.pacmtoken || ""
            });
        }
      }, _callee140);
    }));
    return function ha(_x161) {
      return _ref143.apply(this, arguments);
    };
  }(),
  ya = /*#__PURE__*/function () {
    var _ref144 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee141(e) {
      return _regenerator().w(function (_context141) {
        while (1) switch (_context141.n) {
          case 0:
            _context141.n = 1;
            return i("https://app.c.nf.migu.cn/MIGUM3.0/resource/dalbum/v2.0?dAlbumId=".concat(e));
          case 1:
            return _context141.a(2, _context141.v);
        }
      }, _callee141);
    }));
    return function ya(_x162) {
      return _ref144.apply(this, arguments);
    };
  }(),
  X = /*#__PURE__*/function () {
    var _ref145 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee142(e) {
      return _regenerator().w(function (_context142) {
        while (1) switch (_context142.n) {
          case 0:
            _context142.n = 1;
            return i("https://app.c.nf.migu.cn/MIGUM3.0/resource/dalbum/song/v2.0?dAlbumId=".concat(e));
          case 1:
            return _context142.a(2, _context142.v);
        }
      }, _callee142);
    }));
    return function X(_x163) {
      return _ref145.apply(this, arguments);
    };
  }(),
  va = /*#__PURE__*/function () {
    var _ref146 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee143(e) {
      return _regenerator().w(function (_context143) {
        while (1) switch (_context143.n) {
          case 0:
            _context143.n = 1;
            return i("https://app.c.nf.migu.cn/MIGUM3.0/strategy/album-sub-rank/v1.0?queryType=01&resourceId=".concat(e), {
              headers: {
                channel: "0146891"
              }
            });
          case 1:
            return _context143.a(2, _context143.v);
        }
      }, _callee143);
    }));
    return function va(_x164) {
      return _ref146.apply(this, arguments);
    };
  }(),
  wa = {};
se(wa, {
  RSAKey: function RSAKey() {
    return P;
  },
  URLParams: function URLParams() {
    return I;
  },
  changeQuality: function changeQuality() {
    return C;
  },
  decryptMrc: function decryptMrc() {
    return ve;
  },
  formatMrc: function formatMrc() {
    return ke;
  },
  getDeviceId: function getDeviceId() {
    return b;
  },
  getPublicKey: function getPublicKey() {
    return U;
  },
  getQuality: function getQuality() {
    return ue;
  },
  getResourceId: function getResourceId() {
    return ka;
  },
  isQuality: function isQuality() {
    return N;
  },
  qualityList: function qualityList() {
    return ie;
  },
  toWordTime: function toWordTime() {
    return we;
  },
  toneFormat: function toneFormat() {
    return E;
  },
  toneUrl: function toneUrl() {
    return L;
  }
});
var ka = function ka(e) {
  switch (e = e.toLowerCase().trim(), e) {
    case "song":
      return "2";
    case "album":
      return "2003";
    case "singer":
    case "artist":
      return "2002";
    case "playlist":
      return "2021";
    case "radio":
      return "2016";
    case "comment":
      return "3002";
    case "svideo":
      return "6000";
    case "mv":
      return "D";
    case "dalbum":
      return "5";
    case "vrbt":
      return "M";
    default:
      return "";
  }
};
function Ia(_x165, _x166) {
  return _Ia.apply(this, arguments);
}
function _Ia() {
  _Ia = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee148(e, t) {
    var a, r;
    return _regenerator().w(function (_context148) {
      while (1) switch (_context148.n) {
        case 0:
          _context148.n = 1;
          return T.default.get("http://app.c.nf.migu.cn/bmw/search/song/v1.0?pageNo=".concat(t, "&text=").concat(e));
        case 1:
          a = _context148.v.data.data;
          r = a.hasNext;
          return _context148.a(2, {
            data: a.items.map(function (c) {
              var u = c.song,
                p = u.singerList.map(function (g) {
                  return g.name;
                });
              return u.artistNames = p.join("/"), S(u);
            }),
            isEnd: !r
          });
      }
    }, _callee148);
  }));
  return _Ia.apply(this, arguments);
}
function S(e) {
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
function ba(_x167, _x168) {
  return _ba.apply(this, arguments);
}
function _ba() {
  _ba = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee149(e, t) {
    var n;
    return _regenerator().w(function (_context149) {
      while (1) switch (_context149.n) {
        case 0:
          _context149.n = 1;
          return F(e, t);
        case 1:
          n = _context149.v;
          return _context149.a(2, {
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
    }, _callee149);
  }));
  return _ba.apply(this, arguments);
}
function Sa(_x169, _x170) {
  return _Sa.apply(this, arguments);
}
function _Sa() {
  _Sa = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee150(e, t) {
    var n;
    return _regenerator().w(function (_context150) {
      while (1) switch (_context150.n) {
        case 0:
          _context150.n = 1;
          return q(e, t);
        case 1:
          n = _context150.v;
          return _context150.a(2, {
            data: n.data.items.map(function (r) {
              var s = r.song,
                o = s.singerList.map(function (c) {
                  return c.name;
                });
              return s.artistNames = o.join("/"), S(s);
            }),
            isEnd: !n.data.hasNext
          });
      }
    }, _callee150);
  }));
  return _Sa.apply(this, arguments);
}
function Ta(_x171, _x172) {
  return _Ta.apply(this, arguments);
}
function _Ta() {
  _Ta = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee151(e, t) {
    var a, r;
    return _regenerator().w(function (_context151) {
      while (1) switch (_context151.n) {
        case 0:
          _context151.n = 1;
          return T.default.get("http://app.c.nf.migu.cn/bmw/search/album/v1.0?pageNo=".concat(t, "&text=").concat(e));
        case 1:
          a = _context151.v.data.data;
          r = a.hasNext;
          return _context151.a(2, {
            data: a.items.map(function (c) {
              var u = Object.keys(c)[0];
              if (u === "album") {
                var p = c.album;
                return Ma(p);
              } else if (u === "dalbum") {
                var _p = c.dalbum;
                return {
                  id: _p.contentId,
                  title: _p.title,
                  artist: _p.singer,
                  artistId: _p.singerId,
                  artwork: _p.imgItems[0].img,
                  date: _p.publishDate,
                  resourceType: String(_p.resourceType),
                  totalCount: _p.totalCount
                };
              }
            }),
            isEnd: !r
          });
      }
    }, _callee151);
  }));
  return _Ta.apply(this, arguments);
}
function Ma(e) {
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
function Pa(_x173, _x174) {
  return _Pa.apply(this, arguments);
}
function _Pa() {
  _Pa = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee152(e, t) {
    var a, r;
    return _regenerator().w(function (_context152) {
      while (1) switch (_context152.n) {
        case 0:
          _context152.n = 1;
          return T.default.get("http://app.c.nf.migu.cn/bmw/search/singer/v2.0?pageNo=".concat(t, "&text=").concat(e));
        case 1:
          a = _context152.v.data.data;
          r = a.hasNext;
          return _context152.a(2, {
            data: a.items.map(function (c) {
              var u = c.singer;
              return Ua(u);
            }),
            isEnd: !r
          });
      }
    }, _callee152);
  }));
  return _Pa.apply(this, arguments);
}
function Ua(e) {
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
function Ca(_x175, _x176) {
  return _Ca.apply(this, arguments);
}
function _Ca() {
  _Ca = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee153(e, t) {
    var n, a, r, _t13;
    return _regenerator().w(function (_context153) {
      while (1) switch (_context153.n) {
        case 0:
          n = "";
          _t13 = t;
          _context153.n = _t13 === "standard" ? 1 : _t13 === "low" ? 1 : _t13 === "high" ? 2 : _t13 === "super" ? 3 : 4;
          break;
        case 1:
          n = "PQ";
          return _context153.a(3, 5);
        case 2:
          n = "HQ";
          return _context153.a(3, 5);
        case 3:
          n = "SQ";
          return _context153.a(3, 5);
        case 4:
          n = "PQ";
          return _context153.a(3, 5);
        case 5:
          _context153.n = 6;
          return H(e.id, e.copyrightId || "", n);
        case 6:
          a = _context153.v;
          r = (a == null ? void 0 : a.data) || {};
          return _context153.a(2, {
            url: (r == null ? void 0 : r.url) || ""
          });
      }
    }, _callee153);
  }));
  return _Ca.apply(this, arguments);
}
function $a(_x177, _x178) {
  return _$a.apply(this, arguments);
}
function _$a() {
  _$a = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee154(e, t) {
    var s, n;
    return _regenerator().w(function (_context154) {
      while (1) switch (_context154.n) {
        case 0:
          _context154.n = 1;
          return T.default.get("http://app.c.nf.migu.cn/MIGUM3.0/resource/album/song/v2.0?albumId=".concat(e.id, "&pageNo=").concat(t || 1));
        case 1:
          n = _context154.v.data;
          return _context154.a(2, {
            isEnd: !0,
            musicList: (((s = n == null ? void 0 : n.data) == null ? void 0 : s.songList) || []).map(function (o) {
              var c = o;
              return c.artistNames = c.singerList.map(function (u) {
                return u.name;
              }).join("/"), Na(c);
            })
          });
      }
    }, _callee154);
  }));
  return _$a.apply(this, arguments);
}
function Na(e) {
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
function Aa(_x179, _x180) {
  return _Aa.apply(this, arguments);
}
function _Aa() {
  _Aa = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee155(e, t) {
    var s, o, c, u, n, a, _iterator6, _step6, p, r, _t14;
    return _regenerator().w(function (_context155) {
      while (1) switch (_context155.p = _context155.n) {
        case 0:
          _context155.n = 1;
          return T.default.get("http://app.c.nf.migu.cn/bmw/singer/song/v1.0?pageNo=".concat(t || 1, "&singerId=").concat(e.id, "&type=1"));
        case 1:
          n = _context155.v.data;
          a = ((c = (o = (s = n == null ? void 0 : n.data) == null ? void 0 : s.contents) == null ? void 0 : o[0]) == null ? void 0 : c.contents) || [];
          _iterator6 = _createForOfIteratorHelper((u = n == null ? void 0 : n.data) == null ? void 0 : u.contents);
          _context155.p = 2;
          _iterator6.s();
        case 3:
          if ((_step6 = _iterator6.n()).done) {
            _context155.n = 5;
            break;
          }
          p = _step6.value;
          if (!((p == null ? void 0 : p.view) === "ZJ-Singer-Song-Scroll")) {
            _context155.n = 4;
            break;
          }
          a = p.contents;
          return _context155.a(3, 5);
        case 4:
          _context155.n = 3;
          break;
        case 5:
          _context155.n = 7;
          break;
        case 6:
          _context155.p = 6;
          _t14 = _context155.v;
          _iterator6.e(_t14);
        case 7:
          _context155.p = 7;
          _iterator6.f();
          return _context155.f(7);
        case 8:
          if (a) {
            _context155.n = 9;
            break;
          }
          return _context155.a(2, {
            isEnd: !0,
            musicList: []
          });
        case 9:
          r = a.map(function (p) {
            var g = p.songItem;
            return g.artistNames = g.singerList.map(function (l) {
              return l.name;
            }).join("/"), S(g);
          });
          return _context155.a(2, {
            isEnd: r.length < 20,
            data: r
          });
      }
    }, _callee155, null, [[2, 6, 7, 8]]);
  }));
  return _Aa.apply(this, arguments);
}
function La(_x181, _x182) {
  return _La.apply(this, arguments);
}
function _La() {
  _La = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee156(e, t) {
    var r, s, n, a;
    return _regenerator().w(function (_context156) {
      while (1) switch (_context156.n) {
        case 0:
          _context156.n = 1;
          return G(e.id, t || 1);
        case 1:
          n = _context156.v;
          a = ((r = n == null ? void 0 : n.data) == null ? void 0 : r.contents) || [];
          return _context156.a(2, a.length === 0 ? {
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
    }, _callee156);
  }));
  return _La.apply(this, arguments);
}
function xa(_x183, _x184) {
  return _xa.apply(this, arguments);
}
function _xa() {
  _xa = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee157(e, t) {
    var n;
    return _regenerator().w(function (_context157) {
      while (1) switch (_context157.n) {
        case 0:
          _context157.n = 1;
          return j(e.id, t || 1);
        case 1:
          n = _context157.v;
          if (!n) {
            _context157.n = 2;
            break;
          }
          return _context157.a(2, {
            isEnd: (n == null ? void 0 : n.data.totalCount) - 50 * t <= 0,
            musicList: (n == null ? void 0 : n.data.songList.map(function (a) {
              return S(a);
            })) || []
          });
        case 2:
          return _context157.a(2);
      }
    }, _callee157);
  }));
  return _xa.apply(this, arguments);
}
function Da(_x185) {
  return _Da.apply(this, arguments);
}
function _Da() {
  _Da = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee158(e) {
    var t;
    return _regenerator().w(function (_context158) {
      while (1) switch (_context158.n) {
        case 0:
          _context158.n = 1;
          return z(e.id, "lrc,trc");
        case 1:
          t = _context158.v;
          if (!t.success) {
            _context158.n = 2;
            break;
          }
          return _context158.a(2, {
            rawLrc: (t == null ? void 0 : t.lrc) || "",
            translation: (t == null ? void 0 : t.trc) || void 0
          });
        case 2:
          return _context158.a(2);
      }
    }, _callee158);
  }));
  return _Da.apply(this, arguments);
}
function Ra() {
  return _Ra.apply(this, arguments);
}
function _Ra() {
  _Ra = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee159() {
    return _regenerator().w(function (_context159) {
      while (1) switch (_context159.n) {
        case 0:
          _context159.n = 1;
          return V();
        case 1:
          return _context159.a(2, _context159.v.data.contents.map(function (t) {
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
    }, _callee159);
  }));
  return _Ra.apply(this, arguments);
}
function Ea(_x186) {
  return _Ea.apply(this, arguments);
}
function _Ea() {
  _Ea = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee160(e) {
    var t;
    return _regenerator().w(function (_context160) {
      while (1) switch (_context160.n) {
        case 0:
          _context160.n = 1;
          return _(e.id, e.page);
        case 1:
          t = _context160.v;
          return _context160.a(2, t ? {
            isEnd: !t.data.hasNextPage,
            musicList: t.data.contents.map(function (n) {
              var a = JSON.parse(n.songData);
              return a.artistNames = a.singerList.map(function (r) {
                return r.name;
              }).join("/"), a.img3 = a.img3.replace("https://d.musicapp.migu.cn", ""), S(a);
            }) || []
          } : {
            isEnd: !0,
            musicList: []
          });
      }
    }, _callee160);
  }));
  return _Ea.apply(this, arguments);
}
function Oa() {
  return _Oa.apply(this, arguments);
}
function _Oa() {
  _Oa = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee161() {
    var e, t, n;
    return _regenerator().w(function (_context161) {
      while (1) switch (_context161.n) {
        case 0:
          _context161.n = 1;
          return R(!0);
        case 1:
          e = _context161.v;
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
          return _context161.a(2, {
            pinned: t,
            data: n
          });
      }
    }, _callee161);
  }));
  return _Oa.apply(this, arguments);
}
function Ba(_x187, _x188) {
  return _Ba.apply(this, arguments);
}
function _Ba() {
  _Ba = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee162(e, t) {
    var n, r, a;
    return _regenerator().w(function (_context162) {
      while (1) switch (_context162.n) {
        case 0:
          if (e.id) {
            _context162.n = 2;
            break;
          }
          _context162.n = 1;
          return R(!1);
        case 1:
          r = _context162.v;
          n = r == null ? void 0 : r.data.contentItemList[0].tagId;
        case 2:
          _context162.n = 3;
          return K(e.id || n, t || 1);
        case 3:
          a = _context162.v;
          return _context162.a(2, a ? {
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
    }, _callee162);
  }));
  return _Ba.apply(this, arguments);
}
function Fa(_x189) {
  return _Fa.apply(this, arguments);
}
function _Fa() {
  _Fa = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee163(e) {
    var t, n, a;
    return _regenerator().w(function (_context163) {
      while (1) switch (_context163.n) {
        case 0:
          if (!(!e.startsWith("http://") && !e.startsWith("https://"))) {
            _context163.n = 1;
            break;
          }
          return _context163.a(2, []);
        case 1:
          _context163.n = 2;
          return J(e);
        case 2:
          t = _context163.v;
          if (!(t.data.successCount === 0)) {
            _context163.n = 3;
            break;
          }
          return _context163.a(2, []);
        case 3:
          n = t.data.haveCopyrightSongs.map(function (r) {
            return r.contentId;
          }).join(",") || "";
          if (n) {
            _context163.n = 4;
            break;
          }
          return _context163.a(2, []);
        case 4:
          _context163.n = 5;
          return W(n);
        case 5:
          a = _context163.v;
          return _context163.a(2, a.data ? a.data.map(function (r) {
            return r.artistNames = r.singerList.map(function (s) {
              return s.name;
            }).join("/"), S(r);
          }) : []);
      }
    }, _callee163);
  }));
  return _Fa.apply(this, arguments);
}
function ja(_x190) {
  return _ja.apply(this, arguments);
}
function _ja() {
  _ja = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee164(e) {
    var a, r, s, t, n;
    return _regenerator().w(function (_context164) {
      while (1) switch (_context164.n) {
        case 0:
          n = function _n2(o) {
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
          _context164.n = 1;
          return Q(e.id, 2, 50);
        case 1:
          t = _context164.v;
          if (t.data.hotComments) {
            _context164.n = 2;
            break;
          }
          return _context164.a(2, {
            isEnd: !0,
            data: []
          });
        case 2:
          return _context164.a(2, {
            isEnd: !0,
            data: ((s = t.data.hotComments) == null ? void 0 : s.map(n).concat((r = (a = t == null ? void 0 : t.data) == null ? void 0 : a.comments) == null ? void 0 : r.map(n))) || []
          });
      }
    }, _callee164);
  }));
  return _ja.apply(this, arguments);
}
function Ga(_x191, _x192) {
  return _Ga.apply(this, arguments);
}
function _Ga() {
  _Ga = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee165(e, t) {
    var a, n;
    return _regenerator().w(function (_context165) {
      while (1) switch (_context165.n) {
        case 0:
          _context165.n = 1;
          return X(e.id);
        case 1:
          n = _context165.v;
          return _context165.a(2, {
            isEnd: !0,
            musicList: ((a = n == null ? void 0 : n.data) == null ? void 0 : a.songList.map(function (r) {
              return r.artistNames = r.singerList.map(function (s) {
                return s.name;
              }).join("/"), S(r);
            })) || []
          });
      }
    }, _callee165);
  }));
  return _Ga.apply(this, arguments);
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
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee144() {
      var _t8, _t9, _t0, _t1, _t10;
      return _regenerator().w(function (_context144) {
        while (1) switch (_context144.n) {
          case 0:
            e = encodeURIComponent(e);
            if (!(n === "music")) {
              _context144.n = 2;
              break;
            }
            _context144.n = 1;
            return Ia(e, t);
          case 1:
            _t8 = _context144.v;
            _context144.n = 15;
            break;
          case 2:
            if (!(n === "album")) {
              _context144.n = 4;
              break;
            }
            _context144.n = 3;
            return Ta(e, t);
          case 3:
            _t9 = _context144.v;
            _context144.n = 14;
            break;
          case 4:
            if (!(n === "artist")) {
              _context144.n = 6;
              break;
            }
            _context144.n = 5;
            return Pa(e, t);
          case 5:
            _t0 = _context144.v;
            _context144.n = 13;
            break;
          case 6:
            if (!(n === "sheet")) {
              _context144.n = 8;
              break;
            }
            _context144.n = 7;
            return ba(e, t);
          case 7:
            _t1 = _context144.v;
            _context144.n = 12;
            break;
          case 8:
            if (!(n === "lyric")) {
              _context144.n = 10;
              break;
            }
            _context144.n = 9;
            return Sa(e, t);
          case 9:
            _t10 = _context144.v;
            _context144.n = 11;
            break;
          case 10:
            _t10 = {
              data: [],
              isEnd: !0
            };
          case 11:
            _t1 = _t10;
          case 12:
            _t0 = _t1;
          case 13:
            _t9 = _t0;
          case 14:
            _t8 = _t9;
          case 15:
            return _context144.a(2, _t8);
        }
      }, _callee144);
    }))();
  },
  getMediaSource: Ca,
  getAlbumInfo: function getAlbumInfo(e, t) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee145() {
      return _regenerator().w(function (_context145) {
        while (1) switch (_context145.n) {
          case 0:
            if (!(e.resourceType === "2003")) {
              _context145.n = 2;
              break;
            }
            _context145.n = 1;
            return $a(e, t);
          case 1:
            return _context145.a(2, _context145.v);
          case 2:
            if (!(e.resourceType === "5")) {
              _context145.n = 4;
              break;
            }
            _context145.n = 3;
            return Ga(e, t);
          case 3:
            return _context145.a(2, _context145.v);
          case 4:
            return _context145.a(2);
        }
      }, _callee145);
    }))();
  },
  getArtistWorks: function getArtistWorks(e, t, n) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee146() {
      var _t11, _t12;
      return _regenerator().w(function (_context146) {
        while (1) switch (_context146.n) {
          case 0:
            if (!(n === "music")) {
              _context146.n = 2;
              break;
            }
            _context146.n = 1;
            return Aa(e, t);
          case 1:
            _t11 = _context146.v;
            _context146.n = 6;
            break;
          case 2:
            if (!(n === "album")) {
              _context146.n = 4;
              break;
            }
            _context146.n = 3;
            return La(e, t);
          case 3:
            _t12 = _context146.v;
            _context146.n = 5;
            break;
          case 4:
            _t12 = {
              isEnd: !0,
              data: []
            };
          case 5:
            _t11 = _t12;
          case 6:
            return _context146.a(2, _t11);
        }
      }, _callee146);
    }))();
  },
  getLyric: Da,
  getTopLists: Ra,
  getTopListDetail: Ea,
  getMusicSheetInfo: xa,
  getRecommendSheetTags: Oa,
  getRecommendSheetsByTag: Ba,
  importMusicSheet: Fa,
  getMusicComments: ja
};
