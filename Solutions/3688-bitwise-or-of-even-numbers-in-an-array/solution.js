/**
 * @param {number[]} nums
 * @return {number}
 */
var evenNumberBitwiseORs = function (nums) {
  let or = 0;
  for (const v of nums) if ((v & 1) === 0) or |= v;
  return or;
};
