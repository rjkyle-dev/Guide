<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Validate</title>
</head>
<body>
        <form action="index.php" method="post">
          Uername <br>
          <input type="text" name="username" id=""><br>
          Age<br>
          <input type="text" name="age" id=""><br>
          Email<br>
          <input type="email" name="email" id=""><br>
          <input type="submit" name="login" value="login" id=""><br>
        </form>
</body>
</html>
<?php
     if(isset($_POST["login"])){
      // 1st example
                  $usernamE = filter_input(INPUT_POST,"username",
                FILTER_SANITIZE_SPECIAL_CHARS);

                  $age = filter_input(INPUT_POST,"age",
                FILTER_SANITIZE_NUMBER_INT);
                  $age = filter_input(INPUT_POST,"age",
                FILTER_VALIDATE_INT);

                  $emaiL = filter_input(INPUT_POST,"email",
                FILTER_SANITIZE_EMAIL);
                  $emaiL = filter_input(INPUT_POST,"email",
                FILTER_VALIDATE_EMAIL);

                if(empty($emaiL)){
                     echo "That email wasn't valid";
                }
                else
                {
                  echo "YOur email is: {$emaiL}";
                }


                  
                  //$usernamE = $_POST["username"];//if you this, it easy to inject

                  // echo  "Hello {$usernamE}";
                  // echo  "Your are {$age}";
                  // echo  "Your email {$emaiL}";

    
     }


?>