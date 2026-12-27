<?php
use CodeIgniter\Router\RouteCollection;
/** @var RouteCollection $routes (tanpa awalan "api": folder /api sudah jadi base URL) */
$routes->post('auth/login', 'Auth::login');
$routes->get('berkas/(:segment)', 'Berkas::show/$1');
$routes->get('publik/beranda', 'Publik::beranda');
$routes->get('publik/wakif', 'Publik::cari');
$routes->get('publik/wakif/(:num)', 'Publik::lihat/$1');
$routes->group('', ['filter' => 'login'], static function ($r) {
    $r->post('auth/logout', 'Auth::logout');
    $r->get('auth/me', 'Auth::me');
    $r->get('settings', 'Settings::show');
    $r->put('settings', 'Settings::update');
    $r->get('susunan', 'Programs::susun');
    $r->get('programs', 'Programs::index');
    $r->post('programs', 'Programs::create');
    $r->get('programs/(:num)', 'Programs::show/$1');
    $r->put('programs/(:num)', 'Programs::update/$1');
    $r->get('programs/(:num)/grafik', 'Programs::grafik/$1');
    $r->get('programs/(:num)/transaksi', 'Programs::transaksi/$1');
    $r->get('programs/(:num)/wakaf', 'WakafCtl::index/$1');
    $r->post('programs/(:num)/wakaf', 'WakafCtl::create/$1');
    $r->get('programs/(:num)/donasi', 'Donasi::index/$1');
    $r->post('programs/(:num)/donasi', 'Donasi::create/$1');
    $r->put('donasi/(:num)', 'Donasi::update/$1');
    $r->delete('donasi/(:num)', 'Donasi::delete/$1');
    $r->get('programs/(:num)/pengeluaran', 'Pengeluaran::index/$1');
    $r->post('programs/(:num)/pengeluaran', 'Pengeluaran::create/$1');
    $r->put('pengeluaran/(:num)', 'Pengeluaran::update/$1');
    $r->delete('pengeluaran/(:num)', 'Pengeluaran::delete/$1');
    $r->get('programs/(:num)/laporan', 'Laporan::show/$1');
    $r->get('wakaf/(:num)', 'WakafCtl::show/$1');
    $r->post('wakaf/(:num)/perpanjang', 'WakafCtl::perpanjang/$1');
    $r->put('donatur/(:num)', 'WakafCtl::ubahDonatur/$1');
    $r->post('transaksi', 'Transaksi::create');
    $r->get('transaksi/(:num)', 'Transaksi::show/$1');
    $r->post('transaksi/(:num)/batal', 'Transaksi::batal/$1');
    $r->get('audit', 'Audit::index');
});
