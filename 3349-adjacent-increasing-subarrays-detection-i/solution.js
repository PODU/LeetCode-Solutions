// are both strictly increasing. Brute O(n*k)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var hasIncreasingSubarrays = function (nums, k) {
  const inc = (s) => { for (let i = s; i < s + k - 1; i++) if (nums[i] >= nums[i + 1]) return false; return true; };
  for (let a = 0; a + 2 * k <= nums.length; a++) {
    if (inc(a) && inc(a + k)) return true;
  }
  return false;
};
