// tables, min over distinct residue pairs. O(nk + k^2)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, k) {
  const n = nums.length;
  const costE = new Float64Array(k), costO = new Float64Array(k);
  for (let i = 0; i < n; i++) {
    const rv = nums[i] % k;
    const tgt = i % 2 === 0 ? costE : costO;
    for (let t = 0; t < k; t++) {
      const d = (rv - t + k) % k;
      tgt[t] += Math.min(d, k - d);
    }
  }
  let best = Infinity;
  for (let x = 0; x < k; x++) {
    for (let y = 0; y < k; y++) {
      if (x === y) continue;
      const c = costE[x] + costO[y];
      if (c < best) best = c;
    }
  }
  return best;
};
