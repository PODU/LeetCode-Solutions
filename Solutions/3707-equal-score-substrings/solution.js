// the score of the whole string must be even and some non-empty prefix must reach exactly half. Scan prefix scores
// and check for prefix == total/2 at a split before the last character. O(n)
/**
 * @param {string} s
 * @return {boolean}
 */
var scoreBalance = function (s) {
  let total = 0;
  for (let i = 0; i < s.length; i++) total += s.charCodeAt(i) - 96;
  if (total % 2 !== 0) return false;
  const half = total / 2;
  let prefix = 0;
  for (let i = 0; i < s.length - 1; i++) { // split after i, right part non-empty
    prefix += s.charCodeAt(i) - 96;
    if (prefix === half) return true;
  }
  return false;
};
