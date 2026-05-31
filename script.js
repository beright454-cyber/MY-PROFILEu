/**
 * MY PERSONAL AI DEVELOPMENT - Core Application Logic
 * Vanilla JS, Zero Dependencies
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. THEME MANAGEMENT SYSTEM
    // ==========================================================================
    const themeSelector = document.getElementById('theme-selector');
    const portfolioApp = document.getElementById('portfolio-app');
    const themeCards = document.querySelectorAll('.theme-card');
    const resetThemeBtn = document.getElementById('reset-theme-btn');
    
    // Check localStorage
    const savedTheme = localStorage.getItem('ai_portfolio_theme');
    
    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        document.body.classList.add('no-scroll');
    }

    // Theme Selection Click Event
    themeCards.forEach(card => {
        card.addEventListener('click', () => {
            const theme = card.getAttribute('data-select-theme');
            applyTheme(theme);
        });
    });

    // Reset Theme functionality
    resetThemeBtn.addEventListener('click', () => {
        localStorage.removeItem('ai_portfolio_theme');
        portfolioApp.classList.add('hidden');
        themeSelector.classList.add('active');
        document.body.classList.add('no-scroll');
    });

    function applyTheme(themeName) {
        document.body.setAttribute('data-theme', themeName);
        localStorage.setItem('ai_portfolio_theme', themeName);
        
        // Transitions
        themeSelector.style.opacity = '0';
        setTimeout(() => {
            themeSelector.classList.remove('active');
            themeSelector.style.opacity = '1'; // reset for future
            portfolioApp.classList.remove('hidden');
            document.body.classList.remove('no-scroll');
            
            // Re-init canvas sizes and animations once visible
            initCanvas();
            triggerInitialReveals();
        }, 1200); // Wait for transition
    }


    // ==========================================================================
    // 2. PROJECT SHOWCASE SYSTEM (Dynamic Array)
    // ==========================================================================
    const projectsData = [
        {
            title: "Neural Vision Pipeline",
            category: "AI Development",
            description: "Custom computer vision architecture for defect detection in industrial manufacturing. Achieved 99.4% accuracy.",
            image: "YOUR_PROJECT_IMAGE_1",
            tech: ["Python", "TensorFlow", "OpenCV", "C++"]
        },
        {
            title: "Global Enterprise Deal",
            category: "Sales Strategy",
            description: "Navigated and closed a multi-million dollar B2B contract spanning 3 continents over an 8-month cycle.",
            image: "YOUR_PROJECT_IMAGE_2",
            tech: ["CRM", "Negotiation", "Pipeline Strategy"]
        },
        {
            title: "Maritime Vessel Restoration",
            category: "Sand Blasting",
            description: "Led the abrasive surface preparation for a 300ft commercial vessel, utilizing garnet media at extreme pressures.",
            image: "YOUR_PROJECT_IMAGE_3",
            tech: ["Garnet Abrasive", "High-Pressure Systems", "Safety Compliance"]
        },
        {
            title: "Chemical Plant Coating",
            category: "Industrial Painting",
            description: "Applied multi-layer anti-corrosion epoxies and polyurethanes to a volatile chemical processing facility.",
            image: "YOUR_PROJECT_IMAGE_4",
            tech: ["Airless Spray", "Epoxy Coating", "Quality Control"]
        },
        {
            title: "LLM Corporate Assistant",
            category: "AI Development",
            description: "Developed a proprietary RAG-based LLM application for internal corporate document retrieval.",
            image: "YOUR_PROJECT_IMAGE_5",
            tech: ["Node.js", "LangChain", "Vector DB"]
        },
        {
            title: "High-Ticket SaaS Sales",
            category: "Sales Strategy",
            description: "Scaled ARR by 300% within one year by restructuring the outbound sales cadence and discovery process.",
            image: "YOUR_PROJECT_IMAGE_6",
            tech: ["Outbound Strategy", "Sales Coaching"]
        },
        {
            title: "Automated Robotic Painting",
            category: "Hybrid Tech/Industrial",
            description: "Programmed robotic arm trajectories for automated industrial coating of complex aerospace components.",
            image: "YOUR_PROJECT_IMAGE_7",
            tech: ["Robotics", "Fluid Dynamics", "C#"]
        },
        {
            title: "Predictive Maintenance AI",
            category: "AI Development",
            description: "IoT sensor data analysis to predict equipment failure in sandblasting rigs, reducing downtime by 40%.",
            image: "YOUR_PROJECT_IMAGE_8",
            tech: ["Time-Series Analysis", "PyTorch", "IoT"]
        }
        // System supports up to 50 projects. Add more here.
    ];

    const projectGrid = document.getElementById('project-grid');
    const loadMoreBtn = document.getElementById('load-more-btn');
    
    let currentProjectIndex = 0;
    const PROJECTS_PER_PAGE = 6;

    function renderProjects() {
        const endIndex = Math.min(currentProjectIndex + PROJECTS_PER_PAGE, projectsData.length);
        
        for (let i = currentProjectIndex; i < endIndex; i++) {
            const proj = projectsData[i];
            
            const card = document.createElement('div');
            card.className = 'project-card reveal-up';
            
            // Build Tech Tags
            const techHTML = proj.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');

            card.innerHTML = `
                <div class="project-img">${proj.image}</div>
                <div class="project-info">
                    <div class="project-cat">${proj.category}</div>
                    <h3 class="project-title">${proj.title}</h3>
                    <p class="project-desc">${proj.description}</p>
                    <div class="project-tech">${techHTML}</div>
                </div>
            `;
            
            projectGrid.appendChild(card);
            
            // Small timeout to allow CSS transition to catch the newly added DOM element
            setTimeout(() => card.classList.add('active'), 50);
        }
        
        currentProjectIndex = endIndex;

        if (currentProjectIndex >= projectsData.length) {
            loadMoreBtn.classList.add('hidden');
        } else {
            loadMoreBtn.classList.remove('hidden');
        }
    }

    loadMoreBtn.addEventListener('click', renderProjects);


    // ==========================================================================
    // 3. SCROLL ANIMATIONS & INTERSECTION OBSERVER
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-zoom');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Trigger Skill bars when experience section is hit
                if (entry.target.classList.contains('exp-card')) {
                    const bar = entry.target.querySelector('.skill-fill');
                    if(bar) bar.style.width = bar.getAttribute('style').match(/width:\s*(\d+%)/)[1];
                }

                // Trigger Stat Counters
                if (entry.target.classList.contains('glass-panel') && entry.target.querySelector('.counter')) {
                    runCounters(entry.target);
                }

                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: "0px 0px -100px 0px", threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    function triggerInitialReveals() {
        // Render initial projects
        if(currentProjectIndex === 0) renderProjects();

        // Immediately trigger hero elements
        document.querySelectorAll('#hero .reveal-up').forEach(el => {
            setTimeout(() => el.classList.add('active'), 300);
        });
    }

    // Number Counter Animation
    function runCounters(container) {
        const counters = container.querySelectorAll('.counter');
        const speed = 200; 

        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    requestAnimationFrame(updateCount);
                } else {
                    counter.innerText = target + (target > 1000 ? '+' : '');
                }
            };
            updateCount();
        });
    }


    // ==========================================================================
    // 4. ANIMATED NEURAL BACKGROUND (CANVAS)
    // ==========================================================================
    const canvas = document.getElementById('neural-canvas');
    const ctx = canvas.getContext('2d');
    let particlesArray = [];

    function initCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    }

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            // Bounce
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        let numParticles = (canvas.width * canvas.height) / 15000; // Density
        for (let i = 0; i < numParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        if(portfolioApp.classList.contains('hidden')) {
            requestAnimationFrame(animateParticles);
            return;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
            
            // Connect neural lines
            for (let j = i; j < particlesArray.length; j++) {
                const dx = particlesArray[i].x - particlesArray[j].x;
                const dy = particlesArray[i].y - particlesArray[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 - distance/1200})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', () => {
        if(!portfolioApp.classList.contains('hidden')) {
            initCanvas();
        }
    });

    // Start Loops
    initCanvas();
    animateParticles();

    // Set Copyright Year dynamically
    document.getElementById('year').innerText = new Date().getFullYear();
});