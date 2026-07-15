"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("./package/dist/index.js");
const migu = (0, index_js_1.createClient)();
const pageSize = 20;
async function searchMusic(query, page) {
    const res = await searchSong(query, page);
    if (!res.success)
        return { list: [], isEnd: true, };
    const data = res.data;
    const hasNext = data.hasNext;
    if (!hasNext)
        return { list: [], isEnd: true, };
    const items = data.items;
    const list = items.map(function (it) {
        const item = it.song;
        const artistNameList = item.singerList.map(function (t) {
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
        singerList: it.singerList,
        resourceType: it.resourceType,
        mvId: it.mvId,
        ringToneId: it.ringToneId,
        ringCopyrightId: it.ringCopyrightId,
        copyrightId: it.copyrightId,
        playNumDesc: it.playNumDesc,
    };
}
async function searchAlbum(query, page) {
    const res = await searchAlbum(query, page, pageSize);
    if (!res.success)
        return { list: [], isEnd: true, };
    const data = res.data;
    const hasNext = data.hasNext;
    if (!hasNext)
        return { list: [], isEnd: true, };
    const items = data.items;
    const list = items.map(function (it) {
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
        resourceType: it.resourceType,
        totalCount: it.totalCount,
    };
}
async function searchSinger(query, page) {
    const res = await searchSinger(query, page);
    if (!res.success)
        return { list: [], isEnd: true, };
    const data = res.data;
    const hasNext = data.hasNext;
    if (!hasNext)
        return { list: [], isEnd: true, };
    const items = data.items;
    const list = items.map(function (it) {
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
        avatar: it.imgItems[0].img,
        worksNum: it.songNum,
        mvNum: it.mvNum,
        albumNum: it.albumNum,
        vrbtNum: it.vrbtNum,
        latestContentId: it.latestContentId,
        columnId: it.columnId,
        videoUserId: it.videoUserId,
        resourceType: it.resourceType,
    };
}
async function getMediaSource(musicItem, quality) {
    const res = await getUrlH5V24(musicItem.contentId, musicItem.copyrightId || '');
    if (!res.success)
        return null;
    const data = res.data;
    return data.url || "";
}
module.exports = {
    platform: "Migu",
    version: "0.0.1",
    author: 'Domdkw',
    primaryKey: ["id", "singerId", "albumId", "copyrightId"],
    srcUrl: "https://gitee.com/Domdkw/MusicFree-migu/raw/v0.1/dist/migu/index.js",
    cacheControl: "cache",
    async search(query, page, type) {
        if (type === "music") {
            return await searchMusic(query, page);
        }
        else if (type === "album") {
            return await searchAlbum(query, page);
        }
        else if (type === "artist") {
            return await searchSinger(query, page);
        }
        return {
            list: [],
            isEnd: true,
        };
    },
    getMediaSource,
};
