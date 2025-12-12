import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";


let simbolos = ["♠", "♣", "♦", "♥"]
let numero = ["A", 2, 3, 4, 5, 6, 7 , 8, 9, 10, "J", "Q", "K"]

let simboloCarta1 = document.getElementById ("simbolo1")
let numeroCarta = document.getElementById ("numero")
let simboloCarta2 = document.getElementById ("simbolo2")

let simboloAleatorio = Math.floor(Math.random ()*simbolos.length)
let numeroAleatorio = Math.floor(Math.random ()*numero.length)


window.onload = function() {
  //write your code here
  simboloCarta1.innerHTML = simbolos[simboloAleatorio]
  numeroCarta.innerHTML = numero[numeroAleatorio]
  simboloCarta2.innerHTML = simbolos[simboloAleatorio]


  }

 

  console.log("Hello Rigo from the console!");
