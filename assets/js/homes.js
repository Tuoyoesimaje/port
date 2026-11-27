const listings = [
  {
    id: 1,
    title: "Terrace duplex",
    area: "Lekki",
    type: "House",
    price: 185000000,
    period: "",
    beds: 4,
    baths: 5,
    size: "420 sqm",
    image:
      "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=900&q=76&fm=webp&fit=crop",
    alt: "Contemporary villa with landscaped surroundings",
  },
  {
    id: 2,
    title: "Two-bedroom apartment",
    area: "Yaba",
    type: "Apartment",
    price: 4500000,
    period: " / year",
    beds: 2,
    baths: 2,
    size: "118 sqm",
    image:
      "https://images.pexels.com/photos/164522/pexels-photo-164522.jpeg?auto=compress&cs=tinysrgb&w=900&q=76&fm=webp&fit=crop",
    alt: "Bright apartment living room",
  },
  {
    id: 3,
    title: "Semi-detached house",
    area: "Ikeja",
    type: "House",
    price: 95000000,
    period: "",
    beds: 3,
    baths: 4,
    size: "310 sqm",
    image:
      "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=900&q=76&fm=webp&fit=crop",
    alt: "Large house in a residential estate",
  },
  {
    id: 4,
    title: "Detached family house",
    area: "Lekki",
    type: "House",
    price: 240000000,
    period: "",
    beds: 5,
    baths: 6,
    size: "510 sqm",
    image:
      "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=900&q=76&fm=webp&fit=crop",
    alt: "Modern suburban house exterior",
  },
];
const grid = document.querySelector("#property-grid");
const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});
function render(items) {
  grid.innerHTML = items
    .map(
      (item) =>
        `<article class="property-card reveal is-visible"><button type="button" data-property="${item.id}" aria-label="View ${item.title} in ${item.area}"><img src="${item.image}" width="1600" height="1067" loading="lazy" decoding="async" alt="${item.alt}"><div class="property-copy">        <p class="area">${item.area} · Sample listing</p><p class="price">${naira.format(item.price)}${item.period}</p><h3>${item.title}</h3><p class="meta"><span>${item.beds} beds</span><span>${item.baths} baths</span><span>${item.size}</span></p></div></button></article>`,
    )
    .join("");
}
render(listings);
const filterForm = document.querySelector("#property-filter");
filterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const cards = [...grid.querySelectorAll(".property-card")];
  cards.forEach((card) => (card.style.opacity = "0"));
  setTimeout(() => {
    const area = document.querySelector("#area-filter").value,
      type = document.querySelector("#type-filter").value,
      max = document.querySelector("#price-filter").value;
    let items = listings.filter(
      (item) =>
        (area === "all" || item.area === area) &&
        (type === "all" || item.type === type) &&
        (max === "all" || item.price <= Number(max)),
    );
    const sort = document.querySelector("#price-sort").value;
    if (sort === "low") items = [...items].sort((a, b) => a.price - b.price);
    if (sort === "high") items = [...items].sort((a, b) => b.price - a.price);
    if (!items.length) {
      grid.innerHTML = '<p class="empty-state">No homes match those filters.</p>';
    } else {
      render(items);
      [...grid.querySelectorAll(".property-card")].forEach((card, i) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(10px)";
        setTimeout(() => {
          card.style.opacity = "1";
          card.style.transform = "none";
          card.style.transition = "opacity 260ms ease,transform 260ms var(--eo)";
        }, i * 40);
      });
    }
    document.querySelector("#result-count").textContent =
      `${items.length} sample ${items.length === 1 ? "listing" : "listings"}`;
  }, 150);
});
document.querySelector("#price-sort").addEventListener("change", () => filterForm.requestSubmit());
const dialog = document.querySelector("#property-dialog");
let propertyTrigger = null;
grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-property]");
  if (!button) return;
  propertyTrigger = button;
  const item = listings.find((x) => x.id === Number(button.dataset.property));
  document.querySelector("#dialog-image").src = item.image;
  document.querySelector("#dialog-image").alt = item.alt;
  document.querySelector("#dialog-area").textContent = `${item.area} · ${item.type}`;
  document.querySelector("#property-dialog-title").textContent = item.title;
  document.querySelector("#dialog-price").textContent = `${naira.format(item.price)}${item.period}`;
  document.querySelector("#dialog-meta").textContent =
    `${item.beds} beds · ${item.baths} baths · ${item.size}`;
  document.body.style.overflow = "hidden";
  dialog.showModal();
  dialog.querySelector(".dialog-close").focus();
});
dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => {
  document.body.style.overflow = "";
  propertyTrigger?.focus();
});
dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  dialog.close();
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.querySelector("#inspection-form button").addEventListener("click", (event) => {
  const form = event.currentTarget.closest("form");
  const invalidField = [...form.querySelectorAll("[required]")].find(
    (field) => !field.checkValidity(),
  );
  if (invalidField) {
    form.querySelector(".inspection-status").textContent = "Please complete the required fields.";
    invalidField.focus();
    return;
  }
  form.querySelector(".inspection-status").textContent = "Demo only. Nothing was sent or stored.";
  form.reset();
});
