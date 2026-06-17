<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>RAdioBTN</title>
</head>
<body>
     <form action="index.php" method="post">
      <input type="radio" name="creditCard" value="Visa" id="">Visa<br>
      <input type="radio" name="creditCard" value="Mastered" id="">Mastered<br>
      <input type="radio" name="creditCard" value="American Express" id="">American Express<br>
      <input type="submit" name="confirm" value="Confirm" id=""><br>

     </form>
</body>
</html>
<?php

//Conditional Statement Example
        if(isset($_POST["confirm"])){
            
             $credit_Card = null;

            if(isset($_POST["creditCard"])){
                       $credit_Card = $_POST["creditCard"];
           
            }

            if($credit_Card == "Visa"){
                echo "You selected visa";
            }
            else if($credit_Card == "Mastered"){
                echo "You selected mastered";
                
            }
                        else if($credit_Card == "American Express"){
                echo "You selected American Express";
                
            }
            else{
              echo "Please Select Credit Card";
            }
        }

        //Switch Example
      $credit_Card = null;
        switch($credit_Card){
              case "Visa":
                echo "You selected visa";
                break;
              case "Mastered":
                echo "You selected Mastered";
                break;
              case "American Express":
                echo "You selected American Express";
                break;

                default:
                echo "Please make a selection";
        }




?>