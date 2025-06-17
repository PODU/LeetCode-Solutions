// longest sequential prefix (nums[j]=nums[j-1]+1) sum; then smallest x>=sum
/**
 * @param {number[]} nums
 * @return {number}
 */
var missingInteger = function (nums) {
  let sum = nums[0], cur = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] === nums[i - 1] + 1) { cur += nums[i]; sum = cur; }
    else break;
  }
  const set = new Set(nums);
  let x = sum;
  while (set.has(x)) x++;
  return x;
};
