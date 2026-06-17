const slideS = document.querySelectorAll(".slides img");
let slideIndex = 0;
let intervalId = null;

// initializeSlider();
document.addEventListener("DOMContentLoaded", initializeSlider);

function initializeSlider(){

  if(slideS.length > 0){
slideS[slideIndex].classList.add("displaSlides");
   intervalId = setInterval(nextSlide, 5000);

  }     
}
function showSlide(index){

  if(index >= slideS.length ){
    slideIndex = 0;
  }
  else if(index < 0){
      slideIndex = slideS.length -1;
  }

  slideS.forEach(slide =>{
    slide.classList.remove("displaySlides");
  });
  slideS[slideIndex].classList.add("displaySlides"); 
}
function prevSlide(){
   clearInterval(intervalId);
  slideIndex--;
   showSlide(slideIndex);
}
function nextSlide(){
  slideIndex++;
  showSlide(slideIndex);
}