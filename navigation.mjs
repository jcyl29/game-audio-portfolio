export function initNavigation() {
  const navigation = document.querySelector(".navigation");
  const toggle = navigation.querySelector(".menu-toggle");
  const menu = navigation.querySelector("nav");

  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }

  toggle.addEventListener("click", () => setMenu(menu.hidden));

  document.addEventListener("click", (event) => {
    if (!navigation.contains(event.target) || event.target.closest("nav a")) {
      setMenu(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });
}
