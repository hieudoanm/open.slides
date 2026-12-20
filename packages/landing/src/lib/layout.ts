export const ADAPTIVE_LAYOUT_COUNT = 1024;

export type AdaptiveArrangement =
  | 'split'
  | 'header-grid'
  | 'spotlight-panels'
  | 'flow'
  | 'dashboard'
  | 'editorial'
  | 'board'
  | 'statement';

export interface AdaptiveLayoutConfig {
  id: number;
  arrangementIndex: number;
  arrangement: AdaptiveArrangement;
  alignment: number;
  density: number;
  emphasis: number;
  reversed: boolean;
}

export const adaptiveArrangements: AdaptiveArrangement[] = [
  'split',
  'header-grid',
  'spotlight-panels',
  'flow',
  'dashboard',
  'editorial',
  'board',
  'statement',
];

export function decodeAdaptiveLayout(layoutId = 0): AdaptiveLayoutConfig {
  const id =
    ((layoutId % ADAPTIVE_LAYOUT_COUNT) + ADAPTIVE_LAYOUT_COUNT) %
    ADAPTIVE_LAYOUT_COUNT;
  const arrangementIndex = id % 8;
  return {
    id,
    arrangementIndex,
    arrangement: adaptiveArrangements[arrangementIndex],
    alignment: Math.floor(id / 8) % 4,
    density: Math.floor(id / 32) % 4,
    emphasis: Math.floor(id / 128) % 4,
    reversed: Math.floor(id / 512) % 2 === 1,
  };
}
