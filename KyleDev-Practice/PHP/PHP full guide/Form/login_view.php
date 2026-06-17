<?php 

   declare(strict_types=1);

   function output_username(){
     if(isset($_SESSION["user_id"])){
         echo "You are logged in as ". $_SESSION["user_username"] . $_SESSION['user_id'];
    }
    else{
         echo "You are not logged in";
    }
   }

   function check_login_errors(){
    if(isset($_SESSION["errors_login"])){
         $errors = $_SESSION["errors_login"];

         foreach($errors as $error){
          echo '<p class="for-error">'. $error .'</p>';
         }

         unset($_SESSION["errors_login"]);
    }
    else if(isset($_GET["home"]) && $_GET["home"] === "success"){

    }
   }


?>