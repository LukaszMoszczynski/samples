// Behaviour and motion for the Christmas office page (GSAP + ScrollTrigger).
// The page is complete without JS and with reduced motion: knit, title, garlands and gifts all drawn and still.
// Repeating motion (blinking bulbs, swinging polaroids) stops by itself within five seconds and starts again only
// when a garland scrolls back into view. The page-wide snow is scripts/snowfall.js, with its own pause button.
// The gags (unwrap, menu roulette, snow burst, Santa replay) answer clicks and send nothing anywhere.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
root.setAttribute('data-motion-ready', '');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const { random } = gsap.utils;

const DRAW_LENGTH = 1000; // every drawn path has pathLength="1000"
const BLINK_ROUNDS = 9; // garland blinking: 9 rounds of 0.45 s, about four seconds
const BLINK_STEP = 0.45;
const SPIN_STEPS = 16; // menu roulette: dishes passed before it lands on the final one

// Writes a status line a moment after clearing it, so screen readers announce it even when the text repeats.
function announce(status, text) {
  status.textContent = '';
  window.setTimeout(() => { status.textContent = text; }, 100);
}

// --- Shared: lines that draw, knit that knits -----------------------------------------------------------------------

function drawIn(paths, { duration = 1.2, stagger = 0.2 } = {}) {
  return gsap.fromTo(paths, { strokeDashoffset: DRAW_LENGTH }, { strokeDashoffset: 0, duration, stagger, ease: 'power1.inOut' });
}

function knit(band) {
  return gsap.fromTo(
    band.querySelectorAll('[data-knit-row]'),
    { opacity: 0, scaleY: 0 },
    { opacity: 1, scaleY: 1, duration: 0.3, stagger: 0.06, ease: 'back.out(2)' },
  );
}

// --- Hero: knit band, sewn title, and the gift that pops open with Santa on a spring -------------------------------

const LID_HINGE = '30 118'; // the lid's bottom-left corner in the gift art: it swings open around it
const LID_OPEN = -80; // degrees: the lid stands upright beside the box, as drawn without JS
const SPRING_HEIGHT = 40; // the spring's drawn height in the gift art
const SANTA_HIDDEN = 80; // how far down Santa waits inside the closed box
const TOSS_X = [-110, -30, 110];
const TOSS_PEAK = [-120, -150, -130];
const TOSS_SPIN = [-200, 160, 240];

// The spring stretches from the box floor up to Santa, whatever height he is at.
function stretchSpring(santa, spring) {
  const lift = -gsap.getProperty(santa, 'y');
  gsap.set(spring, { scaleY: Math.max(0.05, 1 + lift / SPRING_HEIGHT), transformOrigin: '50% 100%' });
}

// Puts the lid back on with Santa and his gifts inside (the start of the jack-in-the-box).
function closeGift(gift) {
  const lid = gift.querySelector('[data-gift-lid]');
  const santa = gift.querySelector('[data-santa]');
  lid.removeAttribute('transform');
  gsap.set(lid, { rotation: 0, svgOrigin: LID_HINGE });
  if (!santa) return;
  gsap.set(santa, { y: SANTA_HIDDEN });
  stretchSpring(santa, gift.querySelector('[data-santa-spring]'));
  gsap.set(gift.querySelector('[data-santa-bubble]'), { opacity: 0, scale: 0 });
  gsap.set(gift.querySelectorAll('[data-santa-toss]'), { x: 0, y: 0, rotation: 0, opacity: 1 });
}

