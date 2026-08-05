// sum squares of 1-indexed positions i that divide n. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfSquares = function (nums) {
  const n = nums.length;
  let s = 0;
  for (let i = 1; i <= n; i++) if (n % i === 0) s += nums[i - 1] * nums[i - 1];
  return s;
};
