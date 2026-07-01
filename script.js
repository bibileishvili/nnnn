/* =========================================================
   NANUKA ❤️ — script.js
   Organized into small, focused functions.
   ========================================================= */

/* ---------------------------------------------------------
   1. STARFIELD (canvas) — thousands of tiny twinkling stars
   --------------------------------------------------------- */
function initStarfield() {
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    buildStars();
  }

  function buildStars() {
    const count = Math.floor((width * height) / 3200); // density scales with screen size
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.3,
        baseAlpha: Math.random() * 0.6 + 0.3,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  let boostUntil = 0; // used to make stars sparkle brighter temporarily

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    const boost = time < boostUntil ? 0.5 : 0;
    for (const s of stars) {
      const twinkle = Math.sin(time * s.twinkleSpeed + s.phase) * 0.35;
      const alpha = Math.min(1, Math.max(0.1, s.baseAlpha + twinkle + boost));
      ctx.beginPath();
      ctx.fillStyle = `rgba(255, 248, 231, ${alpha})`;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(draw);

  // expose a way to temporarily boost star brightness ("stars sparkle brighter")
  window.__boostStars = (durationMs) => {
    boostUntil = performance.now() + durationMs;
  };
}

/* ---------------------------------------------------------
   2. SHOOTING STARS — appear randomly at random positions
   --------------------------------------------------------- */
function initShootingStars() {
  const container = document.getElementById('shootingStars');

  function spawnShootingStar() {
    const star = document.createElement('div');
    star.className = 'shooting-star';
    star.style.top = Math.random() * 50 + '%';
    star.style.left = Math.random() * 60 + 40 + '%';
    container.appendChild(star);
    setTimeout(() => star.remove(), 1500);
  }

  function loop() {
    spawnShootingStar();
    const nextDelay = 2500 + Math.random() * 4000; // random interval
    setTimeout(loop, nextDelay);
  }

  setTimeout(loop, 1500);
}

/* ---------------------------------------------------------
   3. AMBIENT GLOWING PARTICLES — slow drifting light specks
   --------------------------------------------------------- */
function initAmbientParticles() {
  const container = document.getElementById('particles');
  const total = window.innerWidth < 640 ? 18 : 32;

  for (let i = 0; i < total; i++) {
    const p = document.createElement('div');
    p.className = 'glow-particle';
    const size = Math.random() * 5 + 2;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.bottom = -20 + 'px';
    p.style.animationDuration = (Math.random() * 12 + 10) + 's';
    p.style.animationDelay = (Math.random() * 12) + 's';
    container.appendChild(p);
  }
}

/* ---------------------------------------------------------
   4. AUDIO PLAYBACK — plays local mp3 files, no configuration
   --------------------------------------------------------- */
function playSound(audioElement) {
  if (!audioElement) return;
  try {
    audioElement.currentTime = 0;
    const playPromise = audioElement.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        /* autoplay-policy or missing file — fail silently, don't break the UI */
      });
    }
  } catch (e) {
    /* ignore playback errors so the experience never breaks */
  }
}

/* ---------------------------------------------------------
   5. BUTTON RIPPLE + BOUNCE EFFECT
   --------------------------------------------------------- */
function attachRippleEffect(button) {
  button.addEventListener('click', (e) => {
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height) * 1.2;
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);

    button.classList.remove('bounce');
    void button.offsetWidth; // restart animation
    button.classList.add('bounce');
  });
}

/* ---------------------------------------------------------
   6. HEART EXPLOSION + CONFETTI (for the "მიყვარვარ" celebration)
   --------------------------------------------------------- */
function getFxLayer() {
  let layer = document.getElementById('fxLayer');
  if (!layer) {
    layer = document.createElement('div');
    layer.id = 'fxLayer';
    layer.className = 'fx-layer';
    document.body.appendChild(layer);
  }
  return layer;
}

function explodeHearts(count = 28) {
  const layer = getFxLayer();
  const hearts = ['❤️', '💖', '💕', '💗', '✨'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'heart-particle';
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.left = Math.random() * 100 + '%';
    el.style.bottom = '-20px';
    el.style.setProperty('--drift', (Math.random() * 200 - 100) + 'px');
    el.style.animationDelay = (Math.random() * 0.6) + 's';
    el.style.fontSize = (16 + Math.random() * 20) + 'px';
    layer.appendChild(el);
    setTimeout(() => el.remove(), 3400);
  }
}

