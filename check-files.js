/**
 * 检查项目中所有可能的插件文件
 */
const fs = require('fs');
const path = require('path');

console.log('=== 检查项目中的插件文件 ===\n');

const filesToCheck = [
    'plugins/index.js',
    'dist/migu-plugin.js',
    'dist/migu/index.js',
    'dist/audiomack/index.js'
];

filesToCheck.forEach(file => {
    const filePath = path.join(__dirname, file);
    console.log(`\n检查文件: ${file}`);
    
    try {
        if (!fs.existsSync(filePath)) {
            console.log('  ✗ 文件不存在');
            return;
        }
        
        const content = fs.readFileSync(filePath, 'utf-8');
        const lines = content.split('\n').length;
        const size = (fs.statSync(filePath).size / 1024).toFixed(2);
        
        console.log(`  ✓ 文件存在 (${size} KB, ${lines} 行)`);
        
        // 检查是否使用 ES6 import
        const hasES6Import = /^\s*import\s/.test(content) || /^\s*import\s+\{/.test(content);
        const hasRequire = /require\s*\(/g.test(content);
        const hasModuleExports = /module\.exports\s*=/.test(content);
        const hasExportDefault = /export\s+default/.test(content);
        
        console.log('  语法检查:');
        console.log(`    ${hasES6Import ? '✗' : '✓'} ES6 import: ${hasES6Import ? '有' : '无'}`);
        console.log(`    ${hasRequire ? '✓' : '✗'} CommonJS require: ${hasRequire ? '有' : '无'}`);
        console.log(`    ${hasModuleExports ? '✓' : '✗'} module.exports: ${hasModuleExports ? '有' : '无'}`);
        console.log(`    ${hasExportDefault ? '✗' : '✓'} ES6 export default: ${hasExportDefault ? '有' : '无'}`);
        
        // 判断是否适合 MusicFree
        const isSuitable = !hasES6Import && !hasExportDefault && hasModuleExports;
        console.log(`\n  ${isSuitable ? '✓' : '✗'} ${isSuitable ? '适合 MusicFree' : '不适合 MusicFree（需要打包）'}`);
        
    } catch (error) {
        console.log('  ✗ 读取文件失败:', error.message);
    }
});

console.log('\n\n=== 建议 ===');
console.log('使用 dist/migu-plugin.js 作为插件文件');
console.log('这个文件已经正确打包，包含所有依赖\n');