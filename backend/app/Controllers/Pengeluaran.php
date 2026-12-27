<?php
namespace App\Controllers;

class Pengeluaran extends BaseController
{
    public function index(int $programId)
    {
        $rows = db_connect()->table('pengeluaran')->where(['program_id' => $programId, 'deleted_at' => null])->orderBy('tanggal', 'DESC')->get()->getResultArray();
        foreach ($rows as &$r) {
            $r['foto_url'] = $r['foto'] ? '/api/berkas/' . $r['foto'] : null;
        }
        return $this->response->setJSON($rows);
    }

    public function create(int $programId)
    {
        $db = db_connect();
        if (! $db->table('programs')->where('id', $programId)->countAllResults()) {
            return $this->gagal('Program tidak ditemukan', 404);
        }
        try {
            $in = $this->kolom();
        } catch (\InvalidArgumentException $e) {
            return $this->gagal($e->getMessage());
        }
        if (! $in) {
            return $this->gagal('Judul, nominal, dan tanggal wajib diisi');
        }
        $db->table('pengeluaran')->insert($in + ['program_id' => $programId, 'user_id' => session('user_id')]);
        $baru = (int) $db->insertID();
        $this->jejak($db, 'Mencatat pengeluaran Rp' . number_format($in['nominal'], 0, ',', '.'), $programId);
        return $this->response->setStatusCode(201)->setJSON(['id' => $baru]);
    }

    public function update(int $id)
    {
        $db = db_connect();
        $lama = $db->table('pengeluaran')->where('id', $id)->where('deleted_at', null)->get()->getRowArray();
        if (! $lama) {
            return $this->gagal('Pengeluaran tidak ditemukan', 404);
        }
        try {
            $in = $this->kolom($lama['foto']);
        } catch (\InvalidArgumentException $e) {
            return $this->gagal($e->getMessage());
        }
        if (! $in) {
            return $this->gagal('Judul, nominal, dan tanggal wajib diisi');
        }
        $db->table('pengeluaran')->where('id', $id)->update($in);
        $this->jejak($db, 'Mengubah pengeluaran Rp' . number_format($in['nominal'], 0, ',', '.'), $lama['program_id']);
        return $this->response->setJSON(['id' => $id]);
    }

    public function delete(int $id)
    {
        $db = db_connect();
        $lama = $db->table('pengeluaran')->where('id', $id)->where('deleted_at', null)->get()->getRowArray();
        if (! $lama) {
            return $this->gagal('Pengeluaran tidak ditemukan', 404);
        }
        $db->table('pengeluaran')->where('id', $id)->update(['deleted_at' => date('Y-m-d H:i:s')]);
        $this->jejak($db, 'Menghapus pengeluaran ' . $lama['judul'], $lama['program_id']);
        return $this->response->setJSON(['ok' => true]);
    }

    private function kolom(?string $fotoLama = null): ?array
    {
        $in = $this->request->getJSON(true) ?? [];
        $judul = trim((string) ($in['judul'] ?? ''));
        $nominal = (int) ($in['nominal'] ?? 0);
        $tgl = (string) ($in['tanggal'] ?? '');
        if ($judul === '' || $nominal < 1 || ! preg_match('/^\d{4}-\d{2}-\d{2}$/', $tgl)) {
            return null;
        }
        $foto = $fotoLama;
        if (! empty($in['foto'])) {
            $foto = $this->gambar($in['foto']);
        }
        return [
            'judul' => mb_substr($judul, 0, 150), 'nominal' => $nominal, 'tanggal' => $tgl,
            'keterangan' => (string) ($in['keterangan'] ?? ''), 'foto' => $foto,
        ];
    }
}
