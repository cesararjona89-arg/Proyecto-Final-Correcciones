// js/carrito.js
import { getCart, saveCart } from "./storage.js";
import { updateCartUI, showNotification } from "./ui.js";

let cart = getCart();

export function addToCart(productId, productTitle, productPrice, productImage) {
  const existingProduct = cart.find((item) => item.id === productId);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({
      id: productId,
      title: productTitle,
      price: productPrice,
      image: productImage,
      quantity: 1,
    });
  }

  saveCart(cart);
  updateCartUI();
  showNotification("✅ Producto agregado al carrito");
}

export function changeQuantity(index, change) {
  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  saveCart(cart);
  updateCartUI();
}

export function removeFromCart(index) {
  const productName = cart[index].title;
  cart.splice(index, 1);

  saveCart(cart);
  updateCartUI();
  showNotification(`🗑️ "${productName.substring(0, 20)}..." eliminado`);
}

export function clearCart() {
  if (cart.length === 0) {
    showNotification("El carrito ya está vacío");
    return;
  }

  if (confirm("¿Estás seguro de que quieres vaciar el carrito?")) {
    cart = [];
    saveCart(cart);
    updateCartUI();
    showNotification("🛒 Carrito vaciado");
  }
}

// Exportar cart para debug (opcional)
export { cart };
