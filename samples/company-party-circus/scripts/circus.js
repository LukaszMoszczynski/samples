// Behaviour and motion for the circus evening page (GSAP + ScrollTrigger + Draggable).
// The page is complete without JS and with reduced motion: marquee lit, photos side by side, booth as a strip.
// Repeating motion stops by itself within five seconds, except the photo booth, which has a pause button.
// Scores count up as they scroll in; the VAR check flips the lane winner board on request.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';

gsap.registerPlugin(ScrollTrigger, Draggable);

const root = document.documentElement;
root.setAttribute('data-motion-ready', '');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const { random } = gsap.utils;

const DRAW_LENGTH = 1000; // every drawn path has pathLength="1000"
const BOOTH_INTERVAL = 2.2; // seconds per photo booth shot
const FLING_THRESHOLD = 90; // px a deck card must travel to leave the pile

// --- Shared: lines that draw, then fill ------------------------------------------------------------------------------

function drawIn(container, { duration = 1.2, stagger = 0.25 } = {}) {
  const paths = container.querySelectorAll('[data-draw]');
  const timeline = gsap.timeline();
  timeline.fromTo(paths, { strokeDashoffset: DRAW_LENGTH }, { strokeDashoffset: 0, duration, stagger, ease: 'power1.inOut' });
  const filled = container.querySelectorAll('[data-fill]');
  if (filled.length) timeline.to(filled, { fillOpacity: 1, duration: 0.4, stagger: 0.1 }, '-=0.3');
  return timeline;
}

// --- Hero: intro, ball and pins, marquee lighting, cloud, stars ------------------------------------------------------

function lightMarquee(marquee) {
  const tiles = [...marquee.querySelectorAll('[data-marquee-tile]')];
  const bulbs = [...marquee.querySelectorAll('[data-bulb]')];
  const timeline = gsap.timeline();
  for (const tile of tiles) {
    timeline.call(() => tile.setAttribute('data-lit', ''));
    for (const bulb of tile.querySelectorAll('[data-bulb]')) {
      timeline.call(() => bulb.setAttribute('data-lit', ''), [], '+=0.035');
    }
  }
  // A short chase: odd and even bulbs swap a few times, then every bulb stays on.
  for (let round = 0; round < 6; round += 1) {
    timeline.call(() => bulbs.forEach((bulb, index) => bulb.toggleAttribute('data-lit', (index + round) % 2 === 0)), [], '+=0.18');
  }
  timeline.call(() => bulbs.forEach((bulb) => bulb.setAttribute('data-lit', '')), [], '+=0.18');
  return timeline;
}

function knockPins(lane) {
  const ball = lane.querySelector('[data-ball]');
  const pins = [...lane.querySelectorAll('[data-pin]')];
  const laneBox = lane.getBoundingClientRect();
  const ballBox = ball.getBoundingClientRect();
  const pinsBox = lane.querySelector('[data-pins]').getBoundingClientRect();
  const hitX = pinsBox.left - ballBox.left - ballBox.width * 0.4;
  const exitX = laneBox.right - ballBox.left + ballBox.width;

  const timeline = gsap.timeline();
  timeline
    .set(pins, { x: 0, y: 0, rotation: 0, opacity: 1 })
    .fromTo(ball, { x: -(ballBox.right - laneBox.left), rotation: 0, opacity: 1 }, { x: hitX, rotation: 540, duration: 1.3, ease: 'power1.in' })
    .addLabel('hit')
    .to(ball, { x: exitX, rotation: 900, duration: 0.7, ease: 'power1.out' }, 'hit');
  pins.forEach((pin, index) => {
    const direction = index % 2 ? 1 : -1;
    timeline.to(pin, {
      keyframes: [
        { x: random(-30, 20), y: -random(30, 90), rotation: direction * random(90, 200), duration: 0.35, ease: 'power2.out' },
        { y: 0, rotation: direction * 90, duration: 0.35, ease: 'bounce.out' },
      ],
    }, `hit+=${index * 0.04}`);
  });
  return timeline;
}

