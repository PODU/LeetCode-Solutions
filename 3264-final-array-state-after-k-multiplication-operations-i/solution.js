/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} multiplier
 * @return {number[]}
 */
var getFinalState = function (nums, k, multiplier) {
  const a = nums.slice();
  for (let op = 0; op < k; op++) {
    let mi = 0;
    for (let i = 1; i < a.length; i++) if (a[i] < a[mi]) mi = i;
    a[mi] *= multiplier;
  }
  return a;
};
