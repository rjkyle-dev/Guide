<?php

print_r(PDO::getAvailableDrivers());
// To know if the PDO Extension is installed
/*Code for to know kung na install ang PDO
.The output must be this => Array ( [0] => mysql [1] => odbc [2] => pgsql [3] => sqlite ) or mysql[1] only.*/