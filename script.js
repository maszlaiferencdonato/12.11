"use strict"

const termekek = [
    { nev: "Vezeték nélküli egér", ar: 8500, akcios: false },
    { nev: "Mechanikus billentyűzet", ar: 24000, akcios: true },
    { nev: "Full HD Monitor", ar: 45000, akcios: false },
    { nev: "USB-C Hub", ar: 6900, akcios: true },
    { nev: "Gamer fejhallgató", ar: 15500, akcios: true },
    { nev: "Laptop állvány", ar: 9200, akcios: false },
    { nev: "Webkamera Full HD", ar: 13800, akcios: true },
    { nev: "Külső SSD 1TB", ar: 32500, akcios: false },
    { nev: "Egérpad XL", ar: 4500, akcios: false },
    { nev: "Bluetooth hangszóró", ar: 18900, akcios: true },
    { nev: "HDMI kábel 2m", ar: 2900, akcios: false },
    { nev: "Asztali mikrofon", ar: 21000, akcios: true },
    { nev: "Wi-Fi router", ar: 16400, akcios: false },
    { nev: "Pendrive 128GB", ar: 5400, akcios: true },
    { nev: "Laptop táska 15.6", ar: 11200, akcios: false },
    { nev: "Íróasztali LED lámpa", ar: 7800, akcios: true },
    { nev: "Ergonomikus szék", ar: 68000, akcios: false },
    { nev: "Képernyőtisztító szett", ar: 2400, akcios: false },
    { nev: "Okosóra szíj", ar: 3600, akcios: true },
    { nev: "Powerbank 20000mAh", ar: 14900, akcios: false },
    { nev: "USB-C töltőfej 65W", ar: 10500, akcios: true },
    { nev: "Memóriakártya 64GB", ar: 4200, akcios: false },
    { nev: "Kontroller PC-hez", ar: 17500, akcios: true },
    { nev: "Hűtőpad laptophoz", ar: 8900, akcios: false },
    { nev: "Kábelrendező csomag", ar: 1900, akcios: true }
];


// DOM elemek kigyűjtése
const termekLista = document.getElementById("termek-lista");
const statisztika = document.getElementById("statisztika");
const akcioGomb = document.getElementById("akcio-gomb");
const osszesGomb = document.getElementById("osszes-gomb");
const szuroMezo = document.getElementById("szuro-mezo");

// 1. Lista kirajzolása és statisztika frissítése
const listaMegjelenites = function(tomb) {
    termekLista.innerHTML = "";

    tomb.forEach(function(termek) {
        const li = document.createElement("li");
        li.textContent = `${termek.nev} - ${termek.ar} Ft`;

        if (termek.akcios) {
            li.classList.add("akcios");
        }

        termekLista.appendChild(li);
    });

    statisztika.textContent = `Megjelenített termékek: ${tomb.length} db`;
};

// Kezdőállapot kirajzolása
listaMegjelenites(termekek);

// 2. Szűrés gombnyomásra
const csakAkciosakMutatasa = function() {
    const akciosTermekek = termekek.filter(termek => termek.akcios === true);
    listaMegjelenites(akciosTermekek);
};

const osszesMutatasa = function() {
    szuroMezo.value = ""; // Opcionális: törli a keresőmező tartalmát is
    listaMegjelenites(termekek);
};

akcioGomb.addEventListener("click", csakAkciosakMutatasa);
osszesGomb.addEventListener("click", osszesMutatasa);

// 3. Élő keresés gépelés közben
const elokereses = function(e) {
    const keresettSzoveg = e.target.value.toLowerCase();
    
    const talalatok = termekek.filter(function(termek) {
        return termek.nev.toLowerCase().includes(keresettSzoveg);
    });

    listaMegjelenites(talalatok);
};

szuroMezo.addEventListener("input", elokereses);
