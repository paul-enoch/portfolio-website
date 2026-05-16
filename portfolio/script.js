/* ================================================
   PAUL'S PORTFOLIO — script.js
   All interactivity, animations & effects
   Written beginner-friendly with full comments
================================================ */


/* ================================================
   SECTION 1: TYPING EFFECT
   Cycles through an array of role titles
   and types/erases them one character at a time
================================================ */

// The list of titles to cycle through
const typingTitles = [
  "Frontend Developer",
  "Aspiring Software Engineer",
  "UI Design Enthusiast",
  "Football Player & Coder",
];

// Track which title we're on, and which character position
let titleIndex = 0;
let charIndex = 0;
let isErasing = false;   // Are we currently erasing?

// Get the element where the typed text appears
const typedElement = document.getElementById("typed-text");

function typeEffect() {
  // Get the current title to type
  const currentTitle = typingTitles[titleIndex];

  if (!isErasing) {
    // --- TYPING: add one character ---
    charIndex++;
    typedElement.textContent = currentTitle.substring(0, charIndex);

    if (charIndex === currentTitle.length) {
      // Finished typing this title — wait before erasing
      setTimeout(() => { isErasing = true; }, 2000);
      setTimeout(typeEffect, 2100);
    } else {
      // Keep typing — small random delay makes it feel natural
      setTimeout(typeEffect, 75 + Math.random() * 40);
    }

  } else {
    // --- ERASING: remove one character ---
    charIndex--;
    typedElement.textContent = currentTitle.substring(0, charIndex);

    if (charIndex === 0) {
      // Finished erasing — move to next title
      isErasing = false;
      titleIndex = (titleIndex + 1) % typingTitles.length;
      setTimeout(typeEffect, 400);
    } else {
      // Keep erasing — slightly faster than typing
      setTimeout(typeEffect, 40 + Math.random() * 25);
    }
  }
}

// Start the typing effect after a short delay (lets the page load first)
setTimeout(typeEffect, 1200);


/* ================================================
   SECTION 2: SCROLL PROGRESS BAR
   Updates a thin accent line at the top of the
   page to show how far down the user has scrolled
================================================ */

const progressBar = document.getElementById("progress-bar");

function updateProgressBar() {
  // Total scrollable height = full document height minus viewport height
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;

  // How far has the user scrolled?
  const scrolled = window.scrollY;

  // Convert to a percentage (0–100)
  const progress = (scrolled / scrollable) * 100;

  // Apply to the progress bar's width
  progressBar.style.width = progress + "%";
}

// Listen for scroll events
window.addEventListener("scroll", updateProgressBar);


/* ================================================
   SECTION 3: NAVBAR — SCROLL EFFECT & ACTIVE LINKS
   - Adds a glass background when user scrolls down
   - Highlights the current section's nav link
================================================ */

const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");  // All sections with an id

function handleNavbarScroll() {
  // Add .scrolled class when user has scrolled more than 50px
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Find which section is currently in view
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop    = section.offsetTop - 120;  // 120px offset for navbar height
    const sectionBottom = sectionTop + section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
      currentSection = section.getAttribute("id");
    }
  });

  // Add .active to the matching nav link, remove from others
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", handleNavbarScroll);


/* ================================================
   SECTION 4: HAMBURGER MENU (Mobile)
   Toggles the mobile nav open/closed
================================================ */

const hamburger = document.getElementById("hamburger");
const navLinksContainer = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  // Toggle 'open' class on both the button and the links list
  hamburger.classList.toggle("open");
  navLinksContainer.classList.toggle("open");
});

// Close mobile menu when a link is clicked
navLinksContainer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinksContainer.classList.remove("open");
  });
});


/* ================================================
   SECTION 5: SCROLL REVEAL ANIMATIONS
   Uses IntersectionObserver to add .visible class
   to elements when they scroll into view
================================================ */

// Select all elements with the .reveal class
const revealElements = document.querySelectorAll(".reveal");

