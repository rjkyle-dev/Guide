// DOM = DOCUMENT OBJECT MODEL
// Object{} that represents the page you see in the web browser and provides you with an API to interact with it.
// Web Browser constructs the DOM when it loads an HTML documents, and structures all the element in a tree-like representation.
// JavaScript can access the DOM to dynamically change to content, structure, and style of a web page.

const username = "";
const msg = document.getElementById("name");

msg.textContent += username === "" ? ' Guest' : username;

document.body.style.backgroundColor = "gray";
