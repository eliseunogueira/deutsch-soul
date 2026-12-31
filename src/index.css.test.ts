import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('Theme and Typography Foundation', () => {
  it('defines custom colors for the Modern Lexicon theme', () => {
    const cssContent = fs.readFileSync(path.resolve(__dirname, 'index.css'), 'utf-8');
    expect(cssContent).toContain('--color-canvas: #F8F6F2');
    expect(cssContent).toContain('--color-text-main: #1A1D1A');
    expect(cssContent).toContain('--color-brand: #3A5A40');
  });

  it('defines custom font families in theme', () => {
    const cssContent = fs.readFileSync(path.resolve(__dirname, 'index.css'), 'utf-8');
    expect(cssContent).toContain('--font-serif');
    expect(cssContent).toContain('EB Garamond');
  });
});
