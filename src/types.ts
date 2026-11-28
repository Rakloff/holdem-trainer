export type Language = 'ru' | 'en';
export type Mode = 'basic' | 'advanced';
export type Street = 'preflop' | 'flop' | 'turn' | 'river';
export type Topic = 'decision' | 'outs' | 'potOdds' | 'equity' | 'ranges';

export interface Choice {
  id: string;
  ru: string;
  en: string;
}

export interface Scenario {
  id: string;
  topic: Topic;
  street: Street;
  mode: Mode;
  seats: 6 | 9;
  activePlayers: number;
  position: string;
  hero: [string, string];
  board: string[];
  pot: number;
  toCall: number;
  stack: number;
  opponentRangeRu?: string;
  opponentRangeEn?: string;
  actionRu: string;
  actionEn: string;
  questionRu: string;
  questionEn: string;
  choices: Choice[];
  correctIds: string[];
  summaryRu: string;
  summaryEn: string;
  stepsRu: string[];
  stepsEn: string[];
  formula?: string;
  noteRu?: string;
  noteEn?: string;
}

export interface TheorySection {
  id: string;
  titleRu: string;
  titleEn: string;
  bodyRu: string;
  bodyEn: string;
  terms: { ru: string; en: string; definitionRu: string; definitionEn: string }[];
}
