var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};

// node_modules/migu-api-enhanced/dist/index.cjs
var require_dist = __commonJS({
  "node_modules/migu-api-enhanced/dist/index.cjs"(exports2, module2) {
    "use strict";
    var __create = Object.create;
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __getProtoOf = Object.getPrototypeOf;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __export = (target, all) => {
      for (var name in all)
        __defProp(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp.call(to, key) && key !== except)
            __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
      // If the importer is in node compatibility mode or this is not an ESM
      // file that has been converted to a CommonJS file using a Babel-
      // compatible transform (i.e. "__esModule" has not been set), then set
      // "default" to the CommonJS "module.exports" for node compatibility.
      isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
      mod
    ));
    var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
    var index_exports = {};
    __export(index_exports, {
      MiguUtils: () => utils_exports,
      RSAKey: () => RSAKey,
      URLParams: () => URLParams,
      YDRZ: () => YDRZ,
      checkCanListen: () => checkCanListen,
      checkToken: () => checkToken,
      createClient: () => createClient2,
      getAlbumInfo: () => getAlbumInfo,
      getAlbumSong: () => getAlbumSong,
      getComment: () => getComment,
      getDeviceId: () => getDeviceId,
      getMVRecommend: () => getMVRecommend,
      getMvHls: () => getMvHls,
      getMvInfo: () => getMvInfo,
      getNinanByDate: () => getNinanByDate,
      getNinanSong: () => getNinanSong,
      getOpNum: () => getOpNum,
      getPacmToken: () => getPacmToken,
      getPlaylistInfo: () => getPlaylistInfo,
      getPlaylistSong: () => getPlaylistSong,
      getPlaylistSquare: () => getPlaylistSquare,
      getPublicKey: () => getPublicKey,
      getRadioRecommend: () => getRadioRecommend,
      getRadioRecommendAll: () => getRadioRecommendAll,
      getRankIndex: () => getRankIndex,
      getRankInfo: () => getRankInfo,
      getRecommendPlaylist: () => getRecommendPlaylist,
      getResourceInfo: () => getResourceInfo,
      getSceneRecommend: () => getSceneRecommend,
      getSearchDefault: () => getSearchDefault,
      getSearchHot: () => getSearchHot,
      getSearchSingerTab: () => getSearchSingerTab,
      getSearchSingerTabList: () => getSearchSingerTabList,
      getSimilarSongRecommend: () => getSimilarSongRecommend,
      getSingerAlbum: () => getSingerAlbum,
      getSingerIndex: () => getSingerIndex,
      getSingerSimilar: () => getSingerSimilar,
      getSingerSong: () => getSingerSong,
      getTicketInfo: () => getTicketInfo,
      getTodayRecommend: () => getTodayRecommend,
      getUrlH5V24: () => getUrlH5V24,
      getUrlV1: () => getUrlV1,
      getUrlV2: () => getUrlV2,
      getUserBadge: () => getUserBadge,
      getUserCollect: () => getUserCollect,
      getUserHomePage: () => getUserHomePage,
      getUserMyList: () => getUserMyList,
      getVersion: () => getVersion,
      loginNP: () => loginNP,
      loginOneClick: () => loginOneClick,
      loginPhone: () => loginPhone,
      loginSim: () => loginSim,
      modules: () => modules_exports,
      queryUserInfo: () => queryUserInfo,
      randomUA: () => randomUA,
      searchAlbum: () => searchAlbum2,
      searchConcert: () => searchConcert,
      searchLrc: () => searchLrc,
      searchRbt: () => searchRbt,
      searchSinger: () => searchSinger2,
      searchSong: () => searchSong,
      searchSuggest: () => searchSuggest,
      searchTicket: () => searchTicket,
      searchVideo: () => searchVideo,
      ua: () => ua
    });
    module2.exports = __toCommonJS(index_exports);
    var modules_exports = {};
    __export(modules_exports, {
      YDRZ: () => YDRZ,
      checkCanListen: () => checkCanListen,
      checkToken: () => checkToken,
      getAlbumInfo: () => getAlbumInfo,
      getAlbumSong: () => getAlbumSong,
      getComment: () => getComment,
      getMVRecommend: () => getMVRecommend,
      getMvHls: () => getMvHls,
      getMvInfo: () => getMvInfo,
      getNinanByDate: () => getNinanByDate,
      getNinanSong: () => getNinanSong,
      getOpNum: () => getOpNum,
      getPacmToken: () => getPacmToken,
      getPlaylistInfo: () => getPlaylistInfo,
      getPlaylistSong: () => getPlaylistSong,
      getPlaylistSquare: () => getPlaylistSquare,
      getRadioRecommend: () => getRadioRecommend,
      getRadioRecommendAll: () => getRadioRecommendAll,
      getRankIndex: () => getRankIndex,
      getRankInfo: () => getRankInfo,
      getRecommendPlaylist: () => getRecommendPlaylist,
      getResourceInfo: () => getResourceInfo,
      getSceneRecommend: () => getSceneRecommend,
      getSearchDefault: () => getSearchDefault,
      getSearchHot: () => getSearchHot,
      getSearchSingerTab: () => getSearchSingerTab,
      getSearchSingerTabList: () => getSearchSingerTabList,
      getSimilarSongRecommend: () => getSimilarSongRecommend,
      getSingerAlbum: () => getSingerAlbum,
      getSingerIndex: () => getSingerIndex,
      getSingerSimilar: () => getSingerSimilar,
      getSingerSong: () => getSingerSong,
      getTicketInfo: () => getTicketInfo,
      getTodayRecommend: () => getTodayRecommend,
      getUrlH5V24: () => getUrlH5V24,
      getUrlV1: () => getUrlV1,
      getUrlV2: () => getUrlV2,
      getUserBadge: () => getUserBadge,
      getUserCollect: () => getUserCollect,
      getUserHomePage: () => getUserHomePage,
      getUserMyList: () => getUserMyList,
      getVersion: () => getVersion,
      loginNP: () => loginNP,
      loginOneClick: () => loginOneClick,
      loginPhone: () => loginPhone,
      loginSim: () => loginSim,
      queryUserInfo: () => queryUserInfo,
      searchAlbum: () => searchAlbum2,
      searchConcert: () => searchConcert,
      searchLrc: () => searchLrc,
      searchRbt: () => searchRbt,
      searchSinger: () => searchSinger2,
      searchSong: () => searchSong,
      searchSuggest: () => searchSuggest,
      searchTicket: () => searchTicket,
      searchVideo: () => searchVideo
    });
    var createTimeoutSignal = (ms) => {
      const controller = new AbortController();
      setTimeout(() => controller.abort(), ms);
      return controller.signal;
    };
    var h5fetch = async (url, init) => {
      if (!init) {
        init = {
          method: "GET",
          signal: createTimeoutSignal(5e3)
        };
      } else if (!init.signal) {
        init.signal = createTimeoutSignal(5e3);
      }
      const response = await fetch(url, init);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    };
    var searchSong = async (text, page = 1) => {
      return await h5fetch(`http://app.c.nf.migu.cn/bmw/search/song/v1.0?pageNo=${page}&text=${text}`);
    };
    var searchAlbum2 = async (text, page = 1, typeOrder = 0) => {
      return await h5fetch(`http://app.c.nf.migu.cn/bmw/search/album/v1.0?pageNo=${page}&text=${text}&typeOrder=${typeOrder}`);
    };
    var searchSinger2 = async (text, page = 1) => {
      return await h5fetch(`http://app.c.nf.migu.cn/bmw/search/singer/v2.0?pageNo=${page}&text=${text}`);
    };
    var searchConcert = async (text, page = 1) => {
      return await h5fetch(`http://app.c.nf.migu.cn/bmw/search/concert/v1.0?pageNo=${page}&text=${text}`);
    };
    var getSearchHot = async () => {
      return await h5fetch(`https://app.u.nf.migu.cn/bmw/hot-search/search-rank-list/v1.0`);
    };
    var getSearchDefault = async () => {
      return await h5fetch(`http://app.c.nf.migu.cn/column/search/default-text/v3.0?resourceVersion=2`);
    };
    var searchVideo = async (text, page = 1, typeOrder = 0) => {
      return await h5fetch(`http://app.c.nf.migu.cn/bmw/search/video/v1.0?pageNo=${page}&text=${text}&typeOrder=${typeOrder}`);
    };
    var searchSuggest = async (text) => {
      return await h5fetch(`http://app.c.nf.migu.cn/bmw/search/suggest/v1.0?text=${text}`);
    };
    var searchRbt = async (text, page = 1) => {
      return await h5fetch(`http://app.c.nf.migu.cn/bmw/search/rbt/v1.0?pageNo=${page}&text=${text}`);
    };
    var searchTicket = async (text, page = 1) => {
      return await h5fetch(`http://app.c.nf.migu.cn/bmw/search/ticket/v1.0?pageNo=${page}&text=${text}`);
    };
    var getSearchSingerTab = async () => {
      return await h5fetch(`https://app.u.nf.migu.cn/MIGUM3.0/bmw/singer-index/tabs/v2.0`);
    };
    var getSearchSingerTabList = async (tab = "") => {
      return await h5fetch(`https://app.u.nf.migu.cn/MIGUM3.0/bmw/singer-index/list/v1.0?tab=${tab}&templateVersion=3`);
    };
    var getAlbumInfo = async (albumId) => {
      return await h5fetch(`http://app.c.nf.migu.cn/MIGUM3.0/resource/album/v2.0?albumId=${albumId}`);
    };
    var getAlbumSong = async (albumId, page = 1) => {
      return await h5fetch(`http://app.c.nf.migu.cn/MIGUM3.0/resource/album/song/v2.0?albumId=${albumId}&pageNo=${page}`);
    };
    var getPlaylistInfo = async (playlistId) => {
      return await h5fetch(`https://app.c.nf.migu.cn/resource/playlist/v2.0?playlistId=${playlistId}`);
    };
    var getPlaylistSong = async (playlistId, page = 1, size = 20) => {
      return await h5fetch(`https://app.c.nf.migu.cn/MIGUM3.0/resource/playlist/song/v2.0?pageNo=${page}&pageSize=${size}&playlistId=${playlistId}`);
    };
    var getSingerIndex = async (singerId) => {
      return await h5fetch(`http://app.c.nf.migu.cn/bmw/singer/index/v1.0?singerId=${singerId}`);
    };
    var getSingerSong = async (singerId, page = 1) => {
      return await h5fetch(`http://app.c.nf.migu.cn/bmw/singer/song/v1.0?pageNo=${page}&singerId=${singerId}&type=1`);
    };
    var getSingerAlbum = async (singerId) => {
      return await h5fetch(`http://app.c.nf.migu.cn/bmw/singer/album/v1.0?singerId=${singerId}`);
    };
    var getRankIndex = async () => {
      return await h5fetch(`https://app.c.nf.migu.cn/pc/bmw/rank/rank-index/v1.0`);
    };
    var getRankInfo = async (rankId, page = 1) => {
      return await h5fetch(`http://app.c.nf.migu.cn/bmw/rank/rank-info/v1.0?pageNo=${page}&rankId=${rankId}`);
    };
    var getRecommendPlaylist = async () => {
      return await h5fetch(`http://app.c.nf.migu.cn/bmw/index-show/recommend-playlist/v3.0`);
    };
    function getDeviceId(a, b) {
      var c, d = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split(""), e = [];
      if (b = b || d.length, a)
        for (c = 0; a > c; c++)
          e[c] = d[0 | Math.random() * b];
      else {
        var f;
        for (e[8] = e[13] = e[18] = e[23] = "-", e[14] = "4", c = 0; 36 > c; c++)
          e[c] || (f = 0 | 16 * Math.random(), e[c] = d[19 == c ? 3 & f | 8 : f]);
      }
      return e.join("");
    }
    var getSceneRecommend = async (scene = "TODAY_RECOMMEND", size = 10) => {
      let params = "";
      if (scene === "PRIVATE_FM") {
        params = "scene=PRIVATE_FM&algorithm=v1&action=1";
      } else if (scene === "TODAY_RECOMMEND") {
        params = `scene=TODAY_RECOMMEND&action=1&size=${size}`;
      } else {
        return { error: "scene\u53C2\u6570\u9519\u8BEF" };
      }
      return await h5fetch(
        `https://app.c.nf.migu.cn/pc/resource-dataloader/recommend-song/v1.0?${params}`,
        {
          headers: {
            "deviceId": getDeviceId()
          }
        }
      );
    };
    var getRadioRecommend = async (type = 1) => {
      if (type !== 1 && type !== 2) {
        return { error: "type must be 1 or 2" };
      }
      return await h5fetch(
        `https://app.c.nf.migu.cn/pc/column/music-radio/recommend/song/v2.0?remain=0&actionId=1&type=${type}`,
        {
          method: "GET",
          headers: {
            "Referer": "https://music.migu.cn/",
            "channel": "014X031",
            "deviceId": getDeviceId(),
            "recommendstatus": "1"
          }
        }
      );
    };
    var getComment = async (resourceId, resourceType = 2, size = 20, hotCommentStart = 0) => {
      return await h5fetch(`https://u.musicapp.migu.cn/MIGUM3.0/user/comment/stack/v1.0?resourceId=${resourceId}&resourceType=${resourceType}&pageSize=${size}&hotCommentStart=${hotCommentStart}&platformType=1&commentId=0&queryType=1`);
    };
    var getResourceInfo = async (resourceId, resourceType = 2) => {
      return await h5fetch(`https://app.u.nf.migu.cn//MIGUM2.0/v1.0/content/resourceinfo.do?resourceId=${resourceId}&resourceType=${resourceType}`);
    };
    var checkCanListen = async (body) => {
      return await h5fetch(
        `https://app.c.nf.migu.cn/strategy/pc/can-listen/v1.0`,
        {
          method: "post",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(body)
        }
      );
    };
    var getOpNum = async (ids) => {
      return await h5fetch(`https://app.c.nf.migu.cn/opnum/query-optype-v1.0?opType=play&resourceType=2021&ids=${ids}`);
    };
    var getUrlV1 = async (contentId, copyrightId, resourceType = "2") => {
      return await h5fetch(
        `https://app.c.nf.migu.cn/MIGUM3.0/strategy/pc/listen/v1.0?contentId=${contentId}&copyrightId=${copyrightId}&resourceType=${resourceType}&toneFlag=PQ`,
        {
          headers: {
            "Channel": "014X031"
          }
        }
      );
    };
    var getUrlV2 = async (contentId, copyrightId, toneFlag = "PQ", resourceType = "2", pacmtoken = "") => {
      const deviceId = getDeviceId();
      const timestamp = Date.now();
      const headers = {
        "Accept": "application/json, text/plain, */*",
        "test": "00",
        "channel": "014X031",
        "subchannel": "014X031",
        "logId": "cfrom=&appId=h5",
        "uid": "",
        "pacmtoken": pacmtoken,
        "appId": "h5",
        "platform": "H5",
        "deviceId": deviceId,
        "ua": "Android_migu",
        "version": "6.8.8",
        "activityId": "MUSIC-WWW",
        "birth": "h5page",
        "signature": "1",
        "timestamp": timestamp.toString(),
        "Content-Type": "application/json;charset=UTF-8",
        "referer": "https://music.migu.cn/",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36 Edg/148.0.0.0",
        "location-data": "30.6698676660,104.1229614820",
        "location-info": ""
      };
      const res = await fetch(
        `https://app.c.nf.migu.cn/strategy/pc/listen/v2.0?contentId=${contentId}&copyrightId=${copyrightId}&scene=&netType=01&resourceType=${resourceType}&toneFlag=${toneFlag}`,
        {
          headers
        }
      );
      const blob = await res.blob();
      return await decryptData(blob);
    };
    var SECURE = "Jk8qzuePiJ1qE3mDYhLQ3T73DtDoAhLP";
    var aw = 171;
    var iw = 205;
    var ow = 1;
    function textEncode(e) {
      return new TextEncoder().encode(e);
    }
    function textDecode(e) {
      return new TextDecoder("utf-8").decode(e);
    }
    var blobToArrayBuffer = async (blob) => {
      return blob.arrayBuffer();
    };
    function decryptBlob(e, r) {
      if (r.length == 0)
        return null;
      var n = e.length;
      if (n < 4 || !(e[0] == aw && e[1] == iw) || e[2] != ow)
        return null;
      for (var t = e[3], a = textEncode(r), i = a.length, o = new Uint8Array(n - 4), s = 0, c = 4; c < n; c++, s++)
        o[s] = e[c] + t - a[s % i];
      return o;
    }
    async function decryptData(blob) {
      return await blobToArrayBuffer(blob).then((buf) => {
        let l = buf, a = SECURE, u = decryptBlob(new Uint8Array(l), a), p = u ? textDecode(u) : null;
        try {
          const data = p ? JSON.parse(p) : null;
          return data;
        } catch (e) {
          return null;
        }
        ;
      });
    }
    var getUrlH5V24 = async (contentId, copyrightId, toneFlag = "PQ", resourceType = "2") => {
      const headers = {
        "birth": "h5page",
        "channel": "014X031",
        "Referer": "https://y.migu.cn/",
        "location-data": "30.6698676660,104.1229614820",
        "location-info": ""
      };
      const res = await fetch(
        `https://c.musicapp.migu.cn/strategy/listen-url/h5/v2.4?contentId=${contentId}&copyrightId=${copyrightId}&resourceType=${resourceType}&netType=01&toneFlag=${toneFlag}&scene=&lowerQualityContentId=${contentId}`,
        {
          headers
        }
      );
      const blob = await res.blob();
      return await decryptData2(blob);
    };
    var SECURE2 = ["Jk8qzuePiJ1qE3mDYhLQ3T73DtDoAhLP"];
    var blobToArrayBuffer2 = async (blob) => {
      return await blob.arrayBuffer();
    };
    function strToUtf8Bytes(e) {
      return new TextEncoder().encode(e);
    }
    function utf8Bytes2str(e) {
      var t = [], n = true, r = false, o = void 0;
      try {
        for (var a, i = e[Symbol.iterator](); !(n = (a = i.next()).done); n = true) {
          var s = a.value;
          s < 16 ? t.push(String.fromCharCode(s)) : (t.push("%"), t.push(s.toString(16)));
        }
      } catch (e2) {
        r = true, o = e2;
      } finally {
        try {
          !n && i.return && i.return();
        } finally {
          if (r)
            throw o;
        }
      }
      return decodeURIComponent(t.join(""));
    }
    function decode(e, t) {
      if (0 == t.length)
        return null;
      var n = e.length;
      if (n < 4)
        return null;
      if (171 != e[0] || 205 != e[1])
        return null;
      if (1 != e[2])
        return null;
      for (var r = e[3], o = strToUtf8Bytes(t), a = o.length, i = new Uint8Array(n - 4), s = 0, c = 4; c < n; c++, s++)
        i[s] = e[c] + r - o[s % a];
      return i;
    }
    var decryptData2 = async (blob) => {
      const ab = await blobToArrayBuffer2(blob);
      const r = decode(new Uint8Array(ab), SECURE2[0]);
      const d = utf8Bytes2str(r);
      const data = JSON.parse(d);
      return data;
    };
    var getVersion = async (channel = "0146921", version = "8.4.0", ua2 = "Android_migu") => {
      return await h5fetch(
        `http://app.c.nf.migu.cn/MIGUM2.0/resource/client/version/v1.0`,
        {
          headers: {
            "channel": channel,
            "ua": ua2,
            "version": version
          }
        }
      );
    };
    var getMvInfo = async (mvContentId) => {
      return await h5fetch(`https://c.musicapp.migu.cn/MIGUM2.0/v1.0/content/resourceinfo.do?resourceId=${mvContentId}&resourceType=D&needSimple=01`);
    };
    var getMvHls = async (mvContentId, mvCopyrightId, url, size, format = "050012", needHttps = true) => {
      url = encodeURIComponent(url);
      return await h5fetch(
        `https://c.musicapp.migu.cn/MIGUM2.0/v1.0/content/mvplayinfo.do?format=${format}&mvContentId=${mvContentId}&mvCopyrightId=${mvCopyrightId}&needHttps=${needHttps}&size=${size}&url=${url}`,
        {
          method: "GET",
          headers: {
            "Channel": "014021I"
          }
        }
      );
    };
    var import_crypto = __toESM(require("crypto"), 1);
    function hexToBase64Url(hex) {
      const buffer = Buffer.from(hex, "hex");
      return buffer.toString("base64url");
    }
    var RSAKey = class {
      publicKey = null;
      setPublic(modulus, exponent) {
        try {
          const jwkKey = {
            kty: "RSA",
            n: hexToBase64Url(modulus),
            e: hexToBase64Url(exponent)
          };
          this.publicKey = import_crypto.default.createPublicKey({
            key: jwkKey,
            format: "jwk"
          });
        } catch (error) {
          console.error("Failed to create public key:", error);
          this.publicKey = null;
        }
      }
      encrypt(text) {
        if (!this.publicKey) {
          console.error("Public key not set");
          return null;
        }
        try {
          const buffer = Buffer.from(text, "utf-8");
          const encrypted = import_crypto.default.publicEncrypt(
            {
              key: this.publicKey,
              padding: import_crypto.default.constants.RSA_PKCS1_PADDING
            },
            buffer
          );
          return encrypted.toString("hex");
        } catch (error) {
          console.error("RSA encryption failed:", error);
          return null;
        }
      }
    };
    var getPublicKey = async () => {
      const res = await fetch(
        "https://passport.migu.cn/password/publickey",
        {
          method: "POST"
        }
      );
      if (!res.ok) return;
      const data = await res.json();
      const publicExponent = data.result.publicExponent;
      const modulus = data.result.modulus;
      return { publicExponent, modulus };
    };
    function URLParams($) {
      const form = new URLSearchParams();
      for (const [key, value] of Object.entries($)) {
        form.append(key, String(value));
      }
      return form.toString();
    }
    function randomString() {
      const random = Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
      return random.toLowerCase();
    }
    var loginNP = {
      /**
       * 账号密码登录
       * @param username 用户名
       * @param password 密码
       * @returns 登录成功后的 pacmtoken
       */
      async authn(username, password) {
        var $ = {
          "isAsync": true,
          "enpassword": "",
          "captcha": "",
          "appType": "0",
          "loginID": "",
          "relayState": "",
          "sourceID": "220029",
          "imgcodeType": "1",
          "fingerPrint": "",
          "fingerPrintDetail": ""
        };
        const p = await getPublicKey();
        const { publicExponent, modulus } = p || {};
        if (!modulus || !publicExponent) {
          return { error: "\u83B7\u53D6\u516C\u94A5\u5931\u8D25" };
        }
        var rsa = new RSAKey();
        rsa.setPublic(modulus, publicExponent);
        const rsa_pwd = rsa.encrypt(password);
        const rsa_username = rsa.encrypt(username);
        const fakeFingerprint = randomString();
        $.fingerPrint = fakeFingerprint;
        $.fingerPrintDetail = fakeFingerprint;
        $.enpassword = rsa_pwd || "";
        $.loginID = rsa_username || "";
        const form = URLParams($);
        const res = await fetch(
          `https://passport.migu.cn/authn`,
          {
            method: "POST",
            headers: {
              "Host": "passport.migu.cn",
              "Content-Type": "application/x-www-form-urlencoded",
              "Referer": "https://passport.migu.cn/login",
              "Origin": "https://passport.migu.cn"
            },
            body: form
          }
        );
        if (!res.ok) return { error: "\u8BF7\u6C42\u767B\u5F55\u5931\u8D25" };
        const body = await res.json();
        return body;
      }
    };
    var checkToken = async (token = "") => {
      return await h5fetch(
        `https://c.musicapp.migu.cn/mgateway/api/checkPacMtoken`,
        {
          headers: {
            "pacmtoken": token
          }
        }
      );
    };
    var parseSetCookies = (headers) => {
      if (typeof headers.getSetCookie === "function") {
        return headers.getSetCookie() || [];
      }
      const setCookieHeader = headers.get("set-cookie");
      if (!setCookieHeader) {
        return [];
      }
      return setCookieHeader.split(",").map((c) => c.trim());
    };
    var getCookieValue = (cookies, key) => {
      for (const item of cookies) {
        const prefix = `${key}=`;
        if (item.includes(prefix)) {
          const mainPart = item.split(";")[0];
          return mainPart.split("=")[1] || "";
        }
      }
      return "";
    };
    var getSetCookieValue = (headers, key) => {
      const cookies = parseSetCookies(headers);
      return getCookieValue(cookies, key);
    };
    var getPacmToken = async (token = "", type = "2", sourceId = "220029", activityId = "MUSIC-WWW") => {
      const res = await fetch(
        `https://c.musicapp.migu.cn/user/h5/token-validate/v3.0?token=${token}&type=${type}&sourceId=${sourceId}&activityId=${activityId}`,
        {
          headers: {
            "Cookie": "idmpauth=true@passport.migu.cn",
            "Origin": "https://music.migu.cn",
            "Pragma": "no-cache",
            "Referer": "https://music.migu.cn/"
          },
          method: "GET"
        }
      );
      const cookie = parseSetCookies(res.headers);
      const pacmToken = getCookieValue(cookie, "pacmtoken");
      const body = await res.json();
      return { pacmToken, cookie, body };
    };
    var getTicketInfo = async (page = 1, pageCount = 20) => {
      return await h5fetch(`https://app.c.nf.migu.cn/MIGUM3.0/v1.0/ticket/home/ticket?pageNum=${page}&pageCount=${pageCount}`);
    };
    var getUserBadge = async (pacmtoken) => {
      const res = await fetch(
        `https://app.c.nf.migu.cn/pc/open/api/member/icon/v1.0`,
        {
          method: "GET",
          headers: {
            "Cookie": `pacmtoken=${pacmtoken}`,
            "Referer": "https://music.migu.cn/",
            "channel": "014X031",
            "timestamp": Date.now().toString()
          }
        }
      );
      const newPacmToken = getSetCookieValue(res.headers, "pacmtoken");
      const data = await res.json();
      return { data, pacmtoken: newPacmToken };
    };
    var queryUserInfo = async (pacmtoken) => {
      const res = await fetch(
        `https://app.c.nf.migu.cn/pc/user/h5/queryUserInfo/v1.0`,
        {
          method: "GET",
          headers: {
            "Cookie": `pacmtoken=${pacmtoken}`,
            "channel": "014X031",
            "Referer": `https://music.migu.cn/`
            //可不用
          }
        }
      );
      const newPacmToken = getSetCookieValue(res.headers, "pacmtoken");
      const data = await res.json();
      return { data, pacmtoken: newPacmToken };
    };
    var getUserHomePage = async (pacmtoken) => {
      const res = await fetch(
        `https://app.c.nf.migu.cn/pc/user/home-page/v2.0`,
        {
          method: "GET",
          headers: {
            "Cookie": `pacmtoken=${pacmtoken}`
            //"channel": "014X031",
            //"Referer": `https://music.migu.cn/`
          }
        }
      );
      const newPacmToken = getSetCookieValue(res.headers, "pacmtoken");
      const data = await res.json();
      return { data, pacmtoken: newPacmToken };
    };
    var getTodayRecommend = async (pacmtoken) => {
      const res = await fetch(
        `https://app.c.nf.migu.cn/pc/v1.0/template/todayRecommendList/release?actionId=1&index=1&templateVersion=5`,
        {
          method: "GET",
          headers: {
            "Cookie": `pacmtoken=${pacmtoken}`
            //"channel": "014X031",
            //"Referer": `https://music.migu.cn/`
          }
        }
      );
      const newPacmToken = getSetCookieValue(res.headers, "pacmtoken");
      const data = await res.json();
      return { data, pacmtoken: newPacmToken };
    };
    function randomString2() {
      const random = Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
      return random.toLowerCase();
    }
    var loginSim = {
      async simSend(phone) {
        var $;
        $ = {
          "isAsync": true,
          "sim": "1",
          "encMsisdn": "",
          "appType": "0",
          "relayState": "",
          "sourceID": "220029",
          "fingerPrint": "",
          "fingerPrintDetail": ""
        };
        const p = await getPublicKey();
        const { publicExponent, modulus } = p || {};
        if (!modulus || !publicExponent) {
          return { error: "\u83B7\u53D6\u516C\u94A5\u5931\u8D25" };
        }
        const rsa = new RSAKey();
        rsa.setPublic(modulus, publicExponent);
        const encPhone = rsa.encrypt(phone);
        const fakeFingerprint = randomString2();
        $.fingerPrint = fakeFingerprint;
        $.fingerPrintDetail = fakeFingerprint;
        $.encMsisdn = encPhone || "";
        const form = URLParams($);
        const send = await fetch(
          `https://passport.migu.cn/api/simauth/send`,
          {
            method: "POST",
            headers: {
              "Host": "passport.migu.cn",
              "Content-Type": "application/x-www-form-urlencoded",
              "Referer": "https://passport.migu.cn/login",
              "Origin": "https://passport.migu.cn"
            },
            body: form
          }
        );
        if (!send.ok) return { error: "simauth f:net error" };
        const sendbody = await send.json();
        if (!sendbody && sendbody.status != "2000") {
          return { error: sendbody };
        }
        const sim_sessionid = sendbody.result.sim_sessionid || "";
        if (!sim_sessionid) return { error: "sim_sessionid e" };
        return { sim_sessionid };
      },
      async simQuery(sim_sessionid) {
        var $;
        $ = {
          "isAsync": true,
          "sim_sessionid": sim_sessionid,
          "sourceID": "220029"
        };
        const form = new URLSearchParams();
        for (const [key, value] of Object.entries($)) {
          form.append(key, String(value));
        }
        const query = await fetch(
          `https://passport.migu.cn/api/simauth/query`,
          {
            method: "POST",
            headers: {
              "Host": "passport.migu.cn",
              "Content-Type": "application/x-www-form-urlencoded",
              "Referer": "https://passport.migu.cn/login",
              "Origin": "https://passport.migu.cn"
            },
            body: form
          }
        );
        if (!query.ok) return { error: "simauth e" };
        const querybody = await query.json();
        if (querybody.status == "4071") {
          return { error: "waiting", body: querybody };
        } else if (querybody.status == "2000") {
          const token = querybody?.result?.token || "";
          const status = querybody?.status || "";
          return { token, status };
        } else {
          return { error: querybody.status, body: querybody };
        }
      }
    };
    var getUserCollect = async (pacmtoken, page = 1, size = 20) => {
      const res = await fetch(
        `https://app.c.nf.migu.cn/user/h5/user/collection/v1.0?pageNo=${page}&type=1&OPType=03&pageSize=${size}&resourceType=2021`,
        {
          method: "GET",
          headers: {
            "Cookie": `pacmtoken=${pacmtoken}`
          }
        }
      );
      const newPacmToken = getSetCookieValue(res.headers, "pacmtoken");
      const data = await res.json();
      return { data, pacmtoken: newPacmToken };
    };
    var getUserMyList = async (pacmtoken, queryType = 0, page = 1, size = 20) => {
      const res = await fetch(
        `https://app.c.nf.migu.cn/user/h5/my-music-list/v1.0?queryType=${queryType}&pageNo=${page}&pageSize=${size}`,
        {
          method: "GET",
          headers: {
            "Cookie": `pacmtoken=${pacmtoken}`
          }
        }
      );
      const newPacmToken = getSetCookieValue(res.headers, "pacmtoken");
      const data = await res.json();
      return { data, pacmtoken: newPacmToken };
    };
    var getSingerSimilar = async (singerId) => {
      return await h5fetch(`https://app.c.nf.migu.cn/bmw/recommend-singer/similar/v1.0?singerId=${singerId}`);
    };
    var getSimilarSongRecommend = async (contentId = "") => {
      return await h5fetch(
        `https://app.c.nf.migu.cn/bmw/recommend-song/similar/v1.0?contentId=${contentId}`,
        {
          method: "GET",
          headers: {
            "deviceId": getDeviceId(),
            "recommendstatus": "1"
          }
        }
      );
    };
    var import_crypto2 = __toESM(require("crypto"), 1);
    var nav = {
      "platform": "iPhone",
      "userAgent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.6 Mobile/15E148 Safari/604.1",
      "appVersion": "5.0 (iPhone; CPU iPhone OS 17_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.6 Mobile/15E148 Safari/604.1",
      "cookieEnabled": true,
      "empty": null,
      "hardwareConcurrency": 6,
      "language": "zh-CN",
      "plugins": "",
      "availWidth": 390,
      "availHeight": 844,
      "colorDepth": 24,
      "timezoneOffset": -480
    };
    var YDRZ = {
      "optparams": {
        "uuid": "",
        "msgId": "",
        "traceId": "",
        "businessType": "10",
        "appId": "",
        "timestamp": yTime(),
        "isimge": false,
        "expandParams": "",
        "userInformations": "",
        "CMRequestApi": ""
      },
      randomString(len, range = 32) {
        var i, bite = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split(""), list = [];
        for (i = 0; i < len; i++)
          list[i] = bite[0 | Math.random() * range];
        return list.join("");
      },
      randomRange(min, max) {
        return Math.floor(Math.random() * (min - max) + max);
      },
      getUA() {
        const ua2 = nav.userAgent, l = [
          nav.platform,
          ua2,
          nav.appVersion,
          nav.cookieEnabled,
          void 0,
          nav.hardwareConcurrency,
          nav.language,
          nav.plugins,
          nav.availWidth,
          nav.availHeight,
          nav.colorDepth,
          nav.timezoneOffset
        ], key = l.join("@@"), finalUA = ua2.length > 100 ? ua2.substring(0, 100) : ua2;
        return nav.platform + "@@" + finalUA + "@@" + md5(key);
      },
      uaE(str) {
        var b, c, d, r4, r1, r2, r3, result = "", bite = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", i = 0;
        for (; i < str.length; )
          r4 = (b = str.charCodeAt(i++)) >> 2, r1 = (3 & b) << 4 | (c = str.charCodeAt(i++)) >> 4, r2 = (15 & c) << 2 | (d = str.charCodeAt(i++)) >> 6, r3 = 63 & d, isNaN(c) ? r2 = r3 = 64 : isNaN(d) && (r3 = 64), result = result + bite.charAt(r4) + bite.charAt(r1) + bite.charAt(r2) + bite.charAt(r3);
        return result;
      },
      getUserInfo() {
        return encodeURIComponent(this.uaE(this.getUA()));
      },
      getSign(appID, version) {
        const optparams = this.optparams;
        optparams.uuid = this.randomString(32, 32);
        optparams.msgId = this.randomString(32, 32);
        this.optparams = optparams;
        return appID + optparams.msgId + optparams.timestamp + optparams.uuid + version;
      },
      async getTokenInfo(data) {
        const optparams = this.optparams;
        const requestData = {
          "version": data.version,
          "appId": data.appId,
          "openType": data.openType,
          "expandParams": data.expandParams,
          "isTest": data.isTest,
          "sign": data.sign,
          "getNetworkType": data.getNetworkType,
          "getMsisdnMask": data.getMsisdnMask,
          "traceId": optparams.uuid,
          "msgId": optparams.msgId,
          "timestamp": optparams.timestamp,
          "uuid": optparams.uuid,
          "businessType": optparams.businessType,
          "userInformations": this.getUserInfo()
        };
        const res = await fetch(
          "https://verify.cmpassport.com/h5/getPreMobile",
          {
            method: "POST",
            headers: {
              "Referer": "https://passport.migu.cn/",
              "Origin": "https://passport.migu.cn"
            },
            body: JSON.stringify(requestData)
          }
        );
        if (!res.ok) return;
        const json = await res.json(), token = json.body?.token || "";
        if (!token) return;
        return token;
      }
    };
    function yTime() {
      const date = /* @__PURE__ */ new Date(), a = [
        date.getFullYear(),
        date.getMonth() + 1,
        date.getDate(),
        date.getHours(),
        date.getMinutes(),
        date.getSeconds(),
        date.getMilliseconds()
      ];
      const f = a.map((t) => {
        return t.toString().padStart(2, "0");
      });
      f[6] = f[6].toString().padStart(3, "0");
      return f.join("");
    }
    function md5(s) {
      return import_crypto2.default.createHash("md5").update(s, "utf-8").digest("hex");
    }
    var genInternetSign = async () => {
      const time = yTime(), e = time, c = "220029", msgId = getDeviceId(), d = msgId;
      const preSign = YDRZ.getSign("300012033963", "1.2"), b = preSign;
      let key = "interfacename=genInternetSign&sourceid=" + c + "&systemtime=" + e + "&msgid=" + d + "&preSign=" + b;
      key = encodeURIComponent(key);
      const signature = md5(key);
      const url = `https://passport.migu.cn/api/genInternetSign?preSign=${preSign}&msgid=${msgId}&systemtime=${time}&sourceid=220029&signature=${signature}`;
      const res = await fetch(url);
      if (!res.ok) return void 0;
      const data = await res.json();
      if (!data || data.status !== 2e3) return void 0;
      const rsaSign = data.result?.rsaSign || "";
      return rsaSign;
    };
    var getSTToken = async (uniToken) => {
      const $ = {
        "sourceID": "220029",
        "appType": 0,
        "relayState": "",
        "token": uniToken,
        "userInformation": YDRZ.getUserInfo(),
        "isFirst": 1
      };
      const form = URLParams($);
      const res = await fetch(
        "https://passport.migu.cn/authn/uniTokenValidate",
        {
          method: "POST",
          headers: {
            "content-type": "application/x-www-form-urlencoded; charset=UTF-8"
          },
          body: form
        }
      );
      if (!res.ok) return { error: "fetch uni e" };
      const json = await res.json(), status = json.status?.toString() || "", token = json.result?.token || "", msisdn = json.result?.msisdn || "";
      if (status !== "2000") return { error: "status e" };
      return { token, msisdn, status };
    };
    var authn = async () => {
      const rsaSign = await genInternetSign();
      if (!rsaSign) return { error: "genInternetSign failed" };
      const uniToken = await YDRZ.getTokenInfo({
        version: "1.2",
        appId: "300012033963",
        sign: rsaSign,
        openType: "1",
        expandParams: "",
        isTest: false,
        getNetworkType: "",
        getMsisdnMask: ""
      });
      if (!uniToken) return { error: "getTokenInfo failed" };
      const result = await getSTToken(uniToken);
      if ("error" in result) return result;
      const { token, msisdn, status } = result;
      if (!token) return { error: "no token" };
      if (!msisdn) return { error: "no msisdn" };
      return { token, msisdn, status };
    };
    var loginOneClick = {
      genInternetSign,
      getSTToken,
      authn
    };
    function randomString3() {
      const random = Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
      return random.toLowerCase();
    }
    var loginPhone = {
      //获取验证码
      async getMsgCode(phone) {
        var $ = {
          "isAsync": true,
          "msisdn": "",
          "captcha": "",
          "sourceID": "220029",
          "imgcodeType": "2",
          "fingerPrint": "",
          "fingerPrintDetail": "",
          "_": ""
        };
        const result = await getPublicKey();
        const { publicExponent = "", modulus = "" } = result;
        var c = new RSAKey();
        c.setPublic(modulus, publicExponent);
        $.msisdn = c.encrypt(phone) || "";
        if (!$.msisdn) return { error: "encrypt error" };
        const fakeFingerprint = randomString3();
        $.fingerPrint = fakeFingerprint;
        $.fingerPrintDetail = fakeFingerprint;
        $._ = (/* @__PURE__ */ new Date()).getTime().toString();
        const query = URLParams($);
        const res = await fetch(
          `https://passport.migu.cn/login/dynamicpassword?${query}`,
          {
            method: "GET",
            headers: {
              "Host": "passport.migu.cn",
              "Referer": "https://passport.migu.cn/login",
              "Origin": "https://passport.migu.cn"
            }
          }
        );
        if (!res.ok) return { error: "gmc e" };
        const data = await res.json();
        return data;
      },
      //登陆
      async authn(phone, msgCode) {
        var $ = {
          "isAsync": true,
          "msisdn": "",
          "dynamicPassword": "",
          "captcha": "",
          "appType": "",
          "securityCode": "7619",
          "sourceID": "220029",
          "imgcodeType": "2",
          "fingerPrint": "",
          "fingerPrintDetail": ""
        };
        const result = await getPublicKey();
        const { publicExponent = "", modulus = "" } = result;
        var c = new RSAKey();
        c.setPublic(modulus, publicExponent);
        $.msisdn = c.encrypt(phone) || "";
        $.dynamicPassword = c.encrypt(msgCode) || "";
        if (!$.msisdn || !$.dynamicPassword) return { error: "encrypt error" };
        const fakeFingerprint = randomString3();
        $.fingerPrint = fakeFingerprint;
        $.fingerPrintDetail = fakeFingerprint;
        const form = URLParams($);
        const res = await fetch(
          `https://passport.migu.cn/authn/dynamicpassword`,
          {
            method: "POST",
            headers: {
              "Host": "passport.migu.cn",
              "Content-Type": "application/x-www-form-urlencoded",
              "Referer": "https://passport.migu.cn/login",
              "Origin": "https://passport.migu.cn"
            },
            body: form
          }
        );
        if (!res.ok) return { error: "gmc e" };
        const data = await res.json();
        return data;
      }
    };
    var getMVRecommend = async (mvContentId, page = 1) => {
      return await h5fetch(`https://c.musicapp.migu.cn/MIGUM3.0/v3.0/content/recommend-mv?resourceId=${mvContentId}&pageNumber=${page}&resourceType=D`);
    };
    var getPlaylistSquare = async () => {
      return await h5fetch(`https://app.c.nf.migu.cn/pc/bmw/page-data/playlist-square-recommend/v1.0?templateVersion=2`);
    };
    var searchLrc = async (text, page = 1) => {
      return await h5fetch(`http://app.c.nf.migu.cn/bmw/search/lrc/v1.0?pageNo=${page}&text=${text}`);
    };
    var getNinanSong = async () => {
      return await h5fetch(`https://c.musicapp.migu.cn/MIGUM2.0/column/ninan/song-list/v1.0`);
    };
    var getNinanByDate = async (date) => {
      return await h5fetch(`https://c.musicapp.migu.cn/MIGUM2.0/v2.0/content/getNinanByDate.do?columnTitle=${date}`);
    };
    var getRadioRecommendAll = async (pacmtoken = "") => {
      return await h5fetch(
        `https://app.c.nf.migu.cn/pc/bmw/page-data/music-radio/v1.0?templateVersion=1`,
        {
          method: "GET",
          headers: {
            "Cookie": `pacmtoken=${pacmtoken}`
          }
        }
      );
    };
    var utils_exports = {};
    __export(utils_exports, {
      RSAKey: () => RSAKey,
      URLParams: () => URLParams,
      getDeviceId: () => getDeviceId,
      getPublicKey: () => getPublicKey,
      randomUA: () => randomUA,
      ua: () => ua
    });
    var ua = [
      "Mozilla/5.0 (Linux; Android 9; Redmi Note 7 Build/PKQ1.180904.001; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/72.0.3626.121 Mobile Safari/537.36",
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36 Edg/149.0.0.0",
      "Mozilla/5.0 (Linux; Android 9; Redmi Note 7 Build/PKQ1.180904.001; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/74.0.3729.136 Mobile Safari/537.36",
      "Mozilla/5.0 (iPhone; CPU iPhone OS 11_1_1 like Mac OS X) AppleWebKit/604.3.5 (KHTML, like Gecko) Mobile/15B150 /sa-sdk-ios/sensors-verify/sc.baertt.com?production ",
      "Mozilla/5.0 (Windows; U; Windows NT 5.2; en-US) AppleWebKit/534.31 (KHTML, like Gecko) Chrome/34.0.1847.116 Safari/534.31"
    ];
    var randomUA = () => {
      const i = Math.floor(Math.random() * 5);
      return ua[i];
    };
    function createClient2() {
      return modules_exports;
    }
  }
});

