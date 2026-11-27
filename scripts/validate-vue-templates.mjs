import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { compileTemplate, parse } from '@vue/compiler-sfc';

const roots = ['pages', 'components', 'layouts'];
const files = [];

for (const root of roots) await collectVueFiles(root);
if (await exists('app.vue')) files.push('app.vue');

const failures = [];

for (const filename of files.sort()) {
  const source = await readFile(filename, 'utf8');
  const parsed = parse(source, { filename });

  for (const error of parsed.errors) {
    failures.push(`${filename}: ${formatError(error)}`);
  }

  if (!parsed.descriptor.template) continue;

  const result = compileTemplate({
    source: parsed.descriptor.template.content,
    filename,
    id: `validate-${filename}`,
    compilerOptions: { mode: 'module' },
  });

  for (const error of result.errors) {
    failures.push(`${filename}: ${formatError(error)}`);
  }
}

if (failures.length > 0) {
  console.error('Vue template validation failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Vue template validation passed (${files.length} files).`);

async function collectVueFiles(root) {
  if (!(await exists(root))) return;
  for (const entry of await readdir(root, { withFileTypes: true })) {
    const path = join(root, entry.name);
    if (entry.isDirectory()) await collectVueFiles(path);
    else if (entry.isFile() && path.endsWith('.vue')) files.push(relative('.', path));
  }
}

async function exists(path) {
  try {
    await readFile(path, { encoding: 'utf8' });
    return true;
  } catch {
    try {
      await readdir(path);
      return true;
    } catch {
      return false;
    }
  }
}

function formatError(error) {
  return typeof error === 'string' ? error : error.message ?? String(error);
}
