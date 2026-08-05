/**
 * @param {number[]} nums
 * @return {number}
 */
var minMoves2 = function(nums) {
  nums.sort((a, b) => a - b);
  const median = nums[nums.length >> 1];
  let moves = 0;
  for (const n of nums) {
    moves += Math.abs(n - median);
  }
  return moves;
};
