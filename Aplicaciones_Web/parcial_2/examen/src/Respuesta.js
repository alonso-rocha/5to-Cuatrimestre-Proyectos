function calcularEnvio (monto) {
    if(monto == 0) {
        return 0;
    } else if(monto > 0 && 5 >= monto) {
        return 50;
    } else if(monto > 5 && 20 >= monto) {
        return 100;
    } else if(monto > 20) {
        return 200; 
    }
}