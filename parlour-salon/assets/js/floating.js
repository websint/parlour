/* =====================================================
   PRITI BEAUTY STUDIO
   FLOATING BUTTONS
   File : floating.js
===================================================== */

"use strict";

/* ==========================================
   FLOATING DATA
========================================== */

const floatingData = {

    whatsapp: "919876543210",

    phone: "+91 9876543210",

    instagram: "https://instagram.com/pritibeautystudio",

    whatsappMessage:
        "Hello! I would like to book an appointment at Priti Beauty Studio."

};

/* ==========================================
   SET BUTTON LINKS
========================================== */

function setupFloatingLinks(){

    const whatsappBtn =
        document.getElementById("floatingWhatsapp");

    const callBtn =
        document.getElementById("floatingCall");

    const instagramBtn =
        document.getElementById("floatingInstagram");

    if(whatsappBtn){

        whatsappBtn.href =
            `https://wa.me/${floatingData.whatsapp}?text=${encodeURIComponent(floatingData.whatsappMessage)}`;

    }

    if(callBtn){

        callBtn.href =
            `tel:${floatingData.phone}`;

    }

    if(instagramBtn){

        instagramBtn.href =
            floatingData.instagram;

    }

}
/* =====================================================
   SCROLL TO TOP
===================================================== */

function initScrollTop(){

    const scrollBtn =
        document.getElementById("scrollTopBtn");

    if(!scrollBtn) return;

    function toggleButton(){

        if(window.scrollY > 300){

            scrollBtn.classList.add("show");

        }else{

            scrollBtn.classList.remove("show");

        }

    }

    window.addEventListener(
        "scroll",
        toggleButton,
        { passive:true }
    );

    toggleButton();

    scrollBtn.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}

/* =====================================================
   INIT FLOATING
===================================================== */

function initFloating(){

    setupFloatingLinks();

    initScrollTop();

}