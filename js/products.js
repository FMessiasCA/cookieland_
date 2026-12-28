/**
 * CATÁLOGO DE PRODUTOS
 *
 * Para disponibilizar um produto para compra:
 * 1. Defina price com um número em reais (ex.: 12.5).
 * 2. Confirme/atualize description e image com as informações reais.
 * 3. Use active: false para ocultar temporariamente um produto.
 *
 * Não foram atribuídos preços nem ingredientes por falta de definição comercial.
 */
export const PRODUCTS = [
  {
    id: "red-velvet",
    name: "Cookie de Red Velvet",
    category: "Cookies",
    description: "Um dos sabores da seleção inicial da Cookieland.",
    price: 8.99,
    image: "assets/images/cookie-red-velvet.webp",
    imageAlt: "Imagem ilustrativa de um cookie em tons de vermelho",
    active: true,
    featured: true
  },
  {
    id: "cupuacu",
    name: "Cookie de Cupuaçu",
    category: "Cookies",
    description: "Combinação e recheio ainda em definição.",
    price: 8.99,
    image: "assets/images/cookie-cupuacu.webp",
    imageAlt: "Imagem ilustrativa de um cookie artesanal",
    active: true,
    featured: false
  },
  {
    id: "nutella",
    name: "Cookie de Nutella",
    category: "Cookies",
    description: "Um dos sabores da seleção inicial da Cookieland.",
    price: 8.99,
    image: "assets/images/cookie-nutella.webp",
    imageAlt: "Imagem ilustrativa de um cookie com chocolate",
    active: true,
    featured: false
  },
  {
    id: "oreo",
    name: "Cookie de Oreo",
    category: "Cookies",
    description: "Um dos sabores da seleção inicial da Cookieland.",
    price: 8.99,
    image: "assets/images/cookie-oreo.webp",
    imageAlt: "Imagem ilustrativa de um cookie com pedaços de biscoito",
    active: true,
    featured: false
  }
];

/** Categorias futuras: permanecem como novidades, sem opção de compra. */
export const FUTURE_CATEGORIES = [
  { id: "bolos", name: "Bolos", status: "Em breve" },
  { id: "brigadeiros", name: "Brigadeiros", status: "Em breve" },
  { id: "kits", name: "Kits de festa", status: "Em breve" },
  { id: "especiais", name: "Edições especiais", status: "Em breve" }
];

export function getActiveProducts() {
  return PRODUCTS.filter((product) => product.active === true);
}

export function getProductById(productId) {
  return PRODUCTS.find((product) => product.id === productId) ?? null;
}

export function isProductOrderable(product) {
  return Boolean(
    product &&
    product.active === true &&
    Number.isFinite(product.price) &&
    product.price > 0
  );
}
