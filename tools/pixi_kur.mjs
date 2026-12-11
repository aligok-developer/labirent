// PixiJS'in oyunun kullandığı parçalarıyla küçültülmüş paketi (L15).
// Kullanım: depo kökünde `npm ci && npm run pixi` → src/vendor/pixi.min.js
// Oyun yalnız Application (WebGL), Container, Sprite, Texture, Graphics, BlurFilter kullanır.
// WebGPU ve Canvas çizicileri çıkarılır; WebGL açılmazsa oyun zaten Canvas 2D ile çizer (sa_hd.js hdInitPixi).
import * as esbuild from 'esbuild';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const kok = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const yalnizWebgl = {
  name: 'yalniz-webgl',
  setup(b) {
    b.onResolve({ filter: /\/(gpu\/WebGPURenderer|canvas\/CanvasRenderer)\.mjs$/ }, (a) => ({ path: a.path, namespace: 'bos' }));
    b.onLoad({ filter: /.*/, namespace: 'bos' }, () => ({ contents: 'export const WebGPURenderer = undefined; export const CanvasRenderer = undefined;', loader: 'js' }));
  },
};
await esbuild.build({
  stdin: {
    contents: "import { Application, Container, Sprite, Texture, Graphics, BlurFilter } from 'pixi.js';\nwindow.PIXI = { Application, Container, Sprite, Texture, Graphics, BlurFilter };\n",
    resolveDir: kok, loader: 'js',
  },
  bundle: true, minify: true, format: 'iife', legalComments: 'inline', charset: 'utf8',
  outfile: path.join(kok, 'src', 'vendor', 'pixi.min.js'), plugins: [yalnizWebgl], logLevel: 'error',
});
console.log('pixi.min.js hazır');
