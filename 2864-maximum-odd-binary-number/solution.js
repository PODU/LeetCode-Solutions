// one '1' must sit at the end (odd); pack the rest of the 1s at the front. O(n)
/**
 * @param {string} s
 * @return {string}
 */
var maximumOddBinaryNumber = function (s) {
  let ones = 0;
  for (const c of s) if (c === '1') ones++;
  return '1'.repeat(ones - 1) + '0'.repeat(s.length - ones) + '1';
};
