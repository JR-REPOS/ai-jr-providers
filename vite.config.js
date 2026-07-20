import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('./src', import.meta.url));
const alias = (name) => ({ find: new RegExp(`^@${name}$`), replacement: `${src}/${name}` });
const aliasSub = (name) => ({ find: new RegExp(`^@${name}/(.*)`), replacement: `${src}/${name}/$1` });

const namespaces = ['components', 'pages', 'services', 'providers', 'storage', 'hooks', 'context', 'utils', 'constants', 'styles', 'layouts', 'app'];

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      ...namespaces.flatMap((n) => [alias(n), aliasSub(n)]),
      { find: /^@$/, replacement: src },
    ],
  },
  base: '/ai-jr-providers/',
  server: { host: true, port: 5173 },
});
