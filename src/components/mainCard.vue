<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import emailjs from '@emailjs/browser';
import OrbitalViewer from './OrbitalViewer.vue';

// ── Download helpers ──────────────────────────────────────────────────────────
const error = ref(null);

const downloadFile = async (url, filename) => {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    const a = Object.assign(document.createElement('a'), {
      href: window.URL.createObjectURL(blob),
      download: filename
    });
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(a.href);
  } catch (err) {
    error.value = err.message;
    console.error('Download failed:', err);
  }
};

const downloadResume = () => downloadFile(
  process.env.NODE_ENV === 'production' ? process.env.VUE_APP_RESUME_URL : 'http://localhost:3000/download-resume',
  'ClydeResume.pdf'
);
const downloadCV = () => downloadFile(
  process.env.NODE_ENV === 'production' ? process.env.VUE_APP_CV_URL : 'http://localhost:3000/download-cv',
  'ClydeCV.pdf'
);

// ── Theme ─────────────────────────────────────────────────────────────────────
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const isDark = ref(savedTheme ? savedTheme === 'dark' : prefersDark);

const toggleTheme = () => {
  isDark.value = !isDark.value;
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light');
};

// ── Typewriter ────────────────────────────────────────────────────────────────
const roles = [
  'Full-Stack Developer',
  'Quantum Computing Researcher',
  'UCLA Computer Science & Linguistics',
  'Leverages AI to build impactful solutions',
];
const displayedRole = ref('');
let roleIndex = 0;
let charIndex = 0;
let typing = true;
let typeTimer = null;

const typeEffect = () => {
  const current = roles[roleIndex];
  if (typing) {
    displayedRole.value = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      typing = false;
      typeTimer = setTimeout(typeEffect, 2000);
      return;
    }
  } else {
    displayedRole.value = current.slice(0, --charIndex);
    if (charIndex === 0) {
      typing = true;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  typeTimer = setTimeout(typeEffect, typing ? 80 : 40);
};

// ── Scroll progress ───────────────────────────────────────────────────────────
const scrollProgress = ref(0);
const updateScrollProgress = () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.value = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
};

// ── Smooth scroll ─────────────────────────────────────────────────────────────
const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

