import {
    searchPlaylist as miguSearchPlaylist,
    getUrlH5V24,
    getUrlV1,
    getRankIndex as miguRankIndex,
    getRankInfo as miguRankDetail,
    getPlaylistSong as miguMusicSheet,
    searchLrc as miguSearchLrc,
    getSquareTag as miguSheetTags,
    getSquareListByTag,
    getSingerAlbum as miguSingerAlbum,
    getDAlbumSong as miguDalbumSong,
    getAlbumSong as miguAlbumSong,
    getSingerSong as miguSingerSong,
    searchSinger as miguSearchSinger,
    searchAlbum as miguSearchAlbum,
    searchSong as miguSearchMusic,
} from "migu-api-enhanced";
import { changeQuality } from "migu-api-enhanced/utils";
import { importMusicSheet } from "./playlist";
import { urlCache } from "./urlCache";
//import { getLyric as miguLyric } from "../modules/lyric";

import {
    formatAlbumInfoItem,
    formatMusicItem,
    formatSingerItem,
    formatAlbumItem,
} from "./format";
import {
    getMusicComments,
    getLyric,
    ftom,
    mtof,
    formatSize,
} from "./publicMethod";

// 搜索音乐
async function searchMusic(query: string, page: number) {
    const res = await miguSearchMusic(query, page);

    const data = res.data;
    const hasNext = data.hasNext;
    const items = data.items;
    const list = items.map(function (it: any) {
        const item = it.song;
        item.artistNames = item.singerList.map((t: any) => t.name).join("/");
        return formatMusicItem(item);
    });
    return { data: list, isEnd: !hasNext };
}
async function searchPlaylist(query: string, page: number) {
    const res = await miguSearchPlaylist(query, page);
    const list = res.data.items.map(function (it: any) {
        const item = it.musicList;
        return {
            id: item.musicListId,
            artist: item.ownerName,
            title: item.title,
            artwork: item.originalImgUrl,
        };
    });
    return { data: list, isEnd: !res.data.hasNext };
}
async function searchLrc(query: string, page: number) {
    const res = await miguSearchLrc(query, page);
    const list = res.data.items.map(function (it: any) {
        const item = it.song;
        const artistNameList = item.singerList.map(function (t: any) {
            return t.name;
        });
        item.artistNames = artistNameList.join("/");
        return formatMusicItem(item);
    });
    return { data: list, isEnd: !res.data.hasNext };
}
// 搜索专辑
async function searchAlbum(query: string, page: number) {
    const res = await miguSearchAlbum(query, page);

    const data = res.data;
    const hasNext = data.hasNext;
    const items = data.items;
    const list = items.map(function (i: any) {
        const type = Object.keys(i)[0];
        if (type === "album") {
            const item = i.album;
            return formatAlbumItem(item);
        } else if (type === "dalbum") {
            const item = i.dalbum;
            return {
                id: item.contentId,
                title: item.title,
                artist: item.singer,
                artistId: item.singerId,
                artwork: item.imgItems[0].img,
                date: item.publishDate,
                // new
                resourceType: String(item.resourceType), // need 5
                totalCount: item.totalCount,
            };
        }
    });
    return { data: list, isEnd: !hasNext };
}
// 搜索作者
async function searchSinger(query: string, page: number) {
    const res = await miguSearchSinger(query, page);

    const data = res.data;
    const hasNext = data.hasNext;
    const items = data.items;
    const list = items.map(function (it: any) {
        const item = it.singer;
        return formatSingerItem(item);
    });
    return { data: list, isEnd: !hasNext };
}

async function getMediaSource(musicItem: any, quality: string) {
    //const mgQuality = ftom[quality] || 'PQ';

    let url = "";
    if (musicItem.isVip) {
        const res = await getUrlH5V24(
            musicItem.id,
            musicItem.copyrightId || "",
            "PQ",
        );
        url = res.data?.url || "";
    } else {
        const res = await getUrlV1(
            musicItem.id,
            musicItem.copyrightId || "",
            "PQ",
        );
        url = res?.data?.url || "";
    }
    if (!url) return {};
    urlCache.add(musicItem.id, url);
    url = changeQuality(url, ftom[quality as keyof typeof ftom] || "PQ", 'PQ');
    return { url };
}

function getMusicInfo(musicItem: any) {
    const url = urlCache.get(musicItem.id);
    if (!url) {
        return {};
    }
    return {
        qualities: (function (formats: string[]) {
            const audioFormats: string[][] =
                formats
                    .filter((f: any) =>
                        ["PQ", "LQ", "HQ", "SQ"].includes(f.formatType),
                    )
                    .map((f: any) => [
                        f.formatType as string,
                        f.asize as string,
                    ]) || [];

            if (audioFormats.length === 0) return {};

            const qlist: Record<string, any> = {};
            for (const format of audioFormats) {
                const [mgQ, size] = format;
                const mfQ = mtof[mgQ] || "";
                //if(mfQ) {
                qlist[mfQ] = {
                    url: changeQuality(url, mgQ || "PQ", "PQ"),
                    size: formatSize(size),
                };
                //}
            }
            return qlist;
        })(musicItem.audioFormats),
    };
}

