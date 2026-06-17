<?php require "./database.php";

if(isset($_POST['delete'])){
 $deleteId = $_POST['deleteId'];

 $queryDel = "DELETE FROM users WHERE id = $deleteId";
      $delete = mysqli_query($conn, $queryDel);

      echo '<script>

          alert("Successfull Delete")

      </script>';
      echo '<script>

          window.location.href ="./index.php"

      </script>';
}
     else{
      echo '<script>

          window.location.href ="./index.php"

      </script>';
     }
      ?>

