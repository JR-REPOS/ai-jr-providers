import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { existsSync } from 'node:fs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = resolve(root, 'src');
const exts = ['.js', '.mjs', '.jsx', '.ts', '.tsx'];

function resolvePath(name, sub) {
  const base = sub ? resolve(src, name, sub) : resolve(src, name);
  if (existsSync(base) && (base.endsWith('.js') || base.endsWith('.mjs') || base.endsWith('.jsx'))) return base;
  for (const e of exts) if (existsSync(base + e)) return base + e;
  const idx = resolve(base, 'index.js');
  if (existsSync(idx)) return idx;
  return base;
}

const aliasPlugin = {
  name: 'alias',
  setup(b) {
    const ns = ['components', 'pages', 'services', 'providers', 'storage', 'hooks', 'context', 'utils', 'constants', 'styles', 'layouts', 'app'];
    b.onResolve({ filter: /^@[^/]+(\/.*)?$/ }, (args) => {
      const m = args.path.match(/^@([^/]+)(\/(.*))?$/);
      const name = m[1];
      const sub = m[3];
      if (!ns.includes(name)) return undefined;
      const target = resolvePath(name, sub);
      return { path: target };
    });
  },
};

const result = await build({
  entryPoints: [resolve(root, 'scripts/smoke-entry.mjs')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  write: false,
  plugins: [aliasPlugin],
  logLevel: 'warning',
});

const code = result.outputFiles[0].text;
const dataUrl = 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
await import(dataUrl);
