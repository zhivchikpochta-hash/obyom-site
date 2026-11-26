import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const libraryRoot = resolve(root, 'public/library');
const packageJson = JSON.parse(await readFile(resolve(root, '..', 'obyom', 'package.json'), 'utf8').catch(() => '{}'));
const version = process.env.OBYOM_LIBRARY_VERSION || packageJson.version || '0.1.0';
const sourceRoot = resolve(root, '..', 'obyom');
const sourceBundle = resolve(sourceRoot, 'dist/package/index.js');
const sourceTypes = resolve(sourceRoot, 'dist/types/index.d.ts');
const versionRoot = resolve(libraryRoot, version);

await mkdir(versionRoot, { recursive: true });
await cp(sourceBundle, resolve(versionRoot, 'obyom-3d.js'));
await cp(sourceTypes, resolve(versionRoot, 'index.d.ts'));
await writeFile(resolve(versionRoot, 'package.json'), `${JSON.stringify({ name: 'obyom-3d', version, type: 'module', main: './obyom-3d.js', types: './index.d.ts' }, null, 2)}\n`);

const manifest = {
  name: 'obyom-3d',
  stable: version,
  latest: version,
  versions: [version],
  entry: `/library/${version}/obyom-3d.js`,
};
await writeFile(resolve(libraryRoot, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
await mkdir(resolve(libraryRoot, 'latest'), { recursive: true });
await cp(resolve(versionRoot, 'obyom-3d.js'), resolve(libraryRoot, 'latest/obyom-3d.js'));
await cp(resolve(versionRoot, 'index.d.ts'), resolve(libraryRoot, 'latest/index.d.ts'));
await cp(resolve(versionRoot, 'package.json'), resolve(libraryRoot, 'latest/package.json'));

console.log(`Published OBYOM ${version} to public/library/${version}`);