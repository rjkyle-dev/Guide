<?php 


$host = "localhost";   // Database server name
$user = "root";          // Database username
$pass = "";              // Database password
$dbname = "practice_crud";   // Name of the database

try {
    // Create a new MySQLi object instance
    $conn = new mysqli($host, $user, $pass, $dbname);

    // Check if there is any connection error
    if ($conn->connect_error) {
        // Throw an exception if the connection fails
        throw new Exception("Connection failed: " . $conn->connect_error);
    }

    //echo "Connected successfully";  // If no error, connection is successful
} catch (Exception $e) {
    // Catch the exception and display the error message
    echo "Error: " . $e->getMessage();
// } finally {
//     // Optionally, close the connection if it was successfully established
//     if ($conn instanceof mysqli && $conn->ping()) {
//         $conn->close();
//        // echo "Connection closed.";
//     }
}

