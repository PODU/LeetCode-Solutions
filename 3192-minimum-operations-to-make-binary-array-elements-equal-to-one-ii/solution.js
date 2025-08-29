// each op flips a whole suffix. Sweep left to right tracking the running flip
// op, parity toggles). O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  let flips = 0;
  for (let i = 0; i < nums.length; i++) {
    const cur = nums[i] ^ (flips & 1);
    if (cur === 0) flips++;
  }
  return flips;
};
