// 1. Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

// Only run custom cursor logic if device supports hover
if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Dot follows directly
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Outline follows with a slight delay
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Add hover effect to interactive elements
    const interactives = document.querySelectorAll('a, button, input, textarea, .magnetic');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.width = '60px';
            cursorOutline.style.height = '60px';
            cursorOutline.style.backgroundColor = 'rgba(56, 189, 248, 0.1)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.width = '40px';
            cursorOutline.style.height = '40px';
            cursorOutline.style.backgroundColor = 'transparent';
        });
    });

    // 3. Magnetic Effect for Buttons & Icons
    const magnetics = document.querySelectorAll('.magnetic');
    magnetics.forEach(btn => {
        btn.addEventListener('mousemove', function(e) {
            const position = btn.getBoundingClientRect();
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;
            
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        btn.addEventListener('mouseout', function() {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });
}

// 2. Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 4. GSAP Scroll Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Section Animations
const heroTl = gsap.timeline();
heroTl.from(".greeting", {y: 20, opacity: 0, duration: 0.5, delay: 0.2})
      .from(".name", {y: 20, opacity: 0, duration: 0.5}, "-=0.3")
      .from(".role", {y: 20, opacity: 0, duration: 0.5}, "-=0.3")
      .from(".bio", {y: 20, opacity: 0, duration: 0.5}, "-=0.3")
      .from(".social-links", {y: 20, opacity: 0, duration: 0.5}, "-=0.3")
      .from(".cta-btn", {y: 20, opacity: 0, duration: 0.5}, "-=0.3")
      .from(".hero-image-wrapper", {x: 50, opacity: 0, duration: 0.8}, "-=0.5");

// Fade Up Elements on Scroll (excluding project-card)
const fadeUpElements = gsap.utils.toArray('.section-header, .about-card, .skill-category, .contact-wrapper');
fadeUpElements.forEach(elem => {
    gsap.from(elem, {
        scrollTrigger: {
            trigger: elem,
            start: "top 85%", 
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    });
});

// Staggered Animation for Project Cards
gsap.from(".project-card", {
    scrollTrigger: {
        trigger: ".project-grid",
        start: "top 80%",
        toggleActions: "play none none reverse"
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out"
});

// 5. Form Submission Mock
const contactForm = document.querySelector('.contact-form');
const successMsg = document.querySelector('.success-message');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Simulate sending
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = "Sending...";
        
        setTimeout(() => {
            submitBtn.textContent = originalText;
            successMsg.style.display = 'block';
            contactForm.reset();
            
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 5000);
        }, 1500);
    });
}
