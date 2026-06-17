/**
 * @param {number[]} nums
 * @param {number} digit
 * @return {number}
 */
var countDigitOccurrences = function (nums, digit) {
  let ans = 0;
  for (let v of nums) {
    while (v > 0) {
      if (v % 10 === digit) ans++;
      v = Math.floor(v / 10);
    }
  }
  return ans;
};
