
<?php

header("Content-Type: application/json");

require_once "db.php";

$result = $conn->query(
    "SELECT player_name, score
     FROM scores
     ORDER BY score DESC
     LIMIT 10"
);

$players = [];

while ($row = $result->fetch_assoc()) {
    $players[] = $row;
}

echo json_encode($players);

$conn->close();

?>
