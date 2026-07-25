(function () {
  "use strict";

  const views = Array.from(document.querySelectorAll(".view"));
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  const menuButton = document.getElementById("menuButton");
  const themeButton = document.getElementById("themeButton");
  const toast = document.getElementById("toast");
  let toastTimer;

  function closeMenu() {
    sidebar.classList.remove("open");
    backdrop.classList.remove("show");
    menuButton.setAttribute("aria-expanded", "false");
  }

  function showView(id, updateHash) {
    const target = document.getElementById(id) || document.getElementById("dashboard");
    views.forEach((view) => view.classList.toggle("active", view === target));
    document.querySelectorAll(".nav-item").forEach((link) => {
      link.classList.toggle("active", link.dataset.nav === target.id);
    });
    if (updateHash) history.replaceState(null, "", "#" + target.id);
    document.title = "ATOS — " + target.querySelector("h1").textContent.replace("👋", "").trim();
    window.scrollTo({ top: 0, behavior: "smooth" });
    closeMenu();
  }

  function showToast() {
    clearTimeout(toastTimer);
    toast.classList.add("show");
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  navLinks.forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault();
    showView(link.dataset.nav, true);
  }));

  document.querySelectorAll("[data-demo-action]").forEach((button) => {
    button.addEventListener("click", showToast);
  });

  menuButton.addEventListener("click", () => {
    const open = sidebar.classList.toggle("open");
    backdrop.classList.toggle("show", open);
    menuButton.setAttribute("aria-expanded", String(open));
  });
  backdrop.addEventListener("click", closeMenu);

  themeButton.addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme === "escuro";
    document.documentElement.dataset.theme = dark ? "claro" : "escuro";
    themeButton.textContent = dark ? "☾" : "☀";
  });

  showView(location.hash.slice(1) || "dashboard", false);
})();
