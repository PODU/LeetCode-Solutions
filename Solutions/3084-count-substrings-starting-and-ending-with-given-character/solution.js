// position) bounds a valid substring: m*(m+1)/2. O(n)
/**
 * @param {string} s
 * @param {character} c
 * @return {number}
 */
var countSubstrings = function (s, c) {
  let m = 0;
  for (const ch of s) if (ch === c) m++;
  return m * (m + 1) / 2;
};
