var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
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

// plugins/index.ts
var import_axios4 = __toESM(require("axios"));

// modules/lyric.ts
var import_axios = __toESM(require("axios"));
var getLyric = async (contentId) => {
  if (contentId === "") return { error: "contentId is empty!", success: false };
  const res = await import_axios.default.get(`https://app.c.nf.migu.cn/resource/song/by-contentids/v2.0?contentId=${contentId}`);
  const code = res.data.code.toString() || "";
  const data = res.data.data || [];
  if (code !== "000000") return {
    success: false,
    status: res.status,
    error: res.data.info || res.data
  };
  if (data.length === 0) return { error: "data.length = 0 !", success: false, data };
  const lrcUrl = data[0].lrcUrl || "";
  if (lrcUrl === "") return { error: "lrcUrl is empty!", success: false, data };
  const lrcRes = await import_axios.default.get(lrcUrl);
  if (lrcRes.status !== 200) return {
    success: false,
    status: lrcRes.status,
    error: "lrcRes.status !== 200 !",
    data
  };
  const lrc = lrcRes.data || "";
  return {
    success: true,
    lrc,
    lrcUrl
  };
};

// modules/url_h5v2.4.ts
var import_axios2 = __toESM(require("axios"));

// utils/quality.ts
var qualityList = [
  "LQ",
  "PQ",
  "HQ",
  "SQ",
  "ZQ24",
  "ZQ32",
  "Z3D",
  "3D60"
];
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
  let tone = "";
  if (!tone) {
    for (let i = 0; i < toneUrlList.length; i++) {
      const [key, value] = toneUrlList[i];
      if (url.includes(value)) {
        tone = key;
        break;
      }
    }
  }
  return tone;
}
function changeQuality(url, quality, originalQuality, splitQuery = true) {
  const originalTone = isQuality(originalQuality) ? originalQuality : getQuality(url);
  if (splitQuery) {
    url = url.split("?")[0];
  }
  if (!isQuality(quality) || !isQuality(originalTone)) {
    return url;
  } else {
    return url.replace(toneUrl[originalTone], toneUrl[quality]).replace(toneFormat[originalTone], toneFormat[quality]);
  }
}

// modules/url_h5v2.4.ts
var getUrlH5V24 = async (contentId, copyrightId, toneFlag = "PQ") => {
  var _a;
  const headers = {
    "birth": "h5page",
    "channel": "014X031",
    "Referer": "https://y.migu.cn/",
    "location-data": "30.6698676660,104.1229614820",
    "location-info": ""
  };
  const res = await import_axios2.default.get(
    `https://c.musicapp.migu.cn/strategy/listen-url/h5/v2.4?contentId=${contentId}&copyrightId=${copyrightId}&resourceType=2&netType=01&toneFlag=PQ&scene=&lowerQualityContentId=${contentId}`,
    {
      headers,
      responseType: "arraybuffer"
    }
  );
  const data = await decryptData(res.data);
  if (((_a = data == null ? void 0 : data.data) == null ? void 0 : _a.url) === "") {
    return { success: false, error: "URL \u4E3A\u7A7A" };
  }
  data.data.oriUrl = data.data.url || "";
  data.data.url = changeQuality(data.data.url || "", toneFlag, "PQ", true);
  return data;
};
var SECURE = ["Jk8qzuePiJ1qE3mDYhLQ3T73DtDoAhLP"];
function strToUtf8Bytes(e2) {
  return new TextEncoder().encode(e2);
}
function utf8Bytes2str(bytes) {
  const result = [];
  for (const byte of bytes) {
    if (byte < 16) {
      result.push(String.fromCharCode(byte));
    } else {
      result.push("%");
      result.push(byte.toString(16));
    }
  }
  return decodeURIComponent(result.join(""));
}
function decode(e2, t) {
  if (0 == t.length)
    return null;
  var n = e2.length;
  if (n < 4)
    return null;
  if (171 != e2[0] || 205 != e2[1])
    return null;
  if (1 != e2[2])
    return null;
  for (var r = e2[3], o = strToUtf8Bytes(t), a = o.length, i = new Uint8Array(n - 4), s = 0, c = 4; c < n; c++, s++)
    i[s] = e2[c] + r - o[s % a];
  return i;
}
var decryptData = (ab) => {
  const r = decode(new Uint8Array(ab), SECURE[0]);
  const d = utf8Bytes2str(r);
  return JSON.parse(d);
};

