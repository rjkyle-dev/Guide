<?php
 
include '../dbconnect.php';
//Another Example using prepared statement

/*prepared statement*/
$gender = "male";
/*Positional Parameters*/
$sql = "SELECT * FROM users where gender = ?";
$stmt = $pdo->prepare($sql);
$stmt->execute([$gender]);
$users = $stmt->fetchAll();

foreach($users as $user){
  echo $user['username']. " " .$user['gender']. "<br>";
}
//SUmpay ra but other example nani
$sql = "SELECT * FROM users where gender = :gender";
$stmt = $pdo->prepare($sql);
$stmt->execute(['gender'=>$gender]);
$users = $stmt->fetchAll();

foreach($users as $user){
  echo $user['fullname']. " " .$user['gender']. "<br>";
}