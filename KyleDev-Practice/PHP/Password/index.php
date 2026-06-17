<?php 

$passord = '10282001RJKyle';
$hash = password_hash($passord, PASSWORD_DEFAULT);

if(password_verify($hash,$passord)) {
          echo 'Password Correct!';
}else{
  echo 'Password Wrong!';
}


?>