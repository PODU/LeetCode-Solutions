/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
  let k = 0;
  for (const n of nums) {
    if (k < 2 || n !== nums[k - 2]) {
      nums[k++] = n;
    }
  }
  return k;
};
