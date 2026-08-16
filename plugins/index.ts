import axios from "axios";
import { getComment as miguComment } from '../modules/comment';
import { getRecommendPlaylist as miguRecommendPlaylist } from '../modules/recommend_playlist';
import { getLyric as miguLyric } from '../modules/lyric';
import { matchPlaylist as miguMatchPlaylist } from "../modules/playlist_match";
import { getUrlH5V24 } from "../modules/url_h5v2.4";
import { getRankIndex as miguRankIndex } from "../modules/rank_index";
import { getRankInfo as miguRankDetail } from "../modules/rank_info";
import { getPlaylistSong as miguMusicSheet } from "../modules/playlist_song";


const pageSize = 20;

// 搜索音乐
async function searchMusic(query: string, page: number) {
    const res = (await axios.get(`http://app.c.nf.migu.cn/bmw/search/song/v1.0?pageNo=${page}&text=${query}`)).data;

    const data = res.data;
    const hasNext = data.hasNext;
    const items = data.items;
    const list = items.map(function(it: any) {
        const item = it.song;
        const artistNameList = item.singerList.map(function(t: any) {
            return t.name;
        });
        item.artistNames = artistNameList.join("/");
        return formatMusicItem(item);
    });
    return {data: list, isEnd: !hasNext};
}
function formatMusicItem(it: any) {
  return {
    id: it.contentId,
    title: it.songName,
    artist: it.artistNames,
    album: it.album,
    duration: it.duration,
    artwork: 'https://d.musicapp.migu.cn' + it.img3,
    albumId: it.albumId,
    lrc: it.lrcUrl,
    // new
    singerList: it.singerList,
    resourceType: it.resourceType,
    mvId: it.mvId,
    ringToneId: it.ringToneId,
    ringCopyrightId: it.ringCopyrightId,
    copyrightId: it.copyrightId,
    playNumDesc: it.playNumDesc,
  };
}

// 搜索专辑
async function searchAlbum(query: string, page: number) {
    const res = (await axios.get(`http://app.c.nf.migu.cn/bmw/search/album/v1.0?pageNo=${page}&text=${query}`)).data;

    const data = res.data;
    const hasNext = data.hasNext;
    const items = data.items;
    const list = items
        .filter(function(i: any) {
            // 过滤 dalbum
            return i.album !== undefined;
        })
        .map(function(i: any) {
            const item = i.album;
            return formatAlbumItem(item);
        });
    return {data: list, isEnd: !hasNext};
}
function formatAlbumItem(it: any) {
  return {
    id: it.albumId,
    title: it.title,
    artist: it.singer,
    artistId: it.singerId,
    artwork: it.imgItems[0].img,
    date: it.publishDate,
    // new
    resourceType: it.resourceType,
    totalCount: it.totalCount,
  };
}

// 搜索作者
async function searchSinger(query: string, page: number) {
    const res = (await axios.get(`http://app.c.nf.migu.cn/bmw/search/singer/v2.0?pageNo=${page}&text=${query}`)).data;

    const data = res.data;
    const hasNext = data.hasNext;
    const items = data.items;
    const list = items.map(function(it: any) {
        const item = it.singer;
        return formatSingerItem(item);
    });
    return {data: list, isEnd: !hasNext};
}
function formatSingerItem(it: any) {
  return {
    id: it.singerId,
    name: it.singer,
    fans: it.followNums,
    description: it.summary,//it.detail
    avatar: it.imgs[0].img,
    worksNum: it.songNum,
    //new
    mvNum: it.mvNum,
    albumNum: it.albumNum,
    vrbtNum: it.vrbtNum,
    latestContentId: it.latestContentId,
    columnId: it.columnId,
    videoUserId: it.videoUserId,
    resourceType: it.resourceType,
  };
}

