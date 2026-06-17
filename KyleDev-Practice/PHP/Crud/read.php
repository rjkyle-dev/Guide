<?php 
require "./database.php";

$queryRead = "SELECT * FROM users";

$read = $conn->query($queryRead);
