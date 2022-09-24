/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var findSubsequences = function(nums) {
  const result = [];
  const path = [];

  const backtrack = function(start) {
    if (path.length >= 2) {
      result.push(path.slice());
    }
    const used = new Set();
    for (let i = start; i < nums.length; i++) {
      if (path.length > 0 && nums[i] < path[path.length - 1]) continue;
      if (used.has(nums[i])) continue;
      used.add(nums[i]);
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  };

  backtrack(0);
  return result;
};
