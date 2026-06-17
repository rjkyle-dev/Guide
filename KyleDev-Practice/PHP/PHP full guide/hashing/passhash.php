<?php 

  $signuppass = 10282001;

  $options = [ 
      'cost' => 12
  ];

  $hashpass = password_hash($signuppass, PASSWORD_BCRYPT, $options);

  // echo $hashpass;

  $loginpass = 10282001;

  $verifying = password_verify($loginpass, $hashpass);

  if($verifying){
    print "Password are the same";
   echo "<br>";
   echo $hashpass;
   echo "<br>";
   echo $verifying;
   echo "<br>";
}
else{
      print "Password are the not same";
   echo "<br>";
   echo $hashpass;
   echo "<br>";
   echo $verifying;
   echo "<br>";
}



?>