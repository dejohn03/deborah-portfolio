
// Enable JS-only styling (scroll reveal). Content stays visible without JS.
document.documentElement.classList.add("js");


// ==================================
// 1. MOBILE NAVIGATION
// ==================================

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("nav ul");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuButton.classList.toggle("open", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });
}

// Close menu when a navigation link is clicked
document.querySelectorAll("nav ul a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks?.classList.remove("active");
        menuButton?.classList.remove("open");
        menuButton?.setAttribute("aria-expanded", "false");
    });
});


// ==================================
// 2. CURRENT YEAR IN FOOTER
// ==================================

const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ==================================
// 3. SCROLL REVEAL ANIMATION
// ==================================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// ==================================
// 4. ACTIVE NAVIGATION LINK ON SCROLL
// ==================================

const navLinksList = document.querySelectorAll(".nav-link");
const watchedSections = [...navLinksList]
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        navLinksList.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${entry.target.id}`
            );
        });
    });
}, {
    rootMargin: "-40% 0px -55% 0px"
});

watchedSections.forEach(section => activeObserver.observe(section));


// ==================================
// 5. CONTACT FORM VALIDATION + SUBMISSION
// GitHub Pages cannot run the Flask backend,
// so the form does client-side validation only.
// EmailJS can be configured later for actual submissions.
// ==================================

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formStatus = document.querySelector("#form-status");
        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();

        if (!name || !email || !message) {
            formStatus.textContent = "Please fill in all fields.";
            return;
        }

        // GitHub Pages backend not available.
        // To enable form submission, configure EmailJS:
        // - Go to https://emailjs.com/ and create an account
        // - Add your service ID, template ID, and public key
        formStatus.textContent =
            "Form submission not available on GitHub Pages. " +
            "To enable submissions, configure EmailJS (see README).";
        contactForm.reset();
    });
}


// ==================================
// 6. CV DOWNLOAD BUTTON
// Activates itself when static/files/Deborah_John_Ladi_CV.pdf exists;
// otherwise stays a disabled placeholder so there is no broken link.
// ==================================

const cvButton = document.querySelector("#download-cv");
const CV_PATH = "/static/files/Deborah_John_Ladi_CV.pdf";

if (cvButton) {
    cvButton.addEventListener("click", (event) => {
        if (cvButton.getAttribute("aria-disabled") === "true") {
            event.preventDefault();
        }
    });

    fetch(CV_PATH, { method: "HEAD" })
        .then(response => {
            if (response.ok) {
                cvButton.setAttribute("href", CV_PATH);
                cvButton.setAttribute("download", "Deborah_John_Ladi_CV.pdf");
                cvButton.setAttribute("aria-disabled", "false");
            } else {
                cvButton.textContent = "CV Coming Soon";
            }
        })
        .catch(() => {
            cvButton.textContent = "CV Coming Soon";
        });
}
