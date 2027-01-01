const products = {
  "ct-indoor": {
    name: "Indoor Current Transformers",
    category: "Instrument transformers",
    badge: "Indoor",
    description: "Wound-primary, window-type and bar-type current transformers for indoor measurement and protection.",
    image: "assets/original/product/3.png",
    images: ["assets/original/product/3.png"],
    features: ["Operating voltage: 3.6–36 kV", "Primary current up to 2,000 A; window type up to 4,000 A", "Short-time current up to 40 kA for 1 second"],
    specGroups: [{ title: "Indoor current transformer", rows: [
      ["Type", "Wound primary, window type, bar type"],
      ["Operating voltage", "3.6, 7.2, 12, 24, 36 kV"],
      ["Primary current", "Up to 2,000 A; window type up to 4,000 A"],
      ["Secondary current", "5 A, 1 A, 0.5778 A, 3.78 A (others on request)"],
      ["Short-time current", "Up to 40 kA for 1 second (others on request)"],
      ["Rated burden", "5, 10, 15, 20, 30, 50 VA (others on request)"],
      ["Accuracy class", "0.2S, 05S, 0.2, 0.5, 1.0, 3.0, 5P10, 5P15, 5P20 (others on request)"],
      ["Insulation class", "B (others on request)"],
      ["Frequency", "50/60 Hz"],
      ["Reference standard", "IS 2705 / IS 16227 Parts 1–4; IEC 60044-1"]
    ]}],
  },
  "ct-outdoor": {
    name: "Outdoor Current Transformers",
    category: "Instrument transformers",
    badge: "Outdoor",
    description: "Live-tank, dead-tank and resin-cast dry current transformers for outdoor measurement and protection.",
    image: "assets/original/product/14.png",
    images: ["assets/original/product/14.png", "assets/original/product/9.png", "assets/original/product/16.png"],
    features: ["Operating voltage: 7.2–132 kV", "Primary current up to 2,000 A", "Short-time current up to 40 kA for 3 seconds"],
    specGroups: [{ title: "Outdoor current transformer", rows: [
      ["Type", "Live tank, dead tank, resin-cast dry"],
      ["Operating voltage", "7.2, 12, 17.5, 24, 36, 72, 132 kV"],
      ["Primary current", "Up to 2,000 A"],
      ["Secondary current", "5 A, 1 A, 0.5778 A, 3.78 A (others on request)"],
      ["Short-time current", "Up to 40 kA for 3 seconds (others on request)"],
      ["Rated burden", "5, 10, 15, 20, 30, 50 VA (others on request)"],
      ["Accuracy class", "0.2S, 05S, 0.2, 0.5, 1.0, 3.0, 5P10, 5P15, 5P20 (others on request)"],
      ["Insulation class", "A, B, F (others on request)"],
      ["Frequency", "50/60 Hz"],
      ["Reference standard", "IS 2705 / IS 16227 Parts 1–4; IEC 60044-1"]
    ]}],
  },
  "pt-indoor": {
    name: "Indoor Potential Transformers",
    category: "Instrument transformers",
    badge: "Indoor",
    description: "Single-, two- and three-phase potential transformers for indoor voltage measurement.",
    image: "assets/original/product/4.png",
    images: ["assets/original/product/4.png", "assets/original/product/2.png"],
    features: ["Operating voltage: 3.6–36 kV", "Single-, two- and three-phase types", "Rated burden up to 300 VA"],
    specGroups: [{ title: "Indoor potential transformer", rows: [
      ["Type", "Single phase, two phase, three phase"],
      ["Operating voltage", "3.6, 7.2, 12, 24, 36 kV"],
      ["Secondary rating", "110 V, 110 √3 V, 110/3 V, 190 V"],
      ["Rated burden", "25, 50, 100, 150, 200, 300 VA (others on request)"],
      ["Accuracy class", "0.2, 0.5, 1.0, 3.0, 3P, 5P, 6P (others on request)"],
      ["Frequency", "50/60 Hz"],
      ["Insulation class", "B (others on request)"],
      ["Earthing", "Earthed / unearthed"],
      ["Reference standard", "IS 3156 / IS 16227; IEC 60044-2"]
    ]}],
    sourceNote: "The original page labels the secondary voltage values as “Secondary Current”; the values are shown with volts as listed.",
  },
  "pt-outdoor": {
    name: "Outdoor Potential Transformers",
    category: "Instrument transformers",
    badge: "Outdoor",
    description: "Dead-tank and resin-cast dry potential transformers for outdoor voltage measurement.",
    image: "assets/original/product/13.png",
    images: ["assets/original/product/13.png", "assets/original/product/10.png", "assets/original/product/12.png"],
    features: ["Operating voltage: 12–132 kV", "Dead-tank and resin-cast dry types", "Rated burden up to 300 VA"],
    specGroups: [{ title: "Outdoor potential transformer", rows: [
      ["Type", "Dead tank, resin-cast dry"],
      ["Operating voltage", "12, 24, 36, 72, 132 kV"],
      ["Secondary rating", "110 V, 110 √3 V, 110/3 V, 190 V"],
      ["Rated burden", "25, 50, 100, 150, 200, 300 VA (others on request)"],
      ["Accuracy class", "0.2, 0.5, 1.0, 3.0, 3P, 5P, 6P (others on request)"],
      ["Frequency", "50/60 Hz"],
      ["Insulation class", "A, B, F (others on request)"],
      ["Earthing", "Earthed / unearthed"],
      ["Reference standard", "IS 3156 / IS 16227; IEC 60044-2"]
    ]}],
    sourceNote: "The original page labels the secondary voltage values as “Secondary Current”; the values are shown with volts as listed.",
  },
  "rvt-indoor": {
    name: "Indoor Residual Voltage Transformers",
    category: "Instrument transformers",
    badge: "Indoor",
    description: "Dead-tank residual voltage transformers for indoor system measurement and protection.",
    image: "assets/original/product/rvt-indoor.jpeg",
    images: ["assets/original/product/rvt-indoor.jpeg", "assets/original/gallery/1.jpeg"],
    features: ["Operating voltage: 12, 24 and 36 kV", "Dead-tank type", "Earthed or unearthed configurations"],
    specGroups: [{ title: "Indoor residual voltage transformer", rows: [
      ["Type", "Dead tank"],
      ["Operating voltage", "12, 24, 36 kV"],
      ["Secondary rating", "110 V, 110 √3 V, 110/3 V, 190 V"],
      ["Rated burden", "25, 50, 100, 150, 200, 300 VA (others on request)"],
      ["Accuracy class", "0.2, 0.5, 1.0, 3.0, 3P, 5P, 6P (others on request)"],
      ["Frequency", "50/60 Hz"],
      ["Insulation class", "A, B, F (others on request)"],
      ["Earthing", "Earthed / unearthed"],
      ["Reference standard", "IS 3156 / IS 16227; IEC 60044-2"]
    ]}],
    sourceNote: "The original page labels the secondary voltage values as “Secondary Current”; the values are shown with volts as listed.",
  },
  "rvt-outdoor": {
    name: "Outdoor Residual Voltage Transformers",
    category: "Instrument transformers",
    badge: "Outdoor",
    description: "Dead-tank residual voltage transformers for outdoor system measurement and protection.",
    image: "assets/original/product/15.png",
    images: ["assets/original/product/15.png"],
    features: ["Operating voltage: 12, 24 and 36 kV", "Dead-tank type", "Earthed or unearthed configurations"],
    specGroups: [{ title: "Outdoor residual voltage transformer", rows: [
      ["Type", "Dead tank"],
      ["Operating voltage", "12, 24, 36 kV"],
      ["Secondary rating", "110 V, 110 √3 V, 110/3 V, 190 V"],
      ["Rated burden", "25, 50, 100, 150, 200, 300 VA (others on request)"],
      ["Accuracy class", "0.2, 0.5, 1.0, 3.0, 3P, 5P, 6P (others on request)"],
      ["Frequency", "50/60 Hz"],
      ["Insulation class", "A, B, F (others on request)"],
      ["Earthing", "Earthed / unearthed"],
      ["Reference standard", "IS 3156 / IS 16227; IEC 60044-2"]
    ]}],
    sourceNote: "The original page labels the secondary voltage values as “Secondary Current”; the values are shown with volts as listed.",
  },
  "metering-indoor": {
    name: "Indoor Metering Cubicles",
    category: "Metering equipment",
    badge: "Indoor",
    description: "Indoor high-tension metering cubicles for utility and industrial power distribution.",
    image: "assets/original/product/24.png",
    images: ["assets/original/product/24.png", "assets/original/product/18.png"],
    features: ["Operating voltage: 12, 24 and 36 kV", "Primary current up to 300 A", "Short-time current up to 40 kA for 1 second"],
    specGroups: [{ title: "Indoor H.T. metering cubicle", rows: [
      ["Type", "Indoor H.T. metering cubicle"],
      ["Operating voltage", "12, 24, 36 kV"],
      ["Primary current", "Up to 300 A"],
      ["Secondary current", "5 A, 1 A (others on request)"],
      ["Secondary voltage", "110 V, 110 √3 V"],
      ["Short-time current", "Up to 40 kA for 1 second"],
      ["Rated burden", "5, 10, 15, 20, 20 VA as listed on source page"],
      ["Accuracy class", "0.2S, 05S, 0.2, 0.5 (others on request)"],
      ["Frequency", "50 Hz"],
      ["Reference standard", "IS 2705 / IS 16227"]
    ]}],
    sourceNote: "The source page lists rated burden as “5,10,15, 20 20VA”; confirm the intended burden values with Amitytrans.",
  },
  "metering-outdoor": {
    name: "Outdoor Metering Cubicles",
    category: "Metering equipment",
    badge: "Outdoor",
    description: "Outdoor high-tension metering cubicles for utility and industrial power distribution.",
    image: "assets/original/product/24.png",
    images: ["assets/original/product/24.png", "assets/original/product/18.png"],
    features: ["Operating voltage: 12, 24 and 36 kV", "Primary current up to 300 A", "Short-time current up to 40 kA for 1 second"],
    specGroups: [{ title: "Outdoor H.T. metering cubicle", rows: [
      ["Type", "Outdoor H.T. metering cubicle"],
      ["Operating voltage", "12, 24, 36 kV"],
      ["Primary current", "Up to 300 A"],
      ["Secondary current", "5 A, 1 A (others on request)"],
      ["Secondary voltage", "110 V, 110 √3 V"],
      ["Short-time current", "Up to 40 kA for 1 second"],
      ["Rated burden", "5, 10, 15, 20, 20 VA as listed on source page"],
      ["Accuracy class", "0.2S, 05S, 0.2, 0.5 (others on request)"],
      ["Frequency", "50 Hz"],
      ["Insulation class", "A, B, F (others on request)"],
      ["Reference standard", "IS 2705 / IS 16227"]
    ]}],
    sourceNote: "The source page lists rated burden as “5,10,15, 20 20VA”; confirm the intended burden values with Amitytrans.",
  },
  "ct-pt-metering-unit": {
    name: "Indoor CT/PT Metering Units",
    category: "Metering equipment",
    badge: "Indoor",
    description: "Combined indoor current and potential transformer metering arrangements. Contact Amitytrans to confirm the required configuration and ratings.",
    image: "assets/original/product/20.png",
    images: ["assets/original/product/20.png"],
    features: ["Combined indoor CT and PT metering arrangement", "Configuration and ratings confirmed by enquiry"],
    specGroups: [{ title: "LT CT ratings shown on the linked source page", rows: [
      ["Type", "Wound primary, window type, bar type"],
      ["Operating voltage", "0.72 kV"],
      ["Primary current", "Up to 5,000 A"],
      ["Secondary current", "5 A, 1 A, 0.5778 A, 3.78 A (others on request)"],
      ["Short-time current", "Up to 40 kA for 1 second (others on request)"],
      ["Rated burden", "5, 10, 15, 20, 30, 50 VA (others on request)"],
      ["Accuracy class", "0.2S, 05S, 0.2, 0.5, 1.0, 3.0, 5P10, 5P15, 5P20 (others on request)"],
      ["Frequency", "50/60 Hz"],
      ["Reference standard", "IS 2705 / IS 16227 Parts 1–4; IEC 60044-1"]
    ]}],
    sourceNote: "The original product list links CT/PT Metering Units — Indoor to the LT CT specification page. These are the ratings published at that link, not a separate confirmed specification for a combined CT/PT unit. Confirm the combined-unit configuration and ratings with Amitytrans.",
  },
  "lt-current-transformer": {
    name: "Indoor LT Current Transformers",
    category: "Low-voltage transformers",
    badge: "Indoor · 0.72 kV",
    description: "Low-tension current transformers in wound-primary, window-type and bar-type designs for measurement and protection.",
    image: "assets/original/product/20.png",
    images: ["assets/original/product/20.png", "assets/original/product/6.png"],
    features: ["Operating voltage: 0.72 kV", "Primary current up to 5,000 A", "Up to 40 kA short-time current for 1 second"],
    specGroups: [
      { title: "LT current transformer", rows: [
        ["Type", "Wound primary, window type, bar type"],
        ["Operating voltage", "0.72 kV"],
        ["Primary current", "Up to 5,000 A"],
        ["Secondary current", "5 A, 1 A, 0.5778 A, 3.78 A (others on request)"],
        ["Short-time current", "Up to 40 kA for 1 second (others on request)"],
        ["Rated burden", "5, 10, 15, 20, 30, 50 VA (others on request)"],
        ["Accuracy class", "0.2S, 05S, 0.2, 0.5, 1.0, 3.0, 5P10, 5P15, 5P20 (others on request)"],
        ["Frequency", "50/60 Hz"],
        ["Reference standard", "IS 2705 / IS 16227 Parts 1–4; IEC 60044-1"]
      ]}
    ],
  },
  "lt-potential-transformer": {
    name: "Indoor LT Potential Transformers",
    category: "Low-voltage transformers",
    badge: "Indoor · 0.72 kV",
    description: "Single-, two- and three-phase low-tension potential transformers for electrical measurement applications.",
    image: "assets/original/product/21.png",
    images: ["assets/original/product/21.png", "assets/original/product/7.png"],
    features: ["Operating voltage: 0.72 kV", "Single-, two- and three-phase types", "Rated burden up to 5,000 VA"],
    specGroups: [
      { title: "LT potential transformer", rows: [
        ["Type", "Single phase, two phase, three phase"],
        ["Operating voltage", "0.72 kV"],
        ["Secondary rating", "110 V, 230 V, 440 V (others on request)"],
        ["Rated burden", "Up to 5,000 VA (others on request)"],
        ["Frequency", "50/60 Hz"],
        ["Reference standard", "IS 3156 / IS 16227"]
      ]}
    ],
    sourceNote: "The original specification page labels 110 V, 230 V and 440 V as “Secondary Current”; the values are shown as listed with volts. Please confirm the rating with Amitytrans.",
  },
  "hv-test-set": {
    name: "High-Voltage Test Sets",
    category: "Testing equipment",
    badge: "Project specific",
    description: "High-voltage test equipment for electrical testing and commissioning requirements.",
    image: "assets/original/product/17.png",
    images: ["assets/original/product/17.png"],
    features: ["Discuss your test application with our team", "Configuration and ratings confirmed by enquiry"],
    specGroups: [],
    sourceNote: "A detailed rating table is not published on the product pages. Contact Amitytrans to discuss your testing requirements."
  },
  "electrical-panels": {
    name: "CR, PCC, MCC & APFC Panels",
    category: "Electrical panels",
    badge: "Custom configurations",
    description: "Electrical panel solutions for power distribution and control, with configurations developed around the project requirement.",
    image: "assets/original/gallery/10.jpeg",
    images: ["assets/original/gallery/10.jpeg"],
    features: ["CR, PCC, MCC and APFC panels", "Special CT and PT designs on request", "Ratings and configuration confirmed by enquiry"],
    specGroups: [],
    sourceNote: "Panel ratings and configurations depend on the project. Contact Amitytrans with your application details for a suitable specification."
  }
};

