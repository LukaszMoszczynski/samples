// Behaviour and motion for the Christmas postcard (GSAP).
// The page is complete without JS: the postcard is simply there. With the script, a gift box waits closed
// (html[data-gift="closed"]); opening it unties the bow, pops the lid, bursts confetti and flips the card in.
// "Wrap it again" packs everything back. Around it: blinking tree lights, a winter town, Santa dropping gifts. With reduced motion the gift opens and closes as a quick fade, the snow
// stands still and nothing flies. Around the card: tree lights blink, the town glows, the sleigh drops gifts.
import { gsap } from 'gsap';

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const random = gsap.utils.random;

const stage = document.querySelector('[data-stage]');
const openButton = document.querySelector('[data-gift-open]');
const scene = document.querySelector('[data-gift-scene]');
const box = document.querySelector('[data-gift-box]');
const glow = document.querySelector('[data-gift-glow]');
const hint = document.querySelector('[data-gift-hint]');
const lid = document.querySelector('[data-gift-lid]');
const tag = document.querySelector('[data-gift-tag]');
const walls = [...document.querySelectorAll('[data-gift-wall]')];
const bowLoops = [...document.querySelectorAll('[data-bow-loop]')];
const bowTails = [...document.querySelectorAll('[data-bow-tail]')];
const bowKnot = document.querySelector('[data-bow-knot]');
const postcard = document.querySelector('[data-postcard]');
const card = document.querySelector('[data-postcard-card]');
const heading = document.querySelector('[data-card-heading]');
const replayButton = document.querySelector('[data-gift-replay]');
const cardLines = [...card.querySelectorAll('[data-reveal]')];
const burstLayer = document.querySelector('[data-burst]');

// The head shows the card anyway if this script came too late; then the gift starts open.
const startsOpen = !root.hasAttribute('data-gift');
root.setAttribute('data-gift-ready', '');
root.setAttribute('data-motion-ready', '');

const giftState = () => root.dataset.gift;
function setGiftState(state) {
  root.dataset.gift = state;
  postcard.inert = state === 'closed';
}
setGiftState(startsOpen ? 'open' : 'closed');

const focusQuietly = (element) => element.focus({ preventScroll: true });

// --- Idle gift: wobble, swaying bow and tag, a pulsing glow ------------------------------------------------------------

let idleTweens = [];

