// Set current year automatically
document.addEventListener('DOMContentLoaded', () => {
    const currentYear = new Date().getFullYear();
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = currentYear;
    }
    
    // Scroll to top functionality
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top when clicked
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// Tech Theme System
const techThemes = {
    cyber: {
        primary: '#00D4FF',
        secondary: '#7C3AED',
        accent: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        success: '#10B981',
        name: 'Cyber Blue'
    },
    matrix: {
        primary: '#00FF41',
        secondary: '#00CC33',
        accent: '#00FF00',
        warning: '#FFB000',
        danger: '#FF0040',
        success: '#00FF41',
        name: 'Matrix Green'
    },
    neon: {
        primary: '#FF00FF',
        secondary: '#CC00CC',
        accent: '#FF0080',
        warning: '#FFD700',
        danger: '#FF0000',
        success: '#00FF00',
        name: 'Neon Purple'
    },
    retro: {
        primary: '#FFB000',
        secondary: '#FF8C00',
        accent: '#FFD700',
        warning: '#FF6347',
        danger: '#8B0000',
        success: '#32CD32',
        name: 'Retro Amber'
    }
};

// Terminal Typewriter Effect
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize Terminal
function initTerminal() {
    const terminalCommands = document.querySelectorAll('.terminal-command');
    const terminalOutputs = document.querySelectorAll('.terminal-output');
    
    // Add typewriter effect to commands
    terminalCommands.forEach((cmd, index) => {
        const originalText = cmd.textContent;
        cmd.textContent = '';
        setTimeout(() => {
            typeWriter(cmd, originalText, 80);
        }, index * 800);
    });
    
    // Add typewriter effect to outputs
    terminalOutputs.forEach((output, index) => {
        const originalText = output.textContent;
        output.textContent = '';
        setTimeout(() => {
            typeWriter(output, originalText, 60);
        }, (index * 800) + 400);
    });
}

// Tech Particles
function createTechParticles() {
    const particlesContainer = document.getElementById('techParticles');
    if (!particlesContainer) return;
    
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'tech-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Tech Controls
function initTechControls() {
    const terminalToggle = document.getElementById('terminalToggle');
    const gridToggle = document.getElementById('gridToggle');
    const minimalToggle = document.getElementById('minimalToggle');
    const terminalIntro = document.getElementById('terminalIntro');
    const gridBg = document.querySelector('.grid-bg');
    const particles = document.getElementById('techParticles');
    
    if (terminalToggle) {
        terminalToggle.addEventListener('click', () => {
            setActiveTechToggle(terminalToggle);
            if (terminalIntro) terminalIntro.style.display = 'block';
            if (gridBg) gridBg.style.display = 'block';
            if (particles) particles.style.display = 'block';
            document.body.classList.remove('grid-mode', 'minimal-mode');
            document.body.classList.add('terminal-mode');
        });
    }
    
    if (gridToggle) {
        gridToggle.addEventListener('click', () => {
            setActiveTechToggle(gridToggle);
            if (terminalIntro) terminalIntro.style.display = 'none';
            if (gridBg) gridBg.style.display = 'block';
            if (particles) particles.style.display = 'block';
            document.body.classList.remove('terminal-mode', 'minimal-mode');
            document.body.classList.add('grid-mode');
        });
    }
    
    if (minimalToggle) {
        minimalToggle.addEventListener('click', () => {
            setActiveTechToggle(minimalToggle);
            if (terminalIntro) terminalIntro.style.display = 'none';
            if (gridBg) gridBg.style.display = 'none';
            if (particles) particles.style.display = 'none';
            document.body.classList.remove('terminal-mode', 'grid-mode');
            document.body.classList.add('minimal-mode');
        });
    }
}

function setActiveTechToggle(activeToggle) {
    document.querySelectorAll('.tech-toggle').forEach(toggle => {
        toggle.classList.remove('active');
    });
    activeToggle.classList.add('active');
}

// Tech Customization Panel
function initTechCustomization() {
    const panel = document.getElementById('customizationPanel');
    const panelToggle = document.getElementById('panelToggle');
    const panelOpenBtn = document.getElementById('panelOpenBtn');
    const techTheme = document.getElementById('techTheme');
    const gridSpeed = document.getElementById('gridSpeed');
    const particleCount = document.getElementById('particleCount');
    const techPrimaryColor = document.getElementById('techPrimaryColor');
    const techSecondaryColor = document.getElementById('techSecondaryColor');
    const resetBtn = document.getElementById('resetTech');
    
    // Panel toggle
    if (panelOpenBtn) {
        panelOpenBtn.addEventListener('click', () => {
            panel.classList.add('open');
            panelOpenBtn.classList.add('hidden');
        });
    }
    
    if (panelToggle) {
        panelToggle.addEventListener('click', () => {
            panel.classList.remove('open');
            panelOpenBtn.classList.remove('hidden');
        });
    }
    
    // Theme selection
    if (techTheme) {
        techTheme.addEventListener('change', (e) => {
            const theme = techThemes[e.target.value];
            applyTechTheme(theme);
            localStorage.setItem('tech-theme', e.target.value);
        });
    }
    
    // Grid speed
    if (gridSpeed) {
        gridSpeed.addEventListener('input', (e) => {
            const speed = e.target.value;
            document.documentElement.style.setProperty('--grid-animation', speed + 's');
            e.target.nextElementSibling.textContent = speed + 's';
            localStorage.setItem('grid-speed', speed);
        });
    }
    
    // Particle count
    if (particleCount) {
        particleCount.addEventListener('input', (e) => {
            const count = e.target.value;
            e.target.nextElementSibling.textContent = count;
            updateParticleCount(count);
            localStorage.setItem('particle-count', count);
        });
    }
    
    // Color customization
    if (techPrimaryColor) {
        techPrimaryColor.addEventListener('input', (e) => {
            document.documentElement.style.setProperty('--tech-primary', e.target.value);
            localStorage.setItem('tech-primary-color', e.target.value);
        });
    }
    
    if (techSecondaryColor) {
        techSecondaryColor.addEventListener('input', (e) => {
            document.documentElement.style.setProperty('--tech-secondary', e.target.value);
            localStorage.setItem('tech-secondary-color', e.target.value);
        });
    }
    
    // Reset functionality
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            // Reset to default theme
            applyTechTheme(techThemes.cyber);
            techTheme.value = 'cyber';
            
            // Reset grid speed
            gridSpeed.value = 20;
            gridSpeed.nextElementSibling.textContent = '20s';
            document.documentElement.style.setProperty('--grid-animation', '20s');
            
            // Reset particle count
            particleCount.value = 20;
            particleCount.nextElementSibling.textContent = '20';
            updateParticleCount(20);
            
            // Reset colors
            document.documentElement.style.setProperty('--tech-primary', '#00D4FF');
            document.documentElement.style.setProperty('--tech-secondary', '#7C3AED');
            techPrimaryColor.value = '#00D4FF';
            techSecondaryColor.value = '#7C3AED';
            
            // Clear localStorage
            localStorage.removeItem('tech-theme');
            localStorage.removeItem('grid-speed');
            localStorage.removeItem('particle-count');
            localStorage.removeItem('tech-primary-color');
            localStorage.removeItem('tech-secondary-color');
        });
    }
    
    // Load saved settings
    loadTechSettings();
}

