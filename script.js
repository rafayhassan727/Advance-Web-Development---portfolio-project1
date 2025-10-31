document.addEventListener("DOMContentLoaded", () => {
    // --- Theme Toggle ---
    const themeToggleBtn = document.getElementById("theme-toggle");
    const toggleIcon = themeToggleBtn.querySelector("i");

    // Check for saved theme
    const currentTheme = localStorage.getItem("theme");
    if (currentTheme === "light") {
        document.body.classList.add("light-mode");
        toggleIcon.classList.remove("fa-sun");
        toggleIcon.classList.add("fa-moon");
    } else {
        document.body.classList.remove("light-mode"); // Default is dark
        toggleIcon.classList.remove("fa-moon");
        toggleIcon.classList.add("fa-sun");
    }

    themeToggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        let theme = "dark";
        if (document.body.classList.contains("light-mode")) {
            theme = "light";
            toggleIcon.classList.remove("fa-sun");
            toggleIcon.classList.add("fa-moon");
        } else {
            toggleIcon.classList.remove("fa-moon");
            toggleIcon.classList.add("fa-sun");
        }
        localStorage.setItem("theme", theme);
    });

    // --- Scroll-Reveal Animation ---
    const sectionsToFade = document.querySelectorAll(".fade-in-section");

    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15, // 15% of the element must be visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, observerOptions);

    sectionsToFade.forEach((section) => {
        observer.observe(section);
    });

    // Smooth scroll is handled by CSS 'scroll-behavior: smooth'
});
