<?php
namespace App\Commands;
use CodeIgniter\CLI\BaseCommand;
use CodeIgniter\CLI\CLI;

class BuatAdmin extends BaseCommand
{
    protected $group = 'Wakaf';
    protected $name = 'admin:buat';
    protected $description = 'Membuat akun admin';

    public function run(array $params)
    {
        $u = CLI::prompt('Username', null, 'required');
        $db = db_connect();
        if ($db->table('users')->where('username', $u)->countAllResults()) {
            CLI::error('Username sudah dipakai');
            return;
        }
        $p = CLI::prompt('Password (min 8)', null, 'required|min_length[8]');
        $db->table('users')->insert(['username' => $u, 'nama' => 'Admin', 'password_hash' => password_hash($p, PASSWORD_DEFAULT)]);
        CLI::write('Admin dibuat', 'green');
    }
}
