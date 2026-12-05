// 1. Menu Data Array of Objects (Module 6: Arrays & Objects)
const menuItems = [
  {
    name: "Belgium Chocolate Cake",
    category: "cakes",
    price: 1200,
    eggless: true,
    guiltFree: false,
    bestseller: true,
    image: "images/belgium-chocolate-cake.jpg",
    description: "Moist celebration cake crafted with rich Belgian chocolate for a deep, classic flavour."
  },
  {
    name: "Custom Celebration Cake",
    category: "cakes",
    price: 1450,
    eggless: true,
    guiltFree: false,
    bestseller: false,
    image: "images/custom-celebration-cake.jpg",
    description: "Bespoke theme cakes designed fresh on order for bridal showers, birthdays, and milestones."
  },
  {
    name: "Signature Tiramisu Tub",
    category: "tubs",
    price: 390,
    eggless: true,
    guiltFree: false,
    bestseller: true,
    image: "images/tiramisu-tub.jpg",
    description: "Delicate espresso-soaked layers folded with velvety mascarpone cream and dark cocoa dust."
  },
  {
    name: "Biscoff Cheesecake Tub",
    category: "tubs",
    price: 410,
    eggless: true,
    guiltFree: false,
    bestseller: true,
    image: "images/biscoff-cheesecake-tub.jpg",
    description: "Creamy cheesecake layered over a crunchy Lotus Biscoff base with smooth Biscoff spread."
  },
  {
    name: "The Dessert Box (6 Tubs)",
    category: "tubs",
    price: 2600,
    eggless: true,
    guiltFree: false,
    bestseller: false,
    image: "images/dessert-box-hamper.jpg",
    description: "Luxury festive gift box bringing together Creamy Tiramisu, Tres Leches, and Matilda Cake tubs."
  },
  {
    name: "The Macaroon Box (12 Pc)",
    category: "pastries",
    price: 1050,
    eggless: false,
    guiltFree: false,
    bestseller: false,
    image: "images/macaroon-box.jpg",
    description: "Assorted handcrafted macarons in golden caramel, rich chocolate, bright lemon, and crunchy Biscoff."
  },
  {
    name: "Nutella Bomboloni",
    category: "pastries",
    price: 205,
    eggless: true,
    guiltFree: false,
    bestseller: true,
    image: "images/nutella-bomboloni.jpg",
    description: "Soft, pillowy sugar-dusted Italian doughnut generously filled with creamy Nutella."
  },
  {
    name: "Gluten-Free Sugar-Free Dark Chocolate Tea Cake",
    category: "guilt-free",
    price: 270,
    eggless: true,
    guiltFree: true,
    bestseller: true,
    image: "images/guilt-free-tea-cake.jpg",
    description: "Rich, indulgent dark chocolate slice topped with smooth sugar-free chocolate ganache."
  }
];

// 2. DOM Element Selections (Module 7: DOM Manipulation)
const menuGrid = document.getElementById("menuGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const egglessCheckbox = document.getElementById("egglessOnly");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

let activeCategory = "all";

// 3. Render Menu Cards Function using Loops & Conditionals
function renderMenu() {
  menuGrid.innerHTML = "";
  const onlyEggless = egglessCheckbox.checked;

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesEggless = !onlyEggless || item.eggless;
    return matchesCategory && matchesEggless;
  });

  if (filteredItems.length === 0) {
    menuGrid.innerHTML = "<p>No items match this filter combination. Try selecting 'All Items'.</p>";
    return;
  }

  filteredItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "menu-card";

    let badgesHTML = "";
    if (item.eggless) {
      badgesHTML += `<span class="tag tag-eggless">100% Eggless</span>`;
    }
    if (item.guiltFree) {
      badgesHTML += `<span class="tag tag-guiltfree">Sugar-Free &amp; Gluten-Free</span>`;
    }
    if (item.bestseller) {
      badgesHTML += `<span class="tag tag-bestseller">Bestseller</span>`;
    }

    card.innerHTML = `
      <div class="img-crop-frame">
        <img src="${item.image}" alt="${item.name}" />
      </div>
      <div class="menu-card-body">
        <div class="menu-tags">${badgesHTML}</div>
        <div class="menu-card-title">
          <h3>${item.name}</h3>
          <span class="price">₹${item.price}</span>
        </div>
        <p>${item.description}</p>
      </div>
    `;

    menuGrid.appendChild(card);
  });
}

// 4. Filter Event Listeners
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.getAttribute("data-category");
    renderMenu();
  });
});

egglessCheckbox.addEventListener("change", renderMenu);

// Mobile Navigation Toggle
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// 5. Interactive Order / Catering Price Estimator & Form Validation
const orderTypeSelect = document.getElementById("orderType");
const quantityInput = document.getElementById("quantity");
const estimatedPriceEl = document.getElementById("estimatedPrice");
const enquiryForm = document.getElementById("enquiryForm");
const formFeedback = document.getElementById("formFeedback");

function updateEstimate() {
  const selectedOption = orderTypeSelect.options[orderTypeSelect.selectedIndex];
  const rate = Number(selectedOption.getAttribute("data-rate"));
  const qty = Math.max(1, Number(quantityInput.value) || 1);
  const total = rate * qty;
  estimatedPriceEl.textContent = `₹${total.toLocaleString("en-IN")}`;
}

