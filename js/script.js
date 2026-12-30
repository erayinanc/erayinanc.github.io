document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    // Mobile navigation toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            const isOpen = hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
            hamburger.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
                hamburger.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Publications "Show all / Show fewer" toggle
    const pubList = document.getElementById("pub-list");
    const togglePubsBtn = document.getElementById("toggle-pubs");
    if (pubList && togglePubsBtn) {
        togglePubsBtn.addEventListener("click", () => {
            const expanded = pubList.classList.toggle("show-all");
            togglePubsBtn.setAttribute("aria-expanded", String(expanded));
            togglePubsBtn.textContent = expanded
                ? "Show fewer publications"
                : "Show all 19 publications";
        });
    }

    // Highlight active section in navbar on scroll
    const sections = document.querySelectorAll("main section[id]");
    const sectionLinks = document.querySelectorAll('.nav-link[href^="#"]');

    if (sections.length && sectionLinks.length && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute("id");
                        sectionLinks.forEach((link) => {
                            link.classList.toggle("active", id !== "hero" && link.getAttribute("href") === `#${id}`);
                        });
                    }
                });
            },
            { rootMargin: "-35% 0px -55% 0px" }
        );

        sections.forEach((section) => observer.observe(section));
    }
});
