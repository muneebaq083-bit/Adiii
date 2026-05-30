/* ════════════════════════════════════════════
   BIRTHDAY WEBSITE — script.js
   All 4 pages, one file
════════════════════════════════════════════ */

/* ══════════════════════════════════
   STARS & GALAXY BACKGROUND
══════════════════════════════════ */
const canvas = document.getElementById('starsCanvas');
const ctx    = canvas.getContext('2d');
let   stars  = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  generateStars();
}

function generateStars() {
  stars = [];
  const count = Math.floor((canvas.width * canvas.height) / 2800);
  for (let i = 0; i < count; i++) {
    stars.push({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      r:     Math.random() * 1.9 + 0.25,
      speed: Math.random() * 0.009 + 0.003,
      phase: Math.random() * Math.PI * 2,
      color: ['#ffffff','#ffd700','#ff85b3','#c084fc','#a8d8ff','#ffb3d1']
               [Math.floor(Math.random() * 6)]
    });
  }
}

function drawStars(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  /* Deep galaxy gradient */
  const g = ctx.createRadialGradient(
    canvas.width * .5, canvas.height * .45, 0,
    canvas.width * .5, canvas.height * .5,  canvas.width * .82
  );
  g.addColorStop(0,   '#100926');
  g.addColorStop(.45, '#070620');
  g.addColorStop(1,   '#020818');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  /* Nebula wisps */
  [
    { x:.28, y:.3,  r:.48, c:'rgba(192,132,252,.08)' },
    { x:.72, y:.68, r:.4,  c:'rgba(255,133,179,.07)' },
    { x:.5,  y:.8,  r:.35, c:'rgba(99,102,241,.05)'  }
  ].forEach(n => {
    const ng = ctx.createRadialGradient(
      canvas.width*n.x, canvas.height*n.y, 0,
      canvas.width*n.x, canvas.height*n.y, canvas.width*n.r
    );
    ng.addColorStop(0, n.c); ng.addColorStop(1, 'transparent');
    ctx.fillStyle = ng;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  });

  /* Stars */
  stars.forEach(s => {
    const a = .3 + .7 * (.5 + .5 * Math.sin(t * s.speed * 60 + s.phase));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = s.color;
    ctx.globalAlpha = a;
    ctx.fill();

    /* Glow halo for bigger stars */
    if (s.r > 1.4) {
      const grd = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 5);
      grd.addColorStop(0, s.color.includes('#') ? hexToRgba(s.color, .35) : s.color);
      grd.addColorStop(1, 'transparent');
      ctx.fillStyle = grd;
      ctx.globalAlpha = a * .45;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * 5, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  ctx.globalAlpha = 1;
}

function hexToRgba(hex, a) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${a})`;
}

let animT = 0;
(function loop(ts) {
  animT = ts / 1000;
  drawStars(animT);
  requestAnimationFrame(loop);
})(0);

window.addEventListener('resize', resizeCanvas);
resizeCanvas();


/* ══════════════════════════════════
   FLOATING EMOJIS
══════════════════════════════════ */
const EMOJI_SETS = {
  1: ['🎈','🎉','🌸','✨','💖','🎂','🌟','💝','🥰','🎊','💫','🌺','🎀','💐'],
  2: ['💖','🌸','✨','🎉','💝','🌟','🥰','💫','🎀','💐','🌺','🎈','💕'],
  3: ['📸','💖','🌸','✨','🎉','💝','🌟','🥰','💫','🎀','🌺','💐'],
  4: ['❤️','💖','🌸','✨','💝','🌟','🥰','💫','💗','💕','🌺','💞','🎀']
};

let currentPage = 1;
let floaterTimer = null;

const floatersEl = document.getElementById('floaters');

function spawnFloater() {
  const list = EMOJI_SETS[currentPage] || EMOJI_SETS[1];
  const el   = document.createElement('div');
  el.className   = 'floater';
  el.textContent = list[Math.floor(Math.random() * list.length)];
  el.style.left  = Math.random() * 100 + 'vw';
  const dur = 5.5 + Math.random() * 7;
  el.style.animationDuration = dur + 's';
  el.style.animationDelay   = (Math.random() * 1.5) + 's';
  el.style.fontSize = (1.1 + Math.random() * 1.4) + 'rem';
  floatersEl.appendChild(el);
  setTimeout(() => el.remove(), (dur + 2) * 1000);
}

function startFloaters() {
  if (floaterTimer) clearInterval(floaterTimer);
  for (let i = 0; i < 10; i++) setTimeout(spawnFloater, i * 160);
  floaterTimer = setInterval(spawnFloater, 600);
}

startFloaters();


/* ══════════════════════════════════
   SHOOTING STARS (Page 4 mainly)
══════════════════════════════════ */
const shootEl = document.getElementById('shootingStars');
let   shootTimer = null;

function spawnShootingStar() {
  const el  = document.createElement('div');
  el.className = 'shooting-star';
  const ang = -(14 + Math.random() * 26);
  el.style.setProperty('--ang', ang + 'deg');
  el.style.top   = Math.random() * 70 + 'vh';
  el.style.left  = (Math.random() * 60 - 10) + 'vw';
  const dur = .75 + Math.random() * .85;
  el.style.animationDuration = dur + 's';
  el.style.width = (75 + Math.random() * 130) + 'px';
  shootEl.appendChild(el);
  setTimeout(() => el.remove(), dur * 1000 + 100);
}

function startShootingStars() {
  if (shootTimer) clearInterval(shootTimer);
  spawnShootingStar();
  setTimeout(spawnShootingStar, 900);
  shootTimer = setInterval(spawnShootingStar, 1900);
}

function stopShootingStars() {
  if (shootTimer) { clearInterval(shootTimer); shootTimer = null; }
}


/* ══════════════════════════════════
   PAGE NAVIGATION
══════════════════════════════════ */
function goToPage(num) {
  const prev = document.getElementById('page' + currentPage);
  const next = document.getElementById('page' + num);
  if (!next || num === currentPage) return;

  prev.classList.add('exit');
  setTimeout(() => {
    prev.classList.remove('active', 'exit');
  }, 420);

  next.classList.add('active');
  currentPage = num;

  /* Page-specific side effects */
  if (num === 4) startShootingStars();
  else           stopShootingStars();
}


/* ══════════════════════════════════
   GIFT BOX — Page 1
══════════════════════════════════ */
function openGift() {
  const box = document.getElementById('giftBox');
  if (box.classList.contains('opened')) return;
  box.classList.add('opened');
  spawnConfetti();
  setTimeout(() => goToPage(2), 900);
}

function spawnConfetti() {
  const colors = ['#ffd700','#ff85b3','#c084fc','#ff6b6b','#4ecdc4','#ffe66d','#a8d8ff'];
  const burst  = document.getElementById('confettiBurst');
  for (let i = 0; i < 70; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left       = (28 + Math.random() * 44) + 'vw';
    p.style.top        = (20 + Math.random() * 40) + 'vh';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.transform  = `rotate(${Math.random() * 360}deg)`;
    p.style.animationDelay = (Math.random() * .35) + 's';
    p.style.width  = (8 + Math.random() * 8) + 'px';
    p.style.height = (8 + Math.random() * 8) + 'px';
    burst.appendChild(p);
    setTimeout(() => p.remove(), 1400);
  }
}


/* ══════════════════════════════════
   RESTART — Go back to Page 1
══════════════════════════════════ */
function restartWebsite() {
  const cur = document.getElementById('page' + currentPage);
  cur.classList.add('exit');
  setTimeout(() => { cur.classList.remove('active', 'exit'); }, 420);

  // Reset gift box
  const box = document.getElementById('giftBox');
  if (box) box.classList.remove('opened');

  stopShootingStars();
  currentPage = 1;
  const pg1 = document.getElementById('page1');
  pg1.classList.add('active');
}
