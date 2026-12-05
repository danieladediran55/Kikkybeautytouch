/* =====================================
   KIKKYBEAUTYTOUCH
   WEBSITE JAVASCRIPT
===================================== */


/* =====================================
   1. MOBILE NAVIGATION MENU
===================================== */

const header = document.querySelector("#link");

// Create menu button
const menuButton = document.createElement("button");

menuButton.innerHTML = '<i class="ri-menu-line"></i>';
menuButton.classList.add("menu-toggle");
menuButton.setAttribute("aria-label", "Open navigation menu");
menuButton.setAttribute("aria-expanded", "false");

header.before(menuButton);

// Toggle menu
menuButton.addEventListener("click", function () {

    header.classList.toggle("active");

    const isOpen = header.classList.contains("active");

    menuButton.setAttribute("aria-expanded", isOpen);

    menuButton.innerHTML = isOpen
        ? '<i class="ri-close-line"></i>'
        : '<i class="ri-menu-line"></i>';

});

// Close menu after clicking a link
const navigationLinks = document.querySelectorAll("#link a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        header.classList.remove("active");

        menuButton.innerHTML = '<i class="ri-menu-line"></i>';

        menuButton.setAttribute("aria-expanded", "false");

    });

});


/* =====================================
   2. ACTIVE NAVIGATION LINK
===================================== */

navigationLinks.forEach(function (link) {

    const currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    const linkPage = link.getAttribute("href")
        .split("/")
        .pop()
        .toLowerCase();

    if (currentPage === linkPage) {

        link.classList.add("active-link");

    }

});


/* =====================================
   3. SCROLL TO TOP BUTTON
===================================== */

// Create button
const scrollButton = document.createElement("button");

scrollButton.innerHTML = '<i class="ri-arrow-up-line"></i>';

scrollButton.classList.add("scroll-top");

scrollButton.setAttribute("aria-label", "Scroll to top");

document.body.appendChild(scrollButton);

// Show button when scrolling
window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        scrollButton.classList.add("show");

    } else {

        scrollButton.classList.remove("show");

    }

});

// Scroll to top when clicked
scrollButton.addEventListener("click", function () {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


/* =====================================
   4. SCROLL REVEAL ANIMATION
===================================== */

const revealElements = document.querySelectorAll(
    "#business, .about, .gallery, #social, footer"
);

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("reveal-show");

            observer.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.15

});

// Observe each section
revealElements.forEach(function (element) {

    element.classList.add("reveal");

    observer.observe(element);

});


/* =====================================
   5. IMAGE CLICK TO ENLARGE
===================================== */

// Select website images
const websiteImages = document.querySelectorAll(
    ".about img, .gallery img"
);

// Create image viewer
const imageViewer = document.createElement("div");

imageViewer.classList.add("image-viewer");

imageViewer.innerHTML = `
    <button class="image-close" aria-label="Close image">
        &times;
    </button>
    <img src="" alt="Enlarged image">
`;

document.body.appendChild(imageViewer);

const enlargedImage = imageViewer.querySelector("img");

const closeImage = imageViewer.querySelector(".image-close");

// Open enlarged image
websiteImages.forEach(function (image) {

    if (!image.getAttribute("src")) return;

    image.addEventListener("click", function () {

        enlargedImage.src = image.src;

        enlargedImage.alt = image.alt;

        imageViewer.classList.add("viewer-active");

    });

});

// Close enlarged image
closeImage.addEventListener("click", function () {

    imageViewer.classList.remove("viewer-active");

});

// Close when background is clicked
imageViewer.addEventListener("click", function (event) {

    if (event.target === imageViewer) {

        imageViewer.classList.remove("viewer-active");

    }

});

// Close with Escape key
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        imageViewer.classList.remove("viewer-active");

    }

});


/* =====================================
   6. AUTOMATIC COPYRIGHT YEAR
===================================== */

const footerHeading = document.querySelector("footer h3");

if (footerHeading) {

    const currentYear = new Date().getFullYear();

    footerHeading.innerHTML =
        footerHeading.innerHTML.replace(/\d{4}/, currentYear);

}


/* =====================================
   7. WHATSAPP CONTACT
===================================== */

const whatsappLink = document.querySelector(
    '#social a[href*="wa.me"]'
);

if (whatsappLink) {

    whatsappLink.setAttribute("target", "_blank");

    whatsappLink.setAttribute("rel", "noopener noreferrer");

}


/* =====================================
   8. TIKTOK EXTERNAL LINK
===================================== */

const tiktokLink = document.querySelector(
    '#social a[href*="tiktok.com"]'
);

if (tiktokLink) {

    tiktokLink.setAttribute("target", "_blank");

    tiktokLink.setAttribute("rel", "noopener noreferrer");

}


/* =====================================
   9. WEBSITE LOADED
===================================== */

console.log(
    "KIKKYBEAUTYTOUCH website loaded successfully!"
);