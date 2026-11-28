import { initMovingTeamScene } from "./three-scene.js?v=movebandhu-v6";
import { initAnimations } from "./animations.js?v=movebandhu-v6";
import { getTranslation, initLocalization } from "./localization.js?v=professional-indian-photos";

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const enquiryForm = document.querySelector("#enquiry-form");
const formResponse = document.querySelector("#form-response");
const whatsappNumber = "919860269423";
const floatingBrands = document.querySelectorAll(".brand");

document.body.classList.add("js-ready");
document.querySelector("#current-year").textContent = String(new Date().getFullYear());
initLocalization();

function closeMenu() {
  document.body.classList.remove("nav-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", getTranslation("menuOpen"));
}

menuToggle?.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", getTranslation(isOpen ? "menuClose" : "menuOpen"));
});

navLinks?.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("a")) closeMenu();
});

document.querySelectorAll('a[href="#top"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    closeMenu();
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.body.classList.contains("nav-open")) {
    closeMenu();
    menuToggle?.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) closeMenu();
}, { passive: true });

const headerBrandName = document.querySelector(".site-header .brand-name");
const brandChars = [];

if (headerBrandName) {
  const text = headerBrandName.textContent ?? "";
  headerBrandName.textContent = "";
  [...text].forEach((char) => {
    const span = document.createElement("span");
    span.className = "brand-char";
    span.setAttribute("aria-hidden", "true");
    span.textContent = char;
    headerBrandName.appendChild(span);
    if (char.trim()) brandChars.push(span);
  });
}

if (window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let waveRaf = null;
  let lastPointerX = 0;
  let lastPointerY = 0;

  function applyWave(elements, reach, maxLift, maxRot) {
    const rects = elements.map((el) => el.getBoundingClientRect());
    elements.forEach((charEl, index) => {
      const rect = rects[index];
      const charX = rect.left + rect.width / 2;
      const charY = rect.top + rect.height / 2;
      const dx = lastPointerX - charX;
      const dy = lastPointerY - charY;
      const dist = Math.hypot(dx, dy);

      if (dist < reach) {
        const proximity = Math.pow(1 - dist / reach, 1.5);
        const waveY = (Math.sin(dx * 0.065 + index * 0.45) * (maxLift * 0.5) - maxLift) * proximity;
        const waveX = (-dx / reach) * (maxLift * 0.5) * proximity;
        const rot = (-dx / reach) * maxRot * proximity;
        const scale = 1 + 0.14 * proximity;
        charEl.style.transform = `translate3d(${waveX.toFixed(2)}px, ${waveY.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        charEl.classList.toggle("is-waving", proximity > 0.25);
      } else if (charEl.style.transform) {
        charEl.style.transform = "";
        charEl.classList.remove("is-waving");
      }
    });
  }

  function updateWaveEffects() {
    waveRaf = null;
    floatingBrands.forEach((brand) => {
      const rect = brand.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distanceX = lastPointerX - centerX;
      const distanceY = lastPointerY - centerY;
      const reach = 180;
      const influence = Math.max(0, 1 - Math.hypot(distanceX, distanceY) / reach);

      brand.style.setProperty("--brand-x", `${(distanceX / reach * 7 * influence).toFixed(2)}px`);
      brand.style.setProperty("--brand-y", `${(distanceY / reach * 5 * influence).toFixed(2)}px`);
      brand.style.setProperty("--brand-r", `${(distanceX / reach * 3 * influence).toFixed(2)}deg`);
    });

    applyWave(brandChars, 150, 8.5, 14);
  }

  document.addEventListener("pointermove", (event) => {
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    if (!waveRaf) {
      waveRaf = requestAnimationFrame(updateWaveEffects);
    }
  }, { passive: true });

  document.addEventListener("pointerleave", () => {
    if (waveRaf) {
      cancelAnimationFrame(waveRaf);
      waveRaf = null;
    }
    floatingBrands.forEach((brand) => {
      brand.style.setProperty("--brand-x", "0px");
      brand.style.setProperty("--brand-y", "0px");
      brand.style.setProperty("--brand-r", "0deg");
    });
    brandChars.forEach((charEl) => {
      charEl.style.transform = "";
      charEl.classList.remove("is-waving");
    });
  });
}

enquiryForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!(enquiryForm instanceof HTMLFormElement) || !enquiryForm.reportValidity()) return;

  const data = new FormData(enquiryForm);
  const name = String(data.get("name") ?? "").trim();
  const phone = String(data.get("phone") ?? "").trim();
  const pickup = String(data.get("pickup") ?? "").trim();
  const destination = String(data.get("destination") ?? "").trim();
  const shifting = String(data.get("shifting") ?? "").trim();
  const date = String(data.get("date") ?? "").trim();
  const requirements = String(data.get("requirements") ?? "").trim();
  const message = [
    "Hello MoveBandhu, I would like to enquire about a move.",
    `Name: ${name}`,
    `Mobile: ${phone}`,
    `Pickup: ${pickup}`,
    `Destination: ${destination}`,
    `Type of shifting: ${shifting}`,
    `Preferred date: ${date || "Not specified"}`,
    `Additional requirements: ${requirements || "None"}`
  ].join("\n");

  formResponse?.classList.remove("is-error");
  if (formResponse) {
    formResponse.dataset.name = name;
    formResponse.textContent = getTranslation("formSuccess", name);
  }

  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

initAnimations();
initMovingTeamScene();

function finishLoader() {
  const loader = document.querySelector(".page-loader");
  if (loader && !loader.classList.contains("is-done")) {
    loader.classList.add("is-done");
  }
  document.body.classList.add("hero-ready");
}

window.addEventListener("load", () => {
  window.setTimeout(finishLoader, 180);
}, { once: true });

window.setTimeout(finishLoader, 2400);
