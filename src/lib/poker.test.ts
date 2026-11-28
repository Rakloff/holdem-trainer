import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculateRandomEquity,
  calculateRangeEquity,
  compareHands,
  evaluateHand,
  expandPreflopRange,
  improvementProbability,
  potOddsFacingBet,
  validateCards,
} from './poker.ts';

test('seven-card evaluator compares the best five cards and wheel straight', () => {
  const wheel = evaluateHand(['Ah', '2c', '3d', '4s', '5h', 'Kd', 'Qc']);
  const higherStraight = evaluateHand(['2h', '3c', '4d', '5s', '6h', 'Kd', 'Qc']);
  assert.equal(wheel.categoryName, 'straight');
  assert.equal(compareHands(higherStraight, wheel), 1);
  assert.equal(evaluateHand(['Ah', 'Ac', 'Ad', 'Kh', 'Kc', 'Kd', '2s']).categoryName, 'full-house');
  assert.throws(() => validateCards(['Ah', 'aH']), /Duplicate/);
});

test('outs and pot odds retain their distinct denominators', () => {
  assert.ok(Math.abs(improvementProbability(9, 5, 1) - 9 / 47 * 100) < 1e-9);
  assert.ok(Math.abs(improvementProbability(9, 5, 2) - (1 - 38 / 47 * 37 / 46) * 100) < 1e-9);
  assert.equal(potOddsFacingBet(100, 50), 25);
});

test('a royal-flush board splits the pot equally among three players', () => {
  const result = calculateRandomEquity({ hero: ['2c', '3d'], board: ['Th', 'Jh', 'Qh', 'Kh', 'Ah'], opponents: 2, trials: 100, seed: 7 });
  assert.equal(result.wins, 0);
  assert.equal(result.ties, 100);
  assert.ok(Math.abs(result.equityPercent - 100 / 3) < 1e-9);
});

test('explicit ranges use only available combinations', () => {
  const range = expandPreflopRange(['AA']);
  assert.equal(range.length, 6);
  const result = calculateRangeEquity({
    hero: ['Ah', 'Ac'], board: ['2c', '5d', '8h', 'Js', 'Qd'],
    ranges: [[{ cards: ['Kh', 'Kc'] }]], trials: 40, seed: 1,
  });
  assert.equal(result.winPercent, 100);
  assert.throws(() => calculateRangeEquity({
    hero: ['Ah', 'Ac'], board: ['2c', '5d', '8h', 'Js', 'Qd'],
    ranges: [[{ cards: ['Ah', 'Kd'] }]], trials: 1,
  }), /unblocked/);
});
