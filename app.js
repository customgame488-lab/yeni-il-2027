/**
 * 2027 Yeni İl Dilək & Sürpriz Kapsulu
 *
 * KONFİQURASİYA (İstəyə bağlı):
 * 1) Cavabların avtomatik e-poçtunuza gəlməsi üçün https://formspree.io saytında
 *    pulsuz forma yaradın və aldığınız linki aşağıdakı FORMSPREE_URL dəyişəninə yazın.
 *    Məs: 'https://formspree.io/f/xabcdefg'
 * 2) İstəsəniz WhatsApp nömrənizi (ölkə kodu ilə, "+" işarəsi olmadan) əlavə edin ki,
 *    "WhatsApp-la Göndər" düyməsi birbaşa sizin çatınızı açsın. Məs: '994501234567'
 */
const CONFIG = {
  FORMSPREE_URL: '',
  WHATSAPP_PHONE: '',
  TARGET_YEAR_ISO: '2027-01-01T00:00:00'
};

const ENERGY_PROFILES = {
  'Macəra & Səyahət': {
    emoji: '✈️',
    month: 'İyun',
    symbol: 'Qızıl Kompas',
    motto: '«Yeni üfüqlər, gözlənilməz yollar və ömürlük xatırlayacağın səyahətlər 2027-də səni gözləyir.»'
  },
  'Hüzur & Rahatlıq': {
    emoji: '🕯️',
    month: 'Aprel',
    symbol: 'İsti Şam İşığı',
    motto: '«Ruhunu dincəldən sakit günlər, səmimi söhbətlər və daxili balans bu ilin ən gözəl hədiyyəsi olacaq.»'
  },
  'Stil & Parıltı': {
    emoji: '✨',
    month: 'May',
    symbol: 'Parlaq Qütb Ulduzu',
    motto: '«Zərifliyin və özgüvəninlə hər məkanı işıqlandıracağın, gözəl sürprizlərlə dolu bir il gəlir.»'
  },
  'Uğur & Yenilik': {
    emoji: '🚀',
    month: 'Sentyabr',
    symbol: 'Qızıl Açar',
    motto: '«Cəsarətli addımlar, yeni qapılar və fəxr edəcəyin böyük uğurlar 2027-də sənin tərəfindədir.»'
  }
};

const INSPIRATION_WISHES = [
  { icon: '✨', text: 'Yeni ildə daha çox daxili hüzur və səmimi gülüşlər.' },
  { icon: '✈️', text: 'Sevdiklərimlə birlikdə yeni bir ölkəyə səyahət etmək.' },
  { icon: '📚', text: 'Bütün imtahanlardan və layihələrdən yüksək nəticə toplamaq.' },
  { icon: '☕', text: 'Sakit səhərlər, dadlı kofe və tələsmədən yaşanan anlar.' },
  { icon: '🎁', text: 'Gözlənilməz kiçik sürprizlərlə dolu sevinc dolu günlər.' },
  { icon: '🌟', text: 'Özümə daha çox vaxt ayırmaq və yeni bir hobbi öyrənmək.' },
  { icon: '❄️', text: 'Qarlı bir axşamda isti çay və gözəl musiqi dinləmək.' },
  { icon: '💛', text: 'Ailəm və yaxınlarım üçün sağlamlıq, bərəkət və xoşbəxtlik.' },
  { icon: '🚀', text: 'Karyeramda və şəxsi inkişafımda böyük bir addım atmaq.' },
  { icon: '🎨', text: 'Yaradıcı fikirlərimi gerçəkləşdirmək və cəsarətli olmaq.' },
  { icon: '🌊', text: 'Yayda dəniz kənarında gün batımını izləmək.' },
  { icon: '🎄', text: '2027-nin hər ayında şükür edəcək gözəl səbəblər tapmaq.' }
];

