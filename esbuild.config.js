const esbuild = require("esbuild");

esbuild.build({
    entryPoints: ["./plugins/index.js"],
    outfile: "dist/migu-plugin.js",
    format: "cjs",
    globalName: "FreeMigu",
    platform: "node",
    target: "node16",
    bundle: true,
    minify: false,
    external: ['axios'],
});

