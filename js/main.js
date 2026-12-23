/* π/314 · El__Richy ~ AlgoTrader & IA Engineer */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (!reduceMotion) {
  requestAnimationFrame(startParticles);
}

// Liquid Glass: la luz nace donde está el puntero o el dedo; al presionar,
// el vidrio crece y, con el mouse, se deja arrastrar unos píxeles con
// resistencia elástica y vuelve con un rebote (el resorte está en el CSS).
function rubberBand(offset, limit, resistance) {
  const d = Math.abs(offset);
  return Math.sign(offset) * limit * (1 - 1 / ((d * resistance) / limit + 1));
}

document.querySelectorAll('.btn-card').forEach((card) => {
  let pull = null;

  const setLight = (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const release = () => {
    card.classList.remove('is-pressed', 'is-pulling');
    if (pull) {
      pull = null;
      card.style.translate = '';
    }
  };

  card.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    setLight(e);
    card.classList.add('is-pressed');
    if (!reduceMotion && e.pointerType === 'mouse') {
      const size = Math.max(card.offsetWidth, card.offsetHeight);
      pull = {
        x: e.clientX,
        y: e.clientY,
        limit: size <= 72 ? 4 + 0.15 * size : Math.min(10, 3 + 0.04 * size)
      };
      card.classList.add('is-pulling');
    }
  });

  if (canHover) {
    card.addEventListener('pointermove', (e) => {
      setLight(e);
      if (!pull) return;
      const tx = rubberBand(e.clientX - pull.x, pull.limit, 0.55);
      const ty = rubberBand(e.clientY - pull.y, pull.limit, 0.55);
      card.style.translate = `${tx.toFixed(2)}px ${ty.toFixed(2)}px`;
    });
  }

  card.addEventListener('pointerup', release);
  card.addEventListener('pointercancel', release);
  card.addEventListener('pointerleave', release);
  // Arrastrar un enlace abre el "arrastre nativo" y cancela el gesto.
  card.addEventListener('dragstart', (e) => e.preventDefault());
});

document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    copyText(btn.getAttribute('data-copy') || '');
  });
});

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showToast(true)).catch(() => fallbackCopyText(text));
  } else {
    fallbackCopyText(text);
  }
}

function fallbackCopyText(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    showToast(document.execCommand('copy'));
  } catch (err) {
    console.error('No se pudo copiar:', err);
    showToast(false);
  }
  document.body.removeChild(textarea);
}

function showToast(ok) {
  const toast = document.getElementById('toast');
  const msg = document.getElementById('toast-msg');
  if (!toast || !msg) return;
  msg.textContent = ok ? 'Código copiado' : 'No se pudo copiar';
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// En iPhone/iPad, los enlaces con tienda propia de iOS van a App Store.
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) ||
  (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
if (isIOS) {
  document.querySelectorAll('[data-ios-href]').forEach((a) => {
    a.href = a.getAttribute('data-ios-href');
  });
}

const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

function startParticles() {
  const host = document.getElementById('particles');
  if (!host) return;

  const canvas = document.createElement('canvas');
  host.appendChild(canvas);
  const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true });
  if (!ctx) return;

  const mobile = window.innerWidth <= 768;
  const count = mobile ? 18 : 52;
  const linkDist = mobile ? 0 : 160;
  const grabDist = mobile ? 0 : 140;
  const speed = mobile ? 0.4 : 0.55;
  const rgb = '240, 97, 26';

  let w = 0;
  let h = 0;
  let raf = 0;
  let mx = -9999;
  let my = -9999;
  const particles = [];

  function resize() {
    const dpr = mobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const p of particles) {
      p.x = Math.min(Math.max(p.x, 0), w);
      p.y = Math.min(Math.max(p.y, 0), h);
    }
  }

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * (window.innerWidth || 1),
      y: Math.random() * (window.innerHeight || 1),
      vx: (Math.random() - 0.5) * speed,
      vy: (Math.random() - 0.5) * speed
    });
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x <= 0 || p.x >= w) p.vx *= -1;
      if (p.y <= 0 || p.y >= h) p.vy *= -1;

      if (linkDist) {
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = dx * dx + dy * dy;
          const max = linkDist * linkDist;
          if (dist < max) {
            ctx.strokeStyle = `rgba(${rgb}, ${(1 - Math.sqrt(dist) / linkDist) * 0.5})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      if (grabDist) {
        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.hypot(dx, dy);
        if (dist < grabDist) {
          ctx.strokeStyle = `rgba(${rgb}, ${(1 - dist / grabDist) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mx, my);
          ctx.stroke();
        }
      }

      ctx.fillStyle = `rgb(${rgb})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    raf = requestAnimationFrame(tick);
  }

  resize();
  tick();

  window.addEventListener('resize', resize, { passive: true });

  if (grabDist) {
    window.addEventListener('pointermove', (e) => {
      mx = e.clientX;
      my = e.clientY;
    }, { passive: true });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
    } else if (!raf) {
      raf = requestAnimationFrame(tick);
    }
  });
}
