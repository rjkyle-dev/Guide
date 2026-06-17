//NodeList = Static collection of HTML elements by (id, class, element)
//Can be created by using querySelectorAll()
//Similar to an array, but ni (map, filter, reduce)
//Nodelist won't update to automatically reflect changes

let buttons = document.querySelectorAll(".myButton");

// Add HTML/CSS Properties

buttons.forEach(button =>{
  button.style.backgroundColor = "Gray";
  button.textContent += "🤩";
})

//Click event listener

buttons.forEach(button =>{
  button.addEventListener("click", event =>{
    event.target.style.backgroundColor = "tomato";
    
  })
})

//MouseOver + MouseOut event listner

buttons.forEach(button =>{
  button.addEventListener("mouseover", event =>{
    event.target.style.backgroundColor = "hsl(285, 100%, 60%)";
    event.target.textContent= "Fuck You";

  })
})
buttons.forEach(button =>{
  button.addEventListener("mouseout", event =>{
    event.target.style.backgroundColor = "hsl(100, 100%, 60%)";
    event.target.textContent = "😘";

  })
})

//Add Element
const newBtn = document.createElement("button"); //Step 1
newBtn.textContent = "Button 5";//Step 2
newBtn.classList = "myButton";
document.body.appendChild(newBtn);//Step 3

buttons = document.querySelectorAll(".myButton"); //To add and added in the nodeList
console.log(buttons);

//Remove Element
buttons.forEach(button =>{
  button.addEventListener("click", event=>{
    event.target.remove();
    buttons = document.querySelectorAll(".myButton"); //To instantly in the NodeList
    console.log(buttons);
  })
})