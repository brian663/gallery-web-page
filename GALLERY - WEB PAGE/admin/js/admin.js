import { auth, db } from "../../firebase/config.js";

import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";


/* =========================
   DOM ELEMENTS
========================= */
const galleryGrid = document.getElementById("galleryGrid");
const status = document.getElementById("status");


/* =========================
   IMAGE PREVIEW (URL INPUT)
========================= */
const imageInput = document.getElementById("imageURL");
const preview = document.getElementById("preview");

if (imageInput && preview) {
  imageInput.addEventListener("input", () => {
    const value = imageInput.value.trim();

    if (value) {
      preview.src = value;
      preview.style.display = "block";
    } else {
      preview.style.display = "none";
    }
  });
}


/* =========================
   UPLOAD IMAGE (STORE URL)
========================= */
window.uploadImage = async function () {

  const imageURL = document.getElementById("imageURL").value.trim();
  const title = document.getElementById("title").value.trim();
  const category = document.getElementById("category").value;

  if (!imageURL || !title) {
    status.innerText = "❌ Please fill all fields";
    status.style.color = "red";
    return;
  }

  try {
    status.innerText = "⏳ Uploading please wait...";
    status.style.color = "blue";

    await addDoc(collection(db, "gallery"), {
      imageUrl: imageURL,
      title: title,
      category: category,
      createdAt: Date.now()
    });

    status.innerText = "✅ Upload successful!";
    status.style.color = "green";

    // reset form
    document.getElementById("imageURL").value = "";
    document.getElementById("title").value = "";
    document.getElementById("preview").style.display = "none";

    setTimeout(() => {
      status.innerText = "";
    }, 3000);

  } catch (error) {
    console.log(error);

    status.innerText = "❌ Upload failed. Try again.";
    status.style.color = "red";
  }
};


/* =========================
   LOAD GALLERY (REAL TIME)
========================= */
function loadAdminGallery() {

  if (!galleryGrid) return;

  onSnapshot(collection(db, "gallery"), (snapshot) => {

    galleryGrid.innerHTML = "";

    snapshot.forEach((item) => {
      const data = item.data();

      galleryGrid.innerHTML += `
        <div class="skill-card">

          <div class="delete-icon" onclick="confirmDelete('${item.id}')">
            <i class="fas fa-trash"></i>
          </div>

          <img src="${data.imageUrl}" alt="${data.title}">
          <h3>${data.title}</h3>
          <p>${data.category}</p>

        </div>
      `;
    });

  });
}


/* =========================
   DELETE IMAGE (FIRESTORE ONLY)
========================= */
window.confirmDelete = async function (id) {

  const confirmAction = confirm("⚠ Are you sure you want to delete this image?");
  if (!confirmAction) return;

  try {
    await deleteDoc(doc(db, "gallery", id));
    alert("✅ Image deleted successfully");
  } catch (error) {
    console.log("Delete error:", error);
    alert("❌ Failed to delete image");
  }
};


loadAdminGallery();