// ── Particles ─────────────────────────────────────────────────────────────────
const initParticles = () => {
  const canvas = document.querySelector('.particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', resize);
  resize();

  const RAVE_COLORS = ['#ff00ff','#00ffff','#ff6600','#ffff00','#7b2fff','#00ff88','#ff3366','#33ccff'];

  // ── Shooting Stars ──────────────────────────────────────────────────────────
  class Star {
    constructor() { this.reset(true); }
    reset(initial = false) {
      // spawn from a random edge or (on init) anywhere on canvas
      if (initial) {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
      } else {
        // spawn from random edge
        const edge = Math.floor(Math.random() * 4);
        if (edge === 0) { this.x = Math.random() * canvas.width; this.y = -10; }
        else if (edge === 1) { this.x = canvas.width + 10; this.y = Math.random() * canvas.height; }
        else if (edge === 2) { this.x = Math.random() * canvas.width; this.y = canvas.height + 10; }
        else { this.x = -10; this.y = Math.random() * canvas.height; }
      }
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 7 + 3;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.length = Math.random() * 120 + 60;
      this.width = Math.random() * 2.5 + 0.8;
      this.color = RAVE_COLORS[Math.floor(Math.random() * RAVE_COLORS.length)];
      this.opacity = Math.random() * 0.7 + 0.3;
      this.life = 1;           // 1 → 0 fade-out
      this.decay = Math.random() * 0.008 + 0.003;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life -= this.decay;
      if (
        this.life <= 0 ||
        this.x < -200 || this.x > canvas.width + 200 ||
        this.y < -200 || this.y > canvas.height + 200
      ) { this.reset(); }
    }
    draw() {
      const alpha = this.opacity * this.life;
      // tail gradient
      const tailX = this.x - this.vx / Math.hypot(this.vx, this.vy) * this.length;
      const tailY = this.y - this.vy / Math.hypot(this.vx, this.vy) * this.length;
      const grad = ctx.createLinearGradient(tailX, tailY, this.x, this.y);
      grad.addColorStop(0, `rgba(255,255,255,0)`);
      grad.addColorStop(0.5, `${this.color}${Math.round(alpha * 80).toString(16).padStart(2,'0')}`);
      grad.addColorStop(1, `${this.color}${Math.round(alpha * 255).toString(16).padStart(2,'0')}`);

      ctx.save();
      ctx.strokeStyle = grad;
      ctx.lineWidth = this.width;
      ctx.shadowBlur = 12;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(this.x, this.y);
      ctx.stroke();

      // bright head dot
      ctx.shadowBlur = 20;
      ctx.fillStyle = `rgba(255,255,255,${alpha * 0.9})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.width * 1.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // ── Ambient Dots ────────────────────────────────────────────────────────────
  class Dot {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 1.8 + 0.4;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.18 + 0.04;
      this.color = RAVE_COLORS[Math.floor(Math.random() * RAVE_COLORS.length)];
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x > canvas.width + 5 || this.x < -5 || this.y > canvas.height + 5 || this.y < -5) this.reset();
    }
    draw() {
      ctx.fillStyle = this.color + Math.round(this.opacity * 255).toString(16).padStart(2,'0');
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const stars = Array.from({ length: 55 }, () => new Star());
  const dots  = Array.from({ length: 50 }, () => new Dot());

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dots.forEach(d  => { d.update();  d.draw();  });
    stars.forEach(s => { s.update(); s.draw(); });
    requestAnimationFrame(animate);
  };
  animate();
};

// ── Contact form ──────────────────────────────────────────────────────────────
const contactForm = ref({ name: '', email: '', message: '' });
const isSubmitting = ref(false);
const submitMessage = ref('');

const emailjsConfig = {
  serviceId: process.env.VUE_APP_EMAILJS_SERVICE_ID,
  templateId: process.env.VUE_APP_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.VUE_APP_EMAILJS_PUBLIC_KEY
};

const submitContactForm = async () => {
  if (!contactForm.value.name || !contactForm.value.email || !contactForm.value.message) {
    submitMessage.value = 'Please fill in all fields.';
    return;
  }
  isSubmitting.value = true;
  submitMessage.value = '';
  try {
    await emailjs.send(
      emailjsConfig.serviceId,
      emailjsConfig.templateId,
      { name: contactForm.value.name, email: contactForm.value.email, message: contactForm.value.message, to_email: 'clyde0513@g.ucla.edu' },
      emailjsConfig.publicKey
    );
    submitMessage.value = 'Message sent successfully! Thank you for reaching out.';
    contactForm.value = { name: '', email: '', message: '' };
    setTimeout(() => { submitMessage.value = ''; }, 4000);
  } catch (err) {
    console.error('EmailJS error:', err);
    submitMessage.value = 'Failed to send message. Please try again later.';
  } finally {
    isSubmitting.value = false;
  }
};

// ── Bible verse ───────────────────────────────────────────────────────────────
const showBibleVerse = ref(false);
const bibleVerse = ref(null);
const isLoadingVerse = ref(false);

const fetchRandomBibleVerse = async () => {
  isLoadingVerse.value = true;
  showBibleVerse.value = true;
  try {
    const res = await fetch('https://bible-api.com/data/dra/random');
    if (!res.ok) throw new Error('fetch failed');
    const data = await res.json();
    const v = data.random_verse;
    bibleVerse.value = { text: v.text, reference: `${v.book} ${v.chapter}:${v.verse}` };
  } catch {
    bibleVerse.value = {
      text: 'For God so loved the world, as to give his only begotten Son; that whosoever believeth in him, may not perish, but may have life everlasting.',
      reference: 'John 3:16 (DRA)'
    };
  } finally {
    isLoadingVerse.value = false;
  }
};

const closeBibleVerse = () => { showBibleVerse.value = false; };

// ── Rave Music (Web Audio API) ────────────────────────────────────────────────
const raveOn = ref(false);
let _audioCtx = null;
let _raveTimer = null;
let _nextBeat = 0;
let _beat = 0;
const BPM = 140;

const _getCtx = () => {
  if (!_audioCtx) {
    _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    // Unlock iOS / Android: play a silent buffer in the user gesture call stack
    const unlock = _audioCtx.createBuffer(1, 1, _audioCtx.sampleRate);
    const src = _audioCtx.createBufferSource();
    src.buffer = unlock;
    src.connect(_audioCtx.destination);
    src.start(0);
  }
  return _audioCtx;
};

const _kick = (ctx, t) => {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.connect(g); g.connect(ctx.destination);
  o.frequency.setValueAtTime(160, t);
  o.frequency.exponentialRampToValueAtTime(0.001, t + 0.5);
  g.gain.setValueAtTime(1.2, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
  o.start(t); o.stop(t + 0.5);
};

const _noise = (ctx, dur) => {
  const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
  const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return buf;
};

const _snare = (ctx, t) => {
  const src = ctx.createBufferSource(); src.buffer = _noise(ctx, 0.15);
  const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1000;
  const g = ctx.createGain(); src.connect(f); f.connect(g); g.connect(ctx.destination);
  g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
  src.start(t); src.stop(t + 0.15);
};

const _hihat = (ctx, t, open = false) => {
  const dur = open ? 0.22 : 0.045;
  const src = ctx.createBufferSource(); src.buffer = _noise(ctx, dur);
  const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 8000;
  const g = ctx.createGain(); src.connect(f); f.connect(g); g.connect(ctx.destination);
  g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.start(t); src.stop(t + dur);
};

const _bass = (ctx, t, freq) => {
  const o = ctx.createOscillator(); o.type = 'sawtooth';
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600; f.Q.value = 12;
  const g = ctx.createGain(); o.connect(f); f.connect(g); g.connect(ctx.destination);
  o.frequency.setValueAtTime(freq, t);
  f.frequency.setValueAtTime(600, t); f.frequency.exponentialRampToValueAtTime(100, t + 0.22);
  g.gain.setValueAtTime(0.28, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
  o.start(t); o.stop(t + 0.22);
};

const _BASS = [80, 80, 100, 60, 80, 90, 80, 120];

const _schedule = () => {
  const ctx = _getCtx();
  const sixteenth = (60 / BPM) / 4;
  while (_nextBeat < ctx.currentTime + 0.2) {
    const b = _beat % 16;
    if (b % 4 === 0) _kick(ctx, _nextBeat);
    if (b === 4 || b === 12) _snare(ctx, _nextBeat);
    if (b % 2 === 0) _hihat(ctx, _nextBeat, b === 6 || b === 14);
    if (b % 4 === 0) _bass(ctx, _nextBeat, _BASS[Math.floor(_beat / 2) % 8]);
    _beat++; _nextBeat += sixteenth;
  }
};

const toggleRave = () => {
  if (raveOn.value) {
    clearInterval(_raveTimer); _raveTimer = null;
    raveOn.value = false;
    return;
  }
  // Must stay synchronous — async severs iOS user-activation chain
  const ctx = _getCtx();
  ctx.resume();          // returns a promise but must NOT await it
  raveOn.value = true;
  // Short delay lets the context transition to "running" on mobile
  setTimeout(() => {
    _nextBeat = ctx.currentTime + 0.15; _beat = 0;
    _schedule();
    _raveTimer = setInterval(_schedule, 50);
  }, 100);
};

// ── Lifecycle ─────────────────────────────────────────────────────────────────
onMounted(() => {
  initParticles();
  window.addEventListener('scroll', updateScrollProgress);
  typeEffect();
});

onUnmounted(() => {
  window.removeEventListener('scroll', updateScrollProgress);
  clearTimeout(typeTimer);
  if (_raveTimer) clearInterval(_raveTimer);
  if (_audioCtx) { _audioCtx.close(); _audioCtx = null; }
});
</script>

<template>
  <div class="wrapper" :class="{ dark: isDark, rave: raveOn }">
    <canvas class="particles"></canvas>
    <div class="progress-bar" :style="{ width: scrollProgress + '%' }"></div>

    <!-- Fixed controls -->
    <div class="fixed-controls">
      <button class="ctrl-btn rave-btn" :class="{ active: raveOn }" @click="toggleRave" :aria-label="raveOn ? 'Stop rave' : 'Start rave'" title="Rave mode">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
        </svg>
      </button>
      <button class="ctrl-btn" @click="toggleTheme" :aria-label="isDark ? 'Light mode' : 'Dark mode'">
        <svg v-if="isDark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
      </button>
    </div>

    <!-- ── HERO ── -->
    <section class="hero">
      <div class="hero-content">
        <p class="greeting">Hi, my name is</p>
        <h1 class="hero-name">Clyde Villacrusis</h1>
        <h2 class="hero-role">{{ displayedRole }}<span class="cursor">|</span></h2>
        <p class="hero-bio">
          Recent graduated Computer Science &amp; Linguistics at <strong>UCLA</strong> (Class of 2026), building at the intersection
          of full-stack engineering, quantum computing research, and AI.
        </p>

        <div class="hero-cta">
          <button @click="scrollTo('about')" class="btn btn-primary">About me</button>
          <button @click="scrollTo('contact')" class="btn btn-outline">Get in touch</button>
          <a href="https://github.com/Clyde0513" target="_blank" rel="noopener noreferrer" class="icon-link" title="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
          </a>
          <a href="https://www.linkedin.com/in/clydevillacrusis/" target="_blank" rel="noopener noreferrer" class="icon-link" title="LinkedIn">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </a>
        </div>

        <div class="download-row">
          <button @click="downloadResume" class="dl-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Resume
          </button>
          <button @click="downloadCV" class="dl-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            CV
          </button>
        </div>
      </div>

      <div class="hero-avatar">
        <div class="avatar-ring">
          <img src="../assets/me.png" alt="Clyde Villacrusis" class="avatar-img">
        </div>
        <div class="avatar-badge">
          <span class="badge-dot"></span>
          Open to opportunities
        </div>
      </div>
    </section>

    <!-- ── NAV PILLS ── -->
    <nav class="pill-nav">
      <router-link to="/internships" class="pill">Experience</router-link>
      <router-link to="/projects" class="pill">Projects</router-link>
      <router-link to="/research" class="pill">Research</router-link>
      <router-link to="/classes" class="pill">Courses</router-link>
      <router-link to="/interests" class="pill">Interests</router-link>
      <router-link to="/checkers" class="pill pill-special">AI Checkers ↗</router-link>
    </nav>

    <!-- ── ABOUT ── -->
    <section id="about" class="section">
      <div class="section-label">About</div>
      <div class="section-divider"></div>

      <div class="about-grid">
        <div class="about-text">
          <p>
            I'm a Computer Science &amp; Linguistics double major at UCLA graduated Spring 2026.
            My work spans <strong>full-stack web applications</strong>, <strong>quantum computing research</strong>,
            and <strong>ML-driven applications</strong>.
          </p>
          <p>
            During my sophomore to junior year, I interned at <strong>UCLA Health</strong>, where our team shipped an AI blood pressure
            digitization tool using GPT enterprise models and HandwrittenOCR presented to healthcare executives
            in May 2025, with a follow-up phase beginning Fall 2025.
          </p>
          <p>
            I was a <strong>Tech Lead</strong> at the Quantum Computing Student Association (UCLA),
            co-organized <strong>QuARC</strong> &amp; <strong>QDC (Quantum Device Consortium)</strong> (400+ attendees, 30+ speakers from Google Quantum, IBM, Aqora, QBlox, and more),
            and led a 3-person development team at <strong>AIA</strong> building the Palisades Architects Connection platform.
          </p>
          <p>
            Outside of tech, I was Co-Executive Director of <strong>KAWAN</strong> (Filipino-Catholic Club)
            and was an active member of <strong>PIES</strong>.
            <span class="cross-icon" @click="fetchRandomBibleVerse" title="Click for a Bible verse">✝</span>
          </p>
        </div>

        <div class="about-sidebar">
          <div class="status-card">
            <div class="status-dot"></div>
            <div>
              <p class="status-label">Current research</p>
              <p class="status-value">Comparing VQEs with QMProt dataset: Exploring protein structures via quantum techniques and Pennylane</p>
            </div>
          </div>

          <div class="facts-grid">
            <div class="fact-card">
              <span class="fact-number">11+</span>
              <span class="fact-label">Projects</span>
            </div>
            <div class="fact-card">
              <span class="fact-number">6+</span>
              <span class="fact-label">Internships</span>
            </div>
            <div class="fact-card">
              <span class="fact-number">2</span>
              <span class="fact-label">Majors</span>
            </div>
            <div class="fact-card">
              <span class="fact-number">2026</span>
              <span class="fact-label">Graduation</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── QUANTUM ORBITAL ── -->
    <section class="section">
      <OrbitalViewer />
    </section>

    <!-- ── TECHNOLOGIES ── -->
    <section class="section tech-section">
      <div class="section-label">Technologies</div>
      <div class="section-divider"></div>
      <div class="tech-row">
        <div class="tech-item"><img src="../assets/c++.png" alt="C++" loading="lazy"><span>C++</span></div>
        <div class="tech-item"><img src="../assets/C.png" alt="C" loading="lazy"><span>C</span></div>
        <div class="tech-item"><img src="../assets/Js.png" alt="JavaScript" loading="lazy"><span>JS</span></div>
        <div class="tech-item"><img src="../assets/python.png" alt="Python" loading="lazy"><span>Python</span></div>
        <div class="tech-item"><img src="../assets/Vue.png" alt="Vue.js" loading="lazy"><span>Vue.js</span></div>
        <div class="tech-item"><img src="../assets/java.png" alt="Java" loading="lazy"><span>Java</span></div>
      </div>
    </section>

    <!-- ── CONTACT ── -->
    <section id="contact" class="section contact-section">
      <div class="section-label">Contact</div>
      <div class="section-divider"></div>

      <div class="contact-grid">
        <div class="contact-intro">
          <h2 class="contact-heading">Let's work together.</h2>
          <p class="contact-sub">
            Whether it's a job opportunity, research collaboration, or just saying hi,
            my inbox is always open.
          </p>
          <a href="mailto:clyde0513@g.ucla.edu" class="email-link">clyde0513@g.ucla.edu</a>
        </div>

        <form class="contact-form" @submit.prevent="submitContactForm">
          <div class="form-group">
            <label for="cf-name">Name</label>
            <input id="cf-name" type="text" v-model="contactForm.name" placeholder="Your name" required>
          </div>
          <div class="form-group">
            <label for="cf-email">Email</label>
            <input id="cf-email" type="email" v-model="contactForm.email" placeholder="you@example.com" required>
          </div>
          <div class="form-group">
            <label for="cf-message">Message</label>
            <textarea id="cf-message" v-model="contactForm.message" rows="5" placeholder="What's on your mind?" required></textarea>
          </div>
          <button type="submit" class="submit-btn" :disabled="isSubmitting">
            {{ isSubmitting ? 'Sending…' : 'Send Message →' }}
          </button>
          <p v-if="submitMessage" class="submit-feedback" :class="{ success: submitMessage.includes('successfully') }">
            {{ submitMessage }}
          </p>
        </form>
      </div>
    </section>

    <!-- ── FOOTER ── -->
    <footer class="site-footer">
      <p>Designed &amp; Built by Clyde Villacrusis &nbsp;·&nbsp; © {{ new Date().getFullYear() }}</p>
    </footer>

    <!-- Bible Verse Modal -->
    <div v-if="showBibleVerse" class="modal-overlay" @click.self="closeBibleVerse">
      <div class="modal-box">
        <button class="modal-close" @click="closeBibleVerse">×</button>
        <div class="modal-icon">✝</div>
        <div v-if="isLoadingVerse" class="modal-loading">Loading verse…</div>
        <div v-else-if="bibleVerse" class="modal-verse">
          <p class="verse-text">"{{ bibleVerse.text }}"</p>
          <p class="verse-ref">— {{ bibleVerse.reference }}</p>
          <p class="verse-trans">Douay-Rheims (Catholic Bible)</p>
        </div>
        <button class="btn btn-outline modal-new" @click="fetchRandomBibleVerse" :disabled="isLoadingVerse">
          New verse
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ── CSS variables ─────────────────────────────────────────────────────────── */
.wrapper {
  --bg:            #0d2535;
  --bg2:           #0f2c3f;
  --card-bg:       #112d42;
  --card-border:   #1e4060;
  --accent:        #5eb8de;
  --accent-dim:    rgba(94,184,222,.12);
  --text-primary:  #cce0ec;
  --text-secondary:#7aaabf;
  --text-muted:    #4a7a94;
  background: var(--bg);
  color: var(--text-primary);
}

/* Light overrides */
.wrapper:not(.dark) {
  --bg:            #f0f5f9;
  --bg2:           #e6eef5;
  --card-bg:       #ffffff;
  --card-border:   #c9dde8;
  --accent:        #1a6fa0;
  --accent-dim:    rgba(26,111,160,.1);
  --text-primary:  #182635;
  --text-secondary:#3d6680;
  --text-muted:    #8aaabb;
}

/* ── Base ──────────────────────────────────────────────────────────────────── */
* { box-sizing: border-box; }

.wrapper {
  min-height: 100vh;
  font-family: 'Inter', 'Segoe UI', sans-serif;
  position: relative;
}

.particles {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.progress-bar {
  position: fixed;
  top: 0; left: 0;
  height: 3px;
  background: var(--accent);
  z-index: 200;
  transition: width .15s ease;
}

/* ── Fixed controls ────────────────────────────────────────────────────────── */
.fixed-controls {
  position: fixed;
  top: 1.25rem;
  right: 1.25rem;
  z-index: 100;
}

.ctrl-btn {
  width: 40px; height: 40px;
  border-radius: 50%;
  border: 1px solid var(--card-border);
  background: var(--card-bg);
  color: var(--text-primary);
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: border-color .2s, box-shadow .2s;
}
.ctrl-btn svg { width: 18px; height: 18px; }
.ctrl-btn:hover { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-dim); }

.fixed-controls { display: flex; flex-direction: column; gap: .5rem; }

/* Rave button */
.rave-btn.active {
  border-color: #ff00ff;
  color: #ff00ff;
  box-shadow: 0 0 12px #ff00ff88, 0 0 24px #ff00ff44;
  animation: rave-spin 0.43s linear infinite;
}
@keyframes rave-spin {
  0%   { border-color: #ff00ff; box-shadow: 0 0 14px #ff00ff99; color: #ff00ff; }
  14%  { border-color: #00ffff; box-shadow: 0 0 14px #00ffff99; color: #00ffff; }
  28%  { border-color: #ffff00; box-shadow: 0 0 14px #ffff0099; color: #ffff00; }
  42%  { border-color: #00ff88; box-shadow: 0 0 14px #00ff8899; color: #00ff88; }
  57%  { border-color: #ff6600; box-shadow: 0 0 14px #ff660099; color: #ff6600; }
  71%  { border-color: #7b2fff; box-shadow: 0 0 14px #7b2fff99; color: #7b2fff; }
  85%  { border-color: #ff3366; box-shadow: 0 0 14px #ff336699; color: #ff3366; }
  100% { border-color: #ff00ff; box-shadow: 0 0 14px #ff00ff99; color: #ff00ff; }
}

/* Background rave flash */
.wrapper.rave {
  animation: rave-bg 0.43s linear infinite;
}
@keyframes rave-bg {
  0%   { background: #0d2535; }
  14%  { background: #1a0025; }
  28%  { background: #001a1a; }
  42%  { background: #001510; }
  57%  { background: #1a0a00; }
  71%  { background: #0d003a; }
  85%  { background: #1a0010; }
  100% { background: #0d2535; }
}
.wrapper.rave:not(.dark) {
  animation: rave-bg-light 0.43s linear infinite;
}
@keyframes rave-bg-light {
  0%   { background: #f0f5f9; }
  14%  { background: #f5e8ff; }
  28%  { background: #e8ffff; }
  42%  { background: #e8fff5; }
  57%  { background: #fff3e8; }
  71%  { background: #f0e8ff; }
  85%  { background: #ffe8f0; }
  100% { background: #f0f5f9; }
}

/* ── Section wrappers ───────────────────────────────────────────────────────── */
.hero, .section, .pill-nav, .site-footer {
  position: relative;
  z-index: 1;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* ── HERO ──────────────────────────────────────────────────────────────────── */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
  padding-top: 4rem;
  padding-bottom: 4rem;
}

.hero-content { flex: 1; min-width: 0; }

.greeting {
  font-size: .95rem;
  color: var(--accent);
  letter-spacing: .12em;
  text-transform: uppercase;
  margin-bottom: .5rem;
}

.hero-name {
  font-size: clamp(2.4rem, 5vw, 4rem);
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 .5rem;
  line-height: 1.1;
}

.hero-role {
  font-size: clamp(1.1rem, 2.5vw, 1.6rem);
  font-weight: 400;
  color: var(--accent);
  margin: 0 0 1.4rem;
  min-height: 2.2rem;
}

.cursor { animation: blink .8s step-end infinite; }
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

.hero-bio {
  max-width: 520px;
  font-size: 1.05rem;
  line-height: 1.75;
  color: var(--text-secondary);
  margin-bottom: 2rem;
}
.hero-bio strong { color: var(--text-primary); }

/* CTA row */
.hero-cta {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.2rem;
}

.btn {
  padding: .65rem 1.4rem;
  border-radius: 6px;
  font-size: .95rem;
  font-weight: 500;
  cursor: pointer;
  transition: background .2s, color .2s, box-shadow .2s;
  text-decoration: none;
  border: none;
  font-family: inherit;
}
.btn-primary {
  background: var(--accent);
  color: #0d2535;
}
.btn-primary:hover { filter: brightness(1.1); box-shadow: 0 4px 16px var(--accent-dim); }
.btn-outline {
  background: transparent;
  color: var(--accent);
  border: 1.5px solid var(--accent);
}
.btn-outline:hover { background: var(--accent-dim); }

.icon-link {
  display: flex; align-items: center; justify-content: center;
  width: 36px; height: 36px;
  color: var(--text-secondary);
  transition: color .2s, transform .2s;
  text-decoration: none;
}
.icon-link svg { width: 22px; height: 22px; }
.icon-link:hover { color: var(--accent); transform: translateY(-2px); }

/* Download row */
.download-row {
  display: flex;
  gap: .75rem;
  flex-wrap: wrap;
}
.dl-btn {
  display: inline-flex;
  align-items: center;
  gap: .45rem;
  padding: .5rem 1rem;
  font-size: .85rem;
  font-weight: 500;
  background: transparent;
  color: var(--text-secondary);
  border: 1px solid var(--card-border);
  border-radius: 6px;
  cursor: pointer;
  transition: color .2s, border-color .2s;
  font-family: inherit;
}
.dl-btn svg { width: 15px; height: 15px; }
.dl-btn:hover { color: var(--accent); border-color: var(--accent); }

/* Avatar */
.hero-avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
}

.avatar-ring {
  width: 280px; height: 280px;
  border-radius: 50%;
  padding: 4px;
  background: conic-gradient(from 0deg, var(--accent), transparent 30%, var(--accent) 60%, transparent 80%, var(--accent));
  animation: spin 8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

.avatar-img {
  width: 100%; height: 100%;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  border: 4px solid var(--bg);
}

.avatar-badge {
  display: flex;
  align-items: center;
  gap: .5rem;
  font-size: .82rem;
  color: var(--text-secondary);
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  padding: .4rem .85rem;
  border-radius: 20px;
}
.badge-dot {
  width: 8px; height: 8px;
  border-radius: 50%;
  background: #4ade80;
  animation: pulse 2s ease-in-out infinite;
}
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }

/* ── NAV PILLS ─────────────────────────────────────────────────────────────── */
.pill-nav {
  display: flex;
  flex-wrap: wrap;
  gap: .6rem;
  padding-top: 0;
  padding-bottom: 4rem;
}

.pill {
  display: inline-block;
  padding: .45rem 1rem;
  border-radius: 20px;
  font-size: .88rem;
  font-weight: 500;
  color: var(--text-secondary);
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  text-decoration: none;
  transition: color .2s, border-color .2s, background .2s;
}
.pill:hover, .pill.router-link-active {
  color: var(--accent);
  border-color: var(--accent);
  background: var(--accent-dim);
}
.pill-special {
  color: var(--accent);
  border-color: var(--accent);
}
.pill-special:hover { background: var(--accent); color: #0d2535; }

/* ── Section shared ────────────────────────────────────────────────────────── */
.section {
  padding-top: 4rem;
  padding-bottom: 4rem;
}

.section-label {
  font-size: .8rem;
  letter-spacing: .15em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: .75rem;
}

.section-divider {
  height: 1px;
  background: var(--card-border);
  margin-bottom: 2.5rem;
}

/* ── About ─────────────────────────────────────────────────────────────────── */
.about-grid {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 3rem;
  align-items: start;
}

.about-text p {
  font-size: 1rem;
  line-height: 1.8;
  color: var(--text-secondary);
  margin-bottom: 1.1rem;
}
.about-text strong { color: var(--text-primary); font-weight: 600; }

.cross-icon {
  font-size: 1.15rem;
  cursor: pointer;
  color: var(--accent);
  transition: transform .2s;
  display: inline-block;
  margin-left: .25rem;
}
.cross-icon:hover { transform: scale(1.25); }

.status-card {
  display: flex;
  align-items: flex-start;
  gap: .75rem;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 10px;
  padding: 1rem 1.15rem;
  margin-bottom: 1.25rem;
}
.status-dot {
  width: 10px; height: 10px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
  margin-top: .3rem;
  animation: pulse 2s ease-in-out infinite;
}
.status-label {
  font-size: .72rem;
  text-transform: uppercase;
  letter-spacing: .1em;
  color: var(--text-muted);
  margin-bottom: .25rem;
}
.status-value {
  font-size: .88rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.facts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: .75rem;
}
.fact-card {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 10px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.fact-number {
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--accent);
  line-height: 1;
  margin-bottom: .25rem;
}
.fact-label {
  font-size: .75rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: .08em;
}

/* ── Technologies ──────────────────────────────────────────────────────────── */
.tech-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem 2.5rem;
  align-items: center;
}

.tech-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: .5rem;
}
.tech-item img {
  height: 3rem;
  filter: grayscale(30%);
  transition: filter .2s, transform .2s;
}
.tech-item img:hover { filter: none; transform: translateY(-3px); }
.tech-item span {
  font-size: .75rem;
  color: var(--text-muted);
  letter-spacing: .05em;
}

/* ── Contact ───────────────────────────────────────────────────────────────── */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: start;
}

.contact-heading {
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 700;
  margin: 0 0 .75rem;
  color: var(--text-primary);
}
.contact-sub {
  font-size: .98rem;
  line-height: 1.7;
  color: var(--text-secondary);
  margin-bottom: 1.2rem;
}
.email-link {
  font-size: .95rem;
  color: var(--accent);
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition: border-color .2s;
}
.email-link:hover { border-color: var(--accent); }

.contact-form { display: flex; flex-direction: column; gap: 1rem; }

.form-group { display: flex; flex-direction: column; gap: .35rem; }
.form-group label {
  font-size: .8rem;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--text-muted);
}
.form-group input,
.form-group textarea {
  background: var(--card-bg);
  border: 1.5px solid var(--card-border);
  border-radius: 8px;
  padding: .7rem 1rem;
  font-size: .95rem;
  color: var(--text-primary);
  font-family: inherit;
  transition: border-color .2s, box-shadow .2s;
  resize: vertical;
  width: 100%;
}
.form-group input::placeholder,
.form-group textarea::placeholder { color: var(--text-muted); }
.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-dim);
}

.submit-btn {
  padding: .75rem 1.5rem;
  background: var(--accent);
  color: #0d2535;
  border: none;
  border-radius: 8px;
  font-size: .95rem;
  font-weight: 600;
  cursor: pointer;
  transition: filter .2s, box-shadow .2s;
  font-family: inherit;
  align-self: flex-start;
}
.submit-btn:hover:not(:disabled) { filter: brightness(1.1); box-shadow: 0 4px 16px var(--accent-dim); }
.submit-btn:disabled { opacity: .55; cursor: not-allowed; }

.submit-feedback {
  font-size: .88rem;
  padding: .6rem .9rem;
  border-radius: 6px;
  background: rgba(231,76,60,.15);
  color: #e74c3c;
  border: 1px solid rgba(231,76,60,.25);
}
.submit-feedback.success {
  background: rgba(74,222,128,.12);
  color: #4ade80;
  border-color: rgba(74,222,128,.25);
}

/* ── Footer ────────────────────────────────────────────────────────────────── */
.site-footer {
  text-align: center;
  padding: 2.5rem 2rem;
  font-size: .82rem;
  color: var(--text-muted);
  border-top: 1px solid var(--card-border);
}

/* ── Bible Modal ───────────────────────────────────────────────────────────── */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 500;
  animation: fadeIn .2s ease;
}
@keyframes fadeIn { from{opacity:0} to{opacity:1} }

.modal-box {
  position: relative;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 16px;
  padding: 2.5rem;
  max-width: 460px;
  width: 90%;
  max-height: 82vh;
  overflow-y: auto;
  animation: slideUp .25s ease;
  text-align: center;
}
@keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }

.modal-close {
  position: absolute;
  top: .8rem; right: 1rem;
  background: none;
  border: none;
  font-size: 1.6rem;
  color: var(--text-muted);
  cursor: pointer;
  line-height: 1;
  transition: color .2s;
}
.modal-close:hover { color: var(--text-primary); }

.modal-icon {
  font-size: 2.5rem;
  margin-bottom: 1.25rem;
  color: var(--accent);
}
.modal-loading { color: var(--text-muted); padding: 1.5rem 0; font-style: italic; }

.verse-text {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 1.1rem;
  line-height: 1.75;
  color: var(--text-primary);
  font-style: italic;
  margin-bottom: 1rem;
}
.verse-ref {
  font-weight: 600;
  font-size: .95rem;
  color: var(--accent);
  margin-bottom: .3rem;
}
.verse-trans {
  font-size: .78rem;
  color: var(--text-muted);
  margin-bottom: 1.5rem;
}
.modal-new { margin: 0 auto; }

/* ── Responsive ────────────────────────────────────────────────────────────── */
@media (max-width: 900px) {
  .hero {
    flex-direction: column-reverse;
    align-items: flex-start;
    min-height: auto;
    padding-top: 6rem;
  }
  .hero-avatar { align-self: center; }
  .avatar-ring { width: 200px; height: 200px; }
  .about-grid, .contact-grid { grid-template-columns: 1fr; }
}

@media (max-width: 600px) {
  .hero, .section, .pill-nav, .site-footer { padding-left: 1.25rem; padding-right: 1.25rem; }
  .avatar-ring { width: 160px; height: 160px; }
}
</style>
