// split after index i (left = nums[0..i], right = nums[i+1..n-1], both non-empty). A split is valid iff the prefix
// strictly-increasing prefix and strictly-decreasing suffix each extend, then for every valid split minimize
// |leftSum - rightSum| = |2*prefixSum - total|. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var splitArray = function (nums) {
  const n = nums.length;
  const incTo = new Array(n);
  incTo[0] = true;
  for (let i = 1; i < n; i++) incTo[i] = incTo[i - 1] && nums[i] > nums[i - 1];
  // decFrom[i]: suffix nums[i..n-1] strictly decreasing
  const decFrom = new Array(n);
  decFrom[n - 1] = true;
  for (let i = n - 2; i >= 0; i--) decFrom[i] = decFrom[i + 1] && nums[i] > nums[i + 1];

  let total = 0;
  for (const v of nums) total += v;
  let prefix = 0, best = Infinity;
  for (let i = 0; i < n - 1; i++) {
    prefix += nums[i];
    if (incTo[i] && decFrom[i + 1]) {
      const diff = Math.abs(2 * prefix - total);
      if (diff < best) best = diff;
    }
  }
  return best === Infinity ? -1 : best;
};
