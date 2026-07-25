(function () {
  "use strict";
  const views = Array.from(document.querySelectorAll(".f-view"));
  const navButtons = Array.from(document.querySelectorAll("[data-fnav]"));
  const bottomButtons = Array.from(document.querySelectorAll(".f-bottom [data-fnav]"));
  const toast = document.getElementById("fToast");
  let timer;

  function showView(id, changeHash) {
    const target = document.getElementById(id) || document.getElementById("inicio");
    views.forEach((view) => view.classList.toggle("active", view === target));
    bottomButtons.forEach((button) => button.classList.toggle("active", button.dataset.fnav === target.id));
    if (changeHash) history.replaceState(null, "", "#" + target.id);
    document.title = target.id === "inicio" ? "Atos dos Fiéis — Demonstração" : target.querySelector("h1").textContent + " — Atos dos Fiéis";
    window.scrollTo({ top: 0, behavior: changeHash ? "smooth" : "auto" });
  }

  function showToast() {
    clearTimeout(timer);
    toast.classList.add("show");
    timer = setTimeout(() => toast.classList.remove("show"), 2500);
  }

  navButtons.forEach((button) => button.addEventListener("click", (event) => {
    event.preventDefault();
    showView(button.dataset.fnav, true);
  }));
  document.querySelectorAll("[data-demo-action]").forEach((button) => button.addEventListener("click", showToast));
  showView(location.hash.slice(1) || "inicio", false);
})();
