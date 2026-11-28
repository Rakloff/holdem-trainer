import { calculateRandomEquity, calculateRangeEquity, expandPreflopRange } from './poker';
import type { EquityResult } from './poker';

export interface EquityWorkerRequest {
  id: number;
  hero: [string, string];
  board: string[];
  opponents: number;
  trials: number;
  seed: number;
  handGroups?: string[];
}

export type EquityWorkerResponse =
  | { id: number; result: EquityResult; error?: never }
  | { id: number; error: string; result?: never };

self.onmessage = (event: MessageEvent<EquityWorkerRequest>) => {
  const request = event.data;
  try {
    const result = request.handGroups
      ? calculateRangeEquity({
          hero: request.hero,
          board: request.board,
          ranges: Array.from({ length: request.opponents }, () => expandPreflopRange(request.handGroups!)),
          trials: request.trials,
          seed: request.seed,
        })
      : calculateRandomEquity({
          hero: request.hero,
          board: request.board,
          opponents: request.opponents,
          trials: request.trials,
          seed: request.seed,
        });
    self.postMessage({ id: request.id, result } satisfies EquityWorkerResponse);
  } catch (error) {
    self.postMessage({ id: request.id, error: error instanceof Error ? error.message : String(error) } satisfies EquityWorkerResponse);
  }
};
