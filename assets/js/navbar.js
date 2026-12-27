const toggle = document.querySelector(".menu-toggle")

if (toggle) {
  const menu = document.getElementById(toggle.getAttribute("aria-controls"))
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true"

  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false")
  }

  toggle.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", String(!isOpen()))
  })

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && isOpen()) {
      closeMenu()
      toggle.focus()
    }
  })

  document.addEventListener("focusin", event => {
    if (isOpen() && event.target !== toggle && !menu.contains(event.target)) {
      closeMenu()
    }
  })

  // The homepage switches to its separate desktop links at 640px.
  const desktop = window.matchMedia(document.querySelector(".profile-pic")
    ? "(min-width: 640px)"
    : "(min-width: 1024px)")
  desktop.addEventListener("change", closeMenu)
}
