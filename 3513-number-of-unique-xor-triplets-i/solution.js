// nums is a permutation of 1..n, so any value in [1,n] is available and a^b^b = a reaches each single
/**
 * @param {number[]} nums
 * @return {number}
 */
var uniqueXorTriplets = function (nums) {
  const n = nums.length;
  if (n === 1) return 1;
  if (n === 2) return 2;
  let b = 0; while ((1 << b) <= n) b++;
  return 1 << b;
};
