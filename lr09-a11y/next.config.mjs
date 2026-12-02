export default {
  poweredByHeader: false,
  experimental: { cpus: 2 },
  async rewrites() {
    const api = process.env.DEVFLOW_API_URL ?? 'http://127.0.0.1:4128';
    return [{ source: '/api/contact', destination: `${api}/api/contact` }];
  },
};
