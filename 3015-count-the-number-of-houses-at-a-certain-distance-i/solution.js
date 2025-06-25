// n is small; for every unordered pair (i,j) the distance is
// min(|i-j|, |i-x|+1+|j-y|, |i-y|+1+|j-x|). Tally each (doubled for ordered)
// O(n^2)
/**
 * @param {number} n
 * @param {number} x
 * @param {number} y
 * @return {number[]}
 */
var countOfPairs = function (n, x, y) {
  const res = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    for (let j = i + 1; j <= n; j++) {
      const d = Math.min(j - i, Math.abs(i - x) + 1 + Math.abs(j - y), Math.abs(i - y) + 1 + Math.abs(j - x));
      res[d] += 2;
    }
  }
  return res.slice(1);
};
