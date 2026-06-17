<!-- $_SERVER = SGB that contains headers, paths, and script locations.
           The entries in this array are created by the web server.
           Shows nearly everything you need to know about the current web page environment  -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Server</title>
</head>
<body>
         <form action="<?php htmlspecialchars ($_SERVER ["PHP_SELF"]) ?>" method="post">
      Username <br>
      <input type="text" name="username" id=""><br>
      Password
      <input type="password" name="password" id=""><br>
      <input type="submit" value="Log in" name="login" id=""><br>
     </form>
</body>
</html>
           <?php
              // foreach($_SERVER as $key => $value){
              //       echo "{$key} = {$value} <br>";
              // }
           
              if($_SERVER["REQUEST_METHOD"] == "POST"){
                echo "HAndsome Entered";
              }
           
           ?>