function startIdle() {
  stopIdle();
  const wobble = gsap.timeline({ repeat: -1, repeatDelay: 2.2, delay: 2 });
  wobble
    .to(box, { rotation: -4, duration: 0.1, ease: 'sine.inOut' })
    .to(box, { rotation: 4, duration: 0.12, repeat: 3, yoyo: true, ease: 'sine.inOut' })
    .to(box, { rotation: 0, duration: 0.6, ease: 'elastic.out(1, 0.35)' })
    .to(box, { y: -10, duration: 0.18, ease: 'power2.out' }, 0)
    .to(box, { y: 0, duration: 0.5, ease: 'bounce.out' }, 0.2);
  idleTweens = [
    wobble,
    gsap.fromTo(bowLoops[0], { rotation: 0 }, { rotation: -7, transformOrigin: '100% 80%', duration: 1.4, repeat: -1, yoyo: true, ease: 'sine.inOut' }),
    gsap.fromTo(bowLoops[1], { rotation: 0 }, { rotation: 7, transformOrigin: '0% 80%', duration: 1.4, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.2 }),
    gsap.fromTo(tag, { rotation: 6 }, { rotation: 15, transformOrigin: '0% 50%', duration: 1.7, repeat: -1, yoyo: true, ease: 'sine.inOut' }),
    gsap.fromTo(glow, { scale: 0.9, opacity: 0.55 }, { scale: 1.08, opacity: 1, duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut' }),
  ];
}

function stopIdle() {
  idleTweens.forEach((tween) => tween.kill());
  idleTweens = [];
}

// --- Tilt: the steady parent reads the pointer, the inner piece tilts ---------------------------------------------------

function addTilt(parent, target, strength, isActive) {
  const turnX = gsap.quickTo(target, 'rotationX', { duration: 0.6, ease: 'power3.out' });
  const turnY = gsap.quickTo(target, 'rotationY', { duration: 0.6, ease: 'power3.out' });
  parent.addEventListener('pointermove', (event) => {
    if (!isActive()) return;
    const bounds = parent.getBoundingClientRect();
    const across = (event.clientX - bounds.left) / bounds.width - 0.5;
    const down = (event.clientY - bounds.top) / bounds.height - 0.5;
    turnY(across * strength);
    turnX(down * -strength);
  });
  parent.addEventListener('pointerleave', () => {
    if (!isActive()) return;
    turnX(0);
    turnY(0);
  });
}

// --- Burst: confetti, smoke puffs and gold sparks from the lid ----------------------------------------------------------

const CONFETTI_COLOURS = ['red', 'gold', 'green', 'cream'];

function makePiece(className) {
  const piece = document.createElement('span');
  piece.className = className;
  burstLayer.append(piece);
  return piece;
}

function burst() {
  const layerBounds = burstLayer.getBoundingClientRect();
  const lidBounds = lid.getBoundingClientRect();
  const originX = lidBounds.left + lidBounds.width / 2 - layerBounds.left;
  const originY = lidBounds.top + lidBounds.height / 2 - layerBounds.top;
  const small = window.innerWidth < 720;
  const reach = small ? 0.65 : 1;
  const pieces = [];

  for (let index = 0; index < (small ? 30 : 60); index += 1) {
    const round = index % 3 === 0 ? ' ds-burst__piece--round' : '';
    const piece = makePiece(`ds-burst__piece ds-burst__piece--${CONFETTI_COLOURS[index % 4]}${round}`);
    pieces.push(piece);
    const angle = (random(-165, -15) * Math.PI) / 180;
    const speed = random(180, 440) * reach;
    const riseY = originY + Math.sin(angle) * speed;
    gsap.set(piece, { x: originX, y: originY, rotation: random(0, 360) });
    gsap.to(piece, { x: originX + Math.cos(angle) * speed * 1.5, rotation: `+=${random(360, 900)}`, rotationX: random(360, 1080), duration: 2.4, ease: 'power1.out' });
    gsap.to(piece, {
      keyframes: [
        { y: riseY, duration: 0.6, ease: 'power2.out' },
        { y: riseY + random(260, 560) * reach, duration: 1.8, ease: 'power1.in' },
      ],
    });
    gsap.to(piece, { autoAlpha: 0, duration: 0.5, delay: 1.9 });
  }

  for (let index = 0; index < 7; index += 1) {
    const puff = makePiece('ds-burst__puff');
    pieces.push(puff);
    gsap.fromTo(puff,
      { x: originX + random(-40, 40) * reach, y: originY + random(-10, 20), scale: 0.2, autoAlpha: 0.95 },
      { x: `+=${random(-70, 70) * reach}`, y: `-=${random(30, 110) * reach}`, scale: random(0.9, 1.7) * reach, autoAlpha: 0, duration: random(1, 1.5), ease: 'power2.out' });
  }

  for (let index = 0; index < 10; index += 1) {
    const spark = makePiece('ds-burst__spark');
    pieces.push(spark);
    const angle = (index / 10) * Math.PI * 2;
    const distance = random(90, 170) * reach;
    gsap.timeline()
      .set(spark, { x: originX, y: originY, scale: 0, rotation: 0 })
      .to(spark, { x: originX + Math.cos(angle) * distance, y: originY + Math.sin(angle) * distance, rotation: 180, duration: 0.9, ease: 'power3.out' })
      .to(spark, { scale: random(0.8, 1.4), duration: 0.3, ease: 'back.out(3)' }, 0)
      .to(spark, { scale: 0, duration: 0.4, ease: 'power2.in' }, 0.5);
  }

  gsap.delayedCall(2.8, () => pieces.forEach((piece) => piece.remove()));
}

// --- Open and wrap again ------------------------------------------------------------------------------------------------

// --- Signatures: each name writes itself like a pen, one after another ----------------------------------------------
// The names are glyph outlines (see components/atoms/signature). A glyph's outline draws (dash 1000 → 0), its fill
// follows just behind the pen; separators ("," and "i") simply fade in between the names. Replays on every opening.
const signatureBlock = card.querySelector('[data-signature]');
const signatureWords = signatureBlock ? [...signatureBlock.querySelectorAll('[data-signature-name], [data-signature-separator]')] : [];
const signatureGlyphs = signatureWords.flatMap((word) => [...word.querySelectorAll('[data-glyph]')]);
const SIGNATURE_PAUSE = 0.25;
// The pen line is drawn a little heavier than the finished outline (glyph units, 1000 per em), then settles.
const PEN_WIDTH = 40;
const INK_WIDTH = 16;
let signatureTimeline = null;

// About 0.8 s for a short name, up to 1.4 s for a long one.
const nameDuration = (glyphCount) => Math.min(1.4, Math.max(0.8, 0.3 + glyphCount * 0.16));

function resetSignatures() {
  if (!signatureBlock) return;
  signatureTimeline?.kill();
  signatureTimeline = null;
  signatureBlock.removeAttribute('data-signature-done');
  gsap.set(signatureGlyphs, { strokeDashoffset: 1000, fillOpacity: 0, strokeWidth: PEN_WIDTH });
  gsap.set(signatureWords.filter((word) => word.hasAttribute('data-signature-separator')), { opacity: 0 });
}

function showSignatures() {
  if (!signatureBlock) return;
  signatureTimeline?.kill();
  gsap.set(signatureGlyphs, { strokeDashoffset: 0, fillOpacity: 1, strokeWidth: INK_WIDTH });
  gsap.set(signatureWords, { opacity: 1 });
  signatureBlock.setAttribute('data-signature-done', '');
}

function writeSignatures() {
  if (!signatureBlock) return;
  resetSignatures();
  signatureTimeline = gsap.timeline({ onComplete: () => signatureBlock.setAttribute('data-signature-done', '') });
  signatureWords.forEach((word, index) => {
    // A separator ("," or "i") is the pause itself: it fades in between two names.
    const afterSeparator = index > 0 && signatureWords[index - 1].hasAttribute('data-signature-separator');
    const gap = index && !afterSeparator ? SIGNATURE_PAUSE : 0.05;
    if (word.hasAttribute('data-signature-separator')) {
      gsap.set(word.querySelectorAll('[data-glyph]'), { strokeDashoffset: 0, fillOpacity: 1, strokeWidth: INK_WIDTH });
      signatureTimeline.fromTo(word, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power1.out' }, '>+0.05');
      return;
    }
    const glyphs = [...word.querySelectorAll('[data-glyph]')];
    const step = nameDuration(glyphs.length) / glyphs.length;
    signatureTimeline.addLabel(`name${index}`, `>+${gap}`);
    glyphs.forEach((glyph, glyphIndex) => {
      const start = `name${index}+=${glyphIndex * step}`;
      signatureTimeline
        .fromTo(glyph, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: step * 1.6, ease: 'none' }, start)
        .fromTo(glyph, { fillOpacity: 0, strokeWidth: PEN_WIDTH }, { fillOpacity: 1, strokeWidth: INK_WIDTH, duration: step * 1.1, ease: 'power1.in' }, `${start}+=${step * 1.1}`);
    });
  });
}

function openGift() {
  if (giftState() !== 'closed') return;
  if (reduceMotion) {
    setGiftState('open');
    showSignatures();
    card.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' });
    focusQuietly(heading);
    return;
  }
  stopIdle();
  gsap.killTweensOf(card);
  gsap.set(card, { autoAlpha: 0 });
  gsap.set(cardLines, { autoAlpha: 0 });
  resetSignatures();
  setGiftState('opening');

  const lift = Math.max(window.innerHeight * 0.7, 360);
  const timeline = gsap.timeline({ onComplete: finishOpening });
  timeline
    .to(box, { rotation: 0, rotationX: 0, rotationY: 0, y: 0, autoAlpha: 1, scale: 1.05, duration: 0.2, ease: 'power2.out' })
    .to(hint, { autoAlpha: 0, y: 10, duration: 0.3 }, 0)
    .to(tag, { y: 60, rotation: 80, autoAlpha: 0, duration: 0.55, ease: 'power2.in' }, 0)
    // The bow unties: the loops slip off sideways, the tails slide, the knot pops.
    .to(bowLoops[0], { rotation: -80, x: -40, y: 26, autoAlpha: 0, transformOrigin: '100% 80%', duration: 0.55, ease: 'power2.in' }, 0.1)
    .to(bowLoops[1], { rotation: 80, x: 40, y: 26, autoAlpha: 0, transformOrigin: '0% 80%', duration: 0.55, ease: 'power2.in' }, 0.1)
    .to(bowTails, { y: 34, rotation: (index) => (index ? 35 : -35), autoAlpha: 0, transformOrigin: '50% 0%', duration: 0.5, ease: 'power2.in' }, 0.2)
    .to(bowKnot, { scale: 1.8, autoAlpha: 0, transformOrigin: '50% 50%', duration: 0.35 }, 0.3)
    .addLabel('pop', 0.62)
    // The box squashes, the lid pops off and spins away, the burst fires, the walls fall open.
    .to(box, { scaleY: 0.9, scaleX: 1.08, duration: 0.12, ease: 'power2.in' }, 'pop-=0.12')
    .to(box, { scaleY: 1, scaleX: 1, duration: 0.4, ease: 'back.out(3)' }, 'pop')
    .to(lid, { y: -lift, x: random(-140, 140), rotation: random([-1, 1]) * 600, duration: 1, ease: 'power2.out' }, 'pop')
    .to(lid, { autoAlpha: 0, duration: 0.3 }, 'pop+=0.65')
    .call(burst, [], 'pop')
    .to(glow, { scale: 2.4, autoAlpha: 0, duration: 0.8, ease: 'power2.out' }, 'pop')
    .to(walls[0], { rotation: -96, transformOrigin: '0% 100%', duration: 0.7, ease: 'bounce.out' }, 'pop+=0.15')
    .to(walls[1], { rotation: 96, transformOrigin: '100% 100%', duration: 0.7, ease: 'bounce.out' }, 'pop+=0.15')
    .to(box, { autoAlpha: 0, y: 20, duration: 0.4 }, 'pop+=0.75')
    // The card rises out of the box and flips to face us; then its lines rise in.
    .fromTo(card,
      { autoAlpha: 0, scale: 0.2, y: 60, rotationY: -120, rotationX: 30 },
      { autoAlpha: 1, scale: 1, y: 0, rotationY: 0, rotationX: 0, duration: 1.2, ease: 'back.out(1.1)' }, 'pop+=0.3')
    .fromTo(cardLines, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.55');
}

function finishOpening() {
  setGiftState('open');
  writeSignatures();
  focusQuietly(heading);
}

function wrapAgain() {
  if (giftState() !== 'open') return;
  if (reduceMotion) {
    setGiftState('closed');
    focusQuietly(openButton);
    return;
  }
  gsap.killTweensOf(card);
  setGiftState('closing');
  postcard.inert = true;
  const timeline = gsap.timeline({ onComplete: finishWrapping });
  timeline
    .to(cardLines, { autoAlpha: 0, y: -12, duration: 0.25, stagger: 0.03, ease: 'power2.in' })
    .to(card, { autoAlpha: 0, scale: 0.25, y: 50, rotationY: 110, rotationX: 0, duration: 0.7, ease: 'power3.in' }, 0.1)
    .set(box, { autoAlpha: 1, y: 0, scale: 1, rotation: 0 }, 0.55)
    .fromTo(walls, { rotation: (index) => (index ? 96 : -96) }, { rotation: 0, duration: 0.45, ease: 'back.out(1.6)', stagger: 0.05 }, 0.55)
    .fromTo(lid, { y: -260, x: 0, rotation: -25, autoAlpha: 0 }, { y: 0, rotation: 0, autoAlpha: 1, duration: 0.6, ease: 'bounce.out' }, 0.85)
    .fromTo(bowKnot, { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)' }, 1.3)
    .fromTo(bowLoops, { scale: 0, rotation: 0, x: 0, y: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.7, stagger: 0.06, ease: 'elastic.out(1, 0.5)' }, 1.35)
    .fromTo(bowTails, { y: -12, rotation: 0, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3 }, 1.4)
    .fromTo(tag, { y: -30, rotation: -40, autoAlpha: 0 }, { y: 0, rotation: 10, autoAlpha: 1, transformOrigin: '0% 50%', duration: 0.9, ease: 'elastic.out(1, 0.4)' }, 1.5)
    .fromTo(glow, { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5 }, 1.5)
    .fromTo(hint, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 1.6);
}

function finishWrapping() {
  setGiftState('closed');
  resetSignatures();
  gsap.set(card, { clearProps: 'transform,opacity,visibility' });
  focusQuietly(openButton);
  startIdle();
}

openButton.addEventListener('click', openGift);
replayButton.addEventListener('click', wrapAgain);

// --- Snow: a canvas of flakes drifting down (a still sky with reduced motion) ------------------------------------------

function startSnow() {
  const canvas = document.querySelector('[data-snow]');
  const context = canvas?.getContext('2d');
  if (!context) return;
  const colour = getComputedStyle(root).getPropertyValue('--palette-neutral-0').trim() || 'white';
  let width = 0;
  let height = 0;
  let flakes = [];
  let frameId = 0;
  let lastTime = 0;

  const makeFlake = (anywhere) => ({
    baseX: Math.random() * width,
    y: anywhere ? Math.random() * height : -6,
    radius: 0.8 + Math.random() * 2.6,
    speed: 16 + Math.random() * 34,
    sway: 8 + Math.random() * 22,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.45 + Math.random() * 0.5,
  });

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.round(Math.min(width < 720 ? 45 : 130, (width * height) / 9000));
    flakes = Array.from({ length: count }, () => makeFlake(true));
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    context.fillStyle = colour;
    for (const flake of flakes) {
      context.globalAlpha = flake.alpha;
      context.beginPath();
      context.arc(flake.baseX + Math.sin(flake.phase) * flake.sway, flake.y, flake.radius, 0, Math.PI * 2);
      context.fill();
    }
  }

  function frame(time) {
    const seconds = Math.min(0.05, (time - (lastTime || time)) / 1000);
    lastTime = time;
    for (const flake of flakes) {
      flake.y += flake.speed * seconds * (0.6 + flake.radius / 3);
      flake.phase += seconds * 0.8;
      if (flake.y > height + 6) Object.assign(flake, makeFlake(false));
    }
    draw();
    frameId = requestAnimationFrame(frame);
  }

  resize();
  draw();
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      draw();
    }, 150);
  });
  if (reduceMotion) return;
  frameId = requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(frameId);
    lastTime = 0;
    if (!document.hidden) frameId = requestAnimationFrame(frame);
  });
}

