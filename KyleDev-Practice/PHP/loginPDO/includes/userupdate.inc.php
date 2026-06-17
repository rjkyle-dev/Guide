<?php

if($_SERVER["REQUEST_METHOD"] == "POST"){
  $username = $_POST["username"];
  $password = $_POST["password"];
  $email = $_POST["email"];

  $password =md5($password);

  try{ 
             require_once "dbh.inc.php";

             /*This is normal way of inserting data
             $query = "INSERT INTO users (username, password, email) VALUES (?,?,?)";

             $stmt = $pdo->prepare($query);

             $stmt->execute([$username, $password, $email]); */

            //This is the other way of inserting data

            $query = "UPDATE users SET username =:username, password = :password, email = :email WHERE id=5;";

             $stmt = $pdo->prepare($query);

             $stmt->bindParam(":username", $username);
             $stmt->bindParam(":password", $password);
             $stmt->bindParam(":email", $email);

             $stmt->execute();

             $pdo = null;
             $stmt = null;

             die();
  header ("Location: ../index.php");


  }catch(PDOException $e){
       die("Query Failed:" . $e->getMessage());
  }
}else {
  header ("Location: ../index.php");
}