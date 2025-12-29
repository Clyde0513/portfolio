<script setup>
import { ref, onMounted, computed } from 'vue';
import emailjs from '@emailjs/browser';
// import { config } from '../utils/envUtility';
// import Spline from '@splinetool/vue-spline/next';
const error = ref(null);

const getApiUrl = () => {
  return process.env.NODE_ENV === 'production' 
    ? process.env.VUE_APP_RESUME_URL  
    : 'http://localhost:3000/download-resume';
};

const getCVApiURL = () => {
  return process.env.NODE_ENV === 'production' 
    ? process.env.VUE_APP_CV_URL  
    : 'http://localhost:3000/download-cv';
};

const downloadCV = async () => {
  try {
    const response = await fetch(getCVApiURL());

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; 
    a.download = 'ClydeCV.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  } catch (err) {
    error.value = `Failed to download CV:${err.message}`;
    console.error('Download failed:', error.value);
  }
};

const downloadResume = async () => {
  try {
    const response = await fetch(getApiUrl());

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; 
    a.download = 'ClydeResume.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  } catch (err) {
    error.value = `Failed to download resume:${err.message}`;
    console.error('Download failed:', error.value);
  }
};

const getRandomEmoji = () => {
  const emojis = ['🔬', '💻', '📚', '🌟', '🚀'];
  return emojis[Math.floor(Math.random() * emojis.length)];
};

// Contact form variables
const contactForm = ref({
  name: '',
  email: '',
  message: ''
});
const isSubmitting = ref(false);
const submitMessage = ref('');
const showContactForm = ref(false);

// EmailJS configuration 
const emailjsConfig = {
  serviceId: process.env.VUE_APP_EMAILJS_SERVICE_ID,
  templateId: process.env.VUE_APP_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.VUE_APP_EMAILJS_PUBLIC_KEY
};

const toggleContactForm = () => {
  showContactForm.value = !showContactForm.value;
};

// Bible verse feature
const showBibleVerse = ref(false);
const bibleVerse = ref(null);
const isLoadingVerse = ref(false);

const fetchRandomBibleVerse = async () => {
  isLoadingVerse.value = true;
  showBibleVerse.value = true;
  
  try {
    // Using Douay-Rheims (Catholic Bible) translation
    const response = await fetch('https://bible-api.com/data/dra/random');
    if (!response.ok) {
      throw new Error('Failed to fetch verse');
    }
    const data = await response.json();
    const verse = data.random_verse;
    bibleVerse.value = {
      text: verse.text,
      reference: `${verse.book} ${verse.chapter}:${verse.verse}`
    };
  } catch (err) {
    console.error('Bible API error:', err);
    bibleVerse.value = {
      text: 'For God so loved the world, as to give his only begotten Son; that whosoever believeth in him, may not perish, but may have life everlasting.',
      reference: 'John 3:16 (DRA)'
    };
  } finally {
    isLoadingVerse.value = false;
  }
};

const closeBibleVerse = () => {
  showBibleVerse.value = false;
};

const submitContactForm = async () => {
  if (!contactForm.value.name || !contactForm.value.email || !contactForm.value.message) {
    submitMessage.value = 'Please fill in all fields';
    return;
  }

  isSubmitting.value = true;
  submitMessage.value = '';

  try {
    await emailjs.send(
      emailjsConfig.serviceId,
      emailjsConfig.templateId,
      {
        name: contactForm.value.name,
        email: contactForm.value.email,
        message: contactForm.value.message,
        to_email: 'clyde0513@g.ucla.edu' // Replace with your email
      },
      emailjsConfig.publicKey
    );

    submitMessage.value = 'Message sent successfully! Thank you for reaching out.';
    contactForm.value = { name: '', email: '', message: '' };
    setTimeout(() => {
      showContactForm.value = false;
      submitMessage.value = '';
    }, 3000);
  } catch (err) {
    console.error('EmailJS error:', err);
    submitMessage.value = 'Failed to send message. Please try again later.';
  } finally {
    isSubmitting.value = false;
  }
};

