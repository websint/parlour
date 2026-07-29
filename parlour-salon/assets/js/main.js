/* =====================================================
   PRITI BEAUTY STUDIO
   MAIN JS
   File : assets/js/main.js
===================================================== */

"use strict";

/* ==========================================
   Component Mapping
========================================== */

const components = {

    navbar: "components/navbar.html",

    hero: "components/hero.html",

    services: "components/services.html",

    products: "components/products.html",

    gallery: "components/gallery.html",

    instagram: "components/instagram.html",

    youtube: "components/youtube.html",

    testimonials: "components/testimonials.html",

    contact: "components/contact.html",

    footer: "components/footer.html"

};

/* ==========================================
   Load Single Component
========================================== */

async function loadComponent(id,file){

    const element=document.getElementById(id);

    if(!element) return;

    try{

        const response=await fetch(file);

        if(!response.ok){

            throw new Error(file);

        }

        element.innerHTML=await response.text();

    }

    catch(error){

        element.innerHTML=`

        <div style="padding:40px;text-align:center;color:red;">

            Failed To Load :
            ${file}

        </div>

        `;

        console.error(error);

    }

}

/* ==========================================
   Load All Components
========================================== */

async function loadWebsite(){

    const tasks=[];

    for(const id in components){

        tasks.push(

            loadComponent(id,components[id])

        );

    }

    await Promise.all(tasks);

}

/* ==========================================
   Initialize All Components
========================================== */

function initializeComponents(){

    if(typeof initNavbar==="function"){

        initNavbar();

    }

    if(typeof initServices==="function"){

        initServices();

    }

    if(typeof initProducts==="function"){

        initProducts();

    }

    if(typeof initGallery==="function"){

        initGallery();

    }

    if(typeof initInstagram==="function"){

        initInstagram();

    }

    if(typeof initYoutube==="function"){

        initYoutube();

    }

    if(typeof initTestimonials==="function"){

        initTestimonials();

    }

    if(typeof initContact==="function"){

        initContact();

    }

    if(typeof initFooter==="function"){

        initFooter();

    }

    if(typeof initFloating==="function"){

        initFloating();

    }

    if(typeof initTheme==="function"){

        initTheme();

    }

}

/* ==========================================
   Loader
========================================== */

function hideLoader(){

    const loader=document.getElementById("loader");

    if(!loader) return;

    loader.style.opacity="0";

    setTimeout(()=>{

        loader.style.display="none";

    },400);

}

/* ==========================================
   Initialize Website
========================================== */

async function initializeWebsite(){

    await loadWebsite();

    initializeComponents();

    hideLoader();

}

/* ==========================================
   DOM Ready
========================================== */

document.addEventListener(

    "DOMContentLoaded",

    initializeWebsite

);