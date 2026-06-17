<?php

include '../dbconnect.php';


//PDO query
$stmt = $pdo->query("SELECT * FROM users");

//FETCH_OBJ example (OBJ = Objective)
while($data = $stmt->fetch(PDO::FETCH_OBJ)){
  echo $data->username. " " . $data->fullname. "<br>";
       
}