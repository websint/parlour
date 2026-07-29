/* =====================================================
   PRITI BEAUTY STUDIO
   FOOTER
   File : footer.js
===================================================== */

"use strict";

/* ==========================================
   COMPANY INFORMATION
========================================== */

const footerData = {
  company: "Priti Beauty Studio",

  description:
    "Professional Beauty Salon offering Bridal Makeup, Hair Styling, Facial, Skin Care, Nail Services and complete beauty solutions with premium quality service.",

  phone: "+91 7482036507",

  email: "info@pritibeautystudio.com",

  address: "Pipra, Mustafabad siwan, bihar",

  copyright: `© ${new Date().getFullYear()} Priti Beauty Studio. All Rights Reserved.`,
};

/* ==========================================
   QUICK LINKS
========================================== */

const footerLinks = [
  {
    name: "Home",
    url: "#hero",
  },

  {
    name: "Services",
    url: "#services",
  },

  {
    name: "Products",
    url: "#products",
  },

  {
    name: "Gallery",
    url: "#gallery",
  },

  {
    name: "Instagram",
    url: "#instagram",
  },

  {
    name: "YouTube",
    url: "#youtube",
  },

  {
    name: "Testimonials",
    url: "#testimonials",
  },

  {
    name: "Contact",
    url: "#contact",
  },
];

/* ==========================================
   SERVICES
========================================== */

const footerServices = [
  "Bridal Makeup",

  "Party Makeup",

  "Hair Cutting",

  "Hair Spa",

  "Hair Coloring",

  "Facial",

  "Cleanup",

  "Waxing",

  "Threading",

  "Manicure",

  "Pedicure",

  "Nail Extensions",
];

/* ==========================================
   SOCIAL MEDIA
========================================== */

const footerSocial = [
  {
    icon: "fab fa-instagram",

    url: "https://instagram.com/pritibeautystudio",
  },

  {
    icon: "fab fa-facebook-f",

    url: "https://facebook.com/",
  },

  {
    icon: "fab fa-youtube",

    url: "https://youtube.com/@PritiBeautyStudio",
  },

  {
    icon: "fab fa-whatsapp",

    url: "https://wa.me/919876543210",
  },
];
/* =====================================================
   FOOTER RENDER FUNCTIONS
===================================================== */

function renderFooterCompany(){

    const container = document.getElementById("footerCompany");

    if(!container) return;

    container.innerHTML = `

        <h3>${footerData.company}</h3>

        <p>${footerData.description}</p>

    `;

}

/* ===================================================== */

function renderFooterLinks(){

    const container = document.getElementById("footerLinks");

    if(!container) return;

    container.innerHTML = `

        <h3>Quick Links</h3>

        <ul>

            ${footerLinks.map(link=>`

                <li>

                    <a href="${link.url}">

                        ${link.name}

                    </a>

                </li>

            `).join("")}

        </ul>

    `;

}

/* ===================================================== */

function renderFooterServices(){

    const container=document.getElementById("footerServices");

    if(!container) return;

    container.innerHTML=`

        <h3>Our Services</h3>

        <ul>

            ${footerServices.map(service=>`

                <li>${service}</li>

            `).join("")}

        </ul>

    `;

}

/* ===================================================== */

function renderFooterContact(){

    const container=document.getElementById("footerContact");

    if(!container) return;

    container.innerHTML=`

        <h3>Contact</h3>

        <p>

            <i class="fas fa-phone"></i>

            <a href="tel:${footerData.phone}">

                ${footerData.phone}

            </a>

        </p>

        <p>

            <i class="fas fa-envelope"></i>

            <a href="mailto:${footerData.email}">

                ${footerData.email}

            </a>

        </p>

        <p>

            <i class="fas fa-location-dot"></i>

            ${footerData.address}

        </p>

    `;

}

/* ===================================================== */

function renderFooterSocial(){

    const container=document.getElementById("footerSocial");

    if(!container) return;

    container.innerHTML=

        footerSocial.map(item=>`

            <a href="${item.url}"

               target="_blank"

               rel="noopener">

                <i class="${item.icon}"></i>

            </a>

        `).join("");

}

/* ===================================================== */

function renderFooterCopyright(){

    const element=document.getElementById("footerCopyright");

    if(element){

        element.textContent=footerData.copyright;

    }

}

/* =====================================================
   INIT FOOTER
===================================================== */

function initFooter(){

    renderFooterCompany();

    renderFooterLinks();

    renderFooterServices();

    renderFooterContact();

    renderFooterSocial();

    renderFooterCopyright();

}