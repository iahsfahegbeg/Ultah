/* ==========================================
   script.js - Nisa 21st Birthday Website
   ========================================== */

/* =====================
   PARTICLE CANVAS (Opening)
   ===================== */
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  window.addEventListener('resize', () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; });

  const count = 55;
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: Math.random() * 2 + 0.5,
    dx: (Math.random() - 0.5) * 0.35, dy: (Math.random() - 0.5) * 0.35,
    alpha: Math.random() * 0.5 + 0.1,
  }));

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201,169,110,${p.alpha})`;
      ctx.fill();
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* =====================
   OPEN LETTER BUTTON
   ===================== */
document.getElementById('open-btn').addEventListener('click', function () {
  const opening = document.getElementById('opening-screen');
  const main = document.getElementById('main-website');
  const player = document.getElementById('music-player');

  opening.classList.add('fade-out');

  setTimeout(() => {
    main.classList.add('visible');
    player.classList.add('visible');
    startConfetti();
    startTyping();
    startMusic();
    observeScrollFade();
  }, 800);
});

/* =====================
   MUSIC PLAYER
   ===================== */
const audio = document.getElementById('bg-audio');
let isPlaying = false;

function startMusic() {
  audio.volume = 0.45;
  audio.play().then(() => { isPlaying = true; updatePlayBtn(); }).catch(() => {});
}

function updatePlayBtn() {
  const btn = document.getElementById('play-pause-btn');
  btn.innerHTML = isPlaying ? '⏸' : '▶';
}

document.getElementById('play-pause-btn').addEventListener('click', () => {
  if (isPlaying) { audio.pause(); isPlaying = false; }
  else { audio.play(); isPlaying = true; }
  updatePlayBtn();
});

document.getElementById('volume-slider').addEventListener('input', function () {
  audio.volume = this.value;
});

/* =====================
   CONFETTI
   ===================== */
function startConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });

  const colors = ['#ffffff', '#c9a96e', '#e8d5b0', '#d4c8b8', '#f0e8d8', '#c8c8c8'];
  const pieces = Array.from({ length: 60 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    w: Math.random() * 8 + 4,
    h: Math.random() * 4 + 2,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI,
    rotSpeed: (Math.random() - 0.5) * 0.03,
    speed: Math.random() * 1.2 + 0.4,
    swing: Math.random() * 1.5,
    swingSpeed: Math.random() * 0.02 + 0.005,
    swingOffset: Math.random() * Math.PI * 2,
    alpha: Math.random() * 0.6 + 0.4,
  }));

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frame++;
    for (const p of pieces) {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x + Math.sin(frame * p.swingSpeed + p.swingOffset) * p.swing * 8, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
      p.y += p.speed;
      p.rot += p.rotSpeed;
      if (p.y > canvas.height + 20) {
        p.y = -20; p.x = Math.random() * canvas.width;
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* =====================
   TYPING EFFECT (Hero)
   ===================== */
function startTyping() {
  const el = document.getElementById('typing-text');
  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  const text = 'Happy 21st Birthday, Nisa';
  let i = 0;
  el.textContent = '';
  el.appendChild(cursor);

  const interval = setInterval(() => {
    if (i < text.length) {
      el.insertBefore(document.createTextNode(text[i]), cursor);
      i++;
    } else {
      clearInterval(interval);
    }
  }, 80);
}

/* =====================
   LETTER TYPEWRITER
   ===================== */
const letterText = `Untuk Nisa,

Selamat ulang tahun yang ke-21. 🎂✨

Aku benar-benar bersyukur bisa mengenalmu. Dari semua hari yang pernah kita lewati, semua cerita, tawa, dan kenangan yang pernah kita bagi, semuanya akan selalu menjadi bagian yang berharga dalam hidupku. Meskipun pada akhirnya jalan yang kita tempuh tidak lagi sama, aku tetap bersyukur karena pernah dipertemukan denganmu.

Dan ya, meskipun sekarang kita tidak lagi benar-benar seeing each other seperti dulu, aku masih menyimpan banyak kenangan baik tentangmu. Waktu mungkin telah membawa banyak perubahan, tetapi rasa syukurku karena pernah mengenalmu tidak pernah berubah.

