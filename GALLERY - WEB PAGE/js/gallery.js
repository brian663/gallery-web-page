import { db } from "../firebase/config.js";
import {
  collection,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";


/* =========================
   DOM ELEMENTS
========================= */
const galleryGrid = document.getElementById("galleryGrid");


/* =========================
   LOAD GALLERY (REAL TIME)
========================= */
function loadGallery() {

  if (!galleryGrid) return;

  onSnapshot(collection(db, "gallery"), (snapshot) => {

    galleryGrid.innerHTML = "";

    if (snapshot.empty) {
      galleryGrid.innerHTML = `<p>No images found</p>`;
      return;
    }

    snapshot.forEach((docSnap) => {

      const data = docSnap.data();

      if (!data.imageUrl) return;

      galleryGrid.innerHTML += `
        <div class="skill-card" data-category="${data.category || 'all'}">

          <img src="${data.imageUrl}" 
               alt="${data.title || 'image'}"
               onclick="openPreview('${data.imageUrl}')">

          <h3>${data.title || ''}</h3>

        </div>
      `;
    });

  });
}


/* =========================
   FILTER FUNCTION
========================= */
window.filterGallery = function (category) {

  const cards = document.querySelectorAll(".skill-card");

  cards.forEach(card => {

    const type = card.getAttribute("data-category");

    if (category === "all" || type === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }

  });

};


/* =========================
   IMAGE PREVIEW (LIGHTBOX)
========================= */
document.addEventListener("DOMContentLoaded", () => {

  const previewModal = document.getElementById("imagePreviewModal");
  const previewImg = document.getElementById("previewImage");
  const closeBtn = document.getElementById("closePreview");

  // OPEN PREVIEW
  window.openPreview = function (src) {
    previewImg.src = src;
    previewModal.style.display = "flex";
  };

  // CLOSE BUTTON
  if (closeBtn) {
    closeBtn.onclick = () => {
      previewModal.style.display = "none";
    };
  }

  // CLICK OUTSIDE TO CLOSE
  if (previewModal) {
    previewModal.onclick = (e) => {
      if (e.target === previewModal) {
        previewModal.style.display = "none";
      }
    };
  }

});


/* =========================
   INIT
========================= */
loadGallery();