import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCappedParallax,
  calculateScrollProgress,
  getStaggerDelay,
} from './scrollAnimation';

test('calculateScrollProgress clamps between 0 and 1 and handles non-scrollable viewports', () => {
  assert.equal(calculateScrollProgress(0, 2000, 900), 0);
  assert.equal(calculateScrollProgress(550, 2000, 900), 0.5);
  assert.equal(calculateScrollProgress(1100, 2000, 900), 1);
  assert.equal(calculateScrollProgress(2500, 2000, 900), 1);
  assert.equal(calculateScrollProgress(-100, 2000, 900), 0);
  assert.equal(calculateScrollProgress(100, 900, 900), 0);
  assert.equal(calculateScrollProgress(100, 600, 900), 0);
});

test('calculateCappedParallax enforces maximum offset cap in both directions', () => {
  assert.equal(calculateCappedParallax(0, 0.04, 18), 0);
  assert.equal(calculateCappedParallax(200, 0.04, 18), 8);
  assert.equal(calculateCappedParallax(1200, 0.04, 18), 18);
  assert.equal(calculateCappedParallax(1200, -0.05, 22), -22);
  assert.equal(calculateCappedParallax(-500, 0.1, 16), -16);
});

test('getStaggerDelay increments cleanly and caps at maxDelayMs', () => {
  assert.equal(getStaggerDelay(0, 30, 150), 0);
  assert.equal(getStaggerDelay(-2, 30, 150), 0);
  assert.equal(getStaggerDelay(2, 28, 168), 56);
  assert.equal(getStaggerDelay(10, 28, 168), 168);
});
