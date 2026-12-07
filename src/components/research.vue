<template>
  <div class="tech-page" :class="theme">
    <canvas class="particles"></canvas>
    <div class="particles-container" ref="particlesContainer"></div>
    <div class="reading-progress-bar" :style="{ width: scrollProgress + '%' }"></div>
    <div class="page-content">
      <div class="theme-toggle" @click="toggleTheme">
        {{ theme === 'dark' ? '☀️' : '🌙' }}
      </div>
      <div class="back-button" @click="goBack">
        ← Go Back
      </div>
      <div class="stats-container">
        <div class="stat-item">
          <span class="stat-number">{{ papers.length }}</span>
          <span class="stat-label">Research works</span>
        </div>
      </div>
      <div class="research-container">
        <h1 class="animated-title">Research Papers</h1>
        <article v-for="paper in papers" :key="paper.id" class="paper-section">
          <h2>
            <button
              type="button"
              class="dropdown-header wave-text"
              :aria-expanded="Boolean(openPapers[paper.id])"
              :aria-controls="`paper-${paper.id}`"
              @click="openPapers[paper.id] = !openPapers[paper.id]"
            >
              <span>
                <span class="paper-title">{{ paper.title }}</span>
                <span class="paper-status">{{ paper.status }}</span>
              </span>
              <span class="arrow" aria-hidden="true">{{ openPapers[paper.id] ? '▼' : '▶' }}</span>
            </button>
          </h2>
          <transition name="slide">
            <div v-show="openPapers[paper.id]" :id="`paper-${paper.id}`" class="paper-content">
              <p v-if="paper.authors" class="paper-authors">{{ paper.authors }}</p>
              <p v-for="paragraph in paper.summary" :key="paragraph">{{ paragraph }}</p>
              <div class="paper-links">
                <a v-for="link in paper.links" :key="link.href" :href="link.href" target="_blank" rel="noopener noreferrer">
                  {{ link.label }}
                </a>
              </div>
            </div>
          </transition>
        </article>
      </div>
    </div>
  </div>
</template>

<script>
import { papers } from '@/data/researchPapers';

export default {
  name: 'ResearchPage',
  data() {
    return {
      theme: 'dark',
      papers,
      openPapers: {},
      scrollProgress: 0,
    }
  },
  mounted() {
    this.initParticles();
    this.initTiltEffect();
    window.addEventListener('scroll', this.handleScroll);
    this.theme = localStorage.getItem('theme') || 'dark';
    document.querySelectorAll('.paper-section').forEach(section => {
      section.addEventListener('mousemove', (e) => {
        const rect = section.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        section.style.setProperty('--x', `${x}%`);
        section.style.setProperty('--y', `${y}%`);
      });
    });
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
  },
  methods: {
    goBack() {
      this.$router.go(-1)
    },
    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', this.theme);
    },
    initParticles() {
      const canvas = document.querySelector('.particles');
      if (!canvas) return;
      
      const ctx = canvas.getContext('2d');
      const particles = [];
      
      const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      
      window.addEventListener('resize', resizeCanvas);
      resizeCanvas();

      class Particle {
        constructor() {
          this.x = Math.random() * canvas.width;
          this.y = Math.random() * canvas.height;
          this.size = Math.random() * 3 + 1;
          this.speedX = Math.random() * 3 - 1.5;
          this.speedY = Math.random() * 3 - 1.5;
          this.opacity = Math.random() * 0.5 + 0.3;
        }

        update() {
          this.x += this.speedX;
          this.y += this.speedY;

          if (this.x > canvas.width) this.x = 0;
          if (this.x < 0) this.x = canvas.width;
          if (this.y > canvas.height) this.y = 0;
          if (this.y < 0) this.y = canvas.height;
        }

        draw() {
          ctx.fillStyle = `rgba(52, 152, 219, ${this.opacity})`;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const createParticles = () => {
        for (let i = 0; i < 50; i++) {
          particles.push(new Particle());
        }
      };

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(particle => {
          particle.update();
          particle.draw();
        });
        requestAnimationFrame(animate);
      };

      createParticles();
      animate();
    },
    handleScroll() {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrollTop = window.scrollY;
      this.scrollProgress = (scrollTop / documentHeight) * 100;
    },
    initTiltEffect() {
      document.querySelectorAll('.paper-section').forEach(card => {
        card.addEventListener('mousemove', this.handleTilt);
        card.addEventListener('mouseleave', this.resetTilt);
      });
    },
    handleTilt(e) {
      const card = e.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    },
    resetTilt(e) {
      e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    },
  }
}
</script>

<style scoped>
.tech-page {
  min-height: 100vh;
  position: relative;
  transition: all 0.3s ease;
}

.tech-page.dark {
  background-color: #163f4b;
  color: white;
}

.tech-page.light {
  background-color: #e0e8f1;
  color: #333;
}

.theme-toggle {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 10px;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  transition: all 0.3s ease;
  z-index: 100;
}

.theme-toggle:hover {
  transform: scale(1.1);
}

.light .paper-section {
  background-color: rgba(0, 0, 0, 0.05);
  color: #333;
}

.light .paper-content {
  background: linear-gradient(
    145deg,
    rgba(0, 0, 0, 0.02) 0%,
    rgba(0, 0, 0, 0.05) 100%
  );
}

