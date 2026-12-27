<?php
namespace App\Libraries;

/** Semua rumus di docs/BREAKDOWN.md dikumpulkan di sini. */
class Hitung
{
    public static function program(array $p): array
    {
        $db = db_connect();
        $id = $p['id'];
        $w = $db->query('SELECT COUNT(*) donatur, COALESCE(SUM(w.luas_m2),0) luas, COALESCE(SUM(t.bayar),0) masuk,
            COALESCE(SUM(GREATEST(CAST(w.nominal AS SIGNED) - COALESCE(t.bayar,0), 0)),0) belum
            FROM wakaf w LEFT JOIN (SELECT wakaf_id, SUM(nominal) bayar FROM transaksi WHERE batal_at IS NULL GROUP BY wakaf_id) t
            ON t.wakaf_id = w.id WHERE w.program_id = ?', [$id])->getRowArray();
        $sum = static fn (string $tabel) => (int) $db->query("SELECT COALESCE(SUM(nominal),0) n FROM $tabel WHERE program_id = ? AND deleted_at IS NULL", [$id])->getRow()->n;
        $donasi = $sum('donasi');
        $keluar = $sum('pengeluaran');
        $target = (int) $p['target_dana'];
        $kumpul = (int) $w['masuk'] + $donasi;

        return $p + [
            'jumlah_donatur' => (int) $w['donatur'],
            'wakaf_diterima' => (int) $w['masuk'],
            'donasi' => $donasi,
            'terkumpul' => $kumpul,
            'belum_dibayar' => (int) $w['belum'],
            'kekurangan' => max(0, $target - $kumpul - (int) $w['belum']),
            'persen' => $target ? (int) round($kumpul / $target * 100) : 0,
            'pengeluaran' => $keluar,
            'saldo' => $kumpul - $keluar,
            'luas_diwakafkan' => (float) $w['luas'],
            'luas_sisa' => max(0, (float) $p['target_luas'] - (float) $w['luas']),
            'masuk_bulan_ini' => self::masukBulanIni((int) $id),
        ];
    }

    public static function bulanKe(string $mulai, int $durasi): int
    {
        $a = new \DateTimeImmutable(substr($mulai, 0, 10));
        $b = new \DateTimeImmutable('today');
        $n = ((int) $b->format('Y') - (int) $a->format('Y')) * 12 + ((int) $b->format('n') - (int) $a->format('n')) + 1;
        return max(1, min(max(1, $durasi), $n));
    }

    public static function durasi(object $w): int
    {
        $tambah = (int) db_connect()->query('SELECT COALESCE(SUM(tambah_bulan),0) n FROM perpanjangan WHERE wakaf_id = ?', [$w->id])->getRow()->n;
        return (int) $w->durasi_bulan + $tambah;
    }

    public static function masukBulanIni(int $programId): int
    {
        $db = db_connect();
        $awal = date('Y-m-01');
        $akhir = date('Y-m-t');
        $trx = (int) $db->query('SELECT COALESCE(SUM(t.nominal),0) n FROM transaksi t JOIN wakaf w ON w.id = t.wakaf_id WHERE w.program_id = ? AND t.batal_at IS NULL AND t.tanggal BETWEEN ? AND ?', [$programId, $awal, $akhir])->getRow()->n;
        $don = (int) $db->query('SELECT COALESCE(SUM(nominal),0) n FROM donasi WHERE program_id = ? AND deleted_at IS NULL AND tanggal BETWEEN ? AND ?', [$programId, $awal, $akhir])->getRow()->n;
        return $trx + $don;
    }

    /** 12 angka juta Rp, Januari–Desember tahun berjalan. */
    public static function grafik(int $programId, int $tahun): array
    {
        $db = db_connect();
        $wakaf = array_fill(0, 12, 0);
        $donasi = array_fill(0, 12, 0);
        $baris = $db->query('SELECT MONTH(t.tanggal) b, SUM(t.nominal) n FROM transaksi t JOIN wakaf w ON w.id = t.wakaf_id WHERE w.program_id = ? AND t.batal_at IS NULL AND YEAR(t.tanggal) = ? GROUP BY MONTH(t.tanggal)', [$programId, $tahun])->getResultArray();
        foreach ($baris as $r) {
            $wakaf[(int) $r['b'] - 1] = round($r['n'] / 1e6, 4);
        }
        $baris = $db->query('SELECT MONTH(tanggal) b, SUM(nominal) n FROM donasi WHERE program_id = ? AND deleted_at IS NULL AND YEAR(tanggal) = ? GROUP BY MONTH(tanggal)', [$programId, $tahun])->getResultArray();
        foreach ($baris as $r) {
            $donasi[(int) $r['b'] - 1] = round($r['n'] / 1e6, 4);
        }
        return ['wakaf' => $wakaf, 'donasi' => $donasi];
    }

    public static function url(?string $nama): ?string
    {
        return $nama ? '/api/berkas/' . $nama : null;
    }
}
