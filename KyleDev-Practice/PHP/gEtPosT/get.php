<!-- $_GET, $_POST = special variables used to collect data from an HTML form data is sent to the file in the action attribute of <form> <form action="some_file.php" method = "get"> -->

<!-- $_GET = Data is appended to the url 
       NOT SECURE
       char limit
       Bookmark is possible w/ values
       Get requests can be cached
       Better for a search page -->

       <!-- $_POST = Data is pagkaged inside the body of the HTTP request
       More Secure
       No Data Limit
       Cannot bookmark
       Get requests are not cached
       Better for submitting credentials -->

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Get</title>
</head>
<body>
  <!-- GET Example -->
  <form action="get.php" method="get">
     <label for="userName">Username</label><br>
     <input type="text" name="username" id="userName"><br>
     <label for="passWord">Password</label><br>
     <input type="password" name="password" id="passWord">
     <input type="submit" value="Log in">
  </form>


</body>
</html>
       <?php
       //This is the simple way
        //  echo $_GET["username"];
        //  echo $_GET["password"];

        //GET is like an Array
        //This is the anothet way
         echo "{$_GET["username"]}";//username is from the html name = "username" also the password
         echo "{$_GET["password"]}";

         
         
       
       
       ?>