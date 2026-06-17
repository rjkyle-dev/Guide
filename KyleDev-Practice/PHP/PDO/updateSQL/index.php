<?php

include '../dbconnect.php';

//echo $users
$username = 'agaw';
$id = 5;
//INSERT
$sql = "UPDATE users set username = :username where id = :id";

$stmt = $pdo->prepare($sql);
$stmt->execute(['username' => $username, 'id' => $id]);