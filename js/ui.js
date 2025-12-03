// js/ui.js
import { getCart } from "./storage.js";

export function updateCartUI() {
  const cart = getCart();
  const cartCount = document.getElementById("cart-count");
  const cartList = document.getElementById("cart-list");
  const cartTotal = document.getElementById("cart-total");

  // Actualizar contador
  if (cartCount) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
  }

  // Actualizar lista del carrito
  if (cartList) {
    cartList.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
      cartList.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
    } else {
      cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";
        cartItem.innerHTML = `
                    <div class="cart-item-info">
                        <strong>${item.title.substring(0, 30)}${
          item.title.length > 30 ? "..." : ""
        }</strong>
                        <p>$${item.price} x ${item.quantity}</p>
                        <small>Subtotal: $${itemTotal.toFixed(2)}</small>
                    </div>
                    <div class="cart-item-actions">
                        <button onclick="changeQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${index}, 1)">+</button>
                        <button onclick="removeFromCart(${index})" class="btn-remove">X</button>
                    </div>
                `;
        cartList.appendChild(cartItem);
      });
    }

    // Actualizar total
    if (cartTotal) {
      cartTotal.textContent = total.toFixed(2);
    }
  }
}

export function showNotification(message) {
  const notification = document.createElement("div");
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 1000;
        font-weight: bold;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    if (notification.parentNode) {
      notification.parentNode.removeChild(notification);
    }
  }, 3000);
}

export function renderProducts(products) {
  const container = document.getElementById("products");
  if (!container) return;

  container.innerHTML = "";

  products.forEach((product) => {
    const shortTitle =
      product.title.length > 50
        ? product.title.substring(0, 50) + "..."
        : product.title;
    const cleanTitle = product.title.replace(/'/g, "\\'").replace(/"/g, '\\"');

    const productElement = document.createElement("div");
    productElement.className = "producto";
    productElement.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="producto-imagen">
            <h3 class="producto-nombre">${shortTitle}</h3>
            <p class="producto-precio">$${product.price}</p>
            <button class="btn-agregar-carrito" 
                onclick="addToCart(${product.id}, '${cleanTitle}', ${product.price}, '${product.image}')">
                Agregar al carrito
            </button>
        `;
    container.appendChild(productElement);
  });
}
