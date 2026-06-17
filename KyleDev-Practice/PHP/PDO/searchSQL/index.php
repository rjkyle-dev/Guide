<?php

include '../dbconnect.php';
//Another Example using prepared statement

/*prepared statement*/
$search = "%kyle%";//modulos % means kung unsa nag una sa kyle ma search japon.


/*Positional Parameters*/
$sql = "SELECT * FROM users where fullname 
LIKE ?";
$stmt = $pdo->prepare($sql);
$stmt->execute([$search]);
$users = $stmt->fetchAll();

foreach($users as $user){
  echo $user['fullname']. "<br>";
}