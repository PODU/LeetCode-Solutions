/**
 * @param {number[]} nums
 * @return {string[]}
 */
var summaryRanges = function (nums) {
  const result = [];
  const n = nums.length;
  let i = 0;

  while (i < n) {
    const start = nums[i];
    while (i + 1 < n && nums[i + 1] === nums[i] + 1) i++;
    if (nums[i] === start) {
      result.push(`${start}`);
    } else {
      result.push(`${start}->${nums[i]}`);
    }
    i++;
  }

  return result;
};
