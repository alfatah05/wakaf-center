<?php
namespace App\Controllers;
use App\Libraries\Hitung;

class WakafCtl extends BaseController
{
    public function index(int $programId)
    {
        $db = db_connect();
        if (! $db->table('programs')->where('id', $programId)->countAllResults()) {
            return $this->gagal('Program tidak ditemukan', 404);
        }
        return $this->response->setJSON($db->query('SELECT w.id, w.luas_m2, w.nominal, w.durasi_bulan, w.tanggal_mulai, d.id donatur_id, d.nama, d.alamat,
            (SELECT COALESCE(SUM(nominal),0) FROM transaksi t WHERE t.wakaf_id = w.id AND t.batal_at IS NULL) terbayar
            FROM wakaf w JOIN donatur d ON d.id = w.donatur_id WHERE w.program_id = ? ORDER BY w.id', [$programId])->getResultArray());
    }

    public function show(int $id)
    {
        $w = $this->baris($id);
        return $w ? $this->response->setJSON($w) : $this->gagal('Wakaf tidak ditemukan', 404);
    }

    public function create(int $programId)
    {
        $db = db_connect();
        $p = $db->table('programs')->where('id', $programId)->get()->getRowArray();
        if (! $p) {
            return $this->gagal('Program tidak ditemukan', 404);
        }
        $in = $this->request->getJSON(true) ?? [];
        $nama = trim((string) ($in['nama'] ?? ''));
        $luas = (float) ($in['luas'] ?? 0);
        $durasi = (int) ($in['durasi'] ?? 12);
        $mulai = (string) ($in['tanggal_mulai'] ?? '');
        if ($nama === '' || $luas <= 0 || $durasi < 1 || ! preg_match('/^\d{4}-\d{2}-\d{2}$/', $mulai)) {
            return $this->gagal('Nama, luas, durasi, dan tanggal mulai wajib diisi');
        }
        $harga = (int) ($p['harga_per_m2'] ?: 3000000);
        $nominal = (int) round($luas * $harga);
        $db->transStart();
        $donatur = $db->table('donatur')->where('nama', $nama)->get()->getRowArray();
        if ($donatur) {
            $donaturId = (int) $donatur['id'];
            $db->table('donatur')->where('id', $donaturId)->update(['alamat' => $in['alamat'] ?? $donatur['alamat']]);
        } else {
            $db->table('donatur')->insert(['nama' => $nama, 'alamat' => $in['alamat'] ?? '']);
            $donaturId = $db->insertID();
        }
        if ($db->table('wakaf')->where(['program_id' => $programId, 'donatur_id' => $donaturId])->countAllResults()) {
            $db->transRollback();
            return $this->gagal('Donatur ini sudah terdaftar di program');
        }
        $db->table('wakaf')->insert([
            'program_id' => $programId, 'donatur_id' => $donaturId, 'luas_m2' => $luas,
            'nominal' => $nominal, 'durasi_bulan' => $durasi, 'tanggal_mulai' => $mulai,
        ]);
        $wid = (int) $db->insertID();
        $this->jejak($db, 'Mendaftarkan donatur ' . $nama, $programId);
        $db->transComplete();
        return $db->transStatus()
            ? $this->response->setStatusCode(201)->setJSON(['id' => $wid, 'nominal' => $nominal])
            : $this->gagal('Gagal menyimpan', 500);
    }

    public function ubahDonatur(int $id)
    {
        $in = $this->request->getJSON(true) ?? [];
        $nama = trim((string) ($in['nama'] ?? ''));
        if ($nama === '') {
            return $this->gagal('Nama wajib diisi');
        }
        $db = db_connect();
        if (! $db->table('donatur')->where('id', $id)->countAllResults()) {
            return $this->gagal('Donatur tidak ditemukan', 404);
        }
        $db->table('donatur')->where('id', $id)->update(['nama' => $nama, 'alamat' => $in['alamat'] ?? '']);
        $pid = $db->table('wakaf')->select('program_id')->where('donatur_id', $id)->get()->getRow('program_id');
        $this->jejak($db, 'Mengubah data donatur ' . $nama, $pid);
        return $this->response->setJSON(['id' => $id]);
    }

    public function perpanjang(int $id)
    {
        $db = db_connect();
        $w = $db->table('wakaf')->where('id', $id)->get()->getRow();
        if (! $w) {
            return $this->gagal('Wakaf tidak ditemukan', 404);
        }
        $in = $this->request->getJSON(true) ?? [];
        $tambah = (int) ($in['tambah_bulan'] ?? 0);
        if ($tambah < 1 || $tambah > 120) {
            return $this->gagal('Tambahan bulan tidak valid');
        }
        $bayar = (int) $db->query('SELECT COALESCE(SUM(nominal),0) n FROM transaksi WHERE wakaf_id = ? AND batal_at IS NULL', [$id])->getRow()->n;
        if ($bayar >= (int) $w->nominal) {
            return $this->gagal('Wakaf sudah lunas');
        }
        $db->table('perpanjangan')->insert([
            'wakaf_id' => $id, 'tambah_bulan' => $tambah, 'alasan' => mb_substr((string) ($in['alasan'] ?? ''), 0, 255), 'user_id' => session('user_id'),
        ]);
        $pid = (int) $db->insertID();
        $this->jejak($db, 'Memperpanjang ' . $tambah . ' bulan', $w->program_id);
        return $this->response->setStatusCode(201)->setJSON(['id' => $pid]);
    }

    private function baris(int $id): ?array
    {
        $w = db_connect()->query('SELECT w.*, d.nama, d.alamat FROM wakaf w JOIN donatur d ON d.id = w.donatur_id WHERE w.id = ?', [$id])->getRow();
        if (! $w) {
            return null;
        }
        $durasi = Hitung::durasi($w);
        $bayar = (int) db_connect()->query('SELECT COALESCE(SUM(nominal),0) n FROM transaksi WHERE wakaf_id = ? AND batal_at IS NULL', [$id])->getRow()->n;
        return [
            'id' => (int) $w->id, 'nama' => $w->nama, 'alamat' => $w->alamat,
            'luas' => (float) $w->luas_m2, 'nominal' => (int) $w->nominal,
            'durasi' => $durasi, 'bulan_ke' => Hitung::bulanKe($w->tanggal_mulai, $durasi),
            'terbayar' => $bayar, 'sisa' => max(0, (int) $w->nominal - $bayar),
            'angsuran' => (int) round($w->nominal / max(1, $durasi)),
            'mulai' => $w->tanggal_mulai,
            'riwayat' => db_connect()->table('transaksi')->where('wakaf_id', $id)->where('batal_at', null)->orderBy('tanggal', 'DESC')->get()->getResultArray(),
        ];
    }
}
