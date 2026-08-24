const esbuild = require("esbuild");
const {readdirSync} = require("fs");
const {join} = require("path");

/** 获取 dist 目录下所有 .js 文件路径 */
const files = readdirSync("./dist")
    .filter(f => f.endsWith(".js"))
    .map(f => join("dist", f));

(async () => {
    for (const file of files) {
        /** 对单个 js 文件进行压缩混淆并原地覆盖 */
        await esbuild.build({
            entryPoints: [file],
            outfile: file,
            format: "cjs",
            platform: "node",
            target: "node16",
            minify: true,
            minifyIdentifiers: true,
            minifySyntax: true,
            minifyWhitespace: true,
            allowOverwrite: true,
        });
    }
})();
