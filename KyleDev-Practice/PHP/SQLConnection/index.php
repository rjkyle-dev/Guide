<!-- 1. MySQLi Extension
2. PDO (PHP Data Objects) -->

<?php


          include("database.php");
//inserting
          $username = "site";
          $password = "123456789";
          
        
           $hash = password_hash($password, PASSWORD_DEFAULT);

            $sql = "INSERT INTO users (user, password) VALUES ('$username', '$hash' )";
          

         try{   
            mysqli_query($conn, $sql);
            echo "You are fucking registered";
         }
         catch(mysqli_sql_exception){
          echo "Bubo! Pa REgistered";
         }
          

           //selecting

           $sql = "SELECT * FROM users";
           $result = mysqli_query($conn, $sql);

           if(mysqli_num_rows($result) > 0){
               while($row = mysqli_fetch_assoc($result)){
                     echo $row["id"]. "<br>";
                     echo $row["user"]. "<br>";
                     echo $row["reg_date"]. "<br>";
               };
           }
           else{
            echo "No user found";
           }
                     mysqli_close($conn);
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SQLConnection</title>
</head>
<body>
          
</body>
</html>