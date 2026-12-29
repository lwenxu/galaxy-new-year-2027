#!/usr/bin/env node
/**
 * 将 dist/ 部署到 GitHub Pages（gh-pages 分支），并自动启用 Pages。
 * 优先使用 CommandLineTools git（避开 /usr/bin/git 的 Xcode 协议阻塞）配合 gh 凭据推送。
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const OWNER = process.env.GH_OWNER || 'lwenxu';
const REPO = process.argv[2] || process.env.GH_REPO || 'galaxy-new-year-2027';
const DESC = '2027 元旦新年 3D 星河瑞灯与跨年烟花互动体验（Three.js WebGL2 + 阿里云 OSS 加速 + GitHub Pages）';
const GIT = fs.existsSync('/Library/Developer/CommandLineTools/usr/bin/git')
  ? '/Library/Developer/CommandLineTools/usr/bin/git'
  : 'git';

if (!fs.existsSync(DIST)) {
  console.error('未找到 dist/，请先执行 npm run build');
  process.exit(1);
}

function ghJson(args, inputObj = null) {
  const opts = { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 };
  if (inputObj !== null) opts.input = JSON.stringify(inputObj);
  const out = execFileSync('gh', args, opts);
  return out.trim() ? JSON.parse(out) : null;
}

// 1. 确保仓库存在
let exists = true;
try {
  ghJson(['api', `repos/${OWNER}/${REPO}`]);
  console.log(`Repo ${OWNER}/${REPO} already exists.`);
} catch {
  exists = false;
}

if (!exists) {
  console.log(`Creating public repo ${OWNER}/${REPO}...`);
  ghJson(['api', 'user/repos', '-X', 'POST', '--input', '-'], {
    name: REPO,
    description: DESC,
    homepage: `https://${OWNER}.github.io/${REPO}/`,
    private: false,
    auto_init: false,
  });
}

// 2. 用临时工作目录把 dist/ 干净推到 gh-pages 分支
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gh-pages-ny2027-'));
try {
  fs.cpSync(DIST, tmpDir, { recursive: true });
  const runGit = (args) =>
    execFileSync(
      GIT,
      ['-c', 'credential.helper=', '-c', 'credential.helper=!gh auth git-credential', ...args],
      { cwd: tmpDir, stdio: 'inherit' }
    );
  runGit(['init', '-b', 'gh-pages']);
  runGit(['add', '-A']);
  runGit(['commit', '-m', 'Deploy Galaxy New Year 2027 (GitHub Pages + Aliyun OSS CDN)']);
  runGit(['remote', 'add', 'origin', `https://github.com/${OWNER}/${REPO}.git`]);
  runGit(['push', '--force', 'origin', 'gh-pages']);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

// 3. 启用/更新 GitHub Pages 指向 gh-pages /
try {
  const pages = ghJson(['api', `repos/${OWNER}/${REPO}/pages`, '-X', 'POST', '--input', '-'], {
    source: { branch: 'gh-pages', path: '/' },
  });
  console.log('Enabled GitHub Pages:', pages?.html_url);
} catch {
  try {
    ghJson(['api', `repos/${OWNER}/${REPO}/pages`, '-X', 'PUT', '--input', '-'], {
      source: { branch: 'gh-pages', path: '/' },
    });
  } catch {}
  const existing = ghJson(['api', `repos/${OWNER}/${REPO}/pages`]);
  console.log('GitHub Pages active:', existing?.html_url);
}

console.log(`\nLive GitHub Pages URL: https://${OWNER}.github.io/${REPO}/`);
