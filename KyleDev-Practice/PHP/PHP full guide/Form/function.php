<?php 



function views_path($page){
  if(file_exists("$page.php")){
    return file_exists("$page.php");
  }
  else{
    echo "This file $page not exist!";
  }
}
function redirect($page){
   header("Location: $page.php");
   die();
}


?>