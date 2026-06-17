<?php 
  

  require 'config_session.php';
  // require 'signup_view.php';
  require 'login_view.php';





?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Login</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
 

     <?php 
        if(isset($_SESSION["user_id"])){
      header("Location: home.php?login=success");
        }
      //   else{
      // header("Location: login.php");

      //   }
    ?>
    <form action="login_inc.php" method="post">
       <label for="username">Username</label><br>
       <input type="text" name="username" id="username"><br>
       <label for="password">Password</label><br>
       <input type="password" name="password" id="password"><br>
       <button>Login</button>

    <?php 
      check_login_errors();
    
    ?>
</body>
</html>