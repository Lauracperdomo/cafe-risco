/*
  admin.js
  Panel administrativo local de Cafe Risco. Valida el acceso, permite editar
  catalogo, hero y productos destacados, y guarda los cambios en localStorage.
  Importante: este panel no reemplaza un backend real; sus cambios viven en el navegador.
*/

// Credenciales basicas del panel. En un proyecto real deberian validarse desde un backend.
const ADMIN_USER = "admin";
const ADMIN_PASSWORD = "risco2026";
const ADMIN_SESSION_KEY = "riscoAdminLoggedIn";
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

// Elementos de la pantalla de login y del panel protegido.
const adminLogin = document.getElementById("adminLogin");
const adminPanel = document.getElementById("adminPanel");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminUserInput = document.getElementById("adminUser");
const adminPasswordInput = document.getElementById("adminPassword");
const adminLoginError = document.getElementById("adminLoginError");
const adminLogoutButton = document.getElementById("adminLogout");

// Elementos del formulario de productos y de la lista administrativa.
const adminForm = document.getElementById("adminProductForm");
const productIdInput = document.getElementById("productId");
const productNameInput = document.getElementById("productName");
const productBadgeInput = document.getElementById("productBadge");
const productTypeInput = document.getElementById("productType");
const productPriceInput = document.getElementById("productPrice");
const productImageInput = document.getElementById("productImage");
const productImageFileInput = document.getElementById("productImageFile");
const productDescriptionInput = document.getElementById("productDescription");
const productActiveInput = document.getElementById("productActive");
const adminProductsList = document.getElementById("adminProductsList");
const cancelEditButton = document.getElementById("cancelEdit");
const resetProductsButton = document.getElementById("resetProducts");
const adminStatus = document.getElementById("adminStatus");

// Elementos para administrar el hero del inicio.
const heroImageForm = document.getElementById("heroImageForm");
const heroImagePathInput = document.getElementById("heroImagePath");
const heroImageFileInput = document.getElementById("heroImageFile");
const resetHeroImageButton = document.getElementById("resetHeroImage");
const heroImageStatus = document.getElementById("heroImageStatus");

// Elementos para administrar los productos destacados del inicio.
const featuredProductForm = document.getElementById("featuredProductForm");
const featuredProductKeyInput = document.getElementById("featuredProductKey");
const featuredNameInput = document.getElementById("featuredName");
const featuredBadgeInput = document.getElementById("featuredBadge");
const featuredPriceInput = document.getElementById("featuredPrice");
const featuredTypeInput = document.getElementById("featuredType");
const featuredImageInput = document.getElementById("featuredImage");
const featuredImageFileInput = document.getElementById("featuredImageFile");
const featuredDescriptionInput = document.getElementById("featuredDescription");
const cancelFeaturedEditButton = document.getElementById("cancelFeaturedEdit");
const resetFeaturedProductsButton = document.getElementById("resetFeaturedProducts");
const featuredStatus = document.getElementById("featuredStatus");
const featuredProductsList = document.getElementById("featuredProductsList");

// Muestra el panel cuando la sesion fue validada y carga todas las secciones administrativas.
function showAdminPanel() {
  adminLogin.hidden = true;
  adminPanel.hidden = false;
  resetForm();
  renderProductsList();
  loadHeroImageForm();
  resetFeaturedForm();
  renderFeaturedProductsList();
}

// Regresa a la pantalla de acceso y oculta la administracion.
function showLogin() {
  adminLogin.hidden = false;
  adminPanel.hidden = true;
  adminLoginForm.reset();
  adminUserInput.focus();
}

// Compara los datos ingresados con las credenciales definidas arriba.
function validateLogin(user, password) {
  return user === ADMIN_USER && password === ADMIN_PASSWORD;
}

// Convierte una imagen elegida desde el computador en una ruta de datos que puede guardar localStorage.
function loadSelectedImage(fileInput, targetInput, statusElement) {
  const file = fileInput.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.addEventListener("load", () => {
    targetInput.value = reader.result;

    if (statusElement) {
      statusElement.textContent = "Imagen cargada. Guarda los cambios para aplicarla.";
    }
  });

  reader.readAsDataURL(file);
}

