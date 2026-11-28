export const qualityMapping = [
  ["standard", "PQ"],
  //['low', 'PQ'],
  ["high", "HQ"],
  ["super", "SQ"],
];
export const mtof = Object.fromEntries(
  qualityMapping.map(([key, value]) => [value, key]),
);
export const ftom = Object.fromEntries(qualityMapping);

import { formatAlbumInfoItem } from "./format";
import {
  getComment as miguComment,
  getLyric as miguLyric,
  getAlbumSong as miguAlbumSong,
} from "migu-api-enhanced";

export async function getMusicComments(musicItem: any) {
  const res = await miguComment(musicItem.id, 2, 50);
  if (!res.data.hotComments) {
    return { isEnd: true, data: [] };
  }
  function formatCommentItem(it: any) {
    return {
      id: it.commentId,
      nickName: it.user.nickName,
      avatar: it.user.middleIcon,
      comment: it.commentInfo,
      like: it.opNumItem.thumbNum,
      replies:
        it?.replyComments?.map(function (t: any) {
          return {
            id: t.replyId,
            nickName: t.user.nickName,
            avatar: t.user.middleIcon,
            comment: t.replyInfo,
            like: t.haveThumb,
          };
        }) || [],
    };
  }
  return {
    isEnd: true,
    data:
      (res?.data?.hotComments || [])
        ?.map(formatCommentItem)
        .concat((res?.data?.comments || []).map(formatCommentItem)),
  };
}

//info
export async function getAlbumSong(albumItem: any, page: number) {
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
    isEnd: page * 50 >= res?.data?.totalCount,
    musicList: list,
  };
}

export async function getLyric(musicItem: any) {
  const res = await miguLyric(musicItem.id, "lrc,trc");
  if (res.success) {
    return {
      rawLrc: res?.lrc || "",
      translation: res?.trc || undefined,
    };
  }
}

export function isVip(it: any) {
  return it?.showTags?.includes("vip");
}

export function formatSize(size: string) {
  const num = Math.round(Number(size) / 100000);
  return `${num / 10}MB`;
}
