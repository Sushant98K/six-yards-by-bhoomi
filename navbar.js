(function initNavbar() {
  const hamburger = document.getElementById("hamburger");
  const overlay = document.getElementById("menuOverlay");
  const cartBtn = document.getElementById("cartBtn");

  if (!hamburger || !overlay || !cartBtn) return;

  function closeMenu() {
    hamburger.classList.remove("active");
    overlay.classList.remove("active");
    hamburger.style.color = "var(--text)";
    cartBtn.style.color = "var(--text)";
  }

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    overlay.classList.toggle("active");

    if (overlay.classList.contains("active")) {
      hamburger.style.color = "#fff";
      cartBtn.style.color = "#fff";
    } else {
      hamburger.style.color = "var(--text)";
      cartBtn.style.color = "var(--text)";
    }
  });

  // ESC to close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenu();
    }
  });
})();
