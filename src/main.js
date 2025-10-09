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
    const img = btn.querySelector("img"); // تصویر داخل دکمه
    pickinsectup = { src: img.src };       // آدرس تصویر را ذخیره می‌کنیم
    screenEl[1].classList.add("up");
    setTimeout(creatinsect, 1000);
  });
});

function creatinsect(){
  const insert = document.createElement("div");
  insert.classList.add("insert");
  const {x, y} = randomLocaition();
insert.style.top = `${y}px`;
insert.style.left = `${x}px`;
   insert.innerHTML=`<img src="${pickinsectup.src }"/>`;
    insert.addEventListener("click",catchThem)
    addinsectEl.appendChild(insert)

}
function randomLocaition(){
    const w=window.innerWidth
    const h=window.innerHeight
    const x=Math.random()*(w-200)+100;
    const y=Math.random()*(h-200)+100;
    return { x, y };
}
function catchThem(){
    startScore()
    this.classList.add("caught")
    setTimeout(() => this.remove(), 100)
    addThem()

}
function addThem(){
    setTimeout(creatinsect,1000)
    setTimeout(creatinsect,1500)
}

function startScore(){
    score++
    if(score>19){
        massageEl.classList.add("show")
    }
    scoreEl.innerHTML=`${score}`

}