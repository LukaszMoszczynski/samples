// Page-wide snow on one canvas behind the content (components/atoms/snowfall). One requestAnimationFrame loop and a
// capped number of flakes, fewer on phones; the loop stops while the tab is hidden. Snow keeps falling until the
// visitor pauses it with the fixed button (WCAG 2.2.2); with reduced motion it starts paused and the button starts it.
// The story can ask for heavier snow (the night street at the end) with a "snowfall:heavier" event on the document.

const FLAKES_DESKTOP = 70;
const FLAKES_PHONE = 35;
const PHONE_WIDTH = 720;
const HEAVY_DENSITY = 2; // heavier snow doubles the flakes
const MAX_STEP = 0.05; // seconds: a long gap between frames (a busy tab) moves flakes no further than this

function readColour(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function setUpSnowfall(container) {
  const canvas = container.querySelector('[data-snow-canvas]');
  const toggle = container.querySelector('[data-snow-toggle]');
  const context = canvas.getContext('2d');
  if (!context) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fill = readColour('--palette-neutral-0');
  const rim = readColour('--palette-secondary-600');
  let flakes = [];
  let width = 0;
  let height = 0;
  let isRunning = false;
  let hasStarted = false; // with reduced motion the canvas stays empty until the button starts the snow
  let frameId = 0;
  let lastTime = 0;
  let density = 1;

  const makeFlake = (anywhere) => ({
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : -10,
    radius: 1.5 + Math.random() * 3,
    speed: 18 + Math.random() * 36, // px per second
    phase: Math.random() * Math.PI * 2,
    sway: 8 + Math.random() * 18, // px per second, side to side
  });

  const draw = () => {
    context.clearRect(0, 0, width, height);
    context.fillStyle = fill;
    context.strokeStyle = rim;
    context.globalAlpha = 0.9;
    context.lineWidth = 1;
    for (const flake of flakes) {
      context.beginPath();
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fill();
      context.stroke();
    }
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = (width < PHONE_WIDTH ? FLAKES_PHONE : FLAKES_DESKTOP) * density;
    flakes = flakes.slice(0, count);
    while (flakes.length < count) flakes.push(makeFlake(true));
    if (hasStarted) draw();
  };

  const step = (time) => {
    const seconds = Math.min(MAX_STEP, (time - lastTime) / 1000);
    lastTime = time;
    for (const flake of flakes) {
      flake.phase += seconds;
      flake.y += flake.speed * seconds;
      flake.x += Math.cos(flake.phase) * flake.sway * seconds;
      if (flake.y > height + 10) Object.assign(flake, makeFlake(false));
      if (flake.x < -10) flake.x = width + 10;
      if (flake.x > width + 10) flake.x = -10;
    }
    draw();
    frameId = window.requestAnimationFrame(step);
  };

  const startLoop = () => {
    if (frameId) return;
    lastTime = performance.now();
    frameId = window.requestAnimationFrame(step);
  };

  const stopLoop = () => {
    window.cancelAnimationFrame(frameId);
    frameId = 0;
  };

  const setRunning = (running) => {
    isRunning = running;
    hasStarted = hasStarted || running;
    toggle.textContent = running ? toggle.dataset.stopText : toggle.dataset.startText;
    if (running && !document.hidden) startLoop();
    else stopLoop();
  };

  resize();
  toggle.hidden = false;
  toggle.addEventListener('click', () => setRunning(!isRunning));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop();
    else if (isRunning) startLoop();
  });
  window.addEventListener('resize', resize);
  document.addEventListener('snowfall:heavier', () => {
    density = HEAVY_DENSITY;
    resize();
  });
  setRunning(!reduceMotion);
}

document.querySelectorAll('[data-snowfall]').forEach(setUpSnowfall);
