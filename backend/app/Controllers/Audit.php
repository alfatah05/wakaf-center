<?php
namespace App\Controllers;

class Audit extends BaseController
{
    public function index()
    {
        $pid = (int) $this->request->getGet('program_id');
        $sql = 'SELECT a.id, a.aksi, a.created_at, a.program_id, u.nama FROM audit_log a JOIN users u ON u.id = a.user_id';
        $bind = [];
        if ($pid) {
            $sql .= ' WHERE a.program_id = ?';
            $bind[] = $pid;
        }
        $sql .= ' ORDER BY a.id DESC LIMIT 200';
        return $this->response->setJSON(db_connect()->query($sql, $bind)->getResultArray());
    }
}
