/**
 * @param {number[]} nums
 * @return {number}
 */
var findLengthOfLCIS = function(nums) {
  const n = nums.length;
  if (n === 0) return 0;

  let best = 1;
  let current = 1;

  for (let i = 1; i < n; i++) {
    if (nums[i] > nums[i - 1]) {
      current++;
      if (current > best) best = current;
    } else {
      current = 1;
    }
  }
  return best;
};
