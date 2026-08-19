/* =====================================================
   preeti BEAUTY parlour
   NAVBAR
   File : assets/js/navbar.js
===================================================== */

"use strict";

function initNavbar() {
  const navbar = document.querySelector(".navbar");
  const menu = document.querySelector(".nav-menu");
  const toggle = document.getElementById("menuToggle");
  const dropdown = document.querySelector(".dropdown");
  const links = document.querySelectorAll(".nav-menu a");

  if (!navbar || !menu || !toggle) return;

  /* ===========================
       Mobile Menu
    =========================== */

  toggle.addEventListener("click", () => {
    menu.classList.toggle("active");
    toggle.classList.toggle("active");
    document.body.classList.toggle("menu-open");
  });

  /* ===========================
       Close Menu After Click
    =========================== */

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      // Mobile me Services dropdown par menu band mat karo
      if (window.innerWidth <= 992 && link.closest(".dropdown")) {
        return;
      }

      menu.classList.remove("active");
      toggle.classList.remove("active");
      document.body.classList.remove("menu-open");
    });
  });

  /* ===========================
       Mobile Dropdown
    =========================== */

  if (dropdown) {
    const dropdownLink = dropdown.querySelector("a");

    if (dropdownLink && window.innerWidth <= 992) {
      dropdownLink.addEventListener("click", function (e) {
        e.preventDefault();

        dropdown.classList.toggle("active");
      });
    }
  }

  /* ===========================
       Sticky Shadow
    =========================== */

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.08)";
    } else {
      navbar.style.boxShadow = "none";
    }
  });

  /* ===========================
       Active Menu
    =========================== */

  const sections = document.querySelectorAll("section");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const top = section.offsetTop - 120;

      if (window.scrollY >= top) {
        current = section.getAttribute("id");
      }
    });

    links.forEach((link) => {
      link.classList.remove("active");

      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });

  /* ===========================
       ESC Close
    =========================== */

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      menu.classList.remove("active");
      toggle.classList.remove("active");
      document.body.classList.remove("menu-open");
    }
  });

  /* ===========================
       Outside Click
    =========================== */

  document.addEventListener("click", (e) => {
    if (
      window.innerWidth <= 992 &&
      !menu.contains(e.target) &&
      !toggle.contains(e.target)
    ) {
      menu.classList.remove("active");
      toggle.classList.remove("active");
      document.body.classList.remove("menu-open");
    }
  });
}
// Mobile Services Dropdown
// const dropdowns = document.querySelectorAll(".dropdown");

// dropdowns.forEach((dropdown) => {
//   const link = dropdown.querySelector("a");

//   link.addEventListener("click", function (e) {
//     if (window.innerWidth <= 992) {
//       e.preventDefault();

//       dropdown.classList.toggle("active");
//     }
//   });
// });
