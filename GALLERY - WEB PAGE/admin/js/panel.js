
/* =========================
   ELEMENTS
========================= */

const sidebar = document.querySelector(".sidebar");
const menu = document.getElementById("menuToggle");


/* =========================
   PAGE NAVIGATION
========================= */

function showPage(page) {

    document.querySelectorAll(".page").forEach(p => {
        p.classList.remove("active");
    });

    const target = document.getElementById(page + "Page");
    if (target) target.classList.add("active");

    const title = document.getElementById("pageTitle");
    if (title) {
        title.innerText = page.charAt(0).toUpperCase() + page.slice(1);
    }

    // AUTO CLOSE ON MOBILE
    if (window.innerWidth <= 900) {
        sidebar.classList.remove("active");
    }
}

window.showPage = showPage;


/* =========================
   SIDEBAR TOGGLE
========================= */

function toggleSidebar() {
    sidebar.classList.toggle("active");
}

window.toggleSidebar = toggleSidebar;


/* =========================
   CLOSE SIDEBAR OUTSIDE CLICK
========================= */

document.addEventListener("click", function (e) {

    if (!sidebar || !menu) return;

    const clickInsideSidebar = sidebar.contains(e.target);
    const clickMenu = menu.contains(e.target);

    if (window.innerWidth <= 900) {
        if (!clickInsideSidebar && !clickMenu) {
            sidebar.classList.remove("active");
        }
    }
});


/* =========================
   IMAGE PREVIEW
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
   DEFAULT PAGE
========================= */

document.addEventListener("DOMContentLoaded", () => {
    showPage("upload");
});


/* =========================
   LOGOUT
========================= */

function logout() {
    window.location.href = "index.html";
}

window.logout = logout;