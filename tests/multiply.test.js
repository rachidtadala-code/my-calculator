

// tests/multiply.test.js

const multiply = require('../src/multiply');

test('يضرب رقمين موجبين', () => {
  expect(multiply(2, 3)).toBe(6);
});

test('يضرب رقم سالب', () => {
  expect(multiply(-2, 3)).toBe(-6);
});

test('يضرب بصفر', () => {
  expect(multiply(5, 0)).toBe(0);
});