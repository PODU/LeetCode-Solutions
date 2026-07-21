// value = sum(S) + delta(T) where T = op-subarray intersect sum-subarray is
// elsewhere). Three-phase Kadane (before-T / in-T / after-T) for each of the
// two transforms; plain Kadane restricted to proper subarrays via the two
// windows that drop an endpoint. O(n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxSubarraySum = function (nums, k) {
  const n = nums.length;
  const NEG = -Infinity;
  const kadane = (lo, hi) => {
    if (lo > hi) return NEG;
    let best = NEG, run = 0;
    for (let i = lo; i <= hi; i++) {
      run = Math.max(nums[i], run + nums[i]);
      if (run > best) best = run;
    }
    return best;
  };
  const withOp = (g) => {
    let A = NEG, B = NEG, C = NEG, best = NEG;
    for (let i = 0; i < n; i++) {
      const x = nums[i], t = g(x);
      const newB = Math.max(Math.max(B, A) + t, t); // extend T, or start T (with/without prefix)
      const newC = Math.max(C + x, B + x);
      const newA = Math.max(A + x, x);
      A = newA; B = newB; C = newC;
      const m = Math.max(B, C);
      if (m > best) best = m;
    }
    return best;
  };
  let ans = Math.max(
    withOp((x) => x * k),
    withOp((x) => Math.trunc(x / k))
  );
  if (n >= 2) {
    ans = Math.max(ans, kadane(0, n - 2), kadane(1, n - 1));
  }
  return ans;
};
