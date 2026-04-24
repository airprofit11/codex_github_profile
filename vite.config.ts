import { basename } from 'node:path';

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const repoName = basename(process.cwd());

export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? `/${repoName}/` : '/',
});

