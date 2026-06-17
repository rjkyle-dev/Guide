// DOM = DOCUMENT OBJECT MODEL
// Object{} that represents the page you see in the web browser and provides you with an API to interact with it.
// Web Browser constructs the DOM when it loads an HTML documents, and structures all the element in a tree-like representation.
// JavaScript can access the DOM to dynamically change to content, structure, and style of a web page.

const myHeading = document.getElementById("my-heading");

myHeading.style.backgroundColor = "Yellow";
myHeading.style.textAlign = "center";

const fruit = document.getElementsByClassName("fruits");

fruit[1].style.backgroundColor ="red";
fruit[2].style.backgroundColor ="pink";
fruit[0].style.backgroundColor ="orange";
fruit[3].style.backgroundColor ="gray";


const pruts = document.getElementsByClassName("prutas");
for(let fruitss of pruts){
   fruitss.style.backgroundColor = "violet";
}

const h4Elements = document.getElementsByTagName("h4");


h4Elements[1].style.backgroundColor= "pink";


//  const liElements = document.getElementsByTagName("li");
//  Array.from(liElements).forEach(liElements => {
//    liElements.style.backgroundColor = "red";
//  });


//queryselector

const element = document.querySelector(".query");

element.style.backgroundColor = "yellow";

//queryselectorAll

// let queryselectAlls;

// const queryselectAlls = document.querySelector("queryAll");

queryselectAlls = document.querySelectorAll("li");


// queryselectAlls[5].style.backgroundColor = "orange";

queryselectAlls[0].style.backgroundColor = "black";
// queryselect[0].style.backgroundColor = "pink";