.light .paper-content p {
  color: #555;
}

.light .paper-status {
  color: #4a6274;
}

.light .paper-links a {
  color: #0d5587;
}

.light .stat-number {
  color: #2980b9;
}

.light .stat-label {
  color: #555;
}

.light .back-button {
  color: #2980b9;
  background-color: rgba(0, 0, 0, 0.1);
}

.tech-page {
  background-color: #163f4b;
  min-height: 100vh;
  padding: 2rem;
  display: flex;
  justify-content: center;
}

.page-content {
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.back-button {
  position: fixed;
  z-index: 2;
  width: fit-content;
  padding: 0.5rem 1rem;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
  color: rgb(146, 169, 203);
}

.back-button:hover {
    background-color: rgba(255, 255, 255, 0.2);
}

.research-container {
  box-sizing: border-box;
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
}

.animated-title {
  background: linear-gradient(90deg, #64B5F6 0%, #1976D2 25%, #0D47A1 50%, #1976D2 75%, #64B5F6 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shimmer 3s linear infinite;
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 2rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.paper-section {
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  margin: 1rem 0;
  transform: translateY(20px);
  opacity: 0;
  animation: fadeInUp 0.6s ease forwards;
  position: relative;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  transform-style: preserve-3d;
  will-change: transform;
}

.paper-section:hover {
  box-shadow: 0 10px 30px rgba(100, 181, 246, 0.3);
}

.paper-section:nth-child(2) {
  animation-delay: 0.2s;
}

.paper-section:nth-child(3) {
  animation-delay: 0.4s;
}

.dropdown-header {
  display: flex;
  width: 100%;
  padding: 1rem;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
  text-align: left;
}

.dropdown-header:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.dropdown-header:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: -4px;
}

.wave-text {
  position: relative;
  overflow: hidden;
}

.wave-text::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, transparent, #64B5F6, transparent);
  transform: translateX(-100%);
  opacity: 0;
}

.wave-text:hover::after {
  animation: wave 1.5s ease-in-out;
  opacity: 1;
}

.paper-title {
  display: block;
  font-size: clamp(1.15rem, 2.5vw, 1.5rem);
}

.paper-status {
  display: block;
  margin-top: 0.4rem;
  color: #b0bec5;
  font-size: 0.875rem;
  font-weight: 400;
}

.paper-content {
  padding: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.05) 0%,
    rgba(255, 255, 255, 0.02) 100%
  );
  backdrop-filter: blur(10px);
  position: relative;
  z-index: 1;
}

.paper-content::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(
    800px circle at var(--x) var(--y),
    rgba(100, 181, 246, 0.1),
    transparent 40%
  );
  z-index: -1;
}

.paper-content p {
  line-height: 1.6;
  color: #B0BEC5;
}

.paper-authors {
  margin-top: 0;
  font-weight: 600;
}

h1, h2 {
  margin: 0;
}

.arrow {
  flex: none;
  font-size: 1.2rem;
}

.paper-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
}

.paper-links a {
  color: #a4d6ff;
  text-underline-offset: 0.2em;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}

.slide-enter-to,
.slide-leave-from {
  transform: translateY(0);
  opacity: 1;
}

@keyframes gradient {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes wave {
  0% { transform: translateX(-100%); }
  50% { transform: translateX(0); }
  100% { transform: translateX(100%); }
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.particles-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.particle {
  position: absolute;
  width: 2px;
  height: 2px;
  background: rgba(100, 181, 246, 0.5);
  border-radius: 50%;
  animation: float linear infinite;
  transform-origin: center center;
  filter: blur(1px);
  box-shadow: 0 0 4px rgba(100, 181, 246, 0.8);
}

.reading-progress-bar {
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  background: linear-gradient(90deg, #64B5F6, #1976D2);
  z-index: 1000;
  transition: width 0.2s ease;
}

.stats-container {
  display: flex;
  justify-content: center;
  margin: 0 0 1rem;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(255, 255, 255, 0.1);
  padding: 1rem 2rem;
  border-radius: 8px;
  backdrop-filter: blur(5px);
  transform: translateY(20px);
  opacity: 0;
  animation: fadeInUp 0.6s ease forwards;
}

.stat-number {
  font-size: 2rem;
  font-weight: bold;
  color: #64B5F6;
  text-shadow: 0 0 10px rgba(100, 181, 246, 0.5);
}

.stat-label {
  font-size: 0.9rem;
  color: #B0BEC5;
  margin-top: 0.5rem;
}

@keyframes float {
  0% {
    transform: translateY(0) scale(1);
    opacity: 0;
  }
  50% {
    transform: translateY(-50vh) scale(1.5);
    opacity: 0.5;
  }
  100% {
    transform: translateY(-100vh) scale(1);
    opacity: 0;
  }
}

.paper-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(
    circle at var(--x, 50%) var(--y, 50%),
    rgba(100, 181, 246, 0.1) 0%,
    transparent 100%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.paper-section:hover::before {
  opacity: 1;
}

.particles {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

@media (max-width: 600px) {
  .tech-page {
    padding: 4.5rem 1rem 2rem;
  }

  .back-button {
    top: 1.25rem;
  }
}
</style>
