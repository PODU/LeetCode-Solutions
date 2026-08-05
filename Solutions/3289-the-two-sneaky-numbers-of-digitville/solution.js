/**
 * @param {number[]} nums
 * @return {number[]}
 */
var getSneakyNumbers = function (nums) {
  const cnt = new Int32Array(nums.length);
  const res = [];
  for (const v of nums) { if (++cnt[v] === 2) res.push(v); }
  return res;
};
