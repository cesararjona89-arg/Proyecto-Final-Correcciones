// js/productos.js
import { renderProducts } from "./ui.js";

export async function loadProducts() {
  try {
    // IMPORTANTE: Si estás en index.html, la ruta es 'data/productos.json'
    // Si estás en pages/carrito.html, la ruta es '../data/productos.json'
    const response = await fetch("data/productos.json");
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const products = await response.json();
    renderProducts(products);
    console.log(`✅ ${products.length} productos cargados`);
  } catch (error) {
    console.error("❌ Error cargando productos:", error);
    const container = document.getElementById("products");
    if (container) {
      container.innerHTML = `
                <div class="error-message">
                    <p>❌ Error al cargar los productos: ${error.message}</p>
                    <button onclick="window.loadProducts()">🔄 Reintentar</button>
                </div>
            `;
    }
  }
}
