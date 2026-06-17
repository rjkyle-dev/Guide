<?php

session_start();
include("connect.php");
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dashboard</title>
</head>
<body>
    
     <div style="text-align:center; padding:10px;">
      <h1 style="font-weight: bold;">
        Fuck You!
        <?php
         
         if(isset($_SESSION['email'])){
          $email = $_SESSION['email'];
          $query = mysqli_query($conn, "SELECT users. * FROM `users` WHERE users.email = '$email'");

          while($row = mysqli_fetch_array($query)){
                echo $row ['firstname']. ' ' .$row ['lastname'];

          }
         }
        
     
        ?>
      </h1>

      <a href="logout.php" style="font-size: 5em;">Logout</a>
     </div>
  
</body>
</html>