import { cpSync, rmSync, mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';

const raiz = new URL('..', import.meta.url).pathname;
const www = raiz + 'www/';
const config = JSON.parse(readFileSync(raiz + 'app/config.json', 'utf8'));
config.push = existsSync(raiz + 'android/app/google-services.json');

rmSync(www, { recursive: true, force: true });
mkdirSync(www);
for (const f of ['index.html', 'style.css', 'manifest.json', 'privacidad.html', 'terminos.html', 'borrar-cuenta.html', 'nueva-clave.html']) cpSync(raiz + f, www + f);
for (const d of ['js', 'assets', 'icons', 'vendor']) cpSync(raiz + d, www + d, { recursive: true });

await build({
  entryPoints: [raiz + 'app/puente.js'],
  bundle: true,
  format: 'esm',
  minify: true,
  platform: 'browser',
  target: 'chrome100',
  define: { __CONFIG__: JSON.stringify(config) },
  outfile: www + 'vendor/nativo.js'
});

const manifiesto = raiz + 'android/app/src/main/AndroidManifest.xml';
if (existsSync(manifiesto)) {
  const xml = readFileSync(manifiesto, 'utf8').replace(/(com\.google\.android\.gms\.ads\.APPLICATION_ID"\s+android:value=")[^"]*/, `$1${config.admobAppId}`);
  writeFileSync(manifiesto, xml);
}
console.log(`www listo (push ${config.push ? 'sí' : 'no'}, anuncios ${config.admobPruebas ? 'de prueba' : 'reales'})`);
