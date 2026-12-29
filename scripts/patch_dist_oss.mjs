#!/usr/bin/env node
/**
 * 构建后处理脚本：为 dist/index.html 注入阿里云 OSS 优先加载 + GitHub Pages 自动兜底引导逻辑。
 * - 在 GitHub Pages 等线上域名下，CSS 与 JS 主包优先从阿里云 OSS 北京节点加载；
 * - 若 OSS 资源不可用、尚未上传、跨域受限或地址带有 ?source=github，立即回退到 ./assets/...；
 * - 在 localhost / 127.0.0.1 本地预览时直接使用相对路径 ./assets/...。
 */
import fs from 'node:fs';
import path from 'node:path';
import { OSS_BASE } from '../src/config/cdn.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST_HTML = path.join(ROOT, 'dist/index.html');

let html = fs.readFileSync(DIST_HTML, 'utf8');

const jsMatches = [...html.matchAll(/<script\s+type="module"\s+crossorigin\s+src="(\.\/assets\/[^"]+)"><\/script>/g)];
const cssMatches = [...html.matchAll(/<link\s+rel="stylesheet"\s+crossorigin\s+href="(\.\/assets\/[^"]+)">/g)];

if (!jsMatches.length) {
  console.warn('[patch_dist_oss] No Vite module script tag found, skipping.');
  process.exit(0);
}

const jsAssets = jsMatches.map((m) => m[1].replace(/^\.\//, ''));
const cssAssets = cssMatches.map((m) => m[1].replace(/^\.\//, ''));

for (const m of jsMatches) html = html.replace(m[0], '');
for (const m of cssMatches) html = html.replace(m[0], '');

const loaderScript = `  <script>
    (function () {
      var OSS = ${JSON.stringify(OSS_BASE)};
      var host = location.hostname || '';
      var q = '';
      try { q = new URLSearchParams(location.search || '').get('source') || ''; } catch (_) {}
      var useOss = Boolean(host && host !== 'localhost' && host !== '127.0.0.1' && host !== '[::1]' && q !== 'github' && q !== 'local');
      var cssList = ${JSON.stringify(cssAssets)};
      var jsList = ${JSON.stringify(jsAssets)};

      function loadCss(rel, fromOss) {
        var link = document.createElement('link');
        link.rel = 'stylesheet';
        if (fromOss) link.crossOrigin = 'anonymous';
        link.href = (fromOss ? OSS : './') + rel;
        if (fromOss) {
          link.onerror = function () {
            link.remove();
            loadCss(rel, false);
          };
        }
        document.head.appendChild(link);
      }

      function loadJs(rel, fromOss) {
        var s = document.createElement('script');
        s.type = 'module';
        s.crossOrigin = 'anonymous';
        s.src = (fromOss ? OSS : './') + rel;
        if (fromOss) {
          s.onerror = function () {
            s.remove();
            loadJs(rel, false);
          };
        }
        document.head.appendChild(s);
      }

      for (var i = 0; i < cssList.length; i++) loadCss(cssList[i], useOss);
      for (var j = 0; j < jsList.length; j++) loadJs(jsList[j], useOss);
    })();
  </script>
  <noscript>
${cssAssets.map((c) => `    <link rel="stylesheet" href="./${c}" />`).join('\n')}
  </noscript>`;

html = html.replace('</head>', `${loaderScript}\n</head>`);
fs.writeFileSync(DIST_HTML, html);
console.log(`[patch_dist_oss] Wired Aliyun OSS primary (${OSS_BASE}) + GitHub Pages fallback for ${cssAssets.length} CSS & ${jsAssets.length} JS bundle(s).`);
