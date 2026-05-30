/* =========================================================
   YOU · Cosméticos — interações
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Header muda ao rolar ---------- */
  const header = document.getElementById('header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  const closeMenu = () => {
    menu.classList.remove('open');
    toggle.classList.remove('open');
    document.body.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  // Fecha o menu com a tecla ESC ou ao girar/redimensionar para desktop
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 760) closeMenu(); });

  /* ---------- Animações de revelação ao rolar ---------- */
  const revealTargets = document.querySelectorAll(
    '.feature-card, .product-card, .about-text, .about-pillars, .contact-copy, .contact-form, .section-head, .benefit'
  );
  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 5) * 70 + 'ms';
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Formulário de contato (simulado) ---------- */
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!nome || !emailOk) {
      feedback.textContent = 'Por favor, preencha seu nome e um e-mail válido.';
      feedback.style.color = '#a8893f';
      return;
    }
    feedback.textContent = 'Obrigada, ' + nome.split(' ')[0] + '! Recebemos sua mensagem. 💛';
    feedback.style.color = '#0e4940';
    form.reset();
  });

  /* ---------- Ano do rodapé ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
