// --- Mouse Glow Effect (No Lag) ---
const mouseGlow = document.getElementById("mouse-glow");
let isGlowActive = false;

if (mouseGlow) {
    window.addEventListener("mousemove", (e) => {
        // Direct follow for exact precision without jitter
        mouseGlow.style.transform = `translate(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%))`;
        
        if (!isGlowActive) {
            mouseGlow.classList.add("active");
            isGlowActive = true;
        }
    });

    window.addEventListener("mouseout", (e) => {
        if (!e.relatedTarget && !e.toElement) {
            mouseGlow.classList.remove("active");
            isGlowActive = false;
        }
    });
}

// --- Particles Background Logic ---
const canvas = document.getElementById("particles-bg");
const ctx = canvas ? canvas.getContext("2d") : null;

if(canvas && ctx) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray = [];

    window.addEventListener("resize", () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.color = Math.random() > 0.5 ? '#38bdf8' : '#c084fc';
            this.alpha = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Bounce off edges
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.alpha;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1.0;
        }
    }

    function initParticles() {
        particlesArray = [];
        const numberOfParticles = (canvas.width * canvas.height) / 10000;
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        connectParticles();
        requestAnimationFrame(animateParticles);
    }

    function connectParticles() {
        let opacityValue = 1;
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
                            ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                if (distance < 15000) {
                    opacityValue = 1 - (distance / 15000);
                    ctx.strokeStyle = `rgba(255, 255, 255, ${opacityValue * 0.15})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    initParticles();
    animateParticles();
}

// --- Typing Effect logic for Index page ---
const typedTextElement = document.getElementById("typed-text");
if(typedTextElement) {
    const roles = ["Aspiring Data Scientist", "Software Developer", "Problem Solver"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        if(!typedTextElement) return;
        
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            charIndex--;
            typedTextElement.textContent = currentRole.substring(0, charIndex);
        } else {
            charIndex++;
            typedTextElement.textContent = currentRole.substring(0, charIndex);
        }
        
        let typeSpeed = isDeleting ? 30 : 100;
        
        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500;
        }
        
        setTimeout(typeEffect, typeSpeed);
    }
    setTimeout(typeEffect, 1000);
}

// --- Navbar Active State Highlight ---
document.addEventListener("DOMContentLoaded", () => {
    // Determine active page
    let currentPage = window.location.pathname.split("/").pop();
    if (currentPage === "") currentPage = "index.html"; // default

    document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            // Apply Active State styles
            link.classList.add('text-white', 'text-neonBlue');
            link.classList.remove('text-slate-300');
            
            // Permanent underline for desktop
            const span = link.querySelector('span');
            if(span) span.classList.add('w-full');
            
            // For mobile
            if(link.classList.contains('mobile-nav-item')) {
                link.classList.add('bg-white/10');
            }
        }
    });
    
});

// --- Mobile Menu Toggle ---
const mobileBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

if(mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
    });
}

// --- Smooth Page Transitions ---
document.querySelectorAll('a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        // Only target internal links that aren't # hashes or blank targets
        const href = this.getAttribute('href');
        if(href && !href.startsWith('#') && !href.startsWith('mailto:') && this.target !== '_blank') {
            e.preventDefault();
            document.body.classList.add('fade-out');
            setTimeout(() => {
                window.location.href = href;
            }, 400); // Wait 400ms for CSS fade out to complete
        }
    });
});

// --- Scroll Reveal Animations ---
const checkReveal = () => {
    const revealElements = document.querySelectorAll(".reveal-left, .reveal-right, .reveal-up");
    const windowHeight = window.innerHeight;
    const revealPoint = 100;
    
    revealElements.forEach((el) => {
        const revealTop = el.getBoundingClientRect().top;
        if (revealTop < windowHeight - revealPoint) {
            el.classList.add("active");
        }
    });
};

// Trigger reveals on load
setTimeout(checkReveal, 100);
window.addEventListener("scroll", checkReveal);

// --- Contact Form Submission ---
const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Show success alert
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = 'Message Sent! <i class="fas fa-check ml-2"></i>';
        
        // Reset form
        contactForm.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            btn.innerHTML = originalText;
        }, 3000);
    });
}
