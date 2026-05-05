const products = [
  { id: 1, name: "Product 1", price: 10 },
  { id: 2, name: "Product 2", price: 20 },
  { id: 3, name: "Product 3", price: 30 },
  { id: 4, name: "Product 4", price: 40 },
  { id: 5, name: "Product 5", price: 50 },
];

const productList = document.getElementById("product-list");
const cartList = document.getElementById("cart-list");
const clearCartBtn = document.getElementById("clear-cart-btn");

// ✅ DO NOT reset if already exists
function getCart() {
  const cart = sessionStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  sessionStorage.setItem("cart", JSON.stringify(cart));
}

// ✅ Render products ONLY ONCE
function renderProducts() {
  if (productList.children.length > 0) return; // 🔥 important

  products.forEach((product) => {
    const li = document.createElement("li");

    const btn = document.createElement("button");
    btn.textContent = "Add to Cart";
    btn.setAttribute("data-id", product.id);

    btn.addEventListener("click", () => {
      addToCart(product.id);
    });

    li.textContent = `${product.name} - $${product.price} `;
    li.appendChild(btn);

    productList.appendChild(li);
  });
}

// ✅ Render cart from sessionStorage
function renderCart() {
  const cart = getCart();
  cartList.innerHTML = "";

  cart.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price}`;
    cartList.appendChild(li);
  });
}

// ✅ ALWAYS append (do not overwrite)
function addToCart(productId) {
  const cart = getCart();

  const product = products.find((p) => p.id === productId);
  if (product) {
    cart.push(product); // 🔥 critical
    saveCart(cart);
    renderCart();
  }
}

// ✅ Clear cart properly
function clearCart() {
  sessionStorage.setItem("cart", JSON.stringify([]));
  renderCart();
}

clearCartBtn.addEventListener("click", clearCart);

// Initial render
renderProducts();
renderCart();