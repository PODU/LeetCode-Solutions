// vertical gaps, take the max. O(f^2)
/**
 * @param {number} m
 * @param {number} n
 * @param {number[]} hFences
 * @param {number[]} vFences
 * @return {number}
 */
var maximizeSquareArea = function (m, n, hFences, vFences) {
  const gaps = (fences, hi) => {
    const pos = [1, hi, ...fences].sort((a, b) => a - b);
    const set = new Set();
    for (let i = 0; i < pos.length; i++)
      for (let j = i + 1; j < pos.length; j++) set.add(pos[j] - pos[i]);
    return set;
  };
  const hg = gaps(hFences, m);
  const vg = gaps(vFences, n);
  let best = -1;
  for (const g of hg) if (vg.has(g) && g > best) best = g;
  if (best === -1) return -1;
  const MOD = 1000000007n;
  return Number(BigInt(best) * BigInt(best) % MOD);
};
