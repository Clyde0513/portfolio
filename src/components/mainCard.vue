<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import fit4youImage from '../assets/home_page.png';
import quantumImage from '../assets/qubits.png';
import datafestImage from '../assets/datafest.png';
import { quantumProjects } from '@/data/quantumProjects';
import { papers } from '@/data/researchPapers';

const agents = [
  {
    name: 'Reyna', role: 'Duelist', image: '/agents/reyna.png', icon: '/agents/reyna-icon.png',
    accent: '#c594ff', accentRgb: '197, 148, 255', soft: '#e8d3ff',
    line: 'Build boldly. Refine relentlessly.',
    highlightedProjects: ['qcsa-ucla-website', 'qdc-website']
  },
  {
    name: 'Clove', role: 'Controller', image: '/agents/clove.png', icon: '/agents/clove-icon.png',
    accent: '#c897ff', accentRgb: '200, 151, 255', soft: '#ffcaef',
    line: 'Turn uncertainty into momentum.',
    highlightedProjects: ['drug-autoimmunity', 'ucla-datafest-2025']
  },
  {
    name: 'Sage', role: 'Sentinel', image: '/agents/sage.png', icon: '/agents/sage-icon.png',
    accent: '#53e3c2', accentRgb: '83, 227, 194', soft: '#b9fff0',
    line: 'Make complex systems feel calm.',
    highlightedProjects: ['qcsa-nonprofit-website', 'fitica']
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

const experience = [
  { period: '2026 — PRESENT', title: 'M.S. in Computer Science', place: 'Georgia Institute of Technology', copy: 'Artifical Intelligence specialization, with graduation expected in May 2028.' },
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

const selectAgent = (agent) => { activeAgent.value = agent; };
const closeNav = () => { mobileNavOpen.value = false; };
const updateScroll = () => { scrolled.value = window.scrollY > 24; };

onMounted(() => { window.addEventListener('scroll', updateScroll, { passive: true }); updateScroll(); });
onUnmounted(() => { window.removeEventListener('scroll', updateScroll); });
</script>

<template>
  <main class="portfolio" :data-agent="activeAgent.name.toLowerCase()" :style="themeVars">
    <div class="grain" aria-hidden="true"></div>

    <header class="site-header" :class="{ scrolled }">
      <a class="brand" href="#top" aria-label="Clyde Villacrusis, home" @click="closeNav">
        <span class="brand-mark">CV</span>
        <span class="brand-copy"><strong>Clyde Villacrusis</strong><small>Developer · Researcher</small></span>
      </a>
      <button class="menu-toggle" type="button" :aria-expanded="mobileNavOpen" aria-label="Toggle navigation" @click="mobileNavOpen = !mobileNavOpen"><span></span><span></span></button>
      <nav class="main-nav" :class="{ open: mobileNavOpen }" aria-label="Main navigation">
        <a href="#work" @click="closeNav">Work</a><a href="#research" @click="closeNav">Research</a><a href="#about" @click="closeNav">About</a><a href="#contact" @click="closeNav">Contact</a>
      </nav>
      <a class="header-status" href="mailto:ivillacrusis3@gatech.edu"><span></span> Open to opportunities</a>
    </header>

    <section id="top" class="hero section-shell">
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
          <a class="button button-primary" href="#work">View selected work <span>↘</span></a>
          <div class="hero-document-links">
            <a class="button button-ghost" href="https://drive.google.com/file/d/1zvQ5qNPD8jVhOXbjH_Ek0ZwptB2Qh6tg/view?usp=sharing" target="_blank" rel="noopener noreferrer">Résumé <span aria-hidden="true">↗</span></a>
            <a class="button button-ghost" href="https://drive.google.com/file/d/10oQjbHweIGsOqsK8_pGTT9ajQ7Ma6Yao/view?usp=sharing" target="_blank" rel="noopener noreferrer">CV <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div class="player-note"><span class="player-note-year">’20</span><div><small>PLAYING SINCE</small><strong>Clove · Reyna · Sage</strong></div></div>
      </div>

      <div class="agent-stage" :aria-label="`${activeAgent.name}, ${activeAgent.role}`">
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

      <div class="agent-select" role="group" aria-label="Choose an agent theme">
        <button v-for="agent in agents" :key="agent.name" class="agent-option" :class="{ active: activeAgent.name === agent.name }" type="button" :aria-label="`${agent.name}, ${agent.role}`" :aria-pressed="activeAgent.name === agent.name" @click="selectAgent(agent)">
          <img :src="agent.icon" alt=""><span><strong>{{ agent.name }}</strong><small>{{ agent.role }}</small></span>
        </button>
      </div>
    </section>

    <section id="work" class="work-section section-shell" aria-labelledby="work-heading">
      <div class="section-heading"><div><h2 id="work-heading" class="kicker">Selected Projects</h2></div><router-link class="text-link" to="/projects">View all projects <span>↗</span></router-link></div>
      <div class="project-grid">
        <article
          v-for="project in featuredProjects"
          :key="project.id"
          class="project-card"
          :class="{ 'is-highlighted': activeAgent.highlightedProjects.includes(project.id) }"
        >
          <div class="project-image-wrap"><img :src="project.image" :alt="project.imageAlt || `${project.title} preview`" loading="lazy"><span class="corner corner-top"></span><span class="corner corner-bottom"></span></div>
          <div class="project-body"><span class="project-eyebrow">{{ project.category }}</span><h3>{{ project.title }}</h3><p>{{ project.description }}</p>
            <div class="project-footer" :class="{ 'project-footer-stacked': project.website }">
              <div class="tag-row"><span v-for="tag in project.tags" :key="tag">{{ tag }}</span></div>
              <div class="project-links">
                <a v-if="project.website" :href="project.website" target="_blank" rel="noopener noreferrer" :aria-label="`Visit the ${project.title} website`">Website ↗</a>
                <a v-if="project.repository" :href="project.repository" target="_blank" rel="noopener noreferrer" :aria-label="`Open ${project.title} on GitHub`">GitHub ↗</a>
                <router-link v-else to="/projects" :aria-label="`Read about ${project.title}`">Details ↗</router-link>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section id="research" class="research-section section-shell" aria-labelledby="research-heading">
      <div class="section-heading">
        <div><h2 id="research-heading" class="kicker">Research</h2></div>
        <router-link class="text-link" to="/research">View all research <span aria-hidden="true">↗</span></router-link>
      </div>
      <ul class="research-list">
        <li v-for="paper in papers" :key="paper.id" class="research-item">
          <div>
            <p class="research-status">{{ paper.status }}</p>
            <h3>{{ paper.title }}</h3>
            <p class="research-blurb">{{ paper.blurb }}</p>
          </div>
          <a
            class="text-link research-link"
            :href="paper.links[0].href"
            :aria-label="`${paper.links[0].label} for ${paper.title}`"
            target="_blank"
            rel="noopener noreferrer"
          >{{ paper.links[0].label }} <span aria-hidden="true">↗</span></a>
        </li>
      </ul>
    </section>

    <section id="about" class="about-section section-shell">
      <div class="about-intro"><p class="kicker">PLAYER PROFILE</p><p>I like making a lot of fun things even if they break most of the time and also learning from the process.
         My background in computer science and linguistics shapes how I build which is to (1) understand the system really really well, (2) make my features very clear, and (3) loop everyone I work with on a daily/weekly basis to stay aligned.</p>
        <div class="profile-links"><router-link to="/internships">Full experience ↗</router-link><router-link to="/research">Research archive ↗</router-link><router-link to="/interests">Personal interests ↗</router-link></div>
      </div>
      <div class="timeline" aria-label="Selected experience">
        <article v-for="item in experience" :key="item.title"><span class="timeline-dot"></span><time>{{ item.period }}</time><div><h3>{{ item.title }}</h3><strong>{{ item.place }}</strong><p>{{ item.copy }}</p></div></article>
      </div>
    </section>

    <section class="arsenal-section section-shell">
      <div class="section-heading compact"><div><p class="kicker"></p><h2>Tools I Use </h2></div></div>
      <div class="skill-grid"><div v-for="skill in skills" :key="skill.group" class="skill-column"><span>{{ skill.group }}</span><p v-for="item in skill.items" :key="item">{{ item }}</p></div></div>
    </section>

    <section id="contact" class="contact-section section-shell">
      <div class="contact-card"><div><p class="kicker">READY UP?</p><h2>Let’s build something<br><em>fun</em></h2></div><div class="contact-copy"><p>I’m open to software engineering roles, research collaborations, and thoughtful side quests.</p><a class="button button-primary" href="mailto:ivillacrusis3@gatech.edu">Start a conversation <span>↗</span></a><div class="social-row"><a href="https://github.com/Clyde0513" target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://www.linkedin.com/in/clydevillacrusis/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="mailto:ivillacrusis3@gatech.edu">Email</a></div></div></div>
    </section>

    <footer class="site-footer section-shell"><a class="brand" href="#top"><span class="brand-mark">CV</span><span class="brand-copy"><strong>Clyde Villacrusis</strong><small>Designed &amp; built with intention.</small></span></a><p>Inspired by the game I’ve loved since 2020.</p><span>© {{ new Date().getFullYear() }}</span></footer>
  </main>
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

.site-header{position:fixed;inset:0 0 auto;z-index:30;height:78px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:0 max(32px,calc((100vw - 1240px)/2));border-bottom:1px solid transparent;transition:background .25s ease,border-color .25s ease}.site-header.scrolled{background:rgba(var(--surface-rgb),.94);border-color:var(--line);backdrop-filter:blur(16px)}.brand{display:inline-flex;align-items:center;gap:12px;width:max-content}.brand-mark{display:grid;place-items:center;width:38px;height:38px;color:#101016;background:var(--agent-accent);font:700 19px/1 'Barlow Condensed',sans-serif;clip-path:polygon(0 0,78% 0,100% 22%,100% 100%,22% 100%,0 78%);transition:background .35s ease}.brand-copy{display:flex;flex-direction:column;gap:2px}.brand-copy strong{font:700 15px/1.1 'Barlow Condensed',sans-serif;letter-spacing:.08em;text-transform:uppercase}.brand-copy small{color:var(--muted);font-size:10px;letter-spacing:.12em;text-transform:uppercase}.main-nav{display:flex;align-items:center;gap:34px}.main-nav a{position:relative;color:#c7c4cd;font-size:12px;letter-spacing:.11em;text-transform:uppercase}.main-nav a::after{content:'';position:absolute;left:0;right:100%;bottom:-8px;height:2px;background:var(--agent-accent);transition:right .2s ease}.main-nav a:hover::after{right:0}.header-status{justify-self:end;display:flex;align-items:center;gap:9px;font-size:11px;color:#c8c5ce;letter-spacing:.08em;text-transform:uppercase}.header-status span,.availability i{width:7px;height:7px;border-radius:50%;background:#5cf0bc;box-shadow:0 0 0 4px rgba(92,240,188,.10)}.menu-toggle{display:none}

.hero{position:relative;min-height:820px;height:100vh;max-height:980px;display:grid;grid-template-columns:minmax(0,.93fr) minmax(430px,.86fr) 180px;align-items:center;gap:34px;padding-top:78px}.hero-copy{position:relative;z-index:5;padding-top:28px}.queue-label{display:flex;align-items:center;justify-content:space-between;width:min(480px,100%);padding-bottom:13px;border-bottom:1px solid var(--line);color:#777582;font:700 10px/1 'DM Sans',sans-serif;letter-spacing:.16em}.kicker{margin:0 0 18px;color:var(--agent-accent);font:700 12px/1 'DM Sans',sans-serif;letter-spacing:.2em;text-transform:uppercase;transition:color .35s ease}.hero .kicker{margin-top:30px}h1,h2,h3{margin:0}h1,h2{font-family:'Barlow Condensed',Impact,sans-serif;font-weight:700;text-transform:uppercase}h1{max-width:690px;line-height:.86;letter-spacing:-.035em}h1 em,h2 em{color:transparent;-webkit-text-stroke:1px rgba(244,241,232,.62);font-style:normal}.hero-intro{max-width:610px;margin:30px 0 0;color:#afacb6;font-size:16px;line-height:1.75}.hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}.button{min-height:50px;display:inline-flex;align-items:center;justify-content:center;gap:26px;padding:0 21px;border:1px solid var(--line);cursor:pointer;letter-spacing:.08em;text-transform:uppercase;font-size:11px;font-weight:600;transition:transform .2s ease,background .2s ease,border-color .2s ease}.button:hover{transform:translateY(-2px)}.button-primary{color:#111118!important;border-color:var(--agent-accent);background:var(--agent-accent)}.button-ghost{color:var(--ink);background:transparent}.button-ghost:hover{border-color:var(--agent-accent)}.player-note{display:flex;align-items:center;gap:13px;margin-top:38px;color:var(--muted)}.player-note-year{font:700 35px/1 'Barlow Condensed',sans-serif;color:var(--agent-accent)}.player-note div{display:flex;flex-direction:column;gap:4px}.player-note small{font-size:9px;letter-spacing:.15em}.player-note strong{color:#d5d2dc;font-size:12px;font-weight:500}

.agent-stage{position:relative;align-self:stretch;min-height:620px;z-index:2}.agent-stage::before{content:'';position:absolute;left:7%;right:0;top:17%;bottom:12%;border:1px solid rgba(var(--agent-accent-rgb),.28);background:linear-gradient(155deg,rgba(var(--agent-accent-rgb),.13),transparent 52%),var(--stage);clip-path:polygon(9% 0,100% 0,100% 90%,90% 100%,0 100%,0 10%)}.stage-grid{position:absolute;inset:17% 0 12% 7%;opacity:.18;background-image:linear-gradient(rgba(255,255,255,.10) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.10) 1px,transparent 1px);background-size:44px 44px;clip-path:polygon(9% 0,100% 0,100% 90%,90% 100%,0 100%,0 10%)}.stage-number{position:absolute;z-index:0;top:20%;left:5%;color:rgba(var(--agent-accent-rgb),.08);font:700 230px/.8 'Barlow Condensed',sans-serif}.agent-portrait{position:absolute;z-index:2;width:146%;max-width:none;height:92%;left:-31%;bottom:3%;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 24px 36px rgba(0,0,0,.42))}.agent-select{position:relative;z-index:7;display:flex;flex-direction:column;gap:10px}.agent-option{position:relative;width:100%;height:84px;display:grid;grid-template-columns:62px 1fr;align-items:center;gap:10px;padding:0 8px 0 4px;overflow:hidden;color:var(--muted);background:var(--panel);border:1px solid var(--line);cursor:pointer;text-align:left;transition:border-color .2s ease,color .2s ease,transform .2s ease}.agent-option:hover{transform:translateX(-4px);color:var(--ink)}.agent-option.active{color:var(--ink);border-color:var(--agent-accent);background:rgba(var(--agent-accent-rgb),.09)}.agent-option.active::after{content:'';position:absolute;right:0;top:0;border-top:14px solid var(--agent-accent);border-left:14px solid transparent}.agent-option img{width:60px;height:76px;align-self:end;object-fit:cover;object-position:top;filter:grayscale(1);transition:filter .2s ease}.agent-option.active img,.agent-option:hover img{filter:grayscale(0)}.agent-option span{display:flex;flex-direction:column;gap:3px}.agent-option strong{font:700 18px/1 'Barlow Condensed',sans-serif;text-transform:uppercase}.agent-option small{font-size:8px;letter-spacing:.1em;text-transform:uppercase}.agent-swap-enter-active,.agent-swap-leave-active{transition:opacity .22s ease,transform .22s ease}.agent-swap-enter-from{opacity:0;transform:translateX(18px)}.agent-swap-leave-to{opacity:0;transform:translateX(-18px)}

.work-section,.about-section,.arsenal-section,.contact-section{padding-top:120px;padding-bottom:120px}.work-section{border-top:1px solid var(--line)}.section-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:30px;margin-bottom:44px}.section-heading h2:not(.kicker),.about-intro h2,.contact-card h2{font-size:clamp(48px,5vw,74px);line-height:.92;letter-spacing:-.025em}.section-heading .kicker,.about-intro .kicker,.contact-card .kicker{margin-bottom:15px}.text-link{padding-bottom:7px;border-bottom:1px solid var(--agent-accent);color:#cbc8d1!important;font-size:11px;letter-spacing:.1em;text-transform:uppercase}.text-link span{color:var(--agent-accent);margin-left:14px}.project-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.project-card{min-width:0;background:var(--panel);border:1px solid var(--line);transition:transform .24s ease,border-color .24s ease}.project-card:hover{transform:translateY(-6px);border-color:rgba(var(--agent-accent-rgb),.55)}.project-image-wrap{position:relative;height:245px;overflow:hidden;background:#09090d}.project-image-wrap::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(12,12,16,.72),transparent 55%)}.project-image-wrap img{width:100%;height:100%;object-fit:cover;transition:transform .45s ease}.project-card:hover img{transform:scale(1.035)}.corner{position:absolute;z-index:2;width:22px;height:22px;color:var(--muted)}.corner-top{top:12px;left:12px;border-top:1px solid;border-left:1px solid}.corner-bottom{right:12px;bottom:12px;border-right:1px solid;border-bottom:1px solid}.project-body{padding:25px}.project-eyebrow{color:var(--muted);font-size:9px;letter-spacing:.16em}.project-body h3{margin-top:11px;font:700 28px/1 'Barlow Condensed',sans-serif;letter-spacing:.01em;text-transform:uppercase}.project-body>p{min-height:76px;margin:15px 0 25px;color:var(--muted);font-size:13px;line-height:1.6}.project-footer{min-height:35px;display:flex;align-items:flex-end;justify-content:space-between;gap:15px;padding-top:17px;border-top:1px solid var(--line)}.tag-row{display:flex;flex-wrap:wrap;gap:6px}.tag-row span{padding:5px 7px;color:#a6a3ae;background:#20202a;font-size:8px;letter-spacing:.08em;text-transform:uppercase}

.about-section{display:grid;grid-template-columns:.82fr 1.18fr;gap:100px;border-top:1px solid var(--line)}.about-intro>p:not(.kicker){max-width:510px;margin:28px 0;color:var(--muted);font-size:15px;line-height:1.8}.profile-links{display:flex;flex-wrap:wrap;gap:12px 22px}.profile-links a{color:#cbc8d1;font-size:10px;letter-spacing:.11em;text-transform:uppercase}.profile-links a:hover{color:var(--agent-accent)}.timeline{position:relative}.timeline::before{content:'';position:absolute;left:9px;top:10px;bottom:40px;width:1px;background:var(--line)}.timeline article{position:relative;display:grid;grid-template-columns:116px 1fr;gap:24px;padding:0 0 42px 40px}.timeline-dot{position:absolute;left:4px;top:6px;width:11px;height:11px;border:2px solid var(--page);border-radius:50%;background:var(--agent-accent);box-shadow:0 0 0 4px rgba(var(--agent-accent-rgb),.15)}.timeline time{padding-top:1px;color:var(--agent-accent);font-size:9px;letter-spacing:.12em}.timeline h3{font:700 24px/1.1 'Barlow Condensed',sans-serif;text-transform:uppercase}.timeline strong{display:block;margin-top:7px;color:#b7b4bf;font-size:11px;font-weight:500;letter-spacing:.05em}.timeline p{margin:12px 0 0;color:#82808c;font-size:13px;line-height:1.6}.arsenal-section{border-top:1px solid var(--line)}.section-heading.compact{align-items:center}.availability{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:10px;letter-spacing:.1em;text-transform:uppercase}.skill-grid{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--line)}.skill-column{min-height:250px;padding:28px 32px;border-right:1px solid var(--line);background:linear-gradient(145deg,rgba(var(--agent-accent-rgb),.035),transparent)}.skill-column:last-child{border-right:0}.skill-column>span{display:block;margin-bottom:25px;color:var(--agent-accent);font-size:9px;letter-spacing:.2em}.skill-column p{margin:0;padding:8px 0;color:#cbc8d1;font:700 21px/1.1 'Barlow Condensed',sans-serif;text-transform:uppercase}

.contact-section{padding-top:45px}.contact-card{position:relative;display:grid;grid-template-columns:1.15fr .85fr;gap:80px;padding:72px;overflow:hidden;background:linear-gradient(125deg,rgba(var(--agent-accent-rgb),.16),transparent 45%),var(--panel);border:1px solid rgba(var(--agent-accent-rgb),.35);clip-path:polygon(0 0,calc(100% - 30px) 0,100% 30px,100% 100%,30px 100%,0 calc(100% - 30px))}.contact-card::after{content:'CV';position:absolute;right:2%;bottom:-36%;color:rgba(var(--agent-accent-rgb),.05);font:700 300px/1 'Barlow Condensed',sans-serif;pointer-events:none}.contact-copy{position:relative;z-index:2;display:flex;flex-direction:column;align-items:flex-start;justify-content:center}.contact-copy p{max-width:420px;margin:0 0 24px;color:#a7a4af;font-size:14px;line-height:1.7}.social-row{display:flex;gap:20px;margin-top:22px}.social-row a{color:#9f9ca8;font-size:10px;letter-spacing:.1em;text-transform:uppercase}.social-row a:hover{color:var(--agent-accent)}.site-footer{min-height:130px;display:grid;grid-template-columns:1fr auto auto;align-items:center;gap:34px;border-top:1px solid var(--line);color:#74717d;font-size:10px;letter-spacing:.08em;text-transform:uppercase}.site-footer .brand-copy strong{color:#d0cdd5}

@media(max-width:1050px){.hero{grid-template-columns:minmax(0,.9fr) minmax(370px,.75fr)}.agent-select{position:absolute;right:10px;bottom:16px;flex-direction:row}.agent-option{width:58px;height:58px;display:block;padding:0}.agent-option img{width:58px;height:58px}.agent-option>span{display:none}.about-section{gap:55px}.project-grid{gap:12px}.project-body{padding:20px}}
@media(max-width:820px){.section-shell{width:min(100% - 36px,680px)}.site-header{height:68px;grid-template-columns:1fr auto;padding:0 18px}.site-header .brand-copy,.header-status{display:none}.menu-toggle{position:relative;z-index:3;display:grid;gap:6px;width:42px;height:42px;padding:12px 9px;color:var(--ink);background:transparent;border:1px solid var(--line)}.menu-toggle span{display:block;height:1px;background:currentColor}.main-nav{position:fixed;inset:68px 0 auto;display:flex;flex-direction:column;align-items:stretch;gap:0;padding:12px 18px 22px;background:rgba(var(--surface-rgb),.98);border-bottom:1px solid var(--line);transform:translateY(-140%);transition:transform .25s ease}.main-nav.open{transform:translateY(0)}.main-nav a{padding:15px 0;border-bottom:1px solid var(--line);font-size:13px}.hero{height:auto;max-height:none;min-height:0;display:flex;flex-direction:column;align-items:stretch;gap:0;padding-top:112px;padding-bottom:62px}.queue-label{width:100%}.hero-copy{padding:0}.hero-intro{font-size:14px}.agent-stage{order:-1;height:400px;min-height:0;margin:-25px -22px 20px}.agent-stage::before,.stage-grid{inset:2% 5% 4%}.stage-number{top:6%;left:4%;font-size:170px}.agent-portrait{width:122%;height:106%;left:-11%;bottom:-1%}.agent-select{position:static;order:-1;display:grid;grid-template-columns:repeat(3,1fr);margin:0 0 24px}.agent-option{width:auto;height:56px;display:grid;grid-template-columns:50px 1fr}.agent-option img{width:50px;height:54px}.agent-option>span{display:flex}.agent-option strong{font-size:15px}.agent-option small{font-size:7px}.work-section,.about-section,.arsenal-section,.contact-section{padding-top:85px;padding-bottom:85px}.section-heading{align-items:flex-start}.project-grid{grid-template-columns:1fr;gap:18px}.project-image-wrap{height:300px}.project-body>p{min-height:0}.about-section{grid-template-columns:1fr;gap:60px}.timeline article{grid-template-columns:100px 1fr}.skill-grid{grid-template-columns:1fr}.skill-column{min-height:0;border-right:0;border-bottom:1px solid var(--line)}.skill-column:last-child{border-bottom:0}.contact-card{grid-template-columns:1fr;gap:35px;padding:50px 34px}.site-footer{grid-template-columns:1fr auto}.site-footer>p{display:none}}
@media(max-width:520px){.section-shell{width:calc(100% - 28px)}.agent-stage{height:350px;margin-left:-14px;margin-right:-14px}.agent-portrait{width:138%;left:-19%}.agent-option{grid-template-columns:42px 1fr;gap:5px;padding-left:0}.agent-option img{width:42px}.button{gap:12px;padding:0 13px}.player-note{margin-top:28px}.section-heading{flex-direction:column}.section-heading h2:not(.kicker),.about-intro h2,.contact-card h2{font-size:48px}.project-image-wrap{height:220px}.timeline article{grid-template-columns:1fr;gap:10px;padding-left:34px}.timeline time{padding-top:0}.section-heading.compact{align-items:flex-start}.contact-card{padding:45px 25px;clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px))}.site-footer .brand-copy{display:none}}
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

.project-card, .project-body {
  display: flex;
  flex-direction: column;
}
.project-card.is-highlighted {
  background: linear-gradient(150deg, rgba(var(--agent-accent-rgb), .16), transparent 80%), var(--panel);
  border-color: var(--agent-accent);
  box-shadow: 0 0 18px rgba(var(--agent-accent-rgb), .14);
}
.project-card.is-highlighted h3 {
  color: var(--agent-soft);
  -webkit-text-stroke: .35px currentColor;
}
.project-card.is-highlighted :is(.corner, .project-eyebrow, .project-links a) { color: var(--agent-accent); }
.project-body {
  flex: 1;
}
.project-footer {
  flex-wrap: wrap;
  margin-top: auto;
}
.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
}
.project-footer-stacked .project-links { flex-basis: 100%; }
.project-links a {
  color: var(--ink);
  font-size: 12px;
  font-weight: 600;
}
.project-links a:hover, .project-links a:focus-visible { text-decoration: underline; }

.research-section {
  padding: clamp(56px, 7vw, 100px) 0;
  border-top: 1px solid var(--line);
  scroll-margin-top: 78px;
}
.research-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--line);
}
.research-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px 32px;
  padding: 22px 0;
  border-bottom: 1px solid var(--line);
}
.research-status {
  margin: 0 0 7px;
  color: var(--agent-accent);
  font-size: 11px;
  letter-spacing: .1em;
  text-transform: uppercase;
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
@media (max-width: 820px) {
  .main-nav:not(.open) { visibility: hidden; }
}
@media (max-width: 680px) {
  .research-item { grid-template-columns: 1fr; }
}
</style>
