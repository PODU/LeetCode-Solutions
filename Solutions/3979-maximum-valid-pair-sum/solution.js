// running prefix max of nums[j-k..]. O(n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxValidPairSum = function (nums, k) {
  const n = nums.length;
  let best = -Infinity, pmax = -Infinity;
  for (let j = k; j < n; j++) {
    if (nums[j - k] > pmax) pmax = nums[j - k];
    const s = pmax + nums[j];
    if (s > best) best = s;
  }
  return best;
};
