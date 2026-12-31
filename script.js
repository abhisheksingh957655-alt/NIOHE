
/* ==========================================
   NARSIMHA INSTITUTE OF HIGHER EDUCATION
   JavaScript Functionality
========================================== */


/* 1. MOBILE NAVIGATION MENU */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

        navigation.classList.toggle("active");

        const isOpen = navigation.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

}


/* 2. CLOSE MENU AFTER CLICKING NAVIGATION LINK */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navigation && menuToggle) {

            navigation.classList.remove("active");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        }

    });

});


/* 3. CLOSE MENU WHEN CLICKING OUTSIDE */

document.addEventListener("click", function (event) {

    if (
        navigation &&
        menuToggle &&
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navigation.classList.remove("active");

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


/* 4. DYNAMIC COPYRIGHT YEAR */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* 5. ACTIVE NAVIGATION LINK */

const sections = document.querySelectorAll(
    "section[id]"
);

function updateActiveLink() {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        const sectionBottom =
            sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", updateActiveLink);



/* 6. ADMISSION FORM - EMAIL SUBMISSION */

const enquiryForm = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const course = document.getElementById("course").value;
        const message = document.getElementById("message").value.trim();

        if (name.length < 3) {
            showMessage("Please enter your full name.", "error");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            showMessage("Please enter a valid 10-digit mobile number.", "error");
            return;
        }

        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showMessage("Please enter a valid email address.", "error");
            return;
        }

        if (!course) {
            showMessage("Please select your preferred course.", "error");
            return;
        }

        const submitButton = enquiryForm.querySelector('button[type="submit"]');

        submitButton.disabled = true;
        submitButton.innerHTML = "Sending...";

        const enquiryData = {
            name: name,
            phone: phone,
            email: email || "Not provided",
            course: course,
            message: message || "No message",
            _subject: "New Admission Enquiry - Narsimha Institute",
            _template: "table"
        };

        if (email) {
            enquiryData._replyto = email;
        }

        try {

            const response = await fetch(
                "https://formsubmit.co/ajax/narsimhacollege@gmail.com",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(enquiryData)
                }
            );

            const data = await response.json();

            if (data.success === true || data.success === "true") {

                showMessage(
                    "Thank you! Your enquiry has been submitted successfully.",
                    "success"
                );

                enquiryForm.reset();

            } else {

                showMessage(
                    data.message || "Enquiry could not be sent. Please try again.",
                    "error"
                );

            }

        } catch (error) {

            console.error("Form submission error:", error);

            showMessage(
                "Network error. Please check your internet and try again.",
                "error"
            );

        } finally {

            submitButton.disabled = false;
            submitButton.innerHTML =
                'Submit Enquiry <i class="fa-solid fa-paper-plane"></i>';

        }

    });

}


/* 7. FORM MESSAGE FUNCTION */

function showMessage(message, type) {

    if (!formMessage) return;

    formMessage.textContent = message;

    formMessage.style.color =
        type === "success" ? "#15803d" : "#dc2626";

}

/* 8. SMOOTH SCROLLING */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") {

            event.preventDefault();
            return;

        }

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


/* 9. CONSOLE MESSAGE */

console.log(
    "Narsimha Institute Website Loaded Successfully!"
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
});


/* NEW YEAR 2027 CONFETTI EFFECT */

(function () {
    const container = document.getElementById("newyear-effects");

    if (!container) return;

    const colors = [
        "#f8d46a",
        "#ffffff",
        "#e63946",
        "#20c997",
        "#f0a500"
    ];

    for (let i = 0; i < 55; i++) {
        const piece = document.createElement("span");

        piece.className = "ny-confetti";
        piece.style.left = Math.random() * 100 + "%";
        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDuration =
            (6 + Math.random() * 8) + "s";

        piece.style.animationDelay =
            (-Math.random() * 12) + "s";

        container.appendChild(piece);
    }
})();