const state = {
  currentQuestion: 1,
  totalQuestions: 4,
  soundEnabled: false,
  audioCtx: null,
  answers: {
    name: '',
    energy: '',
    evening: '',
    colors: [],
    colorSwatches: [],
    selectedTags: [],
    magicBox: '',
    specificGift: '',
    bigWish: ''
  }
};

/* ---------- Web Audio API Sound Effects ---------- */
function ensureAudioCtx() {
  if (!state.audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      state.audioCtx = new AudioContextClass();
    }
  }
  if (state.audioCtx && state.audioCtx.state === 'suspended') {
    state.audioCtx.resume();
  }
}

function playTone(freq, duration = 0.16, type = 'sine', volume = 0.06, delay = 0) {
  if (!state.soundEnabled) return;
  ensureAudioCtx();
  if (!state.audioCtx) return;

  const now = state.audioCtx.currentTime + delay;
  const osc = state.audioCtx.createOscillator();
  const gain = state.audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(state.audioCtx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playClickSound() {
  playTone(660, 0.09, 'triangle', 0.045);
}

function playBellChime() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => playTone(n, 0.45, 'sine', 0.06, idx * 0.09));
}

/* ---------- Fairy Lights ---------- */
function initFairyLights() {
  const row = document.getElementById('bulbs-row');
  const colors = ['gold', 'ruby', 'emerald', 'ice'];
  const count = window.innerWidth < 500 ? 12 : 20;
  row.innerHTML = '';

  for (let i = 0; i < count; i++) {
    const bulb = document.createElement('span');
    bulb.className = `bulb ${colors[i % colors.length]}`;
    bulb.style.animationDelay = `${(i % 5) * 0.42}s`;
    row.appendChild(bulb);
  }
}

/* ---------- Snow Globe Sparkles ---------- */
function initGlobeSparkles() {
  const container = document.getElementById('globe-sparkles');
  container.innerHTML = '';
  for (let i = 0; i < 18; i++) {
    const dot = document.createElement('span');
    dot.className = `globe-dot ${i % 4 === 0 ? 'gold-dot' : ''}`;
    dot.style.left = `${8 + Math.random() * 84}%`;
    dot.style.top = `${Math.random() * 40}%`;
    dot.style.animationDelay = `${Math.random() * 3}s`;
    dot.style.animationDuration = `${2.2 + Math.random() * 2}s`;
    container.appendChild(dot);
  }
}