function standPinsUp(lane) {
  return gsap.to(lane.querySelectorAll('[data-pin]'), { x: 0, y: 0, rotation: 0, duration: 0.5, stagger: 0.06, ease: 'back.out(2)' });
}

function setUpHero() {
  const hero = document.querySelector('.ds-circus-hero');
  if (!hero || reduceMotion) return;
  const lane = hero.querySelector('[data-lane]');
  const marquee = hero.querySelector('[data-marquee]');
  const cloud = hero.querySelector('[data-cloud]');
  const replay = hero.querySelector('[data-replay]');

  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro
    .fromTo(hero.querySelectorAll('[data-hero-item]'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 })
    .fromTo(marquee.querySelectorAll('[data-marquee-tile]'), { y: -40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'back.out(2)' }, 0.2)
    .add(drawIn(cloud, { duration: 1.4, stagger: 0.3 }), 0.4)
    .add(knockPins(lane), 0.5)
    .add(lightMarquee(marquee), 1.8)
    .call(() => { replay.hidden = false; });

  gsap.fromTo(hero.querySelectorAll('[data-sparkle]'), { opacity: 0.25 }, { opacity: 1, duration: 0.6, stagger: { each: 0.2, repeat: 4, yoyo: true }, ease: 'sine.inOut' });

  replay.addEventListener('click', () => {
    replay.disabled = true;
    gsap.timeline()
      .add(standPinsUp(lane))
      .add(knockPins(lane), '+=0.2')
      .add(lightMarquee(marquee))
      .call(() => { replay.disabled = false; });
  });
}

// --- Reveals: sections rise, polaroids drop in with a tilt -----------------------------------------------------------

