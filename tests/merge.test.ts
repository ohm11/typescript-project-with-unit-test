import { merge } from '../src/merge';

describe('merge(collection_1, collection_2, collection_3)', () => {

  // ── Basic ────────────────────────────────────────────────────────────────

  test('merges three typical arrays into sorted ascending array', () => {
    const c1 = [1, 4, 7];   // ascending
    const c2 = [9, 6, 3];   // descending
    const c3 = [2, 5, 8];   // ascending
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test('handles arrays with duplicate values', () => {
    const c1 = [1, 3, 3];
    const c2 = [5, 3, 1];
    const c3 = [2, 3, 4];
    expect(merge(c1, c2, c3)).toEqual([1, 1, 2, 3, 3, 3, 3, 4, 5]);
  });

  test('handles arrays of different lengths', () => {
    const c1 = [10, 20];
    const c2 = [50, 30];
    const c3 = [5, 15, 25, 35];
    expect(merge(c1, c2, c3)).toEqual([5, 10, 15, 20, 25, 30, 35, 50]);
  });

  // ── Edge: empty ──────────────────────────────────────────────────────────

  test('all three arrays empty', () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test('only collection_1 has elements', () => {
    expect(merge([1, 2, 3], [], [])).toEqual([1, 2, 3]);
  });

  test('only collection_2 has elements (descending)', () => {
    expect(merge([], [5, 3, 1], [])).toEqual([1, 3, 5]);
  });

  test('only collection_3 has elements', () => {
    expect(merge([], [], [2, 4, 6])).toEqual([2, 4, 6]);
  });

  test('single element arrays', () => {
    expect(merge([3], [7], [1])).toEqual([1, 3, 7]);
  });

  // ── Edge: special values ─────────────────────────────────────────────────

  test('all elements are the same value', () => {
    expect(merge([5, 5], [5, 5], [5, 5])).toEqual([5, 5, 5, 5, 5, 5]);
  });

  test('handles negative numbers', () => {
    const c1 = [-5, -3, -1];
    const c2 = [4, 0, -2];
    const c3 = [-4, 2, 6];
    expect(merge(c1, c2, c3)).toEqual([-5, -4, -3, -2, -1, 0, 2, 4, 6]);
  });

  test('arrays containing zeros', () => {
    expect(merge([0, 0], [0, 0], [0])).toEqual([0, 0, 0, 0, 0]);
  });

  // ── Correctness guarantee ────────────────────────────────────────────────

  test('result is non-decreasing order', () => {
    const c1 = [2, 8, 14, 20];
    const c2 = [18, 12, 6, 0];
    const c3 = [1, 5, 9, 13, 17];
    const result = merge(c1, c2, c3);

    for (let i = 0; i < result.length - 1; i++) {
      expect(result[i]).toBeLessThanOrEqual(result[i + 1]);
    }
    expect(result.length).toBe(c1.length + c2.length + c3.length);
  });

  // ── No sort() check ──────────────────────────────────────────────────────

  test('source code does not use .sort()', () => {
    const fs   = require('fs');
    const path = require('path');
    const source: string = fs.readFileSync(
      path.resolve(__dirname, '../src/merge.ts'),
      'utf8'
    );
    expect(source).not.toMatch(/\.sort\s*\(/);
  });
});