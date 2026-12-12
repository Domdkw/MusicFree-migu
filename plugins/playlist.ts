import axios from "axios";
import {
    matchPlaylist,
    getSongInfoByContentIds as miguSongInfo,
    getPlaylistSong,
	getPacmToken,
	getUserLikeList,
	getUserHomePage,
    getAlbumSong,
} from "migu-api-enhanced";
import { loginNP } from "migu-api-enhanced/login";
import { getHost } from "./publicMethod";

import { formatMusicItem } from "./format";

let pacmToken = '';

async function importFromLogin(){
	try{
	const username = env.getUserVariables().username || '';
	const password = env.getUserVariables().password || '';

	if(!username || !password) return [];
	
	const unionRes = await loginNP.authn(username, password) as Record<string, any>;
	if('error' in unionRes) return [];
	if(unionRes.status !== 2000) return [];
	
	const token = unionRes?.result?.token || '';
	if(!token) {console.warn('token is empty'); return []};

	const pacmRes = await getPacmToken(token);
	pacmToken = pacmRes.pacmToken || '';
	//console.log(pacmRes);

	const homeRes = await getUserHomePage(pacmToken);
	//console.log(homeRes);
	pacmToken = homeRes.newPacmToken || pacmToken;

	const favoriteId = function(homeRes: any){
		const privatePL = homeRes.data.data.userPrivateItems || [];
		let id = '';
		for(let i = 0; i < privatePL.length; i++){
			const actionUrl = privatePL[i].actionUrl || '';
			if(actionUrl.includes('mine/favorite')){
				id = actionUrl.split('musicListId=')[1].split('&')[0] || '';
				break;
			}
		}
		return id;
	}(homeRes);
	if(!favoriteId) {console.warn('favoriteId is empty'); return []};
	pacmToken = homeRes.newPacmToken || pacmToken;

	const likeList: object[] = [];
	let page = 1;
	//console.log(favoriteId);
	
	while(page <= 100){ // 最多100页
		const res = await getUserLikeList(favoriteId, page, 50, pacmToken);
		if(!res.data) break;
		if(!res.data.data.totalCount) break;
		likeList.push(...res.data.data.songList);
		if(page*50 >= res.data.data.totalCount){
			break;
		}else{
			page++;
		}
	}
	return likeList.map((it: any) => formatMusicItem(it));
    
	}catch(err){
		return console.warn(err);
	}
}


async function mgPL(urlLike: string) {
	let rawUrl = '';
	if(urlLike.includes('c.migu.cn/')){
		try{
			rawUrl = await axios.head(urlLike, {
				maxRedirects: 0,
			})
			.catch(err => err.response)
			.then(res => res?.headers?.location);
		}catch(err){
			return [];
		}
	}else{
		rawUrl = urlLike;
	}

	//raw
	const params = Object.fromEntries(
        rawUrl
            .slice(rawUrl.lastIndexOf("?") + 1)
            .split("&")
            .map((it) => it.split("=")),
    );
	let id = "", songItems: object[] = [], page = 1;
    async function forFetchInfo(fetchFn: CallableFunction, nameSpace: string, formatFn: CallableFunction){
        while (page <= 100) {
            // 最多100页
            const res = await fetchFn(id, page, 50);
            if (!res.data) break;
            if (!res.data.totalCount) break;
            songItems = songItems.concat(
                res.data?.[nameSpace]?.map(formatFn) || [],
            );
            if (page * 50 >= res.data.totalCount) {
                break;
            } else {
                page++;
            }
        }
    }
    if (rawUrl.includes('playlist')) {
        id = params?.id || params?.playlistId || params?.contentId || "";
        await forFetchInfo(getPlaylistSong, 'songList', formatMusicItem);
    } else if (rawUrl.includes('album')) {
        id = params?.id || params?.albumId || params?.contentId || "";
        await forFetchInfo(getAlbumSong, 'songList', formatMusicItem);
    }
    return songItems;
}

export async function importMusicSheet(urlLike: string) {
	urlLike = urlLike.trim();
	if(urlLike==='login') return importFromLogin();

    if (!urlLike.startsWith("http://") && !urlLike.startsWith("https://")) {
        return [];
    }

	//mg
	if (getHost(urlLike).includes(".migu.cn")) {
		return await mgPL(urlLike);
	}
	//mg-end

    const res = await matchPlaylist(urlLike);
    if (res.data.successCount === 0) {
        return [];
    }
    const contents =
        res.data.haveCopyrightSongs
            .map((it: any) => it.contentId || "")
            .join(",") || "";
    //console.log(contents);
    if (!contents) {
        return [];
    }
    const resinfo = await miguSongInfo(contents);
    if (!resinfo.data) {
        return [];
    }
    return resinfo.data.map(formatMusicItem);
}
