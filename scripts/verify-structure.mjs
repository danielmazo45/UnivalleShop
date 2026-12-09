import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const services = ['user-services', 'catalog-service', 'order-service', 'payments-service',
  'search-service', 'recommendations-service', 'api-gateway'];
const missing = [];
for (const name of services) {
  for (const file of ['Dockerfile', 'package.json', 'src/app.module.ts', 'src/main.ts']) {
    const path = join(root, 'services', name, file);
    if (!existsSync(path)) missing.push(path);
  }
}
for (const file of ['docker-compose.yml','docker-compose.frontend.yml',
  'frontend/Dockerfile','frontend/nginx.conf','frontend/src/App.jsx']) {
  if (!existsSync(join(root,file))) missing.push(file);
}
const compose = readFileSync(join(root,'docker-compose.yml'),'utf8');
for (const name of services) if (!compose.includes(`  ${name}:`)) missing.push(`Compose: ${name}`);
for (const db of ['users','catalog','orders','payments','search','recommendations'])
  if (!compose.includes(`  mongo-${db}:`)) missing.push(`Compose DB: mongo-${db}`);
if (missing.length) { console.error('FALTAN:\n'+missing.join('\n')); process.exit(1); }
console.log('OK: siete aplicaciones backend + seis DB + frontend y archivos de Compose.');
