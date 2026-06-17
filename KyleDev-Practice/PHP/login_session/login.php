<?php 
include 'db_connect.php';

require 'header.php';

session_start();

if($_SESSION['status'] == 'invalid')
{
  $_SESSION['status'] = 'invalid';
  header("location: login.php");

}
if($_SESSION['status'] == 'valid')
{
  header("location: home.php");
}

  if(isset($_POST['login']))
  {
    $username = trim($_POST['username']);
    $password = trim($_POST['password']);

    if(empty($username) || empty($password))
    {
      echo "<script>alert('Please Fill Up!')</script>";
    }
    else
    {
       $query = "SELECT * FROM users WHERE username = '$username' AND password = md5('$password')";
       $valid = mysqli_query($conn, $query);
       $row = mysqli_fetch_array($valid);
      
       if(mysqli_num_rows($valid) > 0)
       {
        $_SESSION['status'] = 'valid';
         header("location: home.php");
         $_SESSION['username'] = $row['username'];
       }
       else
       {
        $_SESSION['status'] = 'invalid';

        echo "<script>alert('Invalid to Login')</script>";
       }
    }
  }
?>

  <form action="" method="post">
  <label for="username">Username</label>
   <input type="text" name="username" id="username"><br>
   <br>
   <label for="password">Password</label>
   <input type="password" name="password" id="password"><br>

   <input type="submit" value="Login" name="login">
   </form>

   <?php 
   require 'footer.php'
   ?>