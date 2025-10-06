import "./style.css";

const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const addinsectEl = document.getElementById("addinsect");
const screenEl = document.querySelectorAll(".screen");
const choiseEl = document.querySelectorAll(".choise");
const startEl = document.getElementById("start");

let pickinsectup = {};
let time = 0;
let score = 0;
startEl.addEventListener("click", () => {
  screenEl[0].classList.add("up");
});

choiseEl.forEach((btn) => {
  btn.addEventListener("click", () => {
    const img = document.querySelector("img");
    const src = document.querySelector("src");
    pickinsectup = { src };
    screenEl[1].classList.add("up");
    setTimeout(creatinsect, 1000);
  });
});
