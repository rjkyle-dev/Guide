<?php 

session_start();

$_SESSION['status'] = 'invalid';
session_destroy();
unset($_SESSION['username']);

header("location:login.php");


?>