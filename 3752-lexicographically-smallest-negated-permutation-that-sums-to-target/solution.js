// negative set N needs sum M = (S - target) / 2 with S = n(n+1)/2; any
// M in [0, S] is reachable, and greedily taking the largest values first
/**
 * @param {number} n
 * @param {number} target
 * @return {number[]}
 */
var lexSmallestNegatedPerm = function (n, target) {
  const S = n * (n + 1) / 2;
  if (target > S || target < -S) return [];
  if ((S - target) % 2 !== 0) return [];
  let M = (S - target) / 2;
  const neg = new Uint8Array(n + 1);
  for (let k = n; k >= 1 && M > 0; k--) {
    if (M >= k) { neg[k] = 1; M -= k; }
  }
  const res = [];
  for (let k = n; k >= 1; k--) if (neg[k]) res.push(-k);
  for (let k = 1; k <= n; k++) if (!neg[k]) res.push(k);
  return res;
};
