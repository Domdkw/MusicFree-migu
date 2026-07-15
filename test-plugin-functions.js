/**
 * 测试插件实际功能
 */
const plugin = require('./dist/migu-plugin.js');

async function testFunctions() {
    console.log('=== 测试 MusicFree 咪咕插件 ===\n');
    
    // 测试搜索功能
    console.log('1. 测试搜索功能...');
    try {
        const searchResult = await plugin.search('周杰伦', 1, 'music');
        console.log(`   ✓ 搜索成功，找到 ${searchResult.data?.length || 0} 首歌曲`);
        if (searchResult.data && searchResult.data.length > 0) {
            console.log('   第一首歌曲:', searchResult.data[0].title);
            
            // 测试获取播放链接
            console.log('\n2. 测试获取播放链接...');
            try {
                const mediaSource = await plugin.getMediaSource(searchResult.data[0], 'standard');
                if (mediaSource && mediaSource.url) {
                    console.log('   ✓ 播放链接获取成功');
                    console.log('   URL:', mediaSource.url.substring(0, 60) + '...');
                } else {
                    console.log('   ✗ 未获取到播放链接');
                }
            } catch (e) {
                console.log('   ✗ 获取播放链接失败:', e.message);
            }
            
            // 测试获取歌词
            if (plugin.getLyric) {
                console.log('\n3. 测试获取歌词...');
                try {
                    const lyric = await plugin.getLyric(searchResult.data[0]);
                    if (lyric && (lyric.rawLrc || lyric.lrc)) {
                        console.log('   ✓ 歌词获取成功');
                    } else {
                        console.log('   - 该歌曲暂无歌词');
                    }
                } catch (e) {
                    console.log('   ✗ 获取歌词失败:', e.message);
                }
            }
        }
    } catch (e) {
        console.log('   ✗ 搜索失败:', e.message);
        console.error(e);
    }
    
    // 测试排行榜
    if (plugin.getTopLists) {
        console.log('\n4. 测试排行榜...');
        try {
            const topLists = await plugin.getTopLists();
            console.log(`   ✓ 排行榜获取成功，共 ${topLists.length} 个榜单`);
        } catch (e) {
            console.log('   ✗ 排行榜获取失败:', e.message);
        }
    }
    
    console.log('\n=== 测试完成 ===');
}

testFunctions().catch(error => {
    console.error('测试过程出错:', error);
    process.exit(1);
});