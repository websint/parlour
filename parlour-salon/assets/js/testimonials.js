/* =====================================================
   preeti BEAUTY parlour
   TESTIMONIALS
   File : testimonials.js
===================================================== */

"use strict";

/* ==========================================
   TESTIMONIAL DATA
========================================== */

const testimonials = [
  {
    id: 1,

    name: "Priya Sharma",

    image: "assets/images/testimonials/client-1.webp",

    service: "Bridal Makeup",

    rating: 5,

    review:
      "Absolutely amazing bridal makeup. Everyone appreciated my look. Highly recommended!",
  },

  {
    id: 2,

    name: "Neha Verma",

    image: "assets/images/testimonials/client-2.webp",

    service: "Hair Styling",

    rating: 5,

    review: "Professional staff and beautiful hairstyle. Loved the experience.",
  },

  {
    id: 3,

    name: "Pooja Singh",

    image: "assets/images/testimonials/client-3.webp",

    service: "Facial & Skin Care",

    rating: 5,

    review:
      "Very relaxing facial with visible glow. The staff was polite and skilled.",
  },

  {
    id: 4,

    name: "Anjali Gupta",

    image: "assets/images/testimonials/client-4.webp",

    service: "Party Makeup",

    rating: 5,

    review:
      "Beautiful makeup and excellent service. I received so many compliments.",
  },
];
/* =====================================================
   GLOBAL VARIABLES
===================================================== */

let currentTestimonial = 0;

let testimonialInterval = null;

/* =====================================================
   STAR GENERATOR
===================================================== */

function createStars(rating) {
  return '<i class="fa-solid fa-star"></i>'.repeat(rating);
}

/* =====================================================
   CARD GENERATOR
===================================================== */

function createTestimonialCard(item) {
  return `

    <article class="testimonial-card">

        <img
            src="${item.image}"
            alt="${item.name}"
            class="testimonial-image"
            loading="lazy">

        <div class="testimonial-stars">

            ${createStars(item.rating)}

        </div>

        <h3>

            ${item.name}

        </h3>

        <span class="testimonial-service">

            ${item.service}

        </span>

        <p>

            "${item.review}"

        </p>

    </article>

    `;
}

/* =====================================================
   RENDER
===================================================== */

function renderTestimonials() {
  const container = document.getElementById("testimonialContainer");

  const dots = document.getElementById("testimonialDots");

  if (!container || !dots) return;

  container.innerHTML = testimonials.map(createTestimonialCard).join("");

  dots.innerHTML = testimonials

    .map(
      (_, index) => `

        <button
            class="testimonial-dot
            ${index === 0 ? "active" : ""}"
            data-index="${index}">
        </button>

        `,
    )
    .join("");

  updateSlider();
}

/* =====================================================
   SLIDER
===================================================== */

function updateSlider() {
  const track = document.getElementById("testimonialContainer");

  if (track) {
    track.style.transform = `translateX(-${currentTestimonial * 100}%)`;
  }

  document

    .querySelectorAll(".testimonial-dot")

    .forEach((dot, index) => {
      dot.classList.toggle(
        "active",

        index === currentTestimonial,
      );
    });
}

/* =====================================================
   CONTROLS
===================================================== */

function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;

  updateSlider();
}

function prevTestimonial() {
  currentTestimonial =
    (currentTestimonial - 1 + testimonials.length) % testimonials.length;

  updateSlider();
}

/* =====================================================
   AUTOPLAY
===================================================== */

function startTestimonials() {
  stopTestimonials();

  testimonialInterval = setInterval(
    nextTestimonial,

    5000,
  );
}

function stopTestimonials() {
  clearInterval(testimonialInterval);
}

/* =====================================================
   INIT
===================================================== */

function initTestimonials() {
  renderTestimonials();

  document

    .getElementById("testimonialNext")

    ?.addEventListener(
      "click",

      nextTestimonial,
    );

  document

    .getElementById("testimonialPrev")

    ?.addEventListener(
      "click",

      prevTestimonial,
    );

  document.addEventListener(
    "click",

    function (e) {
      if (e.target.classList.contains("testimonial-dot")) {
        currentTestimonial = Number(e.target.dataset.index);

        updateSlider();
      }
    },
  );

  startTestimonials();
}
