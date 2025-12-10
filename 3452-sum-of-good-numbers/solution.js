// nums[i] is good if it is strictly greater than nums[i-k] and nums[i+k] whenever those exist
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var sumOfGoodNumbers = function (nums, k) {
  const n = nums.length;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    if ((i - k < 0 || nums[i] > nums[i - k]) && (i + k >= n || nums[i] > nums[i + k])) sum += nums[i];
  }
  return sum;
};
