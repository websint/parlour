/* =====================================================
   preeti BEAUTY parlour
   GALLERY
   File : gallery.js
===================================================== */

"use strict";

/* ==========================================
   GALLERY DATA
========================================== */

const gallery = [
  /* ======================================
   Bridal
====================================== */

  {
    id: 1,
    category: "bridal",
    title: "Bridal Makeup Look 1",
    image: "assets/images/gallery/bridal-1.png",
  },

  {
    id: 2,
    category: "bridal",
    title: "Bridal Makeup Look 2",
    image: "assets/images/gallery/bridal-2.webp",
  },

  {
    id: 3,
    category: "bridal",
    title: "Bridal Makeup Look 3",
    image: "assets/images/gallery/bridal-3.webp",
  },

  {
    id: 4,
    category: "bridal",
    title: "Pre Bridal Package",
    image: "assets/images/gallery/pre-bridal.webp",
  },

  /* ======================================
   Hair
====================================== */

  {
    id: 5,
    category: "hair",
    title: "Hair Styling",
    image: "assets/images/gallery/hair-style-1.webp",
  },

  {
    id: 6,
    category: "hair",
    title: "Hair Coloring",
    image: "assets/images/gallery/hair-color.webp",
  },

  {
    id: 7,
    category: "hair",
    title: "Hair Spa",
    image: "assets/images/gallery/hair-spa.webp",
  },

  {
    id: 8,
    category: "hair",
    title: "Hair Smoothening",
    image: "assets/images/gallery/hair-smoothening.webp",
  },

  /* ======================================
   Makeup
====================================== */

  {
    id: 9,
    category: "makeup",
    title: "Party Makeup",
    image: "assets/images/gallery/party-makeup.webp",
  },

  {
    id: 10,
    category: "makeup",
    title: "HD Makeup",
    image: "assets/images/gallery/hd-makeup.webp",
  },

  {
    id: 11,
    category: "makeup",
    title: "Reception Makeup",
    image: "assets/images/gallery/reception-makeup.webp",
  },

  {
    id: 12,
    category: "makeup",
    title: "Engagement Makeup",
    image: "assets/images/gallery/engagement-makeup.webp",
  },
  /* ======================================
   Nail Art
====================================== */

  {
    id: 13,
    category: "nail",
    title: "Classic Nail Art",
    image: "assets/images/gallery/nail-art-1.webp",
  },

  {
    id: 14,
    category: "nail",
    title: "French Nail Art",
    image: "assets/images/gallery/nail-art-2.webp",
  },

  {
    id: 15,
    category: "nail",
    title: "Gel Nail Extension",
    image: "assets/images/gallery/nail-extension.webp",
  },

  {
    id: 16,
    category: "nail",
    title: "Bridal Nail Design",
    image: "assets/images/gallery/bridal-nail.webp",
  },

  /* ======================================
   Facial
====================================== */

  {
    id: 17,
    category: "facial",
    title: "Gold Facial",
    image: "assets/images/gallery/gold-facial.webp",
  },

  {
    id: 18,
    category: "facial",
    title: "Cleanup Treatment",
    image: "assets/images/gallery/cleanup.webp",
  },

  {
    id: 19,
    category: "facial",
    title: "De-Tan Facial",
    image: "assets/images/gallery/detan.webp",
  },

  {
    id: 20,
    category: "facial",
    title: "Skin Glow Facial",
    image: "assets/images/gallery/skin-glow.webp",
  },

  /* ======================================
   Before & After
====================================== */

  {
    id: 21,
    category: "bridal",
    title: "Bridal Before & After",
    image: "assets/images/gallery/before-after-1.webp",
  },

  {
    id: 22,
    category: "makeup",
    title: "Makeup Before & After",
    image: "assets/images/gallery/before-after-2.webp",
  },

  /* ======================================
   Salon Interior
====================================== */

  {
    id: 23,
    category: "all",
    title: "Salon Reception",
    image: "assets/images/gallery/salon-1.webp",
  },

  {
    id: 24,
    category: "all",
    title: "Beauty parlour Interior",
    image: "assets/images/gallery/salon-2.webp",
  },
];
/* =====================================================
   CREATE GALLERY ITEM
===================================================== */

function createGalleryItem(item) {
  return `

    <article class="gallery-item">

        <img
            src="${item.image}"
            alt="${item.title}"
            loading="lazy">

        <div
            class="gallery-overlay"
            data-image="${item.image}"
            data-title="${item.title}">

            <i class="fa-solid fa-expand"></i>

            <h4>${item.title}</h4>

        </div>

    </article>

    `;
}

/* =====================================================
   RENDER GALLERY
===================================================== */

function renderGallery(category = "all") {
  const container = document.getElementById("galleryContainer");

  if (!container) return;

  let filtered;

  if (category === "all") {
    filtered = gallery;
  } else {
    filtered = gallery.filter((item) => item.category === category);
  }

  if (filtered.length === 0) {
    container.innerHTML = `

        <div class="empty-gallery">

            <h2>No Images Found</h2>

        </div>

        `;

    return;
  }

  container.innerHTML = filtered

    .map(createGalleryItem)

    .join("");

  bindGalleryEvents();
}

/* =====================================================
   FILTER TABS
===================================================== */

function initializeGalleryTabs() {
  const tabs = document.querySelectorAll(".gallery-tab");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((button) => {
        button.classList.remove("active");
      });

      tab.classList.add("active");

      renderGallery(tab.dataset.category);
    });
  });
}

/* =====================================================
   LIGHTBOX
===================================================== */

function bindGalleryEvents() {
  const modal = document.getElementById("galleryModal");

  const preview = document.getElementById("galleryPreview");

  const close = document.getElementById("galleryClose");

  document

    .querySelectorAll(".gallery-overlay")

    .forEach((item) => {
      item.addEventListener("click", () => {
        preview.src = item.dataset.image;

        preview.alt = item.dataset.title;

        modal.classList.add("show");
      });
    });

  close.onclick = () => {
    modal.classList.remove("show");
  };

  modal.onclick = (event) => {
    if (event.target === modal) {
      modal.classList.remove("show");
    }
  };

  document.onkeydown = (event) => {
    if (event.key === "Escape") {
      modal.classList.remove("show");
    }
  };
}

/* =====================================================
   INIT
===================================================== */

function initGallery() {
  renderGallery();

  initializeGalleryTabs();
}
