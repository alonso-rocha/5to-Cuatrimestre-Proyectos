function calcularPeso(peso) {
    //calculamos el precio del envio dependiendo del peso
    if (peso >= 0 ) {
        return 'costo $0';
    }
    
    if (0 >= peso && 6 > peso) {
        return 'costo $50';
    }

    if (peso >= 6 && 21 > peso) {
    return 'costo $100';
    }
    
    if (peso >= 21) {
    return 'costo $200';
    }
}

module.exports = calcularPeso;