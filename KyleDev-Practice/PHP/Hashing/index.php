<!-- hashing = transforming sensitive data (password) into letters, numbers, and/or symbols via a mathematical process. (similar to encryption Hides the original data from 3rd parties-->

<?php
       $password = "10282001";
 
       $hash = password_hash($password, PASSWORD_DEFAULT);

       if(password_verify("10282001", $hash)){//The 10282001 is confirmation  is the password is exactly the same.
        echo "You are logged in!";
       }
       else{
        echo "Incorrect Password";
       }


        //1st Example
        // One of the example to prevent sql injection

            function escape($conn, $username){
              //mysqli_real_escape_string = one of the way to prevent injection
              $userNAME = mysqli_real_escape_string($conn, $username);//$conn is from in sql connection

              $sql = "SELECT * FROM credentials WHERE username = '$userNAME";

              return mysqli_query($conn, $sql);
            }
             
             if(isset($_POST['submit'])){
              $username = $_POST['username'];
              $password = $_POST['password'];
              
              $result = escape($conn, $username);
              
        }
            
               //2nd Example
        //Prepared Statement

        function prepared($conn, $username, $i){
           
              $sql = "SELECT * FROM credentials WHERE username=? and inactive=?";
 
              //1. Prepare the statement
              $stmt = mysqli_prepare($conn, $sql);
              //2. Bind parameter
              mysqli_stmt_bind_param($stmt, "si", $username, $i);//si is combination of String and Integer, because the inactive is equal i
              //3. Execute
              mysqli_stmt_execute($stmt);
              //4. Get the result
              return mysqli_stmt_get_result($stmt);

              
        }

        if(isset($_POST['submit'])){
              $username = $_POST['username'];
              $password = $_POST['password'];
              
              $result = prepared($conn, $username,1);
              
        }

        //3rd Example this is for PHP 8.1
            

            function prepare($conn, $username, $password){

              $sql = "SELECT * FROM credentials WHERE username=? and inactive=?";
              //1. Prepare the statement
              $stmt = mysqli_prepare($conn, $sql);
               
               //2. Execute
              mysqli_stmt_execute($stmt, [$username, $password]);

                //3. Get the result
              return mysqli_stmt_get_result($stmt);

            }
     if(isset($_POST['submit'])){
              $username = $_POST['username'];
              $password = $_POST['password'];
              
              $result = prepared($conn, $username,$password);
              
        }

?>