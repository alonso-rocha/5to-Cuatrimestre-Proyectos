const { resta } = require('../src/resta');

test('La resta de 10 - 5 debe ser 5', () => {
    expect(resta(10, 5)).toBe(5);
});

test('La resta de 2 - 10 debe ser -8', () => {
    expect(resta(2, 10)).toBe(-8);
});