// Genera un identificador limpio para productos nuevos a partir de nombre y presentacion.
function createId(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Lee productos guardados; si products-data.js cambia de version, refresca el catalogo base.
function getProducts() {
  const defaultProducts = window.RISCO_DEFAULT_PRODUCTS || [];
  const defaultVersion = window.RISCO_PRODUCTS_VERSION || "sin-version";
  const savedVersion = localStorage.getItem(PRODUCTS_VERSION_KEY);
  const savedProducts = JSON.parse(localStorage.getItem(PRODUCTS_KEY));

  if (!savedProducts || savedVersion !== defaultVersion) {
    saveProducts(defaultProducts);
    return defaultProducts;
  }

  return savedProducts;
}

// Guarda el catalogo actualizado en el navegador.
function saveProducts(products) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  localStorage.setItem(PRODUCTS_VERSION_KEY, window.RISCO_PRODUCTS_VERSION || "sin-version");
}

// Lee la imagen principal del inicio o devuelve la ruta inicial.
function getHomeImages() {
  const savedImages = JSON.parse(localStorage.getItem(HOME_IMAGES_KEY));
  return savedImages || DEFAULT_HOME_IMAGES;
}

// Guarda la imagen principal que usara index.html.
function saveHomeImages(images) {
  localStorage.setItem(HOME_IMAGES_KEY, JSON.stringify(images));
}

// Lee los productos destacados del inicio o devuelve los datos iniciales.
function getFeaturedProducts() {
  const savedProducts = JSON.parse(localStorage.getItem(FEATURED_PRODUCTS_KEY));
  return savedProducts || DEFAULT_FEATURED_PRODUCTS;
}

// Guarda los productos destacados que usara index.html.
function saveFeaturedProducts(products) {
  localStorage.setItem(FEATURED_PRODUCTS_KEY, JSON.stringify(products));
}

// Formatea precios como moneda colombiana para mostrarlos en el panel.
function formatPrice(value) {
  return `$${Number(value).toLocaleString("es-CO")}`;
}

// Muestra mensajes temporales de confirmacion despues de cada accion de productos.
function showStatus(message) {
  adminStatus.textContent = message;

  setTimeout(() => {
    adminStatus.textContent = "";
  }, 2500);
}

// Muestra mensajes temporales para las acciones del hero.
function showHeroStatus(message) {
  heroImageStatus.textContent = message;

  setTimeout(() => {
    heroImageStatus.textContent = "";
  }, 2500);
}

// Muestra mensajes temporales para las acciones de destacados.
function showFeaturedStatus(message) {
  featuredStatus.textContent = message;

  setTimeout(() => {
    featuredStatus.textContent = "";
  }, 2500);
}

// Limpia el formulario y lo deja listo para crear un producto nuevo.
function resetForm() {
  adminForm.reset();
  productImageFileInput.value = "";
  productIdInput.value = "";
  productTypeInput.value = "Grano / Molido";
  productActiveInput.checked = true;
  cancelEditButton.hidden = true;
}

// Carga la imagen principal actual del inicio en el formulario.
function loadHeroImageForm() {
  const images = getHomeImages();
  heroImagePathInput.value = images.hero;
}

// Limpia el formulario de destacados hasta que el usuario seleccione uno.
function resetFeaturedForm() {
  featuredProductForm.reset();
  featuredImageFileInput.value = "";
  featuredProductKeyInput.value = "";
  featuredTypeInput.value = "Grano / Molido";
  cancelFeaturedEditButton.hidden = true;
}