function springSanta(gift) {
  const santa = gift.querySelector('[data-santa]');
  const spring = gift.querySelector('[data-santa-spring]');
  const tossed = gift.querySelectorAll('[data-santa-toss]');
  const onUpdate = () => stretchSpring(santa, spring);
  return gsap.timeline()
    .to(santa, {
      keyframes: [
        { y: -64, duration: 0.35, ease: 'power2.out' },
        { y: -18, duration: 0.25, ease: 'sine.inOut' },
        { y: -46, duration: 0.25, ease: 'sine.inOut' },
        { y: -26, duration: 0.2, ease: 'sine.inOut' },
        { y: -38, duration: 0.2, ease: 'sine.inOut' },
      ],
      onUpdate,
    })
    .fromTo(gift.querySelector('[data-santa-arm]'), { rotation: 0 }, { rotation: -32, svgOrigin: '98 94', duration: 0.25, repeat: 7, yoyo: true, ease: 'sine.inOut' }, 0.3)
    .fromTo(gift.querySelector('[data-santa-bubble]'), { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(3)' }, 0.35)
    .addLabel('toss', 0.4)
    .to(tossed, { x: (index) => TOSS_X[index], rotation: (index) => TOSS_SPIN[index], duration: 1.1, ease: 'power1.out' }, 'toss')
    .to(tossed, { keyframes: [{ y: (index) => TOSS_PEAK[index], duration: 0.45, ease: 'power2.out' }, { y: 140, duration: 0.65, ease: 'power2.in' }] }, 'toss')
    .to(tossed, { opacity: 0, duration: 0.2 }, 'toss+=0.9')
    .to(santa, { y: 0, duration: 0.7, ease: 'back.out(1.6)', onUpdate }, '>-0.2');
}

function popGift(gift, { drop = true } = {}) {
  const lid = gift.querySelector('[data-gift-lid]');
  const sparks = gift.querySelector('[data-gift-sparks]');
  const tag = gift.querySelector('[data-gift-tag]');
  closeGift(gift);
  const timeline = gsap.timeline();
  if (drop) timeline.fromTo(gift, { opacity: 0, y: -320, rotation: -8 }, { opacity: 1, y: 0, rotation: 0, duration: 1.1, ease: 'bounce.out' });
  timeline
    .to(gift, { scaleY: 0.9, scaleX: 1.06, transformOrigin: '50% 100%', duration: 0.12, yoyo: true, repeat: 1 })
    .to(lid, { rotation: -130, duration: 0.4, ease: 'power2.out' })
    .fromTo(sparks, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1.2, duration: 0.35, ease: 'back.out(3)' }, '<0.1')
    .to(sparks, { opacity: 0, duration: 0.5 }, '>0.2');
  if (gift.querySelector('[data-santa]')) timeline.add(springSanta(gift), '<-0.6');
  timeline.to(lid, { rotation: LID_OPEN, duration: 0.7, ease: 'bounce.out' }, '<0.8');
  if (tag && drop) timeline.fromTo(tag, { scale: 0, rotation: -40 }, { scale: 1, rotation: 10, duration: 0.6, ease: 'back.out(2.5)' }, '<');
  return timeline;
}

function setUpHero() {
  const hero = document.querySelector('.ds-sweater-hero');
  if (!hero || reduceMotion) return;
  const patch = hero.querySelector('[data-patch]');
  const gift = hero.querySelector('[data-hero-gift]');
  const replay = gift.querySelector('[data-gift-replay]');

  gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => { replay.hidden = false; } })
    .add(knit(hero.querySelector('[data-knit]')), 0)
    .fromTo(hero.querySelectorAll('[data-hero-item]'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 }, 0.2)
    .fromTo(patch, { opacity: 0, scale: 0.6, rotation: -10 }, { opacity: 1, scale: 1, rotation: -2, duration: 0.7, ease: 'back.out(2)' }, 0.3)
    .add(drawIn(patch.querySelectorAll('[data-draw]'), { duration: 1.6 }), 0.7)
    .fromTo(patch.querySelectorAll('[data-letter]'), { opacity: 0, y: -30, scale: 0.4, rotation: () => random(-25, 25) }, { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.5, stagger: 0.07, ease: 'back.out(3)' }, 0.8)
    .add(popGift(gift), 1);

  replay.addEventListener('click', () => {
    replay.disabled = true;
    popGift(gift, { drop: false }).call(() => { replay.disabled = false; });
  });
}

