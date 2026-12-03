<?php
/**
 * Contact form handler: the only dynamic part of an otherwise static site.
 * Runs on any PHP 8 host (the current site's Apache host already serves mail.php).
 *
 * Configure via environment variables (or edit the defaults below):
 *   TURNSTILE_SECRET   Cloudflare Turnstile secret key (test secret always passes)
 *   CONTACT_TO         where enquiries go
 *   CONTACT_FROM       a mailbox on your own domain (SPF/DKIM aligned)
 */
declare(strict_types=1);

const TEST_SECRET = '1x0000000000000000000000000000000AA';
$secret = getenv('TURNSTILE_SECRET') ?: TEST_SECRET;
$to     = getenv('CONTACT_TO') ?: 'sophia@sophias-gardens.co.uk';
$from   = getenv('CONTACT_FROM') ?: 'website@sophias-gardens.co.uk';

$wantsJson = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');

function respond(bool $ok, string $error = '', int $code = 200): never {
    global $wantsJson;
    http_response_code($ok ? 200 : $code);
    if ($wantsJson) {
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    } else {
        $back = strtok($_SERVER['HTTP_REFERER'] ?? '/', '?') ?: '/';
        header('Location: ' . $back . ($ok ? '?sent=1#contact' : '?sent=0#contact'), true, 303);
    }
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') respond(false, 'Method not allowed.', 405);

// 1. Honeypot: pretend success so bots learn nothing.
if (!empty($_POST['website'])) respond(true);

// 2. Time trap (set client-side when the form became interactive).
$t = (int)($_POST['t'] ?? 0);
if ($t > 0 && (microtime(true) * 1000 - $t) < 3000) respond(true);

// 3. Basic per-IP rate limit: 5 submissions / 10 minutes.
$ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$bucket = sys_get_temp_dir() . '/sg-contact-' . hash('sha256', $ip);
$hits = array_filter(
    is_file($bucket) ? (array)json_decode((string)file_get_contents($bucket), true) : [],
    fn($ts) => $ts > time() - 600
);
if (count($hits) >= 5) respond(false, 'Too many messages in a short time.', 429);
$hits[] = time();
file_put_contents($bucket, json_encode(array_values($hits)), LOCK_EX);

// 4. Turnstile verification.
$token = (string)($_POST['cf-turnstile-response'] ?? '');
if ($token === '') respond(false, 'Spam check didn’t complete.', 400);
$ch = curl_init('https://challenges.cloudflare.com/turnstile/v0/siteverify');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => http_build_query(['secret' => $secret, 'response' => $token, 'remoteip' => $ip]),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 8,
]);
$verify = json_decode((string)curl_exec($ch), true);
curl_close($ch);
if (empty($verify['success'])) respond(false, 'Spam check failed.', 400);

// 5. Validate and sanitise.
$clean = fn(string $k, int $max) => trim(mb_substr(str_replace(["\r", "\0"], '', (string)($_POST[$k] ?? '')), 0, $max));
$name     = preg_replace('/[\n\t]+/', ' ', $clean('name', 120));
$email    = $clean('email', 200);
$phone    = preg_replace('/[^\d +()-]/', '', $clean('phone', 40));
$postcode = strtoupper(preg_replace('/[^A-Za-z0-9 ]/', '', $clean('postcode', 10)));
$message  = $clean('message', 4000);

if ($name === '' || $message === '' || $postcode === '') respond(false, 'Please fill in the required fields.', 422);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) respond(false, 'That email address doesn’t look right.', 422);

// 6. Send. Reply-To is the visitor; From stays on our domain for deliverability.
$subject = "Garden enquiry from {$name} ({$postcode})";
$body = "Name: {$name}\nEmail: {$email}\nPhone: {$phone}\nPostcode: {$postcode}\n\n{$message}\n";
$headers = implode("\r\n", [
    "From: Sophia's Gardens website <{$from}>",
    "Reply-To: {$email}",
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: sophias-gardens-site',
]);

if (!mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers)) {
    respond(false, 'The message couldn’t be sent.', 500);
}
respond(true);
