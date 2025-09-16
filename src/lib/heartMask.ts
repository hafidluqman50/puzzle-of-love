export const HEART_MASK: boolean[][] = [
  [false, true, true, false, false, false, true, true, false, false],
  [true, true, true, true, false, true, true, true, true, false],
  [true, true, true, true, true, true, true, true, true, true],
  [true, true, true, true, true, true, true, true, true, true],
  [true, true, true, true, true, true, true, true, true, true],
  [false, true, true, true, true, true, true, true, true, false],
  [false, false, true, true, true, true, true, true, false, false],
  [false, false, false, true, true, true, true, false, false, false],
  [false, false, false, false, true, true, false, false, false, false],
  [false, false, false, false, false, true, false, false, false, false]
];

export const INDEX_TO_RC = Array.from({ length: 100 }, (_, i) => {
  const row = Math.floor(i / 10);
  const col = i % 10;
  return [row, col] as const;
});