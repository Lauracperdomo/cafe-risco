/*
  script.js
  Funcionalidad publica del sitio Cafe Risco: hero editable, productos destacados,
  catalogo, carrito lateral, checkout y formulario de contacto por WhatsApp.
  Usa localStorage para conservar carrito y contenido administrado en el navegador.
*/

const PRODUCTS_KEY = "riscoProducts";
const PRODUCTS_VERSION_KEY = "riscoProductsVersion";
const HOME_IMAGES_KEY = "riscoHomeImages";
const FEATURED_PRODUCTS_KEY = "riscoFeaturedProducts";

const DEFAULT_HOME_IMAGES = {
  hero: "images/hero-cafe.jpg"
};

const DEFAULT_FEATURED_PRODUCTS = [
  {
    key: "featured1",
    id: "inicio-cafe-caturra-500g",
    name: "Café Caturra",
    badge: "500g",
    type: "Grano / Molido",
    price: 30000,
    image: "images/cafe-caturra.jpg",
    description: "Perfil suave y balanceado con notas dulces y acidez ligera. Ideal para quienes buscan un café armonioso y fácil de disfrutar."
  },
  {
    key: "featured2",
    id: "inicio-cafe-borbon-rosado-500g",
    name: "Café Borbón Rosado",
    badge: "500g",
    type: "Grano / Molido",
    price: 40000,
    image: "images/cafe-borbon.jpg",
    description: "Café especial con notas florales y frutales, de aroma intenso y sabor delicado. Una experiencia única para paladares exigentes."
  },
  {
    key: "featured3",
    id: "inicio-cafe-castillo-500g",
    name: "Café Castillo",
    badge: "500g",
    type: "Grano / Molido",
    price: 25000,
    image: "images/cafe-castillo.jpg",
    description: "Cuerpo medio-alto con un sabor más intenso y tostado. Perfecto para quienes prefieren un café fuerte y con carácter."
  }
];

// Obtiene la imagen principal del inicio guardada desde el panel administrativo.
function getHomeImages() {
  const savedImages = JSON.parse(localStorage.getItem(HOME_IMAGES_KEY));
  return savedImages || DEFAULT_HOME_IMAGES;
}

// Obtiene los productos destacados del inicio guardados desde el panel administrativo.
function getFeaturedProducts() {
  const savedProducts = JSON.parse(localStorage.getItem(FEATURED_PRODUCTS_KEY));
  return savedProducts || DEFAULT_FEATURED_PRODUCTS;
}

// Aplica la imagen principal del hero de index.html.
function applyHomeImages() {
  const hero = document.querySelector("[data-home-hero]");
  if (!hero) return;

  const images = getHomeImages();
  hero.style.backgroundImage = `linear-gradient(rgba(255, 250, 244, 0.45), rgba(255, 250, 244, 0.45)), url("${images.hero}")`;
}

// Aplica nombre, presentacion, precio, imagen, tipo y descripcion de los productos destacados.
function applyFeaturedProducts() {
  const featuredCards = document.querySelectorAll("[data-home-featured-card]");
  if (featuredCards.length === 0) return;

  const featuredProducts = getFeaturedProducts();

  featuredCards.forEach((card) => {
    const product = featuredProducts.find((item) => item.key === card.dataset.homeFeaturedCard);
    if (!product) return;

    card.dataset.productId = product.id;
    card.querySelector(".product-image img").src = product.image;
    card.querySelector(".product-image img").alt = product.name;
    card.querySelector(".badge").textContent = product.badge;
    card.querySelector("h3").textContent = product.name;
    card.querySelector(".type").textContent = product.type;
    card.querySelector(".product-info > p:not(.type)").textContent = product.description;
    card.querySelector(".price").textContent = formatPrice(product.price);
  });
}

applyHomeImages();
applyFeaturedProducts();

