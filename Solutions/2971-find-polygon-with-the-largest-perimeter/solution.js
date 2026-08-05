// sum exceeds twice its largest side. Track the last valid perimeter. O(n log n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var largestPerimeter = function (nums) {
  nums.sort((a, b) => a - b);
  let sum = 0, best = -1;
  for (let i = 0; i < nums.length; i++) {
    if (i >= 2 && sum > nums[i]) best = sum + nums[i];
    sum += nums[i];
  }
  return best;
};
