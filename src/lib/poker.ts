/** Pure Hold'em calculations. Percentages are returned on a 0–100 scale. */

const RANKS = '23456789TJQKA';
const SUITS = 'cdhs';
const FULL_DECK = [...RANKS].flatMap((rank) => [...SUITS].map((suit) => rank + suit));

export type HandCategory =
  | 'high-card'
  | 'pair'
  | 'two-pair'
  | 'three-of-a-kind'
  | 'straight'
  | 'flush'
  | 'full-house'
  | 'four-of-a-kind'
  | 'straight-flush';

export interface HandRank {
  /** 0 = high card, 8 = straight flush. */
  category: number;
  categoryName: HandCategory;
  /** Descending tie breakers. Compare lexicographically after category. */
  kickers: number[];
}

export interface EquityResult {
  /** Outright wins, excluding shared pots. */
  wins: number;
  /** Trials in which hero shares first place. */
  ties: number;
  losses: number;
  trials: number;
  /** Sum of 1 / winnersAtShowdown over trials where hero ties or wins. */
  potShare: number;
  winPercent: number;
  tiePercent: number;
  /** Expected share of the pot, including split pots. */
  equityPercent: number;
}

export interface EquityOptions {
  hero: readonly [string, string];
  board?: readonly string[];
  opponents: number;
  trials?: number;
  seed?: number;
}

export interface WeightedCombo {
  /** A specific two-card hand, for example ['Ah', 'Kh']. */
  cards: readonly [string, string];
  /** Relative likelihood; omitted means 1. */
  weight?: number;
}

export interface RangeEquityOptions {
  hero: readonly [string, string];
  board?: readonly string[];
  /** One nonempty range per opponent, from 1 to 8 opponents. */
  ranges: readonly (readonly WeightedCombo[])[];
  trials?: number;
  seed?: number;
}

/**
 * Expands common preflop hand-group notation into distinct two-card combos.
 * Examples: 77+ = 77..AA; ATs+ = ATs..AKs; AQo+ = AQo,AKo;
 * 54s+ = 54s,65s,..,AKs (consecutive ranks climb together).
 * For other non-pair plus groups such as KTs+, the high rank stays fixed and
 * the lower rank climbs: KTs,KJs,KQs. s = suited, o = offsuit, no suffix = both.
 */
export function expandPreflopRange(handGroups: readonly string[]): WeightedCombo[] {
  if (!Array.isArray(handGroups) || handGroups.length === 0) {
    throw new Error('At least one hand group is required');
  }
  const seen = new Set<string>();
  const result: WeightedCombo[] = [];
  const add = (first: string, second: string) => {
    const key = [first, second].sort().join('-');
    if (!seen.has(key)) {
      seen.add(key);
      result.push({ cards: [first, second] });
    }
  };

  for (const rawGroup of handGroups) {
    if (typeof rawGroup !== 'string') throw new Error('Hand group must be a string');
    const group = rawGroup.trim().toUpperCase();
    const match = /^([2-9TJQKA])([2-9TJQKA])([SO]?)(\+?)$/.exec(group);
    if (!match) throw new Error(`Invalid hand group: ${rawGroup}`);
    const [, highRank, lowRank, suitedness, plus] = match;
    const high = RANKS.indexOf(highRank);
    const low = RANKS.indexOf(lowRank);
    if (high < low || (high === low && suitedness)) {
      throw new Error(`Invalid hand group rank order or pair suffix: ${rawGroup}`);
    }
    const groups: [number, number][] = [];
    if (high === low) {
      for (let r = high; r <= (plus ? 12 : high); r++) groups.push([r, r]);
    } else if (!plus) {
      groups.push([high, low]);
    } else if (high - low === 1 && high !== 12) {
      for (let h = high, l = low; h <= 12; h++, l++) groups.push([h, l]);
    } else {
      for (let l = low; l < high; l++) groups.push([high, l]);
    }
    for (const [hi, lo] of groups) {
      const highCard = RANKS[hi];
      const lowCard = RANKS[lo];
      if (hi === lo) {
        for (let a = 0; a < SUITS.length; a++) {
          for (let b = a + 1; b < SUITS.length; b++) add(highCard + SUITS[a], lowCard + SUITS[b]);
        }
      } else {
        for (const highSuit of SUITS) {
          for (const lowSuit of SUITS) {
            if (suitedness === 'S' && highSuit !== lowSuit) continue;
            if (suitedness === 'O' && highSuit === lowSuit) continue;
            add(highCard + highSuit, lowCard + lowSuit);
          }
        }
      }
    }
  }
  return result;
}

