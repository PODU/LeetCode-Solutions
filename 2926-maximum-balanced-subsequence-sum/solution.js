// the subsequence. Coordinate-compress keys; max-Fenwick over key rank:
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxBalancedSubsequenceSum = function (nums) {
  const n = nums.length;
  const keys = nums.map((v, i) => v - i);
  const sorted = [...new Set(keys)].sort((a, b) => a - b);
  const rank = new Map();
  sorted.forEach((k, i) => rank.set(k, i + 1));
  const m = sorted.length;
  const tree = new Float64Array(m + 1).fill(-Infinity);
  const update = (i, v) => { for (; i <= m; i += i & -i) if (v > tree[i]) tree[i] = v; };
  const query = (i) => { let r = -Infinity; for (; i > 0; i -= i & -i) if (tree[i] > r) r = tree[i]; return r; };
  let ans = -Infinity;
  for (let i = 0; i < n; i++) {
    const rk = rank.get(keys[i]);
    const bestPrev = query(rk);
    const dp = nums[i] + Math.max(0, bestPrev);
    update(rk, dp);
    if (dp > ans) ans = dp;
  }
  return ans;
};
