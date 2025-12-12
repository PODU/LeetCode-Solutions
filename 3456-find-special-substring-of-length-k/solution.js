// A length-k single-char substring with differing neighbours is exactly a maximal run of length k
/**
 * @param {string} s
 * @param {number} k
 * @return {boolean}
 */
var hasSpecialSubstring = function (s, k) {
  let i = 0;
  const n = s.length;
  while (i < n) {
    let j = i;
    while (j < n && s[j] === s[i]) j++;
    if (j - i === k) return true;
    i = j;
  }
  return false;
};
