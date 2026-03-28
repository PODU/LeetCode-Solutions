// if the XOR of all elements is non-zero, the whole array works (length n). Otherwise the total is 0; dropping any one
// non-zero element makes the XOR non-zero (length n-1). If every element is 0, no subsequence has non-zero XOR (0)
// values up to 1e9 < 2^30, so 32-bit XOR is safe. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubsequence = function (nums) {
  let total = 0, hasNonZero = false;
  for (const v of nums) { total ^= v; if (v !== 0) hasNonZero = true; }
  if (total !== 0) return nums.length;
  return hasNonZero ? nums.length - 1 : 0;
};
