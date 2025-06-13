// sort; each round the pair is appended swapped. O(n log n)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var numberGame = function (nums) {
  nums.sort((a, b) => a - b);
  const arr = [];
  for (let i = 0; i < nums.length; i += 2) {
    arr.push(nums[i + 1], nums[i]);
  }
  return arr;
};
