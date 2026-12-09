
const typed = document.getElementById("typed");
const words = [
  "IoT Solutions.",
  "AI Applications.",
  "Web Experiences.",
  "Creative Designs."
];

if (typed) {
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeEffect() {
    const word = words[wordIndex];

    typed.textContent = word.substring(0, charIndex);

    if (!deleting && charIndex === word.length) {
      deleting = true;
      setTimeout(typeEffect, 1300);
      return;
    }

    if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }

    charIndex += deleting ? -1 : 1;
    setTimeout(typeEffect, deleting ? 45 : 85);
  }

  typeEffect();
}

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
    });
  });
}
