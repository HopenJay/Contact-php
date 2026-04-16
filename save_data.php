<?php
// Connect to your database
include 'db_connect.php';

// Catch the JSON data
$jsonData = file_get_contents('php://input');
$data = json_decode($jsonData, true);
// $data = ['name' => 'Test USER', 'number' => '1234567'];

if ($data) {
    try {
        // Prepare the statement
        $sql = "INSERT INTO contacts (name, number) VALUES (:name, :number)";
        $stmt = $pdo->prepare($sql);

        // Bind and Execute
        $stmt->execute([
            ':name' => $data['name'],
            ':number' => $data['number']
        ]);

        echo "Sync Successful!";
    } catch (PDOException $e) {
        echo "Sync Failed: " . $e->getMessage();
    }
}

echo "bra";
?>