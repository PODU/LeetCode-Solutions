/**
 * @param {number[]} nums
 * @return {number}
 */
var totalHammingDistance = function(nums) {
  const n = nums.length;
  let total = 0;
  for (let bit = 0; bit < 32; bit++) {
    let ones = 0;
    for (let i = 0; i < n; i++) {
      ones += (nums[i] >> bit) & 1;
    }
    total += ones * (n - ones);
  }
  return total;
};
