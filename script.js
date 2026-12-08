// =========================================
// NAVBAR
// =========================================

const navbar = document.querySelector(".navbar");
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

// =========================================
// MOBILE MENU
// =========================================

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");
  });
}

// =========================================
// CLOSE MOBILE MENU WHEN A LINK IS CLICKED
// =========================================

const links = document.querySelectorAll(".nav-links a");

links.forEach((link) => {
  link.addEventListener("click", () => {
    if (navLinks) {
      navLinks.classList.remove("active");
    }

    if (menuToggle) {
      menuToggle.classList.remove("active");
    }
  });
});

// =========================================
// NAVBAR SCROLL EFFECT
// =========================================

window.addEventListener("scroll", () => {
  if (!navbar) return;

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// =========================================
// ACTIVE NAVIGATION LINK
// =========================================

const sections = document.querySelectorAll("section[id]");

function updateActiveLink() {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 180;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSection = section.getAttribute("id");
    }
  });

  links.forEach((link) => {
    link.classList.remove("active");

    const linkTarget = link.getAttribute("href");

    if (linkTarget === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveLink);

// =========================================
// SCROLL REVEAL ANIMATION
// =========================================

const revealElements = document.querySelectorAll(
  ".about-section, " +
    ".skills-section, " +
    ".skills-heading, " +
    ".skills-group, " +
    ".technology-card, " +
    ".services-section, " +
    ".services-heading, " +
    ".service-card, " +
    ".resume-section, " +
    ".resume-heading, " +
    ".resume-column, " +
    ".resume-item, " +
    ".resume-highlight, " +
    ".contact-section, " +
    ".contact-heading, " +
    ".contact-info, " +
    ".contact-form, " +
    ".hero-content, " +
    ".hero-visual",
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
}

// =========================================
// SKILL BAR ANIMATION
// =========================================

const skillsSection = document.querySelector("#skills");

const skillProgress = document.querySelectorAll(".skill-progress");

if (
  skillsSection &&
  skillProgress.length > 0 &&
  "IntersectionObserver" in window
) {
  const skillsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          skillProgress.forEach((bar) => {
            const width = bar.dataset.width;

            if (width) {
              bar.style.width = width;
            }
          });

          skillsObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.25,
    },
  );

  skillsObserver.observe(skillsSection);
}

// =========================================
// TECHNOLOGY CARD ANIMATION
// =========================================

const technologyCards = document.querySelectorAll(".technology-card");

technologyCards.forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.08}s`;
});

// =========================================
// SERVICE CARD ANIMATION
// =========================================

const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.08}s`;
});

// =========================================
// SERVICE CARD HOVER INTERACTION
// =========================================

serviceCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.classList.add("service-hover");
  });

  card.addEventListener("mouseleave", () => {
    card.classList.remove("service-hover");
  });
});

// =========================================
// RESUME CARD ANIMATION
// =========================================

const resumeItems = document.querySelectorAll(".resume-item");

resumeItems.forEach((item, index) => {
  item.style.transitionDelay = `${index * 0.12}s`;
});

// =========================================
// RESUME HIGHLIGHT ANIMATION
// =========================================

const resumeHighlights = document.querySelectorAll(".resume-highlight");

resumeHighlights.forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.08}s`;
});

// =========================================
// PROJECT CARD ANIMATION
// =========================================

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.1}s`;
});

// =========================================
// CONTACT FORM — EMAILJS
// =========================================

const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

if (contactForm) {
  const submitButton = contactForm.querySelector('button[type="submit"]');

  if (typeof emailjs !== "undefined") {
    emailjs.init({
      publicKey: "q5xMGO3qIcAYd4uik",
    });

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (submitButton) {
        submitButton.disabled = true;
      }

      if (formMessage) {
        formMessage.textContent = "Sending your message...";
        formMessage.style.color = "";
      }

      try {
        await emailjs.sendForm(
          "service_36svfyo",
          "template_su4wuve",
          contactForm,
        );

        if (formMessage) {
          formMessage.textContent =
            "Thank you! Your message has been sent successfully.";
          formMessage.style.color = "green";
        }

        contactForm.reset();

        // Reset focused styles after successful submission
        contactForm.querySelectorAll("input, textarea").forEach((input) => {
          input.parentElement.classList.remove("focused");
        });
      } catch (error) {
        console.error("EmailJS sending error:", error);

        if (formMessage) {
          formMessage.textContent =
            "Sorry, your message could not be sent. Please try again.";
          formMessage.style.color = "red";
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
        }
      }
    });
  } else {
    console.error("EmailJS is not loaded. Check your HTML script tags.");

    if (formMessage) {
      formMessage.textContent =
        "The email service could not load. Please refresh and try again.";
    }
  }
}

// =========================================
// CONTACT FORM INPUT EFFECT
// =========================================

const formInputs = document.querySelectorAll(
  ".contact-form input, .contact-form textarea",
);

formInputs.forEach((input) => {
  input.addEventListener("focus", () => {
    input.parentElement.classList.add("focused");
  });

  input.addEventListener("blur", () => {
    if (!input.value.trim()) {
      input.parentElement.classList.remove("focused");
    }
  });
});

// =========================================
// ACTIVE HOME LINK ON PAGE LOAD
// =========================================

if (window.scrollY < 100) {
  const homeLink = document.querySelector('.nav-links a[href="#home"]');

  if (homeLink) {
    links.forEach((link) => {
      link.classList.remove("active");
    });

    homeLink.classList.add("active");
  }
}

// =========================================
// UPDATE ACTIVE LINK ON PAGE LOAD
// =========================================

updateActiveLink();
