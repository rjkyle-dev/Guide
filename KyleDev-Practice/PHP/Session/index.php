<?php
    //session = SGB used to store information on a user to be used across multiple pages.
    //A user is assigned a session-id ex. Login credentials


    session_start();

?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Session</title>
</head>
<body>
  This is the login page
  <a href="home.php">This goes to the home page</a>
</body>
</html>

<?php

    $_SESSION["username"] = "Kyle Dev";
    $_SESSION["password"] = "10282001";

    echo $_SESSION["username"] . "<br>";
    echo $_SESSION["password"] . "<br>";

?>