<?php



if($_SERVER["REQUEST_METHOD"] == "POST"){
  $usersearch = $_POST["usersearch"];

  // $password =md5($password);

  try{ 
             require_once "includes/dbh.inc.php";

            $query = "SELECT * FROM users WHERE username = :usersearch;";

             $stmt = $pdo->prepare($query);

             $stmt->bindParam(":usersearch", $usersearch);

             $stmt->execute();
            
        $result = $stmt->fetchAll(PDO::FETCH_ASSOC);

             $pdo = null;
             $stmt = null;

  }catch(PDOException $e){
       die("Query Failed:" . $e->getMessage());
  }
}else {
  // header ("Location: ../index.php");
}


?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Login_PDO</title>
  <link rel="stylesheet" href="search.css">
</head>
<body>
      <form class="searchForm" action="kyle.php" method="post">
            <h3 style="margin-top: 5rem; ">Search</h3>
            <label for="search">Search for user:</label>

        
              <input id="search" type="text" name="usersearch" placeholder="Seach.......">
<button style="margin-top: 2rem;">Search</button>
            </form>

             <h3>Seacrh Result:</h3>
      
     <?php
     
     if(empty($result)){
      echo "<div>";
      echo  "<p> There were no results!<p/>";
      echo "</div>";
     }
     else{
        foreach($result as $row){

          echo "<div>";
          echo "<h4>" .htmlspecialchars($row["username"]) . " " .htmlspecialchars($row["email"]) . "</h4>";
          echo "</div>";
        }
     }
     
     ?>


            
</html>