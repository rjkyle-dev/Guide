
const mybtn = document.getElementById("myButton");
const myimg = document.getElementById("myImg");

mybtn.addEventListener("click", event =>{
   
  if(myimg.style.display === "none"){
    myimg.style.display ="block";
    mybtn.textContent ="Hide";
  }
  else{
    myimg.style.display ="none";
    mybtn.textContent ="Show";
  }
});

//This is for preserve the space using visibility elements
const mybtN = document.getElementById("myButtoN");
const myimG = document.getElementById("myImG");

mybtN.addEventListener("click", event =>{
   
  if(myimG.style.visibility === "hidden"){
    myimG.style.visibility = "visible";
    mybtN.textContent ="Hide";
  }
  else{
    myimG.style.visibility = "hidden";
    mybtN.textContent ="Show";
  }
})
;