function setUpReveals() {
  if (reduceMotion) return;
  for (const element of document.querySelectorAll('[data-reveal]:not([data-deck-card])')) {
    const isDrop = element.dataset.reveal === 'drop';
    // A polaroid lands on its own CSS tilt, then hands the transform back to CSS (so hover straightens it).
    const tilt = Number.parseFloat(getComputedStyle(element).getPropertyValue('--polaroid-tilt')) || 0;
    const from = isDrop ? { opacity: 0, y: -160, rotation: tilt + random(-14, 14) } : { opacity: 0, y: 40 };
    const to = isDrop
      ? { opacity: 1, y: 0, rotation: tilt, duration: 0.9, ease: 'bounce.out', clearProps: 'transform' }
      : { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' };
    gsap.fromTo(element, from, { ...to, scrollTrigger: { trigger: element, start: 'top 88%', once: true } });
  }
}

// --- Deck: drag the top polaroid away, it goes to the back of the pile -----------------------------------------------

function setUpDeck(deck) {
  const cards = [...deck.querySelectorAll('[data-deck-card]')];
  const nextButton = deck.querySelector('[data-deck-next]');
  const count = deck.querySelector('[data-deck-count]');
  const tilts = [-3, 4, -6, 5, -4];
  let order = [...cards];
  let isMoving = false;

  deck.setAttribute('data-deck-ready', '');
  deck.querySelector('[data-deck-controls]').hidden = false;
  deck.querySelector('[data-deck-hint]').hidden = false;

  const layOut = (duration) => {
    order.forEach((card, place) => {
      gsap.to(card, { x: place * 10, y: place * 8, rotation: tilts[place % tilts.length], scale: 1 - place * 0.03, zIndex: order.length - place, duration, ease: 'power3.out' });
    });
    count.textContent = `Zdjęcie ${cards.indexOf(order[0]) + 1} z ${cards.length}`;
  };

  const sendTopToBack = (direction) => {
    if (isMoving) return;
    isMoving = true;
    const top = order[0];
    const distance = deck.getBoundingClientRect().width * 0.7;
    gsap.timeline({ onComplete: () => { isMoving = false; } })
      .to(top, { x: direction * distance, rotation: direction * 24, duration: reduceMotion ? 0 : 0.35, ease: 'power2.in' })
      .call(() => {
        order = [...order.slice(1), top];
        layOut(reduceMotion ? 0 : 0.5);
      });
  };

  layOut(0);
  if (!reduceMotion) {
    gsap.fromTo(cards, { opacity: 0, y: -120 }, { opacity: 1, y: (index) => index * 8, duration: 0.8, stagger: 0.15, ease: 'bounce.out', scrollTrigger: { trigger: deck, start: 'top 85%', once: true } });
  }

  nextButton.addEventListener('click', () => sendTopToBack(1));
  Draggable.create(cards, {
    type: 'x',
    onPress() { if (this.target !== order[0] || isMoving) this.endDrag(); },
    onDrag() { gsap.set(this.target, { rotation: this.x / 20 }); },
    onRelease() {
      if (Math.abs(this.x) > FLING_THRESHOLD) sendTopToBack(Math.sign(this.x));
      else layOut(0.4);
    },
  });
}

// --- Photo booth: flash and flip through the shots, pausable --------------------------------------------------------

function setUpBooth(booth) {
  if (reduceMotion) return;
  const shots = [...booth.querySelectorAll('[data-booth-shot]')];
  const dots = [...booth.querySelectorAll('[data-booth-dot]')];
  const flash = booth.querySelector('[data-booth-flash]');
  const toggle = booth.querySelector('[data-booth-toggle]');
  let current = 0;
  let isPaused = false;
  let isInView = false;

  booth.setAttribute('data-booth-ready', '');
  booth.querySelector('[data-booth-controls]').hidden = false;

  const show = (index) => {
    shots.forEach((shot, shotIndex) => shot.toggleAttribute('data-current', shotIndex === index));
    dots.forEach((dot, dotIndex) => dot.toggleAttribute('data-current', dotIndex === index));
  };
  show(current);

  const step = gsap.timeline({ repeat: -1, repeatDelay: BOOTH_INTERVAL, paused: true });
  step
    .to(flash, { opacity: 0.85, duration: 0.08 })
    .call(() => { current = (current + 1) % shots.length; show(current); })
    .to(flash, { opacity: 0, duration: 0.45, ease: 'power2.out' });

  const update = () => (isInView && !isPaused ? step.play() : step.pause());
  ScrollTrigger.create({ trigger: booth, start: 'top 80%', end: 'bottom 20%', onToggle: (self) => { isInView = self.isActive; update(); } });

  toggle.addEventListener('click', () => {
    isPaused = !isPaused;
    toggle.setAttribute('aria-pressed', String(isPaused));
    toggle.textContent = isPaused ? 'Uruchom fotobudkę' : 'Zatrzymaj fotobudkę';
    update();
  });
}

// --- Spotlight: the beam switches on (with a flicker), then the badge pops onto the polaroid -------------------------

function setUpSpotlight(spotlight) {
  if (reduceMotion) return;
  const beam = spotlight.querySelector('[data-beam]');
  const badge = spotlight.querySelector('[data-badge]');
  const timeline = gsap.timeline({ scrollTrigger: { trigger: spotlight, start: 'top 75%', once: true } });
  timeline.fromTo(beam, { opacity: 0 }, { keyframes: [{ opacity: 0.6, duration: 0.08 }, { opacity: 0.1, duration: 0.08 }, { opacity: 1, duration: 0.5 }] });
  if (badge) timeline.fromTo(badge, { opacity: 0, scale: 0, rotation: -90 }, { opacity: 1, scale: 1, rotation: -12, duration: 0.7, ease: 'back.out(2.5)' }, '+=0.4');
}

// --- Lanterns: chains and frames draw, the flames light and flicker for about two seconds, then burn steady --------

function setUpLanterns(row) {
  if (reduceMotion) return;
  const flames = row.querySelectorAll('[data-flame]');
  const glows = row.querySelectorAll('[data-lantern-glow]');
  gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 80%', once: true } })
    .add(drawIn(row, { duration: 0.9, stagger: 0.08 }))
    .fromTo(flames, { opacity: 0, scale: 0.2, transformOrigin: '50% 100%' }, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.15, ease: 'back.out(2)' })
    .fromTo(glows, { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.15 }, '<')
    .to(flames, { opacity: () => random(0.55, 1), scaleY: () => random(0.82, 1.12), duration: 0.12, repeat: 13, yoyo: true, repeatRefresh: true, stagger: 0.05 })
    .to(glows, { opacity: () => random(0.6, 1), duration: 0.12, repeat: 13, yoyo: true, repeatRefresh: true, stagger: 0.05 }, '<')
    .to(flames, { opacity: 1, scaleY: 1, duration: 0.2 })
    .to(glows, { opacity: 1, duration: 0.2 }, '<');
}

