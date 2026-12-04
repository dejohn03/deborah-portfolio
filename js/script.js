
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
// 5. CONTACT FORM VALIDATION + MAILTO SUBMISSION
// Static hosting (Vercel) has no backend, so form submissions
// open the visitor's email client via mailto:.
// ==================================

const CONTACT_EMAIL = "deborahjohnladi@gmail.com";
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formStatus = document.querySelector("#form-status");
        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();

        // Client-side validation
        if (!name || !email || !message) {
            formStatus.textContent = "Please fill in all fields.";
            return;
        }

        const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\n${message}`
        );
        const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

        const fallbackLink = document.createElement("a");
        fallbackLink.href = mailtoUrl;
        fallbackLink.textContent = "email me directly";

        formStatus.replaceChildren(
            "Opening your email client... If it didn't open, ",
            fallbackLink,
            "."
        );

        window.location.href = mailtoUrl;
        contactForm.reset();
    });
}


// ==================================
// 6. CV DOWNLOAD BUTTON
// Activates itself when files/Deborah_John_Ladi_CV.pdf exists;
// otherwise stays a disabled placeholder so there is no broken link.
// ==================================

const cvButton = document.querySelector("#download-cv");
const CV_PATH = "/files/Deborah_John_Ladi_CV.pdf";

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
