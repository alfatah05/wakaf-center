<?php
namespace App\Filters;
use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;

class Login implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        // header khusus pada request tulis mencegah CSRF dari situs lain
        if (! $request->is('get') && $request->getHeaderLine('X-Requested-With') !== 'XMLHttpRequest') {
            return service('response')->setStatusCode(403);
        }
        if (! session('user_id')) {
            return service('response')->setStatusCode(401)->setJSON(['pesan' => 'Belum masuk']);
        }
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null) {}
}
