/**
 * 测试插件文件是否可以正确加载
 */
try {
    console.log('开始加载插件文件...');
    const plugin = require('./dist/migu-plugin.js');
    
    console.log('\n✓ 插件加载成功！');
    console.log('\n插件元数据:');
    console.log('- 平台:', plugin.platform);
    console.log('- 版本:', plugin.version);
    console.log('- 作者:', plugin.author);
    console.log('- 支持的搜索类型:', plugin.supportedSearchType);
    
    console.log('\n插件方法:');
    const methods = ['search', 'getMediaSource', 'getLyric', 'getAlbumInfo', 
                     'getArtistWorks', 'getMusicSheetInfo', 'getTopLists', 
                     'getTopListDetail', 'getMusicComments', 'getRecommendSheetTags',
                     'getRecommendSheetsByTag'];
    
    methods.forEach(method => {
        const exists = typeof plugin[method] === 'function';
        console.log(`  ${exists ? '✓' : '✗'} ${method}`);
    });
    
    // 检查是否有其他方法
    const otherMethods = Object.keys(plugin).filter(key => 
        typeof plugin[key] === 'function' && !methods.includes(key)
    );
    
    if (otherMethods.length > 0) {
        console.log('\n其他方法:', otherMethods.join(', '));
    }
    
    console.log('\n插件结构验证通过！');
    
} catch (error) {
    console.error('\n✗ 插件加载失败！');
    console.error('错误信息:', error.message);
    console.error('错误堆栈:', error.stack);
    process.exit(1);
}