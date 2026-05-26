/*
  products-data.js
  Catalogo base del sitio. script.js y admin.js lo usan cuando no hay productos
  guardados o cuando cambia RISCO_PRODUCTS_VERSION para refrescar localStorage.
*/

// Productos base del catalogo. Se usan cuando aun no hay productos guardados por el panel administrativo.
window.RISCO_PRODUCTS_VERSION = "20260525-productos-1";
window.RISCO_DEFAULT_PRODUCTS = [
  {
    id: "cafe-caturra-500g",
    name: "Café Caturra",
    type: "Grano / Molido",
    description: "Perfil suave y balanceado con notas dulces y acidez ligera. Ideal para quienes buscan un café armonioso y fácil de disfrutar.",
    price: 30000,
    image: "images/cafe-caturra.jpg",
    badge: "500g",
    active: true
  },
  {
    id: "cafe-borbon-rosado-500g",
    name: "Café Borbón Rosado",
    type: "Grano / Molido",
    description: "Café especial con notas florales y frutales, de aroma intenso y sabor delicado. Una experiencia única para paladares exigentes.",
    price: 40000,
    image: "images/cafe-borbon.jpg",
    badge: "500g",
    active: true
  },
  {
    id: "cafe-castillo-500g",
    name: "Café Castillo",
    type: "Grano / Molido",
    description: "Cuerpo medio-alto con un sabor más intenso y tostado. Perfecto para quienes prefieren un café fuerte y con carácter.",
    price: 25000,
    image: "images/cafe-castillo.jpg",
    badge: "500g",
    active: true
  },
  {
    id: "cafe-caturra-chiroso-500g",
    name: "Café Caturra Chiroso",
    type: "Grano / Molido",
    description: "Variedad exótica con perfil complejo, notas dulces y final prolongado. Un café premium para experiencias gourmet.",
    price: 45000,
    image: "images/cafe-castillo.jpg",
    badge: "500g",
    active: true
  },
  {
    id: "cafe-Tabi-500g",
    name: "Cafe Tabi",
    type: "Grano / Molido",
    description: "Una mezcla única que seduce con su fragancia melosa y su aroma delicado.",
    price: 25000,
    image: "images/cafe-castillo.jpg",
    badge: "500g",
    active: true
  },
  {
    id: "cafe-Geisha-500g",
    name: "Café Geisha",
    type: "Grano / Molido",
    description: "Cuerpo medio-alto con un sabor más intenso y tostado. Perfecto para quienes prefieren un café fuerte y con carácter.",
    price: 30000,
    image: "images/cafe-castillo.jpg",
    badge: "500g",
    active: true
  },
  {
    id: "cafe-Castillo-2.0-500g",
    name: "Café Castillo 2.0",
    type: "Grano / Molido",
    description: "Café especial con notas florales y frutales, de aroma intenso y sabor delicado. Una experiencia única para paladares exigentes.",
    price: 40000,
    image: "images/cafe-castillo.jpg",
    badge: "500g",
    active: true
  },
  {
    id: "cafe-Caturra-250g",
    name: "Café Caturra",
    type: "Grano / Molido",
    description: "Cuerpo medio-alto con un sabor más intenso y tostado. Perfecto para quienes prefieren un café fuerte y con carácter.",
    price: 25000,
    image: "images/cafe-castillo.jpg",
    badge: "250g",
    active: true
  },
  {
    id: "Café-Borbón-Rosado-250g",
    name: "Café Borbón Rosado",
    type: "Grano / Molido",
    description: "Variedad exótica con perfil complejo, notas dulces y final prolongado. Un café premium para experiencias gourmet.",
    price: 45000,
    image: "images/cafe-castillo.jpg",
    badge: "250g",
    active: true
  },
  {
    id: "cafe-Castillo-250g",
    name: "Cafe Castillo",
    type: "Grano / Molido",
    description: "Una mezcla única que seduce con su fragancia melosa y su aroma delicado.",
    price: 25000,
    image: "images/cafe-castillo.jpg",
    badge: "250g",
    active: true
  },
  {
    id: "cafe-caturra-chiroso-250g",
    name: "Cafe Caturra Chiroso",
    type: "Grano / Molido",
    description: "Una mezcla única que seduce con su fragancia melosa y su aroma delicado.",
    price: 25000,
    image: "images/cafe-castillo.jpg",
    badge: "250g",
    active: true
  },
  {
    id: "cafe-Tabi-250g",
    name: "Cafe Tabi",
    type: "Grano / Molido",
    description: "Una mezcla única que seduce con su fragancia melosa y su aroma delicado.",
    price: 25000,
    image: "images/cafe-castillo.jpg",
    badge: "250g",
    active: true
  },
  {
    id: "cafe-Geisha-250g",
    name: "Cafe Geisha",
    type: "Grano / Molido",
    description: "Una mezcla única que seduce con su fragancia melosa y su aroma delicado.",
    price: 25000,
    image: "images/cafe-castillo.jpg",
    badge: "250g",
    active: true
  },
  {
    id: "cafe-Castillo-2.0-250g",
    name: "Cafe Castillo 2.0",
    type: "Grano / Molido",
    description: "Una mezcla única que seduce con su fragancia melosa y su aroma delicado.",
    price: 25000,
    image: "images/cafe-castillo.jpg",
    badge: "250g",
    active: true
  },
];
