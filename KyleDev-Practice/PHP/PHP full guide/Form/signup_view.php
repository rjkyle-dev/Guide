<?php 

 declare(strict_types = 1);

 function signup_inputs(){

        if(isset($_SESSION["signup_data"]["username"]) && !isset($_SESSION["errors_signup"]["username_taken"])){
            echo '<label for="username">Username</label><br>
            <input type="text" name="username" id="username" value ="'.$_SESSION["signup_data"]["username"].'" placeholder="Username"><br>'; 
        }
        else{
          echo '<label for="username">Username</label><br>
          <input type="text" name="username" id="username" placeholder="Username"><br>';
        }
          echo '<label for="password">Password</label><br>
        <input type="password" name="password" id="password" placeholder="Password"><br>';
        

         if(isset($_SESSION["signup_data"]["email"]) && !isset($_SESSION["errors_signup"]["email_used"]) && !isset($_SESSION["errors_signup"]["email_used"]) && !isset($_SESSION["errors_signup"]["invalid_email"])){
                  
          echo '<label for="email">Email</label><br>
            <input type="email" name="email" id="email" placeholder="Email" value ="'.$_SESSION["signup_data"]["email"].'" ><br>';
        }
        else{
          echo '<label for="email">Email</label><br>
          <input type="email" name="email" id="email" placeholder="Email"><br>';
        }
        }



function check_signup_errors(){
     if(isset($_SESSION['errors_signup'])){
           $errors = $_SESSION['errors_signup'];

          echo "<br>";
          foreach($errors as $error){
                            echo '<p class="for-error">' .$error. '</p>';
          }

           unset($_SESSION['errors_signup']);
     }
     else if(isset($_GET["login"]) &&  $_GET["login"] === "success"){
       echo "<br>";
         
                            echo '<p class="for-success">Signup Success</p>';
     
}
}

