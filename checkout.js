/*
  checkout.js
  Controla la pagina Finalizar Compras. Lee el carrito guardado, pinta el resumen
  del pedido y genera el mensaje final que se envia por WhatsApp.
*/

// Recupera los productos guardados desde el carrito principal.
const cart = JSON.parse(localStorage.getItem("cart")) || [];

// Elementos donde se imprime el resumen del pedido en la pagina de checkout.
const checkoutProducts = document.getElementById("checkoutProducts");
const checkoutSubtotal = document.getElementById("checkoutSubtotal");
const checkoutTotal = document.getElementById("checkoutTotal");
const checkoutForm = document.getElementById("checkoutForm");

// Mantiene el mismo formato de moneda usado en el carrito.
function formatPrice(value) {
  return `$${value.toLocaleString("es-CO")}`;
}

// Muestra los productos seleccionados y calcula los totales antes de enviar el pedido.
function renderCheckout() {
  if (cart.length === 0) {
    checkoutProducts.innerHTML = "<p>No tienes productos en el carrito.</p>";
    return;
  }

  checkoutProducts.innerHTML = "";

  cart.forEach((item) => {
    const product = document.createElement("div");
    product.className = "checkout-product";

    product.innerHTML = `
      <img src="${item.image}" alt="${item.name}">

      <div>
        <h3>${item.name}</h3>

        <div class="checkout-tags">
          <span>Grano</span>
          <span>Molido</span>
        </div>

        <p>Cantidad: ${item.quantity}</p>
      </div>
    `;

    checkoutProducts.appendChild(product);
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  checkoutSubtotal.textContent = formatPrice(subtotal);
  checkoutTotal.textContent = formatPrice(subtotal);
}

// Al enviar el formulario, arma el detalle completo del pedido para WhatsApp.
checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const apellido = document.getElementById("apellido").value;
  const correo = document.getElementById("correo").value;
  const celular = document.getElementById("celular").value;
  const direccion = document.getElementById("direccion").value;
  const ciudad = document.getElementById("ciudad").value;
  const departamento = document.getElementById("departamento").value;

  const productos = cart
    .map((item) => {
      return `${item.name} - ${item.tipo || "Grano"} x${item.quantity} - ${formatPrice(item.price * item.quantity)}`;
    })
    .join("\n");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const mensaje = `
Hola, quiero confirmar mi pedido:

${productos}

Total: ${formatPrice(total)}

Datos:
Nombre: ${nombre} ${apellido}
Correo: ${correo}
Celular: ${celular}
Direccion: ${direccion}
Ciudad: ${ciudad}
Departamento: ${departamento}
  `;

  const mensajeCodificado = encodeURIComponent(mensaje);

  window.location.href = `https://wa.me/573223197529?text=${mensajeCodificado}`;
});


// Carga el resumen apenas se abre la pagina de pago.
renderCheckout();