const { esPar } = require('../src/esPar');

test('2 es Par', () => {
    expect(esPar(2)).toBe(true);
});

test('3 es Impar', () => {
    expect(esPar(3)).toBe(false);
});

test('0 No es par ni Impar', () => {
    expect(esPar(0)).toBe(false);
});

test('-2 No es par ni Impar', () => {
    expect(esPar(-2)).toBe(false);
});