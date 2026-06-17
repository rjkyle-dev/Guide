<?php

include '../dbconnect.php';

//echo $users
$username = 'josh';
$fullname = 'Joshua D. Naraga';
$gender = 'male';

//INSERT
$sql = "INSERT INTO users (username,fullname,gender) value (:username, :fullname, :gender)";

$stmt = $pdo->prepare($sql);
$stmt->execute(['username' => $username, 'fullname' => $fullname, 'gender'=> $gender]);