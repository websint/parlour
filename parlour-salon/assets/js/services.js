/* =====================================================
   preeti BEAUTY parlour
   SERVICES
   File : services.js
===================================================== */

"use strict";

/* ==========================================
   SERVICES DATA
========================================== */

const services = [
  /* ======================================
   Hair Services
====================================== */

  {
    id: 1,
    category: "hair",
    title: "Hair Cut",
    image: "assets/images/services/hair-cut.png",
    price: 499,
    offer: 299,
    badge: "40% OFF",
  },

  {
    id: 2,
    category: "hair",
    title: "Hair Wash",
    image: "assets/images/services/hair-wash.webp",
    price: 299,
    offer: 199,
    badge: "30% OFF",
  },

  {
    id: 3,
    category: "hair",
    title: "Hair Spa",
    image: "assets/images/services/hair-spa.webp",
    price: 899,
    offer: 699,
    badge: "Best Seller",
  },

  {
    id: 4,
    category: "hair",
    title: "Hair Color",
    image: "assets/images/services/hair-color.webp",
    price: 1999,
    offer: 1499,
    badge: "Hot",
  },

  {
    id: 5,
    category: "hair",
    title: "Hair Styling",
    image: "assets/images/services/hair-style.webp",
    price: 799,
    offer: 599,
    badge: "Popular",
  },

  /* ======================================
   Facial
====================================== */

  {
    id: 6,
    category: "facial",
    title: "Facial",
    image: "assets/images/services/facial.webp",
    price: 999,
    offer: 699,
    badge: "Offer",
  },

  {
    id: 7,
    category: "facial",
    title: "Cleanup",
    image: "assets/images/services/cleanup.webp",
    price: 599,
    offer: 399,
    badge: "Special",
  },

  {
    id: 8,
    category: "facial",
    title: "Bleach",
    image: "assets/images/services/bleach.webp",
    price: 499,
    offer: 299,
    badge: "30% OFF",
  },

  {
    id: 9,
    category: "facial",
    title: "De-Tan",
    image: "assets/images/services/detan.webp",
    price: 799,
    offer: 499,
    badge: "Trending",
  },

  /* ======================================
   Threading
====================================== */

  {
    id: 10,
    category: "threading",
    title: "Eyebrow",
    image: "assets/images/services/eyebrow.webp",
    price: 99,
    offer: 49,
    badge: "Offer",
  },

  {
    id: 11,
    category: "threading",
    title: "Upper Lip",
    image: "assets/images/services/lip.webp",
    price: 79,
    offer: 39,
    badge: "Offer",
  },

  {
    id: 12,
    category: "threading",
    title: "Waxing",
    image: "assets/images/services/wax.webp",
    price: 699,
    offer: 499,
    badge: "Hot",
  },

  /* ======================================
   Body Care
====================================== */

  {
    id: 13,
    category: "body",
    title: "Body Spa",
    image: "assets/images/services/body-spa.webp",
    price: 1499,
    offer: 999,
    badge: "Luxury",
  },

  {
    id: 14,
    category: "body",
    title: "Body Polish",
    image: "assets/images/services/body-polish.webp",
    price: 1699,
    offer: 1199,
    badge: "Popular",
  },

  {
    id: 15,
    category: "body",
    title: "Body Scrub",
    image: "assets/images/services/body-scrub.webp",
    price: 999,
    offer: 699,
    badge: "Best",
  },

  /* ======================================
   Hair Treatment
====================================== */

  {
    id: 16,
    category: "treatment",
    title: "Keratin",
    image: "assets/images/services/keratin.webp",
    price: 3999,
    offer: 2999,
    badge: "Premium",
  },

  {
    id: 17,
    category: "treatment",
    title: "Smoothening",
    image: "assets/images/services/smoothening.webp",
    price: 4999,
    offer: 3499,
    badge: "Trending",
  },

  {
    id: 18,
    category: "treatment",
    title: "Straightening",
    image: "assets/images/services/straightening.webp",
    price: 4499,
    offer: 3299,
    badge: "Offer",
  },

  {
    id: 19,
    category: "treatment",
    title: "Rebonding",
    image: "assets/images/services/rebonding.webp",
    price: 5499,
    offer: 3999,
    badge: "Premium",
  },

  /* ======================================
   Nail Services
====================================== */

  {
    id: 20,
    category: "nail",
    title: "Manicure",
    image: "assets/images/services/manicure.webp",
    price: 699,
    offer: 499,
    badge: "Popular",
  },

  {
    id: 21,
    category: "nail",
    title: "Pedicure",
    image: "assets/images/services/pedicure.webp",
    price: 799,
    offer: 599,
    badge: "Best Seller",
  },

  {
    id: 22,
    category: "nail",
    title: "Nail Art",
    image: "assets/images/services/nail-art.webp",
    price: 999,
    offer: 699,
    badge: "Trending",
  },

  {
    id: 23,
    category: "nail",
    title: "Nail Extension",
    image: "assets/images/services/nail-extension.webp",
    price: 1999,
    offer: 1499,
    badge: "Premium",
  },

  /* ======================================
   Makeup Services
====================================== */

  {
    id: 24,
    category: "makeup",
    title: "Party Makeup",
    image: "assets/images/services/party-makeup.webp",
    price: 2999,
    offer: 1999,
    badge: "Hot",
  },

  {
    id: 25,
    category: "makeup",
    title: "HD Makeup",
    image: "assets/images/services/hd-makeup.webp",
    price: 4999,
    offer: 3499,
    badge: "Luxury",
  },

  {
    id: 26,
    category: "makeup",
    title: "Engagement Makeup",
    image: "assets/images/services/engagement-makeup.webp",
    price: 3999,
    offer: 2999,
    badge: "Special",
  },

  {
    id: 27,
    category: "makeup",
    title: "Reception Makeup",
    image: "assets/images/services/reception-makeup.webp",
    price: 4999,
    offer: 3799,
    badge: "Trending",
  },

  /* ======================================
   Bridal Services
====================================== */

  {
    id: 28,
    category: "bridal",
    title: "Bridal Makeup",
    image: "assets/images/services/bridal-makeup.webp",
    price: 12999,
    offer: 9999,
    badge: "Premium",
  },

  {
    id: 29,
    category: "bridal",
    title: "Hair Styling",
    image: "assets/images/services/bridal-hair-style.webp",
    price: 1999,
    offer: 1499,
    badge: "Popular",
  },

  {
    id: 30,
    category: "bridal",
    title: "Saree Draping",
    image: "assets/images/services/saree-draping.webp",
    price: 999,
    offer: 699,
    badge: "Offer",
  },

  {
    id: 31,
    category: "bridal",
    title: "Pre Bridal Package",
    image: "assets/images/services/pre-bridal.webp",
    price: 9999,
    offer: 7499,
    badge: "Best Package",
  },
];
/* =====================================================
   SERVICE RENDER
===================================================== */

