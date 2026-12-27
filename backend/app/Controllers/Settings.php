<?php
namespace App\Controllers;
use App\Libraries\Hitung;

class Settings extends BaseController
{
    public function show()
    {
        $s = db_connect()->table('settings')->where('id', 1)->get()->getRowArray();
        if (! $s) {
            return $this->gagal('Pengaturan belum ada', 404);
        }
        $s['logo'] = Hitung::url($s['logo']);
        return $this->response->setJSON($s);
    }

    public function update()
    {
        $in = $this->request->getJSON(true) ?? [];
        $nama = trim((string) ($in['nama_lembaga'] ?? ''));
        if ($nama === '') {
            return $this->gagal('Nama lembaga wajib diisi');
        }
        $row = [
            'nama_lembaga' => mb_substr($nama, 0, 100),
            'nama_masjid' => mb_substr((string) ($in['nama_masjid'] ?? ''), 0, 150),
            'alamat' => mb_substr((string) ($in['alamat'] ?? ''), 0, 255),
        ];
        try {
            if (! empty($in['logo'])) {
                $row['logo'] = $this->gambar($in['logo']);
            }
        } catch (\InvalidArgumentException $e) {
            return $this->gagal($e->getMessage());
        }
        $db = db_connect();
        $db->table('settings')->where('id', 1)->update($row);
        $this->jejak($db, 'Mengubah pengaturan lembaga');
        return $this->response->setJSON(['ok' => true]);
    }
}
