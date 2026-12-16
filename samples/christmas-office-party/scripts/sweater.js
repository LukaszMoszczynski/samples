// Behaviour and motion for the Christmas office page (GSAP + ScrollTrigger).
// The page is complete without JS and with reduced motion: knit, title, garlands and gifts all drawn and still.
// Repeating motion (blinking bulbs, swinging polaroids) stops by itself within five seconds and starts again only
// when a garland scrolls back into view. The page-wide snow is scripts/snowfall.js, with its own pause button.
// The gags (Santa in the gift, menu roulette, 20-second challenge, retakes, snow burst) answer clicks and send nothing
// anywhere.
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

// --- Hero: knit band, sewn title, and the closed gift that Santa springs out of when pressed -------------------------------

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

// Opens the closed gift: the box squashes, the lid pops, sparks fly and Santa springs out.
function openGift(gift) {
  const lid = gift.querySelector('[data-gift-lid]');
  const sparks = gift.querySelector('[data-gift-sparks]');
  closeGift(gift);
  return gsap.timeline()
    .to(gift, { scaleY: 0.9, scaleX: 1.06, transformOrigin: '50% 100%', duration: 0.12, yoyo: true, repeat: 1 })
    .to(lid, { rotation: -130, duration: 0.4, ease: 'power2.out' })
    .fromTo(sparks, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1.2, duration: 0.35, ease: 'back.out(3)' }, '<0.1')
    .to(sparks, { opacity: 0, duration: 0.5 }, '>0.2')
    .add(springSanta(gift), '<-0.6')
    .to(lid, { rotation: LID_OPEN, duration: 0.7, ease: 'bounce.out' }, '<0.8');
}

// Santa ducks back into the box and the lid drops shut.
function shutGift(gift) {
  const santa = gift.querySelector('[data-santa]');
  const spring = gift.querySelector('[data-santa-spring]');
  return gsap.timeline()
    .to(gift.querySelector('[data-santa-bubble]'), { opacity: 0, scale: 0, duration: 0.2 })
    .to(santa, { y: SANTA_HIDDEN, duration: 0.45, ease: 'back.in(1.4)', onUpdate: () => stretchSpring(santa, spring) }, 0)
    .to(gift.querySelector('[data-gift-lid]'), { rotation: 0, duration: 0.5, ease: 'bounce.out' }, 0.3);
}

