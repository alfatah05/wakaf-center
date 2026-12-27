<?php
namespace App\Controllers;

class Donasi extends BaseController
{
    public function index(int $programId)
    {
        return $this->response->setJSON(db_connect()->table('donasi')->where(['program_id' => $programId, 'deleted_at' => null])->orderBy('tanggal', 'DESC')->get()->getResultArray());
    }

    public function create(int $programId)
    {
        $db = db_connect();
        if (! $db->table('programs')->where('id', $programId)->countAllResults()) {
            return $this->gagal('Program tidak ditemukan', 404);
        }
        $in = $this->kolom();
        if (! $in) {
            return $this->gagal('Nama, nominal, dan tanggal wajib diisi');
        }
        $db->table('donasi')->insert($in + ['program_id' => $programId, 'user_id' => session('user_id')]);
        $baru = (int) $db->insertID();
        $this->jejak($db, 'Mencatat donasi Rp' . number_format($in['nominal'], 0, ',', '.'), $programId);
        return $this->response->setStatusCode(201)->setJSON(['id' => $baru]);
    }

    public function update(int $id)
    {
        $db = db_connect();
        $lama = $db->table('donasi')->where('id', $id)->where('deleted_at', null)->get()->getRowArray();
        if (! $lama) {
            return $this->gagal('Donasi tidak ditemukan', 404);
        }
        $in = $this->kolom();
        if (! $in) {
            return $this->gagal('Nama, nominal, dan tanggal wajib diisi');
        }
        $db->table('donasi')->where('id', $id)->update($in);
        $this->jejak($db, 'Mengubah donasi Rp' . number_format($in['nominal'], 0, ',', '.'), $lama['program_id']);
        return $this->response->setJSON(['id' => $id]);
    }

    public function delete(int $id)
    {
        $db = db_connect();
        $lama = $db->table('donasi')->where('id', $id)->where('deleted_at', null)->get()->getRowArray();
        if (! $lama) {
            return $this->gagal('Donasi tidak ditemukan', 404);
        }
        $db->table('donasi')->where('id', $id)->update(['deleted_at' => date('Y-m-d H:i:s')]);
        $this->jejak($db, 'Menghapus donasi Rp' . number_format((int) $lama['nominal'], 0, ',', '.'), $lama['program_id']);
        return $this->response->setJSON(['ok' => true]);
    }

    private function kolom(): ?array
    {
        $in = $this->request->getJSON(true) ?? [];
        $this->pastikanKolomDonasi();
        $nama = trim((string) ($in['nama'] ?? ''));
        $nominal = (int) ($in['nominal'] ?? 0);
        $tgl = (string) ($in['tanggal'] ?? '');
        $sumber = $in['sumber'] ?? 'lain';
        if ($nama === '' || $nominal < 1 || ! preg_match('/^\d{4}-\d{2}-\d{2}$/', $tgl) || ! in_array($sumber, ['qris', 'kotak_amal', 'lain'], true)) {
            return null;
        }
        return [
            'nama' => mb_substr($nama, 0, 150),
            'nominal' => $nominal,
            'tanggal' => $tgl,
            'sumber' => $sumber,
            'catatan' => mb_substr(trim((string) ($in['catatan'] ?? '')), 0, 255),
        ];
    }
}
