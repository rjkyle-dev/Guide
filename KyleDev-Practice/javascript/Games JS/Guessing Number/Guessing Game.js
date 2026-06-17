//Number Guesing Game

// const minNum = 1;
// const maxNum = 100;
// const answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

// console.log(answer); //uncomment this to reveal the answer

// let attempts = 0;
// let guess;
// let running = true;

// while (running) {
//   guess = window.prompt(`Guess a number between ${minNum} - ${maxNum}`);
//   guess = Number(guess);

//   if (isNaN(guess)) {
//     window.alert("Please enter a valid number");
//   } else if (guess < minNum || guess > maxNum) {
//     window.prompt("Please enter valid number");
//   } else {
//     attempts++;
//     if (guess < answer) {
//       window.alert("Too Low! Try Again");
//     } else if (guess > answer) {
//       window.alert("Too High! Try Again");
//     } else {
//       window.alert(
//         `Correct! The answer was ${answer}. It took you ${attempts}.`
//       );
//       running = false;
//     }
//   }
// }

// function = A section of reusable code. Declare code once, use it whenever you want. Call the function to execute that code.

function add(x, y){
  return x - y;
}
function add(x, y) {
  return x + y;
}
function add(x, y) {
  return x * y;
}
function add(x, y) {
  return x / y;
}
function isOdd(number) {
  
  // if(number % 2 === 0){
  //     return true;
  // }
  // else {
  //   return false;
  // }

  // Shortcut
  return number % 2 === 1 ? true : false;
} 
function isEven(number) {
  // if(number % 2 === 0){
  //     return true;
  // }
  // else {
  //   return false;
  // }

  // Shortcut
  return number % 2 === 0 ? true : false;
}
function isValidEmail(email) {
 
  // if(email.includes("@")){
  //    return true;
  // }
  // else{
  //   return false;
  // }

  //Shortcut
  return email.includes("@") ? true : false;
    
}

console.log(isEven(12));
console.log(`Is ${isOdd(1)}`);


console.log(isValidEmail("rjkyle@gmail.com"));
console.log(isValidEmail("rjkylegmail.com"));

// Variable Scope = Where a variable is recognized and accessible (local vs global)

// Local example:

function rj(){
  let x = 1;
  console.log(x);
}
function kyle() {
  let x = 2;
  console.log(x);
}

//GLobal example: is the let x = 3; is outside of two function.

let x = 3;

function rj() {
  console.log(x);
}
function kyle() {
    console.log(x);
}