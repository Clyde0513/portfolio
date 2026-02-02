<template>
    <div class="page-container" :class="theme">
        <canvas class="particles"></canvas>
        <div class="theme-toggle" @click="toggleTheme">
            {{ theme === 'dark' ? '☀️' : '🌙' }}
        </div>
        <div class="back-button" @click="$router.push('/')">← Go Back</div>
        <div class="reminder-button">Reminder: Projects are clickable!</div>
        <div class="progress-bar" :style="{ width: scrollProgress + '%' }"></div>
        <div class="main-container">
            <div class="project-card" 
                 v-for="(item, index) in projects" 
                 v-bind:key="index"
                 :style="{ animationDelay: index * 0.2 + 's' }"
                 @click="toggleProject(index)">
                <div class="card-content">  
                    <h2 class="dropdown-title"> {{ item.Title }}</h2>
                    
                    <transition
                        name="slide-fade"
                        @enter="startTransition"
                        @leave="endTransition"
                    >
                        <div v-show="activeIndex === index" 
                             :class="['dropdown-content', { 'visible': activeIndex === index }]"
                             @click.stop>
                            <div class="image-gallery">
                                <img :src="item.Image" alt="" >
                                <img v-if="item.Image1" :src="item.Image1" alt="" >
                            <div class="project-details">
                                <p class='about-me'>{{ item.About }}</p>
                                <p class='about-me'>{{ item.About1 }}</p>
                                <p class='about-me'>{{ item.About2 }}</p>
                            </div>
                                <img v-if="item.Image2" :src="item.Image2" alt="">
                                <img v-if="item.Image3" :src="item.Image3" alt="" >
                                <img v-if="item.Image4" :src="item.Image4" alt="">
                                <img v-if="item.Image5" :src="item.Image5" alt="">
                                <img v-if="item.Image6" :src="item.Image6" alt="">
                            </div>
                          
                            <div class="links">
                                <a :href="item.Link" target="_blank" class="github-link" @click.stop>
                                    <img src="../assets/github.png" alt="Github Logo">
                                    <span>View on GitHub</span>
                                </a>
                                <a v-if="item.DevpostLink" :href="item.DevpostLink" target="_blank" class="github-link" @click.stop>
                                    <img src="../assets/devpost.png" alt="Devpost Logo">
                                    <span>View on Devpost</span>
                                </a>
                            </div>
                        </div>
                    </transition>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import home_page from "../assets/home_page.png";
import creation_workout from "../assets/creation_workout.png";
import progress from "../assets/progress.png";
import posts from "../assets/posts.png";
import food_diary from "../assets/food_diary.png";
import workout_diary from "../assets/workout_diary.png";
import settings from "../assets/settings.png";
import qubits from "../assets/qubits.png";
import qubitsR from "../assets/qubit-results.png"
import datafest from "../assets/datafest.png"
import datafest1 from "../assets/datafest1.png"
import triage from "../assets/triage.png"
import triage1 from "../assets/triage1.png"
import wug from "../assets/wug.png"
import rfc from "../assets/RFC.png"
import rf from "../assets/rf.png"
import recommender from "../assets/MovieRecommendation.png"
import ext2 from "../assets/EXT2.png"
import wug1 from "../assets/wug1.png"
import mutex from "../assets/mutex.png"
import VQE from "../assets/VQE.png"
import vanguard from "../assets/vanguard.png"
import catholic from "../assets/catholic.png"
import catholic_1 from "../assets/catholic_1.png"

