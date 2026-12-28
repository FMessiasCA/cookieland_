const STORAGE_KEY = "cookieland-cart-v1";
const MAX_QUANTITY = 99;

/** Carrinho isolado da camada de interface. */
export class Cart {
  constructor(products, onChange = () => {}) {
    this.products = products;
    this.onChange = onChange;
    this.items = this.#readStorage();
  }

  #readStorage() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(stored)) return [];

      return stored
        .filter((item) => item && typeof item.productId === "string")
        .map((item) => ({
          productId: item.productId,
          quantity: Number.parseInt(item.quantity, 10)
        }))
        .filter((item) => {
          const product = this.#findProduct(item.productId);
          return product && this.#isOrderable(product) && Number.isInteger(item.quantity) && item.quantity > 0;
        })
        .map((item) => ({ ...item, quantity: Math.min(item.quantity, MAX_QUANTITY) }));
    } catch (error) {
      console.warn("Não foi possível recuperar o carrinho salvo.", error);
      return [];
    }
  }

  #findProduct(productId) {
    return this.products.find((product) => product.id === productId) ?? null;
  }

  #isOrderable(product) {
    return Boolean(product && product.active && Number.isFinite(product.price) && product.price > 0);
  }

  #save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
    } catch (error) {
      console.warn("Não foi possível salvar o carrinho neste navegador.", error);
    }
    this.onChange(this.getSnapshot());
  }

  add(productId, quantity = 1) {
    const product = this.#findProduct(productId);
    const safeQuantity = Number.parseInt(quantity, 10);
    if (!this.#isOrderable(product) || !Number.isInteger(safeQuantity) || safeQuantity < 1) return false;

    const existing = this.items.find((item) => item.productId === productId);
    if (existing) existing.quantity = Math.min(existing.quantity + safeQuantity, MAX_QUANTITY);
    else this.items.push({ productId, quantity: Math.min(safeQuantity, MAX_QUANTITY) });

    this.#save();
    return true;
  }

  setQuantity(productId, quantity) {
    const safeQuantity = Number.parseInt(quantity, 10);
    const index = this.items.findIndex((item) => item.productId === productId);
    if (index < 0 || !Number.isInteger(safeQuantity)) return false;

    if (safeQuantity <= 0) this.items.splice(index, 1);
    else this.items[index].quantity = Math.min(safeQuantity, MAX_QUANTITY);

    this.#save();
    return true;
  }

  increment(productId) {
    const item = this.items.find((entry) => entry.productId === productId);
    return item ? this.setQuantity(productId, item.quantity + 1) : false;
  }

  decrement(productId) {
    const item = this.items.find((entry) => entry.productId === productId);
    return item ? this.setQuantity(productId, item.quantity - 1) : false;
  }

  remove(productId) {
    const next = this.items.filter((item) => item.productId !== productId);
    if (next.length === this.items.length) return false;
    this.items = next;
    this.#save();
    return true;
  }

  clear() {
    this.items = [];
    this.#save();
  }

  getSnapshot() {
    const items = this.items
      .map((item) => {
        const product = this.#findProduct(item.productId);
        if (!product || !this.#isOrderable(product)) return null;
        return {
          product,
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: product.price,
          subtotal: product.price * item.quantity
        };
      })
      .filter(Boolean);

    return {
      items,
      totalCount: items.reduce((sum, item) => sum + item.quantity, 0),
      total: items.reduce((sum, item) => sum + item.subtotal, 0),
      isEmpty: items.length === 0
    };
  }
}
