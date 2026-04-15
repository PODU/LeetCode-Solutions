/**
 * @param {number[]} nums
 * @return {number}
 */
var maximizeExpressionOfThree = function (nums) {
  const a = nums.slice().sort((x, y) => x - y);
  const n = a.length;
  return a[n - 1] + a[n - 2] - a[0];
};