export default {
    data() {
        return {
            theme: 'dark',
            projects: [
                {
                    id: 1,
                    Title: "Project 1: Fit4You - Cross-Platform Mobile Fitness App",
                    Image: home_page,
                    Image1: creation_workout,
                    Image2: progress,
                    Image3: posts,
                    Image4: food_diary,
                    Image5: workout_diary,
                    Image6: settings,
                    About: "Developed a cross-platform mobile fitness app using React Native + TypeScript (iOS & Android), aimed at providing users with personalized workouts and nutrition plans.",
                    About1: "Built and maintained key features including user authentication (Google OAuth), profile management, workout logging & tracking, food diary with nutrition search, calorie & weight tracking, and a dynamic theme system (light, dark, glassmorphic, claymorphic, etc.).",
                    About2: "Ensured responsive design across different devices (iphones11-13), and implemented maintainable, modular code structure with React Context, typed definitions, utilities for styling and responsiveness, and clear separation of concerns (components, services, backend, contexts, data, etc.). Collaborated with 4 fellow developers to iterate quickly on features, manage code through version control (Git), and coordinate across frontend & backend to deliver an end-to-end functional fitness application, looking to officially publish on the App store by April 2026",
                    Link: ""
                },
                {
                    id: 2,
                    Title: "Project 2: FLIQ Virtual Hackathon - Quantum Machine Learning for Drug-Induced Autoimmunity",
                    Image: qubits,
                    Image1: qubitsR,
                    About: "Developed hybrid quantum-classical machine learning framework combining traditional ML techniques with quantum computing principles to enhance drug-induced autoimmunity prediction accuracy and model interpretability.",
                    About1: "Implemented quantum feature mapping and variational quantum classifier achieving 85.7% classification accuracy on training set with 7.2% improvement over classical baselines (Random Forest, SVM) on Drug Induced Autoimmunity Prediction dataset.",
                    About2: "Conducted comprehensive comparative analysis of quantum vs classical approaches, documenting performance metrics, computational complexity, and scalability considerations for pharmaceutical applications.",
                    Link: "https://github.com/Clyde0513/FLIQ-Virtual-Hackathon"
                },
                {
                    id: 3,
                    Title: "Project 3: UCLA DataFest 2025 - Time-Series Healthcare Real Estate Market Analysis",
                    Image: datafest,
                    Image1: datafest1,
                    About: "Led 5-member interdisciplinary team in comprehensive analysis of commercial real estate leasing patterns, developing predictive models for high-opportunity healthcare leasing markets using 10+ years of historical data.",
                    About1: "Engineered time-series features from quarterly leasing data, incorporated COVID-19 economic impact indicators, and implemented ensemble learning approaches with calibrated probability outputs.",
                    About2: "Achieved significant model performance improvements: ROC-AUC scores increased from 0.46 (2021 baseline) to 0.71 (2023 optimized model), securing finalist position among 400+ participants at UCLA DataFest 2025. Presented findings to industry judges including real estate professionals and data scientists, receiving recognition for innovative feature engineering and business impact analysis.",
                    Link: "https://github.com/Clyde0513/datafest_2025"
                },
                {
                    id: 4,
                    Title: "Project 4: Tiwala Kapwa - Church Community Platform",
                    Image: catholic,
                    Image1: catholic_1,
                    About: "Built for Kapwa Codefest 2025 Hackathon - A comprehensive church community management platform for Filipino Apostolates featuring event management, blog/content management, photo & video galleries, and community engagement tools. Developed using Next.js 15.5+ with TypeScript, Tailwind CSS, PostgreSQL via Prisma ORM, and Sanity.io CMS.",
                    About1: "Implemented full-stack features including CRUD operations for events with FullCalendar integration, admin dashboard for church staff, user engagement system with comments and likes, and responsive mobile-first design. Integrated Sanity Studio for rich content creation and database-driven content management.",
                    About2: "Deployed on Vercel with PostgreSQL database, featuring admin authentication, interactive calendar views, mass schedule display, and comprehensive API routes for events, posts, comments, and media management. Created to empower Filipino Catholic communities through modern technology.",
                    Link: "https://github.com/Clyde0513/kapwa-codefest-2025-Tiwala-Faith-",
                    DevpostLink: "https://devpost.com/software/tiwala?ref_content=my-projects-tab&ref_feature=my_projects"
                },
                {
                    id: 5,
                    Title: "Project 5: Quantum Portfolio Optimization - Hackathon Project",
                    Image: vanguard,
                    Image1: VQE,
                    About: "Developed a quantum approach to portfolio optimization using Variational Quantum Eigensolver (VQE) with QAOA ansatz for The Wiser's Quantum for Portfolio Optimization hackathon (We placed in the top 9 Finalist). Implemented hybrid quantum-classical framework to solve Quadratic Unconstrained Binary Optimization (QUBO) problems for real-world bond portfolio optimization.",
                    About1: "Achieved quantum advantage with Vanguard bond portfolio data ($2.6B+ market value), demonstrating superior constraint satisfaction compared to classical methods. Used 20-24 qubits with Lightning.GPU backend, achieving 6.1% average returns with optimized risk-return profiles and reduced constraint violations.",
                    About2: "Implemented advanced features including adaptive penalty systems, multi-restart QAOA optimization (3-15 layers deep), and comprehensive classical benchmarking using simulated annealing. Project showcased scalability potential for real-world portfolios with 50-500+ assets where quantum computing provides exponential advantage over classical optimization.",
                    Link: "https://github.com/Clyde0513/quantum_for_portfolio_optimization"
                },
                {
                    id: 6,
                    Title: "Project 6: TriageFlow Care - AI-Powered Healthcare Triage System (WIP)",
                    Image: triage,
                    Image1: triage1,
                    About: "Work-in-progress project developing an intelligent healthcare triage system to optimize patient flow and resource allocation in healthcare facilities.",
                    // About1: "Implementing machine learning algorithms to analyze patient symptoms, medical history, and real-time data to provide accurate triage recommendations and priority scoring.",
                    About2: "Built a comprehensive dashboard for healthcare professionals with real-time analytics, patient queuing system, and predictive modeling for capacity planning and emergency response optimization.",
                    Link: "https://github.com/aliiyuu/triageflow-care"
                },
                {
                    id: 7,
                    Title: "Project 7: Wug Bot 3.0 using Python and NLTK",
                    Image: wug1,
                    Image1: wug,
                    About: "Co-developed Wug Bot 3.0, a linguistics-focused Discord bot capable of performing various linguistic analyses. This bot supports morphological, phonetic (IPA), syntactic, and semantic processing of sentences. It leverages the Natural Language Toolkit (NLTK) for linguistic data processing, WordNet for enhanced semantic analysis, and the ArgosTranslate library to facilitate translations across 13 languages, with plans to support additional languages in the near future.",
                    About1: "",
                    About2: "",
                    Link: "https://github.com/Clyde0513/Wug-Bot-3.0"
                },
                {
                    id: 8,
                    Title: "Project 8: Using Different Machine Learning Models to Predict Whether a Hotel Booking Will be Canceled or Not",
                    Image: rfc,
                    Image1: rf,
                    About: "After experimenting with different ML models, a model called RandomForest gets this job done accurately. It fits a decision tree classifiers on various sub-samples of the Hotel Booking dataset, and then averaging to improve its predictive accuracy and control over-fitting. Since the dataset is huge, roughly 69k samples, this model is accurate because it constructs multiple decision trees at the same training time. Lastly, it handles non-linearly data well. As a result, the model got an accuracy of 87%.",
                    About1: "",
                    About2: "",
                    Link: "https://github.com/Clyde0513/DataScience-Project-1/tree/main"
                },
                {
                    id: 9,
                    Title: "Project 9: Recommender System using C++",
                    Image: recommender,
                    Image1: "../assets/c++.png",
                    About: "It can recommend up to 100k movies based on its user and movie databases. I used unordered hash map, vectors and an algorithm called Tree Multimap to sort the movie and users from its respective databases and gather recommendations from them based on a certain criteria. So the complexities can range from different kinds of directors, genres, actors, e.g O(Log(D)) to O(log(A))",
                    About1: "",
                    About2: "",
                    Link: "https://github.com/Clyde0513/CS32-TreeMultimap-Database"
                },
                {
                    id: 10,
                    Title: "Project 10: EXT2 Filesystem in C",
                    Image: ext2,
                    Image1: "../assets/filesystem.png",
                    About: "Implemented a EXT2 Filesystem in C so that the kernal could mount it. This is a 1 MiB EXT2 FS with 1000 sized blocks and has a space for 128 inodes. It has 4 inodes: the root directory, lost+found directory, 1 regular file called hello+world, and 1 symbolic link that points to hello+world called hello. To test the FileSystem, make a directory called mnt. Then do sudo mount -o loop cs111-base.img mnt to mount your EXT2 filesystem.",
                    About1: "",
                    About2: "",
                    Link: "https://github.com/Clyde0513/EXT2-FileSystem-C-Kernel"
                },
                {
                    id: 11,
                    Title: "Project 11: Hash-Hash in C",
                    Image: mutex,
                    Image1: "../assets/C.png",
                    About: "I experimented 3 different hash table implementations in which the base is the serial hash implementation while the others are not serial. In theory, V1 should be slower than base while V2 is way faster than V1 and base combined.",
                    About1: "",
                    About2: "",
                    Link: "https://github.com/Clyde0513/Hash-Hash-in-C"
                }
            ],
            activeIndex: false,
            isMobile: false,
            scrollProgress: 0
        }
    },
    mounted() {
        this.initParticles();
        // Initial check for mobile
        this.checkMobile();
        // Add resize listener
        window.addEventListener('resize', this.checkMobile);
        // Add scroll listener
        window.addEventListener('scroll', this.updateScrollProgress);
        this.theme = localStorage.getItem('theme') || 'dark';
    },
    beforeUnmount() {
        // Clean up listeners
        window.removeEventListener('resize', this.checkMobile);
        window.removeEventListener('scroll', this.updateScrollProgress);
    },
    methods: {
        checkMobile() {
            this.isMobile = window.innerWidth <= 768;
        },
        toggleProject(index) {
            this.activeIndex = this.activeIndex === index ? null : index; // Open or close based on the clicked index

        },
        startTransition(el) {
            const height = el.scrollHeight;
            el.style.height = '0';
            el.offsetHeight; // force reflow
            el.style.height = height + 'px';
        },
        endTransition(el) {
            el.style.height = el.scrollHeight + 'px';
            el.offsetHeight; // force reflow
            el.style.height = '0';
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
        updateScrollProgress() {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            this.scrollProgress = (scrollTop / docHeight) * 100;
        },
        toggleTheme() {
            this.theme = this.theme === 'dark' ? 'light' : 'dark';
            localStorage.setItem('theme', this.theme);
        },
    }
}
</script>

<style scoped>
.page-container {
    min-height: 100vh;
    position: relative;
    transition: all 0.3s ease;
}

.page-container.dark {
    background-color: #163f4b;
    color: white;
}

.page-container.light {
    background-color: #e0e8f1;
    color: #333;
}

.theme-toggle {
    position: relative;
    top: -40px;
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

.page-container {
    min-height: 100vh;
    background-color: #163f4b;
    padding: 4rem 2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.main-container {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2rem;
    padding: 2rem;
    background-color: rgba(255, 255, 255, 0.1);
    border-radius: 15px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.project-card {
    background-color: rgba(119, 163, 187, 0.9);
    border-radius: 70px;
    opacity: 0;
    transform: translateY(20px);
    animation: fadeInUp 0.6s ease forwards;
    margin-bottom: 2rem;
    transition: all 0.3s ease-in-out;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    cursor: pointer;
}

.project-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

.card-content {
    padding: 1.5rem;
}

.dropdown-title {
    font-size: 1.5rem;
    color: #0f4f79;
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: all 0.3s ease;
    position: relative;
    padding-bottom: 0.5rem;
}

.dropdown-title:hover {
    color: #2980b9;
    transform: translateX(10px);
}

.click-indicator {
    position: absolute;
    right: 0;
    top: 50%;
    width: 10px;
    height: 10px;
    border-right: 2px solid #0f4f79;
    border-bottom: 2px solid #0f4f79;
    transform: translateY(-50%) rotate(45deg);
    transition: transform 0.3s ease;
}

.click-indicator.rotated {
    transform: translateY(-50%) rotate(-135deg);
}

.dropdown-content {
    overflow: hidden;
    transition: height 0.3s ease-out;
    height: 0;
    grid-column: span 1; /* Ensure it spans independently */
    background-color: rgba(92, 170, 198, 0.9);
    border-radius: 15px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    padding: 1rem;
}

.dropdown-content.visible {
    height: auto;
    opacity: 1;
}

.image-gallery {
    display: grid;
    gap: 1rem;
    margin: 1rem 0;
}

.image-gallery img {
    width: 100%;
    border-radius: 10px;
    transition: transform 0.3s ease;
    opacity: 0;
    animation: fadeIn 0.6s ease forwards;
}

.image-gallery img:hover {
    transform: scale(1.02);
}

.project-details {
    margin: 1.5rem 0;
}

.about-me {
    color: #03181d;
    line-height: 1.6;
    margin-bottom: 1rem;
    opacity: 0;
    animation: fadeIn 0.6s ease forwards 0.3s;
}

.github-link {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
    color: #0f4f79;
    transition: transform 0.3s ease;
}

.github-link:hover {
    transform: translateY(-2px);
}

.github-link img {
    width: 24px;
    height: 24px;
}

.back-button, .reminder-button {
    position: fixed;
    padding: 0.75rem 1.5rem;
    background-color: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 8px;
    color: rgb(146, 169, 203);
    z-index: 100;
    transition: all 0.3s ease;
}

.back-button {
    top: 2rem;
    left: 2rem;
    cursor: pointer;
}

.reminder-button {
    top: 2rem;
    right: 2rem;
}

.back-button:hover, .reminder-button:hover {
    background-color: rgba(255, 255, 255, 0.2);
    transform: translateY(-2px);
}

.progress-bar {
    position: fixed;
    top: 0;
    left: 0;
    height: 5px;
    background-color: #2980b9;
    z-index: 101;
    transition: width 0.25s ease;
}

/* Animations */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

.expand-enter-active, .expand-leave-active {
    transition: all 0.5s ease;
    max-height: 2000px;
    opacity: 1;
}

.expand-enter-from, .expand-leave-to {
    max-height: 0;
    opacity: 0;
    transform: translateY(-10px);
}

.slide-fade-enter-active,
.slide-fade-leave-active {
    transition: all 0.5s ease;
    opacity: 1;
    transform: translateY(0);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
    height: 0;
    opacity: 0;
    transform: translateY(-10px);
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

@keyframes slideUp {
    from {
        opacity: 1;
        transform: translateY(0);
    }
    to {
        opacity: 0;
        transform: translateY(-20px);
    }
}

@media (max-width: 768px) {
    .main-container {
        grid-template-columns: 1fr;
        padding: 1rem;
    }
    
    .back-button, .reminder-button {
        position: relative;
        top: 0;
        left: 0;
        right: 0;
        margin: 1rem;
        text-align: center;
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

.light .project-card {
    background-color: rgba(255, 255, 255, 0.2);
    color: #333;
}

.light .dropdown-title {
    color: #2980b9;
}

.light .paper-content {
    background: rgba(255, 255, 255, 0.1);
}

.light .back-button,
.light .reminder-button {
    color: #2980b9;
    background-color: rgba(0, 0, 0, 0.1);
}

.light .dropdown-content {
    background: rgba(13, 8, 8, 0.1);
}

.light .about-me {
    color: #333;
}
</style>