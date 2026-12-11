"use strict"

const tanulok = [
  { id: 1, nev: 'Kovács Viper Bence', evfolyam: 11, osztaly: "B", eletkor: 17, atlag: 4.2 },
  { id: 2, nev: "Szabó Kaelen", evfolyam: 9, osztaly: "A", eletkor: 15, atlag: 3.8 },
  { id: 3, nev: 'Tóth Reaper Dániel', evfolyam: 13, osztaly: "C", eletkor: 19, atlag: 4.5 },
  { id: 4, nev: "Nagy Zayden", evfolyam: 10, osztaly: "D", eletkor: 16, atlag: 3.1 },
  { id: 5, nev: 'Horváth Phantom Máté', evfolyam: 12, osztaly: "F", eletkor: 18, atlag: 4.7 },
  { id: 6, nev: "Varga Jaxon", evfolyam: 9, osztaly: "B", eletkor: 14, atlag: 3.5 },
  { id: 7, nev: 'Kiss Blaze Ádám', evfolyam: 11, osztaly: "A", eletkor: 17, atlag: 2.9 },
  { id: 8, nev: "Molnár Ryder", evfolyam: 10, osztaly: "C", eletkor: 16, atlag: 4.0 },
  { id: 9, nev: 'Németh Shadow Levente', evfolyam: 12, osztaly: "D", eletkor: 18, atlag: 4.8 },
  { id: 10, nev: "Farkas Dante", evfolyam: 13, osztaly: "A", eletkor: 20, atlag: 3.4 },
  { id: 11, nev: 'Balogh Frost Dominik', evfolyam: 9, osztaly: "F", eletkor: 15, atlag: 4.1 },
  { id: 12, nev: "Papp Kylo", evfolyam: 11, osztaly: "C", eletkor: 17, atlag: 3.7 },
  { id: 13, nev: 'Takács Vortex Marcell', evfolyam: 10, osztaly: "B", eletkor: 16, atlag: 4.6 },
  { id: 14, nev: "Juhász Axel", evfolyam: 12, osztaly: "A", eletkor: 18, atlag: 3.2 },
  { id: 15, nev: 'Lakatos Titan Kevin', evfolyam: 9, osztaly: "D", eletkor: 15, atlag: 2.8 },
  { id: 16, nev: "Mészáros Zayn", evfolyam: 13, osztaly: "F", eletkor: 19, atlag: 4.4 },
  { id: 17, nev: 'Oláh Havoc Patrik', evfolyam: 11, osztaly: "B", eletkor: 17, atlag: 3.9 },
  { id: 18, nev: "Simon Maverick", evfolyam: 10, osztaly: "A", eletkor: 16, atlag: 4.3 },
  { id: 19, nev: 'Rácz Ghost Gergő', evfolyam: 12, osztaly: "C", eletkor: 18, atlag: 3.6 },
  { id: 20, nev: "Fekete Knox", evfolyam: 9, osztaly: "C", eletkor: 14, atlag: 4.9 },
  { id: 21, nev: 'Szilágyi Rogue Kristóf', evfolyam: 13, osztaly: "B", eletkor: 20, atlag: 3.3 },
  { id: 22, nev: "Török Talon", evfolyam: 11, osztaly: "D", eletkor: 17, atlag: 4.1 },
  { id: 23, nev: 'Fehér Zero Balázs', evfolyam: 10, osztaly: "F", eletkor: 16, atlag: 2.7 },
  { id: 24, nev: "Gál Orion", evfolyam: 12, osztaly: "B", eletkor: 18, atlag: 4.5 },
  { id: 25, nev: 'Kis Dagger Noel', evfolyam: 9, osztaly: "A", eletkor: 15, atlag: 3.8 },
  { id: 26, nev: "Szűcs Hunter", evfolyam: 11, osztaly: "F", eletkor: 17, atlag: 4.0 },
  { id: 27, nev: 'Kocsis Apex Márk', evfolyam: 13, osztaly: "D", eletkor: 19, atlag: 4.7 },
  { id: 28, nev: "Orsós Phoenix", evfolyam: 10, osztaly: "B", eletkor: 16, atlag: 3.5 },
  { id: 29, nev: 'Pintér Storm Zalán', evfolyam: 12, osztaly: "A", eletkor: 18, atlag: 4.2 },
  { id: 30, nev: "Fodor Grayson", evfolyam: 9, osztaly: "D", eletkor: 15, atlag: 3.1 },
  { id: 31, nev: 'Szalai Cobra Bálint', evfolyam: 11, osztaly: "C", eletkor: 17, atlag: 4.6 },
  { id: 32, nev: "Sipos Maddox", evfolyam: 13, osztaly: "A", eletkor: 20, atlag: 3.9 },
  { id: 33, nev: 'Magyar Rift Olivér', evfolyam: 10, osztaly: "D", eletkor: 16, atlag: 2.6 },
  { id: 34, nev: "Lukács Blaze", evfolyam: 12, osztaly: "C", eletkor: 18, atlag: 4.4 },
  { id: 35, nev: 'Gulyás Onyx Milán', evfolyam: 9, osztaly: "B", eletkor: 14, atlag: 3.7 },
  { id: 36, nev: "Biró Ace", evfolyam: 11, osztaly: "A", eletkor: 17, atlag: 4.8 },
  { id: 37, nev: 'Király Fang Botond', evfolyam: 10, osztaly: "F", eletkor: 16, atlag: 3.4 },
  { id: 38, nev: "László Cash", evfolyam: 13, osztaly: "C", eletkor: 19, atlag: 4.1 },
  { id: 39, nev: 'Jakab Bolt Tamás', evfolyam: 12, osztaly: "D", eletkor: 18, atlag: 3.0 },
  { id: 40, nev: "Bogdán Atlas", evfolyam: 9, osztaly: "F", eletkor: 15, atlag: 4.3 },
  { id: 41, nev: 'Katona Spike Dávid', evfolyam: 11, osztaly: "B", eletkor: 17, atlag: 3.6 },
  { id: 42, nev: "Sándor Zephyr", evfolyam: 10, osztaly: "A", eletkor: 16, atlag: 4.5 },
  { id: 43, nev: 'Váradi Nyx Áron', evfolyam: 13, osztaly: "B", eletkor: 20, atlag: 2.9 },
  { id: 44, nev: "Boros Dash", evfolyam: 12, osztaly: "F", eletkor: 18, atlag: 4.0 },
  { id: 45, nev: 'Fazekas Grim Roland', evfolyam: 9, osztaly: "C", eletkor: 15, atlag: 3.8 },
  { id: 46, nev: "Kelemen Wolf", evfolyam: 11, osztaly: "D", eletkor: 17, atlag: 4.7 },
  { id: 47, nev: 'Antal Scorpion Bendegúz', evfolyam: 10, osztaly: "C", eletkor: 16, atlag: 3.2 },
  { id: 48, nev: "Somogyi Jet", evfolyam: 13, osztaly: "F", eletkor: 19, atlag: 4.2 },
  { id: 49, nev: 'Orosz Hawk Barnabás', evfolyam: 12, osztaly: "A", eletkor: 18, atlag: 3.5 },
  { id: 50, nev: "Fülöp Rex", evfolyam: 9, osztaly: "A", eletkor: 14, atlag: 4.6 }
];


const tabla = document.getElementById("tabla");
const evfolyam = document.getElementById("evfolyam");
const osztaly = document.getElementById("osztaly");
const tol = document.getElementById("tol");
const ig = document.getElementById("ig");
const tolKiir = document.getElementById("tol-kiir");
const igKiir = document.getElementById("ig-kiir");

const kirajzol = function(lista) {
    tabla.innerHTML = "";

    lista.forEach(function(t) {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${t.nev}</td><td>${t.evfolyam}</td><td>${t.osztaly}</td><td>${t.eletkor}</td><td>${t.atlag}</td>`;
        tabla.appendChild(tr);
    });
};

