<?php
namespace App\Controllers;

class Transaksi extends BaseController
{
    public function create()
    {
        $in = $this->request->getJSON(true) ?? [];
        if (! $this->validateData($in, [
            'wakaf_id' => 'required|is_natural_no_zero',
            'nominal' => 'required|is_natural_no_zero',
            'tanggal' => 'required|valid_date[Y-m-d]',
            'metode' => 'required|in_list[tunai,transfer]',
            'catatan' => 'permit_empty|max_length[255]',
        ])) {
            return $this->gagal('Data pemasukan tidak lengkap');
        }
        $in['nominal'] = (int) $in['nominal'];
        $db = db_connect();
        $db->transStart();
        $w = $db->query('SELECT nominal, program_id FROM wakaf WHERE id = ? FOR UPDATE', [$in['wakaf_id']])->getRow();
        $db->query('SELECT id FROM transaksi WHERE wakaf_id = ? AND batal_at IS NULL FOR UPDATE', [$in['wakaf_id']]);
        $bayar = (int) $db->query('SELECT COALESCE(SUM(nominal),0) n FROM transaksi WHERE wakaf_id = ? AND batal_at IS NULL', [$in['wakaf_id']])->getRow()->n;
        if (! $w || $in['nominal'] > (int) $w->nominal - $bayar) {
            $db->transRollback();
            return $this->gagal('Melebihi sisa tagihan');
        }
        $db->table('transaksi')->insert([
            'wakaf_id' => $in['wakaf_id'], 'nominal' => $in['nominal'], 'tanggal' => $in['tanggal'],
            'metode' => $in['metode'], 'catatan' => $in['catatan'] ?? null, 'user_id' => session('user_id'),
        ]);
        $id = $db->insertID();
        $db->table('audit_log')->insert(['user_id' => session('user_id'), 'program_id' => $w->program_id, 'aksi' => 'Mencatat pemasukan Rp' . number_format($in['nominal'], 0, ',', '.')]);
        $db->transComplete();
        return $db->transStatus() ? $this->response->setStatusCode(201)->setJSON(['id' => $id]) : $this->response->setStatusCode(500);
    }

    public function show(int $id)
    {
        $t = db_connect()->query('SELECT t.*, d.nama, d.alamat, p.nama program, u.nama pencatat, w.nominal pokok
            FROM transaksi t JOIN wakaf w ON w.id = t.wakaf_id JOIN donatur d ON d.id = w.donatur_id
            JOIN programs p ON p.id = w.program_id JOIN users u ON u.id = t.user_id WHERE t.id = ?', [$id])->getRowArray();
        if (! $t) {
            return $this->gagal('Transaksi tidak ditemukan', 404);
        }
        $sisa = max(0, (int) $t['pokok'] - (int) db_connect()->query('SELECT COALESCE(SUM(nominal),0) n FROM transaksi WHERE wakaf_id = ? AND batal_at IS NULL', [$t['wakaf_id']])->getRow()->n);
        $t['sisa'] = $sisa;
        $t['referensi'] = 'WKF-' . str_replace('-', '', $t['tanggal']) . '-' . $t['id'];
        return $this->response->setJSON($t);
    }

    public function batal(int $id)
    {
        $db = db_connect();
        $in = $this->request->getJSON(true) ?? [];
        $alasan = trim((string) ($in['alasan'] ?? ''));
        if ($alasan === '') {
            return $this->gagal('Alasan pembatalan wajib diisi');
        }
        $db->transStart();
        $t = $db->query('SELECT t.*, w.program_id FROM transaksi t JOIN wakaf w ON w.id = t.wakaf_id WHERE t.id = ? FOR UPDATE', [$id])->getRow();
        if (! $t || $t->batal_at) {
            $db->transRollback();
            return $this->gagal($t ? 'Transaksi sudah dibatalkan' : 'Transaksi tidak ditemukan', $t ? 422 : 404);
        }
        $db->table('transaksi')->where('id', $id)->update(['batal_at' => date('Y-m-d H:i:s'), 'batal_alasan' => mb_substr($alasan, 0, 255)]);
        $this->jejak($db, 'Membatalkan transaksi Rp' . number_format((int) $t->nominal, 0, ',', '.'), $t->program_id);
        $db->transComplete();
        return $db->transStatus() ? $this->response->setJSON(['ok' => true]) : $this->gagal('Gagal menyimpan', 500);
    }
}
