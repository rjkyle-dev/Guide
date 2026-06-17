// Basic
document.getElementById("Kapoy").textContent = `Gani`;
console.log(`Hello`); //To see the output with this line, is go to inspect in your browser.
//window.alert("Fuck You");//The output will be pop up in your browser

// Variables
// let x = 10282001;
// console.log(x);

// let age = 22;
// console.log(`I'm ${age} years old of age`);

// let Fname = "RJ Kyle";
// console.log(` Type of variable of Fname is = ${typeof Fname}`);

// let y = true; //Boolean
// console.log(y);

// document.getElementById("try").textContent = `My name is ${Fname}`;

//Arithmetic Operators
/* operands (values, variable, etc)
   operators (+, -, /, *)*/

let students = 30;

students = students + 1;
students = students ** 2;

console.log(students);

let teachers = 30;
teachers += 4;

console.log(teachers);

// How to accept user input
/*
  1. Easy Way = window prompt
  2. Professional Way = HTML Textbox */

//Easy Way = window prompt
let easyWay;
// inpect way
//easyWay = window.prompt("What is your name?"); // input pop-up

//console.log(easyWay);//To see the output, naa sa inspect,because is use a console.

//Professional Way = HTML Textbox
let proWay;
document.getElementById("mySubmit").onclick = function () {
  proWay = document.getElementById("wala").value;
  //console.log(proWay);//save in inspect
  document.getElementById("wel").textContent = `I'm ${proWay}`;
};

// Type Conversation = change the datatype of a value to another (strings, numbers, boolean).

// inspect
//let edad = window.prompt("How old are you?");
// edad = Number(edad);
//String(edad);
//Boolean(edad);
// edad += 1;

// console.log(`My age is ${edad}`);

//const = a variable that can't be changed

//let pi = 3.14159;
// let radius;
// let circumference;

//radius=window.prompt(`Enter the radius of a circle:`);
// radius = Number(radius);

// circumference = 2 * pi * radius;

// console.log(circumference);

const PI = 3.14159;
let radius;
let circumference;
// let Radius;
// let Circumference;

document.getElementById("radius-submit").onclick = function () {
  radius = document.getElementById("input-radius").value;
  radius = Number(radius);
  circumference = 2 * PI * radius;
  document.getElementById("radius-results").textContent = circumference;
};

// Counter Program

const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");

const countlabel = document.getElementById("countlabel");

let count = 0;

increaseBtn.onclick = function () {
  count++;
  countlabel.textContent = count;
};
decreaseBtn.onclick = function () {
  count--;
  countlabel.textContent = count;
};
resetBtn.onclick = function () {
  count = 0;
  countlabel.textContent = count;
};

// Math
// let r = 10;
// let j = 5;
// let l;

// console.log(Math.PI);
// console.log(Math.E);

// z = Math.round(x);
// z = Math.floor(x);
// z = Math.ceil(x);
// z = Math.trunc(x);
// z = Math.pow(x, y);
// z = Math.sqrt(x);
// z = Math.log(x);
// z = Math.sin(x);
// z = Math.cos(x);
// z = Math.tan(x);
// z = Math.abs(x);
// z = Math.sign(x);

// let min = Math.min(r,j,l);
// let max = Math.max(r,j,l);

// console.log(min);

// Random Number Generator

// let randomNum = Math.random();
// console.log(randomNum);

// const min = 50;
// const max = 100;

// let randomNum1 = Math.floor(Math.random() * (max - min)) + min;
// console.log(randomNum1);

const RanNumGenBtn = document.getElementById("RanNumGenBtn");
const randomLabel = document.getElementById("randomLabel");
const min = 1;
const max = 6;
let randomNum;

RanNumGenBtn.onclick = function () {
  randomNum = Math.floor(Math.random() * max) + min;
  randomLabel.textContent = randomNum;
};

// If Statement

const AgeInput = document.getElementById("AgeInput");
const AgeSubmit = document.getElementById("AgeSubmit");
const ageResult = document.getElementById("ageResult");

let age;

AgeSubmit.onclick = function () {
  age = AgeInput.value;
  age = Number(age);

  if (age >= 100) {
    ageResult.textContent = `You are fucking old`;
  } else if (age >= 18) {
    ageResult.textContent = `You are ready to fuct it yoh!`;
  } else if (age <= 18) {
    ageResult.textContent = `You are to young for fuck bitch`;
  } else {
    ageResult.textContent = `You must drink milk`;
  }
};

