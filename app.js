(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, live = !calm && window.gsap && window.ScrollTrigger;
  const car = $('.car'), talk = () => live && gsap.fromTo('.bonnet', { rotation: 0, svgOrigin: '224 84' }, { rotation: -26, svgOrigin: '224 84', duration: .13, repeat: 3, yoyo: true, ease: 'sine.inOut', overwrite: true });

  // video: tekan satu, barang dia keluar di bawah
  const clips = $$('.clip'), picks = $$('.picks');
  const choose = i => {
    clips.forEach((c, n) => { c.setAttribute('aria-selected', n === i); c.tabIndex = n === i ? 0 : -1; });
    picks.forEach((p, n) => p.hidden = n !== i);
    if (live) { gsap.fromTo($$('li', picks[i]), { scale: .8, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .3, stagger: .05, ease: 'back.out(1.8)', overwrite: true }); talk(); }
  };
  clips.forEach((c, i) => {
    c.addEventListener('click', () => { choose(i); c.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest', inline: 'center' }); });
    c.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (i + d + clips.length) % clips.length; choose(n); clips[n].focus(); } });
  });
  const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && !calm ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .5 });
  $$('.clip video').forEach(v => seen.observe(v));

  // warna Marielle
  const photos = $$('.photos img'), dots = $$('.swatches button');
  const colour = i => { photos.forEach((p, n) => p.classList.toggle('on', n === i)); dots.forEach((d, n) => d.setAttribute('aria-pressed', n === i)); $('#warna').textContent = dots[i].getAttribute('aria-label'); };
  let turn; dots.forEach((d, i) => d.addEventListener('click', () => { turn?.kill(); colour(i); }));

  // tab semasa
  const tabs = $$('.tabs a');
  const mark = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; tabs.forEach(t => t.hash === '#' + e.target.id ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')); talk(); }), { rootMargin: '-35% 0px -60%' });
  ['video', 'raya', 'kucing', 'kereta'].forEach(id => mark.observe($('#' + id)));

  if (!live) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.set('.wheel', { transformOrigin: '50% 50%' });
  // kereta bergerak ikut berapa jauh kita skrol
  const road = () => innerWidth - car.offsetWidth - 20;
  gsap.timeline({ scrollTrigger: { start: 0, end: 'max', scrub: .5, invalidateOnRefresh: true }, defaults: { ease: 'none', duration: 1 } })
    .fromTo(car, { x: 10 }, { x: () => 10 + road() }).fromTo('.wheel', { rotation: 0 }, { rotation: 1800 }, 0);
  gsap.from('.car svg', { x: -70, duration: .9, ease: 'power3.out', onComplete: talk });
  // baju bertukar warna sekali bila mula nampak
  turn = gsap.timeline({ scrollTrigger: { trigger: '.show', start: 'top 65%', once: true } });
  [1, 2, 3, 0].forEach(i => turn.call(colour, [i], '+=.8'));
  // barang timbul satu-satu
  gsap.set('.item figure', { scale: .86, autoAlpha: 0 });
  ScrollTrigger.batch('.item figure', { start: 'top 96%', once: true, onEnter: b => gsap.to(b, { scale: 1, autoAlpha: 1, duration: .45, stagger: .05, ease: 'back.out(1.6)' }) });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
