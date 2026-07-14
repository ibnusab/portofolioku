/*==========================
    BACK TO TOP
==========================*/

const backTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backTop.classList.add("active");
  } else {
    backTop.classList.remove("active");
  }
});

backTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
});

/*==========================
    CUSTOM CURSOR
==========================*/

const cursor = document.querySelector(".cursor");
const outline = document.querySelector(".cursor-outline");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

  outline.style.left = e.clientX + "px";
  outline.style.top = e.clientY + "px";
});

document.querySelectorAll("a, button, .project-card").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor.classList.add("hover");
    outline.classList.add("hover");
  });

  el.addEventListener("mouseleave", () => {
    cursor.classList.remove("hover");
    outline.classList.remove("hover");
  });
});

/*====================================
        PRELOADER
====================================*/

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("preloader").classList.add("hide");
  }, 700);
});

/*====================================
        SCROLL REVEAL
====================================*/

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },

  {
    threshold: 0.15,
  },
);

reveals.forEach((el) => observer.observe(el));

/*==========================
    NAVBAR BLUR
==========================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/*==========================
    ACTIVE MENU
==========================*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const top = section.offsetTop - 150;

    const height = section.offsetHeight;

    if (pageYOffset >= top) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

/*==========================
    SMOOTH PARALLAX
==========================*/

const heroImage = document.querySelector(".hero-image");

window.addEventListener("mousemove", (e) => {
  if (window.innerWidth < 992) return;

  const x = (e.clientX - window.innerWidth / 2) / 60;
  const y = (e.clientY - window.innerHeight / 2) / 60;

  heroImage.style.transform = `translate(${x}px,${y}px)`;
});

/*==========================
    LAZY IMAGE
==========================*/

document.querySelectorAll("img").forEach((img) => {
  img.loading = "lazy";

  img.decoding = "async";
});

/*==========================
    REDUCE MOTION
==========================*/

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (reduceMotion.matches) {
  document.documentElement.style.scrollBehavior = "auto";
}
