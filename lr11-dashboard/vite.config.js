import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const { TASK_API_URL } = loadEnv(mode, process.cwd(), 'TASK_');
  const proxy = { '/api': TASK_API_URL ?? 'http://127.0.0.1:4232' };
  return { plugins: [react()], server: { proxy }, preview: { proxy } };
});
