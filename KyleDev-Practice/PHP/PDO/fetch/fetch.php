<?php

include '../dbconnect.php';

//PDO query
$stmt = $pdo->query("SELECT * FROM users");

//Mao ni ang code to get the data from database
while($row = $stmt->fetch()){
  echo $row['username']. " " . $row['fullname']. "<br>";
}
