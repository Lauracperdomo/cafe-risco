# Cafe Risco

Cafe Risco es un sitio web informativo y comercial para una marca de cafe artesanal. Permite presentar la historia de la marca, mostrar productos, agregar cafes al carrito, finalizar pedidos por WhatsApp y administrar parte del contenido desde un panel protegido.

## Objetivo

El objetivo del proyecto es ofrecer una experiencia sencilla para que los usuarios conozcan Cafe Risco, revisen sus productos y puedan realizar pedidos de forma directa. Tambien incluye un panel administrativo para facilitar la edicion del catalogo y de algunos contenidos visibles en la pagina de inicio.

## Tecnologias

- HTML5: estructura de las paginas.
- CSS3: estilos visuales, responsive, tarjetas, formularios, carrito y panel admin.
- JavaScript: carrito, checkout, contacto por WhatsApp y administracion local.
- LocalStorage: almacenamiento del carrito, productos editados y contenido administrable.
- WhatsApp API: generacion de mensajes prellenados para contacto y pedidos.

## Estructura de archivos

```text
cafe-risco/
├── index.html
├── productos.html
├── sobre-nosotros.html
├── contacto.html
├── checkout.html
├── admin.html
├── styles.css
├── responsive.css
├── script.js
├── checkout.js
├── admin.js
├── products-data.js
├── images/
└── README.md
```

## Paginas principales

### `index.html`

Pagina principal. Contiene el hero, productos destacados, seccion de origen, bloque de contacto, carrito lateral y boton flotante de WhatsApp. La imagen del hero y los tres productos destacados se pueden modificar desde el panel administrativo.

### `productos.html`

Catalogo completo de productos. Los productos se cargan desde `products-data.js` y pueden ser modificados desde el panel admin usando `localStorage`.

### `sobre-nosotros.html`

Pagina institucional con historia de la marca, valores, imagenes y pie de pagina con redes sociales.

### `contacto.html`

Pagina de contacto con formulario, informacion de ubicacion, redes, WhatsApp y carrito lateral. Incluye un enlace discreto al panel admin en la parte inferior derecha:

```html
<a href="/admin.html" class="admin-access-link">Admin</a>
```

Se usa `/admin.html` para que en hosting abra desde la raiz del dominio.

### `checkout.html`

Pagina para finalizar el pedido. Toma los productos del carrito, solicita datos del cliente y genera un mensaje de WhatsApp con el resumen del pedido.

### `admin.html`

Panel administrativo protegido con usuario y clave. Permite gestionar productos del catalogo, imagen principal del hero y productos destacados del inicio.

## Archivos JavaScript

### `script.js`

Controla la funcionalidad general del sitio:

- Renderiza productos del catalogo en `productos.html`.
- Aplica la imagen del hero administrada desde `admin.html`.
- Aplica los tres productos destacados del inicio.
- Agrega productos al carrito.
- Abre y cierra el carrito lateral.
- Modifica cantidades, tipo de molienda y productos del carrito.
- Guarda el carrito en `localStorage`.
- Envia formularios de contacto a WhatsApp.

### `products-data.js`

Contiene los productos iniciales del catalogo. Sirve como respaldo cuando se restaura el catalogo desde el panel administrativo.

Incluye `RISCO_PRODUCTS_VERSION`. Cuando esta version cambia, `script.js` y `admin.js` refrescan los productos guardados en `localStorage` para que el navegador no siga mostrando un catalogo viejo creado por el admin.

### `admin.js`

Controla el panel administrativo:

- Valida el acceso con usuario y clave.
- Administra productos del catalogo.
- Administra la imagen principal del hero.
- Administra los tres productos destacados del inicio.
- Permite seleccionar imagenes desde el computador.
- Guarda los cambios en `localStorage`.

Credenciales actuales:

```text
Usuario: admin
Clave: risco2026
```

Nota: estas credenciales estan en JavaScript. Para un proyecto real con clientes finales, lo ideal seria usar backend y base de datos.

### `checkout.js`

Controla la pagina de pago:

- Lee el carrito guardado.
- Muestra el resumen del pedido.
- Calcula subtotales y total.
- Lee los datos del cliente.
- Genera el mensaje de pedido para WhatsApp.

## Estilos

### `styles.css`

Contiene los estilos base del sitio: estructura general, componentes compartidos, paginas principales, carrito, admin y checkout. Esta organizado por secciones:

- Reset y base general.
- Header y navegacion.
- Hero del inicio.
- Productos y tarjetas.
- Contacto del inicio.
- Pagina de productos.
- Pagina Sobre Nosotros.
- Pie social.
- Carrito lateral.
- Pagina de contacto.
- Boton flotante de WhatsApp.
- Panel administrativo.
- Reglas base que luego son ajustadas por `responsive.css`.

### `responsive.css`

Contiene todos los ajustes para tablet y celular. Se carga despues de `styles.css`, por eso puede sobrescribir medidas, grillas, tamaños de fuente y distribucion responsive sin tocar la base visual del sitio.

Los HTML cargan el CSS con version para evitar problemas de cache en hosting:

```html
<link rel="stylesheet" href="styles.css?v=20260525-docs">
<link rel="stylesheet" href="responsive.css?v=20260526-1">
```

