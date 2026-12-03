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

test('app integrates Word Shooter and removes online vault sync', () => {
  assert.match(appHtml, /id="navGame"[^>]+onclick="switchMainTab\('game'\)"/);
  assert.match(appHtml, /id="pageGame"/);
  assert.match(appHtml, /<script src="vocab-shooter\.js"><\/script>/);
  assert.doesNotMatch(appHtml, /vault-sync\.js|CloudVault|id="syncBadge"/);
  assert.match(serverSrc, /\/vocab-shooter\.js/);
  assert.doesNotMatch(serverSrc, /\/api\/vault|\/api\/account/);
});