// Check Property

const checkInput = document.getElementById("checkInput");
const radioInput = document.getElementById("radioInput");
const radioInput1 = document.getElementById("radioInput1");
const checkSubmit = document.getElementById("checkSubmit");

const subresult = document.getElementById("subresult");
const payresult = document.getElementById("payresult");

// checkSubmit.onclick = function () {
function checks() {
  if (checkInput.checked) {
    subresult.textContent = `You are subscribe`;
  } else {
    subresult.textContent = `You are not subscribe`;
  }
  if (radioInput.checked) {
    payresult.textContent = `You paying through Paypal`;
  } else if (radioInput1.checked) {
    payresult.textContent = `You paying through G-Cash`;
  } else {
    payresult.textContent = `You must select payment method`;
  }
}

//  Ternary Operator
//            It a shortcut of if else statement, help to assigned a variable based on a condition, condition ?, codeIfTrue, codeIfFalse

let ages = 18;
let message = ages <= 17 ? "You are allowed" : "You are not allowed";

console.log(message);

let purchase = 100;
let discount = purchase >= 100 ? 10 : 0;
console.log(`You total is $${purchase - purchase * (discount / 100)}`);

// String Method

let number = "092-066-10474";
number = number.replaceAll("-", "");
// number = number.replace.charAt(1);

console.log(number);

let theName = "Kyle";

let theResult = theName.startsWith(" ");

if (theResult) {
  console.log("Your username can't begin with ` `");
} else {
  console.log(theName);
}

// String slicing = creating substring from a portion of another string

// string.slice(start, end)

const fullname = "RJ Kyle";

let firstname = fullname.slice(0, 2);
let lastname = fullname.slice(3, 7);

console.log(firstname);
console.log(lastname);

const email = "rjkylegepolongcalabrador@gmail.com";

let username = email.slice(0, email.indexOf("@"));
let extension = email.slice(email.indexOf("@") + 1);

console.log(username);
console.log(extension);

// Method Chaining = calling one method after another in one continous line of code.

// No Method Chaining

// let usernames = window.prompt("Enter Your Name:");
// usernames = usernames.trim();

// let letter = usernames.charAt(0);
// letter = letter.toUpperCase();

// let extraChars = usernames.slice(1);
// extraChars = extraChars.toLowerCase();

// usernames = letter + extraChars;

// console.log(usernames);

// Method Chaining
//trim = is to cut the spaces, charAt(0) = is the 0, and make it uppercase.
// usernames = usernames.trim().charAt(0).toLowerCase() + usernames.trim().slice(1).toLowerCase();

// console.log(usernames);

// While Loop

// let visitorName = ""
// while(visitorName === ""){

//   visitorName = window.prompt("Enter your fucking name here!");

// }

// console.log(`Hello fucking visitor ${visitorName}`);

// let loggedIn = false;
// let emails;
// let password;

// While Example
// while(!loggedIn){
//     emails = window.prompt(`Enter your email`);
//     password = window.prompt(`Enter your password`);

//     if(emails === "kyle@gmail.com" && password === "10282001"){
//           loggedIn = true;
//           console.log("You are logged in");
//     }else{
//           console.log("Invalid Credentials! Please try again");

//     }
// }

// Do while
// do{
//     emails = window.prompt(`Enter your email`);
//     password = window.prompt(`Enter your password`);

//     if(emails === "kyle@gmail.com" && password === "10282001"){
//           loggedIn = true;
//           console.log("You are logged in");
//     }else{
//           console.log("Invalid Credentials! Please try again");

//     }
// }while(!loggedIn)

// For Loops

// for(let i =1; i <= 20; i++){

//   if(i == 13){
//       break;
//   }
//   else{
//     console.log(i);
//   }
// }

// //Number Guesing Game

// const minNum = 1;
// const maxNum = 100;
// const answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

// let attempts = 0;
// let guess;
// let running = true;

// while(running){

//    guess = window.prompt(`Guess a number between ${minNum} - ${maxNum}`);
//    guess = Number(guess);

//    if(isNaN(guess)){
//        window.alert("Please enter a valid number");
//    }
//    else if(guess < minNum || guess > maxNum){
//        window.prompt("Please enter valid number");
//    }
//    else{
//       attempts++;
//       if(guess < answer){
//           window.alert("Too Low! Try Again")
//       }
//       else if(guess > answer){
//            window.alert("Too High! Try Again");
//       }
//       else{
//         window.alert(`Correct! The answer was ${answer}. It took you ${attempts}.` )   ;
//          running = false;
//       }
//    }

