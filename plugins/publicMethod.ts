export const qualityMapping = [
    ['standard', 'PQ'],
    //['low', 'PQ'],
    ['high', 'HQ'],
    ['super', 'SQ'],
];
export const mtof = Object.fromEntries(qualityMapping.map(([key, value]) => [value, key]));
export const ftom = Object.fromEntries(qualityMapping);


import { 
  getComment as miguComment,
  getLyric as miguLyric,
  getRankInfo as miguRankDetail,
  getAlbumSong as listenbookSheet,
} from 'migu-api-enhanced';

export async function getMusicComments(musicItem: any) {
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

export async function getLyric(musicItem: any) {
  const res = await miguLyric(musicItem.id, 'lrc,trc');
  if (res.success) {
    return {
      rawLrc: res?.lrc || '',
      translation: res?.trc || undefined
    };
  }
}

export function isVip(it: any) {
    return it?.showTags?.includes('vip');
}

export function formatSize(size: string) {
    const num = Math.round(Number(size)/100000);
    return `${num/10}MB`;
}