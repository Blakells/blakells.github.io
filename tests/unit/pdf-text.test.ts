import { describe, expect, it } from 'vitest';
import { checkResumePdf } from '../../scripts/lib/pdf-text.mjs';

const good = [
  'Blake Bailey',
  'SUMMARY',
  'CERTIFICATION & EDUCATION',
  'TECHNICAL SKILLS',
  'TECHNICAL EXPERIENCE & PROJECTS',
  'SECURITY PRACTICE & ACTIVITIES',
].join('\n');

describe('checkResumePdf', () => {
  it('accepts a one-page resume with every heading, in any case', () => {
    expect(checkResumePdf({ pages: 1, text: good })).toEqual([]);
  });

  it('rejects a PDF without text', () => {
    expect(checkResumePdf({ pages: 1, text: '  ' })).toContain('the PDF has no extractable text');
  });

  it('rejects a PDF longer than one page', () => {
    expect(checkResumePdf({ pages: 2, text: good })).toContain('the PDF runs to 2 pages (limit 1)');
  });

  it('names each missing heading', () => {
    expect(checkResumePdf({ pages: 1, text: 'Blake Bailey' })).toContain('the PDF text lacks "Certification & Education"');
  });
});
