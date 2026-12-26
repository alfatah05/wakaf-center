<?php
namespace App\Controllers;
use App\Libraries\Hitung;

class Programs extends BaseController
{
    public function index()
    {
        $rows = db_connect()->table('programs')->get()->getResultArray();
        return $this->response->setJSON(array_map([Hitung::class, 'program'], $rows));
    }

    public function show(int $id)
    {
        $p = db_connect()->table('programs')->where('id', $id)->get()->getRowArray();
        return $p ? $this->response->setJSON(Hitung::program($p)) : $this->response->setStatusCode(404);
    }
}
