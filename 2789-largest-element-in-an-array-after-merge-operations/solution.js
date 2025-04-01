// sweep right to left: if the current element can absorb the running sum's start
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxArrayValue = function (nums) {
  let cur = nums[nums.length - 1];
  let best = cur;
  for (let i = nums.length - 2; i >= 0; i--) {
    if (nums[i] <= cur) cur += nums[i];
    else cur = nums[i];
    if (cur > best) best = cur;
  }
  return best;
};
