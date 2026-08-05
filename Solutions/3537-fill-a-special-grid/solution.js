// order (TR, BR, BL, TL); the smallest 1x1 cell gets the next number. O(4^n)
/**
 * @param {number} n
 * @return {number[][]}
 */
var specialGrid = function (n) {
  const S = 1 << n;
  const grid = Array.from({ length: S }, () => new Array(S).fill(0));
  let counter = 0;
  const fill = (top, left, size) => {
    if (size === 1) { grid[top][left] = counter++; return; }
    const h = size >> 1;
    fill(top, left + h, h); // top-right
    fill(top + h, left + h, h); // bottom-right
    fill(top + h, left, h); // bottom-left
    fill(top, left, h); // top-left
  };
  fill(0, 0, S);
  return grid;
};
