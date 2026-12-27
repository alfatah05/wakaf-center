<?php
namespace App\Controllers;

class Berkas extends BaseController
{
    public function show(string $nama)
    {
        if (! preg_match('/^[a-f0-9]{32}\.(jpg|png|webp)$/', $nama)) {
            return $this->gagal('Berkas tidak ditemukan', 404);
        }
        $path = WRITEPATH . 'uploads' . DIRECTORY_SEPARATOR . $nama;
        if (! is_file($path)) {
            return $this->gagal('Berkas tidak ditemukan', 404);
        }
        $mime = ['jpg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp'][pathinfo($nama, PATHINFO_EXTENSION)];
        return $this->response->setHeader('Content-Type', $mime)->setHeader('X-Content-Type-Options', 'nosniff')->setHeader('Cache-Control', 'public, max-age=86400')->setBody(file_get_contents($path));
    }
}