/* ---------- Snowfall Canvas ---------- */
function initSnowCanvas() {
  const canvas = document.getElementById('snow-canvas');
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const flakeCount = Math.min(85, Math.floor((width * height) / 14000));
  const flakes = Array.from({ length: flakeCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 1 + Math.random() * 2.8,
    speedY: 0.45 + Math.random() * 1.15,
    speedX: (Math.random() - 0.5) * 0.55,
    alpha: 0.3 + Math.random() * 0.65,
    phase: Math.random() * Math.PI * 2
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function render() {
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      f.phase += 0.012;
      f.y += f.speedY;
      f.x += f.speedX + Math.sin(f.phase) * 0.35;

      if (f.y > height + 5) {
        f.y = -5;
        f.x = Math.random() * width;
      }
      if (f.x > width + 5) f.x = -5;
      if (f.x < -5) f.x = width + 5;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 250, 252, ${f.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

/* ---------- Confetti Burst Canvas ---------- */
function launchConfettiBurst() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const palette = ['#ffd700', '#fef08a', '#e11d48', '#34d399', '#7dd3fc', '#ffffff'];
  const pieces = Array.from({ length: 110 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 8.5;
    return {
      x: canvas.width / 2,
      y: canvas.height * 0.36,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3.5,
      size: 5 + Math.random() * 6,
      color: palette[Math.floor(Math.random() * palette.length)],
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 12,
      life: 1
    };
  });

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    for (const p of pieces) {
      if (p.life <= 0) continue;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.vx *= 0.99;
      p.rotation += p.vRot;
      p.life -= 0.011;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    }

    if (alive) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  requestAnimationFrame(animate);
}

/* ---------- 2027 Countdown ---------- */
function initCountdown() {
  const target = new Date(CONFIG.TARGET_YEAR_ISO).getTime();
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-minutes');
  const secsEl = document.getElementById('cd-seconds');
  const labelEl = document.getElementById('countdown-label');

  function update() {
    const diff = target - Date.now();
    if (diff <= 0) {
      labelEl.textContent = '🎉 Xoş Gəldin 2027! Yeni İlin Mübarək!';
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(d).padStart(2, '0');
    hoursEl.textContent = String(h).padStart(2, '0');
    minsEl.textContent = String(m).padStart(2, '0');
    secsEl.textContent = String(s).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* ---------- Screen & Quiz Navigation ---------- */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateQuizStep(stepNum) {
  state.currentQuestion = stepNum;
  document.querySelectorAll('.question-pane').forEach((pane) => {
    pane.classList.toggle('active', Number(pane.dataset.q) === stepNum);
  });

  const percent = Math.round((stepNum / state.totalQuestions) * 100);
  document.getElementById('quiz-step-label').textContent = `Addım ${stepNum} / ${state.totalQuestions}`;
  document.getElementById('quiz-percent').textContent = `${percent}%`;
  document.getElementById('progress-fill').style.width = `${percent}%`;

  const btnNext = document.getElementById('btn-next');
  const btnSubmit = document.getElementById('btn-submit');
  const isLast = stepNum === state.totalQuestions;
  btnNext.hidden = isLast;
  btnSubmit.hidden = !isLast;

  hideFormError();
}

function showFormError(msg) {
  const errEl = document.getElementById('form-error');
  errEl.textContent = msg;
  errEl.hidden = false;
}

function hideFormError() {
  const errEl = document.getElementById('form-error');
  errEl.hidden = true;
  errEl.textContent = '';
  const quizErr = document.getElementById('quiz-error');
  if (quizErr) {
    quizErr.hidden = true;
    quizErr.textContent = '';
  }
}

function showQuizError(msg) {
  const quizErr = document.getElementById('quiz-error');
  quizErr.textContent = msg;
  quizErr.hidden = false;
}

function validateCurrentStep() {
  if (state.currentQuestion === 1 && !state.answers.energy) {
    showQuizError('Zəhmət olmasa 2027 enerjin üçün bir seçim et ✨');
    return false;
  }
  if (state.currentQuestion === 2 && !state.answers.evening) {
    showQuizError('Zəhmət olmasa ideal qış axşamını seç ❄️');
    return false;
  }
  if (state.currentQuestion === 3 && state.answers.colors.length === 0) {
    showQuizError('Ən azı bir rəng tonu seç 🎨');
    return false;
  }
  return true;
}

/* ---------- Summary Formatting & Submission ---------- */
function buildReadableSummary() {
  const a = state.answers;
  const lines = [
    '🎄 2027 Yeni İl Dilək & Sürpriz Cavabları',
    '────────────────────',
    a.name ? `👤 Ad: ${a.name}` : null,
    `✨ 2027 Enerjisi: ${a.energy}`,
    `❄️ İdeal Qış Axşamı: ${a.evening}`,
    `🎨 Sevimli Rənglər: ${a.colors.join(', ')}`,
    a.selectedTags.length ? `🏷️ Seçilən Kateqoriyalar: ${a.selectedTags.join(', ')}` : null,
    `🎁 Sehrli Hədiyyə Qutusu: ${a.magicBox || 'Qeyd edilməyib'}`,
    `💝 Konkret İpucları: ${a.specificGift || 'Qeyd edilməyib'}`,
    `🌟 2027 Böyük Arzusu: ${a.bigWish || 'Qeyd edilməyib'}`
  ].filter(Boolean);

  return lines.join('\n');
}

async function sendToFormspree() {
  const url = (CONFIG.FORMSPREE_URL || '').trim();
  if (!url) {
    return { status: 'local-only' };
  }

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        subject: '2027 Yeni İl Sürpriz & Dilək Cavabı',
        ad: state.answers.name || 'Qeyd edilməyib',
        enerji_2027: state.answers.energy,
        qis_axsami: state.answers.evening,
        reng_tonlari: state.answers.colors.join(', '),
        kateqoriyalar: state.answers.selectedTags.join(', '),
        sehrli_qutu_hediyyesi: state.answers.magicBox,
        konkret_hediyye_ipucu: state.answers.specificGift,
        boyuk_2027_arzusu: state.answers.bigWish,
        tarix: new Date().toLocaleString('az-AZ')
      })
    });

    if (response.ok) {
      return { status: 'sent' };
    }
    return { status: 'error', code: response.status };
  } catch (err) {
    return { status: 'error', message: err.message };
  }
}

function renderDeliveryBanner(result) {
  const banner = document.getElementById('delivery-banner');
  banner.className = 'delivery-banner';

  if (result.status === 'sent') {
    banner.classList.add('success');
    banner.textContent = '✅ Cavabların sürpriz hazırlayana uğurla çatdırıldı! 2027 Enerji Kartın hazırdır ✨';
  } else if (result.status === 'local-only') {
    banner.classList.add('info');
    banner.textContent = '✨ 2027 Enerji Kartın hazırdır! Aşağıdakı «WhatsApp-la Göndər» və ya «Mətni Kopyala» düyməsi ilə ipuclarını birbaşa paylaşa bilərsən.';
  } else {
    banner.classList.add('error');
    banner.textContent = '⚠️ Avtomatik göndərmə zamanı bağlantı xətası oldu. Narahat olma — aşağıdan «WhatsApp-la Göndər» və ya «Mətni Kopyala» ilə paylaşa bilərsən.';
  }
}

function renderEnergyCard() {
  const profile = ENERGY_PROFILES[state.answers.energy] || ENERGY_PROFILES['Stil & Parıltı'];
  document.getElementById('card-symbol').textContent = profile.emoji;
  document.getElementById('card-energy-name').textContent = state.answers.energy;
  document.getElementById('card-motto').textContent = profile.motto;
  document.getElementById('card-month').textContent = profile.month;
  document.getElementById('card-secret-symbol').textContent = profile.symbol;
  document.getElementById('card-evening').textContent = state.answers.evening;

  const dotsWrap = document.getElementById('card-palette-dots');
  dotsWrap.innerHTML = '';
  state.answers.colorSwatches.forEach((hex) => {
    const dot = document.createElement('span');
    dot.className = 'palette-dot';
    dot.style.background = hex;
    dotsWrap.appendChild(dot);
  });
}

function renderInspirationWall() {
  const wall = document.getElementById('wishes-wall');
  wall.innerHTML = '';
  INSPIRATION_WISHES.forEach((item) => {
    const div = document.createElement('div');
    div.className = 'wish-pill';
    div.innerHTML = `<span>${item.icon}</span><p>${item.text}</p>`;
    wall.appendChild(div);
  });
}

/* ---------- Downloadable PNG Energy Card ---------- */
function downloadEnergyCardPng() {
  const profile = ENERGY_PROFILES[state.answers.energy] || ENERGY_PROFILES['Stil & Parıltı'];
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1120;
  const ctx = canvas.getContext('2d');

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, 900, 1120);
  bg.addColorStop(0, '#040b18');
  bg.addColorStop(0.55, '#08222b');
  bg.addColorStop(1, '#102e28');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 900, 1120);

  // Subtle decorative border
  ctx.strokeStyle = '#ffd700';
  ctx.lineWidth = 5;
  ctx.strokeRect(36, 36, 828, 1048);

  // Sparkle dots
  for (let i = 0; i < 45; i++) {
    ctx.beginPath();
    ctx.arc(60 + Math.random() * 780, 60 + Math.random() * 1000, 1.5 + Math.random() * 2.5, 0, Math.PI * 2);
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255,215,0,0.45)' : 'rgba(255,255,255,0.3)';
    ctx.fill();
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd700';
  ctx.font = 'bold 26px system-ui, sans-serif';
  ctx.fillText('✦ 2027 YENİ İL KAPSULU ✦', 450, 125);

  ctx.font = '76px system-ui, sans-serif';
  ctx.fillText(profile.emoji, 450, 230);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 46px Georgia, serif';
  ctx.fillText('2027 Şans & Enerji Kartın', 450, 315);

  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 32px system-ui, sans-serif';
  ctx.fillText(state.answers.energy, 450, 378);

  // Wrapped motto
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'italic 29px Georgia, serif';
  wrapCanvasText(ctx, profile.motto, 450, 470, 700, 44);

  // Info boxes
  drawStatCard(ctx, 90, 645, 340, 140, 'UĞURLU AYIN', profile.month);
  drawStatCard(ctx, 470, 645, 340, 140, 'GİZLİ SİMVOLUN', profile.symbol);
  drawStatCard(ctx, 90, 815, 720, 130, 'İDEAL QIŞ AXŞAMIN', state.answers.evening);

  // Footer
  ctx.fillStyle = 'rgba(203, 213, 225, 0.78)';
  ctx.font = '22px system-ui, sans-serif';
  ctx.fillText('✨ 2027 Yeni İl Dilək & Sürpriz Kapsulu ✨', 450, 1025);

  const link = document.createElement('a');
  link.download = '2027-enerji-kartim.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function drawStatCard(ctx, x, y, w, h, label, value) {
  ctx.fillStyle = 'rgba(255,255,255,0.07)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(255,215,0,0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);

  ctx.fillStyle = '#f5c542';
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.fillText(label, x + w / 2, y + 48);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px system-ui, sans-serif';
  ctx.fillText(value, x + w / 2, y + 98);
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currY = y;

  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currY);
      line = word;
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) ctx.fillText(line, x, currY);
}

