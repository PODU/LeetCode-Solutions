// every one of the n-1 split points qualifies; otherwise none. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var countPartitions = function (nums) {
  let total = 0;
  for (const v of nums) total += v;
  return (total % 2 === 0) ? nums.length - 1 : 0;
};
