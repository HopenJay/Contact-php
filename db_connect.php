<?php
$servername = "127.0.0.1";
$username = "root";
$db_password = "";
$database = "contact";
$port = 3307;
$charset = "utf8mb4";

// The DSN(Data Source Name)
$dsn = "mysql:host=$servername;port=$port;dbname=$database;charset=$charset";

// Options to make PDO behave better
$options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, // Throws errors as exceptions
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, // Returns data as associative arrays
    PDO::ATTR_EMULATE_PREPARES => false, // Uses actual prepared statement for security
];

try{
    // Attempt to create the connection
    $pdo = new PDO($dsn, $username, $db_password, $options);
    echo "Connection successyful";
} catch (\PDOException $e) {
    // If something goes wrong, this block runs instead
    // In production, you'd log this in a file instead of echoing it
    throw new \PDOException($e->getMessage(), (int) $e->getCode());
}
?>