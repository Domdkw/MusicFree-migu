export function formatAlbumInfoItem(it: any) {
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
export function formatMusicItem(it: any) {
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
