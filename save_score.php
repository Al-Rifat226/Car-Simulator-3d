
<?php

header("Content-Type: application/json");

require_once "db.php";

$data = json_decode(
    file_get_contents("php://input"),
    true
);

$name = trim($data["playerName"] ?? "");
$score = $data["score"] ?? null;

if (
    $name === "" ||
    strlen($name) > 30 ||
    !is_numeric($score) ||
    (int)$score < 0 ||
    (int)$score > 10000000
) {
    http_response_code(400);

    echo json_encode([
        "message" => "Invalid player name or score."
    ]);

    exit;
}

$score = (int)$score;

$stmt = $conn->prepare(
    "INSERT INTO scores (player_name, score)
     VALUES (?, ?)"
);

$stmt->bind_param("si", $name, $score);

if ($stmt->execute()) {

    echo json_encode([
        "message" => "Score saved successfully!"
    ]);

} else {

    http_response_code(500);

    echo json_encode([
        "message" => "Could not save score."
    ]);
}

$stmt->close();
$conn->close();

?>
