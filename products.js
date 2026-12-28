/**
 * ADAPTADOR DO CATÁLOGO
 *
 * A edição humana dos dados fica em cardapio.js.
 * Este arquivo converte os dados para o formato utilizado pelo carrinho e pela loja.
 */
import { CARDAPIO } from "./cardapio.js";

export const CATALOG_DEMO_MODE = CARDAPIO.modoDemonstracao === true;
export const CATALOG_DEMO_MESSAGE = CARDAPIO.avisoDemonstracao;

/** Converte "12,59" ou "R$ 1.234,56" em número decimal para os cálculos. */
export function parsePriceBRL(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) && value > 0 ? value : null;
  }

  if (typeof value !== "string" || !value.trim()) return null;

  const normalized = value
    .trim()
    .replace(/^R\$\s*/i, "")
    .replace(/\s/g, "")
    .replace(/\./g, "")
    .replace(",", ".");

  const parsed = Number(normalized);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

const IMAGE_FALLBACK = "assets/images/cookieland-hero.webp";

export const PRODUCTS = CARDAPIO.categorias.flatMap((category) =>
  (Array.isArray(category.produtos) ? category.produtos : []).map((product) => ({
    id: product.id,
    name: product.nome,
    category: category.nome,
    categoryId: category.id,
    description: product.descricao ?? "",
    ingredients: product.ingredientes ?? "",
    price: parsePriceBRL(product.preco),
    image: product.imagem
      ? `${category.pastaImagens ?? "assets/images/"}${product.imagem}`
      : IMAGE_FALLBACK,
    imageAlt: product.textoImagem ?? `Imagem ilustrativa de ${product.nome ?? "um produto"}`,
    active: category.visivel === true && product.disponivel !== false,
    featured: product.destaque === true
  }))
);

export const FUTURE_CATEGORIES = CARDAPIO.categorias
  .filter((category) => {
    const hasVisibleProducts = (category.produtos ?? []).some(
      (product) => product.disponivel !== false
    );
    return category.visivel !== true || !hasVisibleProducts;
  })
  .map((category) => ({
    id: category.id,
    name: category.nome,
    status: category.status || "Em breve"
  }));

export function getActiveProducts() {
  return PRODUCTS.filter((product) => product.active === true);
}

export function getActiveCategories() {
  return CARDAPIO.categorias
    .filter((category) => category.visivel === true)
    .map((category) => ({
      id: category.id,
      name: category.nome,
      description: category.descricao ?? "",
      products: getActiveProducts().filter((product) => product.categoryId === category.id)
    }))
    .filter((category) => category.products.length > 0);
}

export function getProductById(productId) {
  return PRODUCTS.find((product) => product.id === productId) ?? null;
}

export function hasProductsWithoutPrice() {
  return getActiveProducts().some(
    (product) => !Number.isFinite(product.price) || product.price <= 0
  );
}

export function isProductOrderable(product) {
  return Boolean(
    product &&
    product.active === true &&
    Number.isFinite(product.price) &&
    product.price > 0
  );
}
