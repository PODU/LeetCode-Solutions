// frequency count over 1..n^2. O(n^2)
/**
 * @param {number[][]} grid
 * @return {number[]}
 */
var findMissingAndRepeatedValues = function (grid) {
  const n = grid.length;
  const cnt = new Int32Array(n * n + 1);
  for (const row of grid) for (const x of row) cnt[x]++;
  let a = -1, b = -1;
  for (let x = 1; x <= n * n; x++) {
    if (cnt[x] === 2) a = x;
    else if (cnt[x] === 0) b = x;
  }
  return [a, b];
};
