<?php 

include_once 'signup_view.php';
// include_once 'signup_inc.php';
include_once 'config_session.php';
// include_once 'function.php';

?>
<!DOCTYPE html>
<html lang="en">
<head>
     <meta charset="UTF-8">
     <meta name="viewport" content="width=device-width, initial-scale=1.0">
     <title>Signup</title>
     <link rel="stylesheet" href="style.css">
</head>
<body>
     

<!-- Signup -->
   <form action="signup_inc.php" method="post">
        <?php 
        signup_inputs();
        ?>
        <!-- <input type="email" name="email" id=""> -->
        <button>Signup</button>
   </form>
   
       <?php 
         check_signup_errors();
          // echo '<p class="for-success">Signup Success</p>';
       ?>
   </body>
</html>