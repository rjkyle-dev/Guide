<?php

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

