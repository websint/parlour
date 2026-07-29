/* =====================================================
   PRITI BEAUTY STUDIO
   CONTACT
   File : contact.js
===================================================== */

"use strict";

/* ==========================================
   CONTACT DATA
========================================== */

const contactData = {
  salonName: "Priti Beauty Studio",

  phone: "+91 7482036507",

  whatsapp: "917482036507",

  email: "info@pritibeautystudio.com",

  address: "Pipra, Mustafabad siwan, bihar, 841434",

  mapUrl: "https://maps.google.com/",

  workingHours: "10:00 AM - 8:00 PM",

  instagram: "https://instagram.com/pritibeautystudio",

  youtube: "https://youtube.com/@PritiBeautyStudio",
};

/* ==========================================
   CONTACT INFO ITEMS
========================================== */

const contactInfoItems = [
  {
    icon: "fa-solid fa-phone",

    title: "Call Us",

    value: contactData.phone,

    link: `tel:${contactData.phone}`,
  },

  {
    icon: "fa-brands fa-whatsapp",

    title: "WhatsApp",

    value: "+91 " + contactData.whatsapp,

    link: `https://wa.me/${contactData.whatsapp}`,
  },

  {
    icon: "fa-solid fa-envelope",

    title: "Email",

    value: contactData.email,

    link: `mailto:${contactData.email}`,
  },

  {
    icon: "fa-solid fa-location-dot",

    title: "Address",

    value: contactData.address,

    link: contactData.mapUrl,
  },

  {
    icon: "fa-regular fa-clock",

    title: "Working Hours",

    value: contactData.workingHours,

    link: null,
  },
];
/* =====================================================
   CREATE CONTACT CARD
===================================================== */

function createContactCard(item) {
  const value = item.link
    ? `<a href="${item.link}"
          target="_blank"
          rel="noopener">
            ${item.value}
       </a>`
    : `<span>${item.value}</span>`;

  return `

    <article class="contact-card">

        <div class="contact-icon">

            <i class="${item.icon}"></i>

        </div>

        <div class="contact-content">

            <h3>${item.title}</h3>

            ${value}

        </div>

    </article>

    `;
}

/* =====================================================
   RENDER CONTACT INFO
===================================================== */

function renderContactInfo() {
  const container = document.getElementById("contactInfo");

  if (!container) return;

  container.innerHTML = contactInfoItems

    .map(createContactCard)

    .join("");
}

/* =====================================================
   FORM SUBMIT
===================================================== */

function handleContactForm() {
  const form = document.getElementById("contactForm");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const email = document.getElementById("email").value.trim();

    const service = document.getElementById("service").value;

    const message = document.getElementById("message").value.trim();

    const whatsappMessage = `Hello,

My Name : ${name}

Phone : ${phone}

Email : ${email}

Service : ${service}

Message : ${message}`;

    window.open(
      `https://wa.me/${contactData.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`,

      "_blank",
    );

    form.reset();
  });
}

/* =====================================================
   INIT
===================================================== */

function initContact() {
  renderContactInfo();

  handleContactForm();
}
