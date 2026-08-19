// =============================
// Typing Animation
// =============================

const text = "Aspiring Data Analyst";
const typingElement = document.getElementById("typing-text");

let index = 0;

function typeText() {

    if (index < text.length) {

        typingElement.textContent += text.charAt(index);

        index++;

        setTimeout(typeText, 100);
    }
}

window.onload = typeText;


// =============================
// Scroll Reveal Animation
// =============================

function reveal() {

    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((element) => {

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {

            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);

reveal();


// =============================
// Active Navbar Link
// =============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");
        }
    });
});


// =============================
// Smooth Card Hover Animation
// =============================

const cards = document.querySelectorAll(
    ".skill-card, .project-card, .contact-card, .education-card, .about-card"
);

cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = "0.3s ease";
    });
});


// =============================
// Console Message
// =============================

console.log("Welcome to Srilekha's Portfolio");


const form = document.getElementById("my-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async function(e) {
e.preventDefault();
const data = new FormData(form);

const response = await fetch(form.action, {
    method: form.method,
    body: data,
    headers: {
        'Accept': 'application/json'
    }
});

if (response.ok) {
    status.style.display = "block";
    form.reset();
} else {
    alert("Oops! There was a problem submitting your form");
}
});