Hari ini, di usiamu yang ke-21, aku hanya ingin mengucapkan selamat dan mendoakan yang terbaik untukmu. Selamat atas sejauh apa kamu telah bertumbuh, bertahan, dan melewati begitu banyak hal hingga sampai di titik ini. Tidak semua perjalanan selalu mudah, tetapi kamu telah berhasil melaluinya, dan itu adalah sesuatu yang patut disyukuri.

Semoga di usia yang baru ini, kamu selalu diberikan kesehatan, kebahagiaan, ketenangan, serta dikelilingi oleh orang-orang yang tulus menyayangimu. Semoga segala impian yang kamu simpan perlahan menemukan jalannya untuk menjadi nyata, dan semoga apa pun yang sedang kamu perjuangkan dapat berjalan dengan baik.

Dan ada satu hal yang ingin aku titipkan untukmu.

Ingat, umurmu tidak hanya bertambah, tetapi juga berkurang. Setiap tahun yang berlalu adalah pengingat bahwa waktu terus berjalan. Maka, jagalah dirimu baik-baik, hargai setiap kesempatan yang diberikan, dan jangan melakukan hal-hal yang suatu hari nanti hanya akan membuatmu menyesal telah melakukannya.

Hiduplah dengan sebaik-baiknya. Berbuatlah banyak kebaikan, syukuri hal-hal kecil yang sering kali luput dari perhatian, dan jangan lupa untuk selalu membahagiakan dirimu sendiri. Tidak semua hal harus berjalan sempurna, dan tidak semua orang harus selalu mengerti. Yang terpenting, tetaplah menjadi dirimu sendiri dan teruslah bertumbuh menjadi pribadi yang lebih baik dari hari ke hari.

Terima kasih untuk semua hari yang pernah kita lalui bersama. Terima kasih untuk setiap kenangan yang pernah tercipta. Mungkin beberapa hal memang ditakdirkan untuk menjadi bagian dari masa lalu, tetapi bukan berarti semua hal itu kehilangan maknanya.

Aku hanya berharap, di mana pun kamu berada, dengan siapa pun kamu berjalan, dan apa pun yang sedang kamu perjuangkan, semoga kamu selalu baik-baik saja dan menemukan kebahagiaan yang pantas kamu dapatkan.

Happy 21st Birthday, Nisa. 🤍

Thank you for being a part of my story.

Semoga tahun ini menjadi salah satu tahun terbaik dalam hidupmu, dan semoga Tuhan senantiasa menjaga setiap langkahmu.`;

let letterStarted = false;

function startLetterTypewriter() {
  if (letterStarted) return;
  letterStarted = true;
  const el = document.getElementById('letter-body');
  const sig = document.querySelector('.letter-signature');
  el.textContent = '';
  let i = 0;
  const speed = 18;

  function type() {
    if (i < letterText.length) {
      el.textContent += letterText[i];
      i++;
      setTimeout(type, speed);
    } else {
      setTimeout(() => sig.classList.add('visible'), 600);
    }
  }
  type();
}

/* =====================
   STAR CANVAS (Closing)
   ===================== */
function initStars() {
  const canvas = document.getElementById('star-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
  resize();
  window.addEventListener('resize', resize);

  const stars = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.3,
    alpha: Math.random(), speed: Math.random() * 0.015 + 0.005,
    dir: Math.random() > 0.5 ? 1 : -1,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.alpha += s.speed * s.dir;
      if (s.alpha >= 1 || s.alpha <= 0) s.dir *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201,169,110,${s.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* =====================
   SCROLL OBSERVER
   ===================== */
function observeScrollFade() {
  const items = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        // Start letter typewriter when letter section visible
        if (e.target.id === 'letter-trigger') startLetterTypewriter();
      }
    });
  }, { threshold: 0.15 });
  items.forEach(el => observer.observe(el));

  // Observe closing section for stars
  const closing = document.getElementById('closing-section');
  const closingObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) initStars();
  }, { threshold: 0.1 });
  if (closing) closingObs.observe(closing);
}
