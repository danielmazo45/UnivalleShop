import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, relative, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const srcRoot = join(root, 'services');
const issues = [];
function* walk(dir) {
  if (!existsSync(dir)) return;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, e.name);
    if (e.isDirectory() && !['node_modules', 'dist'].includes(e.name)) yield* walk(path);
    else if (e.isFile() && e.name.endsWith('.ts') && !e.name.endsWith('.spec.ts')) yield path;
  }
}
let inspected = 0;
for (const path of walk(srcRoot)) {
  const rel = relative(srcRoot, path).replaceAll('\\', '/');
  const internal = /\/(domain|application)\//.test(rel);
  if (!internal) continue;
  inspected++;
  const code = readFileSync(path, 'utf8');
  const imports = [...code.matchAll(/(?:from\s+|import\s*)['"]([^'"]+)['"]/g)].map(m => m[1]);
  for (const mod of imports) {
    if (!mod.startsWith('.')) issues.push(`${rel} importa dependencia externa: ${mod}`);
    else {
      const dest = resolve(dirname(path), mod);
      if (dest.replaceAll('\\', '/').includes('/infrastructure/'))
        issues.push(`${rel} importa infraestructura: ${mod}`);
    }
  }
}
console.log(`Revisadas ${inspected} unidades de dominio/aplicacion.`);
if (issues.length) { console.error(issues.join('\n')); process.exit(1); }
console.log('OK: sin imports externos ni dependencias a infraestructura en dominio/aplicacion.');
