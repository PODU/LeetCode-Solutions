// longest strictly increasing suffix; answer is its start index. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumPrefixLength = function (nums) {
  const n = nums.length;
  let s = n - 1;
  while (s > 0 && nums[s - 1] < nums[s]) s--;
  return s;
};
