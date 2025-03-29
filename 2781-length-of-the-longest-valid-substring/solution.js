// sliding window; at each right end check the up-to-10-char suffixes against the
// forbidden set and push `left` past the earliest offending start. O(n * 10)
/**
 * @param {string} word
 * @param {string[]} forbidden
 * @return {number}
 */
var longestValidSubstring = function (word, forbidden) {
  const banned = new Set(forbidden);
  const n = word.length;
  let left = 0, best = 0;
  for (let r = 0; r < n; r++) {
    for (let len = 1; len <= 10 && r - len + 1 >= left; len++) {
      if (banned.has(word.substring(r - len + 1, r + 1))) { left = r - len + 2; break; }
    }
    if (r - left + 1 > best) best = r - left + 1;
  }
  return best;
};
