const { division } = require('../src/division');

test('Dividir 10 entre 2 debe ser 5', () => {
  expect(division(10, 2)).toBe(5);
});

test('Dividir por cero debería retornar un error o null', () => {
  expect(division(10, 0)).toBe(null);
});