// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursorFollower.style.left = e.clientX + 'px';
    cursorFollower.style.top = e.clientY + 'px';
});

// Cursor hover effects
const hoverElements = document.querySelectorAll('a, button, .video-section');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(1.5)';
        cursorFollower.style.transform = 'scale(0.5)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursorFollower.style.transform = 'scale(1)';
    });
});

// Animated counter for stats
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        element.textContent = Math.floor(start);
        
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        }
    }, 16);
};

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.dataset.target);
                animateCounter(stat, target);
            });
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe hero stats
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    observer.observe(heroStats);
}

// Card hover effects
const disasterCards = document.querySelectorAll('.disaster-card');
disasterCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-20px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Parallax effect for floating shapes
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.floating-shape');
    
    shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.1);
        shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.8)';
        header.style.boxShadow = 'none';
    }
});

// Video container shift down to content position and stretch animation
let lastScrollY = 0;
let ticking = false;

function updateVideoShiftToContent() {
    const videoSections = document.querySelectorAll('.video-section');
    const scrollY = window.scrollY;
    
    videoSections.forEach(videoSection => {
        const rect = videoSection.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInViewport) {
            // Find the corresponding content section
            const section = videoSection.closest('.earthquake-section, .flood-section, .volcano-section');
            const contentRight = section.querySelector('.content-right');
            const contentRect = contentRight.getBoundingClientRect();
            
            // Calculate scroll progress within the viewport
            const scrollProgress = Math.max(0, Math.min(1, 
                (window.innerHeight - rect.top) / (window.innerHeight + rect.height)
            ));
            
            // Phase 1: Shift down to align with content (first 50% of scroll progress)
            const shiftPhase = Math.min(scrollProgress / 0.5, 1);
            
            // Calculate the distance to move down to align with content
            const contentBottom = contentRect.bottom;
            const videoTop = rect.top;
            const shiftDistance = Math.max(0, contentBottom - videoTop + 50); // 50px gap
            
            const translateY = shiftPhase * shiftDistance;
            
            // Phase 2: Stretch (remaining 50% of scroll progress)
            const stretchPhase = Math.max(0, (scrollProgress - 0.5) / 0.5);
            const scaleY = 1 + (stretchPhase * 0.2); // Scale up to 1.2x height
            const scaleX = 1 + (stretchPhase * 0.15); // Scale up to 1.15x width
            
            // Apply combined transformation
            videoSection.style.transform = `translateY(${translateY}px) scaleY(${scaleY}) scaleX(${scaleX})`;
            
            // Add class for additional effects during stretch phase
            if (scrollProgress > 0.5) {
                videoSection.classList.add('scroll-stretch');
            } else {
                videoSection.classList.remove('scroll-stretch');
            }
            
            // Add class for shift phase
            if (scrollProgress > 0.1 && scrollProgress <= 0.5) {
                videoSection.classList.add('scroll-shift');
            } else {
                videoSection.classList.remove('scroll-shift');
            }
        } else {
            // Reset when out of viewport
            videoSection.style.transform = 'translateY(0) scaleY(1) scaleX(1)';
            videoSection.classList.remove('scroll-stretch', 'scroll-shift');
        }
    });
    
    lastScrollY = scrollY;
    ticking = false;
}

function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateVideoShiftToContent);
        ticking = true;
    }
}

window.addEventListener('scroll', requestTick);

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Smooth reveal animations
const revealElements = document.querySelectorAll('.video-section, .main-heading, .content-layout, .middle-line');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    revealObserver.observe(el);
});
