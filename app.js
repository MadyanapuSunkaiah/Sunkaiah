/* Simplified initializer for separate pages
   Initializes only features present on each page (particles, typewriter, stats, tech bars, projects, contact)
*/
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const cursorGlow = document.getElementById("cursorGlow");
    if (cursorGlow) {
      document.addEventListener("mousemove", (e) => {
        cursorGlow.style.left = e.clientX + "px";
        cursorGlow.style.top = e.clientY + "px";
      });
    }

    const navbar =
      document.getElementById("navbar") || document.querySelector(".navbar");
    if (navbar) {
      window.addEventListener("scroll", () =>
        navbar.classList.toggle("scrolled", window.scrollY > 20),
      );
    }

    const hamburger = document.getElementById("hamburger");
    const navLinks =
      document.getElementById("navLinks") ||
      document.querySelector(".nav-links");
    if (hamburger && navLinks) {
      hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("open");
        navLinks.classList.toggle("open");
      });
    }

    // Highlight current page link
    document.querySelectorAll(".nav-links a").forEach((a) => {
      try {
        const href = a.getAttribute("href") || "";
        if (
          href &&
          href.split("/").pop() === location.pathname.split("/").pop()
        )
          a.classList.add("active");
      } catch (e) {}
    });

    if (document.getElementById("particles")) createParticles();
    if (document.getElementById("typewriter")) runTypewriter();
    if (document.querySelectorAll(".stat-num[data-target]").length)
      animateStats();
    if (document.querySelectorAll(".tech-fill").length) animateTechBars();
    if (document.querySelectorAll(".project-card").length) initProjs();
    if (document.getElementById("contactForm")) initContact();
  });

  function createParticles() {
    const container = document.getElementById("particles");
    if (!container) return;
    const colors = ["#6366f1", "#06b6d4", "#8b5cf6", "#f59e0b", "#10b981"];
    for (let i = 0; i < 40; i++) {
      const p = document.createElement("div");
      p.className = "particle";
      const size = Math.random() * 4 + 1;
      const color = colors[Math.floor(Math.random() * colors.length)];
      p.style.cssText = `width:${size}px;height:${size}px;background:${color};left:${Math.random() * 100}%;animation-duration:${Math.random() * 12 + 8}s;animation-delay:${Math.random() * -15}s;box-shadow:0 0 ${size * 3}px ${color};`;
      container.appendChild(p);
    }
  }

  const typewriterWords = [
    "Data Analyst",
    "Python Developer",
    "Data Storyteller",
    "Problem Solver",
    "Juniour Data Scientist",
  ];
  let twIndex = 0,
    twPos = 0,
    twDel = false;
  function runTypewriter() {
    const el = document.getElementById("typewriter");
    if (!el) return;
    const word = typewriterWords[twIndex];
    el.textContent = twDel
      ? word.substring(0, twPos--)
      : word.substring(0, twPos++);
    let delay = twDel ? 60 : 120;
    if (!twDel && twPos > word.length) {
      delay = 1400;
      twDel = true;
    }
    if (twDel && twPos < 0) {
      twDel = false;
      twIndex = (twIndex + 1) % typewriterWords.length;
      twPos = 0;
      delay = 300;
    }
    setTimeout(runTypewriter, delay);
  }

  function animateStats() {
    document.querySelectorAll(".stat-num[data-target]").forEach((el) => {
      const target = +el.dataset.target;
      let current = 0;
      const step = Math.max(1, Math.floor(target / 35));
      const t = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current;
        if (current >= target) clearInterval(t);
      }, 40);
    });
  }

  function animateTechBars() {
    setTimeout(() => {
      document.querySelectorAll(".tech-fill").forEach((bar) => {
        const w = bar.dataset.width || bar.getAttribute("data-width") || "70";
        bar.style.width = w + "%";
      });
    }, 300);
  }

  function initProjs() {
    document.querySelectorAll(".project-card").forEach((card, i) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(30px)";
      setTimeout(() => {
        card.style.transition = "opacity .5s ease, transform .5s ease";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, i * 140);
    });
  }

  function initContact() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    const success = document.getElementById("formSuccess");
    const submitBtn = document.getElementById("submitBtn");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name ? form.name.value.trim() : "";
      const email = form.email ? form.email.value.trim() : "";
      const msg = form.message
        ? form.message.value.trim()
        : form.querySelector("textarea")
          ? form.querySelector("textarea").value.trim()
          : "";
      if (!name || !email || !msg || !email.includes("@")) {
        if (form.querySelector("input"))
          form
            .querySelectorAll("input,textarea")
            .forEach(
              (i) => (i.style.borderColor = i.value.trim() ? "" : "#ef4444"),
            );
        return;
      }
      const btnText = submitBtn && submitBtn.querySelector(".btn-text");
      if (btnText) btnText.textContent = "Sending…";
      if (submitBtn) submitBtn.disabled = true;
      setTimeout(() => {
        form.reset();
        if (submitBtn) submitBtn.disabled = false;
        if (btnText) btnText.textContent = "Send Message";
        if (success) {
          success.classList.add("show");
          setTimeout(() => success.classList.remove("show"), 4000);
        }
      }, 1200);
    });
  }
})();
