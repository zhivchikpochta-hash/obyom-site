import { readFile } from 'node:fs/promises';
import { glob } from 'tinyglobby';
import { compileTemplate, parse } from '@vue/compiler-sfc';

const files = await glob([
  'pages/**/*.vue',
  'components/**/*.vue',
  'layouts/**/*.vue',
  'app.vue',
], { ignore: ['node_modules/**', '.nuxt/**', '.output/**'] });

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

function formatError(error) {
  return typeof error === 'string' ? error : error.message ?? String(error);
}
