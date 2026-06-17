<!-- This code is for login page like input your Username and Password, to prevent injection do this. -->

<?php
  //This the normal code or written code, this code is easily inject

  $username = $_POST['username'];
  $password = $_POST['password'];

//To prevent injection do this
  $username = mysqli_real_escape_string($conn, $_POST['username']) ;
  $password = mysqli_real_escape_string($conn, $_POST['password']) ;

  //$conn is the connection, it's just an example.
?>
