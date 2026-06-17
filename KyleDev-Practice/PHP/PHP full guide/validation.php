<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>validation</title>
</head>
<body>
   <form action="" method="post">
        <label for="email">Email Address</label><br>
        <input type="text" name="email" id="email" required><br>
        <label for="password">Password</label></label><br>
        <input type="password" name="password" id="password"><br>
        <button type="submit" name="login">Login</button>
   </form>
</body>
</html>

<?php 

  $email = htmlspecialchars($_POST['email']);

  if(filter_var($email, FILTER_VALIDATE_EMAIL)){

  }
  else
  {

  }

?>