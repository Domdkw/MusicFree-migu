import { 
  getAlbumSong as listenbookSheet,
  getUrlV1,
  getPageTab,
  getPageInfo,
  getPageDataSource,
  getPageScroll,
  searchLongAudio,
} from 'migu-api-enhanced';
import { changeQuality } from 'migu-api-enhanced/utils';

import { formatAlbumInfoItem } from './format';
import {
    getMusicComments,
    getLyric,
    getAlbumInfo,
    importMusicItem,
} from "./publicMethod";
import { importMusicSheet } from "./playlist";

const Cache = new Map<string, any>();

async function getBookPage() {
    if(Cache.has('bookPages')) {
        return Cache.get('bookPages') as Record<string, any[]> || {};
    }

    let bookPageIds: string[] = [];
    const tabs = (await getPageTab()).data || [];
    for (const tab of tabs) {
        if(tab.pageType !== 'B_MAIN_ENTRY' || !tab.childNavTabs)
            break; //提前退出
        for (const childTab of tab.childNavTabs) {
            if(childTab.pageType === 'T_AUDIO_BOOK_NEW') {
                if(childTab.sceneParam.hasOwnProperty('pageId')) {
                    if(!bookPageIds.includes(childTab.sceneParam.pageId)) {
                        bookPageIds.push(childTab.sceneParam.pageId);
                    }
                }
            }
        }
    }
    Cache.set('bookPageIds', bookPageIds || []);
    if(!bookPageIds.length) {
        console.error('未找到图书页面ID');
    }
    const rename = {
        'ZJ-LongAudio-Rank-Compound': 'rank',
        'ZJ-LongAudio-Horizon-Compound': 'horizon',
        'ZJ-LongAudio-WaterFall-Compound': 'waterfall',
    }
    let containers: Record<string, {title: string, list: any[]}[]> = {};
    for (const bookId of bookPageIds) {
        const page = await getPageInfo(bookId, 'pageId');
        const MGcontainers = page?.data?.containers || [];
        if(MGcontainers.length === 0) continue;
        for (const container of MGcontainers) {
            if(!(container.styleCode in rename)) {
                continue;// 过滤掉不需要的容器
            }
            console.log(container.styleCode);
            const key = rename[container.styleCode as keyof typeof rename] as 'rank' | 'horizon' | 'waterfall';
            if(!containers[key]) {
                containers[key] = []; // 初始化容器
            }
            if(!containers[key].map((it: any) => it.title).includes(page?.data?.title || '')) {
                containers[key].push({title: page?.data?.title || '', list: []}); // 初始化标题
            }
            containers[key].find((it: any) => it.title === page?.data?.title || '')?.list.push(container);
        }
    }
    Cache.set('bookPages', containers);
    return containers;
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
    const res = await getUrlV1(musicItem.id, musicItem.copyrightId || '', 'PQ');
    const url = changeQuality(res?.data?.url || '', mgQuality);
    return {url: url || ""};
}

async function getMusicSheetInfo(musicSheetItem: any, page: number) {
  const res = await listenbookSheet(musicSheetItem.id, page || 1);
  const songList = res?.data?.songList || [];
  const list = songList.map(function(item: any) {
    return formatAlbumInfoItem(item);
  });
  return {
    isEnd: page*50 >= (res?.data?.totalCount || 0),
    musicList: list
  };
}