// IntersectionObserver watches elements and fires a callback
// when they enter or leave the viewport
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Element is in view — make it visible
        entry.target.classList.add("visible");
        // Stop watching this element (it's already revealed)
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,    // Trigger when 10% of element is visible
    rootMargin: "0px 0px -50px 0px",  // Trigger 50px before the bottom of viewport
  }
);

// Watch every .reveal element
revealElements.forEach((el) => revealObserver.observe(el));


/* ================================================
   SECTION 6: SKILL BAR ANIMATIONS
   Animates skill progress bars when they scroll
   into view — goes from 0% to target width
================================================ */

const skillFills = document.querySelectorAll(".skill-fill");

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Get the target width from the data-width attribute on the element
        const targetWidth = entry.target.getAttribute("data-width");
        // Animate to that width (CSS transition does the smooth part)
        entry.target.style.width = targetWidth + "%";
        // Stop watching — only animate once
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }  // Trigger when 30% is visible
);

skillFills.forEach((el) => skillObserver.observe(el));


/* ================================================
   SECTION 7: CONTACT FORM
   Handles form submission with a success message
   (In a real project, you'd connect this to a
    backend or service like EmailJS / Formspree)
================================================ */

const contactForm = document.getElementById("contact-form");
const formSuccess = document.getElementById("form-success");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    // Prevent the page from refreshing on submit
    e.preventDefault();

    // Get form field values
    const name    = document.getElementById("name").value.trim();
    const email   = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Basic validation — make sure all fields are filled
    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    // --- In a real project, you'd send data to a backend here ---
    // For now, we just show the success message

    // Hide the form and show the success message
    contactForm.style.opacity = "0";
    contactForm.style.transform = "translateY(10px)";
    contactForm.style.transition = "all 0.4s ease";

    setTimeout(() => {
      contactForm.style.display = "none";
      formSuccess.classList.add("show");
    }, 400);

    // NOTE FOR BEGINNER: To actually send emails, look into:
    // 1. EmailJS — free service, works with plain JS
    // 2. Formspree — point your form action at their URL
    // 3. Netlify Forms — free if you host on Netlify
  });
}


/* ================================================
   SECTION 8: SMOOTH SCROLL FOR ANCHOR LINKS
   Ensures clicking nav links scrolls smoothly
   and accounts for the fixed navbar height
================================================ */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;  // Skip empty hashes

    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;

    e.preventDefault();

    // Offset scroll position by navbar height (80px)
    const navbarHeight = 80;
    const targetTop = targetElement.offsetTop - navbarHeight;

    window.scrollTo({
      top: targetTop,
      behavior: "smooth",
    });
  });
});


/* ================================================
   SECTION 9: ACTIVE NAV LINK ON PAGE LOAD
   Set the correct active link when page loads
================================================ */
handleNavbarScroll();  // Run once on load


/* ================================================
   DONE! Here's a summary of everything this file does:

   1.  Typing effect — cycles through role titles
   2.  Scroll progress bar — shows reading progress
   3.  Navbar scroll effect — glass background on scroll
   4.  Active nav links — highlights current section link
   5.  Hamburger menu — mobile navigation toggle
   6.  Scroll reveal — animates elements into view
   7.  Skill bars — animated progress bars on scroll
   8.  Contact form — handles submit with success state
   9.  Smooth scroll — offset scrolling for fixed nav
================================================ */

const cursorGlow = document.querySelector(".cursor-glow");
const cursorTrail = document.querySelector(".cursor-trail");

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;

let trailX = 0;
let trailY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.18;
  ringY += (mouseY - ringY) * 0.18;

  trailX += (mouseX - trailX) * 0.08;
  trailY += (mouseY - trailY) * 0.08;

  cursorGlow.style.left = ringX + "px";
  cursorGlow.style.top = ringY + "px";

  cursorTrail.style.left = trailX + "px";
  cursorTrail.style.top = trailY + "px";

  requestAnimationFrame(animateCursor);
}

animateCursor();

const hoverItems = document.querySelectorAll(
  "a, button, .project-card, .skill-card"
);

hoverItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    cursorGlow.classList.add("cursor-grow");
  });

  item.addEventListener("mouseleave", () => {
    cursorGlow.classList.remove("cursor-grow");
  });
});