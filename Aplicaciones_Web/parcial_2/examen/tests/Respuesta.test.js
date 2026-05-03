const calcularEnvio = require('../src/Respuesta');

test('Si el peso es 0, envio 0', () => {
    expect(calcularEnvio(0)).toBe(0);
})

test('Si el peso es mayor a 0 y menor o igual a 5, envio 50', () => {
    expect(calcularEnvio(3)).toBe(50);
})

test('Si el peso es mayor a 5 y menor o igual a 20, envio 100', () => {
    expect(calcularEnvio(10)).toBe(100);
})

test('Si el peso es mayor a 20, envio 200', () => {
    expect(calcularEnvio(25)).toBe(200);
})