<?php
// Salin menjadi landing-page/api/index.php dan app-admin/api/index.php.
// backend/ sejajar dengan kedua folder itu.
define('FCPATH', __DIR__ . DIRECTORY_SEPARATOR);
chdir(FCPATH);
require dirname(__DIR__, 2) . '/backend/app/Config/Paths.php';
$paths = new Config\Paths();
require $paths->systemDirectory . '/Boot.php';
exit(CodeIgniter\Boot::bootWeb($paths));
