// ===== Typing Animation =====
class TypeWriter {
  constructor(element, words, wait = 3000) {
    this.element = element;
    this.words = words;
    this.wait = parseInt(wait, 10);
    this.wordIndex = 0;
    this.txt = "";
    this.isDeleting = false;
    this.type();
  }

  type() {
    const current = this.wordIndex % this.words.length;
    const fullTxt = this.words[current];

    if (this.isDeleting) {
      this.txt = fullTxt.substring(0, this.txt.length - 1);
    } else {
      this.txt = fullTxt.substring(0, this.txt.length + 1);
    }

    this.element.innerHTML = this.txt;

    let typeSpeed = 100;

    if (this.isDeleting) {
      typeSpeed /= 2;
    }

    if (!this.isDeleting && this.txt === fullTxt) {
      typeSpeed = this.wait;
      this.isDeleting = true;
    } else if (this.isDeleting && this.txt === "") {
      this.isDeleting = false;
      this.wordIndex++;
      typeSpeed = 500;
    }

    setTimeout(() => this.type(), typeSpeed);
  }
}

// ===== DOM Elements =====
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section");
const overlay = document.createElement("div");
overlay.className = "overlay";
document.body.appendChild(overlay);

// ===== Mobile Menu Toggle =====
menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.style.overflow = sidebar.classList.contains("active")
    ? "hidden"
    : "";
});

overlay.addEventListener("click", () => {
  menuToggle.classList.remove("active");
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "";
});

// ===== Navigation =====
function setActiveNav(sectionId) {
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${sectionId}`) {
      link.classList.add("active");
    }
  });
}

function showSection(sectionId) {
  // Hide all sections
  sections.forEach((section) => {
    section.classList.remove("active");
  });

  // Show target section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add("active");

    // Animate skill bars if on about section
    if (sectionId === "about") {
      setTimeout(animateSkillBars, 300);
    }
  }

  // Update active nav
  setActiveNav(sectionId);

  // Close mobile menu
  if (window.innerWidth <= 1024) {
    menuToggle.classList.remove("active");
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  // Scroll to top
  window.scrollTo(0, 0);
}

// Nav link click handlers
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const sectionId = link.getAttribute("href").substring(1);
    showSection(sectionId);
    history.pushState(null, "", `#${sectionId}`);
  });
});

// ===== Scroll Reveal Animation =====
function revealElements() {
  const reveals = document.querySelectorAll(".reveal");
  const windowHeight = window.innerHeight;

  reveals.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 100;

    if (elementTop < windowHeight - elementVisible) {
      element.classList.add("active");
    }
  });
}

// ===== Skill Bar Animation =====
function animateSkillBars() {
  const skillBars = document.querySelectorAll(".skill-progress");

  skillBars.forEach((bar) => {
    const progress = bar.getAttribute("data-progress");
    bar.style.width = `${progress}%`;
  });
}

// ===== Contact Form Handler =====
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const btn = contactForm.querySelector(".btn-submit");
  const originalText = btn.innerHTML;

  btn.innerHTML =
    '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
  btn.disabled = true;

  // Simulate form submission
  setTimeout(() => {
    btn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check"></i>';
    btn.style.background = "linear-gradient(135deg, #10b981 0%, #059669 100%)";

    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = "";
      btn.disabled = false;
      contactForm.reset();
    }, 2000);
  }, 1500);
});

// ===== Intersection Observer for Sections =====
const observerOptions = {
  root: null,
  rootMargin: "0px",
  threshold: 0.3,
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const sectionId = entry.target.id;
      if (sectionId) {
        showSection(sectionId);
        history.pushState(null, "", `#${sectionId}`);
      }
    }
  });
}, observerOptions);

sections.forEach((section) => {
  sectionObserver.observe(section);
});

// ===== Initialize =====
document.addEventListener("DOMContentLoaded", () => {
  // Start typing animation
  const typingElement = document.getElementById("typingRole");
  if (typingElement) {
    const words = [
      "Frontend Developer",
      "UI/UX Designer",
      "Freelancer",
      "Content Writer",
      "Problem Solver",
      "WordPress Developer",
    ];
    new TypeWriter(typingElement, words, 2000);
  }

  // Check for hash in URL
  const hash = window.location.hash.substring(1);
  const initialSection = hash || "home";

  // Show initial section
  showSection(initialSection);
});

// ===== Smooth Scroll for Same-Page Links =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    if (targetId) {
      showSection(targetId);
      history.pushState(null, "", `#${targetId}`);
    }
  });
});

// ===== Keyboard Navigation =====
document.addEventListener("keydown", (e) => {
  const currentSection = document.querySelector(".section.active");
  const sectionIds = ["home", "about", "services", "contact"];
  const currentIndex = sectionIds.indexOf(currentSection?.id);

  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
    e.preventDefault();
    if (currentIndex < sectionIds.length - 1) {
      showSection(sectionIds[currentIndex + 1]);
      history.pushState(null, "", `#${sectionIds[currentIndex + 1]}`);
    }
  } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
    e.preventDefault();
    if (currentIndex > 0) {
      showSection(sectionIds[currentIndex - 1]);
      history.pushState(null, "", `#${sectionIds[currentIndex - 1]}`);
    }
  } else if (e.key === "Escape") {
    if (sidebar.classList.contains("active")) {
      menuToggle.classList.remove("active");
      sidebar.classList.remove("active");
      overlay.classList.remove("active");
      document.body.style.overflow = "";
    }
  }
});

// ===== Resize Handler =====
let resizeTimeout;
window.addEventListener("resize", () => {
  if (resizeTimeout) {
    clearTimeout(resizeTimeout);
  }

  resizeTimeout = setTimeout(() => {
    if (window.innerWidth > 1024) {
      sidebar.classList.remove("active");
      overlay.classList.remove("active");
      menuToggle.classList.remove("active");
      document.body.style.overflow = "";
    }
    revealElements();
  }, 250);
});

// ===== Prevent zoom on double tap for mobile =====
let lastTouchEnd = 0;
document.addEventListener(
  "touchend",
  (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  },
  false,
);

// ===== Add ripple effect to buttons =====
document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = document.createElement("span");
    ripple.style.cssText = `
            position: absolute;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            pointer-events: none;
            width: 100px;
            height: 100px;
            left: ${x - 50}px;
            top: ${y - 50}px;
            transform: scale(0);
            animation: ripple 0.6s linear;
        `;

    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple animation styles
const style = document.createElement("style");
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
