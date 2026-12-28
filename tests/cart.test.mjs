import assert from 'node:assert/strict';
import { Cart } from '../js/cart.js';

const storage = new Map();
globalThis.localStorage = {
  getItem(key) { return storage.has(key) ? storage.get(key) : null; },
  setItem(key, value) { storage.set(key, String(value)); },
  removeItem(key) { storage.delete(key); }
};

const products = [
  { id: 'red', name: 'Red Velvet', price: 10, active: true },
  { id: 'oreo', name: 'Oreo', price: 12.5, active: true },
  { id: 'pending', name: 'Pending', price: null, active: true }
];

let notifications = 0;
const cart = new Cart(products, () => notifications++);
assert.equal(cart.getSnapshot().isEmpty, true);
assert.equal(cart.add('pending', 1), false, 'unpriced products must not be addable');
assert.equal(cart.add('red', 2), true);
assert.equal(cart.add('oreo', 1), true);
assert.equal(cart.getSnapshot().totalCount, 3);
assert.equal(cart.getSnapshot().total, 32.5);
assert.equal(cart.getSnapshot().items[0].subtotal, 20);
cart.increment('red');
assert.equal(cart.getSnapshot().total, 42.5);
cart.decrement('oreo');
assert.equal(cart.getSnapshot().total, 30);
cart.remove('red');
assert.equal(cart.getSnapshot().total, 0);
assert.equal(cart.getSnapshot().isEmpty, true);

const savedCart = new Cart(products);
assert.equal(savedCart.getSnapshot().isEmpty, true);
savedCart.add('oreo', 2);
const reloadedCart = new Cart(products);
assert.equal(reloadedCart.getSnapshot().totalCount, 2, 'cart should survive a new instance');
assert.equal(reloadedCart.getSnapshot().total, 25);
reloadedCart.clear();
assert.equal(reloadedCart.getSnapshot().isEmpty, true);
assert.ok(notifications >= 5);
console.log('Cart tests: PASS');
