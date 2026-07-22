const menuButton = document.querySelector(".menu-button");
const mobileNav = document.querySelector(".mobile-nav");
const artType = document.querySelector("#artType");
const sizeChoice = document.querySelector("#sizeChoice");
const priceEstimate = document.querySelector("#priceEstimate");
const form = document.querySelector(".commission-form");
const formNote = document.querySelector("#formNote");

const ranges = {
  "Memory Portrait": { small: "$140 - $240", medium: "$230 - $390", large: "$420 - $680" },
  "Pet Heirloom": { small: "$115 - $190", medium: "$210 - $340", large: "$380 - $590" },
  "Wedding Story": { small: "$180 - $320", medium: "$310 - $520", large: "$560 - $850" },
  "Room-Soul Canvas": { small: "$210 - $360", medium: "$390 - $640", large: "$720 - $1,100" },
};

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function updateEstimate() {
  priceEstimate.textContent = ranges[artType.value][sizeChoice.value];
}

menuButton.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

mobileNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    mobileNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll("[data-package]").forEach((button) => {
  button.addEventListener("click", () => {
    artType.value = button.dataset.package;
    updateEstimate();
    document.querySelector("#commission").scrollIntoView({ behavior: "smooth" });
  });
});

[artType, sizeChoice].forEach((control) => control.addEventListener("change", updateEstimate));

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const firstName = String(data.get("name") || "there").trim().split(/\s+/)[0];
  formNote.textContent = `Thank you, ${firstName}. Your ${data.get("artType")} request is ready to connect to email, WhatsApp, or checkout.`;
});

updateEstimate();
refreshIcons();
