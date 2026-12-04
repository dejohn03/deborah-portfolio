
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
// so we use EmailJS for form submissions.
// ==================================

// ==================================
// EmailJS Configuration
// To enable form submissions, follow these steps:
// 1. Go to https://emailjs.com/ and create a free account
// 2. Set up an email service (SMTP, Gmail, Outlook, etc.)
// 3. Create an email template in the EmailJS dashboard
// 4. Copy your Service ID, Template ID, and User ID (Public Key)
// 5. Replace the placeholder values below with your actual credentials
// ==================================

// REPLACE these with your actual EmailJS credentials
const emailjs = {
    serviceID: "YOUR_SERVICE_ID",        // e.g., "service_abc123"
    templateID: "YOUR_TEMPLATE_ID",      // e.g., "template_xyz789"
    userID: "YOUR_USER_ID"               // e.g., "user_123abc"
};

// Initialize EmailJS (using your credentials - replace placeholders above)
(function() {
    "use strict";

    // Check if EmailJS library is available
    if (typeof emailjs === "undefined") {
        // If EmailJS is not loaded globally, we'll use the workaround below
        window.emailjs = {
            sendForm: function(serviceID, templateID, form, params) {
                // Fallback: show notice and use mailto
                const formStatus = document.querySelector("#form-status");
                formStatus.textContent =
                    "EmailJS not fully configured. Use the Contact Me mailto link instead.";
                form.reset();
            }
        };
    }
})();

// ==================================
// Contact Form Submission
// ==================================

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

        // Check if EmailJS is configured with actual credentials
        const isConfigured =
            emailjs.serviceID && emailjs.serviceID !== "YOUR_SERVICE_ID" &&
            emailjs.templateID && emailjs.templateID !== "YOUR_TEMPLATE_ID" &&
            emailjs.userID && emailjs.userID !== "YOUR_USER_ID";

        if (isConfigured) {
            // EmailJS is configured - submit via EmailJS
            formStatus.textContent = "Sending via EmailJS...";

            emailjs.sendForm(emailjs.serviceID, emailjs.templateID, contactForm)
                .then(() => {
                    formStatus.textContent =
                        "Message sent successfully! Thank you, " + name + ".";
                    contactForm.reset();
                })
                .catch((error) => {
                    formStatus.textContent =
                        "Failed to send message. Error: " + (error.message || error);
                    // Fall back to mailto
                    formStatus.textContent =
                        "Message could not be sent via EmailJS. " +
                        "<a href='mailto:deborahjohnladi@gmail.com'>Email me directly</a>.";
                });
        } else {
            // EmailJS not configured - show notice and use mailto
            formStatus.textContent =
                "EmailJS not configured. <a href='mailto:deborahjohnladi@gmail.com'>Email me directly</a>.";
            contactForm.reset();
        }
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