// utils/h5fetch.ts
var import_axios3 = __toESM(require("axios"));
var _fetch = async (url, init) => {
  const method = ((init == null ? void 0 : init.method) || "GET").toUpperCase();
  const headersRaw = init == null ? void 0 : init.headers;
  let headers = {};
  if (headersRaw) {
    if (headersRaw instanceof Headers) {
      headersRaw.forEach((value, key) => {
        headers[key] = value;
      });
    } else if (Array.isArray(headersRaw)) {
      headersRaw.forEach(([key, value]) => {
        headers[key] = value;
      });
    } else {
      headers = headersRaw;
    }
  }
  const axiosConfig = {
    url,
    method,
    headers,
    params: init == null ? void 0 : init.params,
    maxRedirects: init == null ? void 0 : init.maxRedirects,
    data: init == null ? void 0 : init.body
  };
  if (init == null ? void 0 : init.signal) {
    axiosConfig.signal = init.signal;
  }
  return await (0, import_axios3.default)(axiosConfig);
};
var h5fetch = async (url, init) => {
  const response = await _fetch(url, init);
  return response.data;
};

// modules/rank_index.ts
var getRankIndex = async () => {
  return await h5fetch(`https://app.u.nf.migu.cn/bmw/rank/rank-index/v2.0`);
};

// modules/rank_info.ts
var getRankInfo = async (rankId, page = 1) => {
  return await h5fetch(`http://app.c.nf.migu.cn/bmw/rank/rank-info/v1.0?pageNo=${page}&rankId=${rankId}`);
};

// modules/playlist_song.ts
var getPlaylistSong = async (playlistId, page = 1, size = 20) => {
  return await h5fetch(`https://app.c.nf.migu.cn/MIGUM3.0/resource/playlist/song/v2.0?pageNo=${page}&pageSize=${size}&playlistId=${playlistId}`);
};