startSnow();

// --- Ambient motion: stars, tree lights, the town, Santa ---------------------------------------------------------

function twinkleStars() {
  document.querySelectorAll('[data-star]').forEach((star) => {
    gsap.to(star, { opacity: random(0.15, 0.5), duration: random(0.8, 2.6), delay: random(0, 3), repeat: -1, yoyo: true, ease: 'sine.inOut' });
  });
  gsap.to('[data-sparkle]', { scale: 0.45, rotation: 45, transformOrigin: '50% 50%', duration: random(1.2, 2.2, true), repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: { each: 0.3, from: 'random' } });
}

// Each bulb blinks on its own: fade on with its glow, hold, fade off, wait a random while. No travelling wave.
function blinkLights() {
  document.querySelectorAll('[data-tree-light]').forEach((light) => {
    const bulb = light.querySelector('[data-light-bulb]');
    const halo = light.querySelector('[data-light-halo]');
    gsap.set(bulb, { opacity: 0.35 });
    gsap.set(halo, { opacity: 0 });
    const blinkOnce = () => {
      const fadeOn = random(0.12, 0.35);
      gsap.timeline({ delay: random(0.2, 2.6), onComplete: blinkOnce })
        .to(bulb, { opacity: 1, duration: fadeOn, ease: 'power1.out' })
        .to(halo, { opacity: random(0.6, 0.95), duration: fadeOn, ease: 'power1.out' }, '<')
        .to([bulb, halo], { opacity: (index) => (index ? 0 : 0.35), duration: random(0.25, 0.6), ease: 'power1.in' }, `+=${random(0.5, 2.4)}`);
    };
    blinkOnce();
  });
  gsap.to('[data-tree-star]', { scale: 1.08, transformOrigin: '50% 50%', duration: 1.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
}

// The town: windows flicker gently, chimneys smoke, the two back forest layers drift a little.
function animateTown() {
  document.querySelectorAll('[data-window]').forEach((pane) => {
    const flicker = () => gsap.to(pane, { opacity: random(0.72, 1), duration: random(0.4, 1.6), delay: random(0, 1.2), ease: 'sine.inOut', onComplete: flicker });
    flicker();
  });
  document.querySelectorAll('[data-smoke]').forEach((smoke) => {
    gsap.fromTo(smoke.querySelectorAll('circle'),
      { x: 0, y: 0, scale: 0.5, opacity: 1 },
      { x: 6, y: -18, scale: 1.6, opacity: 0, transformOrigin: '50% 50%', duration: 3, ease: 'sine.out', delay: random(0, 2), stagger: { each: 1, repeat: -1 } });
  });
  gsap.to('[data-forest="far"]', { x: 10, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('[data-forest="mid"]', { x: -14, duration: 12, repeat: -1, yoyo: true, ease: 'sine.inOut' });
}

// --- Gift drops: on each pass the sleigh throws a few gifts into chimneys (a pool of three, reused) ------------------

const dropLayer = document.querySelector('[data-gift-drops]');
const parcels = [...document.querySelectorAll('[data-gift-drop]')];
const landings = [...document.querySelectorAll('[data-gift-landing]')];
const chimneys = [...document.querySelectorAll('[data-chimney]')];
const GIFT_FALL = 1.7; // seconds from the sleigh to the chimney
const GIFT_CARRY = 0.45; // share of the sleigh's speed a thrown gift keeps
let nextParcel = 0;

function throwGift(flight, chimney) {
  const parcel = parcels[nextParcel % parcels.length];
  const landing = landings[nextParcel % landings.length];
  nextParcel += 1;
  if (gsap.isTweening(parcel)) return; // never more than three in flight
  const layer = dropLayer.getBoundingClientRect();
  const sleigh = flight.getBoundingClientRect();
  const target = chimney.getBoundingClientRect();
  const fromX = sleigh.left + sleigh.width * 0.1 - layer.left;
  const fromY = sleigh.top + sleigh.height * 0.45 - layer.top;
  const toX = target.left + target.width / 2 - layer.left;
  const toY = target.top - layer.top;
  gsap.timeline()
    .set(parcel, { x: fromX, y: fromY, rotation: 0, scale: 0.6, autoAlpha: 1 })
    .to(parcel, { x: toX, duration: GIFT_FALL, ease: 'none' })
    .to(parcel, {
      keyframes: [
        { y: fromY - 24, duration: GIFT_FALL * 0.22, ease: 'power1.out' },
        { y: toY, duration: GIFT_FALL * 0.78, ease: 'power2.in' },
      ],
    }, 0)
    .to(parcel, { scale: 1, rotation: random([-1, 1]) * random(60, 160), duration: GIFT_FALL, ease: 'none' }, 0)
    .to(parcel, { scale: 0.3, autoAlpha: 0, duration: 0.15, ease: 'power1.in' }, GIFT_FALL - 0.05)
    .fromTo(landing, { x: toX, y: toY, scale: 0.2, autoAlpha: 1 }, { scale: 1.3, autoAlpha: 0, duration: 0.7, ease: 'power2.out' }, GIFT_FALL);
}

// Times each throw so the gift, keeping part of the sleigh's speed, lands in a chimney that is on screen.
function scheduleDrops(flight, start, end, duration) {
  if (!dropLayer || !chimneys.length) return;
  const speed = (end - start) / duration;
  const layer = dropLayer.getBoundingClientRect();
  const onScreen = chimneys
    .map((chimney) => {
      const bounds = chimney.getBoundingClientRect();
      return { chimney, x: bounds.left + bounds.width / 2 - layer.left };
    })
    .filter(({ x }) => x > 24 && x < layer.width - 24);
  const picks = gsap.utils.shuffle(onScreen).slice(0, window.innerWidth < 720 ? 2 : 3);
  picks.forEach(({ chimney, x }) => {
    const launchX = x - speed * GIFT_CARRY * GIFT_FALL;
    const time = (launchX - start - flight.offsetWidth * 0.1) / speed;
    if (time < 0.2 || time > duration - 0.2) return;
    gsap.delayedCall(time, () => throwGift(flight, chimney));
  });
}

function flySanta() {
  const flight = document.querySelector('[data-santa-flight]');
  if (!flight) return;
  gsap.to('[data-santa-bob]', { y: -8, rotation: -3, duration: 1.1, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.ds-santa__leg--back', { rotation: 16, transformOrigin: '100% 0%', duration: 0.28, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.ds-santa__leg--front', { rotation: -16, transformOrigin: '0% 0%', duration: 0.28, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  const crossSky = () => {
    const start = -flight.offsetWidth;
    const end = stage.clientWidth;
    const duration = gsap.utils.clamp(8, 18, (end - start) / 90);
    gsap.fromTo(flight,
      { x: start, autoAlpha: 1 },
      { x: end, duration, ease: 'none', onComplete: () => gsap.delayedCall(random(2.5, 5), crossSky) });
    scheduleDrops(flight, start, end, duration);
  };
  gsap.delayedCall(1.6, crossSky);
}

function waveSanta() {
  gsap.fromTo('[data-santa-arm]', { rotation: -12 }, { rotation: 22, transformOrigin: '0% 100%', duration: 0.45, repeat: -1, yoyo: true, ease: 'sine.inOut' });
}

// --- Start -------------------------------------------------------------------------------------------------------------

if (reduceMotion) showSignatures();
if (!reduceMotion) {
  twinkleStars();
  blinkLights();
  animateTown();
  flySanta();
  waveSanta();
  gsap.fromTo('[data-moon]', { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 1.4, ease: 'power2.out' });
  if (startsOpen) {
    gsap.fromTo(cardLines, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out', onComplete: writeSignatures });
  } else {
    gsap.fromTo(box, { y: -90, autoAlpha: 0, rotation: -8 }, { y: 0, autoAlpha: 1, rotation: 0, duration: 1.1, delay: 0.2, ease: 'bounce.out' });
    gsap.fromTo(hint, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, delay: 1.1, ease: 'power2.out' });
    startIdle();
  }
  if (finePointer) {
    addTilt(scene, box, 22, () => giftState() === 'closed');
    addTilt(postcard, card, 8, () => giftState() === 'open');
  }
}
