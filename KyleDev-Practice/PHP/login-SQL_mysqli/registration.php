<?php
  
   include 'connect.php';


   //signup
   if(isset($_POST['signUp'])){
    $firstName = $_POST['fName'];
    $lastName = $_POST['lName'];
    $email = $_POST['email'];
    $password = $_POST['password'];
    $password = password_hash($password, PASSWORD_DEFAULT); //Ang Password mahimong randomize
      //  $hash = password_hash($password, PASSWORD_DEFAULT);


    $checkEmail = "SELECT * From users where email = '$email'";
    $result = $conn -> query ($checkEmail);

    if($result -> num_rows>0){
          
      echo "Email Address Already Exist!";
    }
    else{
      $insertQuery = "INSERT INTO users(firstName,lastName,email,password)
      VALUES ('$firstName', '$lastName', '$email', '$password')";

      if($conn -> query($insertQuery)  == TRUE){
            header ("location: index.php");
      }
      else{
        echo "Error:" .$conn -> error;
      }
    }
    
   }

   //signin
     if(isset($_POST['signIn'])){
    $email = $_POST['email'];
    $password = $_POST['password'];
    $password = md5($password);

    $emaIl = mysqli_real_escape_string($conn, $email);

    $sql = "SELECT * From users where email = '$email' and '$password'";
    $result = $conn->query($sql);

    if($result -> num_rows>0){
     
      session_start();
      $row = $result -> fetch_assoc();
      $_SESSION['email'] = $row['email'];
      header("Location: homepage.php");
      exit();
     
    }
    else{
     echo "Not Found, Incorrect Email or Password";
    }
    
   }

?>