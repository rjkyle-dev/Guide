<?php 

if($_SERVER['REQUEST_METHOD'] === "POST"){
  $username = $_POST['username'];
  $password = $_POST['password']; 

 try{
      require 'db_conn.php';
      require 'login_controller.php';
      require 'login_model.php';

       // Error Handlers
    $errors = [];

    if(is_input_empty($username,$password)){
        $errors["empty_input"] = "Fill in all fields!";
    }
    
    $result = get_user($conn, $username );

    if(is_username_wrong($result)){
      $errors["login_incorrect"] = "Incorrect login info!";
    }
    if(!is_username_wrong($result) && is_password_wrong($password, $result["password"])){
              $errors["login_incorrect"] = "Incorrect login info!";
    }
     require 'config_session.php';

    if($errors){
          $_SESSION["errors_login"] = $errors;

         header("location: login.php");

        die();

    }
    $newSessionId = session_create_id();
    $sessionID = $newSessionId . "_" . $result["id"];
    session_id($sessionID);
    
    $_SESSION["user_id"] = $result["id"];
    $_SESSION["user_username"] = htmlspecialchars($result["username"]); 
    
    $_SESSION["last_regeneration"] = time();
    header("Location:home.php?login=success");
    $conn = null;
    $stmt = null;

    die();

 }catch(PDOException $e){

    die("Query Failed: " . $e->getMessage());

 } 


}else{
  redirect("login");
}

