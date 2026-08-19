/* =====================================================
   preeti BEAUTY parlour
   YOUTUBE
   File : youtube.js
===================================================== */

"use strict";

/* ==========================================
   CHANNEL
========================================== */

const youtubeChannel = {
  channelName: "preeti Beauty parlour",

  channelUrl: "https://www.youtube.com/@preetiBeautyparlour",

  subscribeUrl:
    "https://www.youtube.com/@preetiBeautyparlour?sub_confirmation=1",

  shortsUrl: "https://www.youtube.com/@preetiBeautyparlour/shorts",
};

/* ==========================================
   SHORTS DATA
========================================== */

const youtubeShorts = [
  {
    id: 1,

    title: "Bridal Makeup Transformation",

    thumbnail: "assets/images/youtube/short-1.webp",

    url: "https://youtube.com/shorts/SHORT_ID_1",
  },

  {
    id: 2,

    title: "Hair Styling Tips",

    thumbnail: "assets/images/youtube/short-2.webp",

    url: "https://youtube.com/shorts/SHORT_ID_2",
  },

  {
    id: 3,

    title: "Glow Facial Routine",

    thumbnail: "assets/images/youtube/short-3.webp",

    url: "https://youtube.com/shorts/SHORT_ID_3",
  },

  {
    id: 4,

    title: "Party Makeup Look",

    thumbnail: "assets/images/youtube/short-4.webp",

    url: "https://youtube.com/shorts/SHORT_ID_4",
  },
];
/* =====================================================
   CREATE SHORT CARD
===================================================== */

function createYoutubeCard(shortItem) {
  return `

    <article class="youtube-card">

        <a

            href="${shortItem.url}"

            target="_blank"

            rel="noopener"

            class="youtube-link">

            <div class="youtube-image">

                <img

                    src="${shortItem.thumbnail}"

                    alt="${shortItem.title}"

                    loading="lazy">

                <div class="youtube-play">

                    <i class="fa-solid fa-play"></i>

                </div>

            </div>

            <div class="youtube-content">

                <h3>

                    ${shortItem.title}

                </h3>

            </div>

        </a>

    </article>

    `;
}

/* =====================================================
   RENDER SHORTS
===================================================== */

function renderYoutube() {
  const container = document.getElementById("youtubeContainer");

  if (!container) return;

  container.innerHTML = youtubeShorts

    .map(createYoutubeCard)

    .join("");
}

/* =====================================================
   UPDATE LINKS
===================================================== */

function updateYoutubeLinks() {
  const channel = document.getElementById("youtubeChannel");

  const more = document.getElementById("viewMoreYoutube");

  if (channel) {
    channel.href = youtubeChannel.subscribeUrl;
  }

  if (more) {
    more.href = youtubeChannel.shortsUrl;
  }
}

/* =====================================================
   INIT
===================================================== */

function initYoutube() {
  renderYoutube();

  updateYoutubeLinks();
}