// }
// console.log(answer);

//Rest Parameters = (...rest) allow a function work with a variable number of arguments by bundling them into an array

//Spread = expands an array into separate elements.
// Rest = bundles separate elements into an array

//My example is this is useable for fill up an form

function combinestrings(...strings) {
  return strings.join(" ");
}

const fullname1 = combinestrings(
  "Mr.",
  "RJ Kyle G. Labrador",
  "Kyle Developer"
);

console.log(fullname1);

function openFridge(...foods) {
  console.log(...foods);
  console.log(foods);
}

const food1 = "egg";
const food2 = "greenpeas";
const food3 = "eggplant";

openFridge(food1, food2, food3);

//Random Password

function generatePasswords(
  length,
  includeLowercase,
  includeNumbers,
  includeSymbols,
  includeUppercase
) {
  const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
  const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numberChars = "0123456789";
  const symbolChars = "!@#$%^&*()_+=-";

  let allowedChars = "";
  let password = "";

  allowedChars += includeLowercase ? lowercaseChars : "";
  allowedChars += includeUppercase ? uppercaseChars : "";
  allowedChars += includeNumbers ? numberChars : "";
  allowedChars += includeSymbols ? symbolChars : "";

  if (length <= 0) {
    return `(password length must be at least 1)`;
  }
  if (allowedChars.length === 0) {
    return `(At least 1 set of character needs to be selected)`;
  }

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allowedChars.length);

    password += allowedChars[randomIndex];
  }

  return password;
}

const passwordlenth = 12;
const includeLowercase = true;
const includeUppercase = true;
const includeNumbers = true;
const includeSymbols = true;

const password = generatePasswords(
  passwordlenth,
  includeLowercase,
  includeNumbers,
  includeSymbols,
  includeUppercase
);
console.log(`Generated Password: ${password}`);

//Callback = a function that is passed as an argument to another function.

//Used to handled asynchronous operations:
// 1. Reading a file
// 2. Network requests
// 3. Network requests
// 4. Interacting with databases

hello();
helloToo();

function hello() {
  console.log("Fuck you!");
}
function helloToo() {
  console.log("Fuck you too!");
}

sum(displayConsole, 1, 2);
sum(displayPage, 1, 2);

function sum(callback, x, y) {
  let result = x + y;
  callback(result);
}

function displayConsole(result) {
  console.log(result);
}

function displayPage(result) {
  document.getElementById("myh3").textContent = result;
}

//forEah() = method used to iterate over the elements of an array a specified function (callback) to each element,
// array. forEach(callback)
//element, index, array are provided

let numbers = [1, 2, 3, 4, 5];

numbers.forEach(display);
numbers.forEach(double);
numbers.forEach(triple);
numbers.forEach(square);
numbers.forEach(cube);

function display(element) {
  console.log(element);
}

function double(element, index, array) {
  array[index] = element * 2;
}

function triple(element, index, array) {
  array[index] = element * 3;
}

function square(element, index, array) {
  array[index] = Math.pow(element, 2);
}

function cube(element, index, array) {
  array[index] = Math.pow(element, 3);
}

//Uppercase and LowerCase example

let fruits = ["apple", "mango", "banana", "orange"];

let fruits1 = ["APPLE", "MANGO", "BANANA", "ORANGE"];

fruits.forEach(capitalize);
fruits.forEach(fruits2);

fruits.forEach(uppercase);
fruits.forEach(fruits2);

fruits1.forEach(lowercase);
fruits1.forEach(fruits2);

function uppercase(element, index, array) {
  array[index] = element.toUpperCase();
}

function lowercase(element, index, array) {
  array[index] = element.toLowerCase();
}

function fruits2(element) {
  console.log(element);
}
//Capitalize the 1st letter of the words
function capitalize(element, index, array) {
  array[index] = element.charAt(0).toUpperCase() + element.slice(1);
}

// Map() = accepts a callback and applies that function to each element of an array, then return a new array
const number1 = [1, 2, 3, 4, 5];
const squares = number1.map(square);
const cubes = number1.map(cube);

console.log(number1);
console.log(squares);
console.log(cubes);

function square(element) {
  return Math.pow(element, 2);
}
function cube(element) {
  return Math.pow(element, 3);
}

//Another example

