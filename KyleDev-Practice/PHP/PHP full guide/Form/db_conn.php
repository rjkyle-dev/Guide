<?php 
 

 $host = "localhost";
 $user= "root";
 $passord = "10282001";
 $dbname = "testdb";

 $server = "mysql:host = $host;
                 dbname=$dbname";

try
  {
                  $conn = new PDO($server, $user, $passord);

$conn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
   }
catch(PDOException $e){
   echo "Connnection Failed: ". $e->getMessage();

                 }