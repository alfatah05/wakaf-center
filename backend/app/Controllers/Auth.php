<?php
namespace App\Controllers;

class Auth extends BaseController
{
    public function login()
    {
        if ($this->request->getHeaderLine('X-Requested-With') !== 'XMLHttpRequest') {
            return $this->response->setStatusCode(403)->setJSON(['pesan' => 'Permintaan ditolak']);
        }
        if (! service('throttler')->check(md5($this->request->getIPAddress()), 5, MINUTE)) {
            return $this->response->setStatusCode(429)->setJSON(['pesan' => 'Terlalu banyak percobaan']);
        }
        $in = $this->request->getJSON(true) ?? [];
        $u = db_connect()->table('users')->where(['username' => $in['username'] ?? '', 'aktif' => 1])->get()->getRow();
        if (! $u || ! password_verify($in['password'] ?? '', $u->password_hash)) {
            return $this->response->setStatusCode(401)->setJSON(['pesan' => 'Username atau password salah']);
        }
        session()->regenerate(true);
        session()->set('user_id', $u->id);
        return $this->response->setJSON(['nama' => $u->nama]);
    }

    public function me()
    {
        $u = db_connect()->table('users')->select('id, nama, username')->where(['id' => session('user_id'), 'aktif' => 1])->get()->getRow();
        if (! $u) {
            session()->destroy();
            return $this->response->setStatusCode(401)->setJSON(['pesan' => 'Belum masuk']);
        }
        return $this->response->setJSON(['nama' => $u->nama, 'username' => $u->username]);
    }

    public function logout()
    {
        session()->destroy();
        return $this->response->setJSON(['ok' => true]);
    }
}
