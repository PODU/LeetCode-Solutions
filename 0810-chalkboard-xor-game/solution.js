/**
 * @param {number[]} nums
 * @return {boolean}
 */
// alice loses only if she is forced to erase and reach an all-XOR-zero state
var xorGame = function(nums) {
  if (nums.length % 2 === 0) return true;
  let x = 0;
  for (const v of nums) x ^= v;
  return x === 0;
};
