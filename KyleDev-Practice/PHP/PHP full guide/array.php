<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>
<body>
     <?php 
     
       $fullname = "RJ Kyle G. Labrador";
       $list = [
           'Reynaldo JR.',
           'Rea Joy',
           'CJ',
           'Ryle John'
       ];
       $food = [
             'vegetables' => 'Squash',
             'meat' => 'pork',
       ];
       echo $fullname ."<br>";
      //  Output: RJ Kyle G. Labrador
      print_r(explode(" ", $fullname)) ;
      $foods = array_keys($food);
       echo $foods;
     ?>
</body>
</html>