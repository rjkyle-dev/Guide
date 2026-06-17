<?php

require "./database.php";

if(isset($_POST['create'])){
      $username = $_POST['username'];
      $email = $_POST['email']; 
      $password = $_POST['password'];

      $queryCreate = "INSERT INTO users VALUES (null, '$username', '$email', '$password')";
      $create = mysqli_query($conn, $queryCreate);
  



      echo '<script>

          alert("Successfull Create")

      </script>';
      echo '<script>

          window.location.href ="./index.php"

      </script>';
}
     else{
      echo '<script>

          window.location.href ="./index.php"

      </script>';
     }
      ?>