// --- Reveals: headings and props rise, polaroids are hung on their pegs ----------------------------------------------

function setUpReveals() {
  if (reduceMotion) return;
  for (const element of document.querySelectorAll('[data-reveal]')) {
    const isHung = element.dataset.reveal === 'hang';
    // A polaroid lands on its own CSS tilt, then hands the transform back to CSS (so hover straightens it).
    const tilt = Number.parseFloat(getComputedStyle(element).getPropertyValue('--polaroid-tilt')) || 0;
    const from = isHung ? { opacity: 0, y: -120, rotation: tilt + random(-16, 16) } : { opacity: 0, y: 40 };
    const to = isHung
      ? { opacity: 1, y: 0, rotation: tilt, duration: 1.6, ease: 'elastic.out(1, 0.4)', clearProps: 'transform' }
      : { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' };
    gsap.fromTo(element, from, { ...to, scrollTrigger: { trigger: element, start: 'top 88%', once: true } });
  }
}

// --- Garlands: the string draws once, bulbs twinkle and polaroids swing each time it comes into view ---------------

function twinkle(bulbs) {
  const timeline = gsap.timeline();
  for (let round = 0; round < BLINK_ROUNDS; round += 1) {
    timeline.call(() => bulbs.forEach((bulb) => bulb.toggleAttribute('data-lit', Math.random() > 0.35)), [], round * BLINK_STEP);
  }
  return timeline.call(() => bulbs.forEach((bulb) => bulb.setAttribute('data-lit', '')), [], BLINK_ROUNDS * BLINK_STEP);
}

function swing(polaroids) {
  for (const polaroid of polaroids) {
    const tilt = Number.parseFloat(getComputedStyle(polaroid).getPropertyValue('--polaroid-tilt')) || 0;
    gsap.fromTo(polaroid, { rotation: tilt - 2.5 }, { rotation: tilt + 2.5, duration: 0.9, repeat: 3, yoyo: true, ease: 'sine.inOut', onComplete: () => gsap.set(polaroid, { clearProps: 'transform' }) });
  }
}

function setUpGarland(garland) {
  if (reduceMotion) return;
  const bulbs = [...garland.querySelectorAll('[data-bulb]')];
  const polaroids = [...garland.querySelectorAll('[data-swing]')];
  bulbs.forEach((bulb) => bulb.removeAttribute('data-lit'));
  ScrollTrigger.create({
    trigger: garland,
    start: 'top 80%',
    end: 'bottom 20%',
    // The first time in, the polaroids are being hung (setUpReveals), so only the string draws; later visits swing.
    onEnter: () => {
      if (garland.hasAttribute('data-garland-seen')) swing(polaroids);
      else drawIn(garland.querySelectorAll('[data-draw]'), { duration: 1 });
      garland.setAttribute('data-garland-seen', '');
      twinkle(bulbs);
    },
    onEnterBack: () => {
      swing(polaroids);
      twinkle(bulbs);
    },
  });
}

// --- Props: rosette, palm, treasure map -------------------------------------------------------------------------------

function onEnter(element, build) {
  if (reduceMotion || !element) return;
  ScrollTrigger.create({ trigger: element, start: 'top 80%', once: true, onEnter: () => build() });
}

function setUpRosette(rosette) {
  onEnter(rosette, () => {
    gsap.fromTo(rosette.querySelector('[data-rosette-badge]'), { rotation: -50, opacity: 0 }, { rotation: 0, opacity: 1, duration: 2, ease: 'elastic.out(1, 0.3)' });
  });
}

function setUpPalm(palm) {
  onEnter(palm, () => {
    gsap.timeline()
      .add(drawIn(palm.querySelectorAll('[data-draw]:not([data-palm-lights])'), { duration: 0.9, stagger: 0.12 }))
      .to(palm.querySelector('[data-palm-rings]'), { opacity: 1, duration: 0.4 }, '-=0.4')
      .add(drawIn(palm.querySelectorAll('[data-palm-lights]'), { duration: 1.2 }))
      .fromTo(palm.querySelectorAll('[data-palm-bulb]'), { opacity: 0, scale: 0, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.12, ease: 'back.out(3)' }, '-=0.6')
      .fromTo(palm.querySelector('[data-palm-star]'), { opacity: 0, y: -80, rotation: -180, transformOrigin: '50% 50%' }, { opacity: 1, y: 0, rotation: 0, duration: 0.9, ease: 'back.out(2)' })
      .fromTo(palm.querySelectorAll('[data-palm-gift]'), { opacity: 0, y: -260 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.2, ease: 'bounce.out' }, '-=0.3');
  });
}

function setUpTreasureMap(map) {
  onEnter(map, () => {
    gsap.timeline()
      .fromTo(map.querySelector('[data-treasure-bubble]'), { opacity: 0, scale: 0.2, rotation: -20 }, { opacity: 1, scale: 1, rotation: -3, duration: 0.7, ease: 'back.out(2.5)' })
      .add(drawIn(map.querySelectorAll('[data-draw]:not([data-treasure-x])'), { duration: 1.8 }))
      .add(drawIn(map.querySelectorAll('[data-treasure-x]'), { duration: 0.5 }))
      .fromTo(map.querySelector('[data-treasure-x]'), { scale: 1 }, { scale: 1.3, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 });
  });
}

// --- Gift to unwrap: the lid flies off and a surprise is announced; the button wraps it back up --------------------------

function setUpGift(gift) {
  const toggle = gift.querySelector('[data-gift-toggle]');
  if (!toggle) return;
  const lid = gift.querySelector('[data-gift-lid]');
  const sparks = gift.querySelector('[data-gift-sparks]');
  const status = gift.querySelector('[data-gift-status]');
  const surprises = JSON.parse(toggle.dataset.surprises);
  const speed = reduceMotion ? 0 : 1;
  let surpriseIndex = 0;
  let isOpen = false;

  gift.querySelector('[data-gift-controls]').hidden = false;
  toggle.addEventListener('click', () => {
    toggle.disabled = true;
    const timeline = gsap.timeline({ onComplete: () => { toggle.disabled = false; } });
    if (isOpen) {
      timeline.to(lid, { x: 0, y: 0, rotation: 0, duration: 0.5 * speed, ease: 'bounce.out' });
      status.textContent = '';
      toggle.textContent = toggle.dataset.openText;
    } else {
      timeline
        .to(gift.querySelector('svg'), { rotation: 4, duration: 0.08 * speed, yoyo: true, repeat: 5, ease: 'sine.inOut', transformOrigin: '50% 100%' })
        .to(lid, { x: 60, y: -90, rotation: 35, duration: 0.5 * speed, ease: 'power2.out' })
        .fromTo(sparks, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1.2, duration: 0.3 * speed, yoyo: true, repeat: 1, ease: 'back.out(3)' }, '<');
      announce(status, surprises[surpriseIndex % surprises.length]);
      surpriseIndex += 1;
      toggle.textContent = toggle.dataset.closeText;
    }
    isOpen = !isOpen;
  });
}

