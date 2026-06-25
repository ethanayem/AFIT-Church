// TODO: learn more btn lead to flyers
//
// Make popup for the learn more btn
// Fill the popup with content from the flyers
// Add a close button to the popup

const openbtn = document.getElementById("open-btn");
const closebtn = document.getElementById("close-btn");
let daynum = document.getElementById("day-num");
let activitynum = document.getElementById("activity-num");
let participantnum = document.getElementById("particpant-num");

// Popup Variables
let popup = document.getElementById("service-popup");
let f_popup = document.getElementById("flyer-popup");
let closePopup = document.getElementsByClassName("close-popupbtn");
let openPopup = document.getElementsByClassName("openpopupbtn");
let f_openPopup = document.getElementsByClassName("f_openpopupbtn");

// Service Popup
for (let btn of openPopup) {
  btn.addEventListener("click", function () {
    popup.classList.toggle("pactive");
  });
}

for (let btn of f_openPopup) {
  btn.addEventListener("click", function () {
    f_popup.classList.toggle("pactive");
  });
}

for (let btn of closePopup) {
  btn.addEventListener("click", function () {
    popup.classList.remove("pactive");
    f_popup.classList.remove("pactive");
  });
}

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener("scroll", function () {
  const header = document.getElementById("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

function checkNav() {
  if (document.getElementById("mainNav").classList.contains("active")) {
    openbtn.style.display = "none";
    closebtn.style.display = "block";
  } else {
    closebtn.style.display = "none";
    openbtn.style.display = "block";
  }
}

// ===== MOBILE MENU TOGGLE =====
document.getElementById("menuBtn").addEventListener("click", function () {
  document.getElementById("mainNav").classList.toggle("active");
  checkNav();
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("active");
    checkNav();
  });
});

// ===== SMOOTH SCROLLING FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ===== BACKGROUND CAROUSEL FUNCTIONALITY =====
class BackgroundCarousel {
  constructor() {
    this.backgrounds = document.querySelectorAll(".carousel-bg");
    this.indicatorsContainer = document.querySelector(".bg-indicators");
    this.currentBg = 0;
    this.interval = null;

    this.createIndicators();
    this.init();
  }

  createIndicators() {
    // Create indicators
    this.backgrounds.forEach((_, index) => {
      const indicator = document.createElement("button");
      indicator.className = `bg-indicator ${index === 0 ? "active" : ""}`;
      indicator.setAttribute("data-bg", index);
      indicator.addEventListener("click", () => this.showBackground(index));
      this.indicatorsContainer.appendChild(indicator);
    });

    this.indicators =
      this.indicatorsContainer.querySelectorAll(".bg-indicator");
  }

  init() {
    this.showBackground(0);
    this.startAutoSlide();

    // Pause on hover
    const hero = document.querySelector(".hero");
    hero.addEventListener("mouseenter", () => this.stopAutoSlide());
    hero.addEventListener("mouseleave", () => this.startAutoSlide());
  }

  showBackground(index) {
    // Hide all backgrounds
    this.backgrounds.forEach((bg) => bg.classList.remove("active"));
    this.indicators.forEach((ind) => ind.classList.remove("active"));

    // Show current background
    this.backgrounds[index].classList.add("active");
    this.indicators[index].classList.add("active");

    this.currentBg = index;
  }

  nextBackground() {
    const next = (this.currentBg + 1) % this.backgrounds.length;
    this.showBackground(next);
  }

  startAutoSlide() {
    this.interval = setInterval(() => this.nextBackground(), 6000); // Change every 6 seconds
  }

  stopAutoSlide() {
    clearInterval(this.interval);
  }
}

// ===== CONTENT CAROUSEL FUNCTIONALITY =====
let currentIndex = 1;
let currentFlyerIndex = 1;
// const autoAdvanceInterval = 100000; // 100 seconds

function changeSlide(n) {
  showSlide((currentIndex += n));
}

function currentSlide(n) {
  showSlide((currentIndex = n));
}

function showSlide(n) {
  const slides = document.querySelectorAll(".carousel-slide");
  const dots = document.querySelectorAll(".dot");

  if (n > slides.length) currentIndex = 1;
  if (n < 1) currentIndex = slides.length;

  slides.forEach((slide) => slide.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  slides[currentIndex - 1].classList.add("active");
  dots[currentIndex - 1].classList.add("active");
}

// Flyer Carousel Functions
function changeFlyerSlide(n) {
  showFlyerSlide((currentFlyerIndex += n));
}

function currentFlyerSlide(n) {
  showFlyerSlide((currentFlyerIndex = n));
}

function showFlyerSlide(n) {
  const slides = document.querySelectorAll(".flyer-carousel-slide");
  const dots = document.querySelectorAll(".flyer-dot");

  if (n > slides.length) currentFlyerIndex = 1;
  if (n < 1) currentFlyerIndex = slides.length;

  slides.forEach((slide) => slide.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  slides[currentFlyerIndex - 1].classList.add("active");
  dots[currentFlyerIndex - 1].classList.add("active");
}

// Auto-advance carousel
// setInterval(() => {
//   changeSlide(1);
// }, autoAdvanceInterval);

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  root: null,
  rootMargin: "0px",
  threshold: 0.1,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

// ===== INITIALIZE EVERYTHING WHEN PAGE LOADS =====
document.addEventListener("DOMContentLoaded", () => {
  // Initialize carousels
  new BackgroundCarousel();

  // Observe elements for scroll animations
  document.querySelectorAll(".fade-in").forEach((el) => {
    observer.observe(el);
  });
});

// Smooth number animation
function animateNumber(el, start, end, duration) {
  const range = end - start;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(start + range * progress);
    el.textContent = value;

    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// code for a reducing date. i'm commenting it out for now use when needed

function getDaysLeft() {
  const target = new Date("Nov 28, 2025 23:59:59").getTime();
  const now = Date.now();
  const distance = target - now;
  return Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24)));
}

let animated = false;

// Observer so that the text only animates when in view.
const dayobserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !animated) {
      animated = true;

      const daysLeft = getDaysLeft();
      animateNumber(daynum, 0, daysLeft, 1200);
      animateNumber(activitynum, 0, 15, 1200);
      animateNumber(participantnum, 0, 200, 1200);

      // daily interval and stuff
      setInterval(() => {
        daynum.textContent = getDaysLeft();
      }, 1000);
    }
  });
});

// replace incorrect observe call with proper loop:
[daynum, activitynum, participantnum].forEach((el) => {
  if (el) dayobserver.observe(el);
});
