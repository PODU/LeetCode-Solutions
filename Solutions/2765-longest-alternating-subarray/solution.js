/**
 * @param {number[]} nums
 * @return {number}
 */
var alternatingSubarray = function (nums) {
  const n = nums.length;
  let best = -1;
  for (let i = 0; i < n; i++) {
    let j = i, len = 1, expect = 1;
    while (j + 1 < n && nums[j + 1] - nums[j] === expect) {
      j++; len++; expect = -expect;
    }
    if (len >= 2 && len > best) best = len;
  }
  return best;
};
