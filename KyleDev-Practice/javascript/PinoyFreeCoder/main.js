//Varible


let Name = "RJ";
Name = "Kyle";
console.log(Name);

// Data Type
const name = "RJ Kyle"
const age = 22;

let fName = `Name is ${name} and my Age is ${age}`;
console.log(fName);
console.log(name.length); //get length
console.log(name.toUpperCase(name));

//Array
const Fruits = ["Grapes","Banana","Apple"]
console.log(Fruits)
console.log(Fruits[1])//get specific data

Fruits[3] = "Santol" //to insert data or
Fruits.push = "Rambutan" //to insert data
console.log(Fruits)

console.log(Array.isArray(Fruits)); //check if is an array
console.log(Fruits.indexOf("Grapes")); //check if is an array

Fruits.splice(0, 2) //0 ang target and 2 ang pila kabook target to tanggal
console.log(Fruits);
//check if is an array


// Advance Topic
//Object Literals

const tao = {
  fname: 'RJ Kyle',
  lname: 'labrador',
  age: '22',
  hobby: ["Coding", "Rubik's Cube"],
  proLanguage: {   //Gumawa ng object sa loob ng object
    backend: "PHP",
    framework: "Laravel", 
    goal: "Fullstack"
  }
};
console.log(tao);
console.log(tao.fname);
console.log(tao.fname, tao.lname);  

//Pwede ipasok sa array
console.log("Inside of array");
const Contacts = [
  {
    id: 1,
    fullname: "RJ Kyle G Labrador",
    isSaved: "Phone"
  },
  {
    id: 1,
    fullname: "Khert L. Pagatpat",
    isSaved: "GDrive"
  },
  {
    id: 1,
    fullname: "Joshua D. Naraga",
    isSaved: "Phone"
  },
  {
    id: 2,
    fullname: "John Lloyd Bayate",
    isSaved: "SD"
  }
];
console.log(Contacts);
// console.log(Contacts[1].fullname);

//Loop
console.log("for loop");

//for
  for(let i=0; i <= 10; i++){
      console.log(i);
  }
//while
console.log("while loop");
let i = 0;
while(i < 10){
         console.log(i);
i++;
        }

        //loop array objects
  for(let i = 0; i < Contacts.length; i++){
        console.log(Contacts[i]);
  }
  //optimize for loop
  for(let contact of Contacts){
    console.log(contact.fullname);
  }
  
  //forEach loop
  console.log("forEach")
  Contacts.forEach( function (contact){
    console.log(contact.fullname);
  });

  //map pero naka array and fullname ra ang kwaon
  console.log("map");

  const  ContactFullName = Contacts.map(function(contact){
    return contact.fullname;
  });
  console.log(ContactFullName);

  //Filter
console.log("Filter");
 const ContactPhone = Contacts.filter(function (contact) {
   return contact.isSaved == "Phone";
 });
 console.log(ContactPhone);

 //Connecting Functions
 //First geh filter niya ang naka save sa Phone and map ang fullname those naka save sa phone
console.log("Connecting Functions");
 const ContactsPhone = Contacts.filter(function (contact) {
   return contact.isSaved == "Phone";
 }).map(function(contact){
  return contact.fullname;
 })
 console.log(ContactsPhone);

 //Topic JSON
 //JSON to communicate in API
 console.log("JSON")
 const ContactsJSON = JSON.stringify(Contacts);
 console.log(ContactsJSON);

 //Conditionals
 console.log("Conditionals");

 const password = 10282001;
 const c_password = 10282001;
 if(password === c_password){
     console.log("Match")
 }else{
  console.log("Not Match");
 }
 
 //Functoins Types
 console.log("Function Type")
let x = 4;
let y = 10;

//1st
 function add(x,y){
  return x + y;
 }
 console.log(add(x,y));

//2nd
 const mul = (x,y) =>  {
  return x * y;
 }
 console.log(mul(x,y));

 //3rd
 const sub = (x,y) => x - y;
 console.log(sub(x,y));

 //OOP
//Contructor Function
console.log("Contructor Function");
function DabarGods(f_Name, l_Name, course, status) {
  this.f_Name = f_Name;
  this.l_Name = l_Name;
  this.course = course;
  this.status = status;
 
  this.getDabarGods = () => {
    return `${this.f_Name} ${this.l_Name}`;
  };
}
 const fullName = new DabarGods(
   "Joshua",
   "Naraga",
   "Sea-Man",
   "Engaged"
 );

console.log(fullName.getDabarGods());
console.log(fullName);


 //class function
console.log("Class Function");

 class PC {
  constructor (Monitor, Mouse, Keyboard){
    this.Monitor = Monitor;
    this.Mouse = Mouse;
    this.Keyboard = Keyboard;
 }
    getPC(){
      return `${this.Monitor} ${this.Mouse} `;
    }
 }
 //intantiate object
 const Computer = new PC("Curve Monitor", "Wireless Mouse", "Led Light Wireless Keyboard");

 console.log(Computer.getPC());
 console.log(Computer);
 //Recommend is Class is the best to use instead of function

// DOM-Document Object Model  selection
 console.log(window);
 document.addEventListener("DOMContentLoaded", function () {
   console.log("DOM fully loaded and parsed");
   // Your code here, to manipulate the DOM
 });


