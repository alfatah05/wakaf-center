export default {
  base: '/admin/',
  server: { port: 5173, proxy: { '/api': { target: 'http://localhost:8080', rewrite: p => p.replace(/^\/api/, '') } } }
};
