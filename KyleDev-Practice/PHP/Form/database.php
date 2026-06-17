<?php
          
          $db_server = "localhost";
          $db_user = "root";
          $db_pass ="";
          $db_name ="testdb";
          $conn;


          try{
          $conn = mysqli_connect(
            $db_server,
            $db_user,
            $db_pass,
            $db_name,);

            // echo "Connect";
          }
          catch(mysqli_sql_exception){
            echo "You not connect fuck you!";
          }
?>