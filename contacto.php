<?php
// BIM WORK — envío del formulario de contacto (funciona en el hosting de Hostinger)
header('Content-Type: application/json; charset=utf-8');

$DESTINO = 'bimworkservices@gmail.com';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['ok' => false]); exit; }

// campo trampa contra spam: las personas no lo ven, los robots lo completan
if (!empty($_POST['web'])) { echo json_encode(['ok' => true]); exit; }

function limpiar($v) { return trim(str_replace(["\r", "\n"], ' ', strip_tags((string)$v))); }

$nombre  = limpiar($_POST['nombre'] ?? '');
$empresa = limpiar($_POST['empresa'] ?? '');
$email   = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$interes = isset($_POST['interes']) ? implode(', ', array_map('limpiar', (array)$_POST['interes'])) : '';
$mensaje = trim(strip_tags((string)($_POST['mensaje'] ?? '')));

if ($nombre === '' || !$email || $mensaje === '' || mb_strlen($mensaje) > 5000) {
  http_response_code(400); echo json_encode(['ok' => false, 'error' => 'Datos incompletos']); exit;
}

$host = preg_replace('/^www\./', '', $_SERVER['HTTP_HOST'] ?? 'localhost');
$asunto = '=?UTF-8?B?' . base64_encode('Consulta web — ' . $nombre) . '?=';
$cuerpo = "Nueva consulta desde la web\n\n"
        . "Nombre: $nombre\n"
        . "Empresa: " . ($empresa ?: '—') . "\n"
        . "Email: $email\n"
        . "Me interesa: " . ($interes ?: '—') . "\n\n"
        . "Mensaje:\n$mensaje\n";
$headers = "From: BIM WORK Web <no-responder@$host>\r\n"
         . "Reply-To: $nombre <$email>\r\n"
         . "MIME-Version: 1.0\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n";

$ok = mail($DESTINO, $asunto, $cuerpo, $headers);
if (!$ok) http_response_code(500);
echo json_encode(['ok' => $ok]);
