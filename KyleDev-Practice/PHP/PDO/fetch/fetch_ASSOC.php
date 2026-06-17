<?php

include '../dbconnect.php';

//PDO query
$stmt = $pdo->query("SELECT * FROM users");

//FETCH_ASSOC example (ASSOC = Associate)
while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
  echo $row['username']. " " . $row['fullname']. "<br>";
}