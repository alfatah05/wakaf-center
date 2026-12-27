<?php
namespace App\Controllers;
use App\Libraries\Hitung;

class Publik extends BaseController
{
    public function beranda()
    {
        if (! $this->longgar(60)) {
            return $this->gagal('Terlalu banyak permintaan', 429);
        }
        $db = db_connect();
        $set = $db->table('settings')->where('id', 1)->get()->getRowArray() ?: [];
        $p = $db->table('programs')->where(['status' => 'aktif', 'tampil_publik' => 1])->orderBy('id')->get()->getRowArray();
        if (! $p) {
            return $this->response->setJSON(['settings' => $this->set($set), 'program' => null]);
        }
        $hitung = Hitung::program($p);
        $wakif = $db->query('SELECT w.id, d.nama, d.alamat, w.luas_m2, w.nominal, w.durasi_bulan, w.tanggal_mulai,
            (SELECT COALESCE(SUM(nominal),0) FROM transaksi t WHERE t.wakaf_id = w.id AND t.batal_at IS NULL) terbayar
            FROM wakaf w JOIN donatur d ON d.id = w.donatur_id WHERE w.program_id = ? ORDER BY w.id', [$p['id']])->getResultArray();
        $awal = new \DateTimeImmutable(substr($p['created_at'] ?? date('Y-m-01'), 0, 10));
        $awal = $awal->modify('first day of this month');
        $masuk = array_fill(0, 12, 0);
        $donasi = array_fill(0, 12, 0);
        $trx = $db->query('SELECT t.tanggal, t.nominal, t.wakaf_id FROM transaksi t JOIN wakaf w ON w.id = t.wakaf_id WHERE w.program_id = ? AND t.batal_at IS NULL', [$p['id']])->getResultArray();
        $perOrang = [];
        foreach ($trx as $t) {
            $i = $this->indeks($awal, $t['tanggal']);
            if ($i >= 0 && $i < 24) {
                $perOrang[$t['wakaf_id']][$i] = ($perOrang[$t['wakaf_id']][$i] ?? 0) + (int) $t['nominal'];
            }
            if ($i >= 0 && $i < 12) {
                $masuk[$i] += (int) $t['nominal'];
            }
        }
        foreach ($db->query('SELECT tanggal, nominal FROM donasi WHERE program_id = ? AND deleted_at IS NULL', [$p['id']])->getResultArray() as $d) {
            $i = $this->indeks($awal, $d['tanggal']);
            if ($i >= 0 && $i < 12) {
                $donasi[$i] += (int) $d['nominal'];
            }
        }
        $orang = [];
        foreach ($wakif as $w) {
            $slot = array_fill(0, 24, 0);
            foreach ($perOrang[$w['id']] ?? [] as $i => $n) {
                $slot[$i] = $n;
            }
            $obj = (object) $w;
            $durasi = Hitung::durasi($obj);
            $orang[] = [
                'id' => (int) $w['id'], 'nama' => $w['nama'], 'alamat' => $w['alamat'],
                'luas' => (float) $w['luas_m2'], 'nominal' => (int) $w['nominal'], 'terbayar' => (int) $w['terbayar'],
                'durasi' => $durasi, 'bulan_ke' => Hitung::bulanKe($w['tanggal_mulai'], $durasi),
                'bulan' => $slot,
            ];
        }
        $keluar = $db->query('SELECT judul, tanggal, nominal FROM pengeluaran WHERE program_id = ? AND deleted_at IS NULL ORDER BY tanggal DESC', [$p['id']])->getResultArray();
        return $this->response->setJSON([
            'settings' => $this->set($set),
            'mulai' => $awal->format('Y-m-d'),
            'program' => [
                'nama' => $p['nama'], 'desk' => $p['deskripsi'], 'harga' => (int) $p['harga_per_m2'],
                'target_m2' => (float) $p['target_luas'], 'target_dana' => (int) $p['target_dana'],
                'qris' => Hitung::url($p['qris'] ?? null),
                'terkumpul' => $hitung['terkumpul'], 'wakaf_diterima' => $hitung['wakaf_diterima'],
                'donasi' => $hitung['donasi'], 'belum_dibayar' => $hitung['belum_dibayar'],
                'kekurangan' => $hitung['kekurangan'], 'luas' => $hitung['luas_diwakafkan'],
                'pengeluaran' => $hitung['pengeluaran'], 'persen' => $hitung['persen'],
            ],
            'wakif' => $orang,
            'pengeluaran' => $keluar,
            'masuk12' => $masuk,
            'donasi12' => $donasi,
        ]);
    }

    public function cari()
    {
        if (! $this->longgar(30)) {
            return $this->gagal('Terlalu banyak permintaan', 429);
        }
        $q = mb_strtolower(trim((string) $this->request->getGet('q')));
        if (mb_strlen($q) < 1) {
            return $this->response->setJSON([]);
        }
        $rows = db_connect()->query('SELECT w.id, d.nama, d.alamat, w.luas_m2 FROM wakaf w JOIN donatur d ON d.id = w.donatur_id JOIN programs p ON p.id = w.program_id WHERE p.status = "aktif" AND p.tampil_publik = 1 ORDER BY d.nama LIMIT 80')->getResultArray();
        $hasil = [];
        foreach ($rows as $r) {
            $nama = mb_strtolower($r['nama']);
            $kata = explode(' ', $nama);
            $pas = false;
            foreach ($kata as $i => $_) {
                if (str_starts_with(implode(' ', array_slice($kata, $i)), $q)) {
                    $pas = true;
                }
            }
            if ($pas && $nama !== $q) {
                $hasil[] = ['id' => (int) $r['id'], 'nama' => $r['nama'], 'alamat' => $r['alamat'], 'luas' => (float) $r['luas_m2']];
            }
            if (count($hasil) >= 8) {
                break;
            }
        }
        return $this->response->setJSON($hasil);
    }

    public function lihat(int $id)
    {
        if (! $this->longgar(60)) {
            return $this->gagal('Terlalu banyak permintaan', 429);
        }
        $db = db_connect();
        $w = $db->query('SELECT w.*, d.nama, d.alamat, p.harga_per_m2 FROM wakaf w JOIN donatur d ON d.id = w.donatur_id JOIN programs p ON p.id = w.program_id WHERE w.id = ? AND p.tampil_publik = 1', [$id])->getRow();
        if (! $w) {
            return $this->gagal('Wakif tidak ditemukan', 404);
        }
        $durasi = Hitung::durasi($w);
        $bayar = (int) $db->query('SELECT COALESCE(SUM(nominal),0) n FROM transaksi WHERE wakaf_id = ? AND batal_at IS NULL', [$id])->getRow()->n;
        $riwayat = $db->table('transaksi')->select('tanggal, nominal, metode')->where('wakaf_id', $id)->where('batal_at', null)->orderBy('tanggal', 'DESC')->get()->getResultArray();
        return $this->response->setJSON([
            'id' => (int) $id, 'nama' => $w->nama, 'alamat' => $w->alamat, 'luas' => (float) $w->luas_m2,
            'nominal' => (int) $w->nominal, 'durasi' => $durasi,
            'bulan_ke' => Hitung::bulanKe($w->tanggal_mulai, $durasi),
            'mulai' => $w->tanggal_mulai, 'terbayar' => $bayar,
            'sisa' => max(0, (int) $w->nominal - $bayar),
            'angsuran' => (int) round($w->nominal / max(1, $durasi)),
            'riwayat' => $riwayat,
        ]);
    }

    private function set(array $s): array
    {
        return ['lembaga' => $s['nama_lembaga'] ?? 'Wakaf Center', 'nama' => $s['nama_masjid'] ?? '', 'alamat' => $s['alamat'] ?? ''];
    }

    private function longgar(int $n): bool
    {
        return service('throttler')->check('pub-' . md5($this->request->getIPAddress() . $this->request->getUri()->getPath()), $n, MINUTE);
    }

    private function indeks(\DateTimeImmutable $awal, string $tanggal): int
    {
        $t = new \DateTimeImmutable(substr($tanggal, 0, 10));
        return ((int) $t->format('Y') - (int) $awal->format('Y')) * 12 + ((int) $t->format('n') - (int) $awal->format('n'));
    }
}
