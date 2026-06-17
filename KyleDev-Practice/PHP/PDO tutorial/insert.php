<?php 

   include("index.php");

    if(isset($_POST['submit'])){
               $fullname = $_POST['fullname'];
               $gender = $_POST['gender'];  
               $age = $_POST['age'];  

               $sql = 'INSERT INTO users(fullname, gender, age) VALUES(:fullname, :gender, :age)';
               $stmt = $pdo->prepare($sql);
               $stmt->execute(['fullname'=> $fullname,'gender'=> $gender, 'age'=> $age]);
              $stmt->fetchAll();
               
    }

?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>
<body>
         <form method="post">
           <label for="fullname">Fullname</label>
           <input type="text" name="fuqllname" id="fullname" placeholder="Fullname">
           <br>
           <br>
           <label for="password" selected>Gender</label>
           <select name="gender" id="">
            <option value="Male">Male</option>
            <option value="Female">Female</option>
           </select>
           <label for="age">Age</label>
           <input type="number" name="age" id="age" placeholder="Age">

           <input type="submit" value="Submit" name="submit">
         </form>
</body>
</html>