// --- Menu roulette: spins through the dishes, slowing down, and always lands on pizza --------------------------------

function setUpMenu(menu) {
  const dishes = JSON.parse(menu.dataset.dishes);
  const verdicts = JSON.parse(menu.dataset.verdicts);
  const final = menu.dataset.final;
  const dishWindow = menu.querySelector('[data-menu-dish]');
  const items = [...menu.querySelectorAll('[data-menu-item]')];
  const spin = menu.querySelector('[data-menu-spin]');
  const status = menu.querySelector('[data-menu-status]');
  let spinCount = 0;

  const show = (dish) => {
    dishWindow.textContent = dish;
    items.forEach((item) => item.toggleAttribute('data-current', item.textContent === dish));
  };
  const land = () => {
    show(final);
    announce(status, verdicts[spinCount % verdicts.length]);
    spinCount += 1;
    spin.textContent = spin.dataset.againText;
    spin.disabled = false;
  };

  menu.querySelector('[data-menu-controls]').hidden = false;
  dishWindow.textContent = '?';

  spin.addEventListener('click', () => {
    spin.disabled = true;
    status.textContent = '';
    if (reduceMotion) {
      land();
      return;
    }
    const timeline = gsap.timeline({ onComplete: land });
    let at = 0;
    for (let step = 0; step < SPIN_STEPS; step += 1) {
      const dish = dishes[(step + spinCount) % dishes.length];
      timeline.call(() => show(dish), [], at);
      at += 0.05 + (step / SPIN_STEPS) ** 2 * 0.35;
    }
    timeline.fromTo(dishWindow, { scale: 0.6 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' }, at);
  });
}

// --- Finale: snow and confetti from the button -----------------------------------------------------------------------

const PIECE_KINDS = ['red', 'flake', 'green', 'gold', 'flake'];

function burst(layer, button) {
  const box = button.getBoundingClientRect();
  const originX = box.left + box.width / 2;
  const originY = box.top + box.height / 2;
  const isSmall = window.innerWidth < 720;
  const total = isSmall ? 50 : 90;
  for (let index = 0; index < total; index += 1) {
    const kind = PIECE_KINDS[index % PIECE_KINDS.length];
    const piece = document.createElement('span');
    piece.className = `ds-finale__piece ds-finale__piece--${kind}`;
    layer.append(piece);
    const removePiece = () => piece.remove();
    if (reduceMotion) {
      gsap.fromTo(piece, { x: random(0, window.innerWidth), y: random(0, window.innerHeight), opacity: 0 }, { opacity: 1, duration: 0.3, yoyo: true, repeat: 1, repeatDelay: 1.2, onComplete: removePiece });
      continue;
    }
    const angle = (random(-160, -20) * Math.PI) / 180;
    const speed = random(220, 620) * (isSmall ? 0.7 : 1);
    const peakY = originY + Math.sin(angle) * speed;
    const fallTime = kind === 'flake' ? random(2.6, 3.4) : random(1.6, 2.4); // snow drifts down slower than confetti
    gsap.set(piece, { x: originX, y: originY, rotation: random(0, 360) });
    gsap.to(piece, { x: originX + Math.cos(angle) * speed * 1.4, rotation: `+=${random(360, 1080)}`, rotationX: kind === 'flake' ? 0 : random(360, 900), duration: fallTime + 0.6, ease: 'power1.out' });
    gsap.to(piece, {
      keyframes: [
        { y: peakY, duration: 0.6, ease: 'power2.out' },
        { y: window.innerHeight + 40, duration: fallTime, ease: 'power1.in' },
      ],
      onComplete: removePiece,
    });
  }
}

function setUpFinale() {
  const button = document.querySelector('[data-burst]');
  const layer = document.querySelector('[data-burst-layer]');
  const status = document.querySelector('[data-burst-status]');
  if (!button || !layer) return;
  button.addEventListener('click', () => {
    burst(layer, button);
    announce(status, button.dataset.cheer);
  });
}

// --- Footer: its knit band knits when it scrolls in -------------------------------------------------------------------

function setUpFooter() {
  const band = document.querySelector('.ds-sweater-footer [data-knit]');
  onEnter(band, () => knit(band));
}

// --- Start ------------------------------------------------------------------------------------------------------------

setUpHero();
setUpReveals();
document.querySelectorAll('[data-garland]').forEach(setUpGarland);
document.querySelectorAll('[data-rosette]').forEach(setUpRosette);
document.querySelectorAll('[data-palm]').forEach(setUpPalm);
document.querySelectorAll('[data-treasure]').forEach(setUpTreasureMap);
document.querySelectorAll('[data-gift]').forEach(setUpGift);
document.querySelectorAll('[data-menu]').forEach(setUpMenu);
setUpFinale();
setUpFooter();