const achievements = ref({
  projects: 0,
  codeLines: 0,
  caffeineCups: 0
});

// const skills = [
//   { name: 'Python', level: 90 },
//   { name: 'JavaScript', level: 85 },
//   { name: 'Vue.js', level: 85 },
//   { name: 'C++', level: 50 },
//   { name: 'Java', level: 50 }
// ];

const formattedDate = computed(() => {
    const today = new Date();
    return today.toLocaleDateString(navigator.language || 'en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
    });
});

const isDarkMode = ref(false);

const toggleDarkMode = () => {
  isDarkMode.value = !isDarkMode.value;
  document.body.classList.toggle('dark-mode', isDarkMode.value);
};

onMounted(() => {
  // Animate achievement counters
  const targetAchievements = { projects: 6, codeLines: 15000, Kdramas: 250 };
  Object.keys(targetAchievements).forEach(key => {
    let current = 0;
    const target = targetAchievements[key];
    const increment = Math.ceil(target / 100);
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        achievements.value[key] = target;
        clearInterval(interval);
      } else {
        achievements.value[key] = current;
      }
    }, 20);
  });

  // Initialize particles
  initParticles();

  window.addEventListener('scroll', updateScrollProgress);
  // Initialize dark mode based on user preference
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    isDarkMode.value = false;
    document.body.classList.remove('dark-mode');
  }
});

