<?php
  
  require "./read.php";
  // require "./update.php";

?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CRUD Practice</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="form-container">
    <form action="create.php" method="post" class="form">
         <div class="fill">
          <div class="form-control">
          <span>Username</span>
          <input type="text" name="username" id="input-form" autofocus required>
        </div>
        <div class="form-control">
          <span>Email</span>
          <input type="email" name="email" id="input-form" autofocus required>
        </div>
        <br>
        <div class="form-control">
          <span>Password</span>
          <input type="password" name="password" id="input-form" autofocus required>
        </div>
</div>
          <div class="button-create">
            <input class="button" type="submit" value="Create" name="create" >
        </div>    

    </form>
</div>
    <section class="table-container">
       <table>
        <thead>
               <tr class="tablerow">
                <th>ID</th>
                <th>Username</th>
                <th>Email</th>
                <th>Password</th>
                <th>Actions</th>
               </tr>
        </thead>

        <?php while($results = mysqli_fetch_array($read)){ ?>

        <tbody>
               <tr>
                <td><?php echo $results['id']?></td>
                <td><?php echo $results['username']?></td>
                <td><?php echo $results['email']?></td>
                <td><?php echo $results['password']?></td>
                <td>
                   <div class="actions">
                    <!-- EDIT -->
                       <form action="update.php " method="post">
                        <input type="submit" name="edit" id="" value="Edit" >
                        <input type="hidden" name="editId" id="" value="<?php echo $results['id'] ?>" >
                        <input type="hidden" name="editUsername" id="" value="<?php echo $results['username'] ?>" >
                        <input type="hidden" name="editEmail" id="" value="<?php echo $results['email'] ?>" >
                        <input type="hidden" name="editPassword" id="" value="<?php echo $results['password'] ?>" >
                       </form>
                       <!-- DELETE -->
                       <form action="delete.php" method="post" >
                        <input type="submit" name="delete" value="Delete">
                        <input type="hidden" name="deleteId" value="<?php echo $results['id']?>">
                       </form>
                       </div>
                </td>
               </tr>
               </tbody>
               <?php }?>
         </table>
    </section>
</body>
</html>