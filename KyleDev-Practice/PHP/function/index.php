<!-- function = write some code once, reuse when you need it type () after function name to invoke ex. add() subtract() multiply() divide() -->

<?php
//1st example
       function kyle($firstname, $age, $dream){
         echo "Your name is: {$firstname} <br>";
         echo "Your age is: {$age} <br>";
         echo "My dream is: {$dream} <br>";
       }

       kyle("RJ Kyle",22,"Programmer");

       //2nd example
       function is_even($number){
          $result  = $number % 5;
          return $result;
       }
       echo is_even(20);
?>