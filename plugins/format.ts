import { isVip } from "./publicMethod";

// 优先使用调用方传入的 artistNames，否则由 singerList 拼接
function getArtistNames(it: any) {
  return (
    it.artistNames ||
    (it.singerList || []).map((t: any) => t.name).join("/")
  );
}

export function formatAlbumInfoItem(it: any) {
  return {
    id: it.contentId,
    title: it.songName,
    artist: getArtistNames(it),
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
    artist: getArtistNames(it),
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
