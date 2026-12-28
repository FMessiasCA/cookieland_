import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CARDAPIO } from '../js/cardapio.js';
import {
  PRODUCTS,
  FUTURE_CATEGORIES,
  getActiveProducts,
  getActiveCategories,
  parsePriceBRL,
  isProductOrderable
} from '../js/products.js';

assert.equal(parsePriceBRL('12,59'), 12.59);
assert.equal(parsePriceBRL('R$ 1.234,56'), 1234.56);
assert.equal(parsePriceBRL(null), null);
assert.equal(parsePriceBRL(''), null);

assert.equal(CARDAPIO.modoDemonstracao, true, 'the test catalogue must identify itself as demo data');
assert.equal(PRODUCTS.length, 4, 'four initial cookie products should be configured');
assert.equal(getActiveProducts().length, 4);
assert.deepEqual(getActiveCategories().map((category) => category.name), ['Cookies']);
assert.ok(FUTURE_CATEGORIES.some((category) => category.name === 'Bolos'));
assert.ok(FUTURE_CATEGORIES.some((category) => category.name === 'Bebidas'));

for (const product of getActiveProducts()) {
  assert.ok(product.name, 'every product needs a name');
  assert.ok(product.description, `${product.name} needs a description`);
  assert.ok(product.ingredients, `${product.name} needs a test ingredient list`);
  assert.ok(Number.isFinite(product.price) && product.price > 0, `${product.name} needs a positive test price`);
  assert.ok(existsSync(product.image), `missing image for ${product.name}: ${product.image}`);
  assert.equal(isProductOrderable(product), true);
}

const prices = getActiveProducts().map((product) => product.price);
assert.equal(new Set(prices).size, 4, 'test prices should be varied');
console.log('Catalog tests: PASS');
