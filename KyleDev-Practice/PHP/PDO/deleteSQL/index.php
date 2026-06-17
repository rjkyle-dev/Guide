<?php

include '../dbconnect.php';

//echo $users
$id = 5;
//INSERT
$sql = "DELETE FROM users where id =?";

$stmt = $pdo->prepare($sql);
$stmt->execute([$id]);