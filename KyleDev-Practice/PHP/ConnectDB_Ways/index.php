<?php
  
  $host = 'localhost';
  $user = 'root';
  $pass = '';
  $dbname = 'kyle_practice';

    $conn = mysqli_connect($host, $user, $pass, $dbname);

    $query = "SELECT * FROM users";
    // $sql = mysqli_query($conn, $query); //Another way
    $result = $conn->query($query); //Shortcut

    //while loop way
    // while ($row = $result->fetch_assoc()) {
    //   echo "Email: ".$row["email"]. "<br>";
    //   echo "Password: ".$row["password"];
    // }

    // for loop way
    for( $r = 1; $r <= mysqli_num_rows($result); $r++){
      $row = mysqli_fetch_array($result);
           
          echo "Email: ".$row["email"]. "<br>";
      echo "Password: ".$row["password"];


    }



?>


<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kyle Practice</title>
</head>
<body>
    
     <form action="" method="post">

           <span>
              Email
           </span>
            <input type="email" name="email" id="" placeholder="Email Address">
  <br>
            <span>Password</span>
            <input type="password" name="password" id="" placeholder="Password">


     </form>

</body>
</html>
