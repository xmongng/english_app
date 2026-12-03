(function (root) {
  const STARTER_WORDS = [
    { id: 'starter-1', en: 'ubiquitous', vi: 'phổ biến khắp nơi' },
    { id: 'starter-2', en: 'resilient', vi: 'kiên cường, bền bỉ' },
    { id: 'starter-3', en: 'mitigate', vi: 'giảm nhẹ' },
    { id: 'starter-4', en: 'pragmatic', vi: 'thực tế' },
    { id: 'starter-5', en: 'coherent', vi: 'mạch lạc' },
    { id: 'starter-6', en: 'alleviate', vi: 'làm dịu bớt' },
    { id: 'starter-7', en: 'inevitable', vi: 'không thể tránh khỏi' },
    { id: 'starter-8', en: 'sustainable', vi: 'bền vững' },
    { id: 'starter-9', en: 'ambiguity', vi: 'sự mơ hồ' },
    { id: 'starter-10', en: 'profound', vi: 'sâu sắc' },
    { id: 'starter-11', en: 'lucid', vi: 'rõ ràng, minh bạch' },
    { id: 'starter-12', en: 'catalyst', vi: 'chất xúc tác' }
  ];

  const HIGH_SCORE_KEY = 'ivShooterHighScore';
  const SOUND_KEY = 'ivShooterSoundOn';

  function normalizeAnswer(text) {
    return String(text || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');
  }

  function acceptedVietnamese(vi) {
    const cleaned = String(vi || '').replace(/\([^)]*\)/g, '');
    const parts = cleaned.split(/[,;/]/).map(normalizeAnswer).filter(Boolean);
    const full = normalizeAnswer(cleaned);
    if (full && !parts.includes(full)) parts.push(full);
    return parts.length ? parts : [normalizeAnswer(vi)];
  }

  function validAnswersFor(item, mode) {
    if (mode === 'en2vi') return acceptedVietnamese(item.vi);
    return [normalizeAnswer(item.en)];
  }

  const SFX = {
    ctx: null,
    enabled: localStorage.getItem(SOUND_KEY) !== '0',
    ensure() {
      if (!this.ctx) {
        const AC = root.AudioContext || root.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    },
    tone(freq, dur, type, vol, endFreq, delay = 0) {
      if (!this.enabled) return;
      this.ensure();
      if (!this.ctx) return;
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + dur);
    },
    tick() { this.tone(620, 0.035, 'triangle', 0.05, 820); },
    shoot() { this.tone(760, 0.11, 'triangle', 0.09, 240); },
    hit() { this.tone(440, 0.12, 'sine', 0.08, 660, 0.03); },
    miss() { this.tone(190, 0.16, 'triangle', 0.09, 120); },
    fanfare() { [523, 659, 784].forEach((f, i) => this.tone(f, 0.16, 'triangle', 0.09, null, i * 0.08)); }
  };

  const state = {
    mounted: false,
    container: null,
    getLessons: () => [],
    speak: () => {},
    mode: 'vi2en',
    speed: 'medium',
    lessonId: 'all',
    highScore: Number(localStorage.getItem(HIGH_SCORE_KEY) || 0),
    running: false,
    paused: false,
    rafId: null,
    score: 0,
    combo: 1,
    wave: 1,
    kills: 0,
    hearts: 5,
    keystrokesTotal: 0,
    keystrokesValid: 0,
    missedWords: [],
    targets: [],
    lasers: [],
    sparks: [],
    particles: [],
    popups: [],
    lockedTarget: null,
    turretAngle: -Math.PI / 2,
    turretRecoil: 0,
    spawnTimer: 0,
    shakeTime: 0,
    toastTimer: null,
    lastTime: 0,
    canvas: null,
    ctx: null,
    stage: null,
    input: null
  };

  function getWordPool() {
    const lessons = state.getLessons() || [];
    const filtered = state.lessonId === 'all'
      ? lessons
      : lessons.filter(d => d.id === state.lessonId);
    const words = [];
    const seen = new Set();
    filtered.forEach(day => {
      (day.words || []).forEach((w, idx) => {
        if (!w || !w.en || !w.vi) return;
        const key = normalizeAnswer(w.en);
        if (seen.has(key)) return;
        seen.add(key);
        words.push({
          id: `${day.id}:${idx}:${key}`,
          en: String(w.en).trim(),
          vi: String(w.vi).trim()
        });
      });
    });
    return words.length ? words : STARTER_WORDS;
  }

  function isUsingStarter() {
    const lessons = state.getLessons() || [];
    return !lessons.some(d => (d.words || []).some(w => w && w.en && w.vi));
  }

  function speedMultiplier() {
    if (state.speed === 'easy') return 0.62;
    if (state.speed === 'fast') return 1.35;
    return 0.95;
  }

  function resizeCanvas() {
    if (!state.stage || !state.canvas) return;
    const rect = state.stage.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      state.canvas.width = rect.width;
      state.canvas.height = rect.height;
    }
  }

  function el(id) {
    return state.container ? state.container.querySelector(`#${id}`) : null;
  }

  function updateHUD() {
    const heartsEl = el('shooterHearts');
    const scoreEl = el('shooterScore');
    const comboEl = el('shooterCombo');
    const waveEl = el('shooterWave');
    const highEl = el('shooterHighScore');
    if (heartsEl) heartsEl.textContent = '♥'.repeat(Math.max(0, state.hearts)) + '♡'.repeat(Math.max(0, 5 - state.hearts));
    if (scoreEl) scoreEl.textContent = String(state.score);
    if (comboEl) comboEl.textContent = `x${state.combo}`;
    if (waveEl) waveEl.textContent = String(state.wave);
    if (highEl) highEl.textContent = String(state.highScore);
  }

  function showToast(msg) {
    const t = el('shooterToast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => t.classList.remove('show'), 1300);
  }

  function spawnTarget() {
    const pool = getWordPool();
    const activeIds = new Set(state.targets.map(t => t.item.id));
    const candidates = pool.filter(w => !activeIds.has(w.id));
    const source = candidates.length ? candidates : pool;
    const item = source[Math.floor(Math.random() * source.length)];
    const w = state.canvas.width || 700;
    const pad = 90;
    const x = pad + Math.random() * Math.max(40, w - pad * 2);
    const mult = speedMultiplier() * (1 + (state.wave - 1) * 0.1);
    let displayLabel = item.vi;
    if (state.mode === 'en2vi') displayLabel = item.en;
    else if (state.mode === 'audio2en') displayLabel = 'Listen & Type';

    state.targets.push({
      item,
      displayLabel,
      validAnswers: validAnswersFor(item, state.mode),
      x,
      y: -28,
      vx: (Math.random() - 0.5) * 18 * mult,
      vy: (26 + Math.random() * 11) * mult,
      wobble: Math.random() * Math.PI * 2
    });

    if (state.mode === 'audio2en') state.speak(item.en);
  }

  function startGame() {
    resizeCanvas();
    state.score = 0;
    state.combo = 1;
    state.wave = 1;
    state.kills = 0;
    state.hearts = 5;
    state.keystrokesTotal = 0;
    state.keystrokesValid = 0;
    state.missedWords = [];
    state.targets = [];
    state.lasers = [];
    state.sparks = [];
    state.particles = [];
    state.popups = [];
    state.lockedTarget = null;
    state.spawnTimer = 0;
    state.running = true;
    state.paused = false;
    state.lastTime = performance.now();

    if (state.input) {
      state.input.value = '';
      state.input.classList.remove('error');
      state.input.focus();
    }
    const hintEl = el('shooterHintDisplay');
    const lockEl = el('shooterLockStatus');
    const overlay = el('shooterOverlay');
    const sumEl = el('shooterSummary');
    const pauseBtn = el('shooterPauseBtn');
    const startBtn = el('shooterStartBtn');
    const replayBtn = el('shooterReplayAudio');
    if (hintEl) hintEl.textContent = '';
    if (lockEl) lockEl.textContent = 'Type the matching word to lock on and fire.';
    if (overlay) overlay.classList.add('hidden');
    if (sumEl) sumEl.classList.add('hidden');
    if (pauseBtn) {
      pauseBtn.classList.remove('hidden');
      pauseBtn.textContent = 'Pause';
    }
    if (startBtn) startBtn.textContent = 'Restart';
    if (replayBtn) replayBtn.classList.toggle('hidden', state.mode !== 'audio2en');

    updateHUD();
    spawnTarget();
    if (state.rafId) cancelAnimationFrame(state.rafId);
    state.rafId = requestAnimationFrame(loop);
  }

  function stopGame() {
    state.running = false;
    state.paused = false;
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  function togglePause() {
    if (!state.running) return;
    state.paused = !state.paused;
    const overlay = el('shooterOverlay');
    const pauseBtn = el('shooterPauseBtn');
    if (state.paused) {
      if (pauseBtn) pauseBtn.textContent = 'Resume';
      if (el('shooterOverlayTitle')) el('shooterOverlayTitle').textContent = 'Paused';
      if (el('shooterOverlayDesc')) el('shooterOverlayDesc').textContent = 'Take a breath, then resume when you are ready.';
      if (el('shooterOverlayBtn')) el('shooterOverlayBtn').textContent = 'Resume';
      if (el('shooterSummary')) el('shooterSummary').classList.add('hidden');
      if (overlay) overlay.classList.remove('hidden');
    } else {
      if (pauseBtn) pauseBtn.textContent = 'Pause';
      if (overlay) overlay.classList.add('hidden');
      state.lastTime = performance.now();
      state.input?.focus();
    }
  }

  function endGame() {
    stopGame();
    SFX.miss();
    if (state.score > state.highScore) {
      state.highScore = state.score;
      localStorage.setItem(HIGH_SCORE_KEY, String(state.highScore));
      SFX.fanfare();
    }
    const acc = state.keystrokesTotal > 0
      ? Math.round((state.keystrokesValid / state.keystrokesTotal) * 100)
      : 100;

    el('shooterPauseBtn')?.classList.add('hidden');
    if (el('shooterOverlayTitle')) el('shooterOverlayTitle').textContent = 'Session Complete';
    if (el('shooterOverlayDesc')) el('shooterOverlayDesc').textContent = 'Review your accuracy and any missed words below.';
    if (el('sumScore')) el('sumScore').textContent = String(state.score);
    if (el('sumHigh')) el('sumHigh').textContent = String(state.highScore);
    if (el('sumAcc')) el('sumAcc').textContent = `${acc}%`;
    el('shooterSummary')?.classList.remove('hidden');

    const missedWrap = el('sumMissedWrap');
    const missedList = el('sumMissedList');
    if (missedWrap && missedList) {
      if (state.missedWords.length) {
        missedWrap.classList.remove('hidden');
        const unique = [...new Map(state.missedWords.map(w => [w.id, w])).values()];
        missedList.innerHTML = unique.map(w =>
          `<span class="shooter-missed-chip">${escapeHtml(w.en)} · ${escapeHtml(w.vi)}</span>`
        ).join('');
      } else {
        missedWrap.classList.add('hidden');
      }
    }

    if (el('shooterOverlayBtn')) el('shooterOverlayBtn').textContent = 'Play Again';
    el('shooterOverlay')?.classList.remove('hidden');
    updateHUD();
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function destroyTarget(target) {
    SFX.shoot();
    SFX.hit();
    state.speak(target.item.en);
    state.turretRecoil = 10;

    const startX = state.canvas.width / 2;
    const startY = state.canvas.height - 24;
    state.lasers.push({ x1: startX, y1: startY, x2: target.x, y2: target.y, life: 1 });

    const particleColors = ['#84c2b3', '#d4b882', '#edf2ee'];
    for (let i = 0; i < 20; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 1.6 + Math.random() * 4.5;
      state.particles.push({
        x: target.x,
        y: target.y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        r: 2.5 + Math.random() * 3,
        color: particleColors[i % particleColors.length],
        life: 1
      });
    }

    const pts = 50 * state.combo;
    state.score += pts;
    state.kills += 1;
    state.combo = Math.min(state.combo + 1, 10);
    state.wave = Math.floor(state.kills / 5) + 1;
    if (state.score > state.highScore) {
      state.highScore = state.score;
      localStorage.setItem(HIGH_SCORE_KEY, String(state.highScore));
    }

    const comboText = state.combo > 2 ? ` · x${state.combo}` : '';
    state.popups.push({ x: target.x, y: target.y, text: `+${pts}${comboText}`, color: '#d4b882', life: 1.1 });

    state.targets = state.targets.filter(t => t !== target);
    state.lockedTarget = null;
    if (state.input) state.input.value = '';
    if (el('shooterHintDisplay')) el('shooterHintDisplay').textContent = '';
    if (el('shooterLockStatus')) el('shooterLockStatus').textContent = `Cleared: ${target.item.en} — ${target.item.vi}`;
    updateHUD();

    if (state.targets.length === 0) {
      spawnTarget();
      state.spawnTimer = 0;
    }
  }

  function evaluateInput() {
    if (!state.running || state.paused || !state.input) return;
    const norm = normalizeAnswer(state.input.value);
    state.input.classList.remove('error');

    if (!norm) {
      state.lockedTarget = null;
      if (el('shooterLockStatus')) el('shooterLockStatus').textContent = 'Type the matching word to lock on and fire.';
      return;
    }

    state.keystrokesTotal += 1;
    const sorted = [...state.targets].sort((a, b) => b.y - a.y);
    const exact = sorted.find(t => t.validAnswers.includes(norm));
    if (exact) {
      state.keystrokesValid += 1;
      destroyTarget(exact);
      return;
    }

    const prefix = sorted.find(t => t.validAnswers.some(ans => ans.startsWith(norm)));
    if (prefix) {
      state.keystrokesValid += 1;
      state.lockedTarget = prefix;
      SFX.tick();
      state.sparks.push({ x1: state.canvas.width / 2, y1: state.canvas.height - 24, x2: prefix.x, y2: prefix.y, life: 1 });
      if (el('shooterLockStatus')) el('shooterLockStatus').textContent = `Locked on "${prefix.displayLabel}" — keep typing…`;
    } else {
      state.lockedTarget = null;
      state.input.classList.add('error', 'shooter-shake');
      setTimeout(() => state.input?.classList.remove('shooter-shake'), 280);
      if (el('shooterLockStatus')) el('shooterLockStatus').textContent = 'No match — press Backspace or Esc to clear.';
    }
  }

  function revealHint() {
    if (!state.running || state.paused || !state.targets.length) return;
    const lowest = [...state.targets].sort((a, b) => b.y - a.y)[0];
    const ans = state.mode === 'en2vi' ? lowest.item.vi : lowest.item.en;
    const hint = ans.slice(0, Math.min(3, ans.length));
    if (el('shooterHintDisplay')) el('shooterHintDisplay').textContent = `Hint: "${hint}…" (${ans.length} chars)`;
    state.input?.focus();
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function loop(now) {
    if (!state.running) return;
    if (state.paused) {
      state.rafId = requestAnimationFrame(loop);
      return;
    }
    const dt = Math.min(0.05, (now - state.lastTime) / 1000);
    state.lastTime = now;

    const maxTargets = state.mode === 'audio2en' ? 1 : Math.min(4, 2 + Math.floor(state.wave / 2));
    const spawnInterval = Math.max(1.9, 3.6 - state.wave * 0.2) / speedMultiplier();
    state.spawnTimer += dt;
    if (state.targets.length < maxTargets && (state.targets.length === 0 || state.spawnTimer >= spawnInterval)) {
      spawnTarget();
      state.spawnTimer = 0;
    }

    const ctx = state.ctx;
    const w = state.canvas.width;
    const h = state.canvas.height;

    ctx.save();
    if (state.shakeTime > 0) {
      state.shakeTime -= dt;
      ctx.translate((Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7);
    }

    // Calm study-slate canvas background with subtle dot grid
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#222e35');
    grad.addColorStop(1, '#2a3840');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(246, 245, 241, 0.06)';
    for (let gx = 24; gx < w; gx += 36) {
      for (let gy = 24; gy < h - 44; gy += 36) {
        ctx.fillRect(gx, gy, 1.5, 1.5);
      }
    }

    // Defense line
    ctx.strokeStyle = 'rgba(214, 128, 122, 0.48)';
    ctx.setLineDash([7, 6]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, h - 44);
    ctx.lineTo(w, h - 44);
    ctx.stroke();
    ctx.setLineDash([]);

    const tx = w / 2;
    const ty = h - 20;

    for (let i = state.targets.length - 1; i >= 0; i--) {
      const t = state.targets[i];
      t.wobble += dt * 2.4;
      t.x += t.vx * dt;
      t.y += t.vy * dt;

      const labelFont = state.mode === 'en2vi'
        ? `500 ${t.displayLabel.length > 16 ? 14 : 16}px Georgia, "Times New Roman", serif`
        : `600 ${t.displayLabel.length > 18 ? 13 : 14}px Manrope, system-ui, sans-serif`;
      ctx.font = labelFont;
      const textWidth = ctx.measureText(t.displayLabel).width;
      const boxW = Math.max(112, Math.min(260, textWidth + 32));
      const boxH = 40;
      const halfW = boxW / 2;

      if (t.x < halfW + 12) { t.x = halfW + 12; t.vx = Math.abs(t.vx); }
      if (t.x > w - halfW - 12) { t.x = w - halfW - 12; t.vx = -Math.abs(t.vx); }

      if (t.y > h - 44) {
        SFX.miss();
        state.hearts -= 1;
        state.combo = 1;
        state.shakeTime = 0.22;
        state.missedWords.push(t.item);
        state.popups.push({ x: Math.min(w - 90, Math.max(90, t.x)), y: h - 68, text: `Missed: ${t.item.en}`, color: '#e59a94', life: 1.25 });
        if (state.lockedTarget === t) state.lockedTarget = null;
        state.targets.splice(i, 1);
        updateHUD();
        if (state.hearts <= 0) {
          ctx.restore();
          endGame();
          return;
        }
        continue;
      }

      const isLocked = state.lockedTarget === t;
      if (isLocked) {
        ctx.save();
        ctx.strokeStyle = 'rgba(212, 184, 130, 0.55)';
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(t.x, t.y);
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(t.x, t.y + Math.sin(t.wobble) * 2);
      ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 3;
      drawRoundedRect(ctx, -halfW, -boxH / 2, boxW, boxH, 12);
      ctx.fillStyle = isLocked ? '#f5f1e8' : '#ffffff';
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.strokeStyle = isLocked ? '#b89b64' : '#617b70';
      ctx.lineWidth = isLocked ? 2.5 : 1.5;
      ctx.stroke();

      ctx.fillStyle = '#26343c';
      ctx.font = labelFont;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(t.displayLabel, 0, 1, boxW - 20);
      ctx.restore();
    }

    for (let i = state.sparks.length - 1; i >= 0; i--) {
      const sp = state.sparks[i];
      sp.life -= dt * 8;
      if (sp.life <= 0) { state.sparks.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = sp.life * 0.65;
      ctx.strokeStyle = '#d4b882';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sp.x1, sp.y1);
      ctx.lineTo(sp.x2, sp.y2);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = state.lasers.length - 1; i >= 0; i--) {
      const l = state.lasers[i];
      l.life -= dt * 5;
      if (l.life <= 0) { state.lasers.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = l.life;
      ctx.strokeStyle = '#84c2b3';
      ctx.lineWidth = 5 * l.life;
      ctx.beginPath();
      ctx.moveTo(l.x1, l.y1);
      ctx.lineTo(l.x2, l.y2);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= dt * 2.4;
      if (p.life <= 0) { state.particles.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (let i = state.popups.length - 1; i >= 0; i--) {
      const pop = state.popups[i];
      pop.y -= 36 * dt;
      pop.life -= dt * 1.1;
      if (pop.life <= 0) { state.popups.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.min(1, pop.life);
      ctx.fillStyle = pop.color;
      ctx.font = '700 15px Manrope, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    }

    const aimTarget = state.lockedTarget || (state.targets.length ? [...state.targets].sort((a, b) => b.y - a.y)[0] : null);
    const desiredAngle = aimTarget ? Math.atan2(aimTarget.y - ty, aimTarget.x - tx) : -Math.PI / 2;
    state.turretAngle += (desiredAngle - state.turretAngle) * Math.min(1, dt * 12);
    if (state.turretRecoil > 0) state.turretRecoil = Math.max(0, state.turretRecoil - dt * 50);

    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(state.turretAngle);
    ctx.fillStyle = '#5fa394';
    ctx.fillRect(-state.turretRecoil * 0.5, -5, 30, 10);
    ctx.fillStyle = '#d4b882';
    ctx.fillRect(24 - state.turretRecoil * 0.5, -3.5, 7, 7);
    ctx.restore();

    ctx.fillStyle = '#355f56';
    ctx.beginPath();
    ctx.arc(tx, ty, 18, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = '#84c2b3';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();
    state.rafId = requestAnimationFrame(loop);
  }

  function render(container, options = {}) {
    state.container = container;
    if (options.getLessons) state.getLessons = options.getLessons;
    if (options.speak) state.speak = options.speak;

    const lessons = state.getLessons() || [];
    const lessonOptions = lessons
      .filter(d => (d.words || []).some(w => w && w.en && w.vi))
      .map(d => `<option value="${escapeHtml(d.id)}" ${state.lessonId === d.id ? 'selected' : ''}>${escapeHtml(d.name)} (${(d.words || []).length})</option>`)
      .join('');
    const starterNotice = isUsingStarter()
      ? 'Using 12 starter words. Add your own vocabulary in Learning Hub to practice your list.'
      : `Practicing ${getWordPool().length} words from your library.`;

    container.innerHTML = `
      <div class="shooter-shell">
        <div class="shooter-bar">
          <div class="shooter-group">
            <span class="shooter-label">Mode</span>
            <button type="button" class="shooter-pill ${state.mode === 'vi2en' ? 'active' : ''}" data-smode="vi2en">Vietnamese → Type EN</button>
            <button type="button" class="shooter-pill ${state.mode === 'en2vi' ? 'active' : ''}" data-smode="en2vi">English → Type VI</button>
            <button type="button" class="shooter-pill ${state.mode === 'audio2en' ? 'active' : ''}" data-smode="audio2en">Listen → Type EN</button>
          </div>
          <div class="shooter-group">
            <select id="shooterLesson" class="select" aria-label="Lesson scope">
              <option value="all" ${state.lessonId === 'all' ? 'selected' : ''}>All lessons</option>
              ${lessonOptions}
            </select>
            <select id="shooterSpeed" class="select" aria-label="Speed">
              <option value="easy" ${state.speed === 'easy' ? 'selected' : ''}>Slow</option>
              <option value="medium" ${state.speed === 'medium' ? 'selected' : ''}>Normal</option>
              <option value="fast" ${state.speed === 'fast' ? 'selected' : ''}>Fast</option>
            </select>
            <button type="button" id="shooterSoundBtn" class="btn btn-s">${SFX.enabled ? 'Sound: On' : 'Sound: Off'}</button>
          </div>
        </div>

        <div class="shooter-arena">
          <div class="shooter-hud">
            <div class="shooter-stats">
              <span class="shooter-hearts" id="shooterHearts">♥♥♥♥♥</span>
              <span>Score: <strong id="shooterScore">0</strong></span>
              <span>Combo: <strong id="shooterCombo">x1</strong></span>
              <span>Wave: <strong id="shooterWave">1</strong></span>
              <span>Best: <strong id="shooterHighScore">${state.highScore}</strong></span>
            </div>
            <div class="shooter-group">
              <button type="button" id="shooterReplayAudio" class="btn btn-s hidden">Replay Audio</button>
              <button type="button" id="shooterPauseBtn" class="btn btn-s hidden">Pause</button>
              <button type="button" id="shooterStartBtn" class="btn btn-p">Start</button>
            </div>
          </div>

          <div class="shooter-stage" id="shooterStage">
            <canvas id="shooterCanvas"></canvas>
            <div class="shooter-toast" id="shooterToast">Type to shoot</div>
            <div class="shooter-overlay" id="shooterOverlay">
              <h2 id="shooterOverlayTitle">Vocabulary Shooter</h2>
              <p id="shooterOverlayDesc">${escapeHtml(starterNotice)}</p>
              <div class="shooter-summary hidden" id="shooterSummary">
                <div class="shooter-sum-grid">
                  <div class="shooter-sum-cell"><span>Score</span><strong id="sumScore">0</strong></div>
                  <div class="shooter-sum-cell"><span>Best</span><strong id="sumHigh">${state.highScore}</strong></div>
                  <div class="shooter-sum-cell"><span>Accuracy</span><strong id="sumAcc">100%</strong></div>
                </div>
                <div id="sumMissedWrap" class="hidden">
                  <div class="shooter-label" style="color:#e59a94;margin-bottom:6px">Missed words</div>
                  <div id="sumMissedList" class="shooter-missed-list"></div>
                </div>
              </div>
              <button type="button" id="shooterOverlayBtn" class="btn btn-p">Start Practice</button>
            </div>
          </div>

          <div class="shooter-controls">
            <div class="shooter-input-row">
              <div class="shooter-input-wrap">
                <input id="shooterInput" class="input" type="text" autocomplete="off" spellcheck="false" placeholder="Type the matching word to lock on and shoot...">
                <button type="button" id="shooterClearBtn" class="shooter-clear-btn" title="Clear (Esc)">Esc</button>
              </div>
              <button type="button" id="shooterHintBtn" class="btn btn-s" title="Hint (Tab)">Hint (Tab)</button>
            </div>
            <div class="shooter-status-row">
              <span id="shooterLockStatus">Type the matching word to lock on and fire.</span>
              <span id="shooterHintDisplay"></span>
            </div>
          </div>
        </div>
      </div>
    `;

    state.canvas = el('shooterCanvas');
    state.ctx = state.canvas.getContext('2d');
    state.stage = el('shooterStage');
    state.input = el('shooterInput');

    if (!state.mounted) {
      root.addEventListener('resize', resizeCanvas);
      state.mounted = true;
    }
    resizeCanvas();

    container.querySelectorAll('[data-smode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.mode = btn.getAttribute('data-smode');
        container.querySelectorAll('[data-smode]').forEach(b => b.classList.toggle('active', b === btn));
        if (state.running) startGame();
      });
    });

    el('shooterLesson')?.addEventListener('change', e => {
      state.lessonId = e.target.value;
      if (state.running) startGame();
      else if (el('shooterOverlayDesc')) {
        el('shooterOverlayDesc').textContent = isUsingStarter()
          ? 'Using 12 starter words. Add your own vocabulary in Learning Hub to practice your list.'
          : `Practicing ${getWordPool().length} words from your selected scope.`;
      }
    });

    el('shooterSpeed')?.addEventListener('change', e => {
      state.speed = e.target.value;
    });

    el('shooterSoundBtn')?.addEventListener('click', () => {
      SFX.enabled = !SFX.enabled;
      localStorage.setItem(SOUND_KEY, SFX.enabled ? '1' : '0');
      const btn = el('shooterSoundBtn');
      if (btn) btn.textContent = SFX.enabled ? 'Sound: On' : 'Sound: Off';
    });

    el('shooterStartBtn')?.addEventListener('click', startGame);
    el('shooterOverlayBtn')?.addEventListener('click', () => {
      if (state.running && state.paused) togglePause();
      else startGame();
    });
    el('shooterPauseBtn')?.addEventListener('click', togglePause);
    el('shooterReplayAudio')?.addEventListener('click', () => {
      if (state.targets[0]) state.speak(state.targets[0].item.en);
      state.input?.focus();
    });
    el('shooterClearBtn')?.addEventListener('click', () => {
      if (!state.input) return;
      state.input.value = '';
      evaluateInput();
      state.input.focus();
    });
    el('shooterHintBtn')?.addEventListener('click', revealHint);

    state.canvas?.addEventListener('pointerdown', () => {
      state.input?.focus();
      if (state.running && !state.paused) {
        if (state.mode === 'audio2en' && state.targets[0]) {
          state.speak(state.targets[0].item.en);
          showToast('Replaying audio — type to shoot');
        } else {
          showToast('Type the word to shoot');
        }
      }
    });

    state.input?.addEventListener('input', evaluateInput);
    state.input?.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        state.input.value = '';
        evaluateInput();
      } else if (e.key === 'Tab') {
        e.preventDefault();
        revealHint();
      }
    });
  }

  root.VocabShooter = {
    render,
    stop: stopGame,
    _internal: { normalizeAnswer, acceptedVietnamese, validAnswersFor, STARTER_WORDS }
  };
})(typeof window !== 'undefined' ? window : globalThis);