const student = ["Joshua", "Khert Neil", "Angel Mae", " Rhea Mae"];
const studentsUpper = student.map(upperCase);
const studentsLower = student.map(lowerCase);

console.log(studentsUpper);
console.log(studentsLower);
console.log(student);
// console.log(studentsUppers);
// console.log(student);

function upperCase(element) {
  return element.toUpperCase();
}

function lowerCase(element) {
  return element.toLowerCase();
}

//Another Example

const dates = ["2024-1-10", "2025-2-25", "2001-10-28"];
const formattedDates = dates.map(formatDates);

console.log(formattedDates);

function formatDates(element) {
  const parts = element.split("-"); //split is replace the dash - into forward slash /.
  return `${parts[1]}/${parts[2]}/${parts[0]}`;
}

//filter() = creates a new aray by filtering out elements

let nmbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenNums = nmbers.filter(even);
let oddNums = nmbers.filter(odd);

console.log(evenNums);
console.log(oddNums);

function even(element) {
  return element % 2 === 0;
}

function odd(element) {
  return element % 2 !== 0;
}

//Another example

const ags = [16, 17, 18, 19, 20, 31, 15];
const adults = ags.filter(isAdult);

const children = ags.filter(isChild);

console.log(adults);
console.log(children);

function isAdult(element) {
  return element >= 18;
}
function isChild(element) {
  return element < 18;
}

//Another example, numbers of letter in a words

const words = [
  "cat",
  "apple",
  "mango",
  "RJ Kyle",
  "Hi",
  "Beautiful",
  "Gorgeus",
  "Coconut",
  "Life",
  "Angel",
  "John",
];

const shortword = words.filter(shortwords);
const words4 = words.filter(letter4);
const words5 = words.filter(letter5);
const words6 = words.filter(letter6);

console.log(`Shortwords=${shortword}`);
console.log(`letter5=${words5}`);
console.log(`letter6=${words6}`);
console.log(`letter4=${words4}`);

function shortwords(element) {
  return element.length <= 2;
}
function letter5(element) {
  return element.length <= 5; //Lower that 5 letters
}
function letter6(element) {
  return element.length > 6; //Higher than 6 letters
}
function letter4(element) {
  return element.length > 4;
}

//reduce() = reduce the elements of an array to a single value

const prices = [5, 30, 10, 25, 15, 20];

const total = prices.reduce(sum);

console.log(`§${total.toFixed(2)}`);

function sum(accumulator, element) {
  //accumulator is 0, element is 5. So 0 + 5 = 5, now the accumulator is 5, next is accumulator is 5 so the element will be 30, so 5 + 30.
  return accumulator + element;
}

// another example

const grades = [75, 80, 95, 60, 50, 85];

const maximum = grades.reduce(getMax);
const minimum = grades.reduce(getMin);

console.log(maximum);
console.log(minimum);

function getMax(rj, kyle) {
  return Math.max(rj, kyle);
}
function getMin(rj, kyle) {
  return Math.min(rj, kyle);
}

// Topic: Function

//Fucnction Declaration = Define a reusable block of code that performs a specific task

function hello() {
  console.log("Hello");
}

//Function Expressions = A way to define function as values or variables

const hellos = function () {
  console.log("Hello");
};

//another example
setTimeout(function () {
  console.log("Fuck You");
}, 3000); //3000 is miliseconds = 3seconds

//Arra example
const numberS = [1, 2, 3, 4, 5];
const squareS = numberS.map(function (element) {
  return Math.pow(element, 3);
});

console.log(squareS);

// Topic Arrow Function
//arrow function = a concise way to write function expressions good for simple functions that you use only once (parameters) => some code

const fuck = (name) => console.log(`Hello ${name}`);

fuck("Kyle");

const fucks = (name, age) => {
  console.log(`Hello ${name}`);
  console.log(`You are ${age} years old og age!`);
};
fucks("Kyle", 22);

setTimeout(() => console.log("Fuck You too!"), 4000);

// Topic Object
//object = A collection of related properties and/or methods. Can represent real world  objects (people, products, place),

// object = {key:value, function()}

const person = {
  fname: "RJ Kyle",
  lname: "Labrador",
  age: 22,
  isEmployed: true,
  sayHello: function () {
    console.log("Hi! I'm Kyle");
  },
  hubby: () => console.log("Coding"),
};

console.log(person.fname);
console.log(person.lnamename);
console.log(person.age);
console.log(person.isEmployed);
person.sayHello();
person.hubby();

