// ===== MENU TOGGLE FOR MOBILE =====
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {
  navbar.classList.toggle("active");
  menuIcon.classList.toggle("bx-x"); // change menu icon
});

// ===== ACTIVE NAVBAR ON SCROLL =====
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("header nav a");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  sections.forEach(sec => {
    const offset = sec.offsetTop - 150;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");

    if (scrollY >= offset && scrollY < offset + height) {
      navLinks.forEach(link => link.classList.remove("active"));
      const activeLink = document.querySelector(`header nav a[href*="${id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });

  // Sticky header
  const header = document.querySelector("header");
  header.classList.toggle("sticky", scrollY > 100);

  // Remove mobile navbar on scroll
  navbar.classList.remove("active");
  menuIcon.classList.remove("bx-x");
});

// ===== TYPED.JS EFFECT =====
const typed = new Typed(".multiple-text", {
  strings: ["Your Wellness", "Natural Health", "Ayurvedic Care"],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true
});

// ===== SMOOTH SCROLL FOR NAVBAR =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ===== DARK MODE TOGGLE =====
const darkModeIcon = document.querySelector("#darkmode-icon");

darkModeIcon.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    darkModeIcon.classList.replace("bx-moon", "bx-sun");
    localStorage.setItem("theme", "dark");
  } else {
    darkModeIcon.classList.replace("bx-sun", "bx-moon");
    localStorage.setItem("theme", "light");
  }
});

// ===== APPLY SAVED THEME ON LOAD =====
window.addEventListener("load", () => {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    darkModeIcon.classList.replace("bx-moon", "bx-sun");
  }
});
