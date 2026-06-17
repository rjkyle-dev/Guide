<?php 

  require 'config_session.php';
  // require 'signup_view.php';
  require 'login_view.php';
 if(!isset($_SESSION["user_id"])){
      header("Location: login.php");
     }
    




?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Home|Page</title>
</head>
<body>
   <h3>
  <form action="logout_inc.php" method="post">
       <button>Logout</button>
    </form>
  <?php 
       output_username();
  ?>
 </h3>
</body>
</html>