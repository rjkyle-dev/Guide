<?php

             require_once "includes/dbh.inc.php";
             include "includes/formhandler.inc.php";

?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Login_PDO</title>
</head>
<body>
      <form action="index.php" method="post">
            <h3 style="margin-top: 5rem; ">Sign Up</h3>

        
              <input type="text" name="username" placeholder="Username">
              <input type="email" name="email" placeholder="Email">
              <input type="password" name="password" placeholder="Pasword">

              <button style="margin-top: 2rem;">Signup</button>
            </form>


            <style>
              body{
                background: gray;
                display: block;
                position: relative;
                width: 100%;
                height: 100vh;
              }
              h3{
                text-align: center;
              }
              form{
                border: 2px white solid;
                display: flex;
                justify-content: center;
                flex-direction: column;
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 200px;
                padding: 2rem;
              }
            </style>
</body>
</html>

