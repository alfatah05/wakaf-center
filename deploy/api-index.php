<?php
// Salin menjadi public_html/api/index.php
// backend/ ada di sebelahnya, satu folder utama: public_html/api dan public_html/backend
define('FCPATH', __DIR__ . DIRECTORY_SEPARATOR);
require FCPATH . '../backend/app/Config/Paths.php';
$paths = new Config\Paths();
require $paths->systemDirectory . '/Boot.php';
exit(CodeIgniter\Boot::bootWeb($paths));