//info
async function getAlbumSong(albumItem: any, page: number) {
    const res = await miguAlbumSong(albumItem.id, page || 1);
    const songList = res?.data?.songList || [];
    const list = songList.map(function (it: any) {
        const item = it;
        item.artistNames = item.singerList
            .map(function (t: any) {
                return t.name;
            })
            .join("/");
        return formatAlbumInfoItem(item);
    });
    return {
        isEnd: page * 50 >= res?.data?.totalCount || 0, // 专辑歌曲通常一次性返回
        musicList: list,
    };
}

async function getSingerSong(artistItem: any, page: number) {
    const res = await miguSingerSong(artistItem.id, page || 1);
    //检测ZJ-Singer-Song-Scroll
    let songList = res?.data?.contents?.[0]?.contents || [];
    for (let part of res?.data?.contents) {
        if (part?.view === "ZJ-Singer-Song-Scroll") {
            songList = part.contents;
            break;
        }
    }
    if (!songList) {
        return { isEnd: true, musicList: [] };
    }
    const list = songList.map(function (it: any) {
        const songItem = it.songItem;
        songItem.artistNames = songItem.singerList
            .map(function (t: any) {
                return t.name;
            })
            .join("/");
        return formatMusicItem(songItem);
    });
    return {
        isEnd: list.length < 20, // 假设每页20条
        data: list,
    };
}

async function getSingerAlbum(artistItem: any, page: number) {
    const res = await miguSingerAlbum(artistItem.id, page || 1);
    const contents = res?.data?.contents || [];
    if (contents.length === 0) {
        return { isEnd: true, data: [] };
    }
    return {
        isEnd: !res?.data.header?.hasNext,
        data: contents.map(function (it: any) {
            return {
                id: it.resId,
                title: it.txt,
                artist: it.txt2,
                artwork: it.img,
                // new
                resourceType: String(it.resType === "1" ? "5" : "2003"),
            };
        }),
    };
}

async function getMusicSheetInfo(musicSheetItem: any, page: number) {
    const res = await miguMusicSheet(musicSheetItem.id, page || 1);
    if (res) {
        return {
            isEnd: res?.data.totalCount - 50 * page <= 0,
            musicList:
                res?.data.songList.map(function (it: any) {
                    it.artistNames = it.singerList
                        .map(function (t: any) {
                            return t.name;
                        })
                        .join("/");
                    return formatMusicItem(it);
                }) || [],
        };
    }
}

async function getTopLists() {
    const res = await miguRankIndex();
    return res.data.contents.map(function (it: any) {
        const title = it.style;
        const data = it.contents.map(function (t: any) {
            return { title: t.rankName, id: t.rankId, coverImg: t.imageUrl };
        });
        return { title, data };
    });
}
async function getTopListDetail(topListItem: any) {
    const res = await miguRankDetail(topListItem.id, topListItem.page);
    if (!res?.data?.contents) {
        return { isEnd: true, musicList: [] };
    }
    return {
        isEnd: !res.data.hasNextPage,
        musicList:
            res.data.contents.map(function (it: any) {
                const song = JSON.parse(it.songData);
                song.artistNames = song.singerList
                    .map((t: any) => t.name)
                    .join("/");
                song.img3 = song.img3.replace("https://d.musicapp.migu.cn", "");
                return formatMusicItem(song);
            }) || [],
    };
}

async function getRecommendSheetTags() {
    const res = await miguSheetTags(true);
    const pinned = res.data.contentItemList.map(function (it: any) {
        return { title: it.tagName, id: it.tagId };
    });
    const moreTag = res.data.moreTag.map(function (it: any) {
        const title = it.title;
        const data = it.tagList.map(function (t: any) {
            return { title: t.tagName, id: t.tagId };
        });
        return { title, data };
    });
    return { pinned, data: moreTag };
}

async function getRecommendSheetsByTag(tagItem: any, page: number) {
    let defaultTagId:string;
    if (!tagItem.id) {
        const tags = await miguSheetTags(false);
        defaultTagId = tags?.data.contentItemList[0].tagId;
    }

    const res = await getSquareListByTag(tagItem.id || defaultTagId, page || 1);
    console.log(res);
    if (!res) {
        return { isEnd: true, musicList: [] };
    }
    return {
        isEnd: !res.data.hasNext,
        data:
            res.data.contentItemList.map(function (it: any) {
                it.playDesc = it.playNum;
                if (it.playDesc.includes("万")) {
                    it.playNum = Number(it.playDesc.split("万")[0]) * 10000;
                } else if (it.playDesc.includes("千")) {
                    it.playNum = Number(it.playDesc.split("千")[0]) * 1000;
                } else {
                    it.playNum = Number(it.playDesc);
                }
                return {
                    id: it.playlistId,
                    title: it.title,
                    artwork: it.imageUrl,
                    playCount: it.playNum,
                };
            }) || [],
    };
}

