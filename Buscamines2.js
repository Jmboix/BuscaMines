let fila;
let columna;
let tauler = [];
let valor;

fila = 10;
columna = 10;
valor = 0;

inicialitzaTaula(fila, columna, valor);
//imprimeixTaula();
omplaTaulaBombes(20)
omplaNumBombes();
imprimeixTaula();



function omplaTaulaBombes(numBombes) {
    let count = 0;
    while (count < numBombes) {
        let filaAleatoria = Math.floor(Math.random() * fila);
        let columnaAleatoria = Math.floor(Math.random() * columna);
        if (tauler[filaAleatoria][columnaAleatoria] !== "B") {
            tauler[filaAleatoria][columnaAleatoria] = "B";
            count++;
        }
    }

}





function inicialitzaTaula(fila, columna, valor) {
    for (let i = 0; i < fila; i++) {
        tauler[i] = [];
        for (let j = 0; j < columna; j++) {
            tauler[i][j] = "_";
            valor++;
        }
    }
}







function imprimeixTaula() {

    for (let i = 0; i < fila; i++) {
        let text = "";
        for (let j = 0; j < columna; j++) {
            text += tauler[i][j] + "\t";
        }
        console.log(text);
    }



}

function omplaNumBombes() {
    for (let i = 0; i < fila; i++) {
        for (let j = 0; j < columna; j++) {
            if (tauler[i][j] !== "B") {
                let numBombesAlVoltant = comptaBombesAlVoltant(i, j);
                if (numBombesAlVoltant !== 0) {
                    tauler[i][j] = numBombesAlVoltant;
                }
            }
        }
    }
}




function comptaBombesAlVoltant(filaActual, columnaActual) {
    let count = 0;
    for (let i = filaActual - 1; i <= filaActual + 1; i++) {
        for (let j = columnaActual - 1; j <= columnaActual + 1; j++) {
            if (i >= 0 && i < fila && j >= 0 && j < columna) {
                if (tauler[i][j] === "B") {
                    count++;
                }
            }
        }
    }
    return count;
}