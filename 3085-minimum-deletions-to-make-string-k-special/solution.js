// k-special: every pair of letter frequencies differs by at most k. Try each
// existing frequency as the allowed minimum `base`: delete letters with freq <
// base entirely, and trim letters with freq > base+k down to base+k. Min over
// candidates. O(26^2)
/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
var minimumDeletions = function (word, k) {
  const cnt = new Array(26).fill(0);
  for (const ch of word) cnt[ch.charCodeAt(0) - 97]++;
  const freqs = cnt.filter(x => x > 0);
  let best = Infinity;
  for (const base of freqs) {
    let del = 0;
    for (const f of freqs) {
      if (f < base) del += f;
      else if (f > base + k) del += f - (base + k);
    }
    if (del < best) best = del;
  }
  return best;
};
