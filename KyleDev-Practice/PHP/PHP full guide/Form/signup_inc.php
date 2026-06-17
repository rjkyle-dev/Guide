<?php 
// views_path("signup");
// include 'signup.php';

if($_SERVER['REQUEST_METHOD'] === "POST"){
  $username = $_POST["username"];
  $email = $_POST["email"];
  $password = $_POST["password"];

//  $hash = password_hash($password, PASSWORD_DEFAULT);

  try {

    include 'db_conn.php';
    include 'signup_model.php';
    include 'signup_controller.php';

    // Error Handlers
    $errors = [];

    if(is_input_empty($username,$email,$password)){
        $errors["empty_input"] = "Fill in all fields!";
    }
    if( is_email_invalid($email)){
       $errors["invalid_email"] = "Invalid email used!";
    }
    if(is_username_taken($conn,$username)){
$errors["username_taken"] = "Username already taken!";
    } 
       
    if(is_email_registered($conn,$email)){
$errors["email_used"] = "Email already registered!";
    } 

     require 'config_session.php';

    if($errors){
          $_SESSION["errors_signup"] = $errors;

         $signupData = [
             "username" => $username,
             "email" => $email
         ];

         $_SESSION["signup_data"] = $signupData;

         header("location: signup.php");
    die();

    }

    create_user($conn, $username,$email,$password);
     header("location: login.php?signup=success");
     $conn = null;
     $stmt = null;
    die();
  }
  catch (PDOException $e){
       
    die("Query Failed: " . $e->getMessage());
  
  }
  }
  else{
    header("location: signup.php");
    die();
  } 
