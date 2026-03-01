// Navbar background on scroll
window.addEventListener("scroll", function () {
    const nav = document.querySelector("nav");
    if (window.scrollY > 50) {
        nav.style.background = "rgba(0,0,0,0.9)";
    } else {
        nav.style.background = "rgba(0,0,0,0.6)";
    }
});


// Scroll Reveal Animation
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    const triggerBottom = window.innerHeight * 0.8;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < triggerBottom) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }
    });
});

// Initial hidden style
sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "all 0.8s ease";
});


// Testimonial Auto Change
const testimonialTexts = [
    '"Best gym experience ever. Lost 12kg in 4 months!" - Rahul',
    '"Amazing trainers and environment." - Amit',
    '"Highly recommended for serious fitness." - Vikram'
];

let index = 0;
const testimonialBox = document.querySelector(".testimonial-box");

setInterval(() => {
    index++;
    if (index >= testimonialTexts.length) index = 0;
    testimonialBox.innerHTML = `<p>${testimonialTexts[index]}</p>`;
}, 4000);