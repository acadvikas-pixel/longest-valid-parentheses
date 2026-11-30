// Sample furniture used for this class project.
const furniture = [
  { id: 1, name: "Sunday Sofa", category: "Sofa", price: 68900, image: "assets/sofa.jpg" },
  { id: 2, name: "Lounge Chair", category: "Chair", price: 28900, image: "assets/lounge-chair.jpg" },
  { id: 3, name: "Wooden Dining Table", category: "Table", price: 42500, image: "assets/table.jpg" },
  { id: 4, name: "Queen Bed", category: "Bed", price: 74900, image: "assets/bed.jpg" },
  { id: 5, name: "Dining Chair", category: "Chair", price: 12900, image: "assets/chair.jpg" },
  { id: 6, name: "Coffee Table", category: "Table", price: 21900, image: "assets/coffee-table.jpg" },
  { id: 7, name: "Wooden Sideboard", category: "Storage", price: 55900, image: "assets/sideboard.jpg" },
  { id: 8, name: "Small Sofa", category: "Sofa", price: 51900, image: "assets/loveseat.jpg" }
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
  productList.innerHTML = "";

  itemsToShow.forEach(function (item) {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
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
  document.getElementById("form-message").textContent = "Thank you! Your demo message is ready.";
  this.reset();
});

// Display the products when the page first opens.
showFurniture();
updateCart();
