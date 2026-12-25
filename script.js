const form = document.getElementById('form');
const now = new Date();
form.elements['Preferred Date'].min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
form.addEventListener('submit', e => {
  e.preventDefault();
  const lines = [...new FormData(form)].map(([k, v]) => `${k}: ${v || '-'}`);
  location.href = 'https://wa.me/2349080101565?text=' + encodeURIComponent('Hello Abu Ayyub, I want to book an appointment.\n\n' + lines.join('\n'));
});

const chips = document.querySelectorAll('.chip');
const spots = [[-.3,-.28],[0,-.34],[.3,-.28],[-.33,-.04],[.33,-.04],[-.27,.22],[.27,.22]];
const stage = document.querySelector('.stage');
const layers = [...document.querySelectorAll('.layer:not(.loose)')].reverse(); // top to bottom
const centres = [165, 240, 340, 440, 570, 710, 845]; // where each part sits in the picture
const shut = i => (500 - centres[i] + (i - 3) * 7) / 1024 * 100;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (window.gsap && window.ScrollTrigger && !calm) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.set(chips, { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: .3 });
  gsap.set('.suftext', { xPercent: -50, x: 0, autoAlpha: 0, y: 30 });
  gsap.set(layers, { yPercent: shut });
  gsap.set('.loose', { autoAlpha: 0, scale: .7 });
  gsap.timeline({ scrollTrigger: { trigger: stage, start: 'top top', end: '+=300%', pin: true, scrub: .5, invalidateOnRefresh: true } })
    .to(layers, { yPercent: 0, duration: 1 })
    .to('.loose', { autoAlpha: 1, scale: 1, duration: .6 }, '<.3')
    .to(chips, { x: i => spots[i][0] * Math.min(stage.offsetWidth, 900), y: i => spots[i][1] * stage.offsetHeight, scale: 1, opacity: 1, stagger: .08 })
    .to({}, { duration: .6 })
    .to(chips, { x: 0, y: 0, scale: .3, opacity: 0, stagger: .05 })
    .to('.loose', { autoAlpha: 0, scale: .7 })
    .to(layers, { yPercent: shut, duration: 1 }, '<')
    .to('.suftext', { autoAlpha: 1, y: 0 })
    .to({}, { duration: .4 });
  document.querySelectorAll('[data-n]').forEach(el => {
    const o = { v: 0 };
    gsap.to(o, { v: +el.dataset.n, duration: 1.2, scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => el.textContent = Math.round(o.v) + '+' });
  });
  addEventListener('load', () => ScrollTrigger.refresh());
} else {
  chips.forEach((c, i) => { c.style.opacity = 1; c.style.left = 50 + spots[i][0] * 100 + '%'; c.style.top = 50 + spots[i][1] * 100 + '%'; });
}

const view = document.getElementById('view');
document.querySelectorAll('.work button').forEach(b => b.onclick = () => {
  const img = b.firstElementChild, big = view.querySelector('img');
  big.src = img.src; big.alt = img.alt; view.showModal();
});
