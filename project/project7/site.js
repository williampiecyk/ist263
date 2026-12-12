const lightbox = document.createElement("dialog");
lightbox.className = "lightbox";
lightbox.setAttribute("aria-label", "Enlarged photo");

lightbox.innerHTML =
    '<button type="button" class="lightbox-close" aria-label="Close photo">&times;</button>' +
    '<img class="lightbox-img" alt="">' +
    '<p class="lightbox-caption"></p>';

document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector(".lightbox-img");
const lightboxCaption = lightbox.querySelector(".lightbox-caption");
const closeButton = lightbox.querySelector(".lightbox-close");

const photos = document.querySelectorAll("img.zoomable");

photos.forEach(function (photo) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "zoom-button";
    button.setAttribute("aria-label", "Enlarge photo: " + photo.alt);

    photo.parentNode.insertBefore(button, photo);
    button.appendChild(photo);                   

    button.addEventListener("click", function () {
        openLightbox(photo);
    });
});

function openLightbox(photo) {
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.alt;

    const figure = photo.closest("figure");
    const credit = figure ? figure.querySelector("figcaption") : null;
    if (credit) {
        lightboxCaption.textContent = credit.textContent.replace(/\s+/g, " ").trim();
    } else {
        lightboxCaption.textContent = "";
    }

    lightbox.showModal();             
    document.body.style.overflow = "hidden"; 
}

closeButton.addEventListener("click", function () {
    lightbox.close();
});

lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        lightbox.close();
    }
});

lightbox.addEventListener("close", function () {
    document.body.style.overflow = "";
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
    const boxes = document.querySelectorAll(".panel, .form-panel, .side-box");

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);   
            }
        });
    }, { threshold: 0.15 });

    boxes.forEach(function (box, index) {
        box.classList.add("reveal");
        box.style.transitionDelay = (index % 3) * 120 + "ms";
        observer.observe(box);
    });
}