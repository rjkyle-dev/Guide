<?php 
   

   declare(strict_types = 1);

    // include 'signup.php';
   function get_username(object $conn, string $username){
         
    $query = "SELECT username FROM users WHERE username = :username";
    $stmt = $conn->prepare($query);
    $stmt->bindParam(":username", $username);
    $stmt->execute();

    $result = $stmt->fetch(PDO::FETCH_ASSOC);
    return $result;
   }
   function get_email(object $conn, string $email) {
         
    $query = "SELECT username FROM users WHERE email = :email";
    $stmt = $conn->prepare($query);
    $stmt->bindParam(":email", $email);
    $stmt->execute();

    $result = $stmt->fetch(PDO::FETCH_ASSOC);
    return $result;
   }
 
   function set_user(object $conn, string $username, string $email,string $password) {
      $query = "INSERT INTO users (username, email, password) VALUES (:username, :email, :password)";
    $stmt = $conn->prepare($query);

    $option = [
      'cost' => 12
    ];

    $hash_password = password_hash($password, PASSWORD_BCRYPT, $option);

    $stmt->bindParam(":username", $username);
    $stmt->bindParam(":email", $email);
    $stmt->bindParam(":password", $hash_password);
    $stmt->execute();
   }
 