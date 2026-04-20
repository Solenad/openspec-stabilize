import { describe, it, expect } from 'vitest';
const { ensureDir, copyWithConflict } = require('../lib/install');

describe('install module', () => {
  it('ensureDir creates a directory', () => {
    const tempDir = './tmp-test-dir';
    ensureDir(tempDir);
    const exists = require('fs').existsSync(tempDir);
    expect(exists).toBe(true);
    // cleanup
    require('fs').rmSync(tempDir, { recursive: true, force: true });
  });
});
