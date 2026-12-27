<?php
namespace App\Controllers;

class Laporan extends BaseController
{
    public function show(int $id)
    {
        $db = db_connect();
        $p = $db->table('programs')->where('id', $id)->get()->getRowArray();
        if (! $p) {
            return $this->gagal('Program tidak ditemukan', 404);
        }
        $rows = $db->query('SELECT d.nama, d.alamat, w.luas_m2, w.nominal,
            (SELECT COALESCE(SUM(nominal),0) FROM transaksi t WHERE t.wakaf_id = w.id AND t.batal_at IS NULL) terbayar
            FROM wakaf w JOIN donatur d ON d.id = w.donatur_id WHERE w.program_id = ? ORDER BY w.id', [$id])->getResultArray();
        if ($this->request->getGet('format') === 'csv') {
            $csv = "Nama;Alamat;Luas;Nominal;Terbayar;Sisa\n";
            foreach ($rows as $r) {
                $sisa = max(0, (int) $r['nominal'] - (int) $r['terbayar']);
                $csv .= '"' . str_replace('"', '""', $r['nama']) . '";"' . str_replace('"', '""', (string) $r['alamat']) . '";' . $r['luas_m2'] . ';' . $r['nominal'] . ';' . $r['terbayar'] . ';' . $sisa . "\n";
            }
            return $this->response->setHeader('Content-Type', 'text/csv; charset=utf-8')->setHeader('Content-Disposition', 'attachment; filename="laporan-wakaf.csv"')->setBody("\xEF\xBB\xBF" . $csv);
        }
        $terkumpul = (int) $db->query('SELECT COALESCE(SUM(t.nominal),0) n FROM transaksi t JOIN wakaf w ON w.id = t.wakaf_id WHERE w.program_id = ? AND t.batal_at IS NULL', [$id])->getRow()->n
            + (int) $db->query('SELECT COALESCE(SUM(nominal),0) n FROM donasi WHERE program_id = ? AND deleted_at IS NULL', [$id])->getRow()->n;
        $keluar = (int) $db->query('SELECT COALESCE(SUM(nominal),0) n FROM pengeluaran WHERE program_id = ? AND deleted_at IS NULL', [$id])->getRow()->n;
        return $this->response->setJSON(['baris' => $rows, 'terkumpul' => $terkumpul, 'pengeluaran' => $keluar, 'saldo' => $terkumpul - $keluar]);
    }
}
