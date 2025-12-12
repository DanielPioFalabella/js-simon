// dichiarare INPUT e OUTPUT della pagina
const countdown = document.getElementById("countdown");
const risposteUtente = document.getElementById("answers-form");
let numeriRandom = document.querySelector(".form-control");
let listaNum = document.getElementById("numbers-list")
const bottone = document.querySelector("btn")

// generare 5 numeri random tra 1 e 50
function generatoreNumRandomArray(minNum, maxNum, tot) {
    const numArray = [];

    while (numArray.length < tot) { // deve generarmi dei numeri finquando è minore di 5 in questo caso
        let numRandom = generatoreNumRandom(1, 50); // mi genera dei numeri random

        numArray.push(numRandom) // mi aggiunge i numeri in un array
    }

    return numArray
}

console.log(generatoreNumRandomArray(1, 50, 5))

listaNum.innerHTML = generatoreNumRandomArray(1, 50, 5)

// far partire un timer di 30 secondi
let seconds = 30;
let time = seconds;

setInterval(() => {
    time.innerHTML = seconds--;
})

// dopo 30 secondi far fermare il timer

// far sparire i numeri e far comparire 5 input dove vanno inseriti i numeri nell'ordine in cui si preferisce

// controllare che/quali numeri siano corretti e far uscire un messaggio


// FUNZIONI
function generatoreNumRandom(min, max) {
    return Math.floor(Math.random() * (max - min +1) + min);
}