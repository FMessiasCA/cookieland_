import { CONFIG } from "./config.js";
import {
  PRODUCTS,
  FUTURE_CATEGORIES,
  CATALOG_DEMO_MODE,
  CATALOG_DEMO_MESSAGE,
  getActiveProducts,
  getActiveCategories,
  hasProductsWithoutPrice,
  isProductOrderable
} from "./products.js";
import { Cart } from "./cart.js";

const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const productGrid = document.querySelector("#product-grid");
const cartDialog = document.querySelector("#cart-dialog");
const checkoutDialog = document.querySelector("#checkout-dialog");
const cartContent = document.querySelector("#cart-content");
const cartFooter = document.querySelector("#cart-footer");
const toast = document.querySelector("#toast");
const menuToggle = document.querySelector("#menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const mobileCartBar = document.querySelector("#mobile-cart-bar");
const quantityDrafts = new Map();
let toastTimer;
let previousFocus = null;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function formatPrice(value) {
  return Number.isFinite(value) ? money.format(value) : "Preço a definir";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

function renderProducts() {
  const categories = getActiveCategories();
  if (!categories.length) {
    productGrid.innerHTML = '<p class="empty-catalog">Novos produtos serão apresentados em breve.</p>';
    return;
  }

  productGrid.innerHTML = categories.map((category) => {
    const productCards = category.products.map((product) => {
      const orderable = isProductOrderable(product);
      const priceLabel = formatPrice(product.price);
      const quantity = quantityDrafts.get(product.id) ?? 1;
      const featuredLabel = product.featured ? "Destaque" : category.name;
      const ingredientsDetails = product.ingredients
        ? `
          <details class="product-ingredients">
            <summary>${CATALOG_DEMO_MODE ? "Ingredientes (exemplo de teste)" : "Ingredientes"}</summary>
            <p>${escapeHtml(product.ingredients)}</p>
          </details>`
        : "";

      return `
        <article class="product-card" data-product-card="${escapeHtml(product.id)}">
          <div class="product-image-wrap">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.imageAlt)}" loading="lazy" width="720" height="720">
            <span class="product-tag">${escapeHtml(featuredLabel)}</span>
            <span class="product-photo-note">Foto ilustrativa</span>
          </div>
          <div class="product-info">
            <p class="product-kicker">COOKIELAND • ${escapeHtml(category.name)}</p>
            <h3>${escapeHtml(product.name)}</h3>
            <p class="product-description">${escapeHtml(product.description)}</p>
            ${ingredientsDetails}
            <div class="product-card-bottom">
              <span class="product-price ${orderable ? "" : "pending"}">${escapeHtml(priceLabel)}</span>
              <div class="product-actions">
                <div class="quantity-control product-quantity" aria-label="Quantidade de ${escapeHtml(product.name)}">
                  <button type="button" data-draft-decrease="${escapeHtml(product.id)}" ${orderable ? "" : "disabled"} aria-label="Diminuir quantidade">−</button>
                  <span data-draft-quantity="${escapeHtml(product.id)}">${quantity}</span>
                  <button type="button" data-draft-increase="${escapeHtml(product.id)}" ${orderable ? "" : "disabled"} aria-label="Aumentar quantidade">+</button>
                </div>
                <button class="add-button" type="button" data-add-product="${escapeHtml(product.id)}" ${orderable ? "" : "disabled"} aria-label="${orderable ? `Adicionar ${escapeHtml(product.name)} ao pedido` : `Adicionar ${escapeHtml(product.name)}: preço ainda não configurado`}">
                  ${orderable ? 'Adicionar <span aria-hidden="true">+</span>' : 'Em breve'}
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    return `
      <section class="catalog-category" aria-labelledby="category-${escapeHtml(category.id)}">
        <div class="catalog-category-heading">
          <span aria-hidden="true"></span>
          <h3 id="category-${escapeHtml(category.id)}">${escapeHtml(category.name)}</h3>
          <span aria-hidden="true"></span>
        </div>
        <div class="product-grid category-product-grid">${productCards}</div>
      </section>
    `;
  }).join("");
}

function renderFutureCategories() {
  const list = document.querySelector("#coming-list");
  const section = document.querySelector("#novidades");

  if (!FUTURE_CATEGORIES.length) {
    section.hidden = true;
    return;
  }

  section.hidden = false;
  list.innerHTML = FUTURE_CATEGORIES.map((category, index) => `
    <div class="coming-item">
      <span class="coming-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="coming-name">${escapeHtml(category.name)}</span>
      <span class="coming-status">${escapeHtml(category.status)}</span>
    </div>
  `).join("");
}

function renderCatalogNotice() {
  const notice = document.querySelector("#catalog-notice");
  const message = notice.querySelector("p");

  if (CATALOG_DEMO_MODE) {
    notice.hidden = false;
    message.textContent = CATALOG_DEMO_MESSAGE;
    return;
  }

  if (hasProductsWithoutPrice()) {
    notice.hidden = false;
    message.textContent = CONFIG.catalogSetupMessage;
    return;
  }

  notice.hidden = true;
}

function openDialog(dialog) {
  previousFocus = document.activeElement;
  if (!dialog.open) dialog.showModal();
  document.body.classList.add("dialog-open");
}

function closeDialog(dialog) {
  if (dialog.open) dialog.close();
}

function closeAnyDialog() {
  closeDialog(checkoutDialog);
  closeDialog(cartDialog);
}

function updateHeader(snapshot) {
  const count = document.querySelector("#cart-count");
  const openCartButton = document.querySelector("#open-cart");
  const mobileCartTotal = document.querySelector("#mobile-cart-total");

  count.textContent = String(snapshot.totalCount);
  openCartButton.setAttribute("aria-label", `Abrir carrinho; ${snapshot.totalCount} ${snapshot.totalCount === 1 ? "item" : "itens"}`);
  mobileCartBar.hidden = snapshot.isEmpty;
  mobileCartTotal.textContent = money.format(snapshot.total);
}

const cart = new Cart(PRODUCTS, (snapshot) => {
  updateHeader(snapshot);
  renderCart(snapshot);
  if (checkoutDialog.open) renderCheckout(snapshot);
});

function renderCart(snapshot = cart.getSnapshot()) {
  if (snapshot.isEmpty) {
    cartContent.innerHTML = `
      <div class="cart-empty">
        <span class="empty-cookie" aria-hidden="true">🍪</span>
        <h3>Seu pedido está vazio.</h3>
        <p>Escolha seus favoritos no cardápio e eles aparecerão aqui.</p>
      </div>
    `;
    cartFooter.hidden = true;
    cartFooter.innerHTML = "";
    return;
  }

  cartContent.innerHTML = snapshot.items.map((item) => `
    <article class="cart-line" data-cart-line="${escapeHtml(item.productId)}">
      <img class="cart-line-image" src="${escapeHtml(item.product.image)}" alt="" loading="lazy" width="68" height="68">
      <div class="cart-line-main">
        <div class="cart-line-heading">
          <div><h3>${escapeHtml(item.product.name)}</h3><p class="cart-line-subtitle">${money.format(item.unitPrice)} / unidade</p></div>
          <button class="remove-line" type="button" data-remove-product="${escapeHtml(item.productId)}" aria-label="Remover ${escapeHtml(item.product.name)} do pedido">Remover</button>
        </div>
        <div class="cart-line-bottom">
          <div class="quantity-control" aria-label="Quantidade de ${escapeHtml(item.product.name)}">
            <button type="button" data-decrease="${escapeHtml(item.productId)}" aria-label="Diminuir quantidade">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-increase="${escapeHtml(item.productId)}" aria-label="Aumentar quantidade">+</button>
          </div>
          <strong class="cart-line-total">${money.format(item.subtotal)}</strong>
        </div>
      </div>
    </article>
  `).join("");

  cartFooter.hidden = false;
  cartFooter.innerHTML = `
    <div class="cart-subtotal"><span>Subtotal</span><span>${money.format(snapshot.total)}</span></div>
    <div class="cart-total"><span>Total do pedido</span><strong>${money.format(snapshot.total)}</strong></div>
    <button class="button button-primary button-full" id="go-checkout" type="button">Conferir pedido <span aria-hidden="true">→</span></button>
    <p class="cart-footnote">A combinação final será enviada diretamente pelo WhatsApp.</p>
    <button class="clear-cart" id="clear-cart" type="button">Limpar pedido</button>
  `;
}

function renderCheckout(snapshot = cart.getSnapshot()) {
  const summary = document.querySelector("#checkout-summary");
  const total = document.querySelector("#checkout-total");
  const sendButton = document.querySelector("#send-whatsapp");
  const configNote = document.querySelector("#whatsapp-config-note");

  summary.innerHTML = snapshot.items.map((item) => `
    <div class="checkout-line"><span>${item.quantity} × ${escapeHtml(item.product.name)}</span><strong>${money.format(item.subtotal)}</strong></div>
  `).join("");
  total.textContent = money.format(snapshot.total);

  const phone = normalizePhone(CONFIG.whatsappNumber);
  const validPhone = /^\d{12,13}$/.test(phone);
  sendButton.disabled = snapshot.isEmpty || !validPhone;
  configNote.textContent = validPhone
    ? "Ao continuar, o WhatsApp será aberto com a mensagem do pedido preenchida."
    : "Para ativar a finalização, informe o telefone da Cookieland em js/config.js (DDI + DDD + número, somente algarismos).";
}

function normalizePhone(phone) {
  return String(phone ?? "").replace(/\D/g, "");
}

function buildWhatsAppMessage(snapshot) {
  const lines = snapshot.items.map((item) => `${item.quantity} - ${item.product.name} (${money.format(item.subtotal)})`);
  return [
    `Olá! Gostaria de fazer um pedido na ${CONFIG.businessName}! 🍪`,
    "",
    "Meu pedido:",
    ...lines,
    "",
    `Total: ${money.format(snapshot.total)}`
  ].join("\n");
}

function openCheckout() {
  const snapshot = cart.getSnapshot();
  if (snapshot.isEmpty) {
    showToast("Adicione pelo menos um produto antes de finalizar.");
    return;
  }
  renderCheckout(snapshot);
  closeDialog(cartDialog);
  openDialog(checkoutDialog);
}

function sendWhatsAppOrder() {
  const snapshot = cart.getSnapshot();
  const phone = normalizePhone(CONFIG.whatsappNumber);

  if (snapshot.isEmpty) {
    showToast("Seu pedido está vazio.");
    closeDialog(checkoutDialog);
    return;
  }
  if (!/^\d{12,13}$/.test(phone)) {
    showToast("Configure o telefone da Cookieland antes de finalizar.");
    return;
  }

  const message = buildWhatsAppMessage(snapshot);
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function setInstagramLinks() {
  const links = [document.querySelector("#instagram-link"), document.querySelector("#footer-instagram")];
  links.forEach((link) => {
    if (link) link.href = CONFIG.instagramUrl;
  });
}

function setContactInfo() {
  const phone = normalizePhone(CONFIG.whatsappNumber);
  const contact = document.querySelector("#footer-contact");
  if (phone && /^\d{12,13}$/.test(phone)) {
    contact.textContent = "Fale com a gente pelo WhatsApp";
    contact.href = `https://wa.me/${phone}`;
    contact.target = "_blank";
    contact.rel = "noopener noreferrer";
    contact.removeAttribute("aria-disabled");
  } else {
    contact.removeAttribute("href");
    contact.setAttribute("aria-disabled", "true");
  }
}

function closeMobileMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  primaryNav.classList.remove("is-open");
}

function attachEvents() {
  document.querySelector("#open-cart").addEventListener("click", () => openDialog(cartDialog));
  document.querySelector("#mobile-open-cart").addEventListener("click", () => openDialog(cartDialog));

  document.querySelectorAll("[data-close-cart]").forEach((element) => element.addEventListener("click", () => closeDialog(cartDialog)));
  document.querySelectorAll("[data-close-checkout]").forEach((element) => element.addEventListener("click", () => closeDialog(checkoutDialog)));
  document.querySelector("[data-back-to-cart]").addEventListener("click", () => {
    closeDialog(checkoutDialog);
    openDialog(cartDialog);
  });

  productGrid.addEventListener("click", (event) => {
    const increaseDraft = event.target.closest("[data-draft-increase]");
    const decreaseDraft = event.target.closest("[data-draft-decrease]");
    if (increaseDraft || decreaseDraft) {
      const productId = (increaseDraft || decreaseDraft).dataset.draftIncrease || (increaseDraft || decreaseDraft).dataset.draftDecrease;
      const current = quantityDrafts.get(productId) ?? 1;
      const next = increaseDraft ? Math.min(current + 1, 99) : Math.max(current - 1, 1);
      quantityDrafts.set(productId, next);
      const quantityLabel = productGrid.querySelector(`[data-draft-quantity="${productId}"]`);
      if (quantityLabel) quantityLabel.textContent = String(next);
      return;
    }

    const button = event.target.closest("[data-add-product]");
    if (!button || button.disabled) return;
    const productId = button.dataset.addProduct;
    if (cart.add(productId, quantityDrafts.get(productId) ?? 1)) {
      quantityDrafts.set(productId, 1);
      const quantityLabel = productGrid.querySelector(`[data-draft-quantity="${productId}"]`);
      if (quantityLabel) quantityLabel.textContent = "1";
      showToast("Produto adicionado ao seu pedido.");
    } else {
      showToast("Este produto ainda não está disponível para compra.");
    }
  });

  cartContent.addEventListener("click", (event) => {
    const increase = event.target.closest("[data-increase]");
    const decrease = event.target.closest("[data-decrease]");
    const remove = event.target.closest("[data-remove-product]");
    if (increase) cart.increment(increase.dataset.increase);
    if (decrease) cart.decrement(decrease.dataset.decrease);
    if (remove) cart.remove(remove.dataset.removeProduct);
  });

  cartFooter.addEventListener("click", (event) => {
    if (event.target.closest("#go-checkout")) openCheckout();
    if (event.target.closest("#clear-cart")) {
      cart.clear();
      showToast("Seu pedido foi limpo.");
    }
  });

  document.querySelector("#send-whatsapp").addEventListener("click", sendWhatsAppOrder);

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    primaryNav.classList.toggle("is-open", !isOpen);
  });
  primaryNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMobileMenu));

  [cartDialog, checkoutDialog].forEach((dialog) => {
    dialog.addEventListener("close", () => {
      if (!cartDialog.open && !checkoutDialog.open) {
        document.body.classList.remove("dialog-open");
        if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMobileMenu();
  });
}

function init() {
  document.querySelector("#current-year").textContent = String(new Date().getFullYear());
  renderCatalogNotice();
  setInstagramLinks();
  setContactInfo();
  renderProducts();
  renderFutureCategories();
  updateHeader(cart.getSnapshot());
  renderCart(cart.getSnapshot());
  attachEvents();
}

init();