// plugins/index.ts
async function searchMusic(query, page) {
  const res = (await import_axios4.default.get(`http://app.c.nf.migu.cn/bmw/search/song/v1.0?pageNo=${page}&text=${query}`)).data;
  const data = res.data;
  const hasNext = data.hasNext;
  const items = data.items;
  const list = items.map(function(it) {
    const item = it.song;
    const artistNameList = item.singerList.map(function(t) {
      return t.name;
    });
    item.artistNames = artistNameList.join("/");
    return formatMusicItem(item);
  });
  return { data: list, isEnd: !hasNext };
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
    resourceType: it.resourceType,
    mvId: it.mvId,
    ringToneId: it.ringToneId,
    ringCopyrightId: it.ringCopyrightId,
    copyrightId: it.copyrightId,
    playNumDesc: it.playNumDesc
  };
}
async function searchAlbum(query, page) {
  const res = (await import_axios4.default.get(`http://app.c.nf.migu.cn/bmw/search/album/v1.0?pageNo=${page}&text=${query}`)).data;
  const data = res.data;
  const hasNext = data.hasNext;
  const items = data.items;
  const list = items.filter(function(i) {
    return i.album !== void 0;
  }).map(function(i) {
    const item = i.album;
    return formatAlbumItem(item);
  });
  return { data: list, isEnd: !hasNext };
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
  const res = (await import_axios4.default.get(`http://app.c.nf.migu.cn/bmw/search/singer/v2.0?pageNo=${page}&text=${query}`)).data;
  const data = res.data;
  const hasNext = data.hasNext;
  const items = data.items;
  const list = items.map(function(it) {
    const item = it.singer;
    return formatSingerItem(item);
  });
  return { data: list, isEnd: !hasNext };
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
async function getMediaSource(musicItem, quality) {
  let mgQuality = "";
  switch (quality) {
    case "standard":
    case "low":
      mgQuality = "PQ";
      break;
    case "high":
      mgQuality = "HQ";
      break;
    case "super":
      mgQuality = "SQ";
      break;
    default:
      mgQuality = "PQ";
      break;
  }
  const res = await getUrlH5V24(musicItem.id, musicItem.copyrightId || "", mgQuality);
  const data = (res == null ? void 0 : res.data) || {};
  return { url: (data == null ? void 0 : data.url) || "" };
}
async function getAlbumInfo(albumItem, page) {
  var _a;
  const res = (await import_axios4.default.get(`http://app.c.nf.migu.cn/MIGUM3.0/resource/album/song/v2.0?albumId=${albumItem.id}&pageNo=${page || 1}`)).data;
  const songList = ((_a = res == null ? void 0 : res.data) == null ? void 0 : _a.songList) || [];
  const list = songList.map(function(it) {
    const item = it;
    item.artistNames = item.singerList.map(function(t) {
      return t.name;
    }).join("/");
    return formatAlbumInfoItem(item);
  });
  return {
    isEnd: true,
    // 专辑歌曲通常一次性返回
    musicList: list
  };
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
    resourceType: it.resourceType,
    copyrightId: it.copyrightId
  };
}
async function getArtistWorks(artistItem, page, type) {
  var _a, _b, _c;
  const res = (await import_axios4.default.get(`http://app.c.nf.migu.cn/bmw/singer/song/v1.0?pageNo=${page || 1}&singerId=${artistItem.id}&type=1`)).data;
  const songList = ((_c = (_b = (_a = res == null ? void 0 : res.data) == null ? void 0 : _a.contents) == null ? void 0 : _b[0]) == null ? void 0 : _c.contents) || [];
  const list = songList.map(function(it) {
    const songItem = it.songItem;
    songItem.artistNames = songItem.singerList.map(function(t) {
      return t.name;
    }).join("/");
    return formatMusicItem(songItem);
  });
  return {
    isEnd: list.length < 20,
    // 假设每页20条
    data: list
  };
}
async function getMusicSheetInfo(musicSheetItem, page) {
  const res = await getPlaylistSong(musicSheetItem.id, page || 1);
  if (res) {
    return {
      isEnd: (res == null ? void 0 : res.data.totalCount) - 50 * page <= 0,
      musicList: (res == null ? void 0 : res.data.songList.map(function(it) {
        return formatMusicItem(it);
      })) || []
    };
  }
}
async function getLyric2(musicItem) {
  const res = await getLyric(musicItem.id);
  if (res.success) {
    return {
      rawLrc: (res == null ? void 0 : res.lrc) || ""
    };
  }
}
async function getTopLists() {
  const res = await getRankIndex();
  return res.data.contents.map(function(it) {
    const title = it.style;
    const data = it.contents.map(function(t) {
      return { title: t.rankName, id: t.rankId, coverImg: t.imageUrl };
    });
    return { title, data };
  });
}
async function getTopListDetail(topListItem) {
  const res = await getRankInfo(topListItem.id, topListItem.page);
  if (!res) {
    return { isEnd: true, musicList: [] };
  }
  return {
    isEnd: !res.data.hasNextPage,
    musicList: res.data.contents.map(function(it) {
      const song = JSON.parse(it.songData);
      song.artistNames = song.singerList.map(function(t) {
        return t.name;
      }).join("/");
      song.img3 = song.img3.replace("https://d.musicapp.migu.cn", "");
      return formatMusicItem(song);
    }) || []
  };
}
module.exports = {
  platform: "Migu",
  version: "0.1.1",
  author: "Domdkw",
  primaryKey: ["id", "singerId", "albumId", "copyrightId", "resourceType", "toneFlag", "totalCount"],
  cacheControl: "cache",
  srcUrl: "https://gitee.com/Domdkw/MusicFree-migu/raw/master/dist/migu-plugin.js",
  async search(query, page, type) {
    query = encodeURIComponent(query);
    if (type === "music") {
      return await searchMusic(query, page);
    } else if (type === "album") {
      return await searchAlbum(query, page);
    } else if (type === "artist") {
      return await searchSinger(query, page);
    }
    return {
      data: [],
      isEnd: true
    };
  },
  getMediaSource,
  getAlbumInfo,
  getArtistWorks,
  getLyric: getLyric2,
  getTopLists,
  getTopListDetail,
  getMusicSheetInfo
};
