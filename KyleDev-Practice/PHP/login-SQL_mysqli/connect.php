<?php
 
 $host = "localhost";
 $user = "root";
 $pass = "10282001";
 $db = "loginmysqli";
 $conn = new mysqli($host,$user,$pass,$db);

 if($conn->connect_error){
  
  echo "Failed to connect DB"  .$conn->connect_error;
 }
?>