//ClassList = Element property in Javascript used to interact with an element's list of classes (CSS classes) Allows you to make reusabke classes for many elements across your webpage.

//add()
//remove()
//toggle(Remove if present, Add if not)
//replace(oldClass, newClass)
//contains()

//Add & Remove
const mybtn = document.getElementById("myButton");
mybtn.classList.add("enabled");
// mybtn.classList.remove("enabled");

//Hover
const mybtn1 = document.getElementById("myButton1");

mybtn1.addEventListener("mouseover", (event) => {
  event.target.classList.add("hover");
});
mybtn1.addEventListener("mouseout", (event) => {
  event.target.classList.remove("hover");
});

//Toggle
const mybtn2 = document.getElementById("myButton2");

mybtn2.addEventListener("mouseover", (event) => {
  event.target.classList.toggle("hover");
});
mybtn2.addEventListener("mouseout", (event) => {
  event.target.classList.toggle("hover");
});

//Replace
const mybtn3 = document.getElementById("myButton3");

mybtn3.classList.add("enabled");

mybtn3.addEventListener("click", (event) => {
  event.target.classList.replace("enabled", "disable");
});

//Contains

const mybtn4 = document.getElementById("myButton4");

mybtn4.classList.add("enabled");

mybtn4.addEventListener("click", (event) => {
  if (event.target.classList.contains("disable")) {
    event.target.textContent += "😣";
  } else {
    event.target.classList.replace("enabled", "disable");
  }

  // event.target.classList.replace("enabled", "disable");
});
