import { formatAlbumInfoItem, formatMusicItem } from "./format";
import {
    getComment as miguComment,
    getLyric as miguLyric,
    getAlbumSong as miguAlbumSong,
    getSongInfoByContentIds,
    getAlbumInfo as miguAlbumInfo,
    getDAlbumInfo,
    getDAlbumSong
} from "migu-api-enhanced";
import axios from "axios";


// 可选协议头（http://、// 等）
const PROTOCOL_RE = /^(?:[a-z][a-z0-9+.-]*:\/\/|\/\/)/i;
// 主机名截止于路径、查询串或哈希
const HOST_RE = /^[^/?#]*/;

export function getHost(url: string): string {
    const rest = url.replace(PROTOCOL_RE, '');
    return HOST_RE.exec(rest)?.[0] ?? '';
}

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
        data: (res?.data?.hotComments || [])
            ?.map(formatCommentItem)
            .concat((res?.data?.comments || []).map(formatCommentItem)),
    };
}

//info
async function getAlbumSong(albumItem: IAlbum.IAlbumItem, page: number) {
    let rtnInfo = undefined;
    if(page <= 1){
        const mgAlbumInfo = (await miguAlbumInfo(String(albumItem.id)))?.data;
        rtnInfo = {
            description: mgAlbumInfo?.summary || "",
            date: mgAlbumInfo?.publishDate || "",
        };
    }
    const res = await miguAlbumSong(String(albumItem.id), page || 1);
    const songList = res?.data?.songList || [];
    const list = songList.map(function (it: any) {
        return formatAlbumInfoItem(it);
    });
    return {
        isEnd: page * 50 >= res?.data?.totalCount,
        musicList: list,
        albumItem: rtnInfo
    };
}
async function getDalbumSong(dalbumItem: any, page: number) {
    let rtnInfo = undefined;
    if(page <= 1){
        const mgAlbumInfo = (await getDAlbumInfo(String(dalbumItem.id)))?.data;
        rtnInfo = {
            description: mgAlbumInfo?.summary || "",
            date: mgAlbumInfo?.publishDate || "",
        };
    }
    const res = await getDAlbumSong(dalbumItem.id);
    return {
        isEnd: true,
        musicList:
            (res?.data?.songList || []).map(function (it: any) {
                return formatMusicItem(it);
            }) || [],
        albumItem: rtnInfo
    };
}
export async function getAlbumInfo(albumItem: any, page: number) {
    if (albumItem.resourceType === "2003") {
        return await getAlbumSong(albumItem, page);
    } else if (albumItem.resourceType === "5") {
        return await getDalbumSong(albumItem, page);
    }
}

export async function getLyric(musicItem: IMusic.IMusicItem) {
    const res = await miguLyric(String(musicItem.id), "lrc,trc");
    if (res.success) {
        return {
            rawLrc: res?.lrc || "",
            translation: res?.trc || undefined,
        };
    }
}

export async function importMusicItem(urlLike: string) {
    urlLike = urlLike.trim();
    if(!urlLike.startsWith("http://") && !urlLike.startsWith("https://")){
        return null;
    }
    let host = getHost(urlLike);
    if(host === "c.migu.cn"){
        try{
            urlLike = (await axios.head(urlLike, {
                maxRedirects: 0
            }).catch(err => err.response).then(res => res?.headers?.location ?? ''));
            host = getHost(urlLike);
        }catch(err){
            return null;
        }
    }
    if (host !== 'h5.nf.migu.cn') return null;
    const params = Object.fromEntries(
        urlLike
            .slice(urlLike.lastIndexOf("?") + 1)
            .split("&")
            .map((it) => it.split("=")),
    );
    const id = params?.id || params?.contentId
    if(!id) return null
    const songItem = await getSongInfoByContentIds(String(id));
    return formatMusicItem(songItem.data[0]);
}

export function isVip(it: any) {
    return it?.showTags?.includes("vip");
}

export function formatSize(size: string) {
    const num = Math.round(Number(size) / 100000);
    return `${num / 10}MB`;
}
