<?php
require __DIR__ . '/vendor/autoload.php';

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

$secret_key = "EDUSECURE_SECRET_KEY";

function generateJWT($payload) {
    global $secret_key;
    return JWT::encode($payload, $secret_key, 'HS256');
}

function verifyJWT($token) {
    global $secret_key;
    return JWT::decode($token, new Key($secret_key, 'HS256'));
}
