<?php
namespace App\Controllers;
use App\Libraries\Hitung;

class Programs extends BaseController
{
    public function index()
    {
        $rows = db_connect()->table('programs')->orderBy('id')->get()->getResultArray();
        return $this->response->setJSON(array_map([Hitung::class, 'program'], $rows));
    }

    public function show(int $id)
    {
        $p = db_connect()->table('programs')->where('id', $id)->get()->getRowArray();
        return $p ? $this->response->setJSON(Hitung::program($p)) : $this->gagal('Program tidak ditemukan', 404);
    }

    public function susun()
    {
        $db = db_connect();
        $rows = $db->table('programs')->orderBy('id')->get()->getResultArray();
        $programs = array_map([Hitung::class, 'program'], $rows);
        $id = (int) ($this->request->getGet('id') ?: ($programs[0]['id'] ?? 0));
        $set = $db->table('settings')->where('id', 1)->get()->getRowArray() ?: [];
        $aktif = null;
        foreach ($programs as $p) {
            if ((int) $p['id'] === $id) {
                $aktif = $p;
            }
        }
        if (! $aktif && $programs) {
            $aktif = $programs[0];
            $id = (int) $aktif['id'];
        }
        $tahun = (int) date('Y');
        return $this->response->setJSON([
            'settings' => [
                'nama_lembaga' => $set['nama_lembaga'] ?? 'Wakaf Center',
                'nama_masjid' => $set['nama_masjid'] ?? '',
                'alamat' => $set['alamat'] ?? '',
                'logo' => Hitung::url($set['logo'] ?? null),
            ],
            'tahun' => $tahun,
            'programs' => $programs,
            'aktif' => $aktif ? $this->rinci($id, $tahun) + $aktif : null,
        ]);
    }

    public function create()
    {
        $in = $this->request->getJSON(true) ?? [];
        if (! $this->cekProgram($in)) {
            return $this->gagal('Data program tidak lengkap');
        }
        $db = db_connect();
        try {
            $row = $this->kolom($in);
        } catch (\InvalidArgumentException $e) {
            return $this->gagal($e->getMessage());
        }
        $db->table('programs')->insert($row);
        $id = (int) $db->insertID();
        $this->jejak($db, 'Menambah program ' . $row['nama'], $id);
        return $this->response->setStatusCode(201)->setJSON(['id' => $id]);
    }

    public function update(int $id)
    {
        $db = db_connect();
        $lama = $db->table('programs')->where('id', $id)->get()->getRowArray();
        if (! $lama) {
            return $this->gagal('Program tidak ditemukan', 404);
        }
        $in = $this->request->getJSON(true) ?? [];
        if (! $this->cekProgram($in, false)) {
            return $this->gagal('Data program tidak lengkap');
        }
        try {
            $row = $this->kolom($in, $lama);
        } catch (\InvalidArgumentException $e) {
            return $this->gagal($e->getMessage());
        }
        $db->table('programs')->where('id', $id)->update($row);
        $this->jejak($db, 'Mengubah program ' . $row['nama'], $id);
        return $this->response->setJSON(['id' => $id]);
    }

    public function grafik(int $id)
    {
        if (! db_connect()->table('programs')->where('id', $id)->countAllResults()) {
            return $this->gagal('Program tidak ditemukan', 404);
        }
        return $this->response->setJSON(Hitung::grafik($id, (int) ($this->request->getGet('tahun') ?: date('Y'))));
    }

    public function transaksi(int $id)
    {
        $db = db_connect();
        if (! $db->table('programs')->where('id', $id)->countAllResults()) {
            return $this->gagal('Program tidak ditemukan', 404);
        }
        $sql = 'SELECT t.id, t.tanggal, t.nominal, t.metode, t.catatan, t.batal_at, d.nama
            FROM transaksi t JOIN wakaf w ON w.id = t.wakaf_id JOIN donatur d ON d.id = w.donatur_id
            WHERE w.program_id = ?';
        $bind = [$id];
        if ($bulan = $this->request->getGet('bulan')) {
            $sql .= ' AND t.tanggal LIKE ?';
            $bind[] = $bulan . '%';
        }
        $sql .= ' ORDER BY t.tanggal DESC, t.id DESC';
        if ($limit = (int) $this->request->getGet('limit')) {
            $sql .= ' LIMIT ' . min(50, max(1, $limit));
        }
        return $this->response->setJSON($db->query($sql, $bind)->getResultArray());
    }