function applyTechTheme(theme) {
    document.documentElement.style.setProperty('--tech-primary', theme.primary);
    document.documentElement.style.setProperty('--tech-secondary', theme.secondary);
    document.documentElement.style.setProperty('--tech-accent', theme.accent);
    document.documentElement.style.setProperty('--tech-warning', theme.warning);
    document.documentElement.style.setProperty('--tech-danger', theme.danger);
    document.documentElement.style.setProperty('--tech-success', theme.success);
    
    // Update color pickers
    const techPrimaryColor = document.getElementById('techPrimaryColor');
    const techSecondaryColor = document.getElementById('techSecondaryColor');
    if (techPrimaryColor) techPrimaryColor.value = theme.primary;
    if (techSecondaryColor) techSecondaryColor.value = theme.secondary;
}

function updateParticleCount(count) {
    const particlesContainer = document.getElementById('techParticles');
    if (!particlesContainer) return;
    
    // Clear existing particles
    particlesContainer.innerHTML = '';
    
    // Add new particles
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'tech-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

function loadTechSettings() {
    // Load saved theme
    const savedTheme = localStorage.getItem('tech-theme');
    if (savedTheme && techThemes[savedTheme]) {
        const theme = techThemes[savedTheme];
        applyTechTheme(theme);
        const techTheme = document.getElementById('techTheme');
        if (techTheme) techTheme.value = savedTheme;
    }
    
    // Load saved grid speed
    const savedGridSpeed = localStorage.getItem('grid-speed');
    if (savedGridSpeed) {
        document.documentElement.style.setProperty('--grid-animation', savedGridSpeed + 's');
        const gridSpeed = document.getElementById('gridSpeed');
        if (gridSpeed) {
            gridSpeed.value = savedGridSpeed;
            gridSpeed.nextElementSibling.textContent = savedGridSpeed + 's';
        }
    }
    
    // Load saved particle count
    const savedParticleCount = localStorage.getItem('particle-count');
    if (savedParticleCount) {
        updateParticleCount(savedParticleCount);
        const particleCount = document.getElementById('particleCount');
        if (particleCount) {
            particleCount.value = savedParticleCount;
            particleCount.nextElementSibling.textContent = savedParticleCount;
        }
    }
    
    // Load saved colors
    const savedPrimaryColor = localStorage.getItem('tech-primary-color');
    if (savedPrimaryColor) {
        document.documentElement.style.setProperty('--tech-primary', savedPrimaryColor);
        const techPrimaryColor = document.getElementById('techPrimaryColor');
        if (techPrimaryColor) techPrimaryColor.value = savedPrimaryColor;
    }
    
    const savedSecondaryColor = localStorage.getItem('tech-secondary-color');
    if (savedSecondaryColor) {
        document.documentElement.style.setProperty('--tech-secondary', savedSecondaryColor);
        const techSecondaryColor = document.getElementById('techSecondaryColor');
        if (techSecondaryColor) techSecondaryColor.value = savedSecondaryColor;
    }
}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Animate skill bars
const skillsSection = document.querySelector('#skills');
if (skillsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll('.skill-fill');
                bars.forEach(bar => {
                    const level = bar.getAttribute('data-level');
                    let width = 0;
                    switch(level) {
                        case 'Beginner': width = 25; break;
                        case 'Intermediate': width = 50; break;
                        case 'Advanced': width = 75; break;
                        case 'Expert': width = 100; break;
                    }
                    setTimeout(() => { bar.style.width = width + '%'; }, 100);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    observer.observe(skillsSection);
}

// Fade in animations
const fadeElements = document.querySelectorAll('.section, .skill-card, .project-card, .timeline-item, .edu-card');
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    fadeObserver.observe(el);
});

// Active nav link
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('.section');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.color = 'var(--text-muted)';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = 'var(--primary-color)';
        }
    });
});