/* ---------- Event Listeners ---------- */
function bindEvents() {
  // Sound toggle
  const soundBtn = document.getElementById('sound-toggle');
  soundBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    soundBtn.setAttribute('aria-pressed', String(state.soundEnabled));
    document.getElementById('sound-icon').textContent = state.soundEnabled ? '🔔' : '🔇';
    document.getElementById('sound-label').textContent = state.soundEnabled ? 'Səs: Açıq' : 'Səs: Bağlı';
    if (state.soundEnabled) playBellChime();
  });

  // Snow globe shake
  const globeBtn = document.getElementById('snow-globe');
  globeBtn.addEventListener('click', () => {
    globeBtn.classList.remove('shaking');
    void globeBtn.offsetWidth;
    globeBtn.classList.add('shaking');
    playBellChime();
  });

  // Start game
  document.getElementById('btn-start').addEventListener('click', () => {
    playClickSound();
    showScreen('step-quiz');
    updateQuizStep(1);
  });

  // Single-select option cards (Q1 & Q2)
  document.querySelectorAll('.option-card').forEach((card) => {
    card.addEventListener('click', () => {
      playClickSound();
      hideFormError();
      const group = card.dataset.group;
      const value = card.dataset.value;

      document.querySelectorAll(`.option-card[data-group="${group}"]`).forEach((c) => c.classList.remove('selected'));
      card.classList.add('selected');
      state.answers[group] = value;

      // Smoothly advance after brief highlight
      setTimeout(() => {
        if ((group === 'energy' && state.currentQuestion === 1) || (group === 'evening' && state.currentQuestion === 2)) {
          updateQuizStep(state.currentQuestion + 1);
        }
      }, 240);
    });
  });

  // Multi-select color chips (Q3)
  document.querySelectorAll('.color-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      playClickSound();
      hideFormError();
      chip.classList.toggle('selected');
      const color = chip.dataset.color;
      const swatch = chip.dataset.swatch;
      const idx = state.answers.colors.indexOf(color);
      if (idx === -1) {
        state.answers.colors.push(color);
        state.answers.colorSwatches.push(swatch);
      } else {
        state.answers.colors.splice(idx, 1);
        state.answers.colorSwatches.splice(idx, 1);
      }
    });
  });

  // Inspiration tag pills (Q4)
  document.querySelectorAll('.tag-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      playClickSound();
      pill.classList.toggle('active');
      const tag = pill.dataset.tag;
      const idx = state.answers.selectedTags.indexOf(tag);
      if (idx === -1) {
        state.answers.selectedTags.push(tag);
      } else {
        state.answers.selectedTags.splice(idx, 1);
      }
    });
  });

  // Navigation buttons
  document.getElementById('btn-prev').addEventListener('click', () => {
    playClickSound();
    if (state.currentQuestion === 1) {
      showScreen('step-landing');
    } else {
      updateQuizStep(state.currentQuestion - 1);
    }
  });

  document.getElementById('btn-next').addEventListener('click', () => {
    if (!validateCurrentStep()) return;
    playClickSound();
    updateQuizStep(state.currentQuestion + 1);
  });

  // Submit form
  const submitBtn = document.getElementById('btn-submit');
  submitBtn.addEventListener('click', async () => {
    if (submitBtn.disabled) return;
    state.answers.name = document.getElementById('input-name').value.trim();
    state.answers.magicBox = document.getElementById('input-magic-box').value.trim();
    state.answers.specificGift = document.getElementById('input-specific').value.trim();
    state.answers.bigWish = document.getElementById('input-big-wish').value.trim();

    if (!state.answers.magicBox && !state.answers.specificGift && state.answers.selectedTags.length === 0) {
      showFormError('Zəhmət olmasa heç olmasa bir hədiyyə ipucu yaz və ya etiket seç 🎁');
      return;
    }

    submitBtn.disabled = true;
    hideFormError();
    playBellChime();
    showScreen('step-sealing');

    const [deliveryResult] = await Promise.all([
      sendToFormspree(),
      new Promise((resolve) => setTimeout(resolve, 1650))
    ]);

    submitBtn.disabled = false;
    renderEnergyCard();
    renderDeliveryBanner(deliveryResult);
    renderInspirationWall();
    showScreen('step-result');
    launchConfettiBurst();
    playBellChime();
  });

  // Result buttons
  document.getElementById('btn-download-card').addEventListener('click', () => {
    playClickSound();
    downloadEnergyCardPng();
  });

  document.getElementById('btn-whatsapp').addEventListener('click', () => {
    playClickSound();
    const text = encodeURIComponent(buildReadableSummary());
    const phone = (CONFIG.WHATSAPP_PHONE || '').replace(/\D/g, '');
    const waUrl = phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });

  document.getElementById('btn-copy-summary').addEventListener('click', async () => {
    playClickSound();
    const text = buildReadableSummary();
    try {
      await navigator.clipboard.writeText(text);
      const btn = document.getElementById('btn-copy-summary');
      const oldText = btn.textContent;
      btn.textContent = '✅ Kopyalandı!';
      setTimeout(() => {
        btn.textContent = oldText;
      }, 2000);
    } catch {
      prompt('Mətni kopyalayın:', text);
    }
  });

  document.getElementById('btn-restart').addEventListener('click', () => {
    playClickSound();
    state.answers = {
      name: '',
      energy: '',
      evening: '',
      colors: [],
      colorSwatches: [],
      selectedTags: [],
      magicBox: '',
      specificGift: '',
      bigWish: ''
    };
    document.getElementById('wish-form').reset();
    document.querySelectorAll('.selected, .active').forEach((el) => {
      if (el.classList.contains('option-card') || el.classList.contains('color-chip')) {
        el.classList.remove('selected');
      }
      if (el.classList.contains('tag-pill')) {
        el.classList.remove('active');
      }
    });
    showScreen('step-landing');
  });
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initFairyLights();
  initGlobeSparkles();
  initSnowCanvas();
  initCountdown();
  bindEvents();
});
