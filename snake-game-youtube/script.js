const board = document.querySelector(".board");
const startBtn = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");
const restartBtn = document.querySelector(".btn-restart");

const highScoreEle = document.querySelector("#high-score");
const scoreEle = document.querySelector("#score");
const timeEle = document.querySelector("#time");

let score = 0;
let highScore = localStorage.getItem("highScore") || 0;
let time = `00-00`

highScoreEle.innerText = highScore;


const blockHeight = 60;
const blockWidth = 60;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
const blocks = [];
let snake = [
     { r: 1, c: 5 }
];

let direction = "right";
let intervalId = null;
let food = {r: Math.floor(Math.random() * rows), c: Math.floor(Math.random() * cols)};



// for(let i = 0; i< rows*cols; i++){
//      const block = document.createElement("div");
//      block.classList.add("block");
//      board.appendChild(block);
// }

for(let r = 0; r < rows; r++){
     for(let c = 0; c < cols; c++){
          const block = document.createElement("div");
          block.classList.add("block");
          board.appendChild(block);
          // block.innerHTML = `${r},${c}`;
          blocks[`${r},${c}`] = block;
     }
}

function render(){

     let head = null;
     blocks[`${food.r},${food.c}`].classList.add("food");
     if(direction === "left"){
          head = { r: snake[0].r, c: snake[0].c - 1 };
     } else if(direction === "right"){
          head = { r: snake[0].r, c: snake[0].c + 1 };
     } else if(direction === "up"){
          head = { r: snake[0].r - 1, c: snake[0].c };
     } else if(direction === "down"){
          head = { r: snake[0].r + 1, c: snake[0].c };
     }

     if(head.r < 0 || head.r >= rows || head.c < 0 || head.c >= cols){
          // alert("Game Over");
          clearInterval(intervalId);
          modal.style.display = "flex";
          startGameModal.style.display = "none";
          gameOverModal.style.display = "flex";
          return;
          
     }else if(snake.some((pos) => pos.r === head.r && pos.c === head.c)){
          alert("Game Over");
          clearInterval(intervalId);
     }

     if(head.r === food.r && head.c === food.c){
          blocks[`${food.r},${food.c}`].classList.remove("food");
          food = {r: Math.floor(Math.random() * rows), c: Math.floor(Math.random() * cols)};
          blocks[`${food.r},${food.c}`].classList.add("food");

          snake.unshift(head);
          score += 10;
          scoreEle.innerText = score;

          if(score > highScore){
               highScore = score;
               localStorage.setItem("highScore", highScore);
          }
     }


     snake.forEach((pos) => {
          blocks[`${pos.r},${pos.c}`].classList.remove("fill");
     });


     snake.unshift(head);
     snake.pop();

     snake.forEach((pos) => {
          blocks[`${pos.r},${pos.c}`].classList.add("fill");
     });
}

// intervalId = setInterval(() => { 
//      render();
// },400);

startBtn.addEventListener("click", () => {
     modal.style.display = "none";
     intervalId = setInterval(() => { 
          render();
     },300);
});

restartBtn.addEventListener("click",restartGame);

function restartGame(){

     blocks[`${food.r},${food.c}`].classList.remove("food");
     snake.forEach((pos) => {
          blocks[`${pos.r},${pos.c}`].classList.remove("fill");
     });

     score = 0;
     time = `00-00`;

     scoreEle.innerText = score;
     highScoreEle.innerText = highScore;
     timeEle.innerText = time;


     modal.style.display = "none";
     snake = [
          { r: 1, c: 5 }
     ];
     food = {r: Math.floor(Math.random() * rows), c: Math.floor(Math.random() * cols)};

     intervalId = setInterval(() => { 
          render();
     },300);
}

addEventListener("keydown", (e) => {
     if(e.key === "ArrowLeft"){
          direction = "left";
     } else if(e.key === "ArrowRight"){
          direction = "right";
     } else if(e.key === "ArrowUp"){
          direction = "up";
     } else if(e.key === "ArrowDown"){
          direction = "down";
     }
});

