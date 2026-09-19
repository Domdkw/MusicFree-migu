const esbuild = require("esbuild");

esbuild.build({
    entryPoints: {
        "migu-plugin": "./plugins/index.ts",
        "migu-book": "./plugins/book.ts",
    },
    outdir: "dist",
    format: "cjs",
    globalName: "FreeMigu",
    platform: "node",
    target: "node16",
    bundle: true,
    // 代码混淆配置
    //minify: true,              // 启用整体混淆
    //minifyIdentifiers: true,   // 混淆变量名和函数名
    //minifySyntax: true,        // 压缩语法结构
    //minifyWhitespace: true,    // 移除空白字符
    drop: ['console', 'debugger'], // 移除 console 和 debugger 语句
    external: ['axios', 'crypto-js'],
});

