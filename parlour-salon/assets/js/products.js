/* =====================================================
   PRITI BEAUTY STUDIO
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

  {
    id: 2,
    category: "hair",
    title: "L'Oréal Conditioner",
    image: "assets/images/products/loreal-conditioner.webp",
    price: 799,
    offer: 599,
    badge: "Popular",
  },

  {
    id: 3,
    category: "hair",
    title: "Hair Serum",
    image: "assets/images/products/hair-serum.webp",
    price: 999,
    offer: 749,
    badge: "Best Seller",
  },

  {
    id: 4,
    category: "hair",
    title: "Hair Spa Cream",
    image: "assets/images/products/hair-spa.webp",
    price: 1299,
    offer: 999,
    badge: "Premium",
  },

  {
    id: 5,
    category: "hair",
    title: "Hair Mask",
    image: "assets/images/products/hair-mask.webp",
    price: 1099,
    offer: 849,
    badge: "Trending",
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

  {
    id: 7,
    category: "skin",
    title: "Moisturizer",
    image: "assets/images/products/moisturizer.webp",
    price: 699,
    offer: 499,
    badge: "Hot",
  },

  {
    id: 8,
    category: "skin",
    title: "Sunscreen SPF 50",
    image: "assets/images/products/sunscreen.webp",
    price: 799,
    offer: 599,
    badge: "Daily Care",
  },

  {
    id: 9,
    category: "skin",
    title: "Vitamin C Serum",
    image: "assets/images/products/vitamin-c.webp",
    price: 1199,
    offer: 899,
    badge: "Trending",
  },

  {
    id: 10,
    category: "skin",
    title: "Night Cream",
    image: "assets/images/products/night-cream.webp",
    price: 999,
    offer: 749,
    badge: "Special",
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

  {
    id: 12,
    category: "makeup",
    title: "Compact Powder",
    image: "assets/images/products/compact.webp",
    price: 899,
    offer: 699,
    badge: "Offer",
  },

  {
    id: 13,
    category: "makeup",
    title: "Lipstick Set",
    image: "assets/images/products/lipstick.webp",
    price: 1299,
    offer: 999,
    badge: "Popular",
  },

  {
    id: 14,
    category: "makeup",
    title: "Eye Shadow Palette",
    image: "assets/images/products/eyeshadow.webp",
    price: 1599,
    offer: 1299,
    badge: "Best Seller",
  },

  {
    id: 15,
    category: "makeup",
    title: "Makeup Brush Kit",
    image: "assets/images/products/brush-kit.webp",
    price: 1799,
    offer: 1399,
    badge: "Professional",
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

  {
    id: 17,
    category: "nail",
    title: "Nail Polish Set",
    image: "assets/images/products/nail-polish.webp",
    price: 999,
    offer: 749,
    badge: "Trending",
  },

  {
    id: 18,
    category: "nail",
    title: "Nail Care Kit",
    image: "assets/images/products/nail-care-kit.webp",
    price: 1499,
    offer: 1199,
    badge: "Premium",
  },

  {
    id: 19,
    category: "nail",
    title: "Nail Remover",
    image: "assets/images/products/nail-remover.webp",
    price: 399,
    offer: 299,
    badge: "Daily Use",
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

  {
    id: 21,
    category: "bridal",
    title: "Bridal Skin Care Kit",
    image: "assets/images/products/bridal-skincare.webp",
    price: 6999,
    offer: 5499,
    badge: "Best Seller",
  },

  {
    id: 22,
    category: "bridal",
    title: "Bridal Hair Care Kit",
    image: "assets/images/products/bridal-hair-kit.webp",
    price: 5999,
    offer: 4699,
    badge: "Special",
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

  {
    id: 24,
    category: "makeup",
    title: "Makeup Sponge Set",
    image: "assets/images/products/sponge-set.webp",
    price: 699,
    offer: 549,
    badge: "Offer",
  },

  {
    id: 25,
    category: "makeup",
    title: "Professional Mirror",
    image: "assets/images/products/pro-mirror.webp",
    price: 2499,
    offer: 1999,
    badge: "Luxury",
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
  const phone = "917482036507";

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