// Obtiene productos guardados; si products-data.js cambia de version, refresca el catalogo base.
function getCatalogProducts() {
  const defaultProducts = window.RISCO_DEFAULT_PRODUCTS || [];
  const defaultVersion = window.RISCO_PRODUCTS_VERSION || "sin-version";
  const savedVersion = localStorage.getItem(PRODUCTS_VERSION_KEY);
  const savedProducts = JSON.parse(localStorage.getItem(PRODUCTS_KEY));

  if (!savedProducts || savedVersion !== defaultVersion) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(defaultProducts));
    localStorage.setItem(PRODUCTS_VERSION_KEY, defaultVersion);
    return defaultProducts;
  }

  return savedProducts;
}

// Dibuja el catalogo de productos en productos.html usando los datos editables del panel admin.
function renderProductCatalog() {
  const productsGrid = document.querySelector("[data-products-grid]");
  if (!productsGrid) return;

  const products = getCatalogProducts().filter((product) => product.active);

  productsGrid.innerHTML = products
    .map((product) => {
      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-image">
            <img src="${product.image}" alt="${product.name}" />
            <span class="badge">${product.badge}</span>
          </div>

          <div class="product-info">
            <h3>${product.name}</h3>
            <p class="type">${product.type}</p>
            <p>${product.description}</p>

            <div class="product-footer">
              <span class="price">${formatPrice(product.price)}</span>
              <button type="button">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M6 16.5C6.41421 16.5 6.75 16.1642 6.75 15.75C6.75 15.3358 6.41421 15 6 15C5.58579 15 5.25 15.3358 5.25 15.75C5.25 16.1642 5.58579 16.5 6 16.5Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M14.25 16.5C14.6642 16.5 15 16.1642 15 15.75C15 15.3358 14.6642 15 14.25 15C13.8358 15 13.5 15.3358 13.5 15.75C13.5 16.1642 13.8358 16.5 14.25 16.5Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M1.53748 1.53751H3.03748L5.03248 10.8525C5.10566 11.1937 5.29548 11.4986 5.56926 11.7149C5.84304 11.9312 6.18366 12.0453 6.53248 12.0375H13.8675C14.2089 12.037 14.5398 11.92 14.8057 11.7059C15.0717 11.4918 15.2566 11.1934 15.33 10.86L16.5675 5.28751H3.83998" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

renderProductCatalog();

// Botones y elementos principales que conectan la interfaz con el carrito.
const cartButtons = document.querySelectorAll(".cart-btn");
const addButtons = document.querySelectorAll(".product-footer button");

const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartClose = document.getElementById("cartClose");
const continueShopping = document.getElementById("continueShopping");
const continueShoppingFull = document.getElementById("continueShoppingFull");

const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTotal = document.getElementById("cartTotal");

// El carrito se conserva en localStorage para mantener los productos entre paginas y recargas.
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Formatea los valores numericos como moneda colombiana visible para el usuario.
function formatPrice(value) {
  return `$${value.toLocaleString("es-CO")}`;
}

// Extrae solo los digitos del texto del precio para poder operar con el valor.
function getNumberPrice(text) {
  return Number(text.replace(/[^\d]/g, ""));
}

// Guarda el estado actual del carrito en el navegador.
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Muestra el panel lateral del carrito y bloquea visualmente el fondo.
function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
  document.body.classList.add("cart-open");
}

// Oculta el panel lateral del carrito y restaura la pagina.
function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
  document.body.classList.remove("cart-open");
}

// Actualiza el contador de productos en todos los botones de carrito del sitio.
function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  cartButtons.forEach((button) => {
    const svg = button.querySelector("svg");
    button.innerHTML = "";

    if (svg) {
      button.appendChild(svg);
    }

    button.append(` Carrito (${totalItems})`);
  });
}

