//esperar 0 horas 0 pesos
//esperarian 0-2 horas = 60 pesos           ---2 60
//esperar de 3 a 5 horas 25 pesos po hora   ---4 100
//esperar de 6 horas en delante la hora en 20 pesos -6 120

const {calcularCobro} = require("/src/rochaRutiaga");

test('si trabajas 0 horas recibes $0 pesos', () => {
  except(calcularCobro(0)).toBe(0)
});

