const esbuild = require("esbuild");

esbuild.build({
    entryPoints: ["./plugins/index.ts"],
    outfile: "dist/migu-plugin.js",
    format: "cjs",
    globalName: "FreeMigu",
    platform: "node",
    target: "node16",
    bundle: true,
    // 代码混淆配置
    minify: false,              // 启用整体混淆
    minifyIdentifiers: false,   // 混淆变量名和函数名
    minifySyntax: true,        // 压缩语法结构
    minifyWhitespace: true,    // 移除空白字符
    drop: ['console', 'debugger'], // 移除 console 和 debugger 语句
    external: ['axios', 'crypto'],
});

