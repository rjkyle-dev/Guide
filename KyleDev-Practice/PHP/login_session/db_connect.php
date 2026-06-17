<?php 
  // $host = "localhost";
  //    $user ="root";
  //    $pass = "10282001";
  //    $dbname = "login_session";

  //    //data source name
  //    $dsn = "mysql:host=$host;dbname=$dbname";

  //    //create a PDO instance
  //    $pdo = new PDO($dsn, $user, $pass);
  //    $pdo ->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

   $host = "localhost";
 $user = "root";
 $pass = "";
 $db = "simplePOS";
 $conn = new mysqli($host,$user,$pass,$db);

 if($conn->connect_error){
  
  echo "Failed to connect DB"  .$conn->connect_error;
 }



//     $host = "localhost";
//  $user = "root";
//  $pass = "10282001";
//  $db = "login_session";
//  $conn = mysqli_connect($host,$user,$pass,$db);

//  if(mysqli_connect_error()){
  
//   echo "Failed to connect DB";
// }
// else{
//   echo 'Connect';
// }
?>