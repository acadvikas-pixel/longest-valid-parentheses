// Sample furniture used for this class project.
const furniture = [
  { id: 1, name: "Sofa", category: "Sofa", price: 25000, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80" },
  { id: 2, name: "Lounge Chair", category: "Chair", price: 8500, image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=700&q=80" },
  { id: 3, name: "Dining Table", category: "Table", price: 18000, image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=700&q=80" },
  { id: 4, name: "Bed", category: "Bed", price: 32000, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80" },
  { id: 5, name: "Dining Chair", category: "Chair", price: 4500, image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=700&q=80" },
  { id: 6, name: "Coffee Table", category: "Table", price: 6500, image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=700&q=80" },
  { id: 7, name: "Wooden Cabinet", category: "Storage", price: 20000, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=700&q=80" },
  { id: 8, name: "Small Sofa", category: "Sofa", price: 19000, image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=700&q=80" }
];

let cart = [];

// Show the furniture cards on the page.
function showFurniture() {
  const searchText = document.getElementById("search").value.toLowerCase();
  const chosenCategory = document.getElementById("category").value;
  const sortOrder = document.getElementById("sort").value;

  let itemsToShow = furniture.filter(function (item) {
    const matchesSearch = item.name.toLowerCase().includes(searchText);
    const matchesCategory = chosenCategory === "all" || item.category === chosenCategory;
    return matchesSearch && matchesCategory;
  });

  if (sortOrder === "low") {
    itemsToShow.sort(function (a, b) { return a.price - b.price; });
  } else if (sortOrder === "high") {
    itemsToShow.sort(function (a, b) { return b.price - a.price; });
  }

  const productList = document.getElementById("product-list");
  document.getElementById("no-results").textContent = searchText
    ? "No furniture matched your search. Try another word."
    : "No products in this category yet. Choose another category.";
  productList.innerHTML = "";

  itemsToShow.forEach(function (item) {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='assets/sofa.jpg'">
      <div class="product-info">
        <h3>${item.name}</h3>
        <p>Category: ${item.category}</p>
        <p>Price: ₹${item.price.toLocaleString("en-IN")}</p>
        <button onclick="addToCart(${item.id})">Add to Cart</button>
      </div>`;
    productList.appendChild(card);
  });

  document.getElementById("no-results").hidden = itemsToShow.length !== 0;
}

// Add one item to the shopping cart.
function addToCart(itemId) {
  const foundItem = furniture.find(function (item) { return item.id === itemId; });
  const cartItem = cart.find(function (item) { return item.id === itemId; });

  if (cartItem) {
    cartItem.quantity = cartItem.quantity + 1;
  } else {
    cart.push({ id: foundItem.id, name: foundItem.name, price: foundItem.price, quantity: 1 });
  }

  updateCart();
}

// Update the cart panel, item count and total price.
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  let totalPrice = 0;
  let itemCount = 0;

  cart.forEach(function (item) {
    totalPrice = totalPrice + item.price * item.quantity;
    itemCount = itemCount + item.quantity;

    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `<span>${item.name} × ${item.quantity}</span>
      <span>₹${(item.price * item.quantity).toLocaleString("en-IN")}</span>
      <button onclick="removeFromCart(${item.id})">Remove</button>`;
    cartItems.appendChild(row);
  });

  document.getElementById("cart-count").textContent = itemCount;
  document.getElementById("cart-total").textContent = "₹" + totalPrice.toLocaleString("en-IN");
}

// Remove an item from the cart.
function removeFromCart(itemId) {
  cart = cart.filter(function (item) { return item.id !== itemId; });
  updateCart();
}

// Connect the form controls to the product list.
document.getElementById("search").addEventListener("input", showFurniture);
document.getElementById("category").addEventListener("change", showFurniture);
document.getElementById("sort").addEventListener("change", showFurniture);

// Open and close the shopping cart.
document.getElementById("show-cart").addEventListener("click", function () {
  document.getElementById("cart-panel").hidden = false;
});
document.getElementById("close-cart").addEventListener("click", function () {
  document.getElementById("cart-panel").hidden = true;
});

// Show a demo message when the contact form is submitted.
document.getElementById("contact-form").addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("form-message").textContent = "Thank you, " + document.getElementById("name").value + "! This is a demo; your message was not sent.";
  this.reset();
});

// Display the products when the page first opens.
showFurniture();
updateCart();
