const introLoader = document.querySelector(".intro-loader");

if (introLoader) {
  document.body.classList.add("is-loading");

  window.addEventListener("load", () => {
    window.setTimeout(() => {
      document.body.classList.remove("is-loading");
    }, 2300);
  });
}

const galleryImages = document.querySelectorAll(".product-gallery img");

if (galleryImages.length) {
  const zoom = document.createElement("div");
  zoom.className = "image-zoom";
  zoom.innerHTML = '<button type="button" aria-label="Fermer le zoom">&times;</button><img alt="">';
  document.body.appendChild(zoom);

  const zoomImage = zoom.querySelector("img");
  const closeButton = zoom.querySelector("button");

  const closeZoom = () => {
    zoom.classList.remove("is-open");
    zoomImage.removeAttribute("src");
    zoomImage.alt = "";
    document.body.classList.remove("zoom-open");
  };

  galleryImages.forEach((image) => {
    image.setAttribute("tabindex", "0");
    image.addEventListener("click", () => {
      zoomImage.src = image.currentSrc || image.src;
      zoomImage.alt = image.alt;
      zoom.classList.add("is-open");
      document.body.classList.add("zoom-open");
    });
    image.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        image.click();
      }
    });
  });

  closeButton.addEventListener("click", closeZoom);
  zoom.addEventListener("click", (event) => {
    if (event.target === zoom) closeZoom();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeZoom();
  });
}
