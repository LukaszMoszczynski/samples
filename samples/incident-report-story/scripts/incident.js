// Behaviour and motion for the incident report (GSAP + ScrollTrigger). Content is complete without JS.
// Live: the wait timer since the report went in, the demo login button (always fails, sends nothing).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
root.setAttribute('data-motion-ready', '');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// --- Wait timer: how long the ticket has been waiting ---------------------------------------------------------------

const timers = document.querySelectorAll('[data-wait-since]');
const pad = (value) => String(value).padStart(2, '0');
const tick = () => timers.forEach((timer) => {
  const seconds = Math.max(0, Math.floor((Date.now() - Date.parse(timer.dataset.waitSince)) / 1000));
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;
  timer.textContent = `Czekam od 09:59: ${days ? `${days} d ` : ''}${hours} h ${pad(minutes)} min ${pad(rest)} s.`;
});
if (timers.length) {
  tick();
  setInterval(tick, 1000);
}

// --- Demo login: always the same answer -------------------------------------------------------------------------------

const loginButton = document.querySelector('[data-login]');
const loginAnswer = document.querySelector('[data-login-answer]');
let attempts = 0;
loginButton?.addEventListener('click', () => {
  attempts += 1;
  loginAnswer.setAttribute('data-failed', '');
  loginAnswer.textContent = attempts === 1
    ? 'Wymagane uwierzytelnianie online w Microsoft Entra. Spróbuj ponownie później.'
    : `Próba ${attempts}. Nadal nie. Może czas na plan B?`;
  if (!reduceMotion) {
    gsap.fromTo(loginButton, { x: 0 }, { keyframes: [{ x: -10 }, { x: 9 }, { x: -6 }, { x: 4 }, { x: 0 }], duration: 0.4, ease: 'power1.inOut' });
  }
});

// --- Counters in the metric grid ---------------------------------------------------------------------------------------

function runCounter(cell) {
  const target = Number(cell.dataset.count);
  const suffix = cell.textContent.replace(/^[\d.]+/, '');
  const state = { value: 0 };
  gsap.to(state, {
    value: target,
    duration: 1.4,
    ease: 'power2.out',
    onUpdate: () => { cell.textContent = `${Math.round(state.value)}${suffix}`; },
  });
}

// --- Chat: messages arrive one by one, with someone typing in between --------------------------------------------------

function playChat(thread) {
  const messages = thread.querySelectorAll('[data-chat]');
  const typing = thread.querySelector('[data-chat-typing]');
  const timeline = gsap.timeline();
  messages.forEach((message, index) => {
    if (index > 0 && typing) {
      timeline
        .call(() => { typing.hidden = false; })
        .fromTo(typing.children, { opacity: 0.2, y: 0 }, { opacity: 1, y: -4, duration: 0.25, stagger: 0.12, repeat: 3, yoyo: true })
        .call(() => { typing.hidden = true; });
    }
    timeline.fromTo(message, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' });
  });
}

// --- Motion ------------------------------------------------------------------------------------------------------------

if (!reduceMotion) {
  // Hero: meta, the red line, the green line, then the rest; the board slides in from the right.
  const heroItems = document.querySelectorAll('[data-hero-item]');
  gsap.fromTo(heroItems, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.14 });

  // Rails fill as you read down the timeline.
  document.querySelectorAll('[data-rail-fill]').forEach((fill) => {
    gsap.fromTo(fill, { scaleY: 0 }, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: fill.parentElement, start: 'top 70%', end: 'bottom 70%', scrub: 0.4 },
    });
  });

  // Log entries: time and text rise in, the status tag stamps down, the photo wipes open from the side.
  document.querySelectorAll('.ds-log-entry').forEach((entry) => {
    const [time, body] = entry.querySelectorAll(':scope > [data-reveal]');
    const photo = entry.querySelector('[data-photo]');
    const stamp = body?.querySelector('[data-stamp]');
    const chat = entry.querySelector('.ds-chat-thread');
    if (chat) chat.querySelectorAll('[data-chat]').forEach((message) => gsap.set(message, { opacity: 0 }));
    const timeline = gsap.timeline({ scrollTrigger: { trigger: entry, start: 'top 82%', once: true } });
    timeline
      .fromTo(time, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' })
      .fromTo(body, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3');
    if (stamp) timeline.fromTo(stamp, { scale: 1.5, rotate: -6 }, { scale: 1, rotate: 0, duration: 0.35, ease: 'back.out(3)' }, '-=0.45');
    if (photo) {
      const fromLeft = entry.classList.contains('ds-log-entry--flip');
      timeline.fromTo(photo,
        { opacity: 0, clipPath: fromLeft ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)' },
        { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut' }, '-=0.5');
    }
    if (chat) timeline.call(() => playChat(chat));
  });

  // Other blocks rise in; metrics count up as they arrive.
  document.querySelectorAll('[data-reveal]').forEach((block) => {
    if (block.closest('.ds-log-entry')) return;
    gsap.fromTo(block, { opacity: 0, y: 28 }, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger: block, start: 'top 95%', once: true },
      onStart: () => block.querySelectorAll('[data-count]').forEach(runCounter),
    });
  });
}
