import axios from "axios";
import { getComment as miguComment } from '../modules/comment';
import { searchPlaylist as miguSearchPlaylist } from '../modules/search_playlist';
import { getLyric as miguLyric } from '../modules/lyric';
import { matchPlaylist as miguMatchPlaylist } from "../modules/playlist_match";
import { getUrlH5V24 } from "../modules/url_h5v2.4";
import { getRankIndex as miguRankIndex } from "../modules/rank_index";
import { getRankInfo as miguRankDetail } from "../modules/rank_info";
import { getPlaylistSong as miguMusicSheet } from "../modules/playlist_song";
import { searchLrc as miguSearchLrc } from "../modules/search_lrc";
import { getSquareTag as miguSheetTags } from "../modules/playlist_square_tag";
import { getSquareListByTag } from "../modules/playlist_square_listByTag";
import { getResourceInfo } from "../modules/resourceinfo";
import { getSingerAlbum as miguSingerAlbum } from "../modules/singer_album";
import { getDAlbumSong as miguDalbumSong } from "../modules/dalbum_song";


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
    resourceType: String(it.resourceType),
    mvId: it.mvId,
    ringToneId: it.ringToneId,
    ringCopyrightId: it.ringCopyrightId,
    copyrightId: it.copyrightId,
    playNumDesc: it.playNumDesc,
  };
}
async function searchPlaylist(query: string, page: number) {
    const res = await miguSearchPlaylist(query, page);
    const list = res.data.items.map(function(it: any) {
        const item = it.musicList;
        return {
            id: item.musicListId,
            artist: item.ownerName,
            title: item.title,
            artwork: item.originalImgUrl,
        }
    });
    return {data: list, isEnd: !res.data.hasNext};
}
async function searchLrc(query: string, page: number) {
    const res = await miguSearchLrc(query, page);
    const list = res.data.items.map(function(it: any) {
        const item = it.song;
        const artistNameList = item.singerList.map(function(t: any) {return t.name;});
        item.artistNames = artistNameList.join("/");
        return formatMusicItem(item);
    });
    return {data: list, isEnd: !res.data.hasNext};
}
// 搜索专辑
async function searchAlbum(query: string, page: number) {
    const res = (await axios.get(`http://app.c.nf.migu.cn/bmw/search/album/v1.0?pageNo=${page}&text=${query}`)).data;

    const data = res.data;
    const hasNext = data.hasNext;
    const items = data.items;
    const list = items
        .map(function(i: any) {
            const type = Object.keys(i)[0];
            if (type === 'album') {
                const item = i.album;
                return formatAlbumItem(item);
            }else if (type === 'dalbum') {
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
    resourceType: String(it.resourceType),// 2003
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
async function getAlbumSong(albumItem: any, page: number) {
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
    resourceType: String(it.resourceType),
    copyrightId: it.copyrightId,
  };
}

async function getSingerSong(artistItem: any, page: number) {
  const res = (await axios.get(`http://app.c.nf.migu.cn/bmw/singer/song/v1.0?pageNo=${page || 1}&singerId=${artistItem.id}&type=1`)).data;
  //检测ZJ-Singer-Song-Scroll
  let songList = res?.data?.contents?.[0]?.contents || [];
  for(let part of res?.data?.contents) {
    if(part?.view === 'ZJ-Singer-Song-Scroll') {
      songList = part.contents;
      break;
    }
  }
  if(!songList) {
    return {isEnd: true, musicList: []};
  }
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

async function getSingerAlbum(artistItem: any, page: number) {
  const res = await miguSingerAlbum(artistItem.id, page || 1);
  const contents = res?.data?.contents || [];
  if (contents.length === 0) {
    return {isEnd: true, data: []};
  }
  return {
    isEnd: !res?.data.header?.hasNext,
    data: contents.map(function(it: any) {
      return {
        id: it.resId,
        title: it.txt,
        artist: it.txt2,
        artwork: it.img,
        // new
        resourceType: String(it.resType === '1' ? '5' : '2003'),
      };
    })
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

async function getRecommendSheetTags() {
  const res = await miguSheetTags(true);
  const pinned = res.data.contentItemList.map(function(it: any) {
    return {title: it.tagName, id: it.tagId};
  });
  const moreTag = res.data.moreTag.map(function(it: any) {
    const title = it.title;
    const data = it.tagList.map(function(t: any) {
      return {title: t.tagName, id: t.tagId};
    });
    return {title, data};
  });
  return {pinned, data:moreTag}
}

async function getRecommendSheetsByTag(tagItem: any, page: number) {
    let defaultTagId
    if (!tagItem.id) {
        const tags = await miguSheetTags(false);
        defaultTagId = tags?.data.contentItemList[0].tagId;
    }

    const res = await getSquareListByTag(tagItem.id || defaultTagId, page || 1);
    console.log(res);
    if (!res) {
        return {isEnd: true,musicList: []};
    }
    return {
      isEnd: !res.data.hasNext,
      data: res.data.contentItemList.map(function(it: any) {
        it.playDesc = it.playNum;
        if(it.playDesc.includes('万')) {
          it.playNum = Number(it.playDesc.split('万')[0]) * 10000;
        }else if(it.playDesc.includes('千')){
          it.playNum = Number(it.playDesc.split('千')[0]) * 1000;
        }else{
          it.playNum = Number(it.playDesc);
        }
        return {
            id: it.playlistId,
            title: it.title,
            artwork: it.imageUrl,
            playCount: it.playNum,
        };
    }) || []};
}

async function importMusicSheet(urlLike: string) {
    if (!urlLike.startsWith("http://") && !urlLike.startsWith("https://")) {
        return [];
    }
    const res = await miguMatchPlaylist(urlLike);
    if (res.data.successCount === 0) {
        return [];
    }
    const contents = res.data.haveCopyrightSongs.map(function(it: any) {
        return it.contentId;
    }).join(',') || '';
    //console.log(contents);
    if (!contents) {
        return [];
    }
    const resinfo = await getResourceInfo(contents);
    if (!resinfo.data) {
        return [];
    }
    return resinfo.data.map(function(it: any) {
        it.artistNames = it.singerList.map(function(t: any) {
            return t.name;
        }).join("/");
        return formatMusicItem(it);
    });
}

async function getMusicComments(musicItem: any) {
  const res = await miguComment(musicItem.id, 2, 50);
  if (!res.data.hotComments) {
    return {isEnd: true, data: []};
  }
  function formatCommentItem(it: any) {
    return {
      id: it.commentId,
      nickName: it.user.nickName,
      avatar: it.user.middleIcon,
      comment: it.commentInfo,
      like: it.opNumItem.thumbNum,
      replies: it?.replyComments?.map(function(t: any) {
        return {
          id: t.replyId,
          nickName: t.user.nickName,
          avatar: t.user.middleIcon,
          comment: t.replyInfo,
          like: t.haveThumb,
        }
      }) || []
    }
  }
  return {
    isEnd: true,
    data: res.data.hotComments?.map(formatCommentItem).concat(res?.data?.comments?.map(formatCommentItem)) || []
  };
}

async function getDalbumSong(dalbumItem: any, page: number) {
  const res = await miguDalbumSong(dalbumItem.id);
  return {
    isEnd: true,
    musicList: res?.data?.songList.map(function(it: any) {
        it.artistNames = it.singerList.map(function(t: any) {
            return t.name;
        }).join("/");
          return formatMusicItem(it);
    }) || []
  }
}



///*
module.exports = {
  platform: "咪咕",
  version: "0.2.3",
  author: 'Domdkw',
  primaryKey: ["id", "singerId", "albumId", "copyrightId", "resourceType", "toneFlag", 'totalCount'],
  cacheControl: "cache",
  srcUrl: 'https://gitee.com/Domdkw/MusicFree-migu/raw/master/dist/migu-plugin.js',
  supportedSearchType: ["music", "album", "sheet", "artist", "lyric"],
  hints: {
    // 导入歌单浮层上的提示
    importMusicSheet: [
      "若只导入了部分歌曲，代表咪咕音乐没有此歌曲的版权，无法播放。其他问题请咨询560952574",
    ]
  },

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
    if (albumItem.resourceType === '2003') {
      return await getAlbumSong(albumItem, page);
    }else if (albumItem.resourceType === '5') {
      return await getDalbumSong(albumItem, page);
    }
  },
  async getArtistWorks(artistItem: any, page: number, type: string){
    if (type === "music") {
      return await getSingerSong(artistItem, page);
    } else if (type === "album") {
      return await getSingerAlbum(artistItem, page);
    }else{
      return {isEnd: true, data: []};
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
};
//*/
//console.log(await getDalbumSong({id: '600927015009001083'}, 1))
