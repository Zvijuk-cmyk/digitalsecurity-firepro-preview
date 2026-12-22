<?php
declare(strict_types=1);

/**
 * Digital Security d.o.o. — FirePro® Crna Gora
 * HostGator cPanel PHP Contact Form Handler (UTF-8)
 */

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Metoda nije dozvoljena.']);
    exit;
}

// Honeypot anti-spam check
if (!empty($_POST['website'] ?? '')) {
    echo json_encode(['ok' => true]);
    exit;
}

$ime     = trim((string)($_POST['ime'] ?? ''));
$firma   = trim((string)($_POST['firma'] ?? ''));
$email   = trim((string)($_POST['email'] ?? ''));
$telefon = trim((string)($_POST['telefon'] ?? ''));
$poruka  = trim((string)($_POST['poruka'] ?? ''));

// Prevent header injection in single-line fields
$ime     = preg_replace('/[\r\n]+/', ' ', $ime);
$firma   = preg_replace('/[\r\n]+/', ' ', $firma);
$telefon = preg_replace('/[\r\n]+/', ' ', $telefon);

if ($ime === '' || $firma === '' || $email === '' || $poruka === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Molimo popunite sva obavezna polja.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Unesite ispravnu e-mail adresu.']);
    exit;
}

if (mb_strlen($poruka, 'UTF-8') > 3000) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Poruka je predugačka (maksimalno 3000 karaktera).']);
    exit;
}

$to      = 'info@digitalsecurity.me';
$from    = 'noreply@digitalsecurity.me';
$subject = '=?UTF-8?B?' . base64_encode('Novi FirePro upit sa sajta — ' . $firma) . '?=';

$body  = "Novi upit putem web sajta digitalsecurity.me:\n";
$body .= "--------------------------------------------------\n";
$body .= "Ime i prezime: {$ime}\n";
$body .= "Firma / Sektor: {$firma}\n";
$body .= "E-mail: {$email}\n";
if ($telefon !== '') {
    $body .= "Telefon: {$telefon}\n";
}
$body .= "--------------------------------------------------\n\n";
$body .= "Poruka:\n{$poruka}\n";

$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "From: FirePro Crna Gora <{$from}>\r\n";
$headers .= "Reply-To: {$ime} <{$email}>\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

$sent = @mail($to, $subject, $body, $headers);

if ($sent) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Server trenutno ne može poslati poruku. Molimo pišite direktno na info@digitalsecurity.me.'
    ]);
}