    private function rinci(int $id, int $tahun): array
    {
        $db = db_connect();
        $this->pastikanKolomDonasi();
        $wakif = $db->query('SELECT w.*, d.nama, d.alamat,
            (SELECT COALESCE(SUM(tambah_bulan),0) FROM perpanjangan p WHERE p.wakaf_id = w.id) tambah,
            (SELECT COALESCE(SUM(nominal),0) FROM transaksi t WHERE t.wakaf_id = w.id AND t.batal_at IS NULL) terbayar
            FROM wakaf w JOIN donatur d ON d.id = w.donatur_id WHERE w.program_id = ? ORDER BY w.id', [$id])->getResultArray();
        $riwayat = $db->query('SELECT t.* FROM transaksi t JOIN wakaf w ON w.id = t.wakaf_id WHERE w.program_id = ? ORDER BY t.tanggal DESC, t.id DESC', [$id])->getResultArray();
        $perWakaf = [];
        foreach ($riwayat as $t) {
            $perWakaf[$t['wakaf_id']][] = $t;
        }
        foreach ($wakif as &$w) {
            $w['riwayat'] = $perWakaf[$w['id']] ?? [];
            $w['durasi_total'] = (int) $w['durasi_bulan'] + (int) $w['tambah'];
            $w['bulan_ke'] = Hitung::bulanKe($w['tanggal_mulai'], $w['durasi_total']);
            $w['angsuran'] = (int) round($w['nominal'] / max(1, $w['durasi_total']));
            $w['sisa'] = max(0, (int) $w['nominal'] - (int) $w['terbayar']);
        }
        unset($w);
        return [
            'wakif' => $wakif,
            'donasi' => $db->table('donasi')->where('program_id', $id)->where('deleted_at', null)->orderBy('tanggal', 'DESC')->get()->getResultArray(),
            'pengeluaran' => $db->table('pengeluaran')->where('program_id', $id)->where('deleted_at', null)->orderBy('tanggal', 'DESC')->get()->getResultArray(),
            'grafik' => Hitung::grafik($id, $tahun),
            'audit' => $db->query('SELECT a.aksi, a.created_at, u.nama FROM audit_log a JOIN users u ON u.id = a.user_id WHERE a.program_id = ? OR a.program_id IS NULL ORDER BY a.id DESC LIMIT 100', [$id])->getResultArray(),
        ];
    }

    private function cekProgram(array $in, bool $wajib = true): bool
    {
        return $this->validateData($in, [
            'nama' => ($wajib ? 'required|' : 'permit_empty|') . 'max_length[150]',
            'deskripsi' => 'permit_empty|max_length[2000]',
            'target_dana' => ($wajib ? 'required|' : 'permit_empty|') . 'is_natural_no_zero',
            'target_luas' => 'permit_empty|decimal',
            'harga_per_m2' => 'permit_empty|is_natural_no_zero',
            'status' => 'permit_empty|in_list[draft,aktif,selesai,ditutup]',
            'tampil_publik' => 'permit_empty',
        ]);
    }

    private function kolom(array $in, ?array $lama = null): array
    {
        $row = [
            'nama' => $in['nama'] ?? $lama['nama'],
            'deskripsi' => $in['deskripsi'] ?? ($lama['deskripsi'] ?? ''),
            'target_dana' => (int) ($in['target_dana'] ?? $lama['target_dana']),
            'target_luas' => (float) ($in['target_luas'] ?? ($lama['target_luas'] ?? 0)),
            'harga_per_m2' => (int) ($in['harga_per_m2'] ?? ($lama['harga_per_m2'] ?? 3000000)),
            'status' => $in['status'] ?? ($lama['status'] ?? 'aktif'),
            'tampil_publik' => isset($in['tampil_publik']) ? (int) $in['tampil_publik'] : (int) ($lama['tampil_publik'] ?? 1),
        ];
        if (! empty($in['sampul'])) {
            $row['sampul'] = $this->gambar($in['sampul']);
        }
        if (! empty($in['qris'])) {
            $row['qris'] = $this->gambar($in['qris']);
        }
        return $row;
    }
}
