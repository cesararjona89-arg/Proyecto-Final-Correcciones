// js/index.js
import { loadProducts } from "./productos.js";
import { updateCartUI } from "./ui.js";
import { setupContactForm } from "./contacto.js";
import {
  addToCart,
  changeQuantity,
  removeFromCart,
  clearCart,
} from "./carrito.js";

// Hacer funciones disponibles globalmente para los onclick en HTML
window.addToCart = addToCart;
window.changeQuantity = changeQuantity;
window.removeFromCart = removeFromCart;
window.clearCart = clearCart;
window.loadProducts = loadProducts;

// Inicializar
document.addEventListener("DOMContentLoaded", function () {
  console.log("🚀 Verdulería Fresca - Inicializando...");
  loadProducts();
  updateCartUI();
  setupContactForm();
  console.log("✅ Verdulería inicializada correctamente");
});
