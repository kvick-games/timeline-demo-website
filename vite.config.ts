import react from '@vitejs/plugin-react';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'timeline-demo-website';
  const isUserOrOrgPage = repoName.endsWith('.github.io');
  const base = env.VITE_BASE_PATH ?? (mode === 'production' ? (isUserOrOrgPage ? '/' : `/${repoName}/`) : '/');

  return {
    base,
    plugins: [react()],
  };
});
