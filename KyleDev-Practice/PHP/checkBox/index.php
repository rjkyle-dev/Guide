<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CheckBox</title>
</head>
<body>
  <form action="index.php" method="post">
    <input type="checkbox" name="pizza" id="">Pizza <br>
    <input type="checkbox" name="hamburger" id="">Hamburger <br>
    <input type="checkbox" name="taco" id="">Taco <br> 
    <input type="checkbox" name="hotdog" id="">Hotdog <br>
    <input type="submit" value="submit" name="submit">
  </form>
</body>
</html>
<?php
      if(isset($_POST["submit"])){
        if(isset($_POST["pizza"])){
          echo "Pizza Oredered <br>";
        }
        if(isset($_POST["hamburger"])){
          echo "Hamburger Oredered <br>";
        }
        if(isset($_POST["taco"])){
          echo "Taco Oredered <br>";
        }
        if(isset($_POST["hotdog"])){
          echo "Hotdog Oredered <br>";
        }
        if(empty($_POST["pizza"])){
          echo "Pizza Oredered Cancelled <br>";
        }
        if(empty($_POST["hamburger"])){
          echo "Hamburger Oredered Cancelled <br>";
        }
        if(empty($_POST["taco"])){
          echo "Taco Oredered Cancelled <br>";
        }
        if(empty($_POST["hotdog"])){
          echo "Hotdog Oredered Cancelled <br>";
        }
      }

?>