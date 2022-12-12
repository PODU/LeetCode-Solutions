/**
 * @param {string} s
 * @return {number}
 */
// track the length of the previous consecutive run and the current run
var countBinarySubstrings = function(s) {
  let total = 0;
  let prev = 0;
  let cur = 1;
  for (let i = 1; i < s.length; i++) {
    if (s[i] === s[i - 1]) {
      cur++;
    } else {
      total += Math.min(prev, cur);
      prev = cur;
      cur = 1;
    }
  }
  total += Math.min(prev, cur);
  return total;
};
