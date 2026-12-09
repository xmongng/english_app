import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const wsSrc = fs.readFileSync(new URL('../writing-studio.js', import.meta.url), 'utf8');
const appHtml = fs.readFileSync(new URL('../ielts_vocab_master.html', import.meta.url), 'utf8');
const serverSrc = fs.readFileSync(new URL('../server.mjs', import.meta.url), 'utf8');
const themeCss = fs.readFileSync(new URL('../learning-theme.css', import.meta.url), 'utf8');

function loadStudio() {
  const storage = new Map();
  const context = vm.createContext({
    localStorage: {
      getItem: k => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v))
    },
    clearInterval: () => {},
    setInterval: () => 1,
    Math, Date, Set, Map, Number, String, Array, Object, JSON
  });
  context.globalThis = context;
  vm.runInContext(wsSrc, context);
  return context.WritingStudio;
}

test('WritingStudio loads all categories, exercises, sources, and drills', () => {
  const studio = loadStudio();
  const { CATS, EX, SOURCES, DRILLS, normPhrase, lev, visual } = studio._internal;
  assert.equal(CATS.length, 7);
  assert.equal(EX.length, 26);
  assert.equal(SOURCES.length, 42);
  assert.equal(DRILLS.length, 8);
  assert.equal(normPhrase('  Rose Steadily. '), 'rose steadily');
  assert.equal(lev(['a', 'b'], ['a', 'c']), 1);
  assert.match(visual(EX[0]), /<svg[\s\S]+Manrope/);
  assert.doesNotMatch(visual(EX[0]), /#245bdb|#3777df/);
});

test('WritingStudio is wired on the front page and uses app theme', () => {
  assert.match(appHtml, /id="navWriting"[^>]+onclick="switchMainTab\('writing'\)"/);
  assert.match(appHtml, /id="pageWriting"/);
  assert.match(appHtml, /<script src="writing-studio\.js"><\/script>/);
  assert.match(serverSrc, /\/writing-studio\.js/);
  assert.match(themeCss, /\.ws-shell\s*\{/);
  assert.match(themeCss, /\.ws-alt-chip\s*\{/);
  assert.match(appHtml, /WRITING STUDIO CONTEXT/);
  const studio = loadStudio();
  const ctx = studio.getContext();
  assert.ok(ctx.lessonTitle && ctx.category && ctx.currentDrill);
});
