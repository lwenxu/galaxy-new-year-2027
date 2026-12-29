import assert from 'node:assert/strict';
import test from 'node:test';
import { OSS_BASE, resolveCdnUrls, shouldPreferOss } from '../src/config/cdn.js';

test('prefers Aliyun OSS on GitHub Pages hosts and respects ?source=github override', () => {
  assert.equal(shouldPreferOss({ hostname: 'lwenxu.github.io', search: '' }), true);
  assert.equal(shouldPreferOss({ hostname: 'lwenxu.github.io', search: '?source=github' }), false);
  assert.equal(shouldPreferOss({ hostname: '127.0.0.1', search: '' }), false);
  assert.equal(shouldPreferOss({ hostname: 'localhost', search: '' }), false);
});

test('resolveCdnUrls prioritizes Aliyun OSS on production and keeps GitHub Pages fallback', () => {
  assert.deepEqual(
    resolveCdnUrls('./mediapipe/hand_landmarker.task', ['https://mirror.example/model.task'], {
      hostname: 'lwenxu.github.io',
      search: '',
    }),
    [
      `${OSS_BASE}mediapipe/hand_landmarker.task`,
      './mediapipe/hand_landmarker.task',
      'https://mirror.example/model.task',
    ]
  );

  assert.deepEqual(
    resolveCdnUrls('audio/new-year-gala-opt.mp3', [], { hostname: '127.0.0.1', search: '' }),
    ['./audio/new-year-gala-opt.mp3']
  );
});
