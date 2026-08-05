/**
 * @param {string} s
 * @return {number}
 */
var countValidPrefixes = function (s) {
  let ones = 0, count = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '1') ones++;
    const zeros = i + 1 - ones;
    if (Math.abs(zeros - ones) <= 1) count++;
  }
  return count;
};
