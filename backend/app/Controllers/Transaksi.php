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
            return $this->response->setStatusCode(422)->setJSON($this->validator->getErrors());
        }
        $db = db_connect();
        $db->transStart();
        // kunci baris wakaf agar dua setoran bersamaan tidak melebihi sisa
        $w = $db->query('SELECT nominal, program_id FROM wakaf WHERE id = ? FOR UPDATE', [$in['wakaf_id']])->getRow();
        $bayar = (int) $db->query('SELECT COALESCE(SUM(nominal),0) n FROM transaksi WHERE wakaf_id = ? AND batal_at IS NULL FOR UPDATE', [$in['wakaf_id']])->getRow()->n;
        if (! $w || $in['nominal'] > $w->nominal - $bayar) {
            $db->transRollback();
            return $this->response->setStatusCode(422)->setJSON(['nominal' => 'Melebihi sisa tagihan']);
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
}
