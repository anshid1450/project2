import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const supportsFinePointer = window.matchMedia
    ? window.matchMedia('(pointer: fine)').matches
    : true;

// Initialize Lenis for Smooth Scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Navbar Scroll Effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Custom Cursor Animation
const initCustomCursor = () => {
    if (!supportsFinePointer) return;
    const cursor = document.createElement('div');
    const follower = document.createElement('div');
    cursor.className = 'cursor';
    follower.className = 'cursor-follower';
    document.body.appendChild(cursor);
    document.body.appendChild(follower);

    const glow = document.getElementById('ambient-glow');

    window.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1
        });
        gsap.to(follower, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3
        });
        if (glow) {
            gsap.to(glow, {
                x: e.clientX - 300,
                y: e.clientY - 300,
                duration: 0.8
            });
        }
    });

    // Add pointer class to links
    const links = document.querySelectorAll('a, button, .service-card');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2.5)';
            follower.style.opacity = '0';
        });
        link.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            follower.style.opacity = '1';
        });
    });
};

// Enhanced Three.js Network Animation - Optimized & Professional
const initThreeHero = () => {
    const container = document.getElementById('canvas-container');
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Particle Logic - Reduced count slightly for cleaner look
    const particles = [];
    const count = window.innerWidth < 768 ? 60 : 100; // Responsive count
    const geometry = new THREE.SphereGeometry(0.05, 8, 8);
    const material = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.8 });

    for (let i = 0; i < count; i++) {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(
            (Math.random() - 0.5) * 14,
            (Math.random() - 0.5) * 14,
            (Math.random() - 0.5) * 14
        );
        // Slower, more stable movement
        mesh.velocity = new THREE.Vector3(
            (Math.random() - 0.5) * 0.005,
            (Math.random() - 0.5) * 0.005,
            (Math.random() - 0.5) * 0.005
        );
        scene.add(mesh);
        particles.push(mesh);
    }

    // Dynamic Connections
    let linesMesh;
    const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.15
    });

    camera.position.z = 5;

    let mouseX = 0, mouseY = 0;
    // Debounced or throttled listeners are better, but simple is ok here with damping
    window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX - window.innerWidth / 2) / 300; // Reduced sensitivity
        mouseY = (e.clientY - window.innerHeight / 2) / 300;
    });

    const animate = () => {
        requestAnimationFrame(animate);

        // Update Particles
        particles.forEach(p => {
            p.position.add(p.velocity);

            // Soft boundaries
            if (p.position.x > 7 || p.position.x < -7) p.velocity.x *= -1;
            if (p.position.y > 7 || p.position.y < -7) p.velocity.y *= -1;
            if (p.position.z > 7 || p.position.z < -7) p.velocity.z *= -1;
        });

        // Rebuild Lines
        if (linesMesh) {
            scene.remove(linesMesh);
            linesMesh.geometry.dispose();
        }

        const positions = [];
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dist = particles[i].position.distanceTo(particles[j].position);
                if (dist < 2.5) {
                    positions.push(particles[i].position.x, particles[i].position.y, particles[i].position.z);
                    positions.push(particles[j].position.x, particles[j].position.y, particles[j].position.z);
                }
            }
        }
        const lineGeometry = new THREE.BufferGeometry();
        lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
        scene.add(linesMesh);

        // Smooth Camera Movement
        camera.position.x += (mouseX - camera.position.x) * 0.03;
        camera.position.y += (-mouseY - camera.position.y) * 0.03;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    };

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
};

// GSAP Scroll Animations - Refined & Subtle
const initAnimations = () => {
    // Reveal elements with a soft fade-up
    gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(el,
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: 'top 90%', // Trigger earlier for smoother feel
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Staggered reveals for cards
    ScrollTrigger.batch(".service-card, .process-step, .glass-premium", {
        start: "top 85%",
        onEnter: batch => gsap.to(batch, {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            overwrite: true,
            duration: 1,
            ease: "power3.out"
        }),
    });

    // Set initial state for batch items to avoid FOUC
    gsap.set(".service-card, .process-step, .glass-premium", { opacity: 0, y: 30 });

    // Hero Content Animation - Cinematic Sequence
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    heroTl.to('.hero-tagline', {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.2
    })
        .to('.hero-title', {
            y: 0,
            opacity: 1,
            duration: 1.2,
        }, '-=0.6')
        .to('.hero-desc', {
            y: 0,
            opacity: 1,
            duration: 1
        }, '-=0.8')
        .to('.hero-btns', {
            y: 0,
            opacity: 1,
            duration: 1
        }, '-=0.8');

    // Stats Counter
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = +stat.getAttribute('data-target');
        gsap.to(stat, {
            innerText: target,
            duration: 2.5,
            ease: "power2.out",
            snap: { innerText: 1 },
            scrollTrigger: {
                trigger: stat,
                start: 'top 90%',
            }
        });
    });
};

// Mobile Menu Toggle with GSAP Animation
const initMobileMenu = () => {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('nav');
    const navLinks = document.querySelectorAll('nav ul li a');

    if (!toggle || !nav) return;

    const menuTl = gsap.timeline({ paused: true });

    menuTl.to(nav, {
        duration: 0.6,
        ease: "power4.inOut",
        x: 0, // Using transform instead of opacity/right
    })
        .from(navLinks, {
            y: 20,
            opacity: 0,
            stagger: 0.1,
            duration: 0.4,
            ease: "power2.out"
        }, "-=0.2");

    toggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        toggle.classList.toggle('open');

        if (nav.classList.contains('active')) {
            menuTl.play();
            document.body.style.overflow = 'hidden';
        } else {
            menuTl.reverse();
            document.body.style.overflow = 'auto';
        }
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            toggle.classList.remove('open');
            menuTl.reverse();
            document.body.style.overflow = 'auto';
        });
    });
};

// Magnetic Buttons Effect - Subtler
const initMagneticButtons = () => {
    if (!supportsFinePointer) return;
    const buttons = document.querySelectorAll('.btn, .logo, .social-icon'); // Added social icons

    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Optional: Button shimmer effect tracking
            if (btn.classList.contains('btn')) {
                const relativeX = e.clientX - rect.left;
                const relativeY = e.clientY - rect.top;
                const percentX = (relativeX / rect.width) * 100;
                const percentY = (relativeY / rect.height) * 100;
                // Only if CSS supports it (we added it)
                // btn.style.setProperty('--x', `${percentX}%`); 
                // btn.style.setProperty('--y', `${percentY}%`);
            }

            gsap.to(btn, {
                x: x * 0.2, // Reduced strength
                y: y * 0.2,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.6,
                ease: "elastic.out(1, 0.4)"
            });
        });
    });
};

// Initialize All
document.addEventListener('DOMContentLoaded', () => {
    initThreeHero();
    initAnimations();
    initServiceEffects();
    initMobileMenu();
    initCustomCursor();
    initMagneticButtons();

    // Refresh ScrollTrigger after load
    window.addEventListener('load', () => ScrollTrigger.refresh());
});