function createServiceCard(service) {
  return `

    <div class="service-card">

        <div class="service-image">

            <img
                src="${service.image}"
                alt="${service.title}"
                loading="lazy">

            <span class="offer-badge">

                ${service.badge}

            </span>

        </div>

        <div class="service-content">

            <h3>

                ${service.title}

            </h3>

            <div class="price-box">

                <span class="old-price">

                    ₹${service.price}

                </span>

                <span class="new-price">

                    ₹${service.offer}

                </span>

            </div>

            <div class="service-buttons">

                <button

                    class="book-btn"

                    onclick="bookService('${service.title}')">

                    Book Now

                </button>

                <button

                    class="whatsapp-book"

                    onclick="whatsappBooking('${service.title}')">

                    <i class="fa-brands fa-whatsapp"></i>

                </button>

            </div>

        </div>

    </div>

    `;
}

/* =====================================================
   RENDER SERVICES
===================================================== */

function renderServices(category = "all") {
  const container = document.getElementById("servicesContainer");

  if (!container) return;

  let filtered = services;

  if (category !== "all") {
    filtered = services.filter((service) => service.category === category);
  }

  if (filtered.length === 0) {
    container.innerHTML = `

        <div class="empty-services">

            <h2>No Service Found</h2>

        </div>

        `;

    return;
  }

  container.innerHTML = filtered.map(createServiceCard).join("");
}

/* =====================================================
   CATEGORY FILTER
===================================================== */

function initializeServiceTabs() {
  const tabs = document.querySelectorAll(".tab-btn");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((btn) => {
        btn.classList.remove("active");
      });

      tab.classList.add("active");

      renderServices(tab.dataset.category);
    });
  });
}

/* =====================================================
   BOOK NOW
===================================================== */

function bookService(service) {
  document

    .querySelector("#contact")

    ?.scrollIntoView({
      behavior: "smooth",
    });
}

/* =====================================================
   WHATSAPP BOOKING
===================================================== */

function whatsappBooking(service) {
  const phone = "91829206601";

  const message = `Hello,

I want to book

${service}

Please give me details.`;

  window.open(
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,

    "_blank",
  );
}

/* =====================================================
   INIT
===================================================== */

function initServices() {
  renderServices();

  initializeServiceTabs();
}