async function getDalbumSong(dalbumItem: any, page: number) {
    const res = await miguDalbumSong(dalbumItem.id);
    return {
        isEnd: true,
        musicList:
            res?.data?.songList.map(function (it: any) {
                it.artistNames = it.singerList
                    .map(function (t: any) {
                        return t.name;
                    })
                    .join("/");
                return formatMusicItem(it);
            }) || [],
    };
}
///*
module.exports = {
    platform: "咪咕音乐",
    version: "0.3.0",
    author: "Domdkw",
    primaryKey: [
        "id",
        "isVip",
        "audioFormats",
        "singerId",
        "albumId",
        "copyrightId",
        "resourceType",
        "toneFlag",
        "totalCount",
    ],
    cacheControl: "cache",
    srcUrl: "https://raw.giteeusercontent.com/Domdkw/MusicFree-migu/raw/master/dist/migu-plugin.js",
    supportedSearchType: ["music", "album", "sheet", "artist", "lyric"],
    hints: {
        // 导入歌单浮层上的提示
        importMusicSheet: [
            "咪咕账号导入我喜欢歌单，需在用户变量配置用户名和密码，然后此处输入`login`即可",
            "若只导入了部分歌曲，代表咪咕音乐没有此歌曲的版权，无法播放。其他问题请咨询560952574",
        ],
    },
    userVariables: [
        {
            key: "username",
            name: "用户名",
            hint: "咪咕账号用户名",
        },
        {
            key: "password",
            name: "密码",
            hint: "咪咕账号密码",
        },
    ],

    async search(query: string, page: number, type: string) {
        query = encodeURIComponent(query);
        if (type === "music") {
            return await searchMusic(query, page);
        } else if (type === "album") {
            return await searchAlbum(query, page);
        } else if (type === "artist") {
            return await searchSinger(query, page);
        } else if (type === "sheet") {
            return await searchPlaylist(query, page);
        } else if (type === "lyric") {
            return await searchLrc(query, page);
        }

        return {
            data: [],
            isEnd: true,
        };
    },
    getMediaSource,
    async getAlbumInfo(albumItem: any, page: number) {
        if (albumItem.resourceType === "2003") {
            return await getAlbumSong(albumItem, page);
        } else if (albumItem.resourceType === "5") {
            return await getDalbumSong(albumItem, page);
        }
    },
    async getArtistWorks(artistItem: any, page: number, type: string) {
        if (type === "music") {
            return await getSingerSong(artistItem, page);
        } else if (type === "album") {
            return await getSingerAlbum(artistItem, page);
        } else {
            return { isEnd: true, data: [] };
        }
    },
    getLyric,
    getTopLists,
    getTopListDetail,
    getMusicSheetInfo,
    getRecommendSheetTags,
    getRecommendSheetsByTag,
    importMusicSheet,
    getMusicComments,
    getMusicInfo,
};
//*/
//console.log((await getMusicInfo(JSON.parse('{"id":"600902000006889366","title":"晴天","artist":"周杰伦","album":"叶惠美","duration":270,"artwork":"https://d.musicapp.migu.cn/data/oss/resource/00/4t/9y/679feb591df148ddbc1e98110cd108de.webp","albumId":"8592","lrc":"https://d.musicapp.migu.cn/data/oss/resource/00/5b/o7/70896c574ad040789a981d164fe24ff9","audioFormats":[{"resourceType":"2","formatType":"PQ","showTags":["vip"],"isize":"4317311","asize":"4317311","iformat":"020007","aformat":"020007"},{"resourceType":"2","formatType":"HQ","showTags":["vip"],"isize":"10792962","asize":"10792962","iformat":"020010","aformat":"020010"},{"resourceType":"E","formatType":"SQ","showTags":["vip"],"isize":"31931278","asize":"31529675","iformat":"011003","aformat":"011002"},{"resourceType":"2","formatType":"Z3D","showTags":["vip"],"isize":"11603556","asize":"71380604","iformat":"020025","aformat":"020024"}],"isVip":true,"singerList":[{"id":"112","name":"周杰伦","img":"https://d.musicapp.migu.cn/data/oss/resource/00/5l/4k/180c79991fbb4dfb8e664adc2befc0b4.webp","nameSpelling":"zhoujielun"}],"resourceType":"2","copyrightId":"60054701923","playNumDesc":"7.0亿"}'))))
