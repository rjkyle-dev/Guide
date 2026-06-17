<?php 
session_start();

if($_SESSION['status'] == 'invalid')
{

$_SESSION['status'] = 'invalid';
unset($_SESSION['username']);

header("location:login.php");
}
?>