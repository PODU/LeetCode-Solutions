// OR of two evens is even; need at least two even numbers. O(n)
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var hasTrailingZeros = function (nums) {
  let evens = 0;
  for (const x of nums) if (x % 2 === 0) evens++;
  return evens >= 2;
};
