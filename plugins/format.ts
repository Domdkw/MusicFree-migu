import { isVip } from "./publicMethod";

export function formatAlbumInfoItem(it: any) {
  return {
    id: it.contentId,
    title: it.songName,
    artist: it.artistNames,
    album: it.album,
    duration: it.duration,
    artwork: 'https://d.musicapp.migu.cn' + it.img2,
    albumId: it.albumId,
    lrc: it.lrcUrl,
    //vip
    isVip: isVip(it),
    // new
    singerList: it.singerList,
    resourceType: String(it.resourceType),
    copyrightId: it.copyrightId,
  };
}
export function formatMusicItem(it: any) {
  return {
    id: it.contentId,
    title: it.songName,
    artist: it.artistNames,
    album: it.album,
    duration: it.duration,
    artwork: 'https://d.musicapp.migu.cn' + it.img2,
    albumId: it.albumId,
    lrc: it.lrcUrl,
    //vip
    audioFormats: it.audioFormats,
    isVip: isVip(it),
    // new
    singerList: it.singerList,
    resourceType: String(it.resourceType),
    copyrightId: it.copyrightId,
    playNumDesc: it.playNumDesc,
  };
}

export function formatSingerItem(it: any) {
  return {
    id: it.singerId,
    name: it.singer,
    fans: it.followNums,
    description: it.summary,//it.detail
    avatar: it.imgs[0].img,
    worksNum: it.songNum,
    //new
    resourceType: it.resourceType,
  };
}

export function formatAlbumItem(it: any) {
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
