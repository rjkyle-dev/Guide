<?php
  
  require ("database.php");
  
  
  
  if(isset($_POST['edit'])){
 $editId = $_POST['editId'];
 $editUsername = $_POST['editUsername'];
 $editEmail = $_POST['editEmail'];
 $editPassword = $_POST['editPassword'];
  }
  

  if(isset($_POST['update'])){
    $updateId = $_POST['updateId'];
    $updateUsername = $_POST['updateUsername'];
    $updateEmail = $_POST['updateEmail'];
    $updatePassword = $_POST['updatePassword'];

  
 $queryUpdate = "UPDATE users SET username = $updateUsername, email = $email, password = $updatePassword";

      $update = mysqli_query($conn, $queryUpdate);

      // $update = $conn->query($queryUp);

      echo '<script>

          alert("Successfull Update")

      </script>';
      echo '<script>

          window.location.href ="./index.php"

      </script>';
}
      ?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Update</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="form-container">
    <form action="update.php" method="post" class="form">
         <div class="fill">
          <div class="form-control">
          <span>Username</span>
          <input type="text" name="updateUsername" id="input-form" value="<?php echo $editUsername ?>" autofocus required>
        </div>
        <div class="form-control">
          <span>Email</span>
          <input type="email" name="updateEmail" id="input-form" value="<?php echo $editEmail ?>" autofocus required>
        </div>
        <br>
        <div class="form-control">
          <span>Password</span>
          <input type="password" name="updatePassword" id="input-form" value="<?php echo $editPassword ?>" autofocus required>
        </div>
</div>
          <div class="button-create">
            <input class="button" type="submit" value="Update" name="update" >
            <input class="button" type="hidden" value="<?php echo $editId ?>" name="updateId" >
        </div>    

    </form>
</div>
</body>
</html>