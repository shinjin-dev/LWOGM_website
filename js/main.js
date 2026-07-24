/* ==========================================================================
   MAIN.JS — progressive enhancement, no build step required.
   Organized by feature. Each feature guards itself so missing markup
   never breaks the rest of the page.
   ========================================================================== */
(function () {
  "use strict";

  /* ---- Sticky header + scroll shadow ------------------------------------ */
  const header = document.querySelector(".site-header");
  const onScrollHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  document.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---- Mobile menu -------------------------------------------------------- */
  const hamburger = document.querySelector(".hamburger");
  const navList = document.querySelector(".nav-list");
  if (hamburger && navList) {
    hamburger.addEventListener("click", () => {
      const open = navList.classList.toggle("is-open");
      hamburger.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    navList.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navList.classList.remove("is-open");
        hamburger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---- Active section highlight + journey line -------------------------- */
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-list a[href^='#']"));
  const journeyNodes = Array.from(document.querySelectorAll(".journey-line__node"));
  const journeyFill = document.querySelector(".journey-line__fill");

  function setActiveSection() {
    let currentId = sections[0] && sections[0].id;
    const scrollPos = window.scrollY + window.innerHeight * 0.35;

    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
    });

    const idx = sections.findIndex((s) => s.id === currentId);
    journeyNodes.forEach((node, i) => node.classList.toggle("is-active", i <= idx));

    if (journeyFill && sections.length > 1) {
      const pct = idx <= 0 ? 0 : (idx / (sections.length - 1)) * 100;
      journeyFill.style.height = pct + "%";
    }
  }
  document.addEventListener("scroll", setActiveSection, { passive: true });
  window.addEventListener("load", setActiveSection);

  /* ---- Back to top -------------------------------------------------------- */
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    document.addEventListener("scroll", () => {
      backToTop.classList.toggle("is-visible", window.scrollY > 700);
    }, { passive: true });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---- Reveal-on-scroll animation ----------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* stagger index for grouped reveals */
  document.querySelectorAll(".reveal-group").forEach((group) => {
    Array.from(group.children).forEach((child, i) => child.style.setProperty("--i", i));
  });

  /* ---- FAQ accordion ------------------------------------------------------- */
  document.querySelectorAll(".faq-item__q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const answer = item.querySelector(".faq-item__a");
      const isOpen = item.getAttribute("aria-expanded") === "true";

      document.querySelectorAll(".faq-item").forEach((other) => {
        other.setAttribute("aria-expanded", "false");
        other.querySelector(".faq-item__a").style.maxHeight = null;
      });

      if (!isOpen) {
        item.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  /* ---- Testimonials slider -------------------------------------------------- */
  const slider = document.querySelector(".testimonial-slider");
  if (slider) {
    const track = slider.querySelector(".testimonial-slides");
    const slides = Array.from(slider.querySelectorAll(".testimonial-slide"));
    const dotsWrap = slider.querySelector(".testimonial-dots");
    let index = 0;

    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
      if (i === 0) dot.classList.add("is-active");
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);
    });
    const dots = Array.from(dotsWrap.children);

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, di) => d.classList.toggle("is-active", di === index));
    }

    slider.querySelector(".testimonial-arrow--prev")?.addEventListener("click", () => goTo(index - 1));
    slider.querySelector(".testimonial-arrow--next")?.addEventListener("click", () => goTo(index + 1));

    let auto = setInterval(() => goTo(index + 1), 6500);
    slider.addEventListener("mouseenter", () => clearInterval(auto));
    slider.addEventListener("mouseleave", () => { auto = setInterval(() => goTo(index + 1), 6500); });
  }

  /* ---- Gallery lightbox ------------------------------------------------------ */
  const galleryItems = Array.from(document.querySelectorAll(".masonry__item"));
  const lightbox = document.querySelector(".lightbox");
  if (galleryItems.length && lightbox) {
    const frameLabel = lightbox.querySelector(".ph-media__label");
    let current = 0;

    function openLightbox(i) {
      current = i;
      frameLabel.textContent = galleryItems[current].dataset.label || "Gallery Image Placeholder";
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }
    function closeLightbox() {
      lightbox.classList.remove("is-open");
      document.body.style.overflow = "";
    }
    function step(delta) { openLightbox((current + delta + galleryItems.length) % galleryItems.length); }

    galleryItems.forEach((item, i) => item.addEventListener("click", () => openLightbox(i)));
    lightbox.querySelector(".lightbox__close").addEventListener("click", closeLightbox);
    lightbox.querySelector(".lightbox__prev").addEventListener("click", () => step(-1));
    lightbox.querySelector(".lightbox__next").addEventListener("click", () => step(1));
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  /* ---- Contact form -> mailto ------------------------------------------------- */
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const subject = contactForm.subject.value.trim() || "Website Contact Form";
      const message = contactForm.message.value.trim();

      const to = contactForm.dataset.recipient || "church@email.com";
      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
})();