const initParticles = () => {
  const canvas = document.querySelector('.particles');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const particles = [];
  
  // Set canvas size to window size
  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Particle class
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
      ctx.fillStyle = `rgba(52, 1412, 819, ${this.opacity})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 4);
      ctx.fill();
    }
  }

  // Create particles
  const createParticles = () => {
    for (let i = 0; i < 50; i++) {
      particles.push(new Particle());
    }
  };

  // Animation loop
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
};

const scrollProgress = ref(0);
const updateScrollProgress = () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.value = (scrollTop / docHeight) * 100;
};

onMounted(() => {
  window.addEventListener('scroll', updateScrollProgress);
});
</script>

<template>
  <div class="wrapper">
    <div class="reading-progress-bar" :style="{ width: scrollProgress + '%' }"></div>
    <canvas class="particles"></canvas>
    <div class="last-updated">
      Today's Date: {{ formattedDate }}
    </div>
    <div class="dark-mode-toggle">
      <div class="theme-toggle" @click="toggleDarkMode" :class="{ 'dark-mode-button': isDarkMode, 'light-mode-button': !isDarkMode }">
        {{ isDarkMode ? '☀️' : '🌙' }}
      </div>
    </div>

    <!-- <div class="spline-container">
      <Spline scene="https://prod.spline.design/pocnpPVbUjkc7D-P/scene.splinecode" />
    </div> -->

    <div class="main-container">
      <div class="container-one">
        <div class="profile">
          <img src="../assets/me.png" alt="my photo">
          <h3>Clyde Villacrusis</h3>
          <p>Computer Science & Linguistics (Double Major) Student | UCLA Class of 2026</p>
          <div class="status-badge">
            <span>{{getRandomEmoji()}} Current Research: Exploring new proteins from QMProt using different quantum computing techniques, such as VAEs </span>
          </div>
          <div class="button-container">
            <router-link to="/internships" class="tech-button">Internships</router-link>
          </div>
          <div class="button-container">
            <router-link to="/projects" class="tech-button">Projects</router-link>
          </div>
          <div class="button-container">
            <router-link to="/research" class="tech-button">Research</router-link>
          </div>
          <div class="button-container">
            <router-link to="/interests" class="tech-button">Personal Interests</router-link>
          </div>
          <div class="button-container">
            <router-link to="/checkers" class="tech-button">AI Checkers Demo (basic lmao)</router-link>
          </div>
          <div class="button-container">
            <router-link to="/classes" class="tech-button">Relevant Coursework</router-link>
          </div>
        </div>
        <div class="social-links">
          <div class="link">
            <a href="https://github.com/Clyde0513">
              <img src="../assets/github.png" alt="">
              <h2>GitHub</h2>
            </a>
          </div>
          <!-- <div class="link">
            <a href="https://www.instagram.com/sagec1313/">
              <img src="../assets/ig.png" alt="">
              <h2>Instagram</h2>
            </a>
          </div> -->
          <div class="link">
            <a href=" https://www.linkedin.com/in/clydevillacrusis/">
              <img src="../assets/linkedln.png" alt="">
              <h2>LinkedIn</h2>
            </a>
          </div>
          <div class="link">
            <a @click.prevent="downloadResume" href="#">
              <img src="../assets/resume.png" alt="PDF">
              <h2>Resume</h2>
            </a>
          </div>
          <div class="link">
            <a @click.prevent="downloadCV" href="#">
              <img src="../assets/CV.png" alt="PDF">
              <h2>CV</h2>
            </a>
          </div>
        </div>
      </div>
      <div class="container-two">
        <div class='about-me'>
          <div class="cross-container">
            <span class="cross-icon" @click="fetchRandomBibleVerse" title="Click for a Bible verse">✝️</span>
          </div>
          <h1 class='about-me-1'>About Me!!!</h1>
          <p>Hello! I am Clyde Villacrusis, a Computer Science and Linguistics student at UCLA, graduating in Spring 2026. My passion lies in developing innovative technological solutions and making full-stack applications,
            using Next.js and Typescript, and also using data science tools such as PyTorch, scikit-learn, numpy, and Pandas to create data-driven applications. So, I really am interested in the combination of smart technologies using AI, web-development, and data science to create impactful solutions that enhance user experiences and drive efficiency.
            <br />
            <br />
            <b>Recently, I did an internship at UCLA Health, where me and a group of people developed a AI blood pressure health application, utilizing the foundational GPT models and HandWrittenOCR API to improve UCLA Health’s blood pressure data infrastructure. In the end, we presented towards the healthcare executives in May 2025 and they were glad with our product! We will work on this project again in the fall so stay tuned to that!.</b>
            <br />
            <br />
            <!-- <b>I am also co-developing 2 other projects in Pilipinos In Engineering and Sciences, one of which
            is an interactive Tagalog learning app, "Liwanag", that helps users learn Tagalog through 
            character-driven storytelling with educational content. This app is being developed in React-Native and TypeScript.
            The other project is a website that is being developed to revamp an old PIES website with meaningful UI and UX design that fits the club's aesthethic and mobile friendly as well. 
            This website is being developed in TypeScript and Next.JS. </b> -->
            <!-- <br />
            <br /> -->
            Currently, I serve as Co-Executive Director of KAWAN (Filipino-Catholic Club) and am an active member of PIES (Pilipinos in Engineering and Sciences) at UCLA. These activities have strengthened my project management, communication, and team collaboration skills while allowing me to mentor peers and contribute to diverse campus communities.
            <br />
            <br />
            I am also apart of a web-development team of the Quantum Computing Student Association, where I contribute to developing the main QCSA website using Next.js frontend and Supabase backend. This platform will serve as a resource hub for students seeking quantum computing workshops, educational content, and networking opportunities.
            <br />
            <br />
            Additionally, I served as Project Lead Software Development for The American Institute of Architects (AIA), where I lead a 9+ person development team in creating the Palisades Architects Connection platform. 
            This Next.js-based architect discovery platform facilitates connections between clients and architectural professionals. In this role, I coordinate cross-functional communication, set development milestones, and implement CI/CD workflows on Vercel and Git.
          </p>
        </div>
        
        <!-- Contact Form Section -->
        <div class="contact-section">
          <div class="contact-toggle-container">
            <button @click="toggleContactForm" class="contact-toggle-btn">
              {{ showContactForm ? '✉️ Hide Contact Form' : '✉️ Get In Touch' }}
            </button>
          </div>
          
          <div v-if="showContactForm" class="contact-form-container">
            <h2 class="contact-title">Send me a message!</h2>
            <form @submit.prevent="submitContactForm" class="contact-form">
              <div class="form-group">
                <label for="name">Name:</label>
                <input 
                  type="text" 
                  id="name"
                  v-model="contactForm.name"
                  placeholder="Your name"
                  required
                />
              </div>
              
              <div class="form-group">
                <label for="email">Email:</label>
                <input 
                  type="email" 
                  id="email"
                  v-model="contactForm.email"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              
              <div class="form-group">
                <label for="message">Message:</label>
                <textarea 
                  id="message"
                  v-model="contactForm.message"
                  placeholder="Your message here..."
                  rows="5"
                  required
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                class="submit-btn"
                :disabled="isSubmitting"
              >
                {{ isSubmitting ? 'Sending...' : 'Send Message' }}
              </button>
              
              <div v-if="submitMessage" class="submit-message" :class="{ 'success': submitMessage.includes('successfully') }">
                {{ submitMessage }}
              </div>
            </form>
          </div>
        </div>
        
        <!-- <div class="achievements">
          <div class="achievement-item">
            <h3>{{ achievements.projects }}</h3>
            <p>Projects</p>
          </div>
          <div class="achievement-item">
            <h3>{{ achievements.codeLines.toLocaleString() }}</h3>
            <p>Lines of Code</p>
          </div>
          <div class="achievement-item">
            <h3>{{ achievements.Kdramas }}</h3>
            <p>Kdramas</p>
          </div>
        </div>
        <div class="skills-container">
          <div v-for="skill in skills" :key="skill.name" class="skill-bar">
            <div class="skill-info">
              <span>{{ skill.name }}</span>
              <span>{{ skill.level }}%</span>
            </div>
            <div class="progress-bar">
              <div class="progress" :style="{ width: `${skill.level}%` }"></div>
            </div>
          </div>
        </div> -->
        <div class="techonology-section">
          <h1>Technologies</h1>
          <div class="logos">
            <img src="../assets/c++.png" alt="C++ Language Logo">
            <img src="../assets/C.png" alt="C Language Logo">
            <img src="../assets/Js.png" alt="JS Language Logo">
            <img src="../assets/python.png" alt="Python Language Logo">
            <img src="../assets/Vue.png" alt="Vue Language Logo">
            <img src="../assets/java.png" alt="Java Language Logo">
            <div class="tech-tooltip" v-for="tech in technologies" :key="tech.name">
              <img :src="tech.logo" :alt="tech.name">
              <span class="tooltip-text">{{ tech.experience }}</span>
            </div>
          </div>
        </div>
        <div class="button-container">
          <div class="copyright-notice">
            <p>&copy; {{ new Date().getFullYear() }} Clyde Villacrusis. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Bible Verse Modal -->
    <div v-if="showBibleVerse" class="bible-modal-overlay" @click.self="closeBibleVerse">
      <div class="bible-modal">
        <button class="close-modal" @click="closeBibleVerse">&times;</button>
        <div class="bible-cross-header">✝️</div>
        <div v-if="isLoadingVerse" class="loading-verse">
          <span>Loading verse...</span>
        </div>
        <div v-else-if="bibleVerse" class="verse-content">
          <p class="verse-text">"{{ bibleVerse.text }}"</p>
          <p class="verse-reference">— {{ bibleVerse.reference }}</p>
          <p class="verse-translation">Douay-Rheims (Catholic Bible)</p>
        </div>
        <button class="new-verse-btn" @click="fetchRandomBibleVerse" :disabled="isLoadingVerse">
          🙏 Get Another Verse
        </button>
      </div>
    </div>
  </div>
</template>

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap');

<style scoped>
.wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  background-color: #163f4b;
  animation: backgroundPulse 10s ease-in-out infinite;
}

img {
  height: 10px;
}

.main-container {
  max-width: 800px;
  width: 100%;
  background: rgb(0, 119, 171);
  border-radius: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  animation: containerGlow 3s ease-in-out infinite;
}

.container-one {
  background-color: lightskyblue;
  padding: 1%;
  margin-left: 0.6%;
  width: 96%;
  border-radius: 15px;
  box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
  position: relative;
  overflow: hidden;
}

.container-one:hover {
  transform: scale(1.05);
  transition: transform 0.8s;
}

.container-one {
  transition: transform 0.8s;
}

.container-one:hover {
  transform: scale(1.05);
  transition: transform 0.8s;
}

.container-one::before,
.container-two::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(
    45deg,
    transparent,
    transparent 40%,
    rgba(255, 255, 255, 0.1),
    transparent 60%,
    transparent
  );
  animation: glowingBorder 3s linear infinite;
  pointer-events: none;
}

.profile {
  text-align: center;
  margin-bottom: 2rem;
}

.profile img {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 1rem;
  border: 3px solid #3498db;
  box-shadow: 0 0 15px rgba(52, 152, 219, 0.5);
  animation: profilePulse 2s ease-in-out infinite;
}

.profile h3 {
  margin-top: -1rem;
  font-size: 2.1rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.profile p {
  color: #09328f;
  line-height: 1.6;
  font-size: 1.2rem;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
}

.status-badge {
  background: rgba(52, 152, 219, 0.1);
  padding: 8px 16px;
  border-radius: 20px;
  margin: 10px auto;
  display: inline-block;
  backdrop-filter: blur(5px);
  border: 1px solid rgba(52, 152, 219, 0.2);
  animation: pulse 2s infinite;
}

.social-links {
  display: flex;
  justify-content: center;
  gap: 2rem;
}

.container-two {
  margin-top: 2rem;
  padding: 1.5rem;
  background: rgba(21, 191, 229, 0.1);
  background-color: lightskyblue;
  border-radius: 15px;
  backdrop-filter: blur(10px);
  position: relative;
  overflow: hidden;
}

.link a {
  text-decoration: none;
  color: rgb(70, 31, 212);
  font-size: 10px;
}

.link img {
  width: 24px;
  height: 24px;
}

.about-me-1 {
  text-align: center;
  padding: 10px;
  font-family: 'Poppins', 'Inter', sans-serif;
  font-weight: 600;
  font-size: 2.2rem;
  background: linear-gradient(135deg, #2c3e50, #3498db);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 0.5px;
  margin-bottom: 1.5rem;
  position: relative;
}

.about-me-1::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 3px;
  background: linear-gradient(135deg, #3498db, #2980b9);
  border-radius: 2px;
}

.about-me h2 {
  color: white;
  font-size: 1.8rem;
  margin-bottom: 1rem;
  text-align: center;
}

.container-two p {
  color: rgb(38, 26, 26);
  line-height: 1.7;
  font-size: 1.1rem;
  text-align: justify;
  padding: 0 1rem;
  font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-weight: 400;
  letter-spacing: 0.3px;
  text-rendering: optimizeLegibility;
}

.about-me-1 p:hover {
  transform: scale(1.05);
}

.container-two:hover {
  transform: scale(1.05);
  transition: transform 0.8s;
}

.container-two {
  transition: transform 0.8s;
}

.container-two:hover {
  transform: scale(1.05);
  transition: transform 0.8s;
}

.logos img {
  height: 2.5rem;
  transition: transform 0.3s, filter 0.3s;
}

.logos img:hover {
  transform: scale(1.2);
  filter: drop-shadow(0 0 10px rgba(52, 152, 219, 0.8));
}

.techonology-section h1 {
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 1.8rem;
  color: #2c3e50;
  text-align: center;
  margin-bottom: 1.5rem;
  letter-spacing: 0.5px;
}

.tech-tooltip {
  position: relative;
  display: inline-block;
}

.tooltip-text {
  visibility: hidden;
  background-color: rgba(0, 0, 0, 0.8);
  color: white;
  text-align: center;
  padding: 5px 10px;
  border-radius: 6px;
  position: absolute;
  z-index: 1;
  bottom: 125%;
  left: 50%;
  transform: translateX(-50%);
  opacity: 0;
  transition: opacity 0.3s;
}

.tech-tooltip:hover .tooltip-text {
  visibility: visible;
  opacity: 1;
}

.research-button {
  background-color: rgb(33, 7, 128);
  margin: 5px;
  border-radius: 15px;
  padding: 8px;
}

.research-button router-link {
  text-decoration: none;
  color: rgb(255, 255, 255);
}

.research-text {
  color: white;
}

.button-container {
  display: flex;
  flex: row;
  justify-content: center;
  align-items: center;
  margin-top: -1rem;
}

.link a:hover {
  background-color: #054163;
  transform: translateY(-2px);
  box-shadow: 0 0 15px rgba(5, 65, 99, 0.6);
}

.tech-button {
  display: inline-block;
  padding: 10px 20px;
  margin-top: 20px;
  background-color: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 5px;
  transition: background-color 0.3s;
  position: relative;
  overflow: hidden;
  background: linear-gradient(45deg, #3498db, #2980b9);
  box-shadow: 0 0 10px rgba(52, 152, 219, 0.5);
}

.reading-progress-bar {
    position: fixed;
    top: 0;
    left: 0;
    height: 5px;
    background-color: #2980b9;
    z-index: 101;
    transition: width 0.25s ease;
}

.tech-button:hover {
  background: linear-gradient(45deg, #2980b9, #3498db);
  box-shadow: 0 0 20px rgba(52, 152, 219, 0.8);
}

@keyframes backgroundPulse {
  0%,
  100% {
    background-color: #163f4b;
  }
  50% {
    background-color: #1a4857;
  }
}

@keyframes containerGlow {
  0%,
  100% {
    box-shadow: 0 4px 15px rgba(0, 119, 171, 0.3);
  }
  50% {
    box-shadow: 0 4px 25px rgba(0, 119, 171, 0.5);
  }
}

@keyframes profilePulse {
  0%,
  100% {
    transform: scale(1);
    box-shadow: 0 0 15px rgba(52, 152, 219, 0.5);
  }
  50% {
    transform: scale(1.02);
    box-shadow: 0 0 25px rgba(52, 152, 219, 0.8);
  }
}

@keyframes glowingBorder {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}

@keyframes progressAnimation {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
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

.achievements {
  display: flex;
  justify-content: space-around;
  margin: 2rem 0;
  gap: 1rem;
}

.achievement-item {
  text-align: center;
  background: rgba(255, 255, 255, 0.1);
  padding: 1rem;
  border-radius: 10px;
  backdrop-filter: blur(5px);
}

.achievement-item h3 {
  font-size: 2rem;
  color: #3498db;
  margin: 0;
}

.skills-container {
  margin: 2rem 0;
}

.skill-bar {
  margin: 1rem 0;
}

.skill-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.progress-bar {
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
}

.progress {
  height: 100%;
  background: linear-gradient(90deg, #3498db, #2980b9);
  transform-origin: left;
  animation: progressAnimation 1.5s ease-out forwards;
}

.last-updated {
  position: fixed;
  top: 20px;
  right: 20px;
  background: rgba(52, 152, 219, 0.9);
  color: white;
  padding: 8px 15px;
  border-radius: 8px;
  font-size: 0.9rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(5px);
  animation: fadeIn 0.5s ease-in-out;
  z-index: 1000;
}

.spline-container {
  position: fixed;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 30vw; 
  height: 100vh;
  z-index: 10;
  pointer-events: none; /* Allows clicking through the spline if needed */
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

@media only screen and (max-width: 950px) {
  .spline-container {
    display: none; /* Hide on mobile or adjust as needed */
  }
  .main-container {
    width: 95%;
  }

  .social-links {
    flex-direction: column;
    align-items: center;
  }
}

.dark-mode {
  background-color: #121212;
  color: #ffffff;
}

.dark-mode .main-container {
  background: #1e1e1e;
}

.dark-mode .container-one,
.dark-mode .container-two {
  background-color: #2c2c2c;
}

.dark-mode .profile h3,
.dark-mode .profile p,
.dark-mode .status-badge,
.dark-mode .link a,
.dark-mode .container-two p,
.dark-mode .achievement-item h3,
.dark-mode .skill-info span {
  color: #ffffff;
}

.dark-mode .tech-button {
  background: linear-gradient(45deg, #444, #333);
}

.dark-mode .tech-button:hover {
  background: linear-gradient(45deg, #333, #444);
}

.dark-mode .last-updated {
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
}

.dark-mode .reading-progress-bar {
  background-color: #ffffff;
}

.dark-mode .progress {
  background: linear-gradient(90deg, #444, #333);
}

.dark-mode .logos img:hover {
  filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.8));
}

.dark-mode .tooltip-text {
  background-color: rgba(255, 255, 255, 0.8);
  color: #000000;
}

.dark-mode .tech-tooltip:hover .tooltip-text {
  background-color: rgba(255, 255, 255, 0.8);
  color: #000000;
}

.dark-mode .dark-mode-toggle button {
  background: #444;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}

.dark-mode .dark-mode-toggle button:hover {
  background: #333;
}

.dark-mode-toggle {
  position: fixed;
  top: 20px;
  left: 20px;
  z-index: 1000;
}

.dark-mode-toggle button {
  background: #3498db;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s;
}

.dark-mode-toggle button:hover {
  background: #2980b9;
}

.dark-mode-button {
  background: #444;
}

.dark-mode-button:hover {
  background: #333;
}

.light-mode-button {
  background: #3498db;
}

.light-mode-button:hover {
  background: #2980b9;
}

.theme-toggle{
  position: relative;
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

.copyright-notice {
  text-align: center;
  margin-top: 2rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(52, 152, 219, 0.3);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.copyright-notice p {
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  font-weight: 500;
  color: #072229;
  margin: 0;
  letter-spacing: 0.5px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.dark-mode .copyright-notice {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.dark-mode .copyright-notice p {
  color: #ffffff;
}

/* Contact Form Styles */
.contact-section {
  margin: 2rem 0;
}

.contact-toggle-container {
  text-align: center;
  margin-bottom: 1.5rem;
}

.contact-toggle-btn {
  background: linear-gradient(45deg, #3498db, #2980b9);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 25px;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(52, 152, 219, 0.3);
  font-family: 'Inter', sans-serif;
}

.contact-toggle-btn:hover {
  background: linear-gradient(45deg, #2980b9, #3498db);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(52, 152, 219, 0.4);
}

.contact-form-container {
  background: rgba(255, 255, 255, 0.15);
  padding: 2rem;
  border-radius: 15px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(52, 152, 219, 0.3);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  animation: slideDown 0.3s ease-out;
}

.contact-title {
  text-align: center;
  color: #2c3e50;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, #2c3e50, #3498db);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.contact-form {
  max-width: 500px;
  margin: 0 auto;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #2c3e50;
  font-weight: 500;
  font-family: 'Inter', sans-serif;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid rgba(52, 152, 219, 0.3);
  border-radius: 8px;
  font-size: 1rem;
  font-family: 'Inter', sans-serif;
  background: rgba(255, 255, 255, 0.9);
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 10px rgba(52, 152, 219, 0.3);
  background: rgba(255, 255, 255, 1);
}

.form-group textarea {
  resize: vertical;
  min-height: 100px;
}

.submit-btn {
  width: 100%;
  background: linear-gradient(45deg, #27ae60, #2ecc71);
  color: white;
  border: none;
  padding: 14px 24px;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
  margin-top: 1rem;
}

.submit-btn:hover:not(:disabled) {
  background: linear-gradient(45deg, #2ecc71, #27ae60);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(46, 204, 113, 0.4);
}

.submit-btn:disabled {
  background: #95a5a6;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.submit-message {
  margin-top: 1rem;
  padding: 12px;
  border-radius: 8px;
  text-align: center;
  font-weight: 500;
  background: #e74c3c;
  color: white;
  border: 1px solid #c0392b;
}

.submit-message.success {
  background: #27ae60;
  color: white;
  border: 1px solid #229954;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Dark mode styles for contact form */
.dark-mode .contact-toggle-btn {
  background: linear-gradient(45deg, #444, #333);
}

.dark-mode .contact-toggle-btn:hover {
  background: linear-gradient(45deg, #333, #444);
}

.dark-mode .contact-form-container {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.dark-mode .contact-title {
  color: #ffffff;
  background: linear-gradient(135deg, #ffffff, #3498db);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.dark-mode .form-group label {
  color: #ffffff;
}

.dark-mode .form-group input,
.dark-mode .form-group textarea {
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 255, 255, 0.3);
  color: #ffffff;
}

.dark-mode .form-group input::placeholder,
.dark-mode .form-group textarea::placeholder {
  color: rgba(255, 255, 255, 0.6);
}

.dark-mode .form-group input:focus,
.dark-mode .form-group textarea:focus {
  background: rgba(255, 255, 255, 0.15);
  border-color: #3498db;
}

/* Cross Icon and Bible Verse Modal Styles */
.cross-container {
  position: absolute;
  top: 15px;
  right: 15px;
  z-index: 10;
}

.cross-icon {
  font-size: 2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
  display: inline-block;
}

.cross-icon:hover {
  transform: scale(1.2);
  filter: drop-shadow(0 4px 8px rgba(139, 69, 19, 0.4));
}

.bible-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  animation: fadeIn 0.3s ease;
}

.bible-modal {
  background: linear-gradient(135deg, #f5f0e6 0%, #e8dcc8 100%);
  border-radius: 20px;
  padding: 2.5rem;
  max-width: 500px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  border: 3px solid #8b4513;
  animation: slideUp 0.3s ease;
}

.close-modal {
  position: absolute;
  top: 10px;
  right: 15px;
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #8b4513;
  transition: all 0.3s ease;
}

.close-modal:hover {
  color: #5d2e0a;
  transform: scale(1.1);
}

.bible-cross-header {
  text-align: center;
  font-size: 3rem;
  margin-bottom: 1.5rem;
  animation: glow 2s ease-in-out infinite;
}

@keyframes glow {
  0%, 100% { filter: drop-shadow(0 0 5px rgba(218, 165, 32, 0.5)); }
  50% { filter: drop-shadow(0 0 15px rgba(218, 165, 32, 0.8)); }
}

.loading-verse {
  text-align: center;
  padding: 2rem;
  color: #8b4513;
  font-style: italic;
}

.verse-content {
  text-align: center;
}

.verse-text {
  font-family: 'Georgia', 'Times New Roman', serif;
  font-size: 1.3rem;
  line-height: 1.8;
  color: #3d2914;
  margin-bottom: 1.5rem;
  font-style: italic;
  padding: 0 1rem;
}

.verse-reference {
  font-family: 'Poppins', sans-serif;
  font-size: 1.1rem;
  font-weight: 600;
  color: #8b4513;
  margin-bottom: 0.5rem;
}

.verse-translation {
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  color: #a0826d;
  margin-bottom: 1.5rem;
}

.new-verse-btn {
  display: block;
  width: 100%;
  background: linear-gradient(45deg, #8b4513, #a0522d);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
}

.new-verse-btn:hover:not(:disabled) {
  background: linear-gradient(45deg, #a0522d, #8b4513);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(139, 69, 19, 0.4);
}

.new-verse-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Dark mode styles for Bible modal */
.dark-mode .bible-modal {
  background: linear-gradient(135deg, #2c2c2c 0%, #1a1a1a 100%);
  border-color: #d4af37;
}

.dark-mode .verse-text {
  color: #e8dcc8;
}

.dark-mode .verse-reference {
  color: #d4af37;
}

.dark-mode .verse-translation {
  color: #a89070;
}

.dark-mode .close-modal {
  color: #d4af37;
}

.dark-mode .close-modal:hover {
  color: #f0c850;
}

.dark-mode .loading-verse {
  color: #d4af37;
}
</style>