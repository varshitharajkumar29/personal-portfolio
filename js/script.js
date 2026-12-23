/* =========================================================
   Personal Portfolio Interactive Script
   Handles: mobile menu, active nav highlighting, smooth
   scroll-to-top, repository notices, and contact form
   validation with mailto draft composition.
   ========================================================= */

const CONTACT_EMAIL = "varshitharajkumar329@gmail.com";

document.addEventListener("DOMContentLoaded", () => {
  const siteHeader = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const currentYear = document.getElementById("currentYear");
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  const repoButtons = document.querySelectorAll(".repo-info-btn");
  const toast = document.getElementById("toast");

  let toastTimer = null;

  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }

  /* ---------- Helper: Toast message ---------- */
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 4500);
  }

  /* ---------- Mobile Navigation Menu ---------- */
  function setMenuOpen(isOpen) {
    navMenu.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      setMenuOpen(!navMenu.classList.contains("open"));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (navMenu.classList.contains("open")) {
          setMenuOpen(false);
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ---------- Header shadow & Scroll-to-Top button ---------- */
  function handleScrollUI() {
    const scrollY = window.scrollY;
    siteHeader?.classList.toggle("scrolled", scrollY > 12);
    scrollTopBtn?.classList.toggle("visible", scrollY > 360);
  }

  window.addEventListener("scroll", handleScrollUI, { passive: true });
  handleScrollUI();

  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Active Navigation Link Highlighting ---------- */
  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ---------- Repository Info Buttons ---------- */
  repoButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const projectName = button.dataset.project || "This project";
      showToast(`The public GitHub repository link for ${projectName} will be linked here once published.`);
    });
  });

  /* ---------- Contact Form Validation & mailto Draft ---------- */
  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("nameError"),
      validate(value) {
        if (!value) return "Please enter your name.";
        if (value.length < 2) return "Name must be at least 2 characters.";
        return "";
      }
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("emailError"),
      validate(value) {
        if (!value) return "Please enter your email address.";
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailPattern.test(value)) {
          return "Please enter a valid email address (e.g., name@example.com).";
        }
        return "";
      }
    },
    subject: {
      input: document.getElementById("subject"),
      error: document.getElementById("subjectError"),
      validate(value) {
        if (!value) return "Please enter a subject.";
        if (value.length < 3) return "Subject must be at least 3 characters.";
        return "";
      }
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("messageError"),
      validate(value) {
        if (!value) return "Please write a message.";
        if (value.length < 10) return "Message must be at least 10 characters.";
        return "";
      }
    }
  };

  function setFieldError(field, message) {
    const group = field.input.closest(".form-group");
    field.error.textContent = message;
    group?.classList.toggle("has-error", Boolean(message));
    field.input.setAttribute("aria-invalid", String(Boolean(message)));
  }

  function showFormFeedback(type, contentBuilder) {
    formFeedback.className = `form-feedback ${type}`;
    formFeedback.textContent = "";
    contentBuilder(formFeedback);
    formFeedback.hidden = false;
  }

  Object.values(fields).forEach((field) => {
    field.input?.addEventListener("input", () => {
      if (!field.validate(field.input.value.trim())) {
        setFieldError(field, "");
      }
    });
  });

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;
    let firstInvalidInput = null;

    Object.values(fields).forEach((field) => {
      const errorMsg = field.validate(field.input.value.trim());
      setFieldError(field, errorMsg);
      if (errorMsg && isValid) {
        isValid = false;
        firstInvalidInput = field.input;
      }
    });

    if (!isValid) {
      showFormFeedback("error", (box) => {
        box.textContent = "Please fix the highlighted fields above before sending.";
      });
      firstInvalidInput?.focus();
      return;
    }

    const senderName = fields.name.input.value.trim();
    const senderEmail = fields.email.input.value.trim();
    const subject = fields.subject.input.value.trim();
    const message = fields.message.input.value.trim();

    const mailBody = `From: ${senderName} (${senderEmail})\n\n${message}`;
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;

    showFormFeedback("info", (box) => {
      const intro = document.createTextNode(
        `Thanks, ${senderName}! Your message passed validation. Click below to open it as a pre-filled email draft to ${CONTACT_EMAIL}: `
      );
      const link = document.createElement("a");
      link.href = mailtoUrl;
      link.textContent = "Open Email Draft";
      link.style.color = "#1d4ed8";
      link.style.fontWeight = "700";
      link.style.textDecoration = "underline";
      box.append(intro, link);
    });
  });

  contactForm?.addEventListener("reset", () => {
    setTimeout(() => {
      Object.values(fields).forEach((field) => setFieldError(field, ""));
      formFeedback.hidden = true;
      formFeedback.textContent = "";
    }, 0);
  });
});