function dropConfetti(count = 60) {
  const layer = getFxLayer();
  const colors = ['#ff6fd8', '#7b2ff7', '#ffd166', '#7fdbff', '#ffffff'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.left = Math.random() * 100 + '%';
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.animationDuration = (2 + Math.random() * 1.6) + 's';
    el.style.animationDelay = (Math.random() * 0.5) + 's';
    el.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    layer.appendChild(el);
    setTimeout(() => el.remove(), 4200);
  }
}

/* ---------------------------------------------------------
   7. POPUP CONTROLS
   --------------------------------------------------------- */
function showPopup(popupEl) {
  popupEl.classList.add('show');
}

function hidePopup(popupEl) {
  popupEl.classList.remove('show');
}

/* ---------------------------------------------------------
   8. "მიყვარვარ" BUTTON HANDLER
   --------------------------------------------------------- */
function handleLoveClick() {
  const audio = document.getElementById('audioGood');
  playSound(audio);

  explodeHearts(30);
  dropConfetti(55);
  if (window.__boostStars) window.__boostStars(2500);

  const popup = document.getElementById('popupLove');
  setTimeout(() => showPopup(popup), 350);
}

/* ---------------------------------------------------------
   9. "თუ" BUTTON HANDLER — freeze, shake, funny popup
   --------------------------------------------------------- */
function handleTuClick() {
  const audio = document.getElementById('audioAh');
  playSound(audio);

  const scene = document.getElementById('scene');
  const question = document.getElementById('question');
  const buttons = document.getElementById('buttons');

  // "freeze" the page for ~1s by disabling pointer events
  scene.style.pointerEvents = 'none';

  setTimeout(() => {
    question.classList.remove('shake');
    void question.offsetWidth;
    question.classList.add('shake');

    const popup = document.getElementById('popupTu');
    showPopup(popup);

    setTimeout(() => {
      hidePopup(popup);
      scene.style.pointerEvents = 'auto';
    }, 2000);
  }, 1000);
}

/* ---------------------------------------------------------
   10. "შოკოლადი" BUTTON HANDLER — dramatic zoom stage
   --------------------------------------------------------- */
function handleChocolateClick() {
  const audio = document.getElementById('audioSideEye');
  playSound(audio);

  const stageQuestion = document.getElementById('stage-question');
  const stageChocolate = document.getElementById('stage-chocolate');
  const screenDim = document.getElementById('screenDim');
  const chocImage = document.getElementById('chocImage');
  const retryBtn = document.getElementById('btnRetry');

  screenDim.classList.add('active');

  stageQuestion.classList.add('stage--hidden');
  stageChocolate.classList.remove('stage--hidden');

  // restart the zoom/rotate animation
  chocImage.style.animation = 'none';
  void chocImage.offsetWidth;
  chocImage.style.animation = '';

  retryBtn.style.visibility = 'hidden';
  retryBtn.classList.remove('show-retry');

  setTimeout(() => {
    retryBtn.style.visibility = 'visible';
  }, 3000);
}

/* ---------------------------------------------------------
   11. RETURN TO QUESTION (from chocolate stage)
   --------------------------------------------------------- */
function handleRetryClick() {
  const stageQuestion = document.getElementById('stage-question');
  const stageChocolate = document.getElementById('stage-chocolate');
  const screenDim = document.getElementById('screenDim');

  screenDim.classList.remove('active');
  stageChocolate.classList.add('stage--hidden');
  stageQuestion.classList.remove('stage--hidden');
}

/* ---------------------------------------------------------
   12. INIT — wire everything up
   --------------------------------------------------------- */
function init() {
  initStarfield();
  initShootingStars();
  initAmbientParticles();

  const btnLove = document.getElementById('btnLove');
  const btnTu = document.getElementById('btnTu');
  const btnChoc = document.getElementById('btnChoc');
  const btnRetry = document.getElementById('btnRetry');
  const closeLovePopup = document.getElementById('closeLovePopup');
  const popupLove = document.getElementById('popupLove');

  [btnLove, btnTu, btnChoc, btnRetry].forEach(attachRippleEffect);

  btnLove.addEventListener('click', handleLoveClick);
  btnTu.addEventListener('click', handleTuClick);
  btnChoc.addEventListener('click', handleChocolateClick);
  btnRetry.addEventListener('click', handleRetryClick);

  closeLovePopup.addEventListener('click', () => hidePopup(popupLove));
  popupLove.addEventListener('click', (e) => {
    if (e.target === popupLove) hidePopup(popupLove);
  });
}

document.addEventListener('DOMContentLoaded', init);
