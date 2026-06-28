/* =====================================================
   PARA CASSANDRA — script.js
   Transiciones · Corazones · Confeti · Estrellas
   ===================================================== */

/* ── Corazones flotantes permanentes ─────────────────── */
(function spawnFloatingHearts() {
  const container = document.getElementById('hearts-container');
  const symbols = ['❤️','💕','💗','💖','💓','🌸','✨','💝'];

  function spawnHeart() {
    const el = document.createElement('span');
    el.className = 'float-heart';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = Math.random() * 100 + 'vw';
    const dur = 6 + Math.random() * 8;
    el.style.animationDuration = dur + 's';
    el.style.animationDelay    = Math.random() * 3 + 's';
    el.style.fontSize          = (0.9 + Math.random() * 1.1) + 'rem';
    container.appendChild(el);
    setTimeout(() => el.remove(), (dur + 3) * 1000);
  }

  // Initial burst
  for (let i = 0; i < 14; i++) {
    setTimeout(spawnHeart, i * 350);
  }
  // Continuous spawn
  setInterval(spawnHeart, 900);
})();

/* ── Screen navigation ───────────────────────────────── */
function goTo(id) {
  const current = document.querySelector('.screen.active');
  const next    = document.getElementById(id);
  if (!next || current === next) return;

  // Exit current
  current.classList.add('exit');
  current.classList.remove('active');

  setTimeout(() => {
    current.classList.remove('exit');

    // Reset reveal-text animations on the new screen
    next.querySelectorAll('.reveal-text').forEach(el => {
      el.style.animation = 'none';
      void el.offsetWidth; // reflow
      el.style.animation = '';
    });

    next.classList.add('active');

    // Special setups per screen
    if (id === 'screen-final') setupFinalScreen();
    if (id === 'screen-yes-final') startExplosion();
  }, 400);
}

/* ── Pantalla 0 — Pregunta de apertura ──────────────── */
function handleOpen(answer) {
  if (answer === 'yes') {
    goTo('screen-0c');
  } else {
    goTo('screen-0b');
  }
}

/* ── Pantalla final — configurar estrellas ─────────────── */
function setupFinalScreen() {
  const bg = document.getElementById('stars-bg');
  if (!bg || bg.dataset.ready) return;
  bg.dataset.ready = 'true';

  for (let i = 0; i < 55; i++) {
    const star = document.createElement('div');
    star.className = 'star-dot';
    const size = 3 + Math.random() * 5;
    star.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation-duration: ${1.5 + Math.random() * 2.5}s;
      animation-delay: ${Math.random() * 2}s;
    `;
    bg.appendChild(star);
  }
}

/* ── Respuesta final: SÍ ─────────────────────────────── */
function handleFinalYes() {
  goTo('screen-yes-final');
}

function startExplosion() {
  launchConfetti();
  spawnBigHearts();
}

/* Confeti de colores */
function launchConfetti() {
  const container = document.getElementById('confetti-container');
  container.style.display = 'block';

  const colors = ['#e91e63','#f06292','#f8bbd0','#f9c74f','#fff','#ad1457','#fce4ec','#c2185b'];
  const count  = 160;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      const size = 6 + Math.random() * 10;
      piece.style.cssText = `
        left: ${Math.random() * 100}vw;
        width: ${size}px;
        height: ${size}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        animation-duration: ${2 + Math.random() * 2.5}s;
        animation-delay: 0s;
      `;
      container.appendChild(piece);
      setTimeout(() => piece.remove(), 5000);
    }, i * 18);
  }

  // Segunda oleada
  setTimeout(() => {
    for (let i = 0; i < 80; i++) {
      setTimeout(() => {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        const size = 5 + Math.random() * 8;
        piece.style.cssText = `
          left: ${Math.random() * 100}vw;
          width: ${size}px;
          height: ${size}px;
          background: ${colors[Math.floor(Math.random() * colors.length)]};
          border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
          animation-duration: ${2 + Math.random() * 3}s;
        `;
        container.appendChild(piece);
        setTimeout(() => piece.remove(), 5000);
      }, i * 25);
    }
  }, 1400);
}

/* Corazones grandes para la explosión */
function spawnBigHearts() {
  const container = document.getElementById('big-hearts-rain');
  if (!container) return;

  const symbols = ['❤️','💖','💗','💕','💓','🌹','✨','💝','😍'];

  function spawnOne() {
    const el = document.createElement('span');
    el.className = 'big-heart';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = Math.random() * 100 + '%';
    const dur = 2.5 + Math.random() * 2;
    el.style.animationDuration = dur + 's';
    el.style.fontSize = (1.5 + Math.random() * 2) + 'rem';
    container.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000 + 500);
  }

  // Ráfaga inicial
  for (let i = 0; i < 20; i++) {
    setTimeout(spawnOne, i * 120);
  }
  // Continuo por 8 segundos
  const interval = setInterval(spawnOne, 220);
  setTimeout(() => clearInterval(interval), 8000);
}

/* ── Respuesta final: NECESITO PENSARLO ─────────────── */
function handleFinalMaybe() {
  goTo('screen-maybe');
}

/* ── Preload fonts hint ──────────────────────────────── */
document.fonts.ready.then(() => {
  document.body.classList.add('fonts-loaded');
});
