
 var i = +prompt("Введите число:")
 var b = 0
 if(b=1){
    console.log(b + " banana")
 }
 while(b<i){
  b++
  console.log(b + " bananas")
 }
let g = +prompt("ведите число");
let sum = 0;
 for( let f = 0;  f<g ; f++) {
    if(f%2 == 0){
         sum += f
      }
 }
 console.log("Сумма чётных чисел " + sum) 


let number = +prompt("Введите число:");
let s = +prompt("Введите степень:");

let result = 1;

for (let i = 0; i <s; i++) {
    result *= number;
}

alert("Ответ: " + result);