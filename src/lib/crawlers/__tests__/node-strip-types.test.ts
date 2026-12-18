import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';

const SCRIPT_RUNTIME_MODULES = [
  './src/lib/crawlers/lottedfs.ts',
  './src/lib/crawlers/missha.ts',
  './src/lib/crawlers/daisomall.ts',
  './src/lib/storage/json-store.ts',
  './src/lib/translation/translator.ts',
  './src/lib/git/publisher.ts',
  './src/lib/i18n/exchange-rates.ts',
];

describe('Node --experimental-strip-types script compatibility', () => {
  it('loads all crawler and script runtime modules without tsconfig alias errors', () => {
    const code = `await Promise.all(${JSON.stringify(SCRIPT_RUNTIME_MODULES)}.map((m) => import(m)));`;
    const run = () =>
      execFileSync(process.execPath, ['--experimental-strip-types', '--input-type=module', '-e', code], {
        cwd: process.cwd(),
        encoding: 'utf8',
        stdio: 'pipe',
      });

    expect(run).not.toThrow();
  });
});