// The gift is a <details>/<summary>, so it opens and closes without JS (CSS shows Santa standing in it). With motion
// the script takes the press over and animates each way; either way the label and the status line follow the state.
function setUpHero() {
  const hero = document.querySelector('.ds-sweater-hero');
  if (!hero) return;
  const gift = hero.querySelector('[data-hero-gift]');
  const details = gift.querySelector('[data-gift-details]');
  const summary = details.querySelector('summary');
  const status = gift.querySelector('[data-gift-status]');
  const { openLabel, closeLabel, openStatus, closeStatus } = gift.dataset;

  const showState = (isOpen) => {
    summary.setAttribute('aria-label', isOpen ? closeLabel : openLabel);
    announce(status, isOpen ? openStatus : closeStatus);
  };

  if (reduceMotion) {
    details.addEventListener('toggle', () => showState(details.open));
    return;
  }

  gift.setAttribute('data-gift-animated', '');
  closeGift(gift);
  let running = null;
  summary.addEventListener('click', (event) => {
    event.preventDefault();
    if (running?.isActive()) return;
    const isOpen = !details.open;
    details.open = isOpen;
    running = isOpen ? openGift(gift) : shutGift(gift);
    showState(isOpen);
  });

  const patch = hero.querySelector('[data-patch]');
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .add(knit(hero.querySelector('[data-knit]')), 0)
    .fromTo(hero.querySelectorAll('[data-hero-item]'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 }, 0.2)
    .fromTo(patch, { opacity: 0, scale: 0.6, rotation: -10 }, { opacity: 1, scale: 1, rotation: -2, duration: 0.7, ease: 'back.out(2)' }, 0.3)
    .add(drawIn(patch.querySelectorAll('[data-draw]'), { duration: 1.6 }), 0.7)
    .fromTo(patch.querySelectorAll('[data-letter]'), { opacity: 0, y: -30, scale: 0.4, rotation: () => random(-25, 25) }, { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.5, stagger: 0.07, ease: 'back.out(3)' }, 0.8)
    .fromTo(gift, { opacity: 0, y: -320, rotation: -8 }, { opacity: 1, y: 0, rotation: 0, duration: 1.1, ease: 'bounce.out' }, 1)
    .fromTo(gift.querySelector('[data-gift-tag]'), { scale: 0, rotation: -40 }, { scale: 1, rotation: 10, duration: 0.6, ease: 'back.out(2.5)' }, '>-0.2');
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

// --- The ball: red carpet, ornament, booth, table talk, retakes, taxi, 20-second challenge ----------------------------

const FLASH_ROUNDS = 3; // the camera flashes pop three times, then stay lit
const PRINT_STEPS = 7; // the photo-booth strip comes out in seven jerks, like a printer feeding paper

function setUpRedCarpet(carpet) {
  onEnter(carpet, () => {
    gsap.timeline()
      .fromTo(carpet.querySelector('[data-carpet-roll]'), { scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, duration: 1.1, ease: 'power2.out' })
      .add(drawIn(carpet.querySelectorAll('[data-draw]'), { duration: 0.8 }), '-=0.4')
      .fromTo(
        carpet.querySelectorAll('[data-carpet-flash]'),
        { opacity: 0, scale: 0.3, transformOrigin: '50% 50%' },
        { opacity: 1, scale: 1, duration: 0.18, stagger: { each: 0.15, repeat: FLASH_ROUNDS * 2 - 1, yoyo: true }, ease: 'power2.out' },
      )
      .to(carpet.querySelectorAll('[data-carpet-flash]'), { opacity: 1, scale: 1, duration: 0.2 });
  });
}

function setUpOrnament(ornament) {
  onEnter(ornament, () => {
    gsap.timeline()
      .add(drawIn(ornament.querySelectorAll('[data-draw]:not(.ds-ornament__string)'), { duration: 0.5, stagger: 0.05 }))
      .add(drawIn(ornament.querySelectorAll('.ds-ornament__string'), { duration: 0.6 }))
      .fromTo(ornament.querySelectorAll('[data-ornament-bead]'), { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.12, ease: 'bounce.out' })
      .fromTo(ornament.querySelector('[data-ornament-bow]'), { opacity: 0, scale: 0, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(3)' });
  });
}

// The strip is tucked into the booth here (not in CSS, so it hangs out in full without JS) and printed on entry.
function setUpBooth(booth) {
  if (reduceMotion) return;
  const strip = booth.querySelector('[data-booth-strip]');
  gsap.set(strip, { yPercent: -100 });
  onEnter(booth, () => {
    const printing = booth.querySelector('[data-booth-printing]');
    gsap.timeline()
      .fromTo(booth.querySelector('[data-booth-lamp]'), { scale: 1 }, { scale: 1.6, duration: 0.12, yoyo: true, repeat: 5, ease: 'power2.out' })
      .to(printing, { opacity: 1, duration: 0.2 })
      .fromTo(strip, { yPercent: -100 }, { yPercent: 0, duration: 2.8, ease: `steps(${PRINT_STEPS})` })
      .to(printing, { opacity: 0, duration: 0.3 });
  });
}

function setUpTableTalk(talk) {
  onEnter(talk, () => {
    gsap.fromTo(
      talk.querySelectorAll('[data-table-bubble]'),
      { opacity: 0, scale: 0.3, transformOrigin: '20% 100%' },
      { opacity: 1, scale: 1, duration: 0.5, stagger: 0.6, ease: 'back.out(2.5)' },
    );
  });
}

// One take hangs at a time; a button flips the polaroid to the other take and claps the slate. Without motion the
// switch is instant. The buttons say which take is showing with aria-pressed.
function setUpRetake(retake) {
  const takes = [...retake.closest('section').querySelectorAll('.ds-polaroid')];
  const buttons = [...retake.querySelectorAll('[data-retake-button]')];
  const number = retake.querySelector('[data-retake-number]');
  const stick = retake.querySelector('[data-retake-stick]');
  let current = 0;
  let running = null;

  const show = (index) => {
    takes.forEach((take, takeIndex) => { take.hidden = takeIndex !== index; });
    buttons.forEach((button, buttonIndex) => button.setAttribute('aria-pressed', String(buttonIndex === index)));
    number.textContent = String(index + 1);
    current = index;
  };

  show(0);
  retake.querySelector('[data-retake-controls]').hidden = false;
  buttons.forEach((button, index) => button.addEventListener('click', () => {
    if (index === current || running?.isActive()) return;
    if (reduceMotion) {
      show(index);
      return;
    }
    const from = takes[current];
    running = gsap.timeline()
      .to(stick, { rotation: -22, svgOrigin: '20 54', duration: 0.15, ease: 'power2.out' })
      .to(stick, { rotation: 0, duration: 0.12, ease: 'power3.in' })
      .to(from, { rotationY: 90, transformPerspective: 900, duration: 0.25, ease: 'power2.in' }, 0)
      .call(() => {
        gsap.set(from, { rotationY: 0 });
        show(index);
      })
      .fromTo(takes[index], { rotationY: -90, transformPerspective: 900 }, { rotationY: 0, duration: 0.3, ease: 'power2.out' });
  }));
}

// The ride home: the tail lights blink, the car drives off to the right and a new one rolls in from the left. The
// last act also asks scripts/snowfall.js for heavier snow as it scrolls in.
function setUpTaxi(taxi) {
  const call = taxi.querySelector('[data-taxi-call]');
  const car = taxi.querySelector('[data-taxi-car]');
  const light = taxi.querySelector('[data-taxi-light]');
  const status = taxi.querySelector('[data-taxi-status]');
  const statuses = JSON.parse(taxi.dataset.statuses);
  let rideIndex = 0;

  taxi.querySelector('[data-taxi-controls]').hidden = false;
  onEnter(taxi, () => document.dispatchEvent(new CustomEvent('snowfall:heavier')));
  call.addEventListener('click', () => {
    announce(status, statuses[Math.min(rideIndex, statuses.length - 1)]);
    rideIndex += 1;
    call.textContent = call.dataset.againText;
    if (reduceMotion) return;
    call.disabled = true;
    gsap.timeline({ onComplete: () => { call.disabled = false; } })
      .fromTo(light, { opacity: 1 }, { opacity: 0.2, duration: 0.15, yoyo: true, repeat: 3 })
      .to(car, { x: 260, duration: 0.9, ease: 'power2.in' })
      .set(car, { x: -260 })
      .to(car, { x: 0, duration: 1, ease: 'power2.out' });
  });
}

// The countdown runs on whole seconds; the ring empties smoothly with motion, a step a second without.
function setUpChallenge(challenge) {
  const toggle = challenge.querySelector('[data-challenge-toggle]');
  const count = challenge.querySelector('[data-challenge-count]');
  const ring = challenge.querySelector('[data-challenge-ring]');
  const task = challenge.querySelector('[data-challenge-task]');
  const status = challenge.querySelector('[data-challenge-status]');
  const tasks = JSON.parse(challenge.dataset.tasks);
  const seconds = Number(challenge.dataset.seconds);
  let taskIndex = 0;
  let timer = 0;
  let ringTween = null;

  const showTime = (left) => {
    count.textContent = String(left);
    if (reduceMotion) gsap.set(ring, { strokeDashoffset: DRAW_LENGTH * (1 - left / seconds) });
  };
  const finish = (text) => {
    window.clearInterval(timer);
    timer = 0;
    ringTween?.kill();
    toggle.textContent = toggle.dataset.startText;
    announce(status, text);
  };

  challenge.querySelector('[data-challenge-controls]').hidden = false;
  toggle.addEventListener('click', () => {
    if (timer) {
      finish(challenge.dataset.stopped);
      return;
    }
    taskIndex = (taskIndex + 1) % tasks.length;
    task.textContent = tasks[taskIndex];
    let left = seconds;
    showTime(left);
    if (!reduceMotion) ringTween = gsap.fromTo(ring, { strokeDashoffset: 0 }, { strokeDashoffset: DRAW_LENGTH, duration: seconds, ease: 'none' });
    toggle.textContent = toggle.dataset.stopText;
    announce(status, challenge.dataset.started);
    timer = window.setInterval(() => {
      left -= 1;
      showTime(left);
      if (left === 0) finish(challenge.dataset.done);
    }, 1000);
  });
}

// --- Finale: snow and confetti from the button -----------------------------------------------------------------------

const FINALE_BURST = 2;
const PIECE_KINDS = ['red', 'flake', 'green', 'gold', 'flake'];

function burst(layer, button, { scale = 1 } = {}) {
  const box = button.getBoundingClientRect();
  const originX = box.left + box.width / 2;
  const originY = box.top + box.height / 2;
  const isSmall = window.innerWidth < 720;
  const total = Math.round((isSmall ? 50 : 90) * scale);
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
  // The end of the story: one big burst (twice the pieces) the first time the finale comes into view.
  onEnter(button, () => burst(layer, button, { scale: FINALE_BURST }));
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
document.querySelectorAll('[data-menu]').forEach(setUpMenu);
document.querySelectorAll('[data-carpet]').forEach(setUpRedCarpet);
document.querySelectorAll('[data-ornament]').forEach(setUpOrnament);
document.querySelectorAll('[data-booth]').forEach(setUpBooth);
document.querySelectorAll('[data-challenge]').forEach(setUpChallenge);
document.querySelectorAll('[data-table-talk]').forEach(setUpTableTalk);
document.querySelectorAll('[data-retake]').forEach(setUpRetake);
document.querySelectorAll('[data-taxi]').forEach(setUpTaxi);
setUpFinale();
setUpFooter();
