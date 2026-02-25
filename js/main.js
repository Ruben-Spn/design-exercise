import "../src/scss/main.scss";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

const header = document.querySelector(".site-header-wrapper");
let lastScrollY = 0;
const scrollThreshold = 150;

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;

  if (currentScrollY > scrollThreshold && currentScrollY > lastScrollY) {
    header.classList.add("site-header-wrapper--hidden");
    header.classList.remove("site-header-wrapper--visible");
  } else {
    header.classList.remove("site-header-wrapper--hidden");

    if (currentScrollY > scrollThreshold) {
      header.classList.add("site-header-wrapper--visible");
    } else {
      header.classList.remove("site-header-wrapper--visible");
    }
  }

  lastScrollY = currentScrollY;
});

document.querySelectorAll(".faq-section__item").forEach((item) => {
  const header = item.querySelector(".faq-section__item-header");
  const toggle = () => {
    const isOpen = item.classList.toggle("faq-section__item--open");
    item.setAttribute("aria-expanded", isOpen);
    if (isOpen) {
      document.querySelectorAll(".faq-section__item").forEach((other) => {
        if (other !== item) {
          other.classList.remove("faq-section__item--open");
          other.setAttribute("aria-expanded", "false");
        }
      });
    }
  };
  header.addEventListener("click", toggle);
  item.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  });
});
