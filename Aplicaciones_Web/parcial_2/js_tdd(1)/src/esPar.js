function esPar(n) {
    if (n <= 0) {
        return false;
    }
    return n % 2 === 0;
}

function esTexto(n) {
    if (n === '') {
        return true;
    }
    return typeof n === 'string';
}

module.exports = { esPar, esTexto };