// --- Neon sign: the tube frame buzzes on, then each line flickers on once and stays lit ---------------------------

function setUpNeon(sign) {
  if (reduceMotion) return;
  const tube = sign.querySelector('[data-neon-tube]');
  const lines = sign.querySelectorAll('[data-neon-line]');
  const flicker = [{ opacity: 0.9, duration: 0.06 }, { opacity: 0.2, duration: 0.1 }, { opacity: 1, duration: 0.05 }, { opacity: 0.35, duration: 0.12 }, { opacity: 1, duration: 0.3 }];
  gsap.timeline({ scrollTrigger: { trigger: sign, start: 'top 75%', once: true } })
    .fromTo(tube, { opacity: 0.15 }, { keyframes: flicker })
    .fromTo(lines, { opacity: 0.15 }, { keyframes: flicker, stagger: 0.45 }, '+=0.2');
}

// --- Shot tray: glasses fill one by one on scroll; the toast button clinks them ------------------------------------

function setUpShotTray(tray) {
  const glasses = [...tray.querySelectorAll('[data-glass]')];
  const button = tray.querySelector('[data-toast]');
  const status = tray.querySelector('[data-toast-status]');
  const clink = tray.querySelector('[data-clink]');

  if (!reduceMotion) {
    gsap.timeline({ scrollTrigger: { trigger: tray, start: 'top 75%', once: true } })
      .fromTo(tray.querySelectorAll('[data-liquid]'), { scaleY: 0, opacity: 1, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.45, stagger: 0.18, ease: 'power2.out' })
      .fromTo(tray.querySelectorAll('[data-foam]'), { scale: 0, opacity: 1, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.3, stagger: 0.18, ease: 'back.out(3)' }, 0.3);
  }

  button.addEventListener('click', () => {
    status.textContent = '';
    window.setTimeout(() => { status.textContent = button.dataset.cheer; }, 100);
    if (reduceMotion) return;
    const half = glasses.length / 2;
    gsap.timeline()
      .to(glasses, { rotation: (index) => (index % 4 < 2 ? 12 : -12), y: -6, transformOrigin: '50% 100%', duration: 0.2, ease: 'power2.in' })
      .fromTo(clink, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(3)' })
      .to(glasses, { rotation: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)', stagger: { each: 0.02, from: half } }, '<')
      .to(clink, { opacity: 0, duration: 0.4 }, '+=0.5');
  });
}

// --- Scoreboard: crowns, counters, the VAR check on the winner board ----------------------------------------------------

function flipNames(board, names, rounds) {
  const finalText = board.textContent;
  const timeline = gsap.timeline();
  for (let round = 0; round < rounds; round += 1) {
    timeline
      .to(board, { rotationX: 90, duration: 0.14, ease: 'power1.in' })
      .call(() => { board.textContent = names[round % names.length]; })
      .to(board, { rotationX: 0, duration: 0.14, ease: 'power1.out' })
      .to({}, { duration: 0.18 });
  }
  return timeline
    .to(board, { rotationX: 90, duration: 0.14 })
    .call(() => { board.textContent = finalText; })
    .to(board, { rotationX: 0, duration: 0.3, ease: 'back.out(3)' });
}

function setUpVar(card) {
  const names = JSON.parse(card.dataset.names);
  const verdicts = JSON.parse(card.dataset.verdicts);
  const board = card.querySelector('[data-var-flip]');
  const checkButton = card.querySelector('[data-var-check]');
  const status = card.querySelector('[data-var-status]');
  let verdictIndex = 0;

  checkButton.hidden = false;
  checkButton.addEventListener('click', () => {
    const verdict = verdicts[verdictIndex % verdicts.length];
    verdictIndex += 1;
    status.textContent = '';
    if (reduceMotion) {
      status.textContent = verdict;
      return;
    }
    checkButton.disabled = true;
    flipNames(board, names, 5)
      .call(() => { status.textContent = verdict; })
      .call(() => { checkButton.disabled = false; });
  });
}

function setUpScoreboard() {
  if (!reduceMotion) {
    for (const crown of document.querySelectorAll('[data-crown]')) {
      ScrollTrigger.create({
        trigger: crown,
        start: 'top 85%',
        once: true,
        onEnter: () => drawIn(crown, { duration: 1 }).fromTo(crown.querySelectorAll('circle'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.4, stagger: 0.1, ease: 'back.out(3)' }),
      });
    }
    for (const value of document.querySelectorAll('[data-count]')) {
      const target = Number(value.dataset.count);
      const counter = { current: 0 };
      value.textContent = '0';
      gsap.to(counter, {
        current: target,
        duration: 1.2,
        ease: 'power2.out',
        onUpdate: () => { value.textContent = String(Math.round(counter.current)); },
        scrollTrigger: { trigger: value, start: 'top 90%', once: true },
      });
    }
  }
  const varCard = document.querySelector('[data-var]');
  if (varCard) setUpVar(varCard);
}

// --- Finale: confetti from the button --------------------------------------------------------------------------------

const CONFETTI_KINDS = ['yellow', 'pink', 'blue', 'cream', 'star'];

function burstConfetti(layer, button) {
  const box = button.getBoundingClientRect();
  const originX = box.left + box.width / 2;
  const originY = box.top + box.height / 2;
  const isSmall = window.innerWidth < 720;
  const total = isSmall ? 50 : 90;
  for (let index = 0; index < total; index += 1) {
    const piece = document.createElement('span');
    piece.className = `ds-finale__piece ds-finale__piece--${CONFETTI_KINDS[index % CONFETTI_KINDS.length]}`;
    layer.append(piece);
    const removePiece = () => piece.remove();
    if (reduceMotion) {
      gsap.fromTo(piece, { x: random(0, window.innerWidth), y: random(0, window.innerHeight), opacity: 0 }, { opacity: 1, duration: 0.3, yoyo: true, repeat: 1, repeatDelay: 1.2, onComplete: removePiece });
      continue;
    }
    const angle = (random(-160, -20) * Math.PI) / 180;
    const speed = random(220, 620) * (isSmall ? 0.7 : 1);
    const peakY = originY + Math.sin(angle) * speed;
    gsap.set(piece, { x: originX, y: originY, rotation: random(0, 360) });
    gsap.to(piece, { x: originX + Math.cos(angle) * speed * 1.4, rotation: `+=${random(360, 1080)}`, rotationX: random(360, 900), duration: 2.6, ease: 'power1.out' });
    gsap.to(piece, {
      keyframes: [
        { y: peakY, duration: 0.6, ease: 'power2.out' },
        { y: window.innerHeight + 40, duration: random(1.6, 2.4), ease: 'power1.in' },
      ],
      onComplete: removePiece,
    });
  }
}

function setUpFinale() {
  const button = document.querySelector('[data-confetti]');
  const layer = document.querySelector('[data-burst-layer]');
  const status = document.querySelector('[data-confetti-status]');
  if (!button || !layer) return;
  button.addEventListener('click', () => {
    burstConfetti(layer, button);
    status.textContent = '';
    window.setTimeout(() => { status.textContent = button.dataset.cheer; }, 100);
  });
}

// --- Start ------------------------------------------------------------------------------------------------------------

setUpHero();
setUpReveals();
document.querySelectorAll('[data-deck]').forEach(setUpDeck);
document.querySelectorAll('[data-booth]').forEach(setUpBooth);
document.querySelectorAll('[data-spotlight]').forEach(setUpSpotlight);
document.querySelectorAll('[data-shot-tray]').forEach(setUpShotTray);
document.querySelectorAll('[data-lantern-row]').forEach(setUpLanterns);
document.querySelectorAll('[data-neon]').forEach(setUpNeon);
setUpScoreboard();
setUpFinale();
