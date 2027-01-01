import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const shooterSrc = fs.readFileSync(new URL('../vocab-shooter.js', import.meta.url), 'utf8');
const appHtml = fs.readFileSync(new URL('../ielts_vocab_master.html', import.meta.url), 'utf8');
const serverSrc = fs.readFileSync(new URL('../server.mjs', import.meta.url), 'utf8');

function loadShooter() {
  const storage = new Map();
  const context = vm.createContext({
    localStorage: {
      getItem: k => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v))
    },
    performance: { now: () => 0 },
    requestAnimationFrame: () => 1,
    cancelAnimationFrame: () => {},
    Math, Date, Set, Map, Number, String, Array, Object, JSON
  });
  context.globalThis = context;
  vm.runInContext(shooterSrc, context);
  return context.VocabShooter;
}

test('vocab shooter normalizes English and split Vietnamese answers', () => {
  const shooter = loadShooter();
  const { normalizeAnswer, acceptedVietnamese, validAnswersFor } = shooter._internal;
  assert.equal(normalizeAnswer('  Ubiquitous  '), 'ubiquitous');
  assert.deepStrictEqual([...acceptedVietnamese('kiên cường, bền bỉ (tính từ)')], ['kiên cường', 'bền bỉ', 'kiên cường, bền bỉ']);
  const item = { id: '1', en: 'Mitigate', vi: 'giảm nhẹ; làm dịu' };
  assert.deepStrictEqual([...validAnswersFor(item, 'vi2en')], ['mitigate']);
  assert.deepStrictEqual([...validAnswersFor(item, 'audio2en')], ['mitigate']);
  assert.deepStrictEqual([...validAnswersFor(item, 'en2vi')], ['giảm nhẹ', 'làm dịu', 'giảm nhẹ; làm dịu']);
});

test('app integrates Word Shooter inside lessons and removes online vault sync', () => {
  assert.match(appHtml, /onclick="startActivity\('shooter'\)"/);
  assert.match(appHtml, /id="shooterActivityRoot"/);
  assert.doesNotMatch(appHtml, /id="navGame"|id="pageGame"/);
  assert.match(appHtml, /<script src="vocab-data\.js"><\/script>/);
  assert.match(appHtml, /<script src="vocab-shooter\.js"><\/script>/);
  assert.doesNotMatch(appHtml, /vault-sync\.js|CloudVault|id="syncBadge"|id="flashRatings"|rateFlash/);
  assert.match(appHtml, /event\.key === 'ArrowLeft'[\s\S]*prevW\(\)[\s\S]*nextW\(\)/);
  assert.match(appHtml, /isSpace[\s\S]*activity !== 'flash'[\s\S]*toggleFlashCard\(\)/);
  assert.match(serverSrc, /\/vocab-shooter\.js/);
  assert.match(serverSrc, /\/vocab-data\.js/);
  assert.doesNotMatch(serverSrc, /\/api\/vault|\/api\/account/);
});

test('local vocab-data.js provides all 7 groups, 48 lessons, and 2192 words', () => {
  const ctx = vm.createContext({ globalThis: null });
  ctx.globalThis = ctx;
  const groupFiles = [
    '../data/vocab/dol-vocab.js',
    '../data/vocab/ielts-writing.js',
    '../data/vocab/youtube-video.js',
    '../data/vocab/news-vocab.js',
    '../data/vocab/vocab-listening.js',
    '../data/vocab/reading.js',
    '../data/vocab/speaking.js',
    '../vocab-data.js'
  ];
  for (const rel of groupFiles) {
    vm.runInContext(fs.readFileSync(new URL(rel, import.meta.url), 'utf8'), ctx);
  }
  const data = ctx.LOCAL_VOCAB_DATA;
  assert.equal(data.customTopics.length, 7);
  assert.equal(data.days.length, 48);
  const totalWords = data.days.reduce((s, d) => s + (d.words?.length || 0), 0);
  assert.equal(totalWords, 2192);
  assert.ok(data.days.every(d => d.name && Array.isArray(d.words) && d.words.length > 0));
});