// Renderiza la lista administrativa con los productos guardados.
function renderProductsList() {
  const products = getProducts();
  adminProductsList.innerHTML = "";

  products.forEach((product) => {
    const item = document.createElement("article");
    item.className = "admin-product-item";

    item.innerHTML = `
      <img src="${product.image}" alt="${product.name}">

      <div class="admin-product-info">
        <div>
          <h3>${product.name}</h3>
          <span>${product.badge} · ${formatPrice(product.price)}</span>
        </div>
        <p>${product.description}</p>
        <strong>${product.active ? "Visible" : "Oculto"}</strong>
      </div>

      <div class="admin-actions">
        <button type="button" data-action="edit" data-id="${product.id}">Editar</button>
        <button type="button" data-action="toggle" data-id="${product.id}">${product.active ? "Ocultar" : "Mostrar"}</button>
        <button type="button" data-action="delete" data-id="${product.id}">Eliminar</button>
      </div>
    `;

    adminProductsList.appendChild(item);
  });
}

// Renderiza las tres tarjetas de productos destacados del inicio.
function renderFeaturedProductsList() {
  const products = getFeaturedProducts();
  featuredProductsList.innerHTML = "";

  products.forEach((product, index) => {
    const item = document.createElement("article");
    item.className = "admin-product-item";

    item.innerHTML = `
      <img src="${product.image}" alt="${product.name}">

      <div class="admin-product-info">
        <div>
          <h3>Producto destacado ${index + 1}: ${product.name}</h3>
          <span>${product.badge} · ${formatPrice(product.price)}</span>
        </div>
        <p>${product.description}</p>
        <strong>${product.type}</strong>
      </div>

      <div class="admin-actions">
        <button type="button" data-action="edit-featured" data-key="${product.key}">Editar</button>
      </div>
    `;

    featuredProductsList.appendChild(item);
  });
}

// Llena el formulario con la informacion de un producto para editarlo.
function fillForm(product) {
  productIdInput.value = product.id;
  productNameInput.value = product.name;
  productBadgeInput.value = product.badge;
  productTypeInput.value = product.type;
  productPriceInput.value = product.price;
  productImageInput.value = product.image;
  productDescriptionInput.value = product.description;
  productActiveInput.checked = product.active;
  cancelEditButton.hidden = false;
  productNameInput.focus();
}

// Llena el formulario con un producto destacado del inicio para editarlo.
function fillFeaturedForm(product) {
  featuredProductKeyInput.value = product.key;
  featuredNameInput.value = product.name;
  featuredBadgeInput.value = product.badge;
  featuredPriceInput.value = product.price;
  featuredTypeInput.value = product.type;
  featuredImageInput.value = product.image;
  featuredDescriptionInput.value = product.description;
  cancelFeaturedEditButton.hidden = false;
  featuredNameInput.focus();
}

// Carga una imagen local en el formulario principal de productos.
productImageFileInput.addEventListener("change", () => {
  loadSelectedImage(productImageFileInput, productImageInput, adminStatus);
});

// Carga una imagen local para el hero del inicio.
heroImageFileInput.addEventListener("change", () => {
  loadSelectedImage(heroImageFileInput, heroImagePathInput, heroImageStatus);
});

// Carga una imagen local en el formulario de productos destacados.
featuredImageFileInput.addEventListener("change", () => {
  loadSelectedImage(featuredImageFileInput, featuredImageInput, featuredStatus);
});

// Guarda un producto nuevo o actualiza uno existente al enviar el formulario.
adminForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const products = getProducts();
  const editingId = productIdInput.value;
  const name = productNameInput.value.trim();
  const badge = productBadgeInput.value.trim();
  const type = productTypeInput.value.trim();
  const price = Number(productPriceInput.value);
  const image = productImageInput.value.trim();
  const description = productDescriptionInput.value.trim();

  const productData = {
    id: editingId || `${createId(name)}-${createId(badge)}`,
    name,
    badge,
    type,
    price,
    image,
    description,
    active: productActiveInput.checked
  };

  if (editingId) {
    const productIndex = products.findIndex((product) => product.id === editingId);
    products[productIndex] = productData;
    showStatus("Producto actualizado correctamente.");
  } else {
    products.push(productData);
    showStatus("Producto agregado correctamente.");
  }

  saveProducts(products);
  resetForm();
  renderProductsList();
});

