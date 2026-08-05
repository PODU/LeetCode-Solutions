// can reach any diff in [0, M] where M = max(a, b, k-a, k-b); with two changes it
// reaches any diff. For a target X the pair costs 0 if X==d, 1 if X<=M, else 2
// use a difference array over X in [0,k]: base cost 1 on [0,M], +1 on (M,k], and a
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minChanges = function (nums, k) {
  const n = nums.length;
  const diff = new Array(k + 2).fill(0);
  for (let i = 0; i < n / 2; i++) {
    const a = nums[i], b = nums[n - 1 - i];
    const d = Math.abs(a - b);
    const M = Math.max(a, b, k - a, k - b);
    diff[0] += 1; diff[M + 1] -= 1; // cost 1 on [0, M]
    diff[M + 1] += 2; // cost 2 on (M, k]
    diff[d] -= 1; diff[d + 1] += 1; // cost 0 exactly at X == d
  }
  let cur = 0, best = Infinity;
  for (let X = 0; X <= k; X++) { cur += diff[X]; if (cur < best) best = cur; }
  return best;
};
