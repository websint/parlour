/* =====================================================
   preeti BEAUTY parlour
   PRODUCTS
   File : products.js
===================================================== */

"use strict";

/* ==========================================
   PRODUCTS DATA
========================================== */

const products = [
  /* ======================================
   Hair Care
====================================== */

  {
    id: 1,
    category: "hair",
    title: "L'Oréal Shampoo",
    image: "assets/images/products/loreal-shampoo.webp",
    price: 899,
    offer: 699,
    badge: "22% OFF",
  },

  /* ======================================
   Skin Care
====================================== */

  {
    id: 6,
    category: "skin",
    title: "Face Wash",
    image: "assets/images/products/face-wash.webp",
    price: 499,
    offer: 349,
    badge: "30% OFF",
  },

  /* ======================================
   Makeup
====================================== */

  {
    id: 11,
    category: "makeup",
    title: "HD Foundation",
    image: "assets/images/products/foundation.webp",
    price: 1499,
    offer: 1199,
    badge: "Premium",
  },

  /* ======================================
   Nail Care
====================================== */

  {
    id: 16,
    category: "nail",
    title: "Cuticle Oil",
    image: "assets/images/products/cuticle-oil.webp",
    price: 499,
    offer: 349,
    badge: "Popular",
  },

  /* ======================================
   Bridal Kit
====================================== */

  {
    id: 20,
    category: "bridal",
    title: "Bridal Makeup Kit",
    image: "assets/images/products/bridal-kit.webp",
    price: 14999,
    offer: 11999,
    badge: "Premium",
  },

  /* ======================================
   Beauty Accessories
====================================== */

  {
    id: 23,
    category: "makeup",
    title: "Beauty Blender",
    image: "assets/images/products/beauty-blender.webp",
    price: 599,
    offer: 449,
    badge: "Popular",
  },
];
/* =====================================================
   CREATE PRODUCT CARD
===================================================== */

function createProductCard(product) {
  return `

    <article class="product-card">

        <div class="product-image">

            <img
                src="${product.image}"
                alt="${product.title}"
                loading="lazy">

            <span class="product-badge">

                ${product.badge}

            </span>

        </div>

        <div class="product-content">

            <h3>

                ${product.title}

            </h3>

            <div class="product-price">

                <span class="old-price">

                    ₹${product.price}

                </span>

                <span class="new-price">

                    ₹${product.offer}

                </span>

            </div>

            <div class="product-actions">

                <button
                    class="buy-btn"
                    onclick="buyProduct('${product.title}')">

                    Buy Now

                </button>

                <button
                    class="product-whatsapp"
                    onclick="productWhatsapp('${product.title}')">

                    <i class="fa-brands fa-whatsapp"></i>

                </button>

            </div>

        </div>

    </article>

    `;
}

/* =====================================================
   RENDER PRODUCTS
===================================================== */

function renderProducts(category = "all") {
  const container = document.getElementById("productsContainer");

  if (!container) return;

  let filtered = products;

  if (category !== "all") {
    filtered = products.filter((product) => product.category === category);
  }

  if (filtered.length === 0) {
    container.innerHTML = `

        <div class="empty-products">

            <h2>No Product Available</h2>

        </div>

        `;

    return;
  }

  container.innerHTML = filtered

    .map(createProductCard)

    .join("");
}

/* =====================================================
   PRODUCT FILTER
===================================================== */

function initializeProductTabs() {
  const tabs = document.querySelectorAll(".product-tab");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((button) => {
        button.classList.remove("active");
      });

      tab.classList.add("active");

      renderProducts(tab.dataset.category);
    });
  });
}

/* =====================================================
   BUY PRODUCT
===================================================== */

function buyProduct(product) {
  document

    .querySelector("#contact")

    ?.scrollIntoView({
      behavior: "smooth",
    });
}

/* =====================================================
   WHATSAPP INQUIRY
===================================================== */

function productWhatsapp(product) {
  const phone = "91829206601";

  const message = `Hello,

I want to buy

${product}

Please send me details.`;

  window.open(
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,

    "_blank",
  );
}

/* =====================================================
   INITIALIZE
===================================================== */

function initProducts() {
  renderProducts();

  initializeProductTabs();
}
