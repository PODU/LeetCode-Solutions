// A good subset, if any, has size 1 (an all-zero row) or 2 (two rows whose column
// bitmasks AND to 0, so every column sum <= 1 = floor(2/2)). Columns are few
/**
 * @param {number[][]} grid
 * @return {number[]}
 */
var goodSubsetofBinaryMatrix = function (grid) {
  const seen = new Map();
  for (let i = 0; i < grid.length; i++) {
    let mask = 0;
    for (let c = 0; c < grid[i].length; c++) if (grid[i][c]) mask |= (1 << c);
    if (mask === 0) return [i];
    if (!seen.has(mask)) seen.set(mask, i);
  }
  const masks = [...seen.keys()];
  for (let a = 0; a < masks.length; a++)
    for (let b = a + 1; b < masks.length; b++)
      if ((masks[a] & masks[b]) === 0) {
        const i = seen.get(masks[a]), j = seen.get(masks[b]);
        return [Math.min(i, j), Math.max(i, j)];
      }
  return [];
};
