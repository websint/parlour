/* =====================================================
   PRITI BEAUTY STUDIO
   INSTAGRAM
   File : instagram.js
===================================================== */

"use strict";

/* ==========================================
   PROFILE
========================================== */

const instagramProfile = {
  username: "@pritibeautystudio",

  profileName: "Priti Beauty Studio",

  profileUrl: "https://www.instagram.com/pritibeautystudio/",

  viewMoreUrl: "https://www.instagram.com/pritibeautystudio/reels/",
};

/* ==========================================
   REELS DATA
========================================== */

const instagramReels = [
  {
    id: 1,

    title: "Bridal Makeup Transformation",

    thumbnail: "assets/images/instagram/reel-1.webp",

    url: "https://www.instagram.com/reel/REEL_ID_1/",
  },

  {
    id: 2,

    title: "Hair Styling Tutorial",

    thumbnail: "assets/images/instagram/reel-2.webp",

    url: "https://www.instagram.com/reel/REEL_ID_2/",
  },

  {
    id: 3,

    title: "Party Makeup Look",

    thumbnail: "assets/images/instagram/reel-3.webp",

    url: "https://www.instagram.com/reel/REEL_ID_3/",
  },

  {
    id: 4,

    title: "Skin Care Routine",

    thumbnail: "assets/images/instagram/reel-4.webp",

    url: "https://www.instagram.com/reel/REEL_ID_4/",
  },
];
/* =====================================================
   CREATE REEL CARD
===================================================== */

function createInstagramCard(reel){

    return `

    <article class="instagram-card">

        <a

            href="${reel.url}"

            target="_blank"

            rel="noopener"

            class="instagram-link">

            <div class="instagram-image">

                <img

                    src="${reel.thumbnail}"

                    alt="${reel.title}"

                    loading="lazy">

                <div class="play-overlay">

                    <i class="fa-solid fa-play"></i>

                </div>

            </div>

            <div class="instagram-content">

                <h3>

                    ${reel.title}

                </h3>

            </div>

        </a>

    </article>

    `;

}

/* =====================================================
   RENDER REELS
===================================================== */

function renderInstagram(){

    const container=document.getElementById(

        "instagramContainer"

    );

    if(!container) return;

    container.innerHTML=

        instagramReels

        .map(createInstagramCard)

        .join("");

}

/* =====================================================
   UPDATE PROFILE LINKS
===================================================== */

function updateInstagramProfile(){

    const profile=document.getElementById(

        "instagramProfile"

    );

    const viewMore=document.getElementById(

        "viewMoreInstagram"

    );

    if(profile){

        profile.href=

        instagramProfile.profileUrl;

    }

    if(viewMore){

        viewMore.href=

        instagramProfile.viewMoreUrl;

    }

}

/* =====================================================
   INIT
===================================================== */

function initInstagram(){

    renderInstagram();

    updateInstagramProfile();

}