<?php 


$sensitive_data = "10282001";
$salt = bin2hex(random_bytes(16));

// echo "<br>" . $salt; 

$pepper = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";
$datatohash = $sensitive_data .$salt .$pepper;
$hash = hash("sha256", $datatohash);

// echo "<br>" . $hash;

$sensitive_data = "10282001";
$datastored = $salt;
$datahash = $hash;
$pepper = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";

$datatohash = $sensitive_data . $datastored . $pepper;
$verify = hash("sha256", $datatohash);

if($datahash === $verify){
   echo "Data are the same";
   echo "<br>";
   echo $datahash;
   echo "<br>";
   echo $verify;
   echo "<br>";
}
else{
  echo "Data not the same";
   echo "<br>";
   echo $datahash;
   echo "<br>";
   echo $verify;
   echo "<br>";
}