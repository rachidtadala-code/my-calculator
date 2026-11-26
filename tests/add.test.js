

// tests/add.test.js

const add = require('../src/add');

test('يجمع رقمين موجبين', () => {
  expect(add(2, 3)).toBe(5);
});

test('يجمع رقم سالب مع موجب', () => {
  expect(add(-1, 5)).toBe(4);
});

test('يجمع صفر', () => {
  expect(add(0, 0)).toBe(0);
});