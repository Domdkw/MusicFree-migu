import { 
  getAlbumSong as listenbookSheet,
  getRedirectUrl,
  getPageTab,
  getPageInfo,
  getPageDataSource,
  getPageScroll,
} from 'migu-api-enhanced';

import { formatAlbumInfoItem, formatMusicItem } from './format';
import { getMusicComments, getLyric } from './publicMethod';

const Cache = new Map<string, any>();

async function getBookPage() {
    if(Cache.has('bookPage')) {
        return Cache.get('bookPage') as Record<string, any[]> || {};
    }

    let bookPageId = '';
    const tabs = (await getPageTab()).data || [];
    for (const tab of tabs) {
        if(tab.pageType !== 'B_MAIN_ENTRY' || !tab.childNavTabs)
            break; //提前退出
        for (const childTab of tab.childNavTabs) {
            if(childTab.pageType === 'T_AUDIO_BOOK_NEW') {
                if(childTab.sceneParam.hasOwnProperty('pageId')) {
                    bookPageId = childTab.sceneParam.pageId;
                }
            }
        }
    }
    Cache.set('bookPageId', bookPageId || '');

    if(!bookPageId) {
        console.error('未找到图书页面ID');
    }
    const page = await getPageInfo(bookPageId, 'pageId');
    const containers = page?.data?.containers || [];
    let subContainers: Record<string, any[]> = {};
    const rename = {
        'ZJ-LongAudio-Rank-Compound': 'rank',
        'ZJ-LongAudio-Horizon-Compound': 'horizon',
        'ZJ-LongAudio-WaterFall-Compound': 'waterfall',
    }
    if(containers.length > 0) {
        for (const container of containers) {
            if(!(container.styleCode in rename)) {
                continue;
            }
            const key = rename[container.styleCode as keyof typeof rename] as string;
            if(!subContainers[key]) {
                subContainers[key] = [];
            }
            console.log(container.styleCode);
            subContainers[key].push(container);
        }
        Cache.set('bookPage', subContainers);
    }
    return subContainers;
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
    const url = await getRedirectUrl(musicItem.id, mgQuality, musicItem.copyrightId || '', false);
    return {url: url || ""};
}

async function getMusicSheetInfo(musicSheetItem: any, page: number) {
  const res = await listenbookSheet(musicSheetItem.id, page || 1);
  const songList = res?.data?.songList || [];
  const list = songList.map(function(item: any) {
    item.artistNames = item.singerList.map(function(t: any) {
        return t.name;
    }).join("/");
    return formatAlbumInfoItem(item);
  });
  return {
    isEnd: page*50 >= (res?.data?.totalCount || 0),
    musicList: list
  };
}

async function getTopLists() {
    const rankList = (await getBookPage()).rank[0].components as object[] || [];
    if(rankList.length === 0) {
        return [];
    }
    //官方推荐
    const rankBody = rankList.map((item: any) => ({
        dataId: item.dataSource.id,
        limit: item.dataSource.showNum || undefined,
        styleCode: item.styleCode || undefined,
    }));
    const rankDataSource = await getPageDataSource(rankBody);
    return rankList.map((item: any) => {
        const title = item.title || '', id = item.dataSource.id || '';
        const data = rankDataSource?.data?.[id].contents.map((it: any) => {
            const name = it.txt || it.title || ''
            return {
                id: it.resId || it.id || '',
                title: name.split('|')[0],
                coverImg: it.img,
            }
        }) || [];
        return {title, data}
    })
}
async function getTopListDetail(topListItem: any, page: number) {
    return await getMusicSheetInfo(topListItem, page);
}

async function getRecommendSheetTags() {
    const tagList = (await getBookPage()).horizon as object[] || [];
    return {
        pinned: tagList.map((item: any) => ({
            title: item.title,
            id: item.components[0].dataSource.id,
        })),
        data: undefined,
    }
}

function tsSheetFormat(item: any) {
    return {
        id: item.resId || item.id || '',
        title: (item.txt || item.title || '').split('|')[0],
        description: item.txt2,
        coverImg: item.img,
        playCount: item.opNum.playNum,
        // new
        resourceType: 'ts',
    }
}
async function getSpecialRecommendSheet(tagItem: any) {
    const data = await getPageDataSource([{ dataId: tagItem.id }])
    //console.log(data);
    const sheet = data?.data?.[tagItem.id]?.contents || [];
    return {
        isEnd: true,
        data: sheet.map((item: any) => (tsSheetFormat(item))),
    }
}
async function getRecommendSheetsByTag(tagItem: any, page: number) {
    if(!!tagItem.id) {
        return getSpecialRecommendSheet(tagItem);
    }
    //推荐歌单
    const recomId = (await getBookPage()).waterfall[0].components[0].dataSource.id as string || '';
    if(!recomId) {
        return {isEnd: true, data: []};
    }
    const waterfallData = await getPageScroll(recomId, page || 1, 30);
    console.log(waterfallData);
    return {
        isEnd: !waterfallData?.data?.hasNextPage || waterfallData?.data?.contents?.length === 0,
        data: waterfallData?.data?.contents.map((item: any) => (tsSheetFormat(item))),
    }
}



///*
module.exports = {
  platform: "咪咕听书",
  version: "0.1.1",
  author: 'Domdkw',
  primaryKey: ["id", "singerId", "albumId", "copyrightId", "resourceType", "toneFlag", 'totalCount'],
  cacheControl: "cache",
  srcUrl: 'https://gitee.com/Domdkw/MusicFree-migu/raw/master/dist/migu-book.js',
  supportedSearchType: ["music", "album", "sheet", "artist", "lyric"],

  getMediaSource,
  getLyric,
  getTopLists,
  getTopListDetail,
  getMusicSheetInfo,
  getRecommendSheetTags,
  getRecommendSheetsByTag,
  getMusicComments,
};
//*/
//console.log(await getRecommendSheetsByTag({id: ''}, 1))
