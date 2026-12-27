<?php
namespace App\Database\Seeds;
use CodeIgniter\Database\Seeder;

/** 14 donatur contoh dari mockup. Jalankan setelah admin:buat. */
class WakafSeeder extends Seeder
{
    public function run()
    {
        $db = $this->db;
        $user = $db->table('users')->orderBy('id')->get()->getRowArray();
        if (! $user) {
            throw new \RuntimeException('Buat admin dulu: php spark admin:buat');
        }
        $program = $db->table('programs')->orderBy('id')->get()->getRowArray();
        if (! $program) {
            throw new \RuntimeException('Program belum ada. Impor database/schema.sql');
        }
        $pid = (int) $program['id'];
        $uid = (int) $user['id'];
        $ids = array_column($db->table('wakaf')->select('id')->where('program_id', $pid)->get()->getResultArray(), 'id');
        if ($ids) {
            $db->table('transaksi')->whereIn('wakaf_id', $ids)->delete();
            $db->table('perpanjangan')->whereIn('wakaf_id', $ids)->delete();
            $db->table('wakaf')->where('program_id', $pid)->delete();
        }
        $db->table('donasi')->where('program_id', $pid)->delete();
        $db->table('pengeluaran')->where('program_id', $pid)->delete();
        $orang = [
            ['BPK. NANANG', 'RT 005/020', 2, 6000000, 500000],
            ['BPK. HERI W', 'RT 002/020', 2, 6000000, 500000],
            ['BPK. UMAM', 'RT 005/020', 2, 6000000, 500000],
            ['BPK. YUSUP', 'RT 005/020', 1, 3000000, 250000],
            ['USTAZD IDRIS', 'RT 001/020', 3, 9000000, 750000],
            ['USTAZD EEF S', 'RT 005/020', 1, 3000000, 250000],
            ['BPK. SUTADI', 'RT 002/020', 1, 3000000, 250000],
            ['USTAZD A. YANI', 'RT 002/020', 1, 3000000, 250000],
            ['USTAZD DALIMUN', 'RT 004/020', 1, 3000000, 250000],
            ['BPK. SUROSO', 'RT 003/020', 1, 3000000, 250000],
            ['BPK. SUGENG', 'RT 001/020', 2, 6000000, 500000],
            ['BPK. PARLAN UP', 'RT 004/020', 3, 9000000, 750000],
            ['BPK. MUSTOFA', 'RT 006/020', 1, 3000000, 250000],
            ['IBU. DIAN', 'RT 006/020', 1, 3000000, 250000],
        ];
        foreach ($orang as [$nama, $alamat, $luas, $nominal, $bayar]) {
            $ada = $db->table('donatur')->where('nama', $nama)->get()->getRowArray();
            if ($ada) {
                $did = (int) $ada['id'];
                $db->table('donatur')->where('id', $did)->update(['alamat' => $alamat]);
            } else {
                $db->table('donatur')->insert(['nama' => $nama, 'alamat' => $alamat]);
                $did = $db->insertID();
            }
            $db->table('wakaf')->insert([
                'program_id' => $pid, 'donatur_id' => $did, 'luas_m2' => $luas, 'nominal' => $nominal,
                'durasi_bulan' => 12, 'tanggal_mulai' => '2026-12-01',
            ]);
            $wid = $db->insertID();
            $db->table('transaksi')->insert([
                'wakaf_id' => $wid, 'tanggal' => '2026-12-20', 'nominal' => $bayar, 'metode' => 'tunai', 'user_id' => $uid,
            ]);
        }
        $db->table('donasi')->insert([
            'program_id' => $pid, 'nama' => 'Hamba Allah', 'tanggal' => '2026-12-20', 'nominal' => 1500000, 'sumber' => 'lain', 'catatan' => 'Donasi', 'user_id' => $uid,
        ]);
        $db->table('programs')->where('id', $pid)->update([
            'harga_per_m2' => 3000000, 'status' => 'aktif', 'tampil_publik' => 1, 'created_at' => '2026-12-01 00:00:00',
        ]);
    }
}
