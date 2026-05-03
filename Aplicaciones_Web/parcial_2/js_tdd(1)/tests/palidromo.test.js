const { palindromo } = require("../src/palindromo.js");

test("Ana si es un palindromo", () => {
    expect(palindromo("Ana")).toBe(true);
});

test("Juan no es un palindromo", () => {
    expect(palindromo("Juan")).toBe(false);
});