Las paginas que dependen del catalogo tambien versionan sus scripts para forzar al navegador a leer los cambios recientes:

```html
<script src="products-data.js?v=20260525-productos-1"></script>
<script src="script.js?v=20260525-productos-1"></script>
```

## Panel administrativo

El panel se abre desde:

```text
/admin.html
```

En `contacto.html` hay un acceso pequeno y discreto abajo a la derecha con el texto `Admin`.

Funciones del panel:

- Crear productos nuevos.
- Editar productos existentes.
- Ocultar o mostrar productos del catalogo.
- Eliminar productos.
- Restaurar productos iniciales.
- Cambiar la imagen principal del hero.
- Editar Producto destacado 1, 2 y 3 del inicio.
- Seleccionar imagenes desde el computador.

## Sobre la carga de imagenes en el admin

El boton `Seleccionar imagen` convierte la imagen elegida en una ruta de datos y la guarda en `localStorage`.

Esto funciona para pruebas y para el navegador donde se hizo el cambio, pero tiene una limitacion importante: al no existir backend ni base de datos, esos cambios no se comparten automaticamente con otros equipos o navegadores.

Para una administracion real en hosting, lo recomendado seria implementar subida de archivos con backend, por ejemplo PHP, y guardar las imagenes en una carpeta del servidor.

## Funcionamiento del carrito

El carrito usa `localStorage`, por eso conserva los productos aunque el usuario cambie de pagina o recargue el sitio.

Desde el carrito se puede:

- Ver productos agregados.
- Cambiar entre `Grano` y `Molido`.
- Aumentar cantidad.
- Disminuir cantidad.
- Eliminar productos.
- Ver subtotal y total.
- Ir a checkout.

## Funcionamiento del checkout

El checkout toma los productos del carrito y crea un resumen del pedido. Al enviar el formulario, se genera un mensaje con:

- Productos.
- Tipo de cafe.
- Cantidad.
- Total.
- Nombre del cliente.
- Correo.
- Celular.
- Direccion.
- Ciudad.
- Departamento.

Luego redirige a WhatsApp para confirmar el pedido.

## Subida a Hostinger

Para publicar correctamente el sitio, subir el contenido de la carpeta `cafe-risco` directamente dentro de `public_html`.

Estructura recomendada:

```text
public_html/
├── index.html
├── productos.html
├── sobre-nosotros.html
├── contacto.html
├── checkout.html
├── admin.html
├── styles.css
├── responsive.css
├── script.js
├── checkout.js
├── admin.js
├── products-data.js
└── images/
```

No subir una carpeta adicional tipo:

```text
public_html/cafe-risco/index.html
```

porque las rutas relativas podrian fallar.

Si el sitio no toma estilos despues de subirlo, revisar:

- Que `styles.css` y `responsive.css` esten en la misma carpeta que `index.html`.
- Que los nombres sean exactamente `styles.css` y `responsive.css` en minusculas.
- Que los HTML tengan `styles.css?v=20260525-docs` y `responsive.css?v=20260526-1`.
- Que se haya reemplazado el archivo viejo en Hostinger.
- Probar recargando con cache limpio.

## Manual de usuario

### Navegacion

El visitante puede moverse usando el menu superior:

- Inicio
- Productos
- Sobre Nosotros
- Contacto

### Agregar productos

1. Entrar a productos o revisar productos destacados del inicio.
2. Presionar `Agregar`.
3. Revisar el carrito lateral.

### Modificar el carrito

Dentro del carrito se puede:

- Usar `+` para aumentar cantidad.
- Usar `-` para disminuir cantidad.
- Cambiar entre `Grano` y `Molido`.
- Eliminar productos.

### Finalizar pedido

1. Agregar productos al carrito.
2. Presionar `Proceder al pago`.
3. Completar datos personales y de entrega.
4. Enviar el pedido por WhatsApp.

## Documentacion del codigo

El codigo esta comentado por secciones para facilitar mantenimiento:

- Los HTML tienen comentarios de estructura para identificar encabezado, contenido principal, carrito, footer y scripts.
- `styles.css` esta dividido por bloques base: paginas, componentes compartidos, carrito, admin y checkout. `responsive.css` contiene los ajustes para tablet y celular.
- Los JS tienen comentarios antes de funciones clave para explicar que guardan, renderizan o envian.
- Las reglas responsive compartidas se agrupan cuando productos y sobre-nosotros usan el mismo pie de pagina movil.

## Limitaciones actuales

- No hay base de datos.
- El panel admin guarda cambios en el navegador con `localStorage`.
- Las imagenes seleccionadas desde admin no se suben realmente al servidor.
- Los pedidos se confirman por WhatsApp, no por pasarela de pago.

## Posibles mejoras futuras

- Crear backend para el panel administrativo.
- Subir imagenes reales al servidor desde el admin.
- Guardar productos y pedidos en base de datos.
- Implementar pasarela de pagos.
- Crear control de inventario.
- Mejorar validaciones de formularios.
- Agregar costos de envio por ciudad o departamento.

## Autor

Proyecto desarrollado como sitio web para Cafe Risco.
