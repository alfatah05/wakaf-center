<?php
use CodeIgniter\Router\RouteCollection;
/** @var RouteCollection $routes (tanpa awalan "api": folder /api sudah jadi base URL) */
$routes->post('auth/login', 'Auth::login');
$routes->get('publik/wakif', 'Publik::cari');
$routes->group('', ['filter' => 'login'], static function ($r) {
    $r->post('auth/logout', 'Auth::logout');
    $r->get('auth/me', 'Auth::me');
    $r->get('programs', 'Programs::index');
    $r->get('programs/(:num)', 'Programs::show/$1');
    $r->post('transaksi', 'Transaksi::create');
    // TODO: tambahkan rute lain sesuai docs/BREAKDOWN.md
});
