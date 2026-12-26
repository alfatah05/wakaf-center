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
        ];
    }
}
