/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isMiddleElementUnique = function (nums) {
  const mid = nums[(nums.length - 1) >> 1];
  let c = 0;
  for (const v of nums) if (v === mid) c++;
  return c === 1;
};