orderTypeSelect.addEventListener("change", updateEstimate);
quantityInput.addEventListener("input", updateEstimate);

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const date = document.getElementById("eventDate").value;
  const service = orderTypeSelect.options[orderTypeSelect.selectedIndex].text.split("(")[0].trim();
  const total = estimatedPriceEl.textContent;

  if (phone.length < 10) {
    formFeedback.style.color = "#a11d2b";
    formFeedback.textContent = "Please enter a valid 10-digit phone or WhatsApp number.";
    return;
  }

  formFeedback.style.color = "#1e6b38";
  formFeedback.textContent = `Thank you, ${name}! Your enquiry for ${service} on ${date} (Est. ${total}) has been recorded. Chef Seher's team will reach out on ${phone} shortly.`;
  enquiryForm.reset();
  updateEstimate();
});

// Initialize Menu on Page Load
renderMenu();

// 6. Interactive Swiggy & Instagram Flavour Explorer
const flavourCatalog = {
  swiggy: [
    {
      name: "Midnight Crunch Cake",
      price: "₹1,250",
      tag: "Swiggy Menu • 100% Veg",
      notes: "Moist chocolate cake layered with rich Belgian chocolate ganache and crunchy butterscotch bits for the perfect mix of creamy and crunch."
    },
    {
      name: "Strawberry Chocolate Cake",
      price: "₹1,300",
      tag: "Swiggy Menu • Seasonal",
      notes: "Rich chocolate cake layered with smooth chocolate cream and fresh strawberries, balancing deep cocoa with fruity sweetness."
    },
    {
      name: "Black Forest Cake",
      price: "₹1,249",
      tag: "Swiggy Menu • Classic",
      notes: "Layers of rich chocolate sponge with smooth ganache, fresh whipped cream, and juicy cherries."
    },
    {
      name: "Pineapple Cake",
      price: "₹1,050",
      tag: "Swiggy Menu • Light & Fruity",
      notes: "Soft, moist vanilla cake layered with juicy pineapple chunks and a light, creamy frosting."
    },
    {
      name: "Mix Fruit Cake",
      price: "₹1,200",
      tag: "Swiggy Menu • Fresh Fruit",
      notes: "Soft, moist vanilla sponge loaded with juicy seasonal fruits and lightly frosted for an indulgent bite."
    },
    {
      name: "Almond Croissant & Chocolate Macaron",
      price: "Assorted",
      tag: "Swiggy Best-Sellers",
      notes: "Flaky French-style almond croissant and crisp, chewy chocolate macarons baked fresh in C-Scheme."
    }
  ],
  instagram: [
    {
      name: "Signature Sushi Cake",
      price: "Custom Order",
      tag: "Instagram Special • Savoury",
      notes: "Crafted for sushi lovers who can never say no—layered savoury sushi tiers styled like a celebration cake. Available on pre-order."
    },
    {
      name: "Mixed Berry Chocolate Macaron Cake",
      price: "Custom Order",
      tag: "Instagram Special • Celebration",
      notes: "Loaded with rich chocolate, topped with fresh berries, and finished with dreamy mixed berry macarons for a fruity-indulgent balance."
    },
    {
      name: "Chocolate Raspberry Cake",
      price: "Custom Order",
      tag: "Instagram Favourite",
      notes: "Velvety dark chocolate sponge paired with tart, vibrant raspberry layers—one of Serí's most-loved custom celebration flavours."
    },
    {
      name: "Pinterest-Style Cartoon Drip Cake",
      price: "Custom Order",
      tag: "Chef Seher Custom",
      notes: "Hand-piped vintage cartoon-style strawberry drip cake designed for birthdays and bespoke themed milestones."
    }
  ]
};

const flavourTabs = document.querySelectorAll(".flavour-tab");
const flavourPillsContainer = document.getElementById("flavourPills");
const flavourDetailBox = document.getElementById("flavourDetailBox");

let currentFlavourGroup = "swiggy";
let currentFlavourIndex = 0;

function renderFlavourExplorer() {
  if (!flavourPillsContainer || !flavourDetailBox) return;

  const items = flavourCatalog[currentFlavourGroup];
  flavourPillsContainer.innerHTML = "";

  items.forEach((item, idx) => {
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = `flavour-pill ${idx === currentFlavourIndex ? "active" : ""}`;
    pill.textContent = item.name;
    pill.addEventListener("click", () => {
      currentFlavourIndex = idx;
      renderFlavourExplorer();
    });
    flavourPillsContainer.appendChild(pill);
  });

  const selected = items[currentFlavourIndex];
  flavourDetailBox.innerHTML = `
    <div class="flavour-detail-top">
      <h4>${selected.name}</h4>
      <span class="price">${selected.price}</span>
    </div>
    <span class="tag tag-eggless" style="display:inline-block; margin-bottom:0.6rem;">${selected.tag}</span>
    <p>${selected.notes}</p>
  `;
}

flavourTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    flavourTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    currentFlavourGroup = tab.getAttribute("data-group");
    currentFlavourIndex = 0;
    renderFlavourExplorer();
  });
});

renderFlavourExplorer();