// Reconstruye el contenido visual del carrito a partir del arreglo cart.
function renderCart() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartDrawer.classList.remove("has-items");
    cartSubtotal.textContent = "$0";
    cartTotal.textContent = "$0";
    updateCartCount();
    return;
  }

  cartDrawer.classList.add("has-items");

  cart.forEach((item) => {
    item.tipo = item.tipo || "Grano";

    const product = document.createElement("div");
    product.className = "cart-product";

    product.innerHTML = `
      <img src="${item.image}" alt="${item.name}">

      <div class="cart-product-info">
        <h3>${item.name}</h3>

        <div class="cart-tags">
          <button type="button" class="cart-option ${item.tipo === "Grano" ? "active" : ""}" data-id="${item.id}" data-type="Grano">Grano</button>
          <button type="button" class="cart-option ${item.tipo === "Molido" ? "active" : ""}" data-id="${item.id}" data-type="Molido">Molido</button>
        </div>

        <p class="cart-product-price">${formatPrice(item.price)}</p>
      </div>

      <button class="cart-remove" type="button" data-id="${item.id}">⌫</button>

      <div class="cart-quantity">
        <button type="button" data-action="minus" data-id="${item.id}">−</button>
        <span>${item.quantity}</span>
        <button type="button" data-action="plus" data-id="${item.id}">+</button>
      </div>
    `;

    cartItems.appendChild(product);
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartSubtotal.textContent = formatPrice(subtotal);
  cartTotal.textContent = formatPrice(subtotal);

  saveCart();
  updateCartCount();
}

// Agrega productos desde las tarjetas: si ya existen, aumenta la cantidad.
addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");

    const name = card.querySelector("h3").textContent.trim();
    const price = getNumberPrice(card.querySelector(".price").textContent);
    const image = card.querySelector(".product-image img").getAttribute("src");
    const id = card.dataset.productId || name.toLowerCase().replaceAll(" ", "-");

    const existingProduct = cart.find((item) => item.id === id);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push({
        id,
        name,
        price,
        image,
        quantity: 1,
        tipo: "Grano"
      });
    }

    saveCart();
    renderCart();
    openCart();
  });
});

// Maneja las acciones internas del carrito: eliminar, cambiar tipo y ajustar cantidades.
cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;
  const type = button.dataset.type;

  if (button.classList.contains("cart-remove")) {
    cart = cart.filter((item) => item.id !== id);
    saveCart();
    renderCart();
    return;
  }

  if (button.classList.contains("cart-option")) {
    const product = cart.find((item) => item.id === id);
    product.tipo = type;
    saveCart();
    renderCart();
    return;
  }

  if (action === "plus") {
    const product = cart.find((item) => item.id === id);
    product.quantity += 1;
  }

  if (action === "minus") {
    const product = cart.find((item) => item.id === id);
    product.quantity -= 1;

    if (product.quantity <= 0) {
      cart = cart.filter((item) => item.id !== id);
    }
  }

  saveCart();
  renderCart();
});

// Abre el carrito desde cualquier boton disponible en la pagina.
cartButtons.forEach((button) => {
  button.addEventListener("click", openCart);
});

cartClose.addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

continueShopping.addEventListener("click", () => {
  window.location.href = "productos.html";
});

continueShoppingFull.addEventListener("click", () => {
  window.location.href = "productos.html";
});

// Render inicial para sincronizar la interfaz con lo guardado en localStorage.
renderCart();

/* Boton de proceder al pago */

const checkoutBtn = document.querySelector(".checkout-btn");

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      openCart();
      return;
    }

    window.location.href = "checkout.html";
  });
}

/* FORMULARIO DE CONTACTO */
// Convierte el formulario de contacto en un mensaje prellenado para WhatsApp.

const whatsappContactForm = document.getElementById("whatsappContactForm");

if (whatsappContactForm) {
  whatsappContactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("message").value.trim();

    const texto = `
Hola, quiero contactarme con Café Risco.

Nombre: ${nombre}
Email: ${email}
Mensaje: ${mensaje}
    `;

    const mensajeCodificado = encodeURIComponent(texto);

    window.open(`https://wa.me/573106674021?text=${mensajeCodificado}`, "_blank");

    whatsappContactForm.reset();
  });
}

