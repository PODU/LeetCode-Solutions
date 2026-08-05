// try each number of global rotations K in [0, n-1]: cost = K*x + sum over types of
/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
var minCost = function (nums, x) {
  const n = nums.length;
  const best = nums.slice();
  let ans = Infinity;
  for (let k = 0; k < n; k++) {
    let total = k * x;
    for (let i = 0; i < n; i++) {
      const cand = nums[(i - k + n) % n];
      if (cand < best[i]) best[i] = cand;
      total += best[i];
    }
    if (total < ans) ans = total;
  }
  return ans;
};
