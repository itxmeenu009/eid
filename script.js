/* ============================================================
   EID UL ADHA MUBARAK — script.js
   Features: Stars · Floating Symbols · AOS · Countdown ·
             Slider · Wish Generator · Share · Back-to-Top
   ============================================================ */

'use strict';

/* ── Utility ─────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function showToast(msg, duration = 2800) {
  const toast = $('#toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/* ── 1. Star Canvas ──────────────────────────────────────── */
(function initStars() {
  const canvas = $('#starCanvas');
  const ctx    = canvas.getContext('2d');
  let W, H, stars = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function makeStar() {
    return {
      x:       Math.random() * W,
      y:       Math.random() * H,
      r:       Math.random() * 1.5 + 0.3,
      alpha:   Math.random(),
      delta:   (Math.random() * 0.008 + 0.002) * (Math.random() < 0.5 ? 1 : -1),
      color:   Math.random() < 0.15 ? '#f0c030' : '#fff'
    };
  }

  function buildStars(n = 220) {
    stars = Array.from({ length: n }, makeStar);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    stars.forEach(s => {
      s.alpha += s.delta;
      if (s.alpha <= 0 || s.alpha >= 1) s.delta *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.globalAlpha = Math.max(0, Math.min(1, s.alpha));
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  resize();
  buildStars();
  draw();
  window.addEventListener('resize', () => { resize(); buildStars(); });
})();

/* ── 2. Floating Islamic Symbols ─────────────────────────── */
(function initFloatingElements() {
  const container = $('#floatingElements');
  const symbols   = ['☽', '✦', '✧', '❖', '❦', '✿', '⬡', '◆', '★', '✺'];

  function spawnSymbol() {
    const el    = document.createElement('span');
    el.className = 'float-el';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.cssText = `
      left:      ${Math.random() * 100}vw;
      font-size: ${Math.random() * 1.2 + 0.6}rem;
      color:     ${Math.random() < 0.5 ? '#f0c030' : '#27a666'};
      opacity:   0;
      animation-duration: ${Math.random() * 8 + 8}s;
      animation-delay:    ${Math.random() * 4}s;
    `;
    container.appendChild(el);
    const dur = parseFloat(el.style.animationDuration) * 1000
               + parseFloat(el.style.animationDelay)   * 1000;
    setTimeout(() => el.remove(), dur);
  }

  // Initial batch
  for (let i = 0; i < 14; i++) setTimeout(spawnSymbol, i * 600);
  setInterval(spawnSymbol, 1800);
})();

/* ── 3. Navigation ───────────────────────────────────────── */
(function initNav() {
  const header = $('.site-header');
  const toggle = $('#navToggle');
  const links  = $('.nav-links');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
    $('#backToTop').classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });

  // Close on link click
  $$('.nav-links a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });

  // Smooth scroll for all hash links
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = $(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Back to top
  $('#backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ── 4. Scroll-Reveal (lightweight AOS) ──────────────────── */
(function initAOS() {
  const elements = $$('[data-aos]');
  const delays   = $$('[data-aos-delay]');

  // Apply transition delays
  delays.forEach(el => {
    const d = el.dataset.aosDelay || 0;
    el.style.transitionDelay = `${d}ms`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
})();

/* ── 5. Countdown Timer ──────────────────────────────────── */
(function initCountdown() {
  // Eid ul Adha 2025 — June 6, 2025 (approximate; adjust for your region)
  const EID_DATE = new Date('2025-06-06T06:00:00');

  const daysEl  = $('#days');
  const hoursEl = $('#hours');
  const minsEl  = $('#minutes');
  const secsEl  = $('#seconds');
  const display = $('#countdownDisplay');
  const passMsg = $('#eidPassedMsg');

  function pad(n) { return String(n).padStart(2, '0'); }

  function animateTick(el, newVal) {
    if (el.textContent !== newVal) {
      el.classList.remove('tick');
      void el.offsetWidth; // reflow
      el.classList.add('tick');
      el.textContent = newVal;
    }
  }

  function tick() {
    const now  = new Date();
    const diff = EID_DATE - now;

    if (diff <= 0) {
      display.style.display = 'none';
      passMsg.style.display  = 'block';
      clearInterval(interval);
      return;
    }

    const d  = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h  = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s  = Math.floor((diff % (1000 * 60)) / 1000);

    animateTick(daysEl,  pad(d));
    animateTick(hoursEl, pad(h));
    animateTick(minsEl,  pad(m));
    animateTick(secsEl,  pad(s));
  }

  tick();
  const interval = setInterval(tick, 1000);
})();

/* ── 6. Wishes Slider ────────────────────────────────────── */
(function initSlider() {
  const cards     = $$('.wish-card');
  const dotsWrap  = $('#sliderDots');
  const prevBtn   = $('#prevWish');
  const nextBtn   = $('#nextWish');
  let current     = 0;
  let autoTimer;

  // Build dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className    = 'slider-dot-item' + (i === 0 ? ' active' : '');
    dot.ariaLabel    = `Wish ${i + 1}`;
    dot.dataset.idx  = i;
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function goTo(idx) {
    cards[current].classList.remove('active');
    cards[current].classList.add('leaving');
    setTimeout(() => cards[current].classList.remove('leaving'), 600);

    $$('.slider-dot-item').forEach((d, i) => d.classList.toggle('active', i === idx));
    current = (idx + cards.length) % cards.length;
    cards[current].classList.add('active');
  }

  function autoPlay() {
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }

  function resetAuto() { clearInterval(autoTimer); autoPlay(); }

  prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

  autoPlay();
})();

/* ── 7. Wish Generator ───────────────────────────────────── */
(function initWishGenerator() {
  const wishes = {
    heartfelt: [
      "May Allah accept your prayers, bless your home, and fill your heart with peace on this sacred Eid ul Adha. Taqabbalallahu minna wa minkum, {recipient}. — With love from {sender}",
      "Dear {recipient}, on this holy day of sacrifice and devotion, I pray that Allah grants you and your family His choicest blessings, forgives your sins, and showers His mercy upon you. Eid Mubarak from {sender}!",
      "Wishing you, {recipient}, a spiritually fulfilling Eid ul Adha. May the spirit of Ibrahim's faith strengthen your own, and may Allah's blessings surround you always. — {sender}",
    ],
    joyful: [
      "Eid Mubarak, {recipient}! May your day be filled with laughter, delicious food, wonderful family moments, and endless joy! Sending all my love and festive wishes your way — {sender} 🌙✨",
      "Hey {recipient}! It's the best time of year — time for biryani, family hugs, and Eid fun! Wishing you the happiest Eid ul Adha EVER! Lots of love from {sender}! 🎉☽",
      "Happy Eid, {recipient}! May this day bring you all things wonderful — good food, good company, big smiles and blessings galore! Celebrating with you in spirit — {sender} 🌟",
    ],
    formal: [
      "On the auspicious occasion of Eid ul Adha, I extend my heartfelt greetings to you, {recipient}. May this blessed festival bring renewed faith, peace and prosperity to you and your family. Warm regards, {sender}.",
      "Please accept my sincerest greetings on Eid ul Adha. I pray that Allah Almighty accepts your ibadah, grants you and your family good health and happiness, and blesses you abundantly. Respectfully, {sender}.",
      "Dear {recipient}, I write to convey my warmest Eid ul Adha greetings. May this sacred occasion remind us all of the virtues of sacrifice, gratitude, and unity in the Ummah. Eid Mubarak — {sender}.",
    ],
    family: [
      "To my dearest {recipient} — no celebration is complete without family, and you are the heart of ours. May Allah bless our family with love, health, and togetherness always. Eid Mubarak! Love, {sender}",
      "On this beautiful Eid ul Adha, I am so grateful to have you, {recipient}, in my life. May Allah keep our bond strong and fill our home with His blessings. Eid Mubarak from {sender} with all my heart!",
      "Dearest {recipient}, family is the greatest gift. On this Eid, I pray that Allah protects every one of us, keeps us united, and blesses every moment we share together. Eid Mubarak — {sender}",
    ]
  };

  const generateBtn    = $('#generateWish');
  const outputDiv      = $('#generatedOutput');
  const outputText     = $('#generatedText');
  const copyBtn        = $('#copyWish');
  const regenerateBtn  = $('#regenerateWish');

  let lastCategory = '';
  let lastIndex    = -1;

  function getRandomWish(category) {
    const pool = wishes[category] || wishes.heartfelt;
    let idx;
    do { idx = Math.floor(Math.random() * pool.length); } while (idx === lastIndex && pool.length > 1);
    lastIndex = idx;
    return pool[idx];
  }

  function generate() {
    const sender    = ($('#senderName').value.trim()    || 'Your Friend');
    const recipient = ($('#recipientName').value.trim() || 'Dear Friend');
    const tone      = $('#wishTone').value || 'heartfelt';
    lastCategory    = tone;

    const template = getRandomWish(tone);
    const text     = template
      .replace(/\{sender\}/g, sender)
      .replace(/\{recipient\}/g, recipient);

    outputText.textContent = text;
    outputDiv.style.display = 'block';
    outputDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  generateBtn.addEventListener('click', generate);

  regenerateBtn.addEventListener('click', () => {
    generate();
    showToast('🌙 New wish generated!');
  });

  copyBtn.addEventListener('click', () => {
    const text = outputText.textContent;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => showToast('📋 Wish copied to clipboard!'));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast('📋 Wish copied!');
    }
  });
})();

/* ── 8. Share Functions ──────────────────────────────────── */
window.shareEid = function (platform) {
  const url  = encodeURIComponent(window.location.href);
  const msg  = encodeURIComponent('🌙 Eid ul Adha Mubarak! May Allah bless you and your family! عيد الأضحى مبارك ✨');

  if (platform === 'whatsapp') {
    window.open(`https://wa.me/?text=${msg}%20${url}`, '_blank');
  } else if (platform === 'twitter') {
    window.open(`https://twitter.com/intent/tweet?text=${msg}&url=${url}`, '_blank');
  } else if (platform === 'copy') {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
        .then(() => showToast('🔗 Link copied to clipboard!'));
    } else {
      showToast('🔗 Copy the URL from your address bar.');
    }
  }
};

/* ── 9. Lantern Parallax ─────────────────────────────────── */
(function initParallax() {
  const lanterns = $$('.lantern');
  window.addEventListener('mousemove', e => {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    lanterns.forEach((l, i) => {
      const factor = (i % 2 === 0 ? 1 : -1) * 6;
      l.style.transform = `translateX(${dx * factor}px) rotate(${dx * 6}deg)`;
    });
  });
})();

/* ── 10. Hero Title Typewriter Effect ────────────────────── */
(function initTypewriter() {
  const line2 = $('.line-2');
  if (!line2) return;
  const text  = line2.textContent;
  line2.textContent = '';
  line2.style.borderRight = '3px solid rgba(240,192,48,0.8)';

  let i = 0;
  setTimeout(() => {
    const interval = setInterval(() => {
      line2.textContent += text[i++];
      if (i >= text.length) {
        clearInterval(interval);
        setTimeout(() => (line2.style.borderRight = 'none'), 1000);
      }
    }, 100);
  }, 800);
})();

/* ── 11. Gallery Card 3D Tilt ────────────────────────────── */
(function initTilt() {
  $$('.gallery-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 16;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 16;
      card.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-8px) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ── 12. Ritual Cards Reveal ─────────────────────────────── */
(function initRitualReveal() {
  const items = $$('.ritual-item');
  const obs   = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  items.forEach((item, i) => {
    item.style.opacity   = '0';
    item.style.transform = 'translateY(40px)';
    item.style.transition = `opacity 0.6s ease ${i * 0.12}s, transform 0.6s ease ${i * 0.12}s`;
    obs.observe(item);
  });
})();

/* ── 13. Active Nav Link on Scroll ───────────────────────── */
(function initActiveNav() {
  const sections = $$('section[id]');
  const navLinks = $$('.nav-links a');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${entry.target.id}`
            ? 'var(--gold-bright)'
            : '';
          a.style.opacity = a.getAttribute('href') === `#${entry.target.id}` ? '1' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => obs.observe(s));
})();

/* ── 14. Keyboard Accessibility for Slider ───────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft')  $('#prevWish')?.click();
  if (e.key === 'ArrowRight') $('#nextWish')?.click();
});

/* ── 15. Page Load Animation ─────────────────────────────── */
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});

/* ── 16. Confetti Burst on Eid Passed ────────────────────── */
(function initConfetti() {
  const passed = $('#eidPassedMsg');
  if (!passed) return;

  // Only trigger if Eid has passed
  const EID_DATE = new Date('2025-06-06T06:00:00');
  if (new Date() < EID_DATE) return;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9998;';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = Array.from({ length: 80 }, () => ({
    x:    Math.random() * canvas.width,
    y:    Math.random() * canvas.height - canvas.height,
    vx:   (Math.random() - 0.5) * 3,
    vy:   Math.random() * 3 + 1,
    r:    Math.random() * 6 + 3,
    color: ['#f0c030', '#27a666', '#fff', '#145a3c', '#fde68a'][Math.floor(Math.random() * 5)],
    angle: Math.random() * Math.PI * 2,
    spin:  (Math.random() - 0.5) * 0.2
  }));

  let frameCount = 0;
  function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.angle += p.spin;
      if (p.y > canvas.height) { p.y = -10; p.x = Math.random() * canvas.width; }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r);
      ctx.restore();
    });
    if (++frameCount < 300) requestAnimationFrame(drawConfetti);
    else canvas.remove();
  }
  drawConfetti();
})();

console.log('%c🌙 Eid ul Adha Mubarak! عيد الأضحى مبارك', 'color:#f0c030;font-size:18px;font-weight:bold;background:#0d3b2e;padding:8px 16px;border-radius:8px;');
