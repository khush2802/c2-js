let p = document.querySelector('p');
let text = p.innerText;

let char = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";


let iteration = 0;

function getRandomChar() {
     let str = text.split('').map((c, i)=>{
          if(i<iteration){
               return c;
          }
          return char.split('')[Math.floor(Math.random() * char.length)];
     }).join('');
     // console.log(str);
     p.innerText = str;

     iteration+=0.4;
}

// getRandomChar();
setInterval(getRandomChar, 30);