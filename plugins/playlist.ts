import axios from "axios";
import {
    matchPlaylist,
    getSongInfo as miguSongInfo,
    getPlaylistSong,
} from "migu-api-enhanced";

import { formatMusicItem } from "./format";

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
	if(!rawUrl.includes('playlist')) return [];
	let id = '';
	const mkeys = ['id=',  'playlistId=', 'contentId='];
	for(let i = 0; i < mkeys.length; i++){
		if(rawUrl.includes(mkeys[i])){
			id = rawUrl.split(mkeys[i])[1];
			id = id.split('&')[0];
			break;
		}
	}
	if(!id) return [];
	id = id.trim();
	let songItems: object[] = [], page = 1;

	while(true){
		const res = await getPlaylistSong(id, page, 50);
		if(!res.data) break;
		songItems.push(...res.data.songList);
		if(page*50 >= res.data.totalCount){
			break;
		}else{
			page++;
		}
	}
	return songItems.map((it: any) => {
        it.artistNames = it.singerList
            .map(function (t: any) {
                return t.name;
            })
            .join("/");
        return formatMusicItem(it);
    });
}

export async function importMusicSheet(urlLike: string) {
    if (!urlLike.startsWith("http://") && !urlLike.startsWith("https://")) {
        return [];
    }

	//mg
	if (urlLike.split("://")[1].split('/')[0].includes(".migu.cn")) {
		return await mgPL(urlLike);
	}
	//mg-end

    const res = await matchPlaylist(urlLike);
    if (res.data.successCount === 0) {
        return [];
    }
    const contents =
        res.data.haveCopyrightSongs
            .map(function (it: any) {
                return it.contentId;
            })
            .join(",") || "";
    //console.log(contents);
    if (!contents) {
        return [];
    }
    const resinfo = await miguSongInfo(contents);
    if (!resinfo.data) {
        return [];
    }
    return resinfo.data.map(function (it: any) {
        it.artistNames = it.singerList
            .map(function (t: any) {
                return t.name;
            })
            .join("/");
        return formatMusicItem(it);
    });
}
