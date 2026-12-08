import { describe, expect, it } from 'vitest';
import { calculatePayableFee } from './fees.js';

describe('calculatePayableFee', () => {
  it('uses the full consultation fee for in-person visits', () => {
    expect(calculatePayableFee(500, 'in-person')).toBe(500);
  });

  it('uses 80 percent rounded to the nearest rupee for video visits', () => {
    expect(calculatePayableFee(501, 'video')).toBe(401);
  });
});
