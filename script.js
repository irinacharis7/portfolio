
/* =====================================================
   1. DARK / LIGHT MODE
===================================================== */

const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    body.classList.add("dark-mode");
}

if (themeToggle) {
    themeToggle.textContent = body.classList.contains("dark-mode") ? "☀" : "☾";

    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark-mode");

        const isDarkMode = body.classList.contains("dark-mode");

        themeToggle.textContent = isDarkMode ? "☀" : "☾";
        localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    });
}


/* =====================================================
   2. MOBILE NAVIGATION
===================================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


/* =====================================================
   3. SMOOTH SCROLLING
===================================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


/* =====================================================
   4. ACTIVE NAVIGATION LINK
===================================================== */

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop - 180 &&
            window.scrollY < sectionTop + sectionHeight - 100
        ) {
            currentSection = section.id;
        }
    });

    navigationLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveNavigation, { passive: true });
updateActiveNavigation();


/* =====================================================
   5. DYNAMIC COPYRIGHT YEAR
===================================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =====================================================
   6. SCROLL TO TOP BUTTON
===================================================== */

const topButton = document.getElementById("top-button");

if (topButton) {
    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* =====================================================
   7. SCROLL PROGRESS INDICATOR
===================================================== */

const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.appendChild(progressBar);

function updateScrollProgress() {
    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollableHeight > 0
        ? (window.scrollY / scrollableHeight) * 100
        : 0;

    progressBar.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();


/* =====================================================
   8. GSAP ANIMATIONS
===================================================== */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (window.gsap && window.ScrollTrigger) {

    gsap.registerPlugin(ScrollTrigger);

    if (!prefersReducedMotion) {

        /* ---------------------------------------------
           A. NAVBAR
        --------------------------------------------- */

        gsap.from("header nav", {
            y: -45,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });


        /* ---------------------------------------------
           B. HERO SECTION
        --------------------------------------------- */

        const heroTimeline = gsap.timeline({
            defaults: { ease: "power3.out" }
        });

        heroTimeline
            .from(".hero-text h1", {
                y: 55,
                opacity: 0,
                duration: 0.9
            })
            .from(".hero-text h2", {
                y: 30,
                opacity: 0,
                duration: 0.7
            }, "-=0.45")
            .from(".student-stat", {
                y: 25,
                opacity: 0,
                stagger: 0.12,
                duration: 0.6
            }, "-=0.25")
            .from(".hero-text p", {
                y: 25,
                opacity: 0,
                duration: 0.7
            }, "-=0.2")
            .from(".hero-buttons .btn", {
                y: 20,
                opacity: 0,
                stagger: 0.15,
                duration: 0.6
            }, "-=0.25")
            .from(".profile-container", {
                scale: 0.85,
                opacity: 0,
                duration: 0.9,
                ease: "back.out(1.4)"
            }, "-=0.8");


        /* ---------------------------------------------
           C. ABOUT SECTION
        --------------------------------------------- */

        gsap.from(".about-text", {
            scrollTrigger: {
                trigger: ".about",
                start: "top 75%",
                once: true
            },
            x: -45,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out"
        });

        gsap.from(".about-info div", {
            scrollTrigger: {
                trigger: ".about-info",
                start: "top 80%",
                once: true
            },
            y: 30,
            opacity: 0,
            stagger: 0.15,
            duration: 0.65
        });


        /* ---------------------------------------------
           D. SKILLS
        --------------------------------------------- */

        gsap.from(".skill-category", {
            scrollTrigger: {
                trigger: ".skills-container",
                start: "top 80%",
                once: true
            },
            y: 30,
            opacity: 0,
            stagger: 0.12,
            duration: 0.65
        });

        gsap.from(".skill", {
            scrollTrigger: {
                trigger: ".skills-container",
                start: "top 80%",
                once: true
            },
            y: 20,
            opacity: 0,
            stagger: 0.045,
            duration: 0.5
        });


        /* ---------------------------------------------
           E. PROJECTS
        --------------------------------------------- */

        gsap.utils.toArray(".project-category").forEach(category => {
            const cards = category.querySelectorAll(".project-card");

            gsap.from(cards, {
                scrollTrigger: {
                    trigger: category,
                    start: "top 75%",
                    once: true
                },
                y: 45,
                opacity: 0,
                stagger: 0.13,
                duration: 0.75,
                ease: "power3.out"
            });
        });


        /* ---------------------------------------------
           F. ACHIEVEMENTS
        --------------------------------------------- */

        gsap.from("#achievements .timeline-item", {
            scrollTrigger: {
                trigger: "#achievements .timeline",
                start: "top 80%",
                once: true
            },
            x: -40,
            opacity: 0,
            stagger: 0.2,
            duration: 0.75,
            ease: "power2.out"
        });


        /* ---------------------------------------------
           G. CERTIFICATIONS
        --------------------------------------------- */

        gsap.from(".cert-card", {
            scrollTrigger: {
                trigger: ".certifications-grid",
                start: "top 80%",
                once: true
            },
            y: 40,
            opacity: 0,
            stagger: 0.12,
            duration: 0.65
        });


        /* ---------------------------------------------
           H. ACTIVITIES
        --------------------------------------------- */

        gsap.utils.toArray(
            "#leadership .activity-card, " +
            "#volunteering .activity-card, " +
            "#hackathons .activity-card"
        ).forEach(card => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    once: true
                },
                y: 35,
                opacity: 0,
                duration: 0.65,
                ease: "power2.out"
            });
        });


        /* ---------------------------------------------
           I. CONTACT
        --------------------------------------------- */

        gsap.from(".contact-heading", {
            scrollTrigger: {
                trigger: "#contact",
                start: "top 80%",
                once: true
            },
            y: 30,
            opacity: 0,
            duration: 0.7
        });

        gsap.from(".contact-content", {
            scrollTrigger: {
                trigger: ".contact-content",
                start: "top 85%",
                once: true
            },
            y: 30,
            opacity: 0,
            duration: 0.7
        });


        /* ---------------------------------------------
           J. TOP BUTTON
        --------------------------------------------- */

        if (topButton) {
            gsap.from(topButton, {
                scrollTrigger: {
                    trigger: "#contact",
                    start: "top 80%",
                    once: true
                },
                scale: 0.7,
                opacity: 0,
                duration: 0.55
            });
        }


        /* ---------------------------------------------
           K. FLOATING BACKGROUND CIRCLES
        --------------------------------------------- */

        [
            { selector: ".circle1", x: 30, y: -25, duration: 7 },
            { selector: ".circle2", x: -25, y: 30, duration: 9 },
            { selector: ".circle3", x: 20, y: 20, duration: 8 }
        ].forEach(circle => {
            if (document.querySelector(circle.selector)) {
                gsap.to(circle.selector, {
                    x: circle.x,
                    y: circle.y,
                    duration: circle.duration,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut"
                });
            }
        });


        /* ---------------------------------------------
           L. FLOATING PARTICLES
        --------------------------------------------- */

        gsap.utils.toArray(".particle").forEach((particle, index) => {
            gsap.to(particle, {
                y: -20 - (index * 3),
                x: index % 2 === 0 ? 12 : -12,
                duration: 3 + (index * 0.35),
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: index * 0.15
            });
        });


        /* ---------------------------------------------
           M. SECTION HEADING REVEAL
        --------------------------------------------- */

        gsap.utils.toArray("section h2").forEach(heading => {
            gsap.from(heading, {
                scrollTrigger: {
                    trigger: heading,
                    start: "top 88%",
                    once: true
                },
                y: 22,
                opacity: 0,
                duration: 0.65,
                ease: "power2.out"
            });
        });


        /* ---------------------------------------------
           N. HERO IMAGE FLOAT
        --------------------------------------------- */

        const profileContainer = document.querySelector(".profile-container");

        if (profileContainer) {
            gsap.to(profileContainer, {
                y: -8,
                duration: 2.8,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }

    }

    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

    console.log("GSAP animations loaded successfully!");

} else {
    console.warn("GSAP or ScrollTrigger was not loaded. Check your script tags.");
}