async function getTopLists() {
    const rankContainers = (await getBookPage()).rank as object[] || [];
    if(rankContainers.length === 0) {
        return [];
    }
    //官方推荐
    const rankComponents: object[] = rankContainers.flatMap((item: any) => 
        item.list.flatMap((it: any) => 
            (it.components || []).map((component: any) => ({
                title: component.title || '',
                dataId: component.dataSource.id,
                limit: component.dataSource.showNum || undefined,
                styleCode: component.styleCode || undefined,
            }))
        )
    );
    const rankDataSource = await getPageDataSource(rankComponents.map((item: any) => ({
        dataId: item.dataId,
        limit: item.limit,
        styleCode: item.styleCode,
    })));
    return rankComponents.map((item: any) => {
        const title = item.title || '', id = item.dataId || '';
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
const getTopListDetail = getMusicSheetInfo;

async function getRecommendSheetTags() {
    const tagList = (await getBookPage())?.horizon as object[] || [];
    const waterfallTags = (await getBookPage())?.waterfall as object[] || [];
    return {
        pinned: (waterfallTags || []).map((item: any) => ({
            title: (item.title||'').replace('页', '页瀑布'),
            //瀑布流标签
            id: 'W)' + item?.list?.[0]?.components?.[0]?.dataSource?.id || '',
        })),
        data: (tagList || []).map((item: any) => ({
            title: item.title || '',
            data: (item.list || []).map((it: any) => ({
                title: it.title || '',
                //普通标签
                id: 'H)' + it.components?.[0]?.dataSource?.id || '',
            })),
        })),
    }
}
function toSheetFormat(item: any) {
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
async function getHorizonSheet(id: string, page: number){
    const res = await getPageDataSource([{ dataId: id }])
    //console.log(res);
    const sheet = res?.data?.[id]?.contents || [];
    return {
        isEnd: true,
        data: sheet.map(toSheetFormat),
    }
}
async function getWaterfallSheet(id: string, page: number){
    const waterfallData = await getPageScroll(id, page || 1, 30);
    return {
        isEnd: !waterfallData?.data?.hasNextPage || waterfallData?.data?.contents?.length === 0,
        data: waterfallData?.data?.contents.map(toSheetFormat),
    }
}
async function getNullTagRecommendSheet(page: number) {
    //默认歌单
    const recomId = (await getBookPage()).waterfall[0]?.list?.[0]?.components?.[0]?.dataSource?.id as string || '';
    if(!recomId) {
        return {isEnd: true, data: []};
    }
    return await getWaterfallSheet(recomId, page);
}
async function getRecommendSheetsByTag(tagItem: any, page: number) {
    if(!tagItem.id) { // 空标签：默认歌单
        return getNullTagRecommendSheet(page);
    }
    if(tagItem.id.startsWith('H)')) {
        //普通标签
        const id = tagItem.id.replace('H)', '');
        return await getHorizonSheet(id, page);
    }
    if(tagItem.id.startsWith('W)')) {
        //瀑布流标签
        const id = tagItem.id.replace('W)', '');
        return await getWaterfallSheet(id, page);
    }
    return {isEnd: true, data: []};
}

async function search(query: string, page: number, type: string) {
    if(type !== 'album') {
        return {isEnd: true, data: []};
    }
    const res = await searchLongAudio(query, page ?? 1);
    const data = res.data;
    const hasNext = data.hasNext;
    const items = data.items || [];
    return { data: (items || []).map((it:any): Partial<IAlbum.IAlbumItem> => ({
        id: it.longAudio.albumId || '',
        title: it.longAudio.title || '',
        artist: it.longAudio?.singer.replace(/\|/g, '') || '、',
        artwork: it.longAudio?.imgItems?.[1]?.img || '',
        date: it.longAudio?.publishTime || '',
        description: it.longAudio?.summary || '',
    })), isEnd: !hasNext };
}
//console.dir(await search('盗墓笔记', 1, 'album'));
///*
module.exports = {
    platform: "咪咕听书",
    version: "0.2.2",
    author: "Domdkw",
    primaryKey: [
        "id",
        "singerId",
        "albumId",
        "copyrightId",
        "resourceType",
        "toneFlag",
        "totalCount",
    ],
    cacheControl: "cache",
    srcUrl: "https://raw.giteeusercontent.com/Domdkw/MusicFree-migu/raw/master/dist/migu-book.js",
    supportedSearchType: ["album"],
    hints: {
        // 导入歌单浮层上的提示
        importMusicSheet: [
            "若只导入了部分歌曲，代表咪咕音乐没有此歌曲的版权，无法播放。其他问题请咨询560952574",
            "可填入各大音乐平台的分享链接，包括咪咕音乐、QQ等，即可匹配或导入",
        ],
        importMusicItem: ["仅限填入咪咕音乐的音乐分享链接"],
    },

    search,
    getAlbumInfo,
    getMediaSource,
    getLyric,
    getTopLists,
    getTopListDetail,
    getMusicSheetInfo,
    getRecommendSheetTags,
    getRecommendSheetsByTag,
    getMusicComments,
    importMusicItem,
    importMusicSheet,
};
//*/
//console.log(await getRecommendSheetsByTag({id: ''}, 1))
