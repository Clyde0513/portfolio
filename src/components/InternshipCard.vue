<template>
    <div class="page-container" :class="theme">
        <canvas class="particles"></canvas>
        <div class="theme-toggle" @click="toggleTheme">
            {{ theme === 'dark' ? '☀️' : '🌙' }}
        </div>
        <div class="back-button" @click="$router.push('/')">← Go Back</div>
        <div class="progress-bar" :style="{ width: scrollProgress + '%' }"></div>
        <div class="main-container">
            <div class="internship-card" 
                 v-for="(internship, index) in internships" 
                 v-bind:key="index"
                 :style="{ animationDelay: index * 0.2 + 's' }"
                 @click="toggleInternship(index)">
                <div class="card-content">  
                    <h2 class="dropdown-title">
                        {{ internship.company }}
                        <span class="position-title">{{ internship.position }}</span>
                        <span class="date-badge">{{ internship.period }}</span>
                    </h2>
                    
                    <transition
                        name="slide-fade"
                        @enter="startTransition"
                        @leave="endTransition"
                    >
                        <div v-show="activeIndex === index" 
                             :class="['dropdown-content', { 'visible': activeIndex === index }]"
                             @click.stop>
                            <div class="internship-details">
                                <img v-if="internship.logo" :src="internship.logo" alt="Company Logo" class="company-logo">
                                <div class="description">
                                    <div v-for="(point, pointIndex) in internship.description" 
                                         :key="pointIndex" 
                                         class="description-card"
                                         :style="{ animationDelay: `${0.2 + (pointIndex * 0.1)}s` }">
                                        <div class="description-icon">
                                            <span v-if="pointIndex === 0">🚀</span>
                                            <span v-else-if="pointIndex === 1">💻</span>
                                            <span v-else-if="pointIndex === 2">🔍</span>
                                            <span v-else-if="pointIndex === 3">👥</span>
                                            <span v-else>📝</span>
                                        </div>
                                        <p class="description-text">{{ point }}</p>
                                    </div>
                                </div>
                                <div class="tech-stack" v-if="internship.technologies && internship.technologies.length">
                                    <h3>Technologies Used:</h3>
                                    <div class="tech-tags">
                                        <span v-for="(tech, techIndex) in internship.technologies" 
                                              :key="techIndex" 
                                              class="tech-tag">
                                            {{ tech }}
                                        </span>
                                    </div>
                                </div>
                                <div class="project-link" v-if="internship.projectLink">
                                    <h3>Project Link:</h3>
                                    <a :href="internship.projectLink" target="_blank" rel="noopener noreferrer" class="link-button">
                                        🔗 View Live Project
                                    </a>
                                </div>
                                <div class="gallery" v-if="internship.images && internship.images.length">
                                    <img v-for="(image, imgIndex) in internship.images" 
                                         :key="imgIndex" 
                                         :src="image" 
                                         :class="['gallery-image', `internship-${imgIndex}-image`]" 
                                         alt="Internship work sample">
                                </div>
                            </div>
                        </div>
                    </transition>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import UCLALogo from '@/assets/UCLA-HealthSystem-Logo-RGB.png';
import PIESLogo from '@/assets/pies.png';
import PIESLogo1 from '@/assets/pies1.png';
import UCLAHealth from '@/assets/UCLA_Health.png';
import UCLAHealth1 from '@/assets/UCLA_Health1.png';
import UCLAHealth2 from '@/assets/UCLA_Health2.png';
import AIA from '@/assets/aia-removebg-preview.png';
import aia_intro from '@/assets/aia_intro.png';
import aia_middle from '@/assets/aia_middle.png';
import qcsaLogo from '@/assets/QCSALOGO.png';
import fetch from '@/assets/fetch.png';
import original_protein from '@/assets/original_protein.png';
import preprocessing from '@/assets/preprocessing.png';
import CNN from '@/assets/CNN.png';
import quantumLayer from '@/assets/QuantumLayer.png';
import mainQCSA from '@/assets/mainQCSA.png';
import aboutQCSA from '@/assets/aboutQCSA.png';
import galleryQCSA from '@/assets/galleryQCSA.png';

