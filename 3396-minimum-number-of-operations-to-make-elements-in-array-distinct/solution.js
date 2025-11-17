// each operation removes 3 elements from the front, so after k operations we keep the suffix starting
// at index 3k. Find the shortest suffix that is all-distinct by scanning from the right until a
// duplicate appears; the kept suffix must start just after that index. ops = ceil(start / 3). O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumOperations = function (nums) {
  const seen = new Set();
  let start = 0;
  for (let i = nums.length - 1; i >= 0; i--) {
    if (seen.has(nums[i])) { start = i + 1; break; }
    seen.add(nums[i]);
  }
  return Math.ceil(start / 3);
};
