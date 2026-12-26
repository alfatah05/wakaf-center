<?php
// Salin menjadi public_html/api/index.php (backend berada di luar public_html)
define('FCPATH', __DIR__ . DIRECTORY_SEPARATOR);
require FCPATH . '../../wakaf-backend/app/Config/Paths.php';
$paths = new Config\Paths();
require $paths->systemDirectory . '/Boot.php';
exit(CodeIgniter\Boot::bootWeb($paths));