window.amityProductImages = Object.fromEntries(
  Object.entries(products).map(([id, product]) => [id, product.images])
);

const params = new URLSearchParams(window.location.search);
const productId = params.get("item");
const product = productId && Object.hasOwn(products, productId) ? products[productId] : null;
const productMain = document.querySelector("#product-detail");
const notFound = document.querySelector("#product-not-found");

if (productMain && notFound) {
  if (!product) {
    productMain.hidden = true;
    notFound.hidden = false;
  } else {
  document.title = `${product.name} | Amitytrans Techno India`;
  document.querySelector('meta[name="description"]').content = product.description;
  document.querySelector("#product-breadcrumb-name").textContent = product.name;
  document.querySelector("#product-category").textContent = product.category;
  document.querySelector("#product-badge").textContent = product.badge;
  document.querySelector("#product-name").textContent = product.name;
  document.querySelector("#product-description").textContent = product.description;
  document.querySelector("#product-enquire").href = `contact.html?product=${encodeURIComponent(product.name)}`;

  const mainImage = document.querySelector("#product-main-image");
  mainImage.src = product.image;
  mainImage.alt = product.name;

  const thumbnails = document.querySelector("#product-thumbnails");
  product.images.forEach((src, index) => {
    const button = document.createElement("button");
    const image = document.createElement("img");
    button.type = "button";
    button.className = "product-thumbnail";
    button.setAttribute("aria-label", `View ${product.name} photo ${index + 1}`);
    button.setAttribute("aria-pressed", String(index === 0));
    image.src = src;
    image.alt = "";
    image.loading = "lazy";
    button.append(image);
    button.addEventListener("click", () => {
      mainImage.src = src;
      mainImage.alt = `${product.name} — photo ${index + 1}`;
      thumbnails.querySelectorAll(".product-thumbnail").forEach((thumbnail) => {
        thumbnail.setAttribute("aria-pressed", String(thumbnail === button));
      });
    });
    thumbnails.append(button);
  });

  const features = document.querySelector("#product-features");
  product.features.forEach((feature) => {
    const item = document.createElement("li");
    item.textContent = feature;
    features.append(item);
  });

  const specificationContainer = document.querySelector("#product-specifications");
  product.specGroups.forEach((group) => {
    const details = document.createElement("details");
    details.className = "product-spec-group";
    details.open = true;
    const summary = document.createElement("summary");
    summary.textContent = group.title;
    const wrapper = document.createElement("div");
    wrapper.className = "product-spec-table-wrap";
    const table = document.createElement("table");
    table.className = "spec-table";
    const tbody = document.createElement("tbody");

    group.rows.forEach(([label, value]) => {
      const row = document.createElement("tr");
      const heading = document.createElement("th");
      const cell = document.createElement("td");
      heading.scope = "row";
      heading.textContent = label;
      cell.textContent = value;
      row.append(heading, cell);
      tbody.append(row);
    });

    table.append(tbody);
    wrapper.append(table);
    details.append(summary, wrapper);
    specificationContainer.append(details);
  });

  if (product.specGroups.length === 0) {
    const unavailable = document.createElement("p");
    unavailable.className = "spec-note";
    unavailable.textContent = "No detailed product ratings are published for this item. Contact Amitytrans to confirm the configuration and ratings for your application.";
    specificationContainer.append(unavailable);
  }

  const sourceNote = document.querySelector("#product-source-note");
  if (product.sourceNote) {
    sourceNote.textContent = product.sourceNote;
  } else {
    sourceNote.hidden = true;
  }

  const fullSpecLink = document.querySelector("#full-spec-link");
  fullSpecLink.href = "products.html#product-catalog";
  }
}