/* =====================================================
   9. INTERACTIVE CARD SPOTLIGHT + 3D TILT
===================================================== */

const interactiveCards = document.querySelectorAll(
    ".project-card, .cert-card, .activity-card, " +
    "#achievements .timeline-item"
);

const canUsePointerEffects =
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (canUsePointerEffects && !prefersReducedMotion) {

    interactiveCards.forEach(card => {

        card.addEventListener("pointermove", event => {
            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateY = ((x - centerX) / centerX) * 4;
            const rotateX = ((centerY - y) / centerY) * 4;

            card.style.setProperty("--spot-x", `${x}px`);
            card.style.setProperty("--spot-y", `${y}px`);

            if (window.gsap) {
                gsap.to(card, {
                    rotationX: rotateX,
                    rotationY: rotateY,
                    transformPerspective: 900,
                    scale: 1.015,
                    duration: 0.25,
                    ease: "power2.out",
                    overwrite: "auto"
                });
            }
        });

        card.addEventListener("pointerleave", () => {
            card.style.setProperty("--spot-x", "50%");
            card.style.setProperty("--spot-y", "50%");

            if (window.gsap) {
                gsap.to(card, {
                    rotationX: 0,
                    rotationY: 0,
                    scale: 1,
                    duration: 0.45,
                    ease: "power2.out",
                    overwrite: "auto"
                });
            }
        });

    });

}


/* =====================================================
   10. REFRESH SCROLL TRIGGER
===================================================== */

if (window.gsap && window.ScrollTrigger) {
    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });
}


/* =====================================================
   END OF SCRIPT
===================================================== */
