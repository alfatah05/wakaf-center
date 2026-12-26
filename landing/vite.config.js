export default {
  base: '/',
  server: { port: 5174, proxy: { '/api': { target: 'http://localhost:8080', rewrite: p => p.replace(/^\/api/, '') } } }
};
