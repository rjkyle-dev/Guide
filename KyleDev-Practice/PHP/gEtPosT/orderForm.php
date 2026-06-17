<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OrderForm</title>
</head>
<body>
       <form action="orderForm.php" method="post">
        <label for="">Quantity</label>
        <input type="text" name="quantity" id="">
        <input type="submit" value="Total">
       </form>  
</body>
</html>
<?php
    $item = "pizza";
    $price = 60;
    $quantity = $_POST["quantity"];

    $total = $price * $quantity;

    echo "You ordered {$quantity}";
    echo "The total price is: {$total}";

?>