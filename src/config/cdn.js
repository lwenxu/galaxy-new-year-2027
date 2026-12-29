/**
 * 阿里云 OSS 静态资源加速配置（自动回退 GitHub Pages 同源路径）
 *
 * - 线上环境（如 lwenxu.github.io）优先从阿里云 OSS 北京节点加载音频、烟花采样、
 *   MediaPipe WASM/手势模型等大体积资源，大幅提升国内与移动端加载速度。
 * - 本地开发（localhost / 127.0.0.1）或链接携带 `?source=github` 时直接使用相对路径 `./`。
 * - 任意 OSS 资源请求失败或超时时自动无缝回退到 GitHub Pages 同源路径或公共镜像。
 */

export const OSS_BUCKET = 'lwen-blog-static';
export const OSS_ENDPOINT = 'oss-cn-beijing.aliyuncs.com';
export const OSS_PREFIX = 'galaxy-new-year-2027/v1/';
export const OSS_BASE = `https://${OSS_BUCKET}.${OSS_ENDPOINT}/${OSS_PREFIX}`;

export function shouldPreferOss(loc = globalThis.location) {
  if (!loc) return false;
  const host = loc.hostname || '';
  if (!host || host === 'localhost' || host === '127.0.0.1' || host === '[::1]') {
    return false;
  }
  try {
    const params = new URLSearchParams(loc.search || '');
    if (params.get('source') === 'github' || params.get('source') === 'local') {
      return false;
    }
  } catch {
    // 忽略非标准 location.search
  }
  return true;
}

export function cleanRelPath(relPath) {
  return String(relPath || '').replace(/^\.?\//, '').replace(/^\/+/, '');
}

/**
 * 返回按优先级排序的资源候选 URL 列表：
 * - 生产环境：[OSS URL, 本地同源 ./ URL, ...extraFallbacks]
 * - 本地开发 / ?source=github：[本地同源 ./ URL, ...extraFallbacks]
 */
export function resolveCdnUrls(relPath, extraFallbacks = [], loc = globalThis.location) {
  const clean = cleanRelPath(relPath);
  const localUrl = `./${clean}`;
  const list = [];
  if (shouldPreferOss(loc)) {
    list.push(`${OSS_BASE}${clean}`);
  }
  list.push(localUrl);
  for (const fb of extraFallbacks) {
    if (typeof fb === 'string' && fb && !list.includes(fb)) {
      list.push(fb);
    }
  }
  return list;
}
