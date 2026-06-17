<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Up-Del_PDO</title>
  <link rel="stylesheet" href="css/up-del.css">
</head>
<body>
  <div class="container">
      <form action="includes/userupdate.inc.php" method="post">
            <h3 style="margin-top: 5rem; ">Change Account</h3>

        
              <input type="text" name="username" placeholder="Username">
              <input type="email" name="email" placeholder="Email">
              <input type="password" name="password" placeholder="Pasword">

              <button style="margin-top: 2rem;">Update</button>
            </form>

      <form action="includes/userdelete.inc.php" method="post">
            <h3 style="margin-top: 5rem; ">Delete Account</h3>

        
              <input type="text" name="username" placeholder="Username">
              <!-- <input type="email" name="email" placeholder="Email"> -->
              <input type="password" name="password" placeholder="Pasword">

              <button style="margin-top: 2rem;">Delete</button>
            </form>
</div>

           
</body>
</html>