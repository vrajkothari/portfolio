import { vitePlugin as remix } from '@remix-run/dev';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  define: {
    'import.meta.env.VITE_BUILD_YEAR': JSON.stringify(new Date().getFullYear().toString()),
  },
  server: { fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/private/**'] } },
  plugins: [remix({ serverModuleFormat: 'esm' }), tsconfigPaths()],
});