// Centraliza las acciones de la lista: editar, mostrar/ocultar y eliminar.
adminProductsList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const products = getProducts();
  const productId = button.dataset.id;
  const action = button.dataset.action;
  const product = products.find((item) => item.id === productId);

  if (action === "edit") {
    fillForm(product);
    return;
  }

  if (action === "toggle") {
    product.active = !product.active;
    saveProducts(products);
    renderProductsList();
    showStatus(product.active ? "Producto visible en el catalogo." : "Producto oculto del catalogo.");
    return;
  }

  if (action === "delete") {
    const filteredProducts = products.filter((item) => item.id !== productId);
    saveProducts(filteredProducts);
    renderProductsList();
    showStatus("Producto eliminado.");
  }
});

// Cancela una edicion en curso y vuelve al modo de creacion.
cancelEditButton.addEventListener("click", resetForm);

// Restaura el catalogo con los productos iniciales definidos en products-data.js.
resetProductsButton.addEventListener("click", () => {
  const defaultProducts = window.RISCO_DEFAULT_PRODUCTS || [];
  saveProducts(defaultProducts);
  resetForm();
  renderProductsList();
  showStatus("Catalogo restaurado con los productos iniciales.");
});

// Guarda la imagen principal del hero del inicio.
heroImageForm.addEventListener("submit", (event) => {
  event.preventDefault();

  saveHomeImages({
    hero: heroImagePathInput.value.trim()
  });

  showHeroStatus("Imagen principal actualizada correctamente.");
});

// Restaura la imagen inicial del hero.
resetHeroImageButton.addEventListener("click", () => {
  saveHomeImages(DEFAULT_HOME_IMAGES);
  loadHeroImageForm();
  showHeroStatus("Imagen principal restaurada.");
});

// Permite elegir un producto destacado para editarlo.
featuredProductsList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.action === "edit-featured") {
    const product = getFeaturedProducts().find((item) => item.key === button.dataset.key);
    fillFeaturedForm(product);
  }
});

// Guarda los cambios de un producto destacado sin afectar los demas.
featuredProductForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const key = featuredProductKeyInput.value;

  if (!key) {
    showFeaturedStatus("Selecciona un producto destacado para editar.");
    return;
  }

  const products = getFeaturedProducts();
  const productIndex = products.findIndex((product) => product.key === key);
  const id = `${createId(featuredNameInput.value)}-${createId(featuredBadgeInput.value)}`;

  products[productIndex] = {
    key,
    id: `inicio-${id}`,
    name: featuredNameInput.value.trim(),
    badge: featuredBadgeInput.value.trim(),
    type: featuredTypeInput.value.trim(),
    price: Number(featuredPriceInput.value),
    image: featuredImageInput.value.trim(),
    description: featuredDescriptionInput.value.trim()
  };

  saveFeaturedProducts(products);
  resetFeaturedForm();
  renderFeaturedProductsList();
  showFeaturedStatus("Producto destacado actualizado correctamente.");
});

// Cancela la edicion de un producto destacado.
cancelFeaturedEditButton.addEventListener("click", resetFeaturedForm);

// Restaura los productos destacados iniciales del inicio.
resetFeaturedProductsButton.addEventListener("click", () => {
  saveFeaturedProducts(DEFAULT_FEATURED_PRODUCTS);
  resetFeaturedForm();
  renderFeaturedProductsList();
  showFeaturedStatus("Productos destacados restaurados.");
});

// Valida el acceso y guarda la sesion administrativa mientras la pestana este abierta.
adminLoginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const user = adminUserInput.value.trim();
  const password = adminPasswordInput.value.trim();

  if (!validateLogin(user, password)) {
    adminLoginError.textContent = "Usuario o clave incorrectos.";
    return;
  }

  sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
  adminLoginError.textContent = "";
  showAdminPanel();
});

// Cierra la sesion administrativa y vuelve al formulario de acceso.
adminLogoutButton.addEventListener("click", () => {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
  showLogin();
});

// Decide que vista mostrar al cargar la pagina segun exista o no una sesion activa.
if (sessionStorage.getItem(ADMIN_SESSION_KEY) === "true") {
  showAdminPanel();
} else {
  showLogin();
}
