var age = 22;
let name = "RJ Kyle";
const lastname = "Labrador";

console.log("Age:", age);
console.log("Name:", name);
console.log("Lastname:", lastname);

// The allowed
age = 25;
name = "KyleDev";
// lastname = "Web Developer"; =>this is a const which is cannot be change.

console.log("Changes");
console.log("Age:", age);
console.log("Name:", name);
// console.log("Lastname:",lastname); => this is a const



// get the "this"
const data = {
  name: "RJ Kyle",
  hello: function () {
    console.log("Hello", this.name);
  },
};

data.hello();

// cannot get the "this"
const data1 = {
  name: "RJ Kyle",
  hello: () => {
    console.log("Hello", this.name);
  },
};

data1.hello();


// 3 ways to declare function
// no.1
function fname() {
  console.log("Name: RJ Kyle");
}
fname();
// no.2
const mname = function () {
  console.log("Middle: Gepolongca")
}
mname();
// no.3 
const sname = () => {
  console.log("Lastname: Labrador")
}
sname();

// Arrays

const fruits = ["Apple", "Banana", "Orange"];
console.log(fruits[1]);

const person = {
  Fname: "RJ Kyle",
  Age: 22,
  Address: {
    city: "Panabo City",
    country: "Philippines",
  },
  Skills: ["Dili Chixboy", "Loyal"],
};

console.log(person.Fname.Age);
console.log(person.Fname);
console.log(person.Skills[1]);
console.log(person.Address.city);
console.log(fruits[0]);

// Conditional Statement
const edad =26;

if(edad == 26){
  console.log("if:Approved");
}else{
  console.log("Denied");
}

switch(edad) {
 
  case 26:
    console.log("Approved");
    break;
  case 30:
    console.log("Guwang");
    break;
    default:
      console.log("Bugo");
      break;
}

// Loop

for (let i = 2; i < 10; i++){
 console.log("Run:",i);
}

const animals = ["cat", "dog", "bird"];

for (let i in animals) {
  console.log("Animals", animals[i]);
}

for(const animal of animals) {
console.log("animal1 ", animal);
}

// template literals
for(const animal of animals) {
  console.log(`animal ${animal} something`);
  }

  // Fetch, call API
  
