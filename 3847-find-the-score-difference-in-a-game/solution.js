// simulate: odd points swap, every 6th game swaps, active player scores. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var scoreDifference = function (nums) {
  const score = [0, 0];
  let active = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 1) active ^= 1;
    if (i % 6 === 5) active ^= 1;
    score[active] += nums[i];
  }
  return score[0] - score[1];
};