async function getMediaSource(musicItem: any, quality: string) {
  let mgQuality = '';
  switch (quality) {
    case 'standard': 
    case 'low': 
      mgQuality = 'PQ';
      break;
    case 'high': 
      mgQuality = 'HQ';
      break;
    case 'super': 
      mgQuality = 'SQ';
      break;
    default:
      mgQuality = 'PQ';
      break;
  }

    const res = await getUrlH5V24(musicItem.id, musicItem.copyrightId || '', mgQuality);
    const data = res?.data || {};
    return {url: data?.url || ""};
}

//info
async function getAlbumInfo(albumItem: any, page: number) {
  const res = (await axios.get(`http://app.c.nf.migu.cn/MIGUM3.0/resource/album/song/v2.0?albumId=${albumItem.id}&pageNo=${page || 1}`)).data;
  const songList = res?.data?.songList || [];
  const list = songList.map(function(it: any) {
    const item = it;
    item.artistNames = item.singerList.map(function(t: any) {
        return t.name;
    }).join("/");
    return formatAlbumInfoItem(item);
  });
  return {
    isEnd: true, // 专辑歌曲通常一次性返回
    musicList: list
  };
}
function formatAlbumInfoItem(it: any) {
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
    copyrightId: it.copyrightId,
  };
}

async function getArtistWorks(artistItem: any, page: number, type: number) {
  const res = (await axios.get(`http://app.c.nf.migu.cn/bmw/singer/song/v1.0?pageNo=${page || 1}&singerId=${artistItem.id}&type=1`)).data;
  const songList = res?.data?.contents?.[0]?.contents || [];
  const list = songList.map(function(it: any) {
    const songItem = it.songItem;
    songItem.artistNames = songItem.singerList.map(function(t: any) {
        return t.name;
    }).join("/");
    return formatMusicItem(songItem);
  });
  return {
    isEnd: list.length < 20, // 假设每页20条
    data: list
  };
}

async function getMusicSheetInfo(musicSheetItem: any, page: number) {
  const res = await miguMusicSheet(musicSheetItem.id, page || 1);
  if (res) {
    return {
      isEnd: (res?.data.totalCount - 50*page) <= 0,
      musicList: res?.data.songList.map(function(it: any) {
        return formatMusicItem(it);
      }) || []
    };
  }
}

async function getLyric(musicItem: any) {
  const res = await miguLyric(musicItem.id);
  if (res.success) {
    return {
      rawLrc: res?.lrc || ''
    };
  }
}
async function getTopLists() {
  const res = await miguRankIndex();
  return res.data.contents.map(function(it: any) {
    const title = it.style;
    const data = it.contents.map(function(t: any) {
      return {title: t.rankName, id: t.rankId, coverImg: t.imageUrl};
    });
    return {title, data};
  });
}
async function getTopListDetail(topListItem: any) {
  const res = await miguRankDetail(topListItem.id, topListItem.page);
  if (!res) {
    return {isEnd: true,musicList: []};
  }
  return {
    isEnd: !res.data.hasNextPage,
    musicList: res.data.contents.map(function(it: any) {
      const song = JSON.parse(it.songData);
      song.artistNames = song.singerList.map(function(t: any) {
        return t.name;
      }).join("/");
      song.img3 = song.img3.replace('https://d.musicapp.migu.cn', '');
      return formatMusicItem(song);
    }) || []
  }
}


///*
module.exports = {
  platform: "Migu",
  version: "0.1.1",
  author: 'Domdkw',
  primaryKey: ["id", "singerId", "albumId", "copyrightId", "resourceType", "toneFlag", 'totalCount'],
  cacheControl: "cache",
  srcUrl: 'https://gitee.com/Domdkw/MusicFree-migu/raw/master/dist/migu-plugin.js',

  async search(query: string, page: number, type: string) {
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
      isEnd: true,
    };
  },
  getMediaSource,
  getAlbumInfo,
  getArtistWorks,
  getLyric,
  getTopLists,
  getTopListDetail,
  getMusicSheetInfo,
};
//*/
//console.log(await getTopListDetail({id: '27186466', page: 1}))
