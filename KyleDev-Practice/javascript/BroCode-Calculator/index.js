const displayText =document.getElementById("display");
const deleteBtn = document.getElementById("deleteBtn");

deleteBtn.addEventListener("click", function(){
      let currentValue = displayText.value;

  if (currentValue.length > 0) {
    displayText.value = currentValue.slice(0, -1);
  }
});

function appendToDisplay(input){
     displayText.value += input;

}
function clearDisplay(){
      displayText.value = "";
}
function calculated (){
  try{
   displayText.value = eval(displayText.value);
}catch(error){
  displayText.value = "What If?";
}
}

// if(displayText == empty()){
//   alert('You must input first');
// }