//Topic = this
//     reference to the object where THIS is used (the object depends on the immediate context)
// person.name = this.name

const person1 = {
  name: "RJ Kyle",
  lastname: "Labrador",
  // greet: () => console.log(`Hello I'm ${this.lastname}`),
  greet: function () {
    console.log(`Hello I'm ${this.name} ${this.lastname}`);
  },
};

person1.greet();

//Topic => contructor =special method for defining he properties and methods of objects

function car(make, model, year, color) {
  (this.make = make),
    (this.model = model),
    (this.year = year),
    (this.color = color),
    (this.drive = () => console.log(`You drivee the ${model}`));
}

const carl = new car("Ford", "Mustang", 2024, "red");

console.log(carl.make);
console.log(carl.model);
console.log(carl.year);
console.log(carl.color);
carl.drive();

//Topic => class = (ES^ feature) provides a more structured and clearer way to work with objects to traditional constructor functions ex. static keyboard, encapsulation and inheritance

class Products {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
  displayProduct() {
    console.log(`Product: ${this.name}`);
    console.log(`Price: ₱${this.price.toFixed(2)}`);
  }
  calculateTotal(salesTax) {
    return this.price + this.price * salesTax;
  }
}
const salesTax = 0.05;

const products1 = new Products("Shirt", 19.99);

products1.displayProduct();

const totals = products1.calculateTotal(salesTax);

console.log(`Total price (with tax): ₱${total.toFixed(2)}`);

// static = keyword that defines properties or method that belong to a class itelf rather than the objects create from that class (class owns anything static, not the objects)

//Static
class RJKyle {
  static PI = 3.14159;
}

// compare with this way so the best way is static
// const RJKyle = new RJKyle();
// console.log(RJKyle.PI);

console.log(RJKyle.PI);

//Another example

class User {
  static userCount = 0;

  constructor(username) {
    this.username = username;
    User.userCount++;
  }
}

const user1 = new User("RJ Kyle");
const user2 = new User("Javher");

console.log(user1.username);
console.log(user2.username);

console.log(`The user count is: ${User.userCount}`);

//Topic => inheritance = allows a new class to inhert and methods from an existing class (parent -> child) helps with code reusability.

class Animal {
  alive = true;

  eat() {
    console.log(`This ${this.name} is eating`);
  }
  sleep() {
    console.log(`This ${this.name} is sleeping`);
  }
}

class Rabbit extends Animal {
  name = "Rabbit";
}

class Fish extends Animal {
  name = "Fish";
}

class Hawk extends Animal {
  name = "Hawk";
}

const rabbit = new Rabbit();
const fish = new Fish();
const hawk = new Hawk();

console.log(rabbit.alive);
hawk.eat();

//Topic => super = keyword is used in classes to call the constructot or access the properties and methods of a parent (superclass)
//this = this object
// super = the parent

class Animal1 {
  constructor() {
    this.name = name;
    this.age = age;
  }
  move(speed) {
    console.log(`The ${this.name} moves at the speed of ${speed} kph`);
  }
}
class Rabbit1 extends Animal1 {
  constructor(name, age, runspeed) {
    super(name, age);
    this.name = name;
    this.age = age;
    this.runspeed = runspeed;
  }
  run() {
    console.log(`This ${this.name} can run`);
    super.move(this.runspeed);
  }
}

class Fish1 extends Animal1 {
  constructor(name, age, swimspeed) {
    super(name, age);
    this.name = name;
    this.age = age;
    this.swimspeed = swimspeed;
  }
  swim() {
    console.log(`This ${this.name} can swim`);
  }
}

class Hawk1 extends Animal1 {
  constructor(name, age, flyspeed) {
    super(name, age);
    this.name = name;
    this.age = age;
    this.flyspeed = flyspeed;
  }
  fly() {
    console.log(`This ${this.name} can fly`);
  }
}

const rabbits = new Rabbit1("Rabbits", 1, 25);
const fishes = new Fish1("Fishes", 1, 20);
const hawkes = new Hawk1("Hawkes", 1, 50);

console.log(rabbits.name);
console.log(rabbits.age);
console.log(rabbits.runspeed);

hawkes.fly();
rabbits.run();

//Topic getter, setter
// getter => special method that makes a property readable
// setter => special method that makes a  property writeable

//validate and modify a value when reading/writing a property

class Rectangle {
  constructor(width, heigh) {
    this.width = width;
    this.heigh = heigh;
  }

