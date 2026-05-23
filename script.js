/* COPA 2026 — Script */
document.addEventListener('DOMContentLoaded', () => {

  // ============================
  // SCROLL REVEAL
  // ============================
  const revealEls = document.querySelectorAll('.reveal');
  const ro = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const delay = parseInt(e.target.dataset.delay || 0);
      setTimeout(() => e.target.classList.add('visible'), delay);
      ro.unobserve(e.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => ro.observe(el));

  // ============================
  // SMOOTH SCROLL
  // ============================
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ============================
  // HERO CANVAS — partículas
  // ============================
  const canvas = document.getElementById('hero-canvas');
  const ctx    = canvas && canvas.getContext('2d');
  if (ctx) {
    let W, H, pts = [];
    const resize = () => {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 60; i++) {
      pts.push({
        x: Math.random() * 1920,
        y: Math.random() * 1080,
        vx: (Math.random() - .5) * .4,
        vy: (Math.random() - .5) * .4,
        r:  Math.random() * 1.8 + .5,
        c:  Math.random() > .5 ? 'rgba(245,197,24,' : 'rgba(0,234,255,',
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c + (Math.random() * .3 + .2) + ')';
        ctx.fill();
      });
      // linhas entre pontos próximos
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(245,197,24,${(1 - dist / 120) * .07})`;
            ctx.lineWidth = .8;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    };
    draw();
  }

  // ============================
  // VÍDEO — unmute
  // ============================
  const video     = document.getElementById('promo-video');
  const unmuteBtn = document.getElementById('unmute-btn');
  const iMuted    = document.getElementById('icon-muted');
  const iUnmuted  = document.getElementById('icon-unmuted');

  if (video && unmuteBtn) {
    unmuteBtn.addEventListener('click', () => {
      video.muted = !video.muted;
      iMuted.style.display   = video.muted ? '' : 'none';
      iUnmuted.style.display = video.muted ? 'none' : '';
      unmuteBtn.querySelector('span').textContent = video.muted ? 'Toque para ouvir' : 'Som ativado';
    });
  }

  // ============================
  // CONTADOR ANIMADO
  // ============================
  let counted = false;
  const numSection = document.getElementById('numbers-section');
  if (numSection) {
    const no = new IntersectionObserver(entries => {
      if (counted || !entries[0].isIntersecting) return;
      counted = true;
      document.querySelectorAll('.stat-num[data-target]').forEach(el => {
        const target = +el.dataset.target;
        const dur    = 1800;
        const start  = performance.now();
        const run = now => {
          const p = Math.min((now - start) / dur, 1);
          const e = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.floor(e * target);
          if (p < 1) requestAnimationFrame(run);
          else el.textContent = target;
        };
        requestAnimationFrame(run);
      });
      no.disconnect();
    }, { threshold: 0.3 });
    no.observe(numSection);
  }

  // ============================
  // FAQ ACCORDION
  // ============================
  document.querySelectorAll('.faq-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // ============================
  // NOTIFICAÇÃO DE VENDAS
  // ============================
  const popup   = document.getElementById('sales-popup');
  const pName   = document.getElementById('popup-name');
  const pLoc    = document.getElementById('popup-loc');
  const pClose  = document.getElementById('popup-x');

  const names = [
    'Lucas M.','Fernanda S.','Carlos H.','Ana Paula R.','Rafael T.',
    'Juliana C.','Marcos V.','Beatriz L.','Pedro H.','Camila F.',
    'Gustavo A.','Larissa B.','Thiago N.','Mariana D.','Bruno G.',
    'Patrícia O.','Diego R.','Aline M.','Vinícius S.','Renata K.'
  ];
  const cities = [
    'São Paulo - SP','Rio de Janeiro - RJ','Belo Horizonte - MG',
    'Salvador - BA','Curitiba - PR','Fortaleza - CE','Brasília - DF',
    'Recife - PE','Porto Alegre - RS','Florianópolis - SC'
  ];
  const times = ['há 1 min','há 3 min','há 5 min','há 8 min','agora mesmo'];

  const pick = a => a[Math.floor(Math.random() * a.length)];
  let timer;

  const show = () => {
    pName.textContent = pick(names) + ' comprou o pack!';
    pLoc.textContent  = `🛒 ${pick(cities)} · ${pick(times)}`;
    popup.classList.add('on');
    timer = setTimeout(() => { popup.classList.remove('on'); schedule(); }, 5000);
  };
  const schedule = () => setTimeout(show, Math.random() * 6000 + 9000);

  if (pClose) pClose.addEventListener('click', () => {
    popup.classList.remove('on');
    clearTimeout(timer);
    schedule();
  });

  setTimeout(show, 5000);

});
