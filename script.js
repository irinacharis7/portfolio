/* =========================================
   PORTFOLIO JAVASCRIPT
   ========================================= */


/* =========================================
   DARK / LIGHT MODE
   ========================================= */

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {

    // Check saved theme
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀";
    } else {
        themeToggle.textContent = "☾";
    }

    // Toggle theme
    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            themeToggle.textContent = "☀";

            localStorage.setItem("theme", "dark");

        } else {

            themeToggle.textContent = "☾";

            localStorage.setItem("theme", "light");
        }
    });
}


/* =========================================
   MOBILE MENU
   ========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("nav ul");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

    });


    // Close menu after clicking a link

    const navLinks = document.querySelectorAll("nav ul li a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");

        });

    });
}


/* =========================================
   SMOOTH SCROLL
   ========================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =========================================
   SCROLL REVEAL ANIMATION
   ========================================= */

const animatedElements = document.querySelectorAll(
    ".project-card, .achievement, .timeline-item, .about-info div, .skill"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


animatedElements.forEach(element => {

    element.classList.add("hidden");

    observer.observe(element);

});


/* =========================================
   ACTIVE NAVIGATION LINK
   ========================================= */

const sections = document.querySelectorAll("section");
const navigationLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

});


/* =========================================
   CURRENT YEAR
   ========================================= */

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}
