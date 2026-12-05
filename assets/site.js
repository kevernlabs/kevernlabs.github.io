// Kevern Labs — small progressive enhancements. The site works fully without JavaScript.
document.documentElement.classList.add('js');
(function () {
  // Mobile menu
  const btn = document.querySelector('.menu-btn');
  const nav = document.querySelector('nav.main');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    nav.addEventListener('click', e => { if (e.target.tagName === 'A') nav.classList.remove('open'); });
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  // Experiment filters
  const filters = document.querySelectorAll('.filters button');
  filters.forEach(b => b.addEventListener('click', () => {
    filters.forEach(x => x.setAttribute('aria-pressed', x === b));
    const f = b.dataset.filter;
    document.querySelectorAll('.exp').forEach(card => {
      card.classList.toggle('hide', f !== 'all' && !card.dataset.cat.split(' ').includes(f));
    });
  }));

  // Reveal on scroll
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.12 });
    items.forEach(i => io.observe(i));
  } else {
    items.forEach(i => i.classList.add('in'));
  }

  // Rising sparks: little bubbles drifting up out of the beaker
  const c = document.getElementById('sparks');
  if (!c || reduce) return;
  const ctx = c.getContext('2d');
  const colors = ['#7cf7d4', '#b58cff', '#ff7ab6', '#ffcf5a'];
  let w, h, dots = [];
  function size() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr;
    c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px';
    const n = Math.round(Math.min(60, innerWidth / 24));
    dots = Array.from({ length: n }, () => spawn(true));
  }
  function spawn(anywhere) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    return {
      x: Math.random() * w, y: anywhere ? Math.random() * h : h + 10,
      r: (Math.random() * 2.2 + 0.6) * dpr, v: (Math.random() * 0.35 + 0.12) * dpr,
      sway: Math.random() * Math.PI * 2, c: colors[(Math.random() * colors.length) | 0],
      a: Math.random() * 0.5 + 0.2
    };
  }
  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      d.y -= d.v; d.sway += 0.01; d.x += Math.sin(d.sway) * 0.25;
      if (d.y < -10) dots[i] = spawn(false);
      ctx.globalAlpha = d.a;
      ctx.fillStyle = d.c;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  addEventListener('resize', size);
  size(); tick();
})();
