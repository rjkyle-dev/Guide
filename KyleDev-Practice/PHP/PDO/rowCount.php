<?php

include 'dbconnect.php';

$gender = "male";

$sql = "SELECT * FROM users where gender = :gender";
$stmt = $pdo->prepare($sql);
$stmt->execute(['gender'=>$gender]);
$users = $stmt->rowCount();

echo $users;
?>