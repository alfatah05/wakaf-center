<?php
namespace App\Controllers;

class Publik extends BaseController
{
    public function cari()
    {
        $q = trim((string) $this->request->getGet('q'));
        if (mb_strlen($q) < 3) {
            return $this->response->setJSON([]);
        }
        return $this->response->setJSON(db_connect()->table('donatur')->select('id, nama, alamat')->like('nama', $q)->limit(10)->get()->getResultArray());
    }
}
