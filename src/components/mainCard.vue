<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue';
import fit4youImage from '../assets/home_page.png';
import quantumImage from '../assets/qubits.png';
import datafestImage from '../assets/datafest.png';
import profileImage from '../assets/me.png';
import { quantumProjects } from '@/data/quantumProjects';
import { papers } from '@/data/researchPapers';

const agents = [
  {
    name: 'Reyna', role: 'Duelist', image: '/agents/reyna.png', icon: '/agents/reyna-icon.png',
    accent: '#c594ff', accentRgb: '197, 148, 255', soft: '#e8d3ff',
    line: 'Build boldly. Refine relentlessly.',
    highlightedProjects: ['qcsa-ucla-website', 'qdc-website'],
    highlightedPapers: ['qmprot-vqe', 'protein-ligand-binding']
  },
  {
    name: 'Clove', role: 'Controller', image: '/agents/clove.png', icon: '/agents/clove-icon.png',
    accent: '#c897ff', accentRgb: '200, 151, 255', soft: '#ffcaef',
    line: 'Turn uncertainty into momentum.',
    highlightedProjects: ['drug-autoimmunity', 'ucla-datafest-2025'],
    highlightedPapers: ['taglish-morphology', 'web-agent-privacy']
  },
  {
    name: 'Sage', role: 'Sentinel', image: '/agents/sage.png', icon: '/agents/sage-icon.png',
    accent: '#53e3c2', accentRgb: '83, 227, 194', soft: '#b9fff0',
    line: 'Make complex systems feel calm.',
    highlightedProjects: ['qcsa-nonprofit-website', 'fitica'],
    highlightedPapers: ['hand-gesture-classification']
  }
];

const activeAgent = ref(agents[0]);
const mobileNavOpen = ref(false);
const scrolled = ref(false);
const themeVars = computed(() => ({ '--agent-accent': activeAgent.value.accent, '--agent-accent-rgb': activeAgent.value.accentRgb, '--agent-soft': activeAgent.value.soft }));

const featuredProjects = [
  ...quantumProjects,
  { id: 'fitica', category: 'MOBILE', title: 'Fitica', description: 'Led software development for an iOS fitness app with personalized workouts, nutrition tracking, and a serverless AWS backend.', tags: ['React Native', 'TypeScript', 'AWS'], image: fit4youImage },
  { id: 'drug-autoimmunity', category: 'QUANTUM ML', title: 'Drug Autoimmunity Prediction', description: 'A hybrid quantum-classical classifier for drug-induced autoimmunity that reached 85.7% training accuracy.', tags: ['Qiskit', 'Python', 'scikit-learn'], image: quantumImage, repository: 'https://github.com/Clyde0513/FLIQ-Virtual-Hackathon' },
  { id: 'ucla-datafest-2025', category: 'DATA SCIENCE', title: 'UCLA DataFest 2025', description: 'Led a five-person team that built a healthcare real-estate forecasting model and became a finalist among 400+ participants.', tags: ['Python', 'XGBoost', 'Time Series'], image: datafestImage, repository: 'https://github.com/Clyde0513/datafest_2025' }
];
const highlightedProjects = computed(() => featuredProjects.filter(project => activeAgent.value.highlightedProjects.includes(project.id)));
const highlightedPapers = computed(() => papers.filter(paper => activeAgent.value.highlightedPapers.includes(paper.id)));

const experience = [
  { period: '2026 — PRESENT', title: 'M.S. in Computer Science', place: 'Georgia Institute of Technology', copy: 'Artificial Intelligence specialization, with graduation expected in May 2028.' },
  { period: '2026 — PRESENT', title: 'Technical Advisor', place: 'Quantum Computing Science Association at UCLA', copy: 'Advise current developers on architecture, deployment, and technical decisions for event platforms and internal tools.' },
  { period: '2022 — 2026', title: 'B.S. in Computer Science', place: 'University of California, Los Angeles', copy: 'Graduated with a focus on computer science fundamentals and research experience in AI and quantum computing.' },
  { period: '2025 — 2026', title: 'Web Development Tech Lead', place: 'Quantum Computing Student Association at UCLA', copy: 'Led development of the UCLA QCSA and Quantum Device Consortium websites and built registration and payment workflows for quantum events.' },
  { period: '2024 — 2025', title: 'Software Developer Intern', place: 'University of California, Los Angeles Health', copy: 'Built an AI-assisted tool that digitized handwritten blood pressure records and presented it to UCLA Health executives.' },
];

const skills = [
  { group: 'BUILD', items: ['TypeScript', 'JavaScript', 'Vue', 'React Native', 'Next.js'] },
  { group: 'COMPUTE', items: ['Python', 'C++', 'C', 'Java', 'PennyLane'] },
  { group: 'FOUNDATIONS', items: ['Full-stack systems', 'Machine learning', 'Quantum computing', 'Linguistics', 'Human-computer interaction'] }
];

const menuButton = ref(null);
const firstNavLink = ref(null);
async function toggleNav() {
  mobileNavOpen.value = !mobileNavOpen.value;
  if (mobileNavOpen.value) {
    await nextTick();
    firstNavLink.value?.focus();
  }
}
function dismissNav() {
  if (mobileNavOpen.value) {
    closeNav();
    menuButton.value?.focus();
  }
}
const closeNav = () => { mobileNavOpen.value = false; };
const updateScroll = () => { scrolled.value = window.scrollY > 24; };