const CATEGORY_NAMES: HandCategory[] = [
  'high-card', 'pair', 'two-pair', 'three-of-a-kind', 'straight',
  'flush', 'full-house', 'four-of-a-kind', 'straight-flush',
];

/** Accepts common card notation such as Ah, 10D or ts; returns Ah/Td/Ts. */
export function normalizeCard(card: string): string {
  const value = card.trim().toUpperCase();
  const match = /^(10|[2-9TJQKA])([CDHS])$/.exec(value);
  if (!match) throw new Error(`Invalid card: ${card}`);
  return (match[1] === '10' ? 'T' : match[1]) + match[2].toLowerCase();
}

/** Throws for invalid or repeated cards; returns normalized cards. */
export function validateCards(cards: readonly string[]): string[] {
  const normalized = cards.map(normalizeCard);
  if (new Set(normalized).size !== normalized.length) {
    throw new Error('Duplicate cards are not allowed');
  }
  return normalized;
}

function straightHigh(ranks: readonly number[]): number {
  const present = new Set(ranks);
  if (present.has(14)) present.add(1); // Wheel: A-2-3-4-5.
  for (let high = 14; high >= 5; high--) {
    if ([0, 1, 2, 3, 4].every((offset) => present.has(high - offset))) return high;
  }
  return 0;
}

function rank(category: number, kickers: number[]): HandRank {
  return { category, categoryName: CATEGORY_NAMES[category], kickers };
}

/** Evaluates the best five-card hand from 5, 6, or 7 distinct cards. */
export function evaluateHand(cards: readonly string[]): HandRank {
  if (cards.length < 5 || cards.length > 7) throw new Error('A hand needs 5–7 cards');
  const normalized = validateCards(cards);
  const counts = new Array<number>(15).fill(0);
  const suitRanks: Record<string, number[]> = { c: [], d: [], h: [], s: [] };
  for (const card of normalized) {
    const value = RANKS.indexOf(card[0]) + 2;
    counts[value]++;
    suitRanks[card[1]].push(value);
  }
  const sorted = [...counts.keys()].filter((value) => counts[value] > 0).sort((a, b) => b - a);
  const flushRanks = Object.values(suitRanks).find((values) => values.length >= 5);
  if (flushRanks) {
    const sf = straightHigh(flushRanks);
    if (sf) return rank(8, [sf]);
  }
  const quads = sorted.find((value) => counts[value] === 4);
  if (quads) return rank(7, [quads, sorted.find((value) => value !== quads)!]);
  const trips = sorted.filter((value) => counts[value] >= 3);
  if (trips.length) {
    const pair = sorted.find((value) => value !== trips[0] && counts[value] >= 2);
    if (pair) return rank(6, [trips[0], pair]);
  }
  if (flushRanks) return rank(5, [...flushRanks].sort((a, b) => b - a).slice(0, 5));
  const straight = straightHigh(sorted);
  if (straight) return rank(4, [straight]);
  if (trips.length) return rank(3, [trips[0], ...sorted.filter((value) => value !== trips[0]).slice(0, 2)]);
  const pairs = sorted.filter((value) => counts[value] >= 2);
  if (pairs.length >= 2) {
    const [first, second] = pairs;
    return rank(2, [first, second, sorted.find((value) => value !== first && value !== second)!]);
  }
  if (pairs.length) return rank(1, [pairs[0], ...sorted.filter((value) => value !== pairs[0]).slice(0, 3)]);
  return rank(0, sorted.slice(0, 5));
}

