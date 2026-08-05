// raise all elements to a common target T >= max. With total deficit S = n*T-sum
// and max deficit M = T-min: if 2*cost1 <= cost2 use only single increments
// (S*cost1); otherwise pair increments with cost2 as much as possible. When the
// optimum lies at T=max, just above it, or where the balanced regime begins
// force) with BigInt, mod 1e9+7
/**
 * @param {number[]} nums
 * @param {number} cost1
 * @param {number} cost2
 * @return {number}
 */
var minCostToEqualizeArray = function (nums, cost1, cost2) {
  const MOD = 1000000007n;
  const n = nums.length;
  const mx = Math.max(...nums), mn = Math.min(...nums);
  const sum = nums.reduce((a, b) => a + b, 0);
  const c1 = BigInt(cost1), c2 = BigInt(cost2);
  const cost = (T) => {
    const S = BigInt(n) * BigInt(T) - BigInt(sum);
    const M = BigInt(T - mn);
    if (2n * c1 <= c2) return S * c1;
    const rest = S - M;
    if (M <= rest) return (S / 2n) * c2 + (S % 2n) * c1;
    return rest * c2 + (M - rest) * c1;
  };
  const cands = new Set([mx, mx + 1, mx + 2]);
  if (n > 2) {
    const tstar = Math.ceil((sum - 2 * mn) / (n - 2));
    for (let t = tstar - 2; t <= tstar + 2; t++) cands.add(Math.max(mx, t));
  }
  let best = null;
  for (const T of cands) { const c = cost(T); if (best === null || c < best) best = c; }
  return Number(((best % MOD) + MOD) % MOD);
};
