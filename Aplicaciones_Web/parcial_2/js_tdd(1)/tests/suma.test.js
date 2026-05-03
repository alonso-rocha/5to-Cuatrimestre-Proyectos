const { suma } = require('../src/suma');

test('Sumar 1 + 2 debe ser 3', () => {
  expect(suma(1, 2)).toBe(3);
});

test('Sumar números negativos: -1 + -1 debe ser -2', () => {
  expect(suma(-1, -1)).toBe(-2);
});