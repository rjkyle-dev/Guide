<?php 

session_start();

//  $query = "SELECT * FROM users WHERE username = '$username' AND password = md5('$password')";
//        $valid = mysqli_query($conn, $query);
//        $row = mysqli_fetch_array($valid);

include 'db_connect.php';

if (isset($_POST['signup']))
{
 $username = $_POST['username'];
 $password = md5($_POST['password']);
 $firstname = $_POST['firstname'];
 $lastname = $_POST['lastname'];
 $role = $_POST['role'];

 


 if(empty($username) && empty($password) && empty($firstname) && empty($lastname))
 {
    echo "<script>alert('Please Fill up the form!')</script>";
 }
 else
 {
  $query = "INSERT INTO users (username,password,firstname,lastname,role) VALUES ('$username','$password','$firstname','$lastname',$role)";

   if($conn-> query($query) == true)
      {
        header("Location: login.php");
      }
      else
      {
        echo "<script>alert('Failed to Sign Up!')</script>";
        header("Location: signup.php");

      }
 }
}

?>

<?php 
require 'header.php'

?>

  <form action="" method="post">
   <label for="username">Username</label>
   <input type="text" name="username" id="username"><br>
   <br>
   <label for="password">Password</label>
   <input type="password" name="password" id="password"><br>
   <br>
   <label for="firstname">Firstname</label>
   <input type="text" name="firstname" id="firstname"><br>
   <br>
   <label for="lastname">Lastname</label>
   <input type="text" name="lastname" id="lastname"><br>
   <br>
   <label for="role">Role</label>
   <select name="role" id="role">

   <!-- <option><?=$row['role']?></option> -->
   <option name="role" value="Admin">Admin</option>
   <option name="role" value="User">User</option>
   </select>
   <br>

   <input type="submit" value="Signup" name="signup">
   </form>

<?php 
require 'footer.php'

?>