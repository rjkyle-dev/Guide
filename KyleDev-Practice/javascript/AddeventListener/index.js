
//1st Way Example
const MyBox = document.getElementById("myBox");

  function changecolor(event){
    event.target.style.backgroundColor = "tomato";
    event.target.textContent = "Yameti 😊";
  }

MyBox.addEventListener("click", changecolor);

//2nd Way Example
const MyBox1 = document.getElementById("myBox1");

MyBox1.addEventListener("click", function(event){
  event.target.style.backgroundColor = "red";
  event.target.textContent = "LoveYou 😍";
})
//3rd Way in arrow function
const MyBox2 = document.getElementById("myBox2");

MyBox2.addEventListener("click", event => {
  event.target.style.backgroundColor = "violet";
  event.target.textContent = "Miss You 😢";
})

//MouseOver
const mousE = document.getElementById("mouse");

mousE.addEventListener("mouseover", event => {
  event.target.style.backgroundColor = "Gray";
  event.target.textContent = "Don't touch my berdie 😛";
});
mousE.addEventListener("mouseout", event => {
  event.target.style.backgroundColor = "Gray";
  event.target.textContent = "I Like It 😚";
});

//MouseBtn
const mousEbtn = document.getElementById("mouseBtn");
//Button
const mybutton = document.getElementById("myButton");

mybutton.addEventListener("click", event => {
  mousEbtn.style.backgroundColor = "orange";
  mousEbtn.textContent = "Yummy 😛";
});

mybutton.addEventListener("mouseover", event => {
  mousEbtn.style.backgroundColor = "Gray";
  mousEbtn.textContent = "Don't touch my berdie 😛";
});
mybutton.addEventListener("mouseout", event => {
  mousEbtn.style.backgroundColor = "skyblue";
  mousEbtn.textContent = "I Like It 😚";
});

//EventListener => keydown and keyup
// document.addEventListener(event, callback);


const keybox = document.getElementById("keyBox");

document.addEventListener("keydown", event => {
  keybox.textContent = "😙";
  keybox.style.backgroundColor = "Gray";
});

document.addEventListener("keyup", event => {
  keybox.textContent = "😝";
  keybox.style.backgroundColor = "yellow";
});

//control with arrow button
const keYbox = document.getElementById("keYBox");

const moveAmount = 10;
let x = 0;
let y = 0;

document.addEventListener("keydown", (event) => {
  keYbox.textContent = "😙";
  keYbox.style.backgroundColor = "Gray";
});

document.addEventListener("keyup", (event) => {
  keYbox.textContent = "😝";
  keYbox.style.backgroundColor = "yellow";
});


document.addEventListener("keydown", event => {
  if(event.key.startsWith("Arrow")){


    switch(event.key){
      case "ArrowUp":
        y -=moveAmount;
        break;
      case "ArrowDown":
        y +=moveAmount;
        break;
      case "ArrowLeft":
        x -=moveAmount;
        break;
      case "ArrowRight":
        x +=moveAmount;
        break;
    }

     keYbox.style.top = `${y}px`;
     keYbox.style.left = `${x}px`;

  }
})
