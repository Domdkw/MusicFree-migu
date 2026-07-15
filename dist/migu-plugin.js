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

// plugins/index.js
var import_axios = __toESM(require("axios"));
async function searchMusic(query, page) {
  const res = (await import_axios.default.get(`http://app.c.nf.migu.cn/bmw/search/song/v1.0?pageNo=${page}&text=${query}`)).data;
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
  const res = (await import_axios.default.get(`http://app.c.nf.migu.cn/bmw/search/album/v1.0?pageNo=${page}&text=${query}`)).data;
  const data = res.data;
  const hasNext = data.hasNext;
  const items = data.items;
  const list = items.map(function(it) {
    const item = it.album;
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
  const res = (await import_axios.default.get(`http://app.c.nf.migu.cn/bmw/search/singer/v1.0?pageNo=${page}&text=${query}`)).data;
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
  async function getUrlV1(contentId, copyrightId, resourceType = "2") {
    return (await import_axios.default.get(
      `https://app.c.nf.migu.cn/MIGUM3.0/strategy/pc/listen/v1.0?contentId=${contentId}&copyrightId=${copyrightId}&resourceType=${resourceType}&toneFlag=PQ`,
      {
        headers: {
          "Channel": "014X031"
        }
      }
    )).data;
  }
  ;
  const res = await getUrlV1(musicItem.id, musicItem.copyrightId || "");
  const data = (res == null ? void 0 : res.data) || {};
  return { url: (data == null ? void 0 : data.url) || "" };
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
      data: [],
      isEnd: true
    };
  },
  getMediaSource
};
