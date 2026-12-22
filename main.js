// Small enhancements only: every page is readable without this file.

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");
if (toggle && nav) {
  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  nav.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

// Full or half batch: each amount carries its halved text in data-half
const amounts = document.querySelectorAll("[data-half]");
amounts.forEach((el) => { el.dataset.full = el.textContent; });
const batchButtons = document.querySelectorAll(".batch button");
batchButtons.forEach((button) => {
  button.addEventListener("click", () => {
    amounts.forEach((el) => { el.textContent = el.dataset[button.dataset.size]; });
    batchButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  });
});
