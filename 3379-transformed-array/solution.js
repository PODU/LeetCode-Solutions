// for each i, land at (i + nums[i]) taken modulo n on the circular array (result[i] = value there)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var constructTransformedArray = function (nums) {
  const n = nums.length;
  const res = new Array(n);
  for (let i = 0; i < n; i++) res[i] = nums[(((i + nums[i]) % n) + n) % n];
  return res;
};
