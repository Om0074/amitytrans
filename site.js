const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("is-open", !isOpen);
});

navLinks?.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    }
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

document.querySelectorAll("form[data-mailto]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const subject = form.dataset.mailSubject.replace("{name}", data.get("Name") || data.get("name") || "Website visitor");
      const body = [...data.entries()]
        .map(([label, value]) => `${label}: ${value || "Not provided"}`)
        .join("\n");
      window.location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
});

const enquiryProduct = new URLSearchParams(window.location.search).get("product");
if (enquiryProduct) {
  const messageField = document.querySelector('form[data-mailto] textarea[name="Message"]');
  if (messageField && !messageField.value) {
    messageField.value = `I'm interested in: ${enquiryProduct}.\n\nPlease share more information and a quote.`;
  }
}

const catalog = document.querySelector("#product-catalog");
if (catalog) {
    const cards = [...catalog.querySelectorAll(".catalog-card")];
    const filters = [...document.querySelectorAll(".catalog-filter")];
    const search = document.querySelector("#product-search");
    const count = document.querySelector("#visible-product-count");
    const emptyState = document.querySelector("#catalog-empty");
    let activeCategory = "all";

    cards.forEach((card) => {
      const imageLink = card.querySelector(".catalog-image");
      const productId = new URL(imageLink.href).searchParams.get("item");
      const images = window.amityProductImages[productId];
      const mainImage = imageLink.querySelector("img");
      const productName = card.querySelector(".catalog-title-link").textContent.trim();
      mainImage.src = images[0];

      if (images.length < 2) return;

      const gallery = document.createElement("div");
      const thumbnails = document.createElement("div");
      gallery.className = "catalog-image-gallery";
      thumbnails.className = "catalog-thumbnails";
      imageLink.parentNode.insertBefore(gallery, imageLink);
      gallery.append(imageLink, thumbnails);

      images.forEach((src, index) => {
        const button = document.createElement("button");
        const thumbnail = document.createElement("img");
        button.type = "button";
        button.className = "catalog-thumbnail";
        button.setAttribute("aria-label", `View ${productName} photo ${index + 1}`);
        button.setAttribute("aria-pressed", String(index === 0));
        thumbnail.src = src;
        thumbnail.alt = "";
        thumbnail.loading = "lazy";
        button.append(thumbnail);
        button.addEventListener("click", () => {
          mainImage.src = src;
          mainImage.alt = `${productName} — photo ${index + 1}`;
          thumbnails.querySelectorAll(".catalog-thumbnail").forEach((item) => {
            item.setAttribute("aria-pressed", String(item === button));
          });
        });
        thumbnails.append(button);
      });
    });

    const updateCatalog = () => {
      const query = search.value.trim().toLowerCase();
      let visibleCount = 0;

      cards.forEach((card) => {
        const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
        const matchesSearch = !query || `${card.dataset.search} ${card.textContent}`.toLowerCase().includes(query);
        const isVisible = matchesCategory && matchesSearch;
        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      count.textContent = String(visibleCount);
      emptyState.hidden = visibleCount > 0;
    };

    filters.forEach((filter) => {
      filter.addEventListener("click", () => {
        activeCategory = filter.dataset.filter;
        filters.forEach((item) => {
          const isActive = item === filter;
          item.classList.toggle("is-active", isActive);
          item.setAttribute("aria-pressed", String(isActive));
        });
        updateCatalog();
      });
    });

    search.addEventListener("input", updateCatalog);

    const openSpecificationFromHash = () => {
      const specification = document.getElementById(location.hash.slice(1));
      if (specification instanceof HTMLDetailsElement) specification.open = true;
    };

    openSpecificationFromHash();
    window.addEventListener("hashchange", openSpecificationFromHash);
}
