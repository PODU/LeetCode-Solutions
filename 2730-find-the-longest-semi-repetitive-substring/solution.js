// sliding window allowing at most one adjacent equal pair; shrink from the left
/**
 * @param {string} s
 * @return {number}
 */
var longestSemiRepetitiveSubstring = function (s) {
  const n = s.length;
  let left = 0, pairs = 0, best = 1;
  for (let right = 1; right < n; right++) {
    if (s[right] === s[right - 1]) pairs++;
    while (pairs > 1) {
      left++;
      if (s[left] === s[left - 1]) pairs--;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
};
