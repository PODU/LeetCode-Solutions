/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumCost = function (nums) {
  let m1 = Infinity, m2 = Infinity;
  for (let i = 1; i < nums.length; i++) {
    const v = nums[i];
    if (v < m1) { m2 = m1; m1 = v; }
    else if (v < m2) m2 = v;
  }
  return nums[0] + m1 + m2;
};
