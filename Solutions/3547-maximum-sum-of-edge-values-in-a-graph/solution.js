// cycle (m = n); the specific labels don't matter, only n and whether it's a cycle. To maximize the sum
// arrangement: 1, 3, 5, ..., n, ..., 6, 4, 2 (largest values in the middle, adjacent to each other)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var maxScore = function (n, edges) {
  const isCycle = edges.length === n;
  // build bitonic sequence: ascend from both ends toward the center
  const seq = new Array(n);
  let lo = 0, hi = n - 1;
  for (let v = 1; v <= n; v++) {
    if (v & 1) seq[lo++] = v; else seq[hi--] = v;
  }
  let sum = 0;
  for (let i = 0; i + 1 < n; i++) sum += seq[i] * seq[i + 1];
  if (isCycle && n > 1) sum += seq[0] * seq[n - 1];
  return sum;
};
