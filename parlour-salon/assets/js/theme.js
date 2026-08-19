/* =====================================================
   preeti BEAUTY parlour
   THEME
===================================================== */

"use strict";

function initTheme() {
  const themeBtn = document.getElementById("themeToggle");

  if (!themeBtn) return;

  const body = document.body;

  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    body.classList.add("dark");
  }

  themeBtn.addEventListener("click", () => {
    body.classList.toggle("dark");

    localStorage.setItem(
      "theme",
      body.classList.contains("dark") ? "dark" : "light",
    );
  });
}
