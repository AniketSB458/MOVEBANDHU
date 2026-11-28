export function initAnimations() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;

  // 1. Hero entrance trigger
  function triggerHeroEntrance() {
    if (!document.body.classList.contains("hero-ready")) {
      document.body.classList.add("hero-ready");
    }
  }

  const loader = document.querySelector(".page-loader");
  if (!loader || reduceMotion) {
    triggerHeroEntrance();
  } else {
    const loaderObserver = new MutationObserver(() => {
      if (loader.classList.contains("is-done")) {
        window.setTimeout(triggerHeroEntrance, 80);
        loaderObserver.disconnect();
      }
    });
    loaderObserver.observe(loader, { attributes: true, attributeFilter: ["class"] });
    window.setTimeout(triggerHeroEntrance, 1200);
  }

  // 2. Scroll Progress Bar & Header Scrolled State
  const progressBar = document.querySelector("#scroll-progress");
  const siteHeader = document.querySelector(".site-header");

  let ticking = false;
  function handleScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar && docHeight > 0) {
        const progress = Math.min(Math.max(scrollY / docHeight, 0), 1);
        progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (siteHeader) {
        siteHeader.classList.toggle("is-scrolled", scrollY > 25);
      }
      ticking = false;
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 3. Staggered Intersection Observer for Reveal Elements
  const revealItems = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((element) => element.classList.add("is-visible"));
  } else {
    const gridSelectors = [".service-grid", ".process-grid", ".why-grid", ".gallery-grid"];
    gridSelectors.forEach((selector) => {
      const grid = document.querySelector(selector);
      if (!grid) return;
      const children = Array.from(grid.querySelectorAll(".reveal"));
      children.forEach((child, index) => {
        const delay = (index % 4) * 0.075;
        child.style.setProperty("--reveal-delay", `${delay.toFixed(3)}s`);
      });
    });

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });

    revealItems.forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight + 40) {
        element.classList.add("is-visible");
      } else {
        observer.observe(element);
      }
    });
  }

  // 4. Interactive 3D Card Hover & Dynamic Glare (Desktop fine pointer only)
  if (isFinePointer && !reduceMotion) {
    const tiltCards = document.querySelectorAll(".service-card, .process-step, .why-card");

    tiltCards.forEach((card) => {
      card.classList.add("has-glare");
      let glare = card.querySelector(".card-glare");
      if (!glare) {
        glare = document.createElement("div");
        glare.className = "card-glare";
        glare.setAttribute("aria-hidden", "true");
        card.appendChild(glare);
      }

      let rafId = null;

      card.addEventListener("pointermove", (event) => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const tiltX = -((y - centerY) / centerY) * 3.5;
          const tiltY = ((x - centerX) / centerX) * 3.5;

          card.style.setProperty("--mouse-x", `${((x / rect.width) * 100).toFixed(1)}%`);
          card.style.setProperty("--mouse-y", `${((y / rect.height) * 100).toFixed(1)}%`);
          card.style.transform = `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-4px)`;
        });
      }, { passive: true });

      card.addEventListener("pointerleave", () => {
        if (rafId) cancelAnimationFrame(rafId);
        card.style.transform = "";
      });
    });
  }
}