// plugins/index.js
var { createClient } = require_dist();
var migu = createClient();
var pageSize = 20;
async function searchMusic(query, page) {
  const res = await migu.searchSong(query, page);
  if (!res.success) return { list: [], isEnd: true };
  const data = res.data;
  const hasNext = data.hasNext;
  if (!hasNext) return { list: [], isEnd: true };
  const items = data.items;
  const list = items.map(function(it) {
    const item = it.song;
    const artistNameList = item.singerList.map(function(t) {
      return t.name;
    });
    item.artistNames = artistNameList.join("/");
    return formatMusicItem(item);
  });
  return { list, isEnd: false };
}
function formatMusicItem(it) {
  return {
    id: it.contentId,
    title: it.songName,
    artist: it.artistNames,
    album: it.album,
    duration: it.duration,
    artwork: it.img1,
    albumId: it.albumId,
    lrc: it.lrcUrl,
    // new
    singerList: it.singerList,
    resourceType: it.resourceType,
    mvId: it.mvId,
    ringToneId: it.ringToneId,
    ringCopyrightId: it.ringCopyrightId,
    copyrightId: it.copyrightId,
    playNumDesc: it.playNumDesc
  };
}
async function searchAlbum(query, page) {
  const res = await migu.searchAlbum(query, page, pageSize);
  if (!res.success) return { list: [], isEnd: true };
  const data = res.data;
  const hasNext = data.hasNext;
  if (!hasNext) return { list: [], isEnd: true };
  const items = data.items;
  const list = items.map(function(it) {
    const item = it.album;
    return formatAlbumItem(item);
  });
  return { list, isEnd: false };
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
    resourceType: it.resourceType,
    totalCount: it.totalCount
  };
}
async function searchSinger(query, page) {
  const res = await migu.searchSinger(query, page);
  if (!res.success) return { list: [], isEnd: true };
  const data = res.data;
  const hasNext = data.hasNext;
  if (!hasNext) return { list: [], isEnd: true };
  const items = data.items;
  const list = items.map(function(it) {
    const item = it.singer;
    return formatSingerItem(item);
  });
  return { list, isEnd: false };
}
function formatSingerItem(it) {
  return {
    id: it.singerId,
    name: it.singer,
    fans: it.followNums,
    description: it.summary,
    //it.detail
    avatar: it.imgItems[0].img,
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
async function getMediaSource(musicItem, quality) {
  const res = await migu.getUrlH5V24(musicItem.contentId, musicItem.copyrightId || "");
  if (!res.success) return null;
  const data = res.data;
  return data.url || "";
}
module.exports = {
  platform: "Migu",
  version: "0.0.1",
  author: "Domdkw",
  primaryKey: ["id", "singerId", "albumId", "copyrightId"],
  //srcUrl: "https://gitee.com/Domdkw/MusicFree-migu/raw/v0.1/dist/migu/index.js",
  cacheControl: "cache",
  async search(query, page, type) {
    if (type === "music") {
      return await searchMusic(query, page);
    } else if (type === "album") {
      return await searchAlbum(query, page);
    } else if (type === "artist") {
      return await searchSinger(query, page);
    }
    return {
      list: [],
      isEnd: true
    };
  },
  getMediaSource
};
