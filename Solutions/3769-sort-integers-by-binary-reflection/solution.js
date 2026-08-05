/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortByReflection = function (nums) {
  const refl = x => parseInt(x.toString(2).split('').reverse().join(''), 2);
  return nums.slice().sort((a, b) => (refl(a) - refl(b)) || (a - b));
};
