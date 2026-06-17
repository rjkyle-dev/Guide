<?php
   include("database.php");



?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Login</title>
</head>
<body>
        <form action="<?php  htmlspecialchars($_SERVER["PHP_SELF"])?>" method="post">
           <h2>Welcome to Fucking Site</h2>
           Username <br>
           <input type="text" name="username" id=""><br>
           Password <br>
           <input type="password" name="password" id=""><br>
           <input type="submit" name="submit" value="Sign up" id=""><br>
        </form>
</body>
</html>
<?php
        if($_SERVER["REQUEST_METHOD"] == "POST"){
                $username = filter_input(INPUT_POST, "username",FILTER_SANITIZE_SPECIAL_CHARS);
                $password = filter_input(INPUT_POST, "password",FILTER_SANITIZE_SPECIAL_CHARS);

                if(empty($username)){
                          echo "Please enter your username";
                }else if(empty($password)){
                          echo "Please enter your password";
                     
                }
                else{
                  $hash = password_hash($password, PASSWORD_DEFAULT);
                  $sql = "INSERT INTO users (username, password) VALUES ('$username', '$hash')";

                 try{  
                  mysqli_query($conn, $sql);
                  echo "You are registered";
                }
                catch(mysqli_sql_exception){
                    echo "Username is already register";
                }
              }
        }
     
    mysqli_close($conn);

?>