<?php
       setcookie("fav_food", "veggies", time() + 5 * 2, "/");
       setcookie("hubby", "pizza", time() + (10 * 2), "/");

     $interval = 5 * 2;

       if(isset($_COOKIE["fav_food"])){
             echo "Buy Some {$_COOKIE["fav_food"]}";

            //  $time = time() + $interval;
            //  header("Location:signup.php");

       }
      //  header("Location:login.php");
       else{
        echo "I don't know your favorite food";
      //   $time = time() + $interval;
      //        header("Location:login.php");
       }


?>