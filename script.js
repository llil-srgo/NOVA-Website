document.documentElement.classList.add("js");

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle?.addEventListener("click", () => {
  const open = menuToggle.classList.toggle("active");
  nav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle?.classList.remove("active");
    menuToggle?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`;
  revealObserver.observe(element);
});

const reviews = [...document.querySelectorAll(".review")];
const currentReview = document.querySelector("#current-review");
let activeReview = 0;

function showReview(index) {
  reviews.forEach((review, position) => review.classList.toggle("active", position === index));
  if (currentReview) currentReview.textContent = String(index + 1).padStart(2, "0");
}

document.querySelector(".slider-prev")?.addEventListener("click", () => {
  activeReview = (activeReview - 1 + reviews.length) % reviews.length;
  showReview(activeReview);
});

document.querySelector(".slider-next")?.addEventListener("click", () => {
  activeReview = (activeReview + 1) % reviews.length;
  showReview(activeReview);
});

const modal = document.querySelector("#project-modal");
const modalTitle = document.querySelector("#modal-title");
const modalDescription = document.querySelector("#modal-description");
const projectDetails = {
  AERON: "Комплексна трансформація сайту технологічного бренду: стратегія, адаптивний UI-дизайн і розробка ключових сторінок.",
  NOIR: "Витончена айдентика преміального бренду: позиціонування, логотип, кольорова система та елементи візуальної комунікації.",
  Pulse: "Продуктовий цифровий досвід для сфери здоров’я: UX-дослідження, прототипування та сучасний інтерфейс."
};

document.querySelectorAll(".project-card").forEach((card) => {
  card.querySelectorAll(".project-preview, .project-open").forEach((button) => {
    button.addEventListener("click", () => {
      const title = card.querySelector("h3").textContent;
      modalTitle.textContent = title;
      modalDescription.textContent = projectDetails[title] || "Опис цього проєкту.";
      if (typeof modal.showModal === "function") {
        modal.showModal();
        document.body.classList.add("modal-open");
      }
    });
  });
});

document.querySelector(".modal-close")?.addEventListener("click", () => {
  modal.close();
  document.body.classList.remove("modal-open");
});

modal?.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.close();
    document.body.classList.remove("modal-open");
  }
});

modal?.addEventListener("close", () => document.body.classList.remove("modal-open"));

const contactForm = document.querySelector("#contact-form");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = contactForm.querySelector(".form-status");
  const submitButton = contactForm.querySelector(".submit-button");
  submitButton.disabled = true;
  submitButton.textContent = "Надсилання...";
  window.setTimeout(() => {
    status.textContent = "Дякуємо! Ваш запит надіслано. Ми зв’яжемося з вами найближчим часом.";
    submitButton.disabled = false;
    submitButton.innerHTML = "Надіслати запит <span>↗</span>";
    contactForm.reset();
  }, 700);
});

document.querySelector("#year").textContent = new Date().getFullYear();
