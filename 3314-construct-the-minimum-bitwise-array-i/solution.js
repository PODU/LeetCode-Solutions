/**
 * @param {number[]} nums
 * @return {number[]}
 */
var minBitwiseArray = function (nums) {
  return nums.map(num => {
    if (num % 2 === 0) return -1;
    let t = 0;
    while ((num >> t) & 1) t++;
    return num - (1 << (t - 1));
  });
};