export default {
    data() {
        return {
            theme: 'dark',
            internships: [
                  {
                    company: "Quantum Computing Student Association, UCLA",
                    position: "Web Developer",
                    period: "Jun 2025 - Present",
                    logo: qcsaLogo, 
                    description: [
                        "Collaborating with the QCSA Board and dev team on technical architecture and feature planning for organization's web platform using Next.js, TypeScript, Supabase, and Stripe integration",
                        "Contributing to full-stack development roadmap and UI/UX design decisions for student engagement platform launched Fall 2025: https://qcsa-ucla.org",
                        "Co-Lead to a Qiskit Fall Fest at UCLA and co-made its website through https://qiskit-fall-fest-ucla.vercel.app/. In this event, I've mainly handled most of the tech side + logistics during the event",
                        "Co-Organized to our recent event called QuARC (https://quarc.squarespace.com/). I've also helped its website, emailed speakers and participants regarding logistics and provided some participants fee waivers, and helped with tech maintenance during the event. Additionally, this amazing event had 150+ attendees with 12+ speakers from Google Quantum, IBM, Aqora, BlueQubit, Alice and Bob, and Quantum Elements!",
                    ],
                    technologies: ["Next.js", "TypeScript", "Supabase", "Stripe", "Vercel", "GitHub"],
                    projectLink: "https://qcsa-ucla.org",
                    images: [mainQCSA, aboutQCSA, galleryQCSA], 
                },
                {
                    company: "Fetch.ai",
                    position: "Student Researcher",
                    period: "May 2025 - Present",
                    logo: fetch, // Add Fetch.ai logo if available
                    description: [
                        "Preprocessed and validated 230+ protein-ligand complexes from PDBBind database, implementing comprehensive 3D voxelization pipeline to convert molecular structures into 48³ feature tensors with 19 biochemical properties per voxel for machine learning applications",
                        "Collaborated on fine-tuning classical 3D CNN architecture with 5 convolutional layers and residual connections to predict protein-ligand binding affinities, targeting RMSE of 1.1 and R2 of 0.59+ for model evaluation metrics",
                        "Collaborated on a Fusion Model development, integrating 3D-CNN and SGCNN weight extraction with quantum layer simulation using Qiskit framework to enhance binding energy prediction accuracy through quantum-classical hybrid approaches"
                    ],
                    technologies: ["Python", "OpenBabel", "Jupyter Notebooks", "RDKit", "3D-CNN", "Quantum Computing", "Chimera"],
                    projectLink: "https://docs.google.com/presentation/d/1tRTiS26-27IkfnT4mmIx26rzXX2XfFug6AiHyBj-CK8/edit",
                    images: [original_protein, preprocessing, CNN, quantumLayer] // Add project images if available
                },
                {
                    company: "UCLA Health",
                    position: "Software Development Intern",
                    period: "Sept 2024 - May 2025",
                    logo: UCLALogo, 
                    description: [
                        "Developed AI application that translates unorganized blood pressure data into a cleaned and organized format",
                        "Utilized HandwrittenOCR tools, Next.js, and ChatGPT enterprise models",
                        "Focused on improving data processing efficiency for healthcare providers",
                        "Collaborated with a team of 4 developers and 2 doctors",
                        "Presented the application to healthcare executives in May 2025, received positive feedback",
                    ],
                    technologies: ["Next.js", "OCR", "Typescript", "Python"],
                    images: [UCLAHealth, UCLAHealth1, UCLAHealth2],
                    projectLink: "https://blood-pressure-ocr.vercel.app"
                },
                {
                    company: "Pilipinos In Engineering and Sciences",
                    position: "Projects Co-Developer",
                    period: "Jan 2025 - May 2025",
                    logo: PIESLogo,
                    description: [
                        "Co-developed 'Liwanag', an interactive Tagalog learning app using character-driven storytelling",
                        "Built the application with React Native and TypeScript",
                        "Revamped the PIES website with improved UI/UX design in TypeScript and Next.js",
                        "Collaborated with a team of 3 frontend developers, 4 backend developers, and other interns",
                        "The Project is currently in the development phase and will be continued in July 2025"
                    ],
                    technologies: ["React Native", "TypeScript", "Next.js"],
                    images: [PIESLogo1]
                },
                {
                    company: "The American Institute of Architects (AIA)",
                    position: "Project Lead Software Development",
                    period: "Jun 2025 - August 2025",
                    logo: AIA, 
                    description: [
                        "Led as project lead for a 3+ person team, driving development of a Next.js-based architect discovery platform (Palisades Architects Connection)",
                        "Implemented CI/CD workflows on Vercel and git, collaborating directly with AIA developers and designers to align feature requirements and target a summer 2025 deployment",
                        "Facilitated cross-functional communication—setting milestones, coordinating frontend/backend efforts, and ensuring the site is on track for deployment"
                    ],
                    technologies: ["Next.js", "Vercel", "Git", "CI/CD"],
                    images: [aia_intro, aia_middle],
                    projectLink: "https://architectsconnect.vercel.app"
                },
              
              
            ],
            activeIndex: null,
            scrollProgress: 0
        }
    },
    mounted() {
        this.initParticles();
        window.addEventListener('scroll', this.updateScrollProgress);
        this.theme = localStorage.getItem('theme') || 'dark';
    },
    beforeUnmount() {
        window.removeEventListener('scroll', this.updateScrollProgress);
    },
    methods: {
        toggleInternship(index) {
            this.activeIndex = this.activeIndex === index ? null : index;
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
        }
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

.main-container {
    max-width: 900px;
    margin: 80px auto 0;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    padding: 2rem;
    background-color: rgba(255, 255, 255, 0.1);
    border-radius: 15px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.internship-card {
    background-color: rgba(119, 163, 187, 0.9);
    border-radius: 15px;
    opacity: 0;
    transform: translateY(20px);
    animation: fadeInUp 0.6s ease forwards;
    transition: all 0.3s ease-in-out;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    cursor: pointer;
}

.internship-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.card-content {
    padding: 1.5rem;
}

.dropdown-title {
    font-size: 1.5rem;
    color: #0f4f79;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    transition: all 0.3s ease;
    position: relative;
    padding-bottom: 0.5rem;
}

.position-title {
    font-size: 1rem;
    color: #0365c7;
    font-weight: bolder;
    margin-left: 8px;
}

.date-badge {
    margin-left: auto;
    background: rgba(41, 128, 185, 0.2);
    padding: 5px 10px;
    border-radius: 20px;
    font-size: 0.8rem;
    color: #2c3e50;
}

.dropdown-title:hover {
    color: #2980b9;
    transform: translateX(10px);
}

.dropdown-content {
    overflow: hidden;
    transition: height 0.3s ease-out;
    height: 0;
    background-color: rgba(92, 170, 198, 0.9);
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    margin-top: 0.5rem;
}

.dropdown-content.visible {
    height: auto;
    padding: 1.5rem;
}

.internship-details {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.company-logo {
    max-width: 300px;
    max-height: 80px;
    object-fit: contain;
    align-self: center;
    margin-bottom: 1rem;
}

.description {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-top: 1rem;
}

.description-card {
    display: flex;
    background: rgba(255, 255, 255, 0.15);
    border-radius: 12px;
    padding: 1rem;
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    opacity: 0;
    transform: translateY(10px);
    animation: fadeInUp 0.5s ease forwards;
    border-left: 4px solid #3498db;
}

.description-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.15);
    background: rgba(255, 255, 255, 0.25);
}

.description-icon {
    font-size: 1.5rem;
    margin-right: 1rem;
    min-width: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.description-text {
    color: #03181d;
    line-height: 1.6;
    font-size: 1rem;
    margin: 0;
    flex: 1;
}

/* Dark and Light mode specific styles for descriptions */
.light .description-card {
    background: rgba(41, 128, 185, 0.1);
    border-left: 4px solid #2980b9;
}

.light .description-text {
    color: #333;
}

.light .description-card:hover {
    background: rgba(41, 128, 185, 0.2);
}

.description-point {
    display: none;
}

/* Responsive styles for description cards */
@media (max-width: 768px) {
    .description-card {
        padding: 0.8rem;
    }
    
    .description-icon {
        font-size: 1.3rem;
        margin-right: 0.8rem;
    }
}

.tech-stack {
    margin-top: 1rem;
}

.tech-stack h3 {
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
    color: #0f4f79;
}

.tech-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.tech-tag {
    background: rgba(41, 128, 185, 0.2);
    padding: 6px 12px;
    border-radius: 30px;
    font-size: 0.8rem;
    color: #0f4f79;
}

.project-link {
    margin-top: 1rem;
}

.project-link h3 {
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
    color: #0f4f79;
}

.link-button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 10px 20px;
    background: linear-gradient(135deg, #3498db, #2980b9);
    color: white;
    text-decoration: none;
    border-radius: 25px;
    font-weight: 600;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
}

.link-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(52, 152, 219, 0.4);
    background: linear-gradient(135deg, #2980b9, #1f5582);
}

.link-button:active {
    transform: translateY(0);
}

/* Light mode styles for project link */
.light .project-link h3 {
    color: #2980b9;
}

.light .link-button {
    background: linear-gradient(135deg, #2980b9, #1f5582);
}

.light .link-button:hover {
    background: linear-gradient(135deg, #1f5582, #174c73);
}

.gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 1rem;
    margin-top: 1.5rem;
}

.gallery-image {
    width: 75%;
    border-radius: 20px;
    transition: transform 0.3s ease;
    display: block;
    margin: 0 auto; /* Centers the image horizontally */
}

/* Custom styling for UCLA Health internship images */
/* .internship-0-image {
    max-width: 85%;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    border: 2px solid rgba(52, 152, 219, 0.5);
}

/* First image in UCLA Health - potentially the logo */
/* .internship-0-image:first-child {
    max-width: 300px;
    max-height: 120px;
    object-fit: contain;
    margin-bottom: 1.5rem;
    box-shadow: none;
    border: none;
} */

/* Custom styling for PIES internship images */
/* .internship-1-image {
    max-width: 70%;
    border-radius: 30px;
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
    border: 3px solid rgba(41, 128, 185, 0.3);
} */

/* First image in PIES - potentially the logo */
/* .internship-1-image:first-child {
    max-width: 250px;
    max-height: 100px;
    object-fit: contain;
    margin-bottom: 1.5rem;
    border: none;
    box-shadow: none;
} */ 

/* Hover effects for each internship */
.internship-0-image:hover {
    transform: scale(1.05);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
}

.internship-1-image:hover {
    transform: scale(1.08);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
}

/* Responsive adjustments for gallery images */
@media (max-width: 768px) {
    .gallery {
        grid-template-columns: 1fr;
    }
    
    .internship-0-image,
    .internship-1-image {
        max-width: 100%;
    }
}

.back-button {
    position: fixed;
    top: 20px;
    left: 20px;
    padding: 0.75rem 1.5rem;
    background-color: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 8px;
    color: rgb(146, 169, 203);
    cursor: pointer;
    z-index: 100;
    transition: all 0.3s ease;
}

.back-button:hover {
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

.particles {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 0;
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

/* Dark and Light mode specific styles */
.light .internship-card {
    background-color: rgba(255, 255, 255, 0.8);
}

.light .dropdown-title {
    color: #2980b9;
}

.light .dropdown-content {
    background-color: rgba(255, 255, 255, 0.9);
}

.light .description-point {
    color: #333;
}

.light .tech-tag {
    background: rgba(41, 128, 185, 0.1);
    color: #2980b9;
}

.light .back-button {
    color: #2980b9;
    background-color: rgba(0, 0, 0, 0.05);
}

@media (max-width: 768px) {
    .main-container {
        padding: 1rem;
        margin-top: 100px;
    }
    
    .dropdown-title {
        flex-direction: column;
        align-items: flex-start;
        gap: 5px;
    }
    
    .date-badge {
        margin-left: 0;
    }
    
    .tech-tags {
        justify-content: center;
    }
}
</style>
