/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findKOr = function (nums, k) {
  let res = 0;
  for (let b = 0; b < 31; b++) {
    let c = 0;
    for (const x of nums) if (x & (1 << b)) c++;
    if (c >= k) res |= 1 << b;
  }
  return res;
};
