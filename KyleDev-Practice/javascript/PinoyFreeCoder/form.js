// DOM-Document Object Model  selection
//console.log(window);//Use to see all element and functions
// const form = document.getElementById("form");
// const formgroup = document.querySelectorAll("#form-group");

// DOM-Document Object Model  manipulation
// const btn = document.getElementById("btn");
// btn.style.background = "red";

// DOM-Document Object Model  Events
document.addEventListener("DOMContentLoaded", () => {
const form = document.querySelector("#form");
const logBtn = document.querySelector("#btn");
const username = document.querySelector("#email");
const password = document.querySelector("#password");
const msg = document.querySelector("#msg");

logBtn.addEventListener("click", function(e) {
        e.preventDefault();
        
        if(username.value.length === 0)
          {
            if (username.value < 6) {
              msg.innerHTML =
                "<h4 class='error'>Username must be 4 lenght</h4>";
              setTimeout(() => document.querySelector(".error").remove(), 3000);
            } 
             msg.innerHTML = "<h4 class='error'>Please Enter your username</h4>";
             setTimeout(() => document.querySelector(".error").remove(), 3000);
        }
       
        else if (password.value.length === 0)
          {
          msg.innerHTML = "<h4 class='error'>Please Enter your password</h4>";
          setTimeout(() => document.querySelector(".error").remove(), 3000);
        }
          else if (password.value < 8)
            {
          msg.innerHTML = "<h4 class='error'>Password must be 8 lenght</h4>";
          setTimeout(() => document.querySelector(".error").remove(), 3000);
        } 
        
})
}
);



