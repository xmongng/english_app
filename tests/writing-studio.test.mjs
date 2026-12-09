import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const wsSrc = fs.readFileSync(new URL('../writing-studio.js', import.meta.url), 'utf8');
const wt2CurrSrc = fs.readFileSync(new URL('../data/writing-task2-curriculum.js', import.meta.url), 'utf8');
const wt2Src = fs.readFileSync(new URL('../writing-task2.js', import.meta.url), 'utf8');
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
  assert.match(appHtml, /id="launchWritingBtn"[^>]+onclick="switchMainTab\('writing'\)"/);
  assert.match(appHtml, /id="pageHomeLauncher"/);
  assert.match(appHtml, /id="topNavHome"[^>]+onclick="switchMainTab\('home'\)"/);
  assert.match(appHtml, /id="topNavProgress"[^>]+onclick="switchMainTab\('progress'\)"/);
  assert.match(appHtml, /id="topNavJourney"[^>]+onclick="switchMainTab\('journey'\)"/);
  assert.match(appHtml, /id="pageWriting"/);
  assert.match(appHtml, /id="wsTabTask1"[^>]+onclick="switchWritingSubTab\('task1'\)"/);
  assert.match(appHtml, /id="wsTabTask2"[^>]+onclick="switchWritingSubTab\('task2'\)"/);
  assert.match(appHtml, /<script src="writing-studio\.js"><\/script>/);
  assert.match(appHtml, /<script src="data\/writing-task2-curriculum\.js"><\/script>/);
  assert.match(appHtml, /<script src="writing-task2\.js"><\/script>/);
  assert.match(serverSrc, /\/writing-studio\.js/);
  assert.match(serverSrc, /\/writing-task2\.js/);
  assert.match(serverSrc, /\/data\/writing-task2-curriculum\.js/);
  assert.match(themeCss, /\.ws-shell\s*\{/);
  assert.match(themeCss, /\.ws-alt-chip\s*\{/);
  assert.match(themeCss, /\.launcher-grid\s*\{/);
  assert.match(themeCss, /\.wt2-shell\s*\{/);
  assert.match(appHtml, /WRITING STUDIO CONTEXT/);
  const studio = loadStudio();
  const ctx = studio.getContext();
  assert.ok(ctx.lessonTitle && ctx.category && ctx.currentDrill);
});

function loadTask2() {
  const storage = new Map();
  const context = vm.createContext({
    window: {},
    localStorage: {
      getItem: k => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v))
    },
    clearInterval: () => {},
    setInterval: () => 1,
    Math, Date, Set, Map, Number, String, Array, Object, JSON
  });
  context.window = context;
  context.globalThis = context;
  vm.runInContext(wt2CurrSrc, context);
  vm.runInContext(wt2Src, context);
  return { curriculum: context.TASK2_CURRICULUM, task2: context.WritingTask2 };
}

test('WritingTask2 loads curriculum, exposes context, and resolves annotation spans', () => {
  const { curriculum, task2 } = loadTask2();
  assert.equal(curriculum.core.length, 190);
  assert.equal(curriculum.grammar.length, 24);
  assert.equal(curriculum.topics.length, 16);
  assert.equal(curriculum.logic.length, 12);
  assert.equal(curriculum.rubric.length, 4);
  const ctx = task2.getContext();
  assert.ok(ctx.mode && ctx.modeTitle && ctx.topic);
  const { resolveSpans } = task2._internal;
  const text = 'Governments should invest in public transport.';
  const res = resolveSpans(text, [{ original_span: 'public transport', corrected_span: 'public transit', type: 'style', reason: 'test' }]);
  assert.equal(res.keep.length, 1);
  assert.equal(res.keep[0].start, text.indexOf('public transport'));
});
