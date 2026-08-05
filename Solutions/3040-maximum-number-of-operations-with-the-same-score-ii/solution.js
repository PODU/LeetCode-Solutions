// only moves whose two removed elements sum to t (first-two, last-two, or
// first+last). Answer = max over the three targets. O(n^2)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxOperations = function (nums) {
  const n = nums.length;
  const memo = new Int32Array(n * n);
  const solve = (t) => {
    memo.fill(-1);
    const f = (l, r) => {
      if (r - l < 1) return 0;
      const key = l * n + r;
      if (memo[key] !== -1) return memo[key];
      let best = 0;
      if (nums[l] + nums[l + 1] === t) best = Math.max(best, 1 + f(l + 2, r));
      if (nums[r] + nums[r - 1] === t) best = Math.max(best, 1 + f(l, r - 2));
      if (nums[l] + nums[r] === t) best = Math.max(best, 1 + f(l + 1, r - 1));
      memo[key] = best;
      return best;
    };
    return f(0, n - 1);
  };
  return Math.max(
    solve(nums[0] + nums[1]),
    solve(nums[n - 1] + nums[n - 2]),
    solve(nums[0] + nums[n - 1])
  );
};
