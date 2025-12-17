// evens become 0, odds become 1, then sorted -> all the 0s (one per even) then all the 1s
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var transformArray = function (nums) {
  let z = 0;
  for (const x of nums) if ((x & 1) === 0) z++;
  const n = nums.length, r = new Array(n);
  for (let i = 0; i < n; i++) r[i] = i < z ? 0 : 1;
  return r;
};
