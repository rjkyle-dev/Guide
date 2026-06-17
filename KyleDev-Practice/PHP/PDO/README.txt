<!--
PDO => PHP Data Object
    => Use for big projects, More security than MySqli

Prepared Statement => Sending queries or uploading data to SQL Database-->
<?php

// print_r(PDO::getAvailableDrivers());
/*Code for to know kung na install ang PDO
.The output must be this => Array ( [0] => mysql [1] => odbc [2] => pgsql [3] => sqlite ) or mysql[1] only.*/


//This is way to connect Database SQL in PDO
$host = "localhost";
$user = "root";
$password = "";
$dbname = "pdo_db";

//Data source name
$dsn = "mysql:host=$host;dbname=$dbname";

//Create a PDO instance
$pdo = new PDO($dsn, $user, $password);
$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

//PDO query
$stmt = $pdo->query("SELECT * FROM users");

//FETCH_ASSOC example (ASSOC = Associate)
/*while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
  echo $row['username']. " " . $row['fullname']. "<br>";
}

//FETCH_OBJ example (OBJ = Objective)
while($data = $stmt->fetch(PDO::FETCH_OBJ)){
  echo $data->username. " " . $data->fullname. "<br>";
       
}
//This is the default fetch
 $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);//Just copy and paste sa taas

//Mao ni ang code to get the data from database
while($row = $stmt->fetch()){
  echo $row['username']. " " . $row['fullname']. "<br>";
}*/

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

?>