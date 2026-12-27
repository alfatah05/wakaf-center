<?php

namespace App\Controllers;

use CodeIgniter\Controller;
use CodeIgniter\HTTP\CLIRequest;
use CodeIgniter\HTTP\IncomingRequest;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use Psr\Log\LoggerInterface;

/**
 * BaseController provides a convenient place for loading components
 * and performing functions that are needed by all your controllers.
 *
 * Extend this class in any new controllers:
 * ```
 *     class Home extends BaseController
 * ```
 *
 * For security, be sure to declare any new methods as protected or private.
 */
abstract class BaseController extends Controller
{
    /**
     * Be sure to declare properties for any property fetch you initialized.
     * The creation of dynamic property is deprecated in PHP 8.2.
     */

    // protected $session;

    /**
     * @param CLIRequest|IncomingRequest $request
     *
     * @return void
     */
    public function initController(RequestInterface $request, ResponseInterface $response, LoggerInterface $logger)
    {
        // Load here all helpers you want to be available in your controllers that extend BaseController.
        // Caution: Do not put the this below the parent::initController() call below.
        // $this->helpers = ['form', 'url'];

        // Caution: Do not edit this line.
        parent::initController($request, $response, $logger);
    }

    protected function gagal(string $pesan, int $kode = 422)
    {
        return $this->response->setStatusCode($kode)->setJSON(['pesan' => $pesan]);
    }

    protected function jejak($db, string $aksi, $programId = null): void
    {
        $db->table('audit_log')->insert([
            'user_id' => session('user_id'),
            'program_id' => $programId,
            'aksi' => $aksi,
        ]);
    }

    protected function gambar(?string $data): ?string
    {
        if ($data === null || $data === '') {
            return null;
        }
        if (! preg_match('#^data:image/(jpeg|png|webp);base64,#', $data)) {
            throw new \InvalidArgumentException('Gambar harus JPG, PNG, atau WebP');
        }
        $bin = base64_decode(substr($data, (int) strpos($data, ',') + 1), true);
        if ($bin === false || strlen($bin) < 32 || strlen($bin) > 2_000_000) {
            throw new \InvalidArgumentException('Ukuran gambar maksimal 2 MB');
        }
        $info = @getimagesizefromstring($bin);
        $jenis = [IMAGETYPE_JPEG => 'jpg', IMAGETYPE_PNG => 'png', IMAGETYPE_WEBP => 'webp'];
        if (! $info || ! isset($jenis[$info[2]])) {
            throw new \InvalidArgumentException('Berkas bukan gambar yang valid');
        }
        $nama = bin2hex(random_bytes(16)) . '.' . $jenis[$info[2]];
        $dir = WRITEPATH . 'uploads';
        if (! is_dir($dir) && ! mkdir($dir, 0755, true) && ! is_dir($dir)) {
            throw new \RuntimeException('Folder unggahan tidak bisa dibuat');
        }
        if (file_put_contents($dir . DIRECTORY_SEPARATOR . $nama, $bin) === false) {
            throw new \RuntimeException('Gambar gagal disimpan');
        }
        return $nama;
    }

    protected function pastikanKolomDonasi(): void
    {
        static $siap = false;
        if ($siap) {
            return;
        }
        $db = db_connect();
        if (! $db->fieldExists('nama', 'donasi')) {
            $db->query("ALTER TABLE donasi ADD nama VARCHAR(150) NOT NULL DEFAULT '' AFTER program_id");
        }
        $siap = true;
    }
}
