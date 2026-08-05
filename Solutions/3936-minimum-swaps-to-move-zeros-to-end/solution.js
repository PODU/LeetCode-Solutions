// each swap fixes one zero sitting in the non-zero prefix region. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumSwaps = function (nums) {
  const n = nums.length;
  let zeros = 0;
  for (const v of nums) if (v === 0) zeros++;
  let ans = 0;
  for (let i = 0; i < n - zeros; i++) if (nums[i] === 0) ans++;
  return ans;
};