  set width(newwidth) {
    if (newwidth > 0) {
      this._width = newwidth;
    } else {
      console.log("Error");
    }
  }
  set heigh(newheigh) {
    if (newheigh > 0) {
      this._heigh = newheigh;
    } else {
      console.log("Error");
    }
  }
  get width() {
    return this._width;
  }

  get heigh() {
    return this._heigh;
  }
}

const rectangle = new Rectangle(5, 4);

console.log(rectangle.width);
console.log(rectangle.heigh);

//Topic synchronous and asynchronous

//synchronous

console.log("RJ Kyle");
console.log("Gepolongca");
console.log("Labrador");

//asynchronous
FirstName();

function FirstName(callback) {
  //fName is callback
  setTimeout(() => {
    console.log("RJ Kyle");
  }, 3000);
}

//Topic error

//Use this to handle the error and reach the end of th code.
//try,catch and finally

//console.log(x);//this is an error already, which is the x.

//console.log("You reach the end of the code!")//This the end code to reach it.

//To reach the end code, use this to reach the end.

try {
  console.log(x);
} catch (error) {
  console.error(error);
} finally {
  console.log("This always executes!");
}

console.log("You reach the end of the code!");

//Topic Callback Hell => Situation in JavaScript where callbacks are nested within other callbacks to the degree where the code is difficult to read. Old pattern to handle asynchronous functions. Use Promises + async/await to avoid callback hell

function task1(callback){
  setTimeout(() => {
    console.log("Task 1 Complete");
    callback();
  }, 2000);
}
function task2(callback){
  setTimeout(() => {
    console.log("Task 2 Complete");
callback();
  }, 1000);
}
function task3(callback){
  setTimeout(() => {
    console.log("Task 3 Complete");
callback();
  }, 3000);
}
function task4(callback){
 setTimeout(() => {
    console.log("Task 4 Complete");
    callback();
  }, 1500);
}

task1(() => {
  task2(() =>{
    task3(() =>{
      task4(() => console.log("All Task Complete!"));
    })
  });
})

//Topic Promise
//Formula = new Promises((resolve, reject) => {asynchronous code})

function walkDog(){
  

  return new Promise ((resolve, reject) => {
setTimeout(() => {

  const dogwalked = true;

  if(dogwalked){
  resolve("You Walk The Dog");
  }
  else{
      reject("You didn't walk the dog");
  }
}, 1000);
  })

}
function cleanKitchen(){
   return new Promise ((resolve, reject) => {
  setTimeout(()=>{
  const cleanKitchen = true;

    if(cleanKitchen){
   resolve("You clean the Kitchen");
  }
  else{
    reject("You didn't clean the kitchen");
  }
  }, 1500);
})
}
function takeoutTrash(){
   return new Promise ((resolve, reject) => {
  setTimeout(()=>{

     const trash = false;

    if(trash){
   resolve("You take out the trash");
    }
    else{
    reject("You didn't even take out the trash!");
    }
  }, 500);
})
}

walkDog()
  .then((value) => {
    console.log(value);
    return cleanKitchen();
  })
  .then((value) => {
    console.log(value);
    return takeoutTrash();
  })
  .then((value) => {
    console.log(value);
    console.log("You Finished all the fuck task!") 
  })
  .catch(error => console.error(error));

  //Topic Async/Await
  //Async = makes a function returna promise
  //Await= makes  an async function wait for a promise

  function walkDog() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const dogwalked = true;

        if (dogwalked) {
          resolve("You Walk The Dog");
        } else {
          reject("You didn't walk the dog");
        }
      }, 1000);
    });
  }
  function cleanKitchen() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const cleanKitchens = true;

        if (cleanKitchens) {
          resolve("You clean the Kitchen");
        } else {
          reject("You didn't clean the kitchen");
        }
      }, 1500);
    });
  }
  function takeoutTrash() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const trash = false;

        if (trash) {
          resolve("You take out the trash");
        } else {
          reject("You didn't even take out the trash!");
        }
      }, 500);
    });
  }

  async function doChores(){

    try{
   
     const walkDogResult = await walkDog();
     console.log(walkDogResult);

     const cleanKitcheN = await cleanKitchen();
     console.log(cleanKitcheN);

     const takeTrash =await takeoutTrash();
     console.log(takeTrash);
 
     console.log("Kapoy");
       
    }catch(error){
      console.error(error);
    }
  }

doChores();