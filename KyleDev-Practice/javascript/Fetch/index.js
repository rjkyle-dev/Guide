//Fetch = Function used for making HTTP requests to fetch resources. (JSON style data, images, files). Simplifies asynchronous data fetching in JavaScript and used for interacting with APIs to retrieve and send data asynchronous over the web.
// fetch(url, {options})
 
//1st example to see the data of the resource

fetch("url")//Empty url it's because I didn't had url, i'm offline practice
.then(response => response.json())
.then(data => console.log(data))//to see the data instantly, try this data.id, data.weight.
.catch(error => console.error(error));

// 2nd way
fetch("url")
.then(response => {

  if(!response.ok){
      throw new Error("Could not fetch resource");
  }
  return response.json();
})
.then(data => console.log(data))
.catch(error => console.error(error));

// 3rd way

fetchData();

async function fetchData(){

  try{
    const response= await fetch("url");

    if(!response.ok){
      throw new Error("Could not fetch resource");
    }

    const data = await response.json();
    console.log(data);
  }
  catch(error){
        console.error(error)
    
  }
}

//This example is using a HTML
async function fetchData(){

  try{

    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
    const response= await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

    if(!response.ok){
      throw new Error("Could not fetch resource");
    }

    const data = await response.json();
    const pokemonSprite = data.sprites.front_default;
    const imgELement = document.getElementById("pokemonSprite"); 

    imgELement.src = pokemonSprite;
    imgELement.style.display = "block";
  }
  catch(error){
        console.error(error)
    
  }
}

