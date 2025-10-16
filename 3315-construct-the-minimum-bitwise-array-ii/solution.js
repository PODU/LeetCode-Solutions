// same as the I version (num up to 1e9, still under 2^30 so plain bit ops work). x|(x+1)
// is always odd and equals x with its lowest 0-bit set; an even num is impossible (-1)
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
