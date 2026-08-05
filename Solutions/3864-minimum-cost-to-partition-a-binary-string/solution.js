// recursive halving: cost(l, r) = min(direct segment cost, split into equal
// halves when length even). Prefix ones for X. O(n log n) worst
/**
 * @param {string} s
 * @param {number} encCost
 * @param {number} flatCost
 * @return {number}
 */
var minCost = function (s, encCost, flatCost) {
  const n = s.length;
  const P = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) P[i + 1] = P[i] + (s[i] === '1' ? 1 : 0);
  function go(l, r) { // [l, r)
    const L = r - l;
    const X = P[r] - P[l];
    let cost = X === 0 ? flatCost : L * X * encCost;
    if (L % 2 === 0 && L >= 2) {
      const mid = l + L / 2;
      const split = go(l, mid) + go(mid, r);
      if (split < cost) cost = split;
    }
    return cost;
  }
  return go(0, n);
};