/** Positive when a outranks b, zero for a true showdown tie. */
export function compareHands(a: HandRank, b: HandRank): number {
  if (a.category !== b.category) return Math.sign(a.category - b.category);
  for (let i = 0; i < Math.max(a.kickers.length, b.kickers.length); i++) {
    const difference = (a.kickers[i] ?? 0) - (b.kickers[i] ?? 0);
    if (difference) return Math.sign(difference);
  }
  return 0;
}

function makeRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value ^= value + Math.imul(value ^ (value >>> 7), 61 | value);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** Seeded Monte Carlo equity versus uniformly random, distinct opponent hands. */
export function calculateRandomEquity(options: EquityOptions): EquityResult {
  const { opponents, trials = 20000, seed = 1 } = options;
  const board = options.board ?? [];
  if (!Number.isInteger(opponents) || opponents < 1 || opponents > 8) {
    throw new Error('Opponents must be an integer from 1 to 8');
  }
  if (![0, 3, 4, 5].includes(board.length)) throw new Error('Board needs 0, 3, 4, or 5 cards');
  if (!Number.isInteger(trials) || trials < 1) throw new Error('Trials must be a positive integer');
  if (!Number.isFinite(seed)) throw new Error('Seed must be finite');
  const known = validateCards([...options.hero, ...board]);
  const hero = known.slice(0, 2);
  const fixedBoard = known.slice(2);
  const unseen = FULL_DECK.filter((card) => !known.includes(card));
  const cardsNeeded = 5 - fixedBoard.length + opponents * 2;
  if (cardsNeeded > unseen.length) throw new Error('Not enough cards for this table');
  const rng = makeRng(seed);
  let wins = 0;
  let ties = 0;
  let potShare = 0;

  for (let trial = 0; trial < trials; trial++) {
    const deck = unseen.slice();
    for (let i = 0; i < cardsNeeded; i++) {
      const j = i + Math.floor(rng() * (deck.length - i));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    const runout = 5 - fixedBoard.length;
    const fullBoard = fixedBoard.concat(deck.slice(0, runout));
    const heroRank = evaluateHand(hero.concat(fullBoard));
    let heroBest = true;
    let winners = 1;
    for (let player = 0; player < opponents; player++) {
      const start = runout + player * 2;
      const opponentRank = evaluateHand([deck[start], deck[start + 1], ...fullBoard]);
      const comparison = compareHands(opponentRank, heroRank);
      if (comparison > 0) {
        heroBest = false;
        break;
      }
      if (comparison === 0) winners++;
    }
    if (heroBest) {
      if (winners === 1) wins++;
      else ties++;
      potShare += 1 / winners;
    }
  }
  return {
    wins, ties, losses: trials - wins - ties, trials, potShare,
    winPercent: (wins / trials) * 100,
    tiePercent: (ties / trials) * 100,
    equityPercent: (potShare / trials) * 100,
  };
}

/**
 * Seeded Monte Carlo equity versus weighted, explicit opponent hand ranges.
 * Each opponent independently draws a hand from its range, conditioned on
 * all players' cards being distinct. Conflicting combinations are rejected.
 */
export function calculateRangeEquity(options: RangeEquityOptions): EquityResult {
  const { ranges, trials = 20000, seed = 1 } = options;
  const board = options.board ?? [];
  if (!Array.isArray(ranges) || ranges.length < 1 || ranges.length > 8) {
    throw new Error('Ranges must contain 1–8 opponent ranges');
  }
  if (![0, 3, 4, 5].includes(board.length)) throw new Error('Board needs 0, 3, 4, or 5 cards');
  if (!Number.isInteger(trials) || trials < 1) throw new Error('Trials must be a positive integer');
  if (!Number.isFinite(seed)) throw new Error('Seed must be finite');
  const known = validateCards([...options.hero, ...board]);
  const blocked = new Set(known);
  const hero = known.slice(0, 2);
  const fixedBoard = known.slice(2);
  const prepared = ranges.map((range, rangeIndex) => {
    if (!Array.isArray(range) || range.length === 0) throw new Error(`Opponent range ${rangeIndex + 1} is empty`);
    const combinations = range.map((combo) => {
      if (!combo || !Array.isArray(combo.cards) || combo.cards.length !== 2) {
        throw new Error('Every range combination needs exactly two cards');
      }
      const cards = validateCards(combo.cards);
      const weight = combo.weight ?? 1;
      if (!Number.isFinite(weight) || weight <= 0) throw new Error('Range weights must be positive and finite');
      return { cards, weight };
    }).filter((combo) => !combo.cards.some((card) => blocked.has(card)));
    if (!combinations.length) throw new Error(`Opponent range ${rangeIndex + 1} has no unblocked hands`);
    const totalWeight = combinations.reduce((sum, combo) => sum + combo.weight, 0);
    if (!Number.isFinite(totalWeight)) throw new Error('Range weight total is too large');
    return { combinations, totalWeight };
  });
  const rng = makeRng(seed);
  let wins = 0;
  let ties = 0;
  let potShare = 0;

  for (let trial = 0; trial < trials; trial++) {
    let hands: string[][] = [];
    let used = new Set(known);
    let valid = false;
    for (let attempt = 0; attempt < 10000 && !valid; attempt++) {
      hands = [];
      used = new Set(known);
      valid = true;
      for (const range of prepared) {
        let pick = rng() * range.totalWeight;
        let chosen = range.combinations[range.combinations.length - 1];
        for (const combo of range.combinations) {
          pick -= combo.weight;
          if (pick < 0) { chosen = combo; break; }
        }
        if (chosen.cards.some((card) => used.has(card))) { valid = false; break; }
        hands.push(chosen.cards);
        chosen.cards.forEach((card) => used.add(card));
      }
    }
    if (!valid) throw new Error('Opponent ranges rarely or never produce collision-free hands');
    const deck = FULL_DECK.filter((card) => !used.has(card));
    const runout = 5 - fixedBoard.length;
    for (let i = 0; i < runout; i++) {
      const j = i + Math.floor(rng() * (deck.length - i));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    const fullBoard = fixedBoard.concat(deck.slice(0, runout));
    const heroRank = evaluateHand(hero.concat(fullBoard));
    let heroBest = true;
    let winners = 1;
    for (const hand of hands) {
      const comparison = compareHands(evaluateHand(hand.concat(fullBoard)), heroRank);
      if (comparison > 0) { heroBest = false; break; }
      if (comparison === 0) winners++;
    }
    if (heroBest) {
      if (winners === 1) wins++;
      else ties++;
      potShare += 1 / winners;
    }
  }
  return {
    wins, ties, losses: trials - wins - ties, trials, potShare,
    winPercent: (wins / trials) * 100,
    tiePercent: (ties / trials) * 100,
    equityPercent: (potShare / trials) * 100,
  };
}

/** Chance of hitting at least one of a fixed set of clean outs in 1 or 2 draws. */
export function improvementProbability(outs: number, visibleCards: number, draws: 1 | 2): number {
  if (!Number.isInteger(outs) || !Number.isInteger(visibleCards) || visibleCards < 2 || visibleCards > 51) {
    throw new Error('Invalid outs or visible card count');
  }
  const unseen = 52 - visibleCards;
  if (outs < 0 || outs > unseen || draws > unseen) throw new Error('Outs or draws exceed unseen cards');
  let miss = 1;
  for (let i = 0; i < draws; i++) miss *= (unseen - outs - i) / (unseen - i);
  return (1 - miss) * 100;
}

/** Minimum equity (%) to call. potBeforeCall includes all bets already in the pot. */
export function potOddsThreshold(potBeforeCall: number, toCall: number): number {
  if (!Number.isFinite(potBeforeCall) || !Number.isFinite(toCall) || potBeforeCall < 0 || toCall < 0) {
    throw new Error('Pot and call must be non-negative finite amounts');
  }
  if (toCall === 0) return 0;
  return (toCall / (potBeforeCall + toCall)) * 100;
}

/** Convenience for a single bet: pot before bet P, opponent bets B, hero calls B. */
export function potOddsFacingBet(potBeforeBet: number, bet: number): number {
  return potOddsThreshold(potBeforeBet + bet, bet);
}
