import { describe, it, expect } from 'vitest';
const { getOpenSpecHome } = require('../lib/detect');

describe('detect.getOpenSpecHome', () => {
  it('should return a string path', () => {
    const home = getOpenSpecHome();
    expect(typeof home).toBe('string');
  });
});
