<?php 

     $host = "localhost";
     $user ="root";
     $pass = "10282001";
     $dbname = "pdotutorial";

     //data source name
     $dsn = "mysql:host=$host;dbname=$dbname";

     //create a PDO instance
     $pdo = new PDO($dsn, $user, $pass);
     $pdo ->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

     $stmt = $pdo->query("SELECT * FROM users");
           
    //1st Method
    //  while($row = $stmt->fetch(PDO::FETCH_ASSOC)){
    //        echo $row["fullname"]."_".$row["gender"]. "=" .$row["age"]. "<br>";
    //  }
     
     //2nd Method
    //  while($row = $stmt->fetch(PDO::FETCH_OBJ)){
    //   echo $row->fullname. " " .$row->gender. " " .$row->age. "<br>";
    //  }

     //3rd Method
    // while($row = $stmt->fetch()){
    //   echo $row->fullname. " " .$row->gender. " " .$row->age. "<br>";
    //  }

    //Prepared Statement
    //example: 
    $gender = "male";

    //Positional Parameters
    $sql = "SELECT * FROM users WHERE gender = ? ";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([$gender]);
    $users = $stmt->fetchAll();

    //Name Parameters
    $gender = "female";
    $sql = "SELECT * FROM users WHERE gender = :gender ";
    $stmt = $pdo->prepare($sql);
    $stmt->execute(['gender'=> $gender]);
    $users = $stmt->fetchAll();
    
    // foreach($users as $user){
    //   echo $user->fullname. " " .$user->gender. "<br>";
    // }

    //Getting single record
    $id = 6;
    $sql = "SELECT * FROM users WHERE id = :id";
    $stmt = $pdo->prepare($sql);
    $stmt->execute(['id'=> $id]);
    $user = $stmt->fetch();

    print "ID=". $user["fullname"]; //Fetch_Assoc

    //Getting number of row or count
    $sql = "SELECT * FROM users WHERE gender= :gender";
    $stmt = $pdo->prepare($sql);
    $stmt->execute(['gender'=> $gender]);
    $userCount = $stmt->rowCount();

    print '<br>Total of:'. $userCount .'<br>';



