// dichiarare INPUT e OUTPUT della pagina
const countdown = document.getElementById("countdown");
const risposteUtente = document.getElementById("answers-form");
let numeriUtente = document.querySelectorAll(".form-control");
let listaNum = document.getElementById("numbers-list")
const bottone = document.querySelector("btn")
const istruzioni = document.getElementById("instructions")
const messaggio = document.getElementById("message")

// generare 5 numeri random tra 1 e 50
function generatoreNumRandomArray(minNum, maxNum, tot) {
    const array = [];
    
    while (array.length < tot) { // deve generarmi dei numeri finquando è minore di 5 in questo caso
        let numRandom = generatoreNumRandom(1, 50); // mi genera dei numeri random

        array.push(numRandom) // mi aggiunge i numeri in un array
    }

    return array
}

const numArray = generatoreNumRandomArray(1, 50, 5);

console.log(numArray)

listaNum.innerHTML = numArray.join(" ");

// far partire un timer di 30 secondi
let seconds = 5;

const timer = setInterval(() => {
    seconds--;
    countdown.innerHTML = seconds;

    // dopo 30 secondi far fermare il timer
    if (seconds === -1) {
        clearInterval(timer)

        countdown.innerText = "Tempo scaduto!"
        istruzioni.classList.add("d-none")

        // far sparire i numeri e far comparire 5 input dove vanno inseriti i numeri nell'ordine in cui si preferisce
        listaNum.classList.add("d-none")
        risposteUtente.classList.remove("d-none")
    }
}, 1000);

// controllare che/quali numeri siano corretti e far uscire un messaggio
risposteUtente.addEventListener("submit", (e) => {
    e.preventDefault();

    // inserisco ogni input dell'utente in un array e li traformo in numeri
    let numeriUtenteArray = [];

    for (let i = 0; i < numeriUtente.length; i++) { // senza length nn funziona!!!!!!!!!!
        numeriUtenteArray.push(Number(numeriUtente[i].value))
    }

    console.log("Numeri utente:", numeriUtenteArray);
    console.log("Numeri random:", numArray);

    // inserisco i numeri corretti in una variabile
    let numeriCorretti = [];

    for (let i = 0; i < numeriUtenteArray.length; i++) { // gli sto dicendo di confrontare i numeri generati random con quelli inseriti dall'utente
        if (numArray.includes(numeriUtenteArray[i])) {
            numeriCorretti.push(numeriUtenteArray[i]) // i numri che corrispondono me li va ad inserire nell'array dei numeri corretti
        }
    }

    console.log("i numeri corretti sono", numeriCorretti)

    // messaggio finale
    messaggio.innerHTML = "Hai indovinato " + numeriCorretti.length + " numeri: (" + numeriCorretti.join(", ") + ")"
})



// FUNZIONI
function generatoreNumRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}