onMounted(() => { window.addEventListener('scroll', updateScroll, { passive: true }); updateScroll(); });
onUnmounted(() => { window.removeEventListener('scroll', updateScroll); });
</script>

<template>
  <div class="portfolio" :data-agent="activeAgent.name.toLowerCase()" :style="themeVars">
    <div class="grain" aria-hidden="true"></div>

    <a class="skip-link" href="#main-content">Skip to main content</a>
    <header @keydown.esc="dismissNav" class="site-header" :class="{ scrolled }">
      <a class="brand" href="#top" @click="closeNav">
        <span class="brand-mark" aria-hidden="true">CV</span><span class="sr-only">Clyde Villacrusis, home</span>
        <span class="brand-copy" aria-hidden="true"><strong>Clyde Villacrusis</strong><small>Developer · Researcher</small></span>
      </a>
      <button ref="menuButton" class="menu-toggle" aria-controls="main-navigation" type="button" :aria-expanded="mobileNavOpen" aria-label="Toggle navigation" @click="toggleNav"><span></span><span></span></button>
      <nav id="main-navigation" class="main-nav" :class="{ open: mobileNavOpen }" aria-label="Main navigation">
        <a ref="firstNavLink" href="#work" @click="closeNav">Work</a><a href="#research" @click="closeNav">Research</a><a href="#about" @click="closeNav">About</a><a href="#contact" @click="closeNav">Contact</a>
      </nav>
      <a class="header-status" href="mailto:ivillacrusis3@gatech.edu"><span></span> Open to opportunities<span class="sr-only"> — email Clyde (opens your mail app)</span></a>
    </header>

    <main id="main-content" tabindex="-1">
    <section tabindex="-1" id="top" class="hero section-shell">
      <div class="hero-copy">
        <div class="queue-label"><span>PLAYER CARD</span><span>Bay Area · PST</span></div>
        <p class="kicker">HELLO, I’M CLYDE (add me on val too: clyde IU STAN#iu13)</p>
        <h1>
          <span class="hero-title-line">I build fun and awesome</span>
          <em class="hero-title-line">systems that work</em>
          <span class="hero-title-aside">(most of the time)</span>
        </h1>
        <p class="hero-intro"><strong>Computer Science</strong> &amp; Linguistics graduate from UCLA, now pursuing an M.S. at Georgia Tech. I work across full-stack engineering, AI, and quantum computing.</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#work">Explore selected projects <span aria-hidden="true">↘</span></a>
          <div class="hero-document-links">
            <a class="button button-ghost" href="https://drive.google.com/file/d/1zvQ5qNPD8jVhOXbjH_Ek0ZwptB2Qh6tg/view?usp=sharing" target="_blank" rel="noopener noreferrer">Résumé <span aria-hidden="true">↗</span></a>
            <a class="button button-ghost" href="https://drive.google.com/file/d/10oQjbHweIGsOqsK8_pGTT9ajQ7Ma6Yao/view?usp=sharing" target="_blank" rel="noopener noreferrer">CV<span class="sr-only"> (curriculum vitae)</span> <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div class="player-note"><span class="player-note-year">’20</span><div><small>PLAYING SINCE</small><strong>Clove · Reyna · Sage</strong></div></div>
      </div>

      <div class="agent-stage">
        <div class="stage-grid" aria-hidden="true"></div><div class="stage-number" aria-hidden="true">{{ activeAgent.name.slice(0, 2).toUpperCase() }}</div>
        <transition name="agent-swap" mode="out-in"><img v-if="activeAgent" :key="activeAgent.name" class="agent-portrait" :src="activeAgent.image" :alt="`${activeAgent.name} character artwork`"></transition>
        <div class="agent-caption">
          <div><small>SELECTED MAIN</small><strong class="agent-caption-name">{{ activeAgent.name }}</strong></div>
          <div class="agent-caption-details">
            <span class="agent-caption-role">{{ activeAgent.role }}</span>
            <p class="agent-line"><strong>“{{ activeAgent.line }}”</strong></p>
          </div>
        </div>
      </div>

      <fieldset class="agent-select">
        <legend class="sr-only">Choose an agent theme and portfolio highlights</legend>
        <label v-for="agent in agents" :key="agent.name" class="agent-option" :class="{ active: activeAgent.name === agent.name }">
          <input v-model="activeAgent" type="radio" name="agent-theme" :value="agent" :aria-labelledby="`agent-label-${agent.name}`">
          <img :src="agent.icon" alt=""><span :id="`agent-label-${agent.name}`"><strong>{{ agent.name }}</strong><small>{{ agent.role }}</small></span>
        </label>
      </fieldset>
    </section>

    <section tabindex="-1" id="work" class="work-section section-shell" aria-labelledby="work-heading">
      <div class="section-heading featured-section-heading">
        <h2 id="work-heading" class="kicker featured-section-title">Selected Projects</h2>
        <router-link class="panel-link" to="/projects">Project archive <span aria-hidden="true">↗</span></router-link>
      </div>
      <div class="work-layout">
        <aside class="work-sidebar" aria-label="Portfolio overview and highlights">
          <section class="overview-panel" aria-labelledby="overview-heading">
            <h3 id="overview-heading">Overview</h3>
            <div class="overview-links">
              <a href="#project-feed"><span>Selected projects</span><strong>{{ featuredProjects.length }}</strong></a>
              <a href="#research"><span>Research works</span><strong>{{ papers.length }}</strong></a>
            </div>
          </section>
          <section class="overview-panel" aria-labelledby="highlights-heading">
            <h3 id="highlights-heading">Highlights</h3>
            <div class="overview-agent">
              <img :src="activeAgent.icon" alt="" width="42" height="42">
              <div><strong>{{ activeAgent.name }}</strong><small>{{ activeAgent.role }}</small></div>
            </div>
            <div class="highlights-group">
              <h4 id="project-highlights-heading">Projects</h4>
              <ul class="highlight-links" aria-labelledby="project-highlights-heading">
                <li v-for="project in highlightedProjects" :key="project.id">
                  <a :href="`#project-${project.id}`">{{ project.title }} <span aria-hidden="true">↘</span></a>
                </li>
              </ul>
            </div>
            <div class="highlights-group">
              <h4 id="research-highlights-heading">Research</h4>
              <ul class="highlight-links" aria-labelledby="research-highlights-heading">
                <li v-for="paper in highlightedPapers" :key="paper.id">
                  <a :href="`#research-${paper.id}`">{{ paper.shortTitle }} <span aria-hidden="true">↘</span></a>
                </li>
              </ul>
            </div>
          </section>
        </aside>
        <ul id="project-feed" aria-labelledby="work-heading" class="project-feed" tabindex="-1">
          <li
            v-for="project in featuredProjects"
            :id="`project-${project.id}`"
            :key="project.id"
            class="project-card"
            :class="{ 'is-highlighted': activeAgent.highlightedProjects.includes(project.id) }"
            tabindex="-1"
          >
            <div class="project-image-wrap"><img :src="project.image" :alt="project.imageAlt || `${project.title} preview`" loading="lazy"></div>
            <div class="project-body">
              <span class="project-eyebrow">{{ project.category }}</span>
              <h3>{{ project.title }}</h3>
              <p>{{ project.description }}</p>
              <div class="project-footer">
                <div class="tag-row"><span v-for="tag in project.tags" :key="tag">{{ tag }}</span></div>
                <div class="project-links">
                  <a v-if="project.website" :href="project.website" target="_blank" rel="noopener noreferrer">Website<span class="sr-only"> for {{ project.title }}</span> <span aria-hidden="true">↗</span></a>
                  <a v-if="project.repository" :href="project.repository" target="_blank" rel="noopener noreferrer">GitHub<span class="sr-only"> repository for {{ project.title }}</span> <span aria-hidden="true">↗</span></a>
                  <router-link v-else :to="{ path: '/projects', hash: `#${project.id}` }">{{ project.title }} project details <span aria-hidden="true">↗</span></router-link>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <section tabindex="-1" id="research" class="research-section section-shell" aria-labelledby="research-heading">
      <div class="section-heading featured-section-heading">
        <h2 id="research-heading" class="kicker featured-section-title">Research</h2>
        <router-link class="panel-link" to="/research">Research archive <span aria-hidden="true">↗</span></router-link>
      </div>
      <ul class="research-list">
        <li
          v-for="paper in papers"
          :id="`research-${paper.id}`"
          :key="paper.id"
          class="research-item"
          :class="{ 'is-highlighted': activeAgent.highlightedPapers.includes(paper.id) }"
          tabindex="-1"
        >
          <div>
            <p class="research-status">{{ paper.status }}</p>
            <h3>{{ paper.title }}</h3>
            <p class="research-blurb">{{ paper.blurb }}</p>
          </div>
          <a
            class="panel-link research-link"
            :href="paper.links[0].href"
            target="_blank"
            rel="noopener noreferrer"
          >{{ paper.links[0].label }}<span class="sr-only"> — {{ paper.title }}</span> <span aria-hidden="true">↗</span></a>
        </li>
      </ul>
    </section>

    <section tabindex="-1" id="about" class="about-section section-shell" aria-labelledby="about-heading">
      <div class="profile-card">
        <div class="profile-header">
          <div class="profile-portrait"><img :src="profileImage" alt="Clyde Villacrusis" width="78" height="88" loading="lazy"></div>
          <h2 id="about-heading">About me</h2>
        </div>
        <div class="profile-copy">
          <p>I like making a lot of fun things even if they break most of the time and also learning from the process.</p>
          <p>My background in computer science and linguistics shapes how I build which is to (1) understand the system really really well, (2) make my features very clear, and (3) loop everyone I work with on a daily/weekly basis to stay aligned.</p>
        </div>
        <div class="profile-links">
          <router-link class="panel-link" to="/research">Research archive <span aria-hidden="true">↗</span></router-link>
          <router-link class="panel-link" to="/interests">Personal interests <span aria-hidden="true">↗</span></router-link>
        </div>
      </div>
      <section class="experience-card" aria-labelledby="experience-heading">
        <div class="experience-header">
          <h3 id="experience-heading">Experience</h3>
          <router-link class="panel-link" to="/internships">Full experience <span aria-hidden="true">↗</span></router-link>
        </div>
        <ol class="experience-list">
          <li v-for="item in experience" :key="item.title" class="experience-item">
            <span class="experience-period">{{ item.period }}</span>
            <div class="experience-details">
              <h4>{{ item.title }}</h4>
              <strong>{{ item.place }}</strong>
              <p>{{ item.copy }}</p>
            </div>
          </li>
        </ol>
      </section>
    </section>

    <section class="arsenal-section section-shell">
      <div class="section-heading compact"><div><h2>Tools I Use </h2></div></div>
      <div class="skill-grid"><div v-for="skill in skills" :key="skill.group" class="skill-column"><span>{{ skill.group }}</span><p v-for="item in skill.items" :key="item">{{ item }}</p></div></div>
    </section>

    <section tabindex="-1" id="contact" class="contact-section section-shell" aria-labelledby="contact-heading">
      <div class="contact-card">
        <div class="contact-copy">
          <h2 id="contact-heading">Contact</h2>
          <p>I’m open to software engineering roles and research collaborations.</p>
        </div>
        <div class="contact-channels">
          <a class="panel-link contact-email" href="mailto:ivillacrusis3@gatech.edu">Email me<span class="sr-only"> (opens your mail app)</span> <span aria-hidden="true">↗</span></a>
          <a class="panel-link" href="https://github.com/Clyde0513" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a class="panel-link" href="https://www.linkedin.com/in/clydevillacrusis/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>

    </main>
    <footer class="site-footer section-shell"><a class="brand" href="#top"><span class="brand-mark" aria-hidden="true">CV</span><span class="sr-only">Clyde Villacrusis, home</span><span class="brand-copy" aria-hidden="true"><strong>Clyde Villacrusis</strong><small>Designed &amp; built with intention.</small></span></a><p>Inspired by the game I’ve loved since 2020.</p><span>© {{ new Date().getFullYear() }}</span></footer>
  </div>
</template>

<style scoped>
@font-face { font-family: 'Barlow Condensed'; src: url('../assets/fonts/barlow-condensed-bold.ttf') format('truetype'); font-weight: 700; font-display: swap; }
@font-face { font-family: 'DM Sans'; src: url('../assets/fonts/dm-sans-regular.ttf') format('truetype'); font-weight: 400; font-display: swap; }
@font-face { font-family: 'DM Sans'; src: url('../assets/fonts/dm-sans-semibold.ttf') format('truetype'); font-weight: 600; font-display: swap; }

.portfolio {
  --ink: #f4f1e8;
  --muted: #9d9aa8;
  --page: #0d0d12;
  --surface-rgb: 13, 13, 18;
  --panel: #15151d;
  --stage: #15141c;
  --line: rgba(255, 255, 255, .11);
  --page-glow: .10;
  min-height: 100vh;
  overflow: hidden;
  color: var(--ink);
  background: radial-gradient(circle at 85% 8%, rgba(var(--agent-accent-rgb), var(--page-glow)), transparent 42rem), var(--page);
  font-family: 'DM Sans', Arial, sans-serif;
  text-align: left;
  transition: background-color .4s ease;
}
.portfolio[data-agent='reyna'] {
  --page: #211630;
  --surface-rgb: 33, 22, 48;
  --panel: #302342;
  --stage: #3a284e;
  --muted: #beb0cd;
  --line: rgba(220, 191, 255, .22);
  --page-glow: .26;
}
.portfolio *,.portfolio *::before,.portfolio *::after{box-sizing:border-box}.portfolio a{color:inherit;text-decoration:none}.portfolio button{font:inherit}.grain{position:fixed;inset:0;z-index:20;opacity:.035;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.7'/%3E%3C/svg%3E")}.section-shell{width:min(1240px,calc(100% - 64px));margin:0 auto}

.site-header{position:fixed;inset:0 0 auto;z-index:30;height:78px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:0 max(32px,calc((100vw - 1240px)/2));border-bottom:1px solid transparent;transition:background .25s ease,border-color .25s ease}.site-header.scrolled{background:rgba(var(--surface-rgb),.94);border-color:var(--line);backdrop-filter:blur(16px)}.brand{display:inline-flex;align-items:center;gap:12px;width:max-content}.brand-mark{display:grid;place-items:center;width:38px;height:38px;color:#101016;background:var(--agent-accent);font:700 19px/1 'Barlow Condensed',sans-serif;clip-path:polygon(0 0,78% 0,100% 22%,100% 100%,22% 100%,0 78%);transition:background .35s ease}.brand-copy{display:flex;flex-direction:column;gap:2px}.brand-copy strong{font:700 15px/1.1 'Barlow Condensed',sans-serif;letter-spacing:.08em;text-transform:uppercase}.brand-copy small{color:var(--muted);font-size:10px;letter-spacing:.12em;text-transform:uppercase}.main-nav{display:flex;align-items:center;gap:34px}.main-nav a{position:relative;color:#c7c4cd;font-size:12px;letter-spacing:.11em;text-transform:uppercase}.main-nav a::after{content:'';position:absolute;left:0;right:100%;bottom:-8px;height:2px;background:var(--agent-accent);transition:right .2s ease}.main-nav a:hover::after{right:0}.header-status{justify-self:end;display:flex;align-items:center;gap:9px;font-size:11px;color:#c8c5ce;letter-spacing:.08em;text-transform:uppercase}.header-status > span:first-child,.availability i{width:7px;height:7px;border-radius:50%;background:#5cf0bc;box-shadow:0 0 0 4px rgba(92,240,188,.10)}.menu-toggle{display:none}

.hero{position:relative;min-height:820px;height:100vh;max-height:980px;display:grid;grid-template-columns:minmax(0,.93fr) minmax(430px,.86fr) 180px;align-items:center;gap:34px;padding-top:78px}.hero-copy{position:relative;z-index:5;padding-top:28px}.queue-label{display:flex;align-items:center;justify-content:space-between;width:min(480px,100%);padding-bottom:13px;border-bottom:1px solid var(--line);color:#777582;font:700 10px/1 'DM Sans',sans-serif;letter-spacing:.16em}.kicker{margin:0 0 18px;color:var(--agent-accent);font:700 12px/1 'DM Sans',sans-serif;letter-spacing:.2em;text-transform:uppercase;transition:color .35s ease}.hero .kicker{margin-top:30px}h1,h2,h3{margin:0}h1,h2{font-family:'Barlow Condensed',Impact,sans-serif;font-weight:700;text-transform:uppercase}h1{max-width:690px;line-height:.86;letter-spacing:-.035em}h1 em,h2 em{color:transparent;-webkit-text-stroke:1px rgba(244,241,232,.62);font-style:normal}.hero-intro{max-width:610px;margin:30px 0 0;color:#afacb6;font-size:16px;line-height:1.75}.hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}.button{min-height:50px;display:inline-flex;align-items:center;justify-content:center;gap:26px;padding:0 21px;border:1px solid var(--line);cursor:pointer;letter-spacing:.08em;text-transform:uppercase;font-size:11px;font-weight:600;transition:transform .2s ease,background .2s ease,border-color .2s ease}.button:hover{transform:translateY(-2px)}.button-primary{color:#111118!important;border-color:var(--agent-accent);background:var(--agent-accent)}.button-ghost{color:var(--ink);background:transparent}.button-ghost:hover{border-color:var(--agent-accent)}.player-note{display:flex;align-items:center;gap:13px;margin-top:38px;color:var(--muted)}.player-note-year{font:700 35px/1 'Barlow Condensed',sans-serif;color:var(--agent-accent)}.player-note div{display:flex;flex-direction:column;gap:4px}.player-note small{font-size:9px;letter-spacing:.15em}.player-note strong{color:#d5d2dc;font-size:12px;font-weight:500}

.agent-stage{position:relative;align-self:stretch;min-height:620px;z-index:2}.agent-stage::before{content:'';position:absolute;left:7%;right:0;top:17%;bottom:12%;border:1px solid rgba(var(--agent-accent-rgb),.28);background:linear-gradient(155deg,rgba(var(--agent-accent-rgb),.13),transparent 52%),var(--stage);clip-path:polygon(9% 0,100% 0,100% 90%,90% 100%,0 100%,0 10%)}.stage-grid{position:absolute;inset:17% 0 12% 7%;opacity:.18;background-image:linear-gradient(rgba(255,255,255,.10) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.10) 1px,transparent 1px);background-size:44px 44px;clip-path:polygon(9% 0,100% 0,100% 90%,90% 100%,0 100%,0 10%)}.stage-number{position:absolute;z-index:0;top:20%;left:5%;color:rgba(var(--agent-accent-rgb),.08);font:700 230px/.8 'Barlow Condensed',sans-serif}.agent-portrait{position:absolute;z-index:2;width:146%;max-width:none;height:92%;left:-31%;bottom:3%;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 24px 36px rgba(0,0,0,.42))}.agent-select{position:relative;z-index:7;display:flex;flex-direction:column;gap:10px}.agent-option{position:relative;width:100%;height:84px;display:grid;grid-template-columns:62px 1fr;align-items:center;gap:10px;padding:0 8px 0 4px;overflow:hidden;color:var(--muted);background:var(--panel);border:1px solid var(--line);cursor:pointer;text-align:left;transition:border-color .2s ease,color .2s ease,transform .2s ease}.agent-option:hover{transform:translateX(-4px);color:var(--ink)}.agent-option.active{color:var(--ink);border-color:var(--agent-accent);background:rgba(var(--agent-accent-rgb),.09)}.agent-option.active::after{content:'';position:absolute;right:0;top:0;border-top:14px solid var(--agent-accent);border-left:14px solid transparent}.agent-option img{width:60px;height:76px;align-self:end;object-fit:cover;object-position:top;filter:grayscale(1);transition:filter .2s ease}.agent-option.active img,.agent-option:hover img{filter:grayscale(0)}.agent-option span{display:flex;flex-direction:column;gap:3px}.agent-option strong{font:700 18px/1 'Barlow Condensed',sans-serif;text-transform:uppercase}.agent-option small{font-size:8px;letter-spacing:.1em;text-transform:uppercase}.agent-swap-enter-active,.agent-swap-leave-active{transition:opacity .22s ease,transform .22s ease}.agent-swap-enter-from{opacity:0;transform:translateX(18px)}.agent-swap-leave-to{opacity:0;transform:translateX(-18px)}

.work-section,.arsenal-section{padding-top:120px;padding-bottom:120px}.work-section{border-top:1px solid var(--line)}.section-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:30px;margin-bottom:44px}.section-heading h2:not(.kicker){font-size:clamp(48px,5vw,74px);line-height:.92;letter-spacing:-.025em}.section-heading .kicker{margin-bottom:15px}.project-eyebrow{color:var(--muted);font-size:9px;letter-spacing:.16em}.tag-row{display:flex;flex-wrap:wrap;gap:6px}

.arsenal-section{border-top:1px solid var(--line)}.section-heading.compact{align-items:center}.availability{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:10px;letter-spacing:.1em;text-transform:uppercase}.skill-grid{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--line)}.skill-column{min-height:250px;padding:28px 32px;border-right:1px solid var(--line);background:linear-gradient(145deg,rgba(var(--agent-accent-rgb),.035),transparent)}.skill-column:last-child{border-right:0}.skill-column>span{display:block;margin-bottom:25px;color:var(--agent-accent);font-size:9px;letter-spacing:.2em}.skill-column p{margin:0;padding:8px 0;color:#cbc8d1;font:700 21px/1.1 'Barlow Condensed',sans-serif;text-transform:uppercase}

.site-footer{min-height:130px;display:grid;grid-template-columns:1fr auto auto;align-items:center;gap:34px;border-top:1px solid var(--line);color:var(--muted);font-size:10px;letter-spacing:.08em;text-transform:uppercase}.site-footer .brand-copy strong{color:#d0cdd5}

@media(max-width:1050px){.hero{grid-template-columns:minmax(0,.9fr) minmax(370px,.75fr)}.agent-select{position:absolute;right:10px;bottom:16px;flex-direction:row}.agent-option{width:58px;height:58px;display:block;padding:0}.agent-option img{width:58px;height:58px}.agent-option>span{display:none}}
@media(max-width:820px){.section-shell{width:min(100% - 36px,680px)}.site-header{height:68px;grid-template-columns:1fr auto;padding:0 18px}.site-header .brand-copy,.header-status{display:none}.menu-toggle{position:relative;z-index:3;display:grid;gap:6px;width:42px;height:42px;padding:12px 9px;color:var(--ink);background:transparent;border:1px solid var(--line)}.menu-toggle span{display:block;height:1px;background:currentColor}.main-nav{position:fixed;inset:68px 0 auto;display:flex;flex-direction:column;align-items:stretch;gap:0;padding:12px 18px 22px;background:rgba(var(--surface-rgb),.98);border-bottom:1px solid var(--line);transform:translateY(-140%);transition:transform .25s ease}.main-nav.open{transform:translateY(0)}.main-nav a{padding:15px 0;border-bottom:1px solid var(--line);font-size:13px}.hero{height:auto;max-height:none;min-height:0;display:flex;flex-direction:column;align-items:stretch;gap:0;padding-top:112px;padding-bottom:62px}.queue-label{width:100%}.hero-copy{padding:0}.hero-intro{font-size:14px}.agent-stage{order:-1;height:400px;min-height:0;margin:-25px -22px 20px}.agent-stage::before,.stage-grid{inset:2% 5% 4%}.stage-number{top:6%;left:4%;font-size:170px}.agent-portrait{width:122%;height:106%;left:-11%;bottom:-1%}.agent-select{position:static;order:-1;display:grid;grid-template-columns:repeat(3,1fr);margin:0 0 24px}.agent-option{width:auto;height:56px;display:grid;grid-template-columns:50px 1fr}.agent-option img{width:50px;height:54px}.agent-option>span{display:flex}.agent-option strong{font-size:15px}.agent-option small{font-size:7px}.work-section,.arsenal-section{padding-top:85px;padding-bottom:85px}.section-heading{align-items:flex-start}.skill-grid{grid-template-columns:1fr}.skill-column{min-height:0;border-right:0;border-bottom:1px solid var(--line)}.skill-column:last-child{border-bottom:0}.site-footer{grid-template-columns:1fr auto}.site-footer>p{display:none}}
@media(max-width:520px){.section-shell{width:calc(100% - 28px)}.agent-stage{height:350px;margin-left:-14px;margin-right:-14px}.agent-portrait{width:138%;left:-19%}.agent-option{grid-template-columns:42px 1fr;gap:5px;padding-left:0}.agent-option img{width:42px}.button{gap:12px;padding:0 13px}.player-note{margin-top:28px}.section-heading{flex-direction:column}.section-heading h2:not(.kicker){font-size:48px}.section-heading.compact{align-items:flex-start}.site-footer .brand-copy{display:none}}
@media(prefers-reduced-motion:reduce){.portfolio *,.portfolio *::before,.portfolio *::after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}
.hero-copy {
  container-type: inline-size;
}
.hero-copy h1 {
  --headline-size: clamp(64px, 6.8vw, 108px);
  font-size: var(--headline-size);
}
@supports (font-size: 1cqi) {
  .hero-copy h1 { font-size: min(var(--headline-size), 20cqi); }
}
@media (max-width: 820px) {
  .hero-copy h1 { --headline-size: clamp(58px, 18vw, 82px); }
}
.hero-title-line {
  display: block;
  text-wrap: balance;
}
.hero-title-aside {
  display: block;
  margin-top: 14px;
  color: var(--agent-accent);
  font: 600 clamp(15px, 1.5vw, 18px)/1.3 'DM Sans', sans-serif;
  letter-spacing: normal;
  text-transform: none;
}
.hero-intro strong { color: var(--ink); font-weight: 600; }

.agent-caption {
  position: absolute;
  z-index: 4;
  inset: auto 0 11%;
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  align-items: end;
  gap: 16px;
  padding: 17px 20px 17px 28px;
  background: linear-gradient(90deg, rgba(var(--surface-rgb), .96), rgba(var(--surface-rgb), .8));
  backdrop-filter: blur(10px);
}
.agent-caption > div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.agent-caption small {
  color: var(--muted);
  font-size: 9px;
  letter-spacing: .15em;
}
.agent-caption-name {
  font: 700 31px/1 'Barlow Condensed', sans-serif;
  text-transform: uppercase;
}
.agent-caption-details {
  align-items: flex-end;
  text-align: right;
}
.agent-caption-role {
  color: var(--agent-accent);
  font-size: 10px;
  letter-spacing: .12em;
  text-transform: uppercase;
}
.agent-line {
  max-width: 22ch;
  margin: 0;
  color: var(--agent-soft);
  font: 700 clamp(17px, 1.6vw, 22px)/1.05 'Barlow Condensed', sans-serif;
  letter-spacing: .04em;
  text-transform: uppercase;
  text-wrap: balance;
}
@media (max-width: 820px) {
  .agent-caption { inset: auto 5% 4%; }
}
@media (max-width: 520px) {
  .agent-caption { padding: 13px 15px; }
  .agent-caption-name { font-size: 25px; }
}

.hero-document-links {
  display: flex;
  gap: 12px;
}
@media (max-width: 520px) {
  .hero-actions { display: grid; }
  .hero-document-links {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.featured-section-heading {
  flex-flow: row wrap;
  align-items: center;
  gap: 12px 20px;
  margin-bottom: 28px;
}
.featured-section-heading .featured-section-title {
  margin: 0;
  font-size: clamp(18px, 1.6vw, 22px);
  line-height: 1.2;
  letter-spacing: .13em;
}
a.panel-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  padding: 8px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: rgba(var(--surface-rgb), .6);
  color: var(--ink);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.3;
  transition: border-color .2s ease, background-color .2s ease;
}
a.panel-link span { color: var(--agent-accent); }
a.panel-link:hover, a.panel-link:focus-visible {
  border-color: var(--agent-accent);
  background: var(--panel);
}

.work-section {
  padding-block: clamp(50px, 6vw, 86px);
  scroll-margin-top: 42px;
}
.work-layout {
  display: grid;
  grid-template-columns: clamp(200px, 21vw, 260px) minmax(0, 1fr);
  align-items: start;
  gap: 20px;
}
.work-sidebar, .project-feed {
  display: grid;
  gap: 12px;
  min-width: 0;
}
.overview-panel {
  min-width: 0;
  padding: 17px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: linear-gradient(rgba(var(--surface-rgb), .46), rgba(var(--surface-rgb), .46)), var(--panel);
}
.overview-panel h3 {
  margin-bottom: 13px;
  font-size: 14px;
  font-weight: 600;
}
.overview-links, .highlight-links {
  display: grid;
  gap: 5px;
}
.overview-links a, .highlight-links a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  min-height: 36px;
  padding: 5px 8px;
  border-radius: 7px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.35;
}
.overview-links a:hover, .overview-links a:focus-visible,
.highlight-links a:hover, .highlight-links a:focus-visible {
  background: rgba(var(--agent-accent-rgb), .12);
  color: var(--ink);
}
.overview-links strong {
  color: var(--agent-soft);
  font: 700 22px/1 'Barlow Condensed', sans-serif;
}
.overview-agent {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 2px 8px 9px;
}
.overview-agent img {
  border: 1px solid rgba(var(--agent-accent-rgb), .65);
  border-radius: 8px;
  object-fit: cover;
}
.overview-agent strong, .overview-agent small { display: block; }
.overview-agent strong { color: var(--agent-soft); font-size: 14px; }
.overview-agent small { margin-top: 2px; color: var(--muted); font-size: 11px; }
.highlights-group h4 {
  margin: 5px 8px 2px;
  color: var(--muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.highlights-group + .highlights-group {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--line);
}
.highlight-links { margin: 0; padding: 0; list-style: none; }
.highlight-links a { color: var(--ink); }
.highlight-links a span { flex: none; color: var(--agent-accent); }

.project-feed, .project-card, .research-item { scroll-margin-top: 96px; }
.project-card {
  display: grid;
  grid-template-columns: clamp(128px, 15vw, 188px) minmax(0, 1fr);
  align-items: start;
  gap: 18px;
  padding: 15px;
  min-width: 0;
  overflow: hidden;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 16px;
  transition: border-color .2s ease;
}
.project-card:hover, .project-card:focus-within {
  border-color: rgba(var(--agent-accent-rgb), .55);
}
.project-card.is-highlighted :is(.project-eyebrow, .project-links a) { color: var(--agent-accent); }
.project-image-wrap {
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: var(--page);
  border: 1px solid var(--line);
  border-radius: 9px;
}
.project-image-wrap img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.project-card.is-highlighted .project-image-wrap { border-color: rgba(var(--agent-accent-rgb), .62); }
.project-body {
  min-width: 0;
}
.project-body h3 {
  margin: 4px 0 0;
  font: 700 clamp(23px, 2.25vw, 30px)/1.06 'Barlow Condensed', sans-serif;
  letter-spacing: .01em;
  text-transform: uppercase;
}
.project-body > p {
  max-width: 74ch;
  margin: 6px 0 11px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.5;
}
.tag-row span {
  padding: 5px 8px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: rgba(var(--surface-rgb), .48);
  color: var(--muted);
  font-size: 10px;
  letter-spacing: .04em;
}
.project-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 14px;
}
.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
}
.project-links a {
  color: var(--ink);
  font-size: 12px;
  font-weight: 600;
}
.project-links a:hover, .project-links a:focus-visible { text-decoration: underline; }
@media (max-width: 920px) {
  .work-layout { grid-template-columns: minmax(0, 1fr); }
  .work-sidebar { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 500px) {
  .work-sidebar { grid-template-columns: minmax(0, 1fr); }
  .project-card { grid-template-columns: minmax(0, 1fr); gap: 12px; }
}

.research-section {
  padding: clamp(56px, 7vw, 100px) 0;
  border-top: 1px solid var(--line);
  scroll-margin-top: 78px;
}
.research-list {
  display: grid;
  gap: 10px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.research-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px 24px;
  padding: clamp(16px, 2.1vw, 24px);
  border: 1px solid var(--line);
  border-radius: 14px;
  background: linear-gradient(105deg, rgba(var(--agent-accent-rgb), .105), transparent 65%), var(--panel);
  transition: border-color .2s ease;
}
.research-item:hover, .research-item:focus-within { border-color: rgba(var(--agent-accent-rgb), .55); }
.research-status {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 8px;
  color: var(--agent-accent);
  font-size: 11px;
  letter-spacing: .1em;
  text-transform: uppercase;
}
.research-status::before {
  content: '';
  flex: 0 0 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
}
.research-item h3 {
  margin: 0;
  font: 700 clamp(22px, 2.6vw, 30px)/1.08 'Barlow Condensed', sans-serif;
}
.research-blurb {
  max-width: 66ch;
  margin: 9px 0 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.55;
}
.research-link {
  justify-self: start;
}
.project-card.is-highlighted, .research-item.is-highlighted {
  background: linear-gradient(145deg, rgba(var(--agent-accent-rgb), .16), transparent 75%), var(--panel);
  border-color: var(--agent-accent);
}
.project-card.is-highlighted h3, .research-item.is-highlighted h3 {
  color: var(--agent-soft);
  -webkit-text-stroke: .35px currentColor;
}

.about-section, .contact-section {
  padding-block: clamp(50px, 6vw, 86px);
  scroll-margin-top: 42px;
}
.about-section {
  display: grid;
  grid-template-columns: minmax(0, .86fr) minmax(0, 1.14fr);
  align-items: start;
  gap: 18px;
  border-top: 1px solid var(--line);
}
.profile-card, .experience-card, .contact-card {
  min-width: 0;
  padding: clamp(18px, 2.6vw, 34px);
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--panel);
}
.profile-card {
  background: linear-gradient(132deg, rgba(var(--agent-accent-rgb), .16), transparent 72%), var(--panel);
}
.profile-header {
  display: flex;
  align-items: center;
  gap: 18px;
}
.profile-header h2, .contact-copy h2 {
  font-size: clamp(35px, 4.5vw, 54px);
  line-height: .95;
  letter-spacing: -.02em;
}
.profile-portrait {
  --portrait-shape: polygon(0 0, 80% 0, 100% 18%, 100% 100%, 20% 100%, 0 82%);
  flex: 0 0 82px;
  height: 92px;
  padding: 2px;
  background: var(--agent-accent);
  clip-path: var(--portrait-shape);
}
.profile-portrait img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  clip-path: var(--portrait-shape);
}
.profile-copy, .contact-copy p {
  color: var(--muted);
  font-size: 14px;
  line-height: 1.65;
}
.profile-copy { margin: 18px 0; }
.profile-copy p { margin: 0; }
.profile-copy p + p { margin-top: 10px; }
.profile-links, .experience-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
}
.experience-header {
  justify-content: space-between;
  margin-bottom: 14px;
}
.experience-header h3 {
  font: 700 28px/1 'Barlow Condensed', sans-serif;
  text-transform: uppercase;
}
.experience-list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.experience-item {
  display: grid;
  grid-template-columns: 112px minmax(0, 1fr);
  align-items: start;
  gap: 12px;
  padding: 13px 0;
  border-top: 1px solid var(--line);
}
.experience-item:last-child { padding-bottom: 0; }
.experience-period {
  justify-self: start;
  padding: 5px 8px;
  background: rgba(var(--agent-accent-rgb), .13);
  color: var(--agent-soft);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: .04em;
  white-space: nowrap;
  clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 0 100%);
}
.experience-details h4 {
  margin: 0;
  font: 700 22px/1.1 'Barlow Condensed', sans-serif;
}
.experience-details strong {
  display: block;
  margin-top: 4px;
  color: var(--agent-soft);
  font-size: 12px;
  font-weight: 600;
}
.experience-details p {
  margin: 6px 0 0;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.55;
}
.contact-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(230px, 330px);
  align-items: center;
  gap: 22px;
  background: linear-gradient(115deg, rgba(var(--agent-accent-rgb), .19), transparent 74%), var(--panel);
}
.contact-copy p { margin: 12px 0 0; }
.contact-channels {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.contact-channels .panel-link { justify-content: space-between; }
a.contact-email {
  grid-column: 1 / -1;
  border-color: var(--agent-accent);
  background: var(--agent-accent);
  color: #15121a;
  clip-path: polygon(0 0, calc(100% - 11px) 0, 100% 11px, 100% 100%, 0 100%);
}
a.contact-email span { color: inherit; }
a.contact-email:hover, a.contact-email:focus-visible { background: var(--agent-soft); }
@media (max-width: 920px) {
  .about-section { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 600px) {
  .contact-card { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 500px) {
  .experience-item { grid-template-columns: minmax(0, 1fr); gap: 6px; }
}
@media (max-width: 820px) {
  .main-nav:not(.open) { display: none; }
}
@media (max-width: 680px) {
  .research-item { grid-template-columns: 1fr; }
}
.sr-only { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; border:0; }
.skip-link { position:fixed; left:1rem; top:1rem; z-index:40; padding:.75rem 1rem; background:var(--panel); transform:translateY(-200%); }
.skip-link:focus { transform:none; }
.agent-select { margin-inline:0; padding:0; min-width:0; border:0; }
.agent-option input { position:absolute; z-index:1; inset:0; width:100%; height:100%; margin:0; opacity:0; cursor:pointer; }
.portfolio :focus-visible, .agent-option:has(input:focus-visible) { outline:3px solid var(--agent-soft); outline-offset:3px; }
.project-feed { margin:0; padding:0; list-style:none; }
.portfolio :is(a, button, input, [tabindex]):focus { scroll-margin-block-start:96px; }
</style>
