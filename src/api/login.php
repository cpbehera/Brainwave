<?php
header("Content-Type: application/json");
require "config.php";
require "jwt.php";

$data = json_decode(file_get_contents("php://input"), true);

$email    = $data['email'] ?? '';
$password = $data['password'] ?? '';

if (!$email || !$password) {
    http_response_code(400);
    echo json_encode(["message" => "Email and password required"]);
    exit;
}

$stmt = $pdo->prepare("SELECT * FROM teachers WHERE email = ?");
$stmt->execute([$email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user || !password_verify($password, $user['password'])) {
    http_response_code(401);
    echo json_encode(["message" => "Invalid credentials"]);
    exit;
}

$payload = [
    "id"    => $user['id'],
    "email" => $user['email'],
    "exp"   => time() + (60 * 60 * 24) // 24 hours
];

$token = generateJWT($payload);

echo json_encode([
    "token" => $token,
    "user" => [
        "id" => $user['id'],
        "name" => $user['name'],
        "email" => $user['email']
    ]
]);
