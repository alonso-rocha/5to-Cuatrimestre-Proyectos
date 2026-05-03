const { multiplicacion } = require('../src/multiplicacion');

test('multiplicar 3 * 3 = 9', () => {
    expect(multiplicacion(3, 3)